/* eslint-disable @typescript-eslint/no-explicit-any -- dynamic query translation behind the typed DbClient */
import { randomBytes } from "node:crypto";
import schemaJson from "./schema.json";
import { supabase } from "./supabase";
import type {
  CreateInput,
  FindManyArgs,
  Include,
  ModelName,
  Payload,
  Select,
  UpdateInput,
  Where,
  WhereUnique,
} from "./types";
import { Decimal } from "./values";

type Obj = Record<string, any>;
type Relation = { target: string; local: string; foreign: string; list: boolean; owner: boolean };
type Table = {
  columns: string[];
  id: string[];
  dates?: string[];
  decimals?: string[];
  json?: string[];
  cuid?: string[];
  updatedAt?: string[];
  uniques?: string[][];
  relations: Record<string, Relation>;
};

const schema = schemaJson as unknown as Record<string, Table>;
const PAGE = 1000;
const CHUNK = 150;

type Cond =
  | { kind: "cmp"; col: string; op: string; value: unknown; negate?: boolean }
  | { kind: "and" | "or"; items: Cond[] }
  | { kind: "not"; item: Cond }
  | { kind: "const"; value: boolean };

export class DbError extends Error {
  constructor(
    message: string,
    readonly code?: string
  ) {
    super(message);
    this.name = "DbError";
  }
}

function fail(table: string, error: { message: string; code?: string; details?: string | null }): never {
  throw new DbError(`${table}: ${error.message}${error.details ? ` (${error.details})` : ""}`, error.code);
}

let counter = 0;
function cuid() {
  counter = (counter + 1) % 1679616;
  return `c${Date.now().toString(36)}${counter.toString(36).padStart(4, "0")}${randomBytes(6).toString("hex")}`;
}

function isPlainObject(value: unknown): value is Obj {
  return typeof value === "object" && value !== null && !Array.isArray(value) && !(value instanceof Date) && !(value instanceof Decimal);
}

function encode(value: unknown): unknown {
  if (value instanceof Date) return value.toISOString();
  if (value instanceof Decimal) return value.toString();
  return value;
}

function decode(table: Table, row: Obj): Obj {
  const out: Obj = {};
  for (const col of table.columns) {
    if (!(col in row)) continue;
    const value = row[col];
    if (value === null || value === undefined) out[col] = value ?? null;
    else if (table.dates?.includes(col)) out[col] = new Date(/(Z|[+-]\d\d:?\d\d)$/.test(value) ? value : `${value}Z`);
    else if (table.decimals?.includes(col)) out[col] = new Decimal(value);
    else out[col] = value;
  }
  return out;
}

function quote(value: unknown) {
  return `"${String(encode(value)).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function and(items: Cond[]): Cond {
  const flat = items.flatMap((c) => (c.kind === "and" ? c.items : [c])).filter((c) => !(c.kind === "const" && c.value));
  if (flat.some((c) => c.kind === "const" && !c.value)) return { kind: "const", value: false };
  if (!flat.length) return { kind: "const", value: true };
  return flat.length === 1 ? flat[0] : { kind: "and", items: flat };
}

function or(items: Cond[]): Cond {
  const flat = items.flatMap((c) => (c.kind === "or" ? c.items : [c])).filter((c) => !(c.kind === "const" && !c.value));
  if (flat.some((c) => c.kind === "const" && c.value)) return { kind: "const", value: true };
  if (!flat.length) return { kind: "const", value: false };
  return flat.length === 1 ? flat[0] : { kind: "or", items: flat };
}

function not(item: Cond): Cond {
  return item.kind === "const" ? { kind: "const", value: !item.value } : { kind: "not", item };
}

function inList(col: string, values: unknown[]): Cond {
  return values.length ? { kind: "cmp", col, op: "in", value: values } : { kind: "const", value: false };
}

function render(c: Cond): string {
  switch (c.kind) {
    case "cmp": {
      const op = c.negate ? `not.${c.op}` : c.op;
      const value =
        c.op === "in"
          ? `(${(c.value as unknown[]).map(quote).join(",")})`
          : c.op === "is"
            ? String(c.value)
            : quote(c.value);
      return `${c.col}.${op}.${value}`;
    }
    case "and":
    case "or":
      return `${c.kind}(${c.items.map(render).join(",")})`;
    case "not":
      if (c.item.kind === "cmp") return render({ ...c.item, negate: !c.item.negate });
      if (c.item.kind === "not") return render(c.item.item);
      return `not.${render(c.item)}`;
    default:
      throw new DbError("Unrenderable filter");
  }
}

function apply(query: any, cond: Cond) {
  if (cond.kind === "const") return query;
  const items = cond.kind === "and" ? cond.items : [cond];
  for (const c of items) {
    if (c.kind === "cmp") {
      if (c.op === "in") {
        const list = `(${(c.value as unknown[]).map(quote).join(",")})`;
        query = c.negate ? query.not(c.col, "in", list) : query.filter(c.col, "in", list);
      } else {
        const value = c.op === "is" ? c.value : String(encode(c.value));
        query = c.negate ? query.not(c.col, c.op, value) : query.filter(c.col, c.op, value);
      }
    } else if (c.kind === "or") {
      query = query.or(c.items.map(render).join(","));
    } else {
      query = query.or(render(c));
    }
  }
  return query;
}

function likeEscape(value: string) {
  return value.replace(/[\\%_]/g, (m) => `\\${m}`);
}

function fieldCond(table: Table, col: string, filter: unknown): Cond {
  if (filter === null) return { kind: "cmp", col, op: "is", value: null };
  if (!isPlainObject(filter) || table.json?.includes(col)) {
    if (table.json?.includes(col)) throw new DbError(`Filtering on JSON column ${col} is not supported`);
    return { kind: "cmp", col, op: "eq", value: filter };
  }
  const insensitive = filter.mode === "insensitive";
  const like = insensitive ? "ilike" : "like";
  const conds: Cond[] = [];
  for (const [op, value] of Object.entries(filter)) {
    if (value === undefined || op === "mode") continue;
    switch (op) {
      case "equals":
        if (value === null) conds.push({ kind: "cmp", col, op: "is", value: null });
        else if (insensitive) conds.push({ kind: "cmp", col, op: "ilike", value: likeEscape(String(value)) });
        else conds.push({ kind: "cmp", col, op: "eq", value });
        break;
      case "in":
        conds.push(inList(col, value));
        break;
      case "notIn":
        if (value.length) conds.push({ kind: "cmp", col, op: "in", value, negate: true });
        break;
      case "not":
        if (value === null) conds.push({ kind: "cmp", col, op: "is", value: null, negate: true });
        else if (isPlainObject(value)) conds.push(not(fieldCond(table, col, value)));
        else conds.push({ kind: "cmp", col, op: "eq", value, negate: true });
        break;
      case "gt":
      case "gte":
      case "lt":
      case "lte":
        conds.push({ kind: "cmp", col, op, value });
        break;
      case "contains":
        conds.push({ kind: "cmp", col, op: like, value: `%${likeEscape(String(value))}%` });
        break;
      case "startsWith":
        conds.push({ kind: "cmp", col, op: like, value: `${likeEscape(String(value))}%` });
        break;
      case "endsWith":
        conds.push({ kind: "cmp", col, op: like, value: `%${likeEscape(String(value))}` });
        break;
      default:
        throw new DbError(`Unsupported filter ${op} on ${col}`);
    }
  }
  return and(conds);
}

async function relationKeys(rel: Relation, where: Obj | undefined) {
  const cond = await whereCond(rel.target, where);
  const rows = await fetchRows(rel.target, [rel.foreign], cond);
  return [...new Set(rows.map((r) => r[rel.foreign]).filter((v) => v !== null && v !== undefined))];
}

async function whereCond(name: string, where: Obj | undefined): Promise<Cond> {
  if (!where) return { kind: "const", value: true };
  const table = schema[name];
  const conds: Cond[] = [];
  for (const [key, value] of Object.entries(where)) {
    if (value === undefined) continue;
    if (key === "AND") {
      for (const w of Array.isArray(value) ? value : [value]) conds.push(await whereCond(name, w));
    } else if (key === "OR") {
      conds.push(or(await Promise.all((value as Obj[]).map((w) => whereCond(name, w)))));
    } else if (key === "NOT") {
      for (const w of Array.isArray(value) ? value : [value]) conds.push(not(await whereCond(name, w)));
    } else if (table.columns.includes(key)) {
      conds.push(fieldCond(table, key, value));
    } else if (table.relations[key]) {
      const rel = table.relations[key];
      if (rel.list) {
        for (const [op, w] of Object.entries(value as Obj)) {
          if (w === undefined) continue;
          const keys = await relationKeys(rel, w as Obj);
          if (op === "some") conds.push(inList(rel.local, keys));
          else if (op === "none") {
            if (keys.length) conds.push({ kind: "cmp", col: rel.local, op: "in", value: keys, negate: true });
          } else throw new DbError(`Unsupported relation filter ${op} on ${name}.${key}`);
        }
      } else if (value === null) {
        if (rel.owner) conds.push({ kind: "cmp", col: rel.local, op: "is", value: null });
        else {
          const keys = await relationKeys(rel, undefined);
          if (keys.length) conds.push({ kind: "cmp", col: rel.local, op: "in", value: keys, negate: true });
        }
      } else {
        conds.push(inList(rel.local, await relationKeys(rel, value as Obj)));
      }
    } else if (table.uniques?.some((u) => u.join("_") === key)) {
      conds.push(await whereCond(name, value as Obj));
    } else {
      throw new DbError(`Unknown filter ${name}.${key}`);
    }
  }
  return and(conds);
}

function orderList(orderBy: unknown): [string, boolean][] {
  if (!orderBy) return [];
  const list = Array.isArray(orderBy) ? orderBy : [orderBy];
  return list.flatMap((o) =>
    Object.entries(o as Obj)
      .filter(([, dir]) => dir !== undefined)
      .map(([col, dir]) => [col, dir !== "desc"] as [string, boolean])
  );
}

function compare(a: unknown, b: unknown) {
  if (a === b) return 0;
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  const x = a instanceof Decimal ? a.toNumber() : a instanceof Date ? a.getTime() : a;
  const y = b instanceof Decimal ? b.toNumber() : b instanceof Date ? b.getTime() : b;
  if (typeof x === "string" && typeof y === "string") return x.localeCompare(y);
  return (x as number) < (y as number) ? -1 : (x as number) > (y as number) ? 1 : 0;
}

function sortRows(rows: Obj[], order: [string, boolean][]) {
  if (!order.length) return rows;
  return rows.sort((l, r) => {
    for (const [col, asc] of order) {
      const d = compare(l[col], r[col]);
      if (d) return asc ? d : -d;
    }
    return 0;
  });
}

function chunk<T>(items: T[], size = CHUNK) {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

/** Splits an oversized top-level IN filter into several requests. */
function splitCond(cond: Cond): Cond[] {
  const items = cond.kind === "and" ? cond.items : [cond];
  const big = items.find((c) => c.kind === "cmp" && c.op === "in" && !c.negate && (c.value as unknown[]).length > CHUNK);
  if (!big || big.kind !== "cmp") return [cond];
  return chunk(big.value as unknown[]).map((part) => and(items.map((c) => (c === big ? { ...big, value: part } : c))));
}

async function fetchRows(name: string, columns: string[], cond: Cond, order: [string, boolean][] = [], take?: number, skip = 0): Promise<Obj[]> {
  if (cond.kind === "const" && !cond.value) return [];
  if (take === 0) return [];
  const table = schema[name];
  const parts = splitCond(cond);
  const select = [...new Set([...columns, ...(parts.length > 1 ? order.map(([c]) => c) : [])])].join(",");
  const results: Obj[] = [];
  for (const part of parts) {
    let offset = parts.length > 1 ? 0 : skip;
    const limit = parts.length > 1 ? undefined : take;
    let fetched = 0;
    for (;;) {
      const size = limit === undefined ? PAGE : Math.min(PAGE, limit - fetched);
      let query: any = apply(supabase().from(name).select(select), part);
      for (const [col, asc] of order) query = query.order(col, { ascending: asc });
      if (limit === undefined || limit > PAGE) for (const col of table.id) query = query.order(col, { ascending: true });
      const { data, error } = await query.range(offset, offset + size - 1);
      if (error) fail(name, error);
      const rows = (data || []) as Obj[];
      for (const row of rows) results.push(decode(table, row));
      fetched += rows.length;
      offset += rows.length;
      if (rows.length < size || (limit !== undefined && fetched >= limit)) break;
    }
  }
  if (parts.length > 1) {
    sortRows(results, order);
    return results.slice(skip, take === undefined ? undefined : skip + take);
  }
  return results;
}

function relationEntries(table: Table, args: Obj): [string, Obj][] {
  const source: Obj = args.select || args.include || {};
  return Object.entries(source)
    .filter(([key, value]) => value && table.relations[key])
    .map(([key, value]) => [key, value === true ? {} : (value as Obj)]);
}

function selectedColumns(table: Table, args: Obj) {
  if (!args.select) return table.columns;
  return table.columns.filter((c) => args.select[c]);
}

async function shape(name: string, rows: Obj[], args: Obj): Promise<Obj[]> {
  const table = schema[name];
  const cols = selectedColumns(table, args);
  const out = rows.map((row) => Object.fromEntries(cols.map((c) => [c, row[c]])) as Obj);
  await Promise.all(
    relationEntries(table, args).map(async ([key, relArgs]) => {
      const rel = table.relations[key];
      const keys = [...new Set(rows.map((r) => r[rel.local]).filter((v) => v !== null && v !== undefined))];
      const target = schema[rel.target];
      const order = orderList(relArgs.orderBy);
      const base = await whereCond(rel.target, relArgs.where);
      const needed = [...selectedColumns(target, relArgs), rel.foreign, ...relationEntries(target, relArgs).map(([k]) => target.relations[k].local)];
      const related = keys.length ? await fetchRows(rel.target, needed, and([base, inList(rel.foreign, keys)]), order) : [];
      const groups = new Map<unknown, Obj[]>();
      for (const r of related) {
        const g = groups.get(r[rel.foreign]);
        if (g) g.push(r);
        else groups.set(r[rel.foreign], [r]);
      }
      const kept: Obj[] = [];
      const perRow = rows.map((row) => {
        let g = groups.get(row[rel.local]) || [];
        if (rel.list) {
          const start = relArgs.skip || 0;
          g = g.slice(start, relArgs.take === undefined ? undefined : start + relArgs.take);
        } else g = g.slice(0, 1);
        const offset = kept.length;
        kept.push(...g);
        return [offset, g.length] as const;
      });
      const shaped = await shape(rel.target, kept, relArgs);
      perRow.forEach(([offset, len], i) => {
        const slice = shaped.slice(offset, offset + len);
        out[i][key] = rel.list ? slice : (slice[0] ?? null);
      });
    })
  );
  return out;
}

function neededColumns(table: Table, args: Obj) {
  return [...selectedColumns(table, args), ...relationEntries(table, args).map(([k]) => table.relations[k].local)];
}

async function findMany(name: string, args: Obj = {}) {
  const table = schema[name];
  const cond = await whereCond(name, args.where);
  const rows = await fetchRows(name, neededColumns(table, args), cond, orderList(args.orderBy), args.take, args.skip);
  return shape(name, rows, args);
}

function uniqueCond(table: Table, row: Obj): Cond {
  return and(table.id.map((c) => ({ kind: "cmp", col: c, op: "eq", value: row[c] }) as Cond));
}

function scalarData(name: string, data: Obj, current?: Obj) {
  const table = schema[name];
  const row: Obj = {};
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined || table.relations[key]) continue;
    if (!table.columns.includes(key)) throw new DbError(`Unknown column ${name}.${key}`);
    if (isPlainObject(value) && !table.json?.includes(key)) {
      if ("increment" in value || "decrement" in value) {
        const base = Number(current?.[key] ?? 0);
        row[key] = "increment" in value ? base + Number(value.increment) : base - Number(value.decrement);
        continue;
      }
      if ("set" in value) {
        row[key] = encode(value.set);
        continue;
      }
      throw new DbError(`Unsupported update on ${name}.${key}`);
    }
    row[key] = encode(value);
  }
  return row;
}

function hasAtomic(table: Table, data: Obj) {
  return Object.entries(data).some(([k, v]) => isPlainObject(v) && !table.json?.includes(k) && ("increment" in v || "decrement" in v));
}

async function resolveOwned(name: string, data: Obj, row: Obj) {
  const table = schema[name];
  for (const [key, value] of Object.entries(data)) {
    const rel = table.relations[key];
    if (!rel || !value || !rel.owner) continue;
    if (value.connect) {
      const [target] = await findMany(rel.target, { where: value.connect, take: 1 });
      if (!target) throw new DbError(`${rel.target}: record to connect was not found`, "P2025");
      row[rel.local] = target[rel.foreign];
    } else if (value.create) {
      const target = await insertRow(rel.target, value.create);
      row[rel.local] = target[rel.foreign];
    } else throw new DbError(`Unsupported nested write on ${name}.${key}`);
  }
}

async function writeChildren(name: string, data: Obj, parent: Obj) {
  const table = schema[name];
  for (const [key, value] of Object.entries(data)) {
    const rel = table.relations[key];
    if (!rel || !value || rel.owner) continue;
    if (value.create) {
      for (const child of Array.isArray(value.create) ? value.create : [value.create]) {
        await insertRow(rel.target, { ...child, [rel.foreign]: parent[rel.local] });
      }
    } else if (value.connect) {
      const cond = await whereCond(rel.target, value.connect);
      const { error } = await apply(supabase().from(rel.target).update({ [rel.foreign]: parent[rel.local] }), cond);
      if (error) fail(rel.target, error);
    } else throw new DbError(`Unsupported nested write on ${name}.${key}`);
  }
}

function prepareInsert(name: string, row: Obj) {
  const table = schema[name];
  for (const c of table.cuid || []) if (row[c] === undefined) row[c] = cuid();
  for (const c of table.updatedAt || []) if (row[c] === undefined) row[c] = new Date().toISOString();
  return row;
}

async function insertRow(name: string, data: Obj): Promise<Obj> {
  const table = schema[name];
  const row = scalarData(name, data);
  await resolveOwned(name, data, row);
  prepareInsert(name, row);
  const { data: inserted, error } = await supabase().from(name).insert(row).select("*").single();
  if (error) fail(name, error);
  const decoded = decode(table, inserted);
  await writeChildren(name, data, decoded);
  return decoded;
}

async function updateRow(name: string, current: Obj, data: Obj): Promise<Obj> {
  const table = schema[name];
  const row = scalarData(name, data, current);
  await resolveOwned(name, data, row);
  for (const c of table.updatedAt || []) if (row[c] === undefined) row[c] = new Date().toISOString();
  let result = current;
  if (Object.keys(row).length) {
    const { data: updated, error } = await apply(supabase().from(name).update(row), uniqueCond(table, current)).select("*").single();
    if (error) fail(name, error);
    result = decode(table, updated);
  }
  await writeChildren(name, data, result);
  return result;
}

async function findRaw(name: string, where: Obj) {
  const table = schema[name];
  const [row] = await fetchRows(name, table.columns, await whereCond(name, where), [], 1);
  return row;
}

function model(name: string) {
  const table = schema[name];
  return {
    findMany: (args?: Obj) => findMany(name, args),
    findFirst: async (args: Obj = {}) => (await findMany(name, { ...args, take: 1 }))[0] ?? null,
    findUnique: async (args: Obj) => (await findMany(name, { ...args, take: 1 }))[0] ?? null,
    count: async (args: Obj = {}) => {
      const cond = await whereCond(name, args.where);
      if (cond.kind === "const" && !cond.value) return 0;
      let total = 0;
      for (const part of splitCond(cond)) {
        const { count, error } = await apply(supabase().from(name).select(table.id[0], { count: "exact", head: true }), part);
        if (error) fail(name, error);
        total += count ?? 0;
      }
      return total;
    },
    create: async (args: Obj) => (await shape(name, [await insertRow(name, args.data)], args))[0],
    createMany: async (args: Obj) => {
      const list: Obj[] = Array.isArray(args.data) ? args.data : [args.data];
      if (!list.length) return { count: 0 };
      const rows = list.map((d) => prepareInsert(name, scalarData(name, d)));
      const { error } = await supabase().from(name).insert(rows, { defaultToNull: false });
      if (error) fail(name, error);
      return { count: rows.length };
    },
    update: async (args: Obj) => {
      const current = await findRaw(name, args.where);
      if (!current) throw new DbError(`${name}: record to update was not found`, "P2025");
      return (await shape(name, [await updateRow(name, current, args.data)], args))[0];
    },
    updateMany: async (args: Obj) => {
      const cond = await whereCond(name, args.where);
      if (cond.kind === "const" && !cond.value) return { count: 0 };
      if (hasAtomic(table, args.data)) {
        const rows = await fetchRows(name, table.columns, cond);
        for (const r of rows) await updateRow(name, r, args.data);
        return { count: rows.length };
      }
      const row = scalarData(name, args.data);
      for (const c of table.updatedAt || []) if (row[c] === undefined) row[c] = new Date().toISOString();
      if (!Object.keys(row).length) return { count: 0 };
      let count = 0;
      for (const part of splitCond(cond)) {
        let query = apply(supabase().from(name).update(row, { count: "exact" }), part);
        if (part.kind === "const") query = query.not(table.id[0], "is", null);
        const { count: n, error } = await query;
        if (error) fail(name, error);
        count += n ?? 0;
      }
      return { count };
    },
    upsert: async (args: Obj) => {
      const current = await findRaw(name, args.where);
      if (current) return (await shape(name, [await updateRow(name, current, args.update)], args))[0];
      try {
        return (await shape(name, [await insertRow(name, args.create)], args))[0];
      } catch (error) {
        if (error instanceof DbError && error.code === "23505") {
          const raced = await findRaw(name, args.where);
          if (raced) return (await shape(name, [await updateRow(name, raced, args.update)], args))[0];
        }
        throw error;
      }
    },
    delete: async (args: Obj) => {
      const current = await findRaw(name, args.where);
      if (!current) throw new DbError(`${name}: record to delete was not found`, "P2025");
      const [result] = await shape(name, [current], args);
      const { error } = await apply(supabase().from(name).delete(), uniqueCond(table, current));
      if (error) fail(name, error);
      return result;
    },
    deleteMany: async (args: Obj = {}) => {
      const cond = await whereCond(name, args.where);
      if (cond.kind === "const" && !cond.value) return { count: 0 };
      let count = 0;
      for (const part of splitCond(cond)) {
        let query = apply(supabase().from(name).delete({ count: "exact" }), part);
        if (part.kind === "const") query = query.not(table.id[0], "is", null);
        const { count: n, error } = await query;
        if (error) fail(name, error);
        count += n ?? 0;
      }
      return { count };
    },
  };
}

type Projection<M extends ModelName> = { select?: Select<M>; include?: Include<M> };

export type ModelClient<M extends ModelName> = {
  findMany<A extends FindManyArgs<M>>(args?: A & FindManyArgs<M>): Promise<Payload<M, A>[]>;
  findFirst<A extends FindManyArgs<M>>(args?: A & FindManyArgs<M>): Promise<Payload<M, A> | null>;
  findUnique<A extends Projection<M> & { where: WhereUnique<M> }>(args: A & Projection<M> & { where: WhereUnique<M> }): Promise<Payload<M, A> | null>;
  count(args?: { where?: Where<M> }): Promise<number>;
  create<A extends Projection<M> & { data: CreateInput<M> }>(args: A & Projection<M> & { data: CreateInput<M> }): Promise<Payload<M, A>>;
  createMany(args: { data: CreateInput<M> | CreateInput<M>[] }): Promise<{ count: number }>;
  update<A extends Projection<M> & { where: WhereUnique<M>; data: UpdateInput<M> }>(
    args: A & Projection<M> & { where: WhereUnique<M>; data: UpdateInput<M> }
  ): Promise<Payload<M, A>>;
  updateMany(args: { where?: Where<M>; data: UpdateInput<M> }): Promise<{ count: number }>;
  upsert<A extends Projection<M> & { where: WhereUnique<M>; create: CreateInput<M>; update: UpdateInput<M> }>(
    args: A & Projection<M> & { where: WhereUnique<M>; create: CreateInput<M>; update: UpdateInput<M> }
  ): Promise<Payload<M, A>>;
  delete<A extends Projection<M> & { where: WhereUnique<M> }>(args: A & Projection<M> & { where: WhereUnique<M> }): Promise<Payload<M, A>>;
  deleteMany(args?: { where?: Where<M> }): Promise<{ count: number }>;
};

export type DbClient = { [M in ModelName as Uncapitalize<M>]: ModelClient<M> };

export function createDbClient(): DbClient {
  return Object.fromEntries(Object.keys(schema).map((name) => [name[0].toLowerCase() + name.slice(1), model(name)])) as unknown as DbClient;
}

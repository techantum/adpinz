import { createDbClient, type DbClient } from "./client";
import schema from "./schema.json";

const schemaKey = Object.values(schema as Record<string, { columns: string[] }>)
  .map((t) => t.columns.length)
  .join(",");

const globalForDb = globalThis as unknown as { adpinzDb?: DbClient; adpinzDbKey?: string };

export const db =
  globalForDb.adpinzDb && globalForDb.adpinzDbKey === schemaKey
    ? globalForDb.adpinzDb
    : createDbClient();

if (process.env.NODE_ENV !== "production") {
  globalForDb.adpinzDb = db;
  globalForDb.adpinzDbKey = schemaKey;
}

export { DbError } from "./client";
export { Decimal, type InputJsonValue, type JsonValue } from "./values";
export type * from "./models";

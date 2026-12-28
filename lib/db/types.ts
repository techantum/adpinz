import type { Models } from "./models";
import type { Decimal } from "./values";

export type ModelName = keyof Models;
export type Row<M extends ModelName> = Models[M]["row"];
type Relations<M extends ModelName> = Models[M]["relations"];
type Rel<M extends ModelName, K extends keyof Relations<M>> = Relations<M>[K] extends {
  target: infer T extends ModelName;
  list: infer L extends boolean;
  optional: infer O extends boolean;
}
  ? { target: T; list: L; optional: O }
  : never;

type ScalarInput<V> = V extends Decimal ? Decimal | number | string : V extends Date ? Date | string : V;

type FieldFilter<V> =
  | ScalarInput<V>
  | {
      equals?: ScalarInput<V>;
      in?: ScalarInput<NonNullable<V>>[];
      notIn?: ScalarInput<NonNullable<V>>[];
      not?: FieldFilter<V>;
      gt?: ScalarInput<NonNullable<V>>;
      gte?: ScalarInput<NonNullable<V>>;
      lt?: ScalarInput<NonNullable<V>>;
      lte?: ScalarInput<NonNullable<V>>;
      contains?: string;
      startsWith?: string;
      endsWith?: string;
      mode?: "default" | "insensitive";
    };

export type Where<M extends ModelName> = {
  [K in keyof Row<M>]?: FieldFilter<Row<M>[K]>;
} & {
  [K in keyof Relations<M>]?: Rel<M, K>["list"] extends true
    ? { some?: Where<Rel<M, K>["target"]>; none?: Where<Rel<M, K>["target"]> }
    : Where<Rel<M, K>["target"]> | null;
} & {
  AND?: Where<M> | Where<M>[];
  OR?: Where<M>[];
  NOT?: Where<M> | Where<M>[];
};

export type WhereUnique<M extends ModelName> = Where<M> & Models[M]["compound"];

export type OrderBy<M extends ModelName> =
  | { [K in keyof Row<M>]?: "asc" | "desc" }
  | { [K in keyof Row<M>]?: "asc" | "desc" }[];

type RelationArgs<T extends ModelName, L extends boolean> = L extends true
  ? { where?: Where<T>; orderBy?: OrderBy<T>; take?: number; skip?: number; select?: Select<T>; include?: Include<T> }
  : { select?: Select<T>; include?: Include<T> };

export type Select<M extends ModelName> = { [K in keyof Row<M>]?: boolean } & {
  [K in keyof Relations<M>]?: boolean | RelationArgs<Rel<M, K>["target"], Rel<M, K>["list"]>;
};

export type Include<M extends ModelName> = {
  [K in keyof Relations<M>]?: boolean | RelationArgs<Rel<M, K>["target"], Rel<M, K>["list"]>;
};

export type FindManyArgs<M extends ModelName> = {
  where?: Where<M>;
  orderBy?: OrderBy<M>;
  take?: number;
  skip?: number;
  select?: Select<M>;
  include?: Include<M>;
};

type RelationResult<R extends { target: ModelName; list: boolean; optional: boolean }, A> = R["list"] extends true
  ? Payload<R["target"], A>[]
  : R["optional"] extends true
    ? Payload<R["target"], A> | null
    : Payload<R["target"], A>;

type Flat<T> = { [K in keyof T]: T[K] };

export type Payload<M extends ModelName, A> = A extends { select: infer S extends object }
  ? Flat<{
      [K in keyof S as S[K] extends false | undefined ? never : K & (keyof Row<M> | keyof Relations<M>)]: K extends keyof Row<M>
        ? Row<M>[K]
        : K extends keyof Relations<M>
          ? RelationResult<Rel<M, K>, S[K]>
          : never;
    }>
  : A extends { include: infer I extends object }
    ? Flat<
        Row<M> & {
          [K in keyof I as I[K] extends false | undefined ? never : K & keyof Relations<M>]: K extends keyof Relations<M>
            ? RelationResult<Rel<M, K>, I[K]>
            : never;
        }
      >
    : Row<M>;

type NestedWrite<T extends ModelName, L extends boolean> = {
  create?: L extends true ? Partial<CreateInput<T>> | Partial<CreateInput<T>>[] : Partial<CreateInput<T>>;
  connect?: WhereUnique<T>;
};

type NestedWrites<M extends ModelName> = {
  [K in keyof Relations<M>]?: NestedWrite<Rel<M, K>["target"], Rel<M, K>["list"]>;
};

export type CreateInput<M extends ModelName> = Models[M]["create"] & NestedWrites<M>;
export type UpdateInput<M extends ModelName> = Models[M]["update"] & NestedWrites<M>;

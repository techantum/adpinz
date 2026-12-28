import { createDbClient, type DbClient } from "./client";

const globalForDb = globalThis as unknown as { adpinzDb?: DbClient };

export const db = globalForDb.adpinzDb ?? createDbClient();

if (process.env.NODE_ENV !== "production") globalForDb.adpinzDb = db;

export { DbError } from "./client";
export { Decimal, type InputJsonValue, type JsonValue } from "./values";
export type * from "./models";

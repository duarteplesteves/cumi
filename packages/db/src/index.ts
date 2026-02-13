/** biome-ignore-all lint/performance/noBarrelFile: Makes sense for the package */
import { env } from "@cumi/env/server";
import { drizzle } from "drizzle-orm/node-postgres";
// biome-ignore lint/performance/noNamespaceImport: use the whole schema
import * as schema from "./schema";

export const db = drizzle(env.DATABASE_URL, {
  casing: "snake_case",
  schema,
});

export { and, desc, eq } from "drizzle-orm";
export * from "./schema";

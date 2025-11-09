/** biome-ignore-all lint/performance/noBarrelFile: Makes sense for the package */
import { drizzle } from "drizzle-orm/node-postgres";
// biome-ignore lint/performance/noNamespaceImport: use the whole schema
import * as schema from "./schema";

export const db = drizzle(process.env.DATABASE_URL || "", {
  casing: "snake_case",
  schema,
});

export * from "./schema";

import * as t from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";

export const verifications = pgTable("verifications", {
	id: t.text("id").primaryKey().default(Bun.randomUUIDv7()),
	identifier: t.text("identifier").notNull(),
	value: t.text("value").notNull(),
	expiresAt: t.timestamp("expires_at").notNull(),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
});

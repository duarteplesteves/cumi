import { randomUUIDv7 } from "bun";
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";

export const verifications = pgTable("verifications", {
	id: text("id").primaryKey().default(randomUUIDv7()),
	identifier: text("identifier").notNull(),
	value: text("value").notNull(),
	expiresAt: timestamp("expires_at").notNull(),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
});

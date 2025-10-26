import { randomUUIDv7 } from "bun";
import { boolean, pgTable, text } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";

export const users = pgTable("users", {
	id: text("id").primaryKey().default(randomUUIDv7()), // TODO: review uuid type
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	emailVerified: boolean("email_verified").default(false).notNull(),
	image: text("image"),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
});

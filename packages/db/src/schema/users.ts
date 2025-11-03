import * as t from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";

export const users = pgTable("users", {
	id: t.text("id").primaryKey().default(Bun.randomUUIDv7()),
	name: t.text("name").notNull(),
	email: t.text("email").notNull().unique(),
	emailVerified: t.boolean("email_verified").default(false).notNull(),
	image: t.text("image"),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
});

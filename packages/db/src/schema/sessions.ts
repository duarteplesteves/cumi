import * as t from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { users } from "./users";

export const sessions = pgTable("sessions", {
	id: t.text("id").primaryKey().default(Bun.randomUUIDv7()),
	expiresAt: t.timestamp("expires_at").notNull(),
	token: t.text("token").notNull().unique(),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
	ipAddress: t.text("ip_address"),
	userAgent: t.text("user_agent"),
	userId: t
		.text("user_id")
		.notNull()
		.references(() => users.id, { onDelete: "cascade" }),
});

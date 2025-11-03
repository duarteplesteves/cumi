import * as t from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { users } from "./users";

export const accounts = pgTable("accounts", {
	id: t.text("id").primaryKey().default(Bun.randomUUIDv7()),
	accountId: t.text("account_id").notNull(),
	providerId: t.text("provider_id").notNull(),
	userId: t
		.text("user_id")
		.notNull()
		.references(() => users.id, { onDelete: "cascade" }),
	accessToken: t.text("access_token"),
	refreshToken: t.text("refresh_token"),
	idToken: t.text("id_token"),
	accessTokenExpiresAt: t.timestamp("access_token_expires_at"),
	refreshTokenExpiresAt: t.timestamp("refresh_token_expires_at"),
	scope: t.text("scope"),
	password: t.text("password"),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
});

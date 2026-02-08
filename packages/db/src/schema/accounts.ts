import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { users } from "./users";

export const accounts = pgTable("accounts", {
  id: text("id").primaryKey().default(Bun.randomUUIDv7()),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", {
    mode: "string",
  }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
    mode: "string",
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamps.createdAt,
  updatedAt: timestamps.updatedAt,
});

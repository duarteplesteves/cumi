import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { users } from "./users";

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey().default(Bun.randomUUIDv7()),
  expiresAt: timestamp("expires_at", { mode: "string" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamps.createdAt,
  updatedAt: timestamps.updatedAt,
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
});

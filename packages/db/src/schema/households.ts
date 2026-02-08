import { relations } from "drizzle-orm";
import {
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { acquisitions } from "./acquisitions";
import { neededProducts } from "./needed-products";
import { products } from "./products";
import { users } from "./users";

export const rolesEnum = pgEnum("roles", ["member", "admin"]);

export const households = pgTable("household", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => Bun.randomUUIDv7()),
  name: text("name").notNull(),
  createdAt: timestamps.createdAt,
  updatedAt: timestamps.updatedAt,
});

export const householdsRelations = relations(households, ({ many }) => ({
  members: many(householdMembers),
  products: many(products),
  neededProducts: many(neededProducts),
  acquisitions: many(acquisitions),
}));

export const householdMembers = pgTable(
  "household_member",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => Bun.randomUUIDv7()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    householdId: text("household_id")
      .notNull()
      .references(() => households.id, { onDelete: "cascade" }),
    role: rolesEnum().default("member"),
    joinedAt: timestamp("joined_at", { mode: "string" }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("household_member_user_household_unique").on(
      table.userId,
      table.householdId
    ),
    index("household_member_user_idx").on(table.userId),
    index("household_member_household_idx").on(table.householdId),
  ]
);

export const householdMembersRelations = relations(
  householdMembers,
  ({ one }) => ({
    user: one(users, {
      fields: [householdMembers.userId],
      references: [users.id],
      relationName: "householdMemberUser",
    }),
    household: one(households, {
      fields: [householdMembers.householdId],
      references: [households.id],
      relationName: "householdMemberHousehold",
    }),
  })
);

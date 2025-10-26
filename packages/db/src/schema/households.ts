import { randomUUIDv7 } from "bun";
import { relations } from "drizzle-orm";
import * as t from "drizzle-orm/pg-core";
import { pgEnum, pgTable } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { products } from "./products";
import { users } from "./users";

export const rolesEnum = pgEnum("roles", ["member", "admin"]);

export const households = pgTable("household", {
	id: t.text("id").primaryKey().default(randomUUIDv7()),
	name: t.text("name").notNull(),
	createdAt: timestamps.createdAt,
	updatedAt: timestamps.updatedAt,
});

export const householdsRelations = relations(households, ({ many }) => ({
	members: many(householdMembers),
	products: many(products),
}));

export const householdMembers = pgTable(
	"household_member",
	{
		id: t.text("id").primaryKey().default(randomUUIDv7()),
		userId: t
			.text("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		householdId: t
			.text("household_id")
			.notNull()
			.references(() => households.id, { onDelete: "cascade" }),
		role: rolesEnum().default("member"),
		joinedAt: t.timestamp("joined_at").defaultNow().notNull(),
	},
	(table) => [
		t
			.uniqueIndex("household_member_user_household_unique")
			.on(table.userId, table.householdId),
		t.index("household_member_user_idx").on(table.userId),
		t.index("household_member_household_idx").on(table.householdId),
	],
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
	}),
);

import { randomUUIDv7 } from "bun";
import { relations } from "drizzle-orm";
import * as t from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { households } from "./households";
import { users } from "./users";

export const products = pgTable(
	"product",
	{
		id: t.text("id").primaryKey().default(randomUUIDv7()),
		name: t.text("name").notNull(),
		description: t.text("description"),
		defaultUnit: t
			.varchar("default_unit", { length: 16 }) // "un", "kg", "g", "L", "ml", etc. TODO: review
			.notNull()
			.default("un"),
		// categoryId: text("category_id"),
		householdId: t
			.text("household_id")
			.notNull()
			.references(() => households.id, { onDelete: "cascade" }),
		createdById: t
			.text("created_by_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		createdAt: timestamps.createdAt,
		updatedAt: timestamps.updatedAt,
	},
	(table) => [
		t
			.uniqueIndex("product_household_name_unique")
			.on(table.householdId, table.name),
		t.index("product_household_idx").on(table.householdId),
		t.index("product_created_by_idx").on(table.createdById),
	],
);

export const productsRelations = relations(products, ({ one }) => ({
	household: one(households, {
		fields: [products.householdId],
		references: [households.id],
		relationName: "productHousehold",
	}),
	createdBy: one(users, {
		fields: [products.createdById],
		references: [users.id],
		relationName: "productCreatedBy",
	}),
}));

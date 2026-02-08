import { relations } from "drizzle-orm";
import {
  index,
  pgTable,
  text,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";
import { timestamps } from "../utils";
import { acquisitions } from "./acquisitions";
import { households } from "./households";
import { neededProducts } from "./needed-products";
import { users } from "./users";

export const products = pgTable(
  "product",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => Bun.randomUUIDv7()),
    name: text("name").notNull(),
    description: text("description"),
    defaultUnit: varchar("default_unit", { length: 16 }) // "un", "kg", "g", "L", "ml", etc. TODO: review
      .notNull()
      .default("un"),
    // categoryId: text("category_id"),
    householdId: text("household_id")
      .notNull()
      .references(() => households.id, { onDelete: "cascade" }),
    createdById: text("created_by_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamps.createdAt,
    updatedAt: timestamps.updatedAt,
  },
  (table) => [
    uniqueIndex("product_household_name_unique").on(
      table.householdId,
      table.name
    ),
    index("product_household_idx").on(table.householdId),
    index("product_created_by_idx").on(table.createdById),
  ]
);

export const productsRelations = relations(products, ({ one, many }) => ({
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
  neededProduct: one(neededProducts, {
    fields: [products.id],
    references: [neededProducts.productId],
    relationName: "neededProductProduct",
  }),
  acquisitions: many(acquisitions),
}));

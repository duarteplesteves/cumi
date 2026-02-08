import { relations } from "drizzle-orm";
import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";
import { households } from "./households";
import { products } from "./products";
import { users } from "./users";

export const neededProducts = pgTable(
  "needed_product",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => Bun.randomUUIDv7()),
    productId: text("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    householdId: text("household_id")
      .notNull()
      .references(() => households.id, { onDelete: "cascade" }),
    addedById: text("added_by_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull().default(1),
    unit: varchar("unit", { length: 16 }),
    note: text("note"),
    createdAt: timestamp("created_at", { mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("needed_product_product_unique").on(table.productId),
    index("needed_product_household_idx").on(table.householdId),
    index("needed_product_added_by_idx").on(table.addedById),
  ]
);

export const neededProductsRelations = relations(neededProducts, ({ one }) => ({
  product: one(products, {
    fields: [neededProducts.productId],
    references: [products.id],
    relationName: "neededProductProduct",
  }),
  household: one(households, {
    fields: [neededProducts.householdId],
    references: [households.id],
    relationName: "neededProductHousehold",
  }),
  addedBy: one(users, {
    fields: [neededProducts.addedById],
    references: [users.id],
    relationName: "neededProductAddedBy",
  }),
}));

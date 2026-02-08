import { relations } from "drizzle-orm";
import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { households } from "./households";
import { products } from "./products";
import { users } from "./users";

export const acquisitions = pgTable(
  "acquisition",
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
    acquiredById: text("acquired_by_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull().default(1),
    unit: varchar("unit", { length: 16 }).notNull().default("un"),
    price: integer("price"),
    note: text("note"),
    acquiredAt: timestamp("acquired_at", { mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("acquisition_household_idx").on(table.householdId),
    index("acquisition_product_idx").on(table.productId),
    index("acquisition_acquired_by_idx").on(table.acquiredById),
    index("acquisition_acquired_at_idx").on(table.acquiredAt),
  ]
);

export const acquisitionsRelations = relations(acquisitions, ({ one }) => ({
  product: one(products, {
    fields: [acquisitions.productId],
    references: [products.id],
    relationName: "acquisitionProduct",
  }),
  household: one(households, {
    fields: [acquisitions.householdId],
    references: [households.id],
    relationName: "acquisitionHousehold",
  }),
  acquiredBy: one(users, {
    fields: [acquisitions.acquiredById],
    references: [users.id],
    relationName: "acquisitionAcquiredBy",
  }),
}));

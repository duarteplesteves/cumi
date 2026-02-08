import {
  db,
  householdMembers,
  households,
  neededProducts,
  products,
} from "@cumi/db";
import { eq } from "drizzle-orm";

export class CartService {
  async getAll(userId: string) {
    const rows = await db
      .select({
        id: neededProducts.id,
        productId: neededProducts.productId,
        quantity: neededProducts.quantity,
        unit: neededProducts.unit,
        note: neededProducts.note,
        createdAt: neededProducts.createdAt,
        addedById: neededProducts.addedById,
        householdId: neededProducts.householdId,
        householdName: households.name,
        productName: products.name,
        productDescription: products.description,
        productDefaultUnit: products.defaultUnit,
      })
      .from(neededProducts)
      .innerJoin(
        householdMembers,
        eq(neededProducts.householdId, householdMembers.householdId)
      )
      .innerJoin(products, eq(neededProducts.productId, products.id))
      .innerJoin(households, eq(neededProducts.householdId, households.id))
      .where(eq(householdMembers.userId, userId));

    // Group by household
    const grouped: Record<
      string,
      {
        householdId: string;
        householdName: string;
        items: (typeof rows)[number][];
      }
    > = {};

    for (const row of rows) {
      if (!grouped[row.householdId]) {
        grouped[row.householdId] = {
          householdId: row.householdId,
          householdName: row.householdName,
          items: [],
        };
      }
      // biome-ignore lint/style/noNonNullAssertion: guaranteed by the if-check above
      grouped[row.householdId]!.items.push(row);
    }

    return Object.values(grouped);
  }
}

export const cartService = new CartService();

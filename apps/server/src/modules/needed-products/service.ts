import { db, neededProducts, products } from "@cumi/db";
import { and, eq } from "drizzle-orm";
import { NotFoundError } from "@/utils/errors";

export class NeededProductService {
  async getAll(householdId: string) {
    const rows = await db
      .select({
        id: neededProducts.id,
        productId: neededProducts.productId,
        householdId: neededProducts.householdId,
        addedById: neededProducts.addedById,
        quantity: neededProducts.quantity,
        unit: neededProducts.unit,
        note: neededProducts.note,
        createdAt: neededProducts.createdAt,
        productName: products.name,
        productDescription: products.description,
        productDefaultUnit: products.defaultUnit,
      })
      .from(neededProducts)
      .innerJoin(products, eq(neededProducts.productId, products.id))
      .where(eq(neededProducts.householdId, householdId));

    return rows.map((row) => ({
      id: row.id,
      productId: row.productId,
      householdId: row.householdId,
      addedById: row.addedById,
      quantity: row.quantity,
      unit: row.unit,
      note: row.note,
      createdAt: row.createdAt,
      product: {
        name: row.productName,
        description: row.productDescription,
        defaultUnit: row.productDefaultUnit,
      },
    }));
  }

  async create(
    householdId: string,
    userId: string,
    data: {
      productId: string;
      quantity?: number;
      unit?: string | null;
      note?: string | null;
    }
  ) {
    // Verify product belongs to this household
    const product = await db.query.products.findFirst({
      where: (p) =>
        and(eq(p.id, data.productId), eq(p.householdId, householdId)),
    });
    if (!product) {
      throw new NotFoundError("Product not found in this household");
    }

    const [needed] = await db
      .insert(neededProducts)
      .values({
        productId: data.productId,
        householdId,
        addedById: userId,
        quantity: data.quantity ?? 1,
        unit: data.unit,
        note: data.note,
      })
      .onConflictDoUpdate({
        target: neededProducts.productId,
        set: {
          addedById: userId,
          quantity: data.quantity ?? 1,
          unit: data.unit,
          note: data.note,
        },
      })
      .returning();

    return needed;
  }

  async update(
    householdId: string,
    neededProductId: string,
    updates: {
      quantity?: number;
      unit?: string | null;
      note?: string | null;
    }
  ) {
    const existing = await db.query.neededProducts.findFirst({
      where: (np) =>
        and(eq(np.id, neededProductId), eq(np.householdId, householdId)),
    });
    if (!existing) {
      throw new NotFoundError("Needed product not found");
    }

    const [updated] = await db
      .update(neededProducts)
      .set(updates)
      .where(eq(neededProducts.id, neededProductId))
      .returning();

    return updated;
  }

  async delete(householdId: string, neededProductId: string) {
    const existing = await db.query.neededProducts.findFirst({
      where: (np) =>
        and(eq(np.id, neededProductId), eq(np.householdId, householdId)),
    });
    if (!existing) {
      throw new NotFoundError("Needed product not found");
    }

    await db
      .delete(neededProducts)
      .where(eq(neededProducts.id, neededProductId));
  }
}

export const neededProductService = new NeededProductService();

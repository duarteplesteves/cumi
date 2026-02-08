import { db, neededProducts, products } from "@cumi/db";
import { and, eq } from "drizzle-orm";
import { NotFoundError } from "@/utils/errors";

export class ProductService {
  async getAll(householdId: string) {
    const rows = await db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        defaultUnit: products.defaultUnit,
        householdId: products.householdId,
        createdById: products.createdById,
        createdAt: products.createdAt,
        updatedAt: products.updatedAt,
        neededProductId: neededProducts.id,
        neededQuantity: neededProducts.quantity,
        neededUnit: neededProducts.unit,
        neededNote: neededProducts.note,
      })
      .from(products)
      .leftJoin(neededProducts, eq(products.id, neededProducts.productId))
      .where(eq(products.householdId, householdId));

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      defaultUnit: row.defaultUnit,
      householdId: row.householdId,
      createdById: row.createdById,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      needed: row.neededProductId
        ? {
            id: row.neededProductId,
            quantity: row.neededQuantity,
            unit: row.neededUnit,
            note: row.neededNote,
          }
        : null,
    }));
  }

  async create(
    householdId: string,
    userId: string,
    data: { name: string; description?: string; defaultUnit?: string }
  ) {
    const [product] = await db
      .insert(products)
      .values({
        name: data.name,
        description: data.description,
        defaultUnit: data.defaultUnit,
        householdId,
        createdById: userId,
      })
      .returning();

    return product;
  }

  async update(
    householdId: string,
    productId: string,
    updates: {
      name?: string;
      description?: string | null;
      defaultUnit?: string;
    }
  ) {
    const existing = await db.query.products.findFirst({
      where: (p) => and(eq(p.id, productId), eq(p.householdId, householdId)),
    });
    if (!existing) {
      throw new NotFoundError("Product not found");
    }

    const [updated] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, productId))
      .returning();

    return updated;
  }

  async delete(householdId: string, productId: string) {
    const existing = await db.query.products.findFirst({
      where: (p) => and(eq(p.id, productId), eq(p.householdId, householdId)),
    });
    if (!existing) {
      throw new NotFoundError("Product not found");
    }

    await db.delete(products).where(eq(products.id, productId));
  }
}

export const productService = new ProductService();

import { db, eq, products } from "@cumi/db";
import { NotFoundError } from "@/utils/errors";

export class ProductService {
  async getAll(householdId: string) {
    const rows = await db.query.products.findMany({
      where: (p, { eq }) => eq(p.householdId, householdId),
      with: {
        neededProduct: {
          columns: { id: true, quantity: true, unit: true, note: true },
        },
      },
    });

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      defaultUnit: row.defaultUnit,
      householdId: row.householdId,
      createdById: row.createdById,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      needed: row.neededProduct
        ? {
            id: row.neededProduct.id,
            quantity: row.neededProduct.quantity,
            unit: row.neededProduct.unit,
            note: row.neededProduct.note,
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
      where: (p, { eq }) =>
        eq(p.id, productId) && eq(p.householdId, householdId),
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
      where: (p, { eq }) =>
        eq(p.id, productId) && eq(p.householdId, householdId),
    });
    if (!existing) {
      throw new NotFoundError("Product not found");
    }

    await db.delete(products).where(eq(products.id, productId));
  }
}

export const productService = new ProductService();

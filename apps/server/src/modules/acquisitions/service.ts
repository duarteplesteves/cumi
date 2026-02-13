import { acquisitions, db, eq, neededProducts } from "@cumi/db";
import { NotFoundError } from "@/utils/errors";

export class AcquisitionService {
  async getAll(householdId: string, limit: number, offset: number) {
    const rows = await db.query.acquisitions.findMany({
      where: (a, { eq }) => eq(a.householdId, householdId),
      with: {
        product: {
          columns: { name: true },
        },
      },
      orderBy: (a, { desc }) => desc(a.acquiredAt),
      limit,
      offset,
    });

    return rows.map((row) => ({
      id: row.id,
      productId: row.productId,
      householdId: row.householdId,
      acquiredById: row.acquiredById,
      quantity: row.quantity,
      unit: row.unit,
      price: row.price,
      note: row.note,
      acquiredAt: row.acquiredAt,
      productName: row.product.name,
    }));
  }

  async create(
    householdId: string,
    userId: string,
    data: {
      productId: string;
      quantity?: number;
      unit?: string;
      price?: number | null;
      note?: string | null;
    }
  ) {
    // Verify product belongs to this household
    const product = await db.query.products.findFirst({
      where: (p, { eq }) =>
        eq(p.id, data.productId) && eq(p.householdId, householdId),
    });
    if (!product) {
      throw new NotFoundError("Product not found in this household");
    }

    // Transaction: insert acquisition + remove from needed
    const [acquisition] = await db.transaction(async (tx) => {
      const result = await tx
        .insert(acquisitions)
        .values({
          productId: data.productId,
          householdId,
          acquiredById: userId,
          quantity: data.quantity ?? 1,
          unit: data.unit ?? product.defaultUnit,
          price: data.price,
          note: data.note,
        })
        .returning();

      // Remove from needed list if present
      await tx
        .delete(neededProducts)
        .where(eq(neededProducts.productId, data.productId));

      return result;
    });

    return acquisition;
  }
}

export const acquisitionService = new AcquisitionService();

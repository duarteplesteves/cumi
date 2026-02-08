import { acquisitions, db, neededProducts, products } from "@cumi/db";
import { and, desc, eq } from "drizzle-orm";
import { NotFoundError } from "@/utils/errors";

export class AcquisitionService {
  async getAll(householdId: string, limit: number, offset: number) {
    return await db
      .select({
        id: acquisitions.id,
        productId: acquisitions.productId,
        householdId: acquisitions.householdId,
        acquiredById: acquisitions.acquiredById,
        quantity: acquisitions.quantity,
        unit: acquisitions.unit,
        price: acquisitions.price,
        note: acquisitions.note,
        acquiredAt: acquisitions.acquiredAt,
        productName: products.name,
      })
      .from(acquisitions)
      .innerJoin(products, eq(acquisitions.productId, products.id))
      .where(eq(acquisitions.householdId, householdId))
      .orderBy(desc(acquisitions.acquiredAt))
      .limit(limit)
      .offset(offset);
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
      where: (p) =>
        and(eq(p.id, data.productId), eq(p.householdId, householdId)),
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

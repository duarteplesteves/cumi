import { db } from "@cumi/db";

export class CartService {
  async getAll(userId: string) {
    const rows = await db.query.householdMembers.findMany({
      where: (fields, { eq }) => eq(fields.userId, userId),
      columns: {},
      with: {
        household: {
          columns: { id: true, name: true },
          with: {
            neededProducts: {
              with: {
                product: {
                  columns: { name: true, description: true, defaultUnit: true },
                },
              },
            },
          },
        },
      },
    });

    return rows
      .filter((row) => row.household.neededProducts.length > 0)
      .map((row) => ({
        householdId: row.household.id,
        householdName: row.household.name,
        items: row.household.neededProducts.map((np) => ({
          id: np.id,
          productId: np.productId,
          quantity: np.quantity,
          unit: np.unit,
          note: np.note,
          createdAt: np.createdAt,
          addedById: np.addedById,
          householdId: row.household.id,
          householdName: row.household.name,
          productName: np.product.name,
          productDescription: np.product.description,
          productDefaultUnit: np.product.defaultUnit,
        })),
      }));
  }
}

export const cartService = new CartService();

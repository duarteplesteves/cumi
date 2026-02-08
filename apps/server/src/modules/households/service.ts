import { db, householdMembers, households } from "@cumi/db";
import { desc, eq } from "drizzle-orm";

export class HouseholdService {
  async getAll(userId: string) {
    return await db
      .select({
        id: households.id,
        name: households.name,
        createdAt: households.createdAt,
        updatedAt: households.updatedAt,
      })
      .from(households)
      .innerJoin(
        householdMembers,
        eq(households.id, householdMembers.householdId)
      )
      .where(eq(householdMembers.userId, userId))
      .orderBy(desc(households.createdAt));
  }

  async getById(householdId: string) {
    return await db.query.households.findFirst({
      where: (h) => eq(h.id, householdId),
    });
  }

  async create(name: string, userId: string) {
    return await db.transaction(async (tx) => {
      const [household] = await tx
        .insert(households)
        .values({ name })
        .returning();

      if (!household) {
        throw new Error("Failed to create household");
      }

      await tx.insert(householdMembers).values({
        userId,
        householdId: household.id,
        role: "admin",
      });

      return household;
    });
  }

  async update(householdId: string, name: string) {
    const [updated] = await db
      .update(households)
      .set({ name })
      .where(eq(households.id, householdId))
      .returning();

    return updated;
  }

  async delete(householdId: string) {
    await db.delete(households).where(eq(households.id, householdId));
  }
}

export const householdService = new HouseholdService();

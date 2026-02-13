import { db, eq, householdMembers, households } from "@cumi/db";

export class HouseholdService {
  async getAll(userId: string) {
    const rows = await db.query.householdMembers.findMany({
      where: (members, { eq }) => eq(members.userId, userId),
      columns: {},
      with: {
        household: true,
      },
      orderBy: (members, { desc }) => desc(members.joinedAt),
    });

    return rows.map((row) => row.household);
  }

  async getById(householdId: string) {
    return await db.query.households.findFirst({
      where: (h, { eq }) => eq(h.id, householdId),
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

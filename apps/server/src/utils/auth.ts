import { db } from "@cumi/db";
import { and, eq } from "drizzle-orm";

export async function checkHouseholdAccess(
  householdId: string,
  userId: string
): Promise<boolean> {
  const member = await db.query.householdMembers.findFirst({
    where: (members) =>
      and(eq(members.userId, userId), eq(members.householdId, householdId)),
  });

  return !!member;
}

export async function checkHouseholdAdmin(
  householdId: string,
  userId: string
): Promise<boolean> {
  const member = await db.query.householdMembers.findFirst({
    where: (members) =>
      and(
        eq(members.userId, userId),
        eq(members.householdId, householdId),
        eq(members.role, "admin")
      ),
  });

  return !!member;
}

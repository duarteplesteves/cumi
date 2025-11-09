import { db, householdMembers, households } from "@cumi/db";
import { and, desc, eq } from "drizzle-orm";
import { Elysia } from "elysia";
import { z } from "zod";
import { betterAuthPlugin } from "@/http/plugins/better-auth";

// Custom error classes
class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

class ForbiddenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ForbiddenError";
  }
}

// Zod schemas
const householdIdSchema = z.object({
  id: z.uuidv7("Invalid UUID format"),
});

const createHouseholdSchema = z.object({
  name: z.string().min(1, "Name must not be empty"),
});

const updateHouseholdSchema = z.object({
  name: z.string().min(1, "Name must not be empty"),
});

// Helper functions
async function checkHouseholdAccess(
  householdId: string,
  userId: string
): Promise<boolean> {
  const member = await db.query.householdMembers.findFirst({
    where: (members) =>
      and(eq(members.userId, userId), eq(members.householdId, householdId)),
  });

  return !!member;
}

async function checkHouseholdAdmin(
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

export const householdsRoute = new Elysia({ prefix: "/api/households" })
  .use(betterAuthPlugin)
  .onError(({ error, set, code }) => {
    // Handle Zod validation errors
    if (code === "VALIDATION") {
      set.status = 400;
      return {
        error: true,
        message: error,
        code: "VALIDATION_ERROR",
      };
    }

    if (error instanceof NotFoundError) {
      set.status = 404;
      return {
        error: true,
        message: error.message,
        code: "NOT_FOUND",
      };
    }

    if (error instanceof ForbiddenError) {
      set.status = 403;
      return {
        error: true,
        message: error.message,
        code: "FORBIDDEN",
      };
    }

    // Generic error
    console.error("Unhandled error:", error);
    set.status = 500;
    return {
      error: true,
      message: "Internal server error",
      code: "INTERNAL_ERROR",
    };
  })
  .get(
    "/",
    async ({ user }) => {
      // Get all households where user is a member
      const userHouseholds = await db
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
        .where(eq(householdMembers.userId, user.id))
        .orderBy(desc(households.createdAt));

      return {
        error: false,
        message: "",
        data: userHouseholds,
      };
    },
    {
      detail: {
        summary: "Get all households",
        description:
          "Returns all households the authenticated user is a member of",
        tags: ["Households"],
      },
      auth: true,
    }
  )
  .post(
    "/",
    async ({ body, set, user }) => {
      // Validate body
      const validatedBody = createHouseholdSchema.parse(body);
      const { name } = validatedBody;
      const userId = user.id;

      // Create household and add user as admin in a transaction
      const result = await db.transaction(async (tx) => {
        // Create household
        const [household] = await tx
          .insert(households)
          .values({ name })
          .returning();

        if (!household) {
          throw new Error("Failed to create household");
        }

        // Add creator as admin
        await tx.insert(householdMembers).values({
          userId,
          householdId: household.id,
          role: "admin",
        });

        return household;
      });

      set.status = 201;
      return {
        error: false,
        message: "Household created successfully",
        data: result,
      };
    },
    {
      detail: {
        summary: "Create a new household",
        description: "Creates a new household and adds the creator as admin",
        tags: ["Households"],
      },
      auth: true,
    }
  )
  .get(
    "/:id",
    async ({ params, user }) => {
      // Validate params
      const validatedParams = householdIdSchema.parse(params);
      const householdId = validatedParams.id;

      // Check if user has access
      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      // Get household
      const household = await db.query.households.findFirst({
        where: (h) => eq(h.id, householdId),
      });

      if (!household) {
        throw new NotFoundError("Household not found");
      }

      return {
        error: false,
        data: household,
      };
    },
    {
      detail: {
        summary: "Get household by ID",
        description: "Returns a specific household if the user is a member",
        tags: ["Households"],
      },
      auth: true,
    }
  )
  .patch(
    "/:id",
    async ({ params, body, user }) => {
      // Validate params and body
      const validatedParams = householdIdSchema.parse(params);
      const validatedBody = updateHouseholdSchema.parse(body);
      const { id } = validatedParams;
      const { name } = validatedBody;

      // Check if user has access
      const hasAccess = await checkHouseholdAccess(id, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      // Check if household exists
      const existing = await db.query.households.findFirst({
        where: (h) => eq(h.id, id),
      });

      if (!existing) {
        throw new NotFoundError("Household not found");
      }

      // Update household
      const [updated] = await db
        .update(households)
        .set({ name })
        .where(eq(households.id, id))
        .returning();

      return {
        error: false,
        message: "Household updated successfully",
        data: updated,
      };
    },
    {
      detail: {
        summary: "Update household",
        description: "Updates household details",
        tags: ["Households"],
      },
      auth: true,
    }
  )
  .delete(
    "/:id",
    async ({ params, user }) => {
      // Validate params
      const validatedParams = householdIdSchema.parse(params);
      const householdId = validatedParams.id;

      // Check if user is admin
      const isAdmin = await checkHouseholdAdmin(householdId, user.id);
      if (!isAdmin) {
        throw new ForbiddenError(
          "Only household admins can delete the household"
        );
      }

      // Check if household exists
      const household = await db.query.households.findFirst({
        where: (h) => eq(h.id, householdId),
      });

      if (!household) {
        throw new NotFoundError("Household not found");
      }

      // Delete household (cascade will handle members, products, etc.)
      await db.delete(households).where(eq(households.id, householdId));

      return {
        error: false,
        message: "Household deleted successfully",
      };
    },
    {
      detail: {
        summary: "Delete household",
        description:
          "Deletes a household and all associated data. Only admins can perform this action",
        tags: ["Households"],
      },
      auth: true,
    }
  );

import { Elysia } from "elysia";
import { betterAuthPlugin } from "@/http/plugins/better-auth";
import { checkHouseholdAccess, checkHouseholdAdmin } from "@/utils/auth";
import { ForbiddenError, NotFoundError } from "@/utils/errors";
import { HouseholdModel } from "./model";
import { householdService } from "./service";

export const householdsRoute = new Elysia({
  prefix: "/households",
  tags: ["Households"],
})
  .use(betterAuthPlugin)
  .get(
    "/",
    async ({ user }) => {
      const data = await householdService.getAll(user.id);
      return { success: true as const, data };
    },
    {
      detail: {
        summary: "Get all households",
        description:
          "Returns all households the authenticated user is a member of",
      },
      response: HouseholdModel.getAll.response,
      auth: true,
    }
  )
  .post(
    "/",
    async ({ body, set, user }) => {
      const { name } = body;

      const result = await householdService.create(name, user.id);

      set.status = 201;
      return { success: true as const, data: result };
    },
    {
      detail: {
        summary: "Create a new household",
        description: "Creates a new household and adds the creator as admin",
      },
      body: HouseholdModel.create.body,
      response: HouseholdModel.create.response,
      auth: true,
    }
  )
  .get(
    "/:householdId",
    async ({ params, user }) => {
      const { householdId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const household = await householdService.getById(householdId);
      if (!household) {
        throw new NotFoundError("Household not found");
      }

      return { success: true as const, data: household };
    },
    {
      detail: {
        summary: "Get household by ID",
        description: "Returns a specific household if the user is a member",
      },
      params: HouseholdModel.getById.params,
      response: HouseholdModel.getById.response,
      auth: true,
    }
  )
  .patch(
    "/:householdId",
    async ({ params, body, user }) => {
      const { householdId } = params;
      const { name } = body;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const existing = await householdService.getById(householdId);
      if (!existing) {
        throw new NotFoundError("Household not found");
      }

      const updated = await householdService.update(householdId, name);

      return { success: true, data: updated };
    },
    {
      detail: {
        summary: "Update household",
        description: "Updates household details",
      },
      params: HouseholdModel.update.params,
      body: HouseholdModel.update.body,
      response: HouseholdModel.update.response,
      auth: true,
    }
  )
  .delete(
    "/:householdId",
    async ({ params, user }) => {
      const { householdId } = params;

      const isAdmin = await checkHouseholdAdmin(householdId, user.id);
      if (!isAdmin) {
        throw new ForbiddenError(
          "Only household admins can delete the household"
        );
      }

      const household = await householdService.getById(householdId);
      if (!household) {
        throw new NotFoundError("Household not found");
      }

      await householdService.delete(householdId);

      return {
        success: true as const,
        data: { message: "Household deleted successfully" },
      };
    },
    {
      detail: {
        summary: "Delete household",
        description:
          "Deletes a household and all associated data. Only admins can perform this action",
      },
      params: HouseholdModel.delete.params,
      response: HouseholdModel.delete.response,
      auth: true,
    }
  );

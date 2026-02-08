import { Elysia } from "elysia";
import { betterAuthPlugin } from "@/http/plugins/better-auth";
import { checkHouseholdAccess } from "@/utils/auth";
import { ForbiddenError } from "@/utils/errors";
import { NeededProductModel } from "./model";
import { neededProductService } from "./service";

export const neededProductsRoute = new Elysia({
  prefix: "/households/:householdId/needed-products",
  tags: ["Needed products"],
})
  .use(betterAuthPlugin)
  .get(
    "/",
    async ({ params, user }) => {
      const { householdId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const data = await neededProductService.getAll(householdId);
      return { success: true as const, data };
    },
    {
      detail: {
        summary: "List needed products",
        description: "List all needed products in a household",
      },
      params: NeededProductModel.getAll.params,
      response: NeededProductModel.getAll.response,
      auth: true,
    }
  )
  .post(
    "/",
    async ({ params, body, set, user }) => {
      const { householdId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const needed = await neededProductService.create(
        householdId,
        user.id,
        body
      );

      set.status = 201;
      return { success: true as const, data: needed };
    },
    {
      detail: {
        summary: "Mark product as needed",
        description:
          "Mark a product as needed (idempotent -- upserts on conflict)",
      },
      params: NeededProductModel.create.params,
      body: NeededProductModel.create.body,
      response: NeededProductModel.create.response,
      auth: true,
    }
  )
  .patch(
    "/:neededProductId",
    async ({ params, body, user }) => {
      const { householdId, neededProductId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const updated = await neededProductService.update(
        householdId,
        neededProductId,
        body
      );

      return { success: true as const, data: updated };
    },
    {
      detail: {
        summary: "Update needed product",
        description: "Update quantity/unit/note of a needed product",
      },
      params: NeededProductModel.update.params,
      body: NeededProductModel.update.body,
      response: NeededProductModel.update.response,
      auth: true,
    }
  )
  .delete(
    "/:neededProductId",
    async ({ params, user }) => {
      const { householdId, neededProductId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      await neededProductService.delete(householdId, neededProductId);
      return {
        success: true as const,
        data: { message: "Product unmarked as needed" },
      };
    },
    {
      detail: {
        summary: "Unmark needed product",
        description: "Remove a product from the needed list",
      },
      params: NeededProductModel.delete.params,
      response: NeededProductModel.delete.response,
      auth: true,
    }
  );

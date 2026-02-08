import { Elysia } from "elysia";
import { betterAuthPlugin } from "@/http/plugins/better-auth";
import { checkHouseholdAccess } from "@/utils/auth";
import { ForbiddenError } from "@/utils/errors";
import { ProductModel } from "./model";
import { productService } from "./service";

export const productsRoute = new Elysia({
  prefix: "/households/:householdId/products",
  tags: ["Products"],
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

      const data = await productService.getAll(householdId);
      return { success: true as const, data };
    },
    {
      detail: {
        summary: "List products",
        description: "List all products in a household with needed status",
      },
      params: ProductModel.getAll.params,
      response: ProductModel.getAll.response,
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

      const product = await productService.create(householdId, user.id, body);

      set.status = 201;
      return { success: true as const, data: product };
    },
    {
      detail: {
        summary: "Create product",
        description: "Create a new product in a household",
      },
      params: ProductModel.create.params,
      body: ProductModel.create.body,
      response: ProductModel.create.response,
      auth: true,
    }
  )
  .patch(
    "/:productId",
    async ({ params, body, user }) => {
      const { householdId, productId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const updated = await productService.update(householdId, productId, body);
      return { success: true as const, data: updated };
    },
    {
      detail: {
        summary: "Update product",
        description: "Update a product in a household",
      },
      params: ProductModel.update.params,
      body: ProductModel.update.body,
      response: ProductModel.update.response,
      auth: true,
    }
  )
  .delete(
    "/:productId",
    async ({ params, user }) => {
      const { householdId, productId } = params;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      await productService.delete(householdId, productId);
      return {
        success: true as const,
        data: { message: "Product deleted" },
      };
    },
    {
      detail: {
        summary: "Delete product",
        description: "Delete a product from a household",
      },
      params: ProductModel.delete.params,
      response: ProductModel.delete.response,
      auth: true,
    }
  );

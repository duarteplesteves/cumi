import { Elysia } from "elysia";
import { betterAuthPlugin } from "@/http/plugins/better-auth";
import { checkHouseholdAccess } from "@/utils/auth";
import { ForbiddenError } from "@/utils/errors";
import { AcquisitionModel } from "./model";
import { acquisitionService } from "./service";

export const acquisitionsRoute = new Elysia({
  prefix: "/households/:householdId/acquisitions",
  tags: ["Acquisitions"],
})
  .use(betterAuthPlugin)
  .get(
    "/",
    async ({ params, query, user }) => {
      const { householdId } = params;
      const { limit, offset } = query;

      const hasAccess = await checkHouseholdAccess(householdId, user.id);
      if (!hasAccess) {
        throw new ForbiddenError("You do not have access to this household");
      }

      const data = await acquisitionService.getAll(householdId, limit, offset);
      return { success: true, data };
    },
    {
      detail: {
        summary: "List acquisitions",
        description: "Paginated acquisition history for a household",
      },
      params: AcquisitionModel.getAll.params,
      query: AcquisitionModel.getAll.query,
      response: AcquisitionModel.getAll.response,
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

      const acquisition = await acquisitionService.create(
        householdId,
        user.id,
        body
      );

      set.status = 201;
      return { success: true, data: acquisition };
    },
    {
      detail: {
        summary: "Record acquisition",
        description:
          "Record a product acquisition and remove it from needed list",
      },
      params: AcquisitionModel.create.params,
      body: AcquisitionModel.create.body,
      response: AcquisitionModel.create.response,
      auth: true,
    }
  );

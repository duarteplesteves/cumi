import { Elysia } from "elysia";
import { betterAuthPlugin } from "@/http/plugins/better-auth";
import { CartModel } from "./model";
import { cartService } from "./service";

export const cartRoute = new Elysia({ prefix: "/cart", tags: ["Cart"] })
  .use(betterAuthPlugin)
  .get(
    "/",
    async ({ user }) => {
      const data = await cartService.getAll(user.id);
      return { success: true, data };
    },
    {
      detail: {
        summary: "Get unified cart",
        description:
          "Get all needed products across all households the user belongs to",
      },
      response: CartModel.get.response,
      auth: true,
    }
  );

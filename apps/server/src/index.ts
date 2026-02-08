import { createContext } from "@cumi/api/context";
import { appRouter } from "@cumi/api/routers/index";
import { env } from "@cumi/env/server";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { Elysia } from "elysia";
import { healthcheckPlugin } from "elysia-healthcheck";
import z from "zod";
import { betterAuthPlugin, OpenAPI } from "./http/plugins/better-auth";
import { acquisitionsRoute } from "./modules/acquisitions";
import { cartRoute } from "./modules/cart";
import { householdsRoute } from "./modules/households";
import { neededProductsRoute } from "./modules/needed-products";
import { productsRoute } from "./modules/products";
import { errorHandler } from "./utils/errors";

const app = new Elysia({ prefix: "/api" })
  .use(errorHandler)
  .use(
    openapi({
      documentation: {
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
        tags: [
          { name: "App", description: "General endpoints" },
          { name: "Acquisitions", description: "Acquisitions endpoints" },
          {
            name: "Cart",
            description: "Cart endpoints",
          },
          {
            name: "Households",
            description: "Households endpoints",
          },
          { name: "Needed products", description: "Needed products endpoints" },
          { name: "Products", description: "Products endpoints" },
        ],
      },
      mapJsonSchema: {
        zod: z.toJSONSchema,
      },
      // references: fromTypes(
      //   env.NODE_ENV === "production" ? "dist/index.d.ts" : "src/index.ts"
      // ),
    })
  )
  .use(
    cors({
      origin: [...env.CORS_ORIGIN, "cumi://"],
      methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    })
  )
  .use(healthcheckPlugin())
  .use(betterAuthPlugin)
  .use(householdsRoute)
  .use(productsRoute)
  .use(neededProductsRoute)
  .use(acquisitionsRoute)
  .use(cartRoute)
  .all("/trpc/*", async (context) => {
    const res = await fetchRequestHandler({
      endpoint: "/trpc",
      router: appRouter,
      req: context.request,
      createContext: () => createContext({ context }),
    });
    return res;
  })
  .listen(process.env.PORT ?? 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

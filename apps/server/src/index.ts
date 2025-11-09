import "dotenv/config";
import { createContext } from "@cumi/api/context";
import { appRouter } from "@cumi/api/routers/index";
import { auth } from "@cumi/auth";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { Elysia } from "elysia";
import { betterAuthPlugin, OpenAPI } from "./http/plugins/better-auth";
import { householdsRoute } from "./routes/households";

const app = new Elysia()
  .use(
    cors({
      origin: [process.env.CORS_ORIGIN || "", "cumi://"],
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    })
  )
  .use(
    openapi({
      documentation: {
        // info: { version: "0.0.1", title: "Shopping List App" },
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
      },
      // mapJsonSchema: {
      //   zod: z.toJSONSchema,
      // },
    })
  )
  .use(betterAuthPlugin)
  .use(householdsRoute)
  .all("/api/auth/*", async (context) => {
    const { request, status } = context;
    if (["POST", "GET"].includes(request.method)) {
      return await auth.handler(request);
    }
    return status(405);
  })
  .all("/trpc/*", async (context) => {
    const res = await fetchRequestHandler({
      endpoint: "/trpc",
      router: appRouter,
      req: context.request,
      createContext: () => createContext({ context }),
    });
    return res;
  })
  .get("/", () => "OK")
  .listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

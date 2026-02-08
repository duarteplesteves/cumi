import "dotenv/config";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),

    // Database
    DATABASE_URL: z.string().min(1, "DATABASE_URL must be a valid URL"),

    // Authentication - Google OAuth
    AUTH_GOOGLE_ID: z.string().min(1, "AUTH_GOOGLE_ID is required"),
    AUTH_GOOGLE_SECRET: z.string().min(1, "AUTH_GOOGLE_SECRET is required"),

    // Authentication - Better Auth Configuration
    BETTER_AUTH_SECRET: z.string().min(24, "BETTER_AUTH_SECRET is required"),
    BASE_URL: z.url("BASE_URL must be a valid URL"),
    APP_NAME: z.string().min(1, "APP_NAME is required"),
    COOKIE_DOMAIN: z.string().optional(),

    // CORS Configuration
    CORS_ORIGIN: z
      .string()
      .transform((origins) => origins.split(" "))
      .refine((origins) => z.string().array().parse(origins)),

    // Emails - Resend
    AUTH_RESEND_KEY: z.string().min(1, "AUTH_RESEND_KEY is required"),
    RESEND_EMAIL_SENDER: z.email("RESEND_EMAIL_SENDER is invalid"),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});

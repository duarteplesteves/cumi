import Elysia from "elysia";
import z from "zod";
import { createErrorResponseSchema } from "./responses";

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

export class ForbiddenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ForbiddenError";
  }
}

export const errorHandler = new Elysia().onError(({ code, set, error }) => {
  if (code === "VALIDATION") {
    const errorResponseSchema = createErrorResponseSchema(z.object({}));

    set.status = 400;
    return {
      success: false,
      error: { message: error.message, code },
    } satisfies z.infer<typeof errorResponseSchema>;
  }

  if (error instanceof NotFoundError) {
    const errorResponseSchema = createErrorResponseSchema(z.object({}));

    set.status = 404;
    return {
      success: false,
      error: { message: error.message, code: "NOT_FOUND" },
    } satisfies z.infer<typeof errorResponseSchema>;
  }

  if (error instanceof ForbiddenError) {
    const errorResponseSchema = createErrorResponseSchema(z.object({}));

    set.status = 403;
    return {
      success: false,
      error: { message: error.message, code: "FORBIDDEN" },
    } satisfies z.infer<typeof errorResponseSchema>;
  }

  const errorResponseSchema = createErrorResponseSchema(z.object({}));

  set.status = 500;
  return {
    success: false,
    error: { message: "Unexpected error", code: "UNEXPECTED_ERROR" },
  } satisfies z.infer<typeof errorResponseSchema>;
});

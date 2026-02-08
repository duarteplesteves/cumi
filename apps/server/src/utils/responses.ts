import z from "zod";

// export type ErrorResponse<T = false> = { error: T; message: string };
// export type BackendResponse<T> =
//   | ({ data: T } & ErrorResponse<false>)
//   | ({ data?: never } & ErrorResponse<true>);

// export type PaginatedBackendResponse<T> = BackendResponse<
//   PaginatedData<T>["data"]
// > & {
//   meta: PaginatedData<T>["meta"];
// };

const errorCodes = [
  "VALIDATION",
  "NOT_FOUND",
  "FORBIDDEN",
  "UNEXPECTED_ERROR",
] as const;

const BaseErrorSchema = z.object({
  message: z.string(),
  code: z.enum(errorCodes),
});

export function createErrorResponseSchema<T extends z.ZodRawShape>(
  errorSchema: z.ZodObject<T>
) {
  return z.object({
    success: z.literal(false),
    error: errorSchema.extend(BaseErrorSchema.shape),
  });
}
export function createSuccessResponseSchema<ItemType extends z.ZodType>(
  dataSchema: ItemType
) {
  return z.object({
    success: z.literal(true),
    data: dataSchema,
  });
}

export const DEFAULT_PAGINATION_LIMIT = 50;

/**
 * Pagination schema
 */
export const PaginationQuerySchema = z.object({
  limit: z.coerce
    .number()
    .positive()
    .optional()
    .default(DEFAULT_PAGINATION_LIMIT),
  page: z.coerce.number().positive().optional().default(1),
});
export type Pagination = z.infer<typeof PaginationQuerySchema>;

/**
 * Search schema
 */
export const SearchSchema = z.object({
  search: z.string().optional(),
});
export type Search = z.infer<typeof SearchSchema>;

/**
 * Pagination metadata
 */
export type PaginationMeta = {
  total: number;
} & Pagination;

/**
 * Paginated response wrapper
 */
export type PaginatedData<T> = {
  data: T[];
  meta: PaginationMeta;
};

export function withPaginationSchema<T extends z.ZodRawShape>(
  itemSchema: z.ZodObject<T>
) {
  return itemSchema.extend(PaginationQuerySchema.shape);
}

export function withSearchSchema<T extends z.ZodRawShape>(
  itemSchema: z.ZodObject<T>
) {
  return itemSchema.extend(SearchSchema.shape);
}

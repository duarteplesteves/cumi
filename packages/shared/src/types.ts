/**
 * Represents a successful result
 */
export type Success<T> = {
  success: true;
  data: T;
};

/**
 * Represents a failed result
 */
export type Failure<E = string> = {
  success: false;
  error: E;
};

/**
 * Result type that can be either success or failure
 */
export type Result<T, E = string> = Success<T> | Failure<E>;

/**
 * Utility type to make specific properties of an object optional
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Utility type to make specific properties of an object required
 */
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] };

/**
 * Utility type for async function return types
 */
export type AsyncReturnType<
  T extends (...args: unknown[]) => Promise<unknown>,
> = T extends (...args: unknown[]) => Promise<infer R> ? R : never;

/**
 * Common pagination metadata
 */
export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/**
 * Paginated response wrapper
 */
export type PaginatedResponse<T> = {
  data: T[];
  meta: PaginationMeta;
};

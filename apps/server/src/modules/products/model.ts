import { z } from "zod";
import { createSuccessResponseSchema } from "@/utils/responses";

const householdIdSchema = z.object({
  householdId: z.uuidv7("Invalid UUID format"),
});

const productIdSchema = z.object({
  householdId: z.uuidv7("Invalid UUID format"),
  productId: z.uuidv7("Invalid UUID format"),
});

const createProductSchema = z.object({
  name: z.string().min(1, "Name must not be empty"),
  description: z.string().optional(),
  defaultUnit: z.string().max(16).optional(),
});

const updateProductSchema = z.object({
  name: z.string().min(1, "Name must not be empty").optional(),
  description: z.string().nullable().optional(),
  defaultUnit: z.string().max(16).optional(),
});

const ProductBaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  defaultUnit: z.string(),
  householdId: z.string(),
  createdById: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

const ProductSchema = ProductBaseSchema.extend({
  needed: z
    .object({
      id: z.string(),
      quantity: z.number().nullable(),
      unit: z.string().nullable(),
      note: z.string().nullable(),
    })
    .nullable(),
});

export const ProductModel = {
  getAll: {
    params: householdIdSchema,
    response: createSuccessResponseSchema(z.array(ProductSchema)),
  },
  create: {
    params: householdIdSchema,
    body: createProductSchema,
    response: createSuccessResponseSchema(ProductBaseSchema.optional()), // FIXME: remove optional
  },
  update: {
    params: productIdSchema,
    body: updateProductSchema,
    response: createSuccessResponseSchema(ProductBaseSchema.optional()), // FIXME: remove optional
  },
  delete: {
    params: productIdSchema,
    response: createSuccessResponseSchema(z.object({ message: z.string() })),
  },
};

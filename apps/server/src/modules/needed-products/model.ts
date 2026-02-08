import { z } from "zod";
import { createSuccessResponseSchema } from "@/utils/responses";

const householdIdSchema = z.object({
  householdId: z.uuidv7("Invalid UUID format"),
});

const neededProductIdSchema = z.object({
  householdId: z.uuidv7("Invalid UUID format"),
  neededProductId: z.uuidv7("Invalid UUID format"),
});

const markNeededSchema = z.object({
  productId: z.uuidv7("Invalid UUID format"),
  quantity: z.number().int().positive().optional(),
  unit: z.string().max(16).nullable().optional(),
  note: z.string().nullable().optional(),
});

const updateNeededSchema = z.object({
  quantity: z.number().int().positive().optional(),
  unit: z.string().max(16).nullable().optional(),
  note: z.string().nullable().optional(),
});

const NeededProductBaseSchema = z.object({
  id: z.string(),
  productId: z.string(),
  householdId: z.string(),
  addedById: z.string(),
  quantity: z.number(),
  unit: z.string().nullable(),
  note: z.string().nullable(),
  createdAt: z.iso.datetime(),
});

const NeededProductSchema = NeededProductBaseSchema.extend({
  product: z.object({
    name: z.string(),
    description: z.string().nullable(),
    defaultUnit: z.string(),
  }),
});

export const NeededProductModel = {
  getAll: {
    params: householdIdSchema,
    response: createSuccessResponseSchema(z.array(NeededProductSchema)),
  },
  create: {
    params: householdIdSchema,
    body: markNeededSchema,
    response: createSuccessResponseSchema(NeededProductBaseSchema.optional()), // FIXME: remove optional
  },
  update: {
    params: neededProductIdSchema,
    body: updateNeededSchema,
    response: createSuccessResponseSchema(NeededProductBaseSchema.optional()), // FIXME: remove optional
  },
  delete: {
    params: neededProductIdSchema,
    response: createSuccessResponseSchema(z.object({ message: z.string() })),
  },
};

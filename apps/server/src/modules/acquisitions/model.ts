import { z } from "zod";
import { createSuccessResponseSchema } from "@/utils/responses";

const householdIdSchema = z.object({
  householdId: z.uuidv7("Invalid UUID format"),
});

const listAcquisitionsSchema = z.object({
  limit: z.coerce.number().int().positive().max(100).optional().default(50),
  offset: z.coerce.number().int().nonnegative().optional().default(0),
});

const createAcquisitionSchema = z.object({
  productId: z.uuidv7("Invalid UUID format"),
  quantity: z.number().int().positive().optional(),
  unit: z.string().max(16).optional(),
  price: z.number().int().nonnegative().nullable().optional(),
  note: z.string().nullable().optional(),
});

const AcquisitionSchema = z.object({
  id: z.string(),
  productId: z.string(),
  householdId: z.string(),
  acquiredById: z.string(),
  quantity: z.number(),
  unit: z.string(),
  price: z.number().nullable(),
  note: z.string().nullable(),
  acquiredAt: z.iso.datetime(),
  productName: z.string(),
});

const AcquisitionBaseSchema = z.object({
  id: z.string(),
  productId: z.string(),
  householdId: z.string(),
  acquiredById: z.string(),
  quantity: z.number(),
  unit: z.string(),
  price: z.number().nullable(),
  note: z.string().nullable(),
  acquiredAt: z.iso.datetime(),
});

export const AcquisitionModel = {
  getAll: {
    params: householdIdSchema,
    query: listAcquisitionsSchema,
    response: createSuccessResponseSchema(z.array(AcquisitionSchema)),
  },
  create: {
    params: householdIdSchema,
    body: createAcquisitionSchema,
    response: createSuccessResponseSchema(AcquisitionBaseSchema.optional()), // FIXME: remove optional
  },
};

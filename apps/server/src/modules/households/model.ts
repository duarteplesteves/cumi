import { z } from "zod";
import { createSuccessResponseSchema } from "@/utils/responses";

const householdIdSchema = z.object({
  householdId: z.uuidv7("Invalid UUID format"),
});

const createHouseholdSchema = z.object({
  name: z.string().min(1, "Name must not be empty"),
});

const updateHouseholdSchema = z.object({
  name: z.string().min(1, "Name must not be empty"),
});

const HouseholdSchema = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const HouseholdModel = {
  getAll: {
    response: createSuccessResponseSchema(z.array(HouseholdSchema)),
  },
  getById: {
    params: householdIdSchema,
    response: createSuccessResponseSchema(HouseholdSchema),
  },
  create: {
    body: createHouseholdSchema,
    response: createSuccessResponseSchema(HouseholdSchema),
  },
  update: {
    params: householdIdSchema,
    body: updateHouseholdSchema,
    response: createSuccessResponseSchema(HouseholdSchema.optional()), // FIXME: remove optional
  },
  delete: {
    params: householdIdSchema,
    response: createSuccessResponseSchema(z.object({ message: z.string() })),
  },
};

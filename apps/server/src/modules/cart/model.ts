import z from "zod";
import { createSuccessResponseSchema } from "@/utils/responses";

const CartItemSchema = z.object({
  id: z.uuidv7(),
  productId: z.uuidv7(),
  quantity: z.number(),
  unit: z.string().nullable(),
  note: z.string().nullable(),
  createdAt: z.iso.datetime(),
  addedById: z.uuidv7(),
  householdId: z.uuidv7(),
  householdName: z.string(),
  productName: z.string(),
  productDescription: z.string().nullable(),
  productDefaultUnit: z.string(),
});

const ResponseDataSchema = z.array(
  z.object({
    householdId: z.string(),
    householdName: z.string(),
    items: z.array(CartItemSchema),
  })
);

export const CartModel = {
  get: { response: createSuccessResponseSchema(ResponseDataSchema) },
};

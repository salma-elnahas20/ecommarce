import * as z from "zod";
import { checkoutSchema } from "./checkout.schema";

export const profileSchema = z.object({
  name: z.string().trim().nonempty("Name is Required").min(3, "min chars is 3").max(20, "max chars is 20"),
  email: z
    .string()
    .trim()
    .nonempty("Email is Required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),
  phone: z
    .string()
    .nonempty("Phone is Required")
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number (e.g. 01012345678)"),
});

export const addressSchema = checkoutSchema.extend({
  name: z.string().trim().nonempty("Address name is Required").min(2, "min chars is 2"),
});

export type ProfileSchemaType = z.infer<typeof profileSchema>;
export type AddressSchemaType = z.infer<typeof addressSchema>;

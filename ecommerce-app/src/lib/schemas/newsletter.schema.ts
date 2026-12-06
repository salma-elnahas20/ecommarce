import * as z from "zod";

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is Required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),
});

export type NewsletterSchemaType = z.infer<typeof newsletterSchema>;

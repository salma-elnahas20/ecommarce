import * as z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is Required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),

  password: z.string().nonempty("Password is Required"),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;

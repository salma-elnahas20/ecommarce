import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .nonempty("Name is Required")
      .min(3, "min chars is 3")
      .max(20, "max chars is 20"),

    email: z
      .string()
      .trim()
      .nonempty("Email is Required")
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),

    password: z
      .string()
      .nonempty("Password is Required")
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
        "Min 8 chars, with at least one letter and one number"
      ),

    rePassword: z.string().nonempty("Confirm your password"),

    phone: z
      .string()
      .nonempty("Phone is Required")
      .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number (e.g. 01012345678)"),

    terms: z.boolean().refine((value) => value, "You must accept the terms"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

export type RegisterSchemaType = z.infer<typeof registerSchema>;

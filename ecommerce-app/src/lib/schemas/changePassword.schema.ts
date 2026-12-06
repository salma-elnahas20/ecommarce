import * as z from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().nonempty("Current password is Required"),

    password: z
      .string()
      .nonempty("New password is Required")
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
        "Min 8 chars, with at least one letter and one number"
      ),

    rePassword: z.string().nonempty("Confirm your new password"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

export type ChangePasswordSchemaType = z.infer<typeof changePasswordSchema>;

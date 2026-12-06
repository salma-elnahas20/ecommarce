import * as z from "zod";

export const forgotEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("Email is Required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),
});

export const resetCodeSchema = z.object({
  resetCode: z
    .string()
    .trim()
    .nonempty("Reset code is Required")
    .regex(/^[0-9]{4,8}$/, "Enter the numeric code we sent to your email"),
});

export const newPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .nonempty("New password is Required")
      .regex(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, "Min 8 chars, with at least one letter and one number"),
    rePassword: z.string().nonempty("Confirm your new password"),
  })
  .refine((data) => data.newPassword === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

export type ForgotEmailSchemaType = z.infer<typeof forgotEmailSchema>;
export type ResetCodeSchemaType = z.infer<typeof resetCodeSchema>;
export type NewPasswordSchemaType = z.infer<typeof newPasswordSchema>;

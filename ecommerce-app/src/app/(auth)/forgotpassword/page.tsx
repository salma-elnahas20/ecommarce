"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  forgotEmailSchema,
  ForgotEmailSchemaType,
  newPasswordSchema,
  NewPasswordSchemaType,
  resetCodeSchema,
  ResetCodeSchemaType,
} from "@/lib/schemas/forgotPassword.schema";
import { forgotPassword, resetPassword, verifyResetCode } from "@/services/auth.services";

type Step = "email" | "code" | "password";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");

  const emailForm = useForm<ForgotEmailSchemaType>({
    mode: "all",
    resolver: zodResolver(forgotEmailSchema),
    defaultValues: { email: "" },
  });

  const codeForm = useForm<ResetCodeSchemaType>({
    mode: "all",
    resolver: zodResolver(resetCodeSchema),
    defaultValues: { resetCode: "" },
  });

  const passwordForm = useForm<NewPasswordSchemaType>({
    mode: "all",
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { newPassword: "", rePassword: "" },
  });

  async function handleSendCode(values: ForgotEmailSchemaType) {
    const result = await forgotPassword(values.email);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    setEmail(values.email);
    toast.success(result.message);
    setStep("code");
  }

  async function handleVerifyCode(values: ResetCodeSchemaType) {
    const result = await verifyResetCode(values.resetCode);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success("Code verified");
    setStep("password");
  }

  async function handleResetPassword(values: NewPasswordSchemaType) {
    const result = await resetPassword(email, values.newPassword);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success("Password reset, please sign in with your new password");
    router.push("/login");
  }

  return (
    <Card className="rounded-2xl py-0 shadow-lg">
      <CardContent className="space-y-6 p-8">
        <div className="space-y-1 text-center">
          <h1 className="font-heading text-2xl font-bold">Forgot Password</h1>
          <p className="text-sm text-muted-foreground">
            {step === "email" && "Enter your email and we will send you a reset code"}
            {step === "code" && `Enter the code we sent to ${email}`}
            {step === "password" && "Choose your new password"}
          </p>
        </div>

        {step === "email" && (
          <form onSubmit={emailForm.handleSubmit(handleSendCode)} className="space-y-5">
            <Controller
              name="email"
              control={emailForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="forgot-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    className="h-12"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button type="submit" size="lg" className="h-12 w-full" disabled={emailForm.formState.isSubmitting}>
              {emailForm.formState.isSubmitting && <Spinner />}
              Send Reset Code
            </Button>
          </form>
        )}

        {step === "code" && (
          <form onSubmit={codeForm.handleSubmit(handleVerifyCode)} className="space-y-5">
            <Controller
              name="resetCode"
              control={codeForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="reset-code">Reset Code</FieldLabel>
                  <Input
                    {...field}
                    id="reset-code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. 123456"
                    className="h-12 tracking-widest"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button type="submit" size="lg" className="h-12 w-full" disabled={codeForm.formState.isSubmitting}>
              {codeForm.formState.isSubmitting && <Spinner />}
              Verify Code
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={() => setStep("email")}>
              Use a different email
            </Button>
          </form>
        )}

        {step === "password" && (
          <form onSubmit={passwordForm.handleSubmit(handleResetPassword)} className="space-y-5">
            <Controller
              name="newPassword"
              control={passwordForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-password">New Password</FieldLabel>
                  <Input
                    {...field}
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    className="h-12"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="rePassword"
              control={passwordForm.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="re-password">Confirm New Password</FieldLabel>
                  <Input
                    {...field}
                    id="re-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    className="h-12"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button type="submit" size="lg" className="h-12 w-full" disabled={passwordForm.formState.isSubmitting}>
              {passwordForm.formState.isSubmitting && <Spinner />}
              Reset Password
            </Button>
          </form>
        )}

        <p className="text-center text-sm text-muted-foreground">
          Remembered it?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Back to Sign In
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

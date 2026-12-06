"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signOut, useSession } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  changePasswordSchema,
  ChangePasswordSchemaType,
} from "@/lib/schemas/changePassword.schema";
import { changeUserPassword } from "@/services/auth.services";

const passwordFields = [
  { name: "currentPassword", label: "Current Password", autoComplete: "current-password" },
  { name: "password", label: "New Password", autoComplete: "new-password" },
  { name: "rePassword", label: "Confirm New Password", autoComplete: "new-password" },
] as const;

export default function ChangePasswordPage() {
  const router = useRouter();
  const { status } = useSession();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<ChangePasswordSchemaType>({
    mode: "all",
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
  });

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login?callbackUrl=/changepassword");
  }, [status, router]);

  async function handleChangePassword(values: ChangePasswordSchemaType) {
    const result = await changeUserPassword(values);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success("Password changed, please sign in again");
    await signOut({ callbackUrl: "/login" });
  }

  return (
    <Card className="rounded-2xl py-0 shadow-lg">
      <CardContent className="space-y-6 p-8">
        <div className="space-y-1 text-center">
          <h1 className="font-heading text-2xl font-bold">Change Password</h1>
          <p className="text-sm text-muted-foreground">Keep your account secure</p>
        </div>

        <form onSubmit={handleSubmit(handleChangePassword)} className="space-y-5">
          {passwordFields.map((item) => (
            <Controller
              key={item.name}
              name={item.name}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>{item.label}</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    autoComplete={item.autoComplete}
                    aria-invalid={fieldState.invalid}
                    className="h-12"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          ))}

          <Button type="submit" size="lg" className="h-12 w-full" disabled={isSubmitting}>
            {isSubmitting && <Spinner />}
            Update Password
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

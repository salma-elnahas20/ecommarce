"use server";

import { RegisterSchemaType } from "@/lib/schemas/register.schema";
import { ChangePasswordSchemaType } from "@/lib/schemas/changePassword.schema";
import { ProfileSchemaType } from "@/lib/schemas/profile.schema";
import { getUserToken } from "@/lib/get-user-token";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function registerUser(values: RegisterSchemaType) {
  const response = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      password: values.password,
      rePassword: values.rePassword,
      phone: values.phone,
    }),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "Something went wrong",
  };
}

export async function changeUserPassword(values: ChangePasswordSchemaType) {
  const token = await getUserToken();
  if (!token) return { ok: false, message: "Please login first" };

  const response = await fetch(`${baseUrl}/api/v1/users/changeMyPassword`, {
    method: "PUT",
    headers: { token, "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "Something went wrong",
  };
}


export async function forgotPassword(email: string) {
  const response = await fetch(`${baseUrl}/api/v1/auth/forgotPasswords`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "Something went wrong",
  };
}

export async function verifyResetCode(resetCode: string) {
  const response = await fetch(`${baseUrl}/api/v1/auth/verifyResetCode`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resetCode }),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? (data.status as string) ?? "Something went wrong",
  };
}

export async function resetPassword(email: string, newPassword: string) {
  const response = await fetch(`${baseUrl}/api/v1/auth/resetPassword`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, newPassword }),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "Password reset successfully",
  };
}


export async function verifyUserToken() {
  const token = await getUserToken();
  if (!token) return { ok: false };

  const response = await fetch(`${baseUrl}/api/v1/auth/verifyToken`, {
    headers: { token },
    cache: "no-store",
  });

  return { ok: response.ok };
}

export async function updateUserData(values: ProfileSchemaType) {
  const token = await getUserToken();
  if (!token) return { ok: false, message: "Please login first" };

  const response = await fetch(`${baseUrl}/api/v1/users/updateMe`, {
    method: "PUT",
    headers: { token, "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? (data.errors?.msg as string) ?? "Something went wrong",
  };
}

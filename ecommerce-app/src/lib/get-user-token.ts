import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getUserToken(): Promise<string | null> {
  const cookieStore = await cookies();

  const sessionCookie =
    cookieStore.get("__Secure-next-auth.session-token")?.value ??
    cookieStore.get("next-auth.session-token")?.value;

  if (!sessionCookie) return null;

  try {
    const decoded = await decode({
      token: sessionCookie,
      secret: process.env.NEXTAUTH_SECRET!,
    });
    return (decoded?.token as string) ?? null;
  } catch {
    return null;
  }
}

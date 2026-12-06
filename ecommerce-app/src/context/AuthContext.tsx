"use client";

import { createContext, useContext } from "react";
import { SessionProvider, signOut, useSession } from "next-auth/react";

type AuthContextType = {
  isAuthenticated: boolean;
  isLoading: boolean;
  userName: string | null;
  userId: string | null;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  userName: null,
  userId: null,
  logout: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

function AuthState({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: status === "authenticated",
        isLoading: status === "loading",
        userName: session?.user?.name ?? null,
        userId: session?.user?.id ?? null,
        logout: async () => {
          await signOut({ callbackUrl: "/login" });
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthState>{children}</AuthState>
    </SessionProvider>
  );
}

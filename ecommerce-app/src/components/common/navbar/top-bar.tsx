"use client";

import Link from "next/link";
import { Mail, Phone, Truck } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export default function TopBar() {
  const { data: session, status } = useSession();

  return (
    <div className="hidden border-b border-gray-200 bg-white text-xs text-gray-600 lg:block">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Truck className="size-3.5 text-[#0AAD0A]" />
            Free Shipping on Orders 500 EGP
          </span>
          <span>New Arrivals Daily</span>
        </div>

        <div className="flex items-center gap-4">
          <a href="tel:+18001234567" className="flex items-center gap-1.5 hover:text-[#0AAD0A]">
            <Phone className="size-3.5" />
            +1 (800) 123-4567
          </a>
          <a href="mailto:support@freshcart.com" className="flex items-center gap-1.5 hover:text-[#0AAD0A]">
            <Mail className="size-3.5" />
            support@freshcart.com
          </a>

          <span className="h-4 w-px bg-gray-200" />

          {status === "authenticated" ? (
            <>
              <span className="font-medium text-[#21313C]">{session?.user?.name}</span>
              <button
                type="button"
                className="cursor-pointer hover:text-[#0AAD0A]"
                onClick={() => signOut({ callbackUrl: "/login" })}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-[#0AAD0A]">
                Sign In
              </Link>
              <Link href="/register" className="hover:text-[#0AAD0A]">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

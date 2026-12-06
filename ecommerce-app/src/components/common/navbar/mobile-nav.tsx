"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../ui/sheet";
import NavLinks from "./../navbar/nav-links";
import SearchForm from "./../navbar/search-form";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const { status } = useSession();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="lg:hidden"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation and search
          </SheetDescription>
        </SheetHeader>

        <SearchForm onSearch={close} />
        <NavLinks orientation="vertical" onNavigate={close} />

        <Separator />

        {status === "authenticated" ? (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              close();
              signOut({ callbackUrl: "/login" });
            }}
          >
            Sign out
          </Button>
        ) : (
          <div className="flex gap-3">
            <Button asChild variant="outline" className="flex-1">
              <Link href="/login" onClick={close}>Sign in</Link>
            </Button>
            <Button asChild className="flex-1">
              <Link href="/register" onClick={close}>Sign up</Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

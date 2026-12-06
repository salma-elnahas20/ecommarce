
import { Suspense } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "./../ui/button";
import Logo from "././navbar/logo";
import MobileNav from "././navbar/mobile-nav";
import NavLinks from "././navbar/nav-links";
import SearchForm from "././navbar/search-form";
import TopBar from "././navbar/top-bar";
import CartLink from "././navbar/cart-link";
import UserMenu from "././navbar/user-menu";

export default function Navbar() {
  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8"
        >
          <Logo />

          <SearchForm className="hidden max-w-sm lg:block" />

          <div className="hidden lg:block">
            <Suspense fallback={<div className="h-8 w-48" />}>
              <NavLinks />
            </Suspense>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" size="icon">
              <Link href="/wishlist" aria-label="Wishlist">
                <Heart className="size-5" />
              </Link>
            </Button>

            <CartLink />
            <UserMenu />
            <MobileNav />
          </div>
        </nav>
      </header>
    </>
  );
}

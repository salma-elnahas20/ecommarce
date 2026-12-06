"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import CategoriesDropdown from "./categories-dropdown";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Orders", href: "/allorders" },
] as const;

type NavLinksProps = {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

export default function NavLinks({
  orientation = "horizontal",
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <ul
      className={cn(
        "flex gap-1",
        orientation === "vertical" ? "flex-col" : "items-center gap-6"
      )}
    >
      {NAV_LINKS.map(({ label, href }) => (
        <li key={href}>
          {href === "/categories" && orientation === "horizontal" ? (
            <CategoriesDropdown />
          ) : (
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "text-sm font-medium transition-colors hover:text-[#0AAD0A]",
                orientation === "vertical" &&
                  "block rounded-md px-3 py-2.5 hover:bg-green-50",
                isActive(href) ? "text-[#0AAD0A]" : "text-[#21313C]"
              )}
            >
              {label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
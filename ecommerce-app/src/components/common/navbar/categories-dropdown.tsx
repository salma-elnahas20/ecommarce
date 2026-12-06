
"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categories = [
  {
    name: "All Categories",
    href: "/categories",
  },
  {
    name: "Electronics",
    href: "/products?category=6439d58a0049ad0b52b9003f",
  },
  {
    name: "Women's Fashion",
    href: "/products?category=6439d5b90049ad0b52b90048",
  },
  {
    name: "Men's Fashion",
    href: "/products?category=6439d2d167d9aa4ca970649f",
  },
  {
    name: "Beauty & Health",
    href: "/products?category=6439d40367d9aa4ca97064a8",
  },
];

export default function CategoriesDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="link"
          className="h-auto gap-1 p-0 text-sm font-medium text-[#21313C] no-underline hover:text-[#0AAD0A] hover:no-underline data-[state=open]:text-[#0AAD0A]"
        >
          Categories
          <ChevronDown className="size-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="w-56">
        {categories.map((category) => (
          <DropdownMenuItem key={category.name} asChild>
            <Link
              href={category.href}
              className={
                category.name === "All Categories"
                  ? "font-medium text-[#0AAD0A]"
                  : ""
              }
            >
              {category.name}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

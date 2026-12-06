"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { Button } from "./../../ui/button";
import { Input } from "./../../ui/input";
import { cn } from "@/lib/utils";
import { searchSchema, SearchSchemaType } from "@/lib/schemas/search.schema";

type SearchFormProps = {
  className?: string;
  onSearch?: () => void;
};

export default function SearchForm({ className, onSearch }: SearchFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchSchemaType>({
    resolver: zodResolver(searchSchema),
    defaultValues: { search: "" },
  });

  function handleSearch(values: SearchSchemaType) {
    router.push(`/products?search=${encodeURIComponent(values.search)}`);
    onSearch?.();
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit(handleSearch)}
      className={cn("relative w-full", className)}
    >
      <Input
        {...register("search")}
        type="search"
        placeholder="Search for products"
        aria-label="Search for products"
        aria-invalid={!!errors.search}
        className="pr-11"
      />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        aria-label="Search"
        className="absolute right-1 top-1 size-8"
      >
        <Search />
      </Button>
    </form>
  );
}

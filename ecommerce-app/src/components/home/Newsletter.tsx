"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema, NewsletterSchemaType } from "@/lib/schemas/newsletter.schema";

export default function Newsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterSchemaType>({
    mode: "all",
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  function handleSubscribe() {
    toast.success("Thanks for subscribing!");
    reset();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 rounded-2xl bg-green-50 p-8 lg:grid-cols-2 lg:p-12">
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#0AAD0A]">Newsletter · 50,000+ subscribers</p>
          <h2 className="font-heading text-2xl font-bold text-[#21313C] sm:text-3xl">
            Get the Freshest Updates Delivered Free
          </h2>
          <p className="text-gray-600">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
            <li>Fresh Picks Weekly</li>
            <li>Free Delivery Codes</li>
            <li>Members-Only Deals</li>
          </ul>
        </div>

        <form noValidate onSubmit={handleSubmit(handleSubscribe)} className="flex flex-col justify-center gap-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              {...register("email")}
              type="email"
              aria-invalid={!!errors.email}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="h-12"
            />
            <Button type="submit" size="lg" className="h-12">
              Subscribe
            </Button>
          </div>
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          <p className="text-xs text-gray-500">✨ Unsubscribe anytime. No spam, ever.</p>
        </form>
      </div>
    </section>
  );
}

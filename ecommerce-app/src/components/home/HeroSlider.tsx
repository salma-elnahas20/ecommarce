"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    primary: { label: "Shop Now", href: "/products" },
    secondary: { label: "View Deals", href: "/products" },
  },
  {
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    primary: { label: "Shop Now", href: "/products" },
    secondary: { label: "Learn More", href: "/categories" },
  },
  {
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    primary: { label: "Order Now", href: "/products" },
    secondary: { label: "Delivery Info", href: "/shipping" },
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => setCurrent((index + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative h-[320px] overflow-hidden bg-linear-to-r from-[#0AAD0A] to-[#16c216] sm:h-[400px]"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          aria-hidden={index !== current}
          className={cn(
            "absolute inset-0 flex items-center transition-opacity duration-700",
            index === current ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-12">
            <div className="max-w-xl space-y-4 text-white">
              <h2 className="font-heading text-3xl font-bold sm:text-5xl">{slide.title}</h2>
              <p className="text-lg sm:text-xl">{slide.text}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg" className="bg-white text-[#0AAD0A] hover:bg-gray-100">
                  <Link href={slide.primary.href}>{slide.primary.label}</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={slide.secondary.href}>{slide.secondary.label}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => goTo(current - 1)}
        className="absolute top-1/2 left-3 hidden size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 sm:flex"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => goTo(current + 1)}
        className="absolute top-1/2 right-3 hidden size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 sm:flex"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goTo(index)}
            className={cn(
              "h-2 cursor-pointer rounded-full transition-all",
              index === current ? "w-6 bg-white" : "w-2 bg-white/50"
            )}
          />
        ))}
      </div>
    </section>
  );
}

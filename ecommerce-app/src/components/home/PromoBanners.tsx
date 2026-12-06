import Link from "next/link";
import { Button } from "@/components/ui/button";

const promos = [
  {
    badge: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    off: "40% OFF",
    code: "ORGANIC40",
    cta: "Shop Now",
    href: "/products",
    className: "from-green-600 to-green-500",
  },
  {
    badge: "✨ New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    off: "25% OFF",
    code: "FRESH25",
    cta: "Explore Now",
    href: "/products",
    className: "from-orange-500 to-amber-500",
  },
];

export default function PromoBanners() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-2">
      {promos.map((promo) => (
        <div
          key={promo.title}
          className={`space-y-3 rounded-2xl bg-linear-to-r p-8 text-white ${promo.className}`}
        >
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
            {promo.badge}
          </span>
          <h3 className="font-heading text-2xl font-bold">{promo.title}</h3>
          <p className="text-white/90">{promo.text}</p>
          <p className="flex items-center gap-3 text-sm">
            <span className="rounded-md bg-white px-2 py-1 font-bold text-[#21313C]">
              {promo.off}
            </span>
            Use code: <strong>{promo.code}</strong>
          </p>
          <Button asChild className="bg-white text-[#21313C] hover:bg-gray-100">
            <Link href={promo.href}>{promo.cta}</Link>
          </Button>
        </div>
      ))}
    </section>
  );
}

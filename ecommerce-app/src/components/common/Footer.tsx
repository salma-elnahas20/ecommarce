import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, RotateCcw, ShieldCheck, Headphones, Truck } from "lucide-react";

const perks = [
  { label: "Free Shipping", text: "On orders over 500 EGP", icon: Truck },
  { label: "Easy Returns", text: "14-day return policy", icon: RotateCcw },
  { label: "Secure Payment", text: "100% secure checkout", icon: ShieldCheck },
  { label: "24/7 Support", text: "Contact us anytime", icon: Headphones },
];

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Order History", href: "/allorders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Center", href: "/help" },
      { label: "Shipping Info", href: "/shipping" },
      { label: "Returns & Refunds", href: "/returns" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ul className="grid grid-cols-2 gap-6 border-b border-gray-200 py-8 lg:grid-cols-4">
          {perks.map(({ label, text, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#0AAD0A]">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#21313C]">{label}</p>
                <p className="text-xs text-gray-500">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-10 py-10 lg:grid-cols-6">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" aria-label="FreshCart home">
              <Image
                src="/images/freshcart-logo.svg"
                alt="FreshCart"
                width={160}
                height={31}
                className="h-7 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-600">
              FreshCart is your one-stop destination for quality products. From fashion to
              electronics, we bring you the best brands at competitive prices with a seamless
              shopping experience.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-[#0AAD0A]" />
                +1 (800) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-[#0AAD0A]" />
                support@freshcart.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-[#0AAD0A]" />
                123 Commerce Street, New York, NY 10001
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-sm font-bold text-[#21313C]">{column.title}</h3>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 transition-colors hover:text-[#0AAD0A]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 py-6 text-sm text-gray-500">
          <p>© 2026 FreshCart. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>PayPal</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

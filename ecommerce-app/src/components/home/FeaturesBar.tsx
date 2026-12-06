import { Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const features = [
  { title: "Free Shipping", text: "On orders over 500 EGP", icon: Truck },
  { title: "Secure Payment", text: "100% secure transactions", icon: ShieldCheck },
  { title: "Easy Returns", text: "14-day return policy", icon: RotateCcw },
  { title: "24/7 Support", text: "Dedicated support team", icon: Headphones },
];

export default function FeaturesBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, text, icon: Icon }) => (
          <li
            key={title}
            className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#0AAD0A]">
              <Icon className="size-6" />
            </span>
            <div>
              <h3 className="font-semibold text-[#21313C]">{title}</h3>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

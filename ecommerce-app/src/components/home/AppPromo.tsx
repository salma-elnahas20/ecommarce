import { Button } from "@/components/ui/button";

export default function AppPromo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="space-y-4 rounded-2xl bg-[#21313C] p-8 text-white lg:p-12">
        <p className="text-sm font-medium text-green-400">📱 MOBILE APP</p>
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">Shop Faster on Our App</h2>
        <p className="text-gray-300">Get app-exclusive deals &amp; 15% off your first order.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
            Download on App Store
          </Button>
          <Button variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
            Get it on Google Play
          </Button>
        </div>
        <p className="text-sm text-gray-400">★★★★★ 4.9 • 100K+ downloads</p>
      </div>
    </section>
  );
}

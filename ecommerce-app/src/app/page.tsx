
import { Suspense } from "react";

import HeroSlider from "@/components/home/HeroSlider";
import FeaturesBar from "@/components/home/FeaturesBar";
import CategoriesSection from "@/components/home/CategoriesSection";
import PromoBanners from "@/components/home/PromoBanners";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Newsletter from "@/components/home/Newsletter";
import AppPromo from "@/components/home/AppPromo";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <FeaturesBar />
      <CategoriesSection />
      <PromoBanners />

      <Suspense fallback={<p>Loading products...</p>}>
        <FeaturedProducts />
      </Suspense>

      <Newsletter />
      <AppPromo />
    </div>
  );
}

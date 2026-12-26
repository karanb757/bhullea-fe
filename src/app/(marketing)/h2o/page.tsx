import { ProductHero } from "@/components/sections/h2o/product-hero";
import { FeatureIcons } from "@/components/sections/h2o/feature-icons";
import { TheWater } from "@/components/sections/h2o/the-water";
import { WaterDetails } from "@/components/sections/h2o/water-details";

export const metadata = {
  title: "BHULLEA H₂O — Premium Heritage Water",
  description: "Naturally sourced. Carefully purified. Thoughtfully bottled.",
};

export default function H2OPage() {
  return (
    <>
      <ProductHero />
      <FeatureIcons />
      <TheWater />
      <WaterDetails />
    </>
  );
}

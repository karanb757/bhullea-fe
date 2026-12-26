import { Chapters } from "@/components/sections/brands/chapters";
import { Hero } from "@/components/sections/home/hero";
import { Human } from "@/components/sections/home/human";
import { Bottle, Closing, LatestStories, PromiseSection, Seal } from "@/components/sections/home/story";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Human />
      <Bottle />
      <Seal />
      <PromiseSection />
      <Chapters />
      <LatestStories />
      <Closing />
    </>
  );
}

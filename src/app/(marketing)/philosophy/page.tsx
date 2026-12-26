import { PageHero } from "@/components/layout/page-hero";
import { PhilosophyList } from "@/components/sections/philosophy/philosophy-list";

export const metadata = {
  title: "Our Philosophy",
  description: "Guided by timeless values. Driven by a brighter future.",
};

export default function PhilosophyPage() {
  return (
    <>
      <PageHero
        title="Our Philosophy"
        lines={["Guided by timeless values.", "Driven by a brighter future."]}
        image="/images/journal/sustainability.png"
        alt="Misty hills and forest at sunrise"
      />
      <PhilosophyList />
    </>
  );
}

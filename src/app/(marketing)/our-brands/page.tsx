import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { BrandsGrid } from "@/components/sections/brands/brands-grid";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

export const metadata = {
  title: "Our Brands",
  description: "A growing family of brands, built for a better tomorrow.",
};

export default function OurBrandsPage() {
  return (
    <>
      <PageHero
        title="Our Brands"
        lines={["A growing family of brands,", "built for a better tomorrow."]}
        image="/images/hero/h2o-stream.png"
        alt="River running through a mountain valley"
      />
      <Section className="bg-cream">
        <Container className="max-w-5xl">
          <BrandsGrid />
        </Container>
      </Section>
      <section className="relative flex min-h-80 items-center justify-center overflow-hidden bg-charcoal px-6 text-center text-cream">
        <Image src="/images/journal/hero.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#0a1520]/60" />
        <blockquote className="relative text-2xl leading-snug md:text-3xl">
          “Different brands. A shared purpose.
          <br />A brighter tomorrow.”
        </blockquote>
      </section>
    </>
  );
}

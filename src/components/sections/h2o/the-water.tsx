import Image from "next/image";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";

export function TheWater() {
  return (
    <Section id="the-water" className="bg-cream pt-6 lg:pt-10">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[9/10] overflow-hidden rounded-sm">
            <Image
              src="/images/hero/h2o-stream.png"
              alt="Mountain stream running over rocks"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl uppercase">The Water</h2>
          <p className="mt-5 text-xl leading-relaxed text-ink/85">
            Naturally sourced. Carefully purified. Thoughtfully bottled. BHULLEA H₂O is more than water — it is a
            promise of purity, crafted with modern technology and a deep respect for nature.
          </p>
          <CTAButton href="#the-source" variant="outlineDark" className="mt-7">
            Learn More
          </CTAButton>
        </Reveal>
      </Container>
    </Section>
  );
}

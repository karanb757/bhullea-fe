import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { CTAButton } from "@/components/shared/cta-button";

export const metadata = {
  title: "Shop",
  description: "Shop BHULLEA H₂O premium water. Coming soon.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        title="Shop"
        lines={["BHULLEA H₂O — Premium Water"]}
        image="/images/hero/h2o-stream.png"
        alt="Mountain stream"
      />

      {/* Coming soon */}
      <Section className="bg-cream text-charcoal">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="font-display text-xs uppercase tracking-widest text-gold">
                Coming Soon
              </p>
              <h2 className="mt-4 font-heading text-4xl leading-tight">
                Our store is on its way.
              </h2>
              <p className="mt-6 leading-relaxed text-charcoal/60">
                We&apos;re putting the finishing touches on the BHULLEA H₂O shop.
                In the meantime, explore more about our water.
              </p>
              <CTAButton href="/h2o" className="mt-8">
                Explore H₂O
              </CTAButton>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

import { PageHero } from "@/components/layout/page-hero";
import { Chapters } from "@/components/sections/brands/chapters";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { H2O } from "@/components/shared/h2o";
import { PhotoSplit } from "@/components/shared/photo-split";
import { Section } from "@/components/shared/section";

export const metadata = {
  title: "Our Brands",
  description: "BHULLEA H₂O is our first chapter. More from the House of BHULLEA is coming soon.",
};

export default function OurBrandsPage() {
  return (
    <>
      <PageHero
        title="Our Brands"
        lines={["One House.", "Many chapters."]}
        image="/images/hero/h2o-stream.png"
        alt="River running through a mountain valley"
      />
      <Section className="bg-cream">
        <Container className="space-y-16">
          <PhotoSplit image="/images/photos/pour.jpg" alt="Water being poured into a glass" title={<>BHULLEA <H2O />: our first chapter</>}>
            <p>Water is on every table and in every journey. It is the plainest thing a house can offer, and the one where trust matters most.</p>
            <p>Know where it begins. Know how it is prepared. Know what goes into every bottle.</p>
            <CTAButton href="/h2o">Explore the water</CTAButton>
          </PhotoSplit>
          <PhotoSplit image="/images/photos/carafe.jpg" alt="A carafe of water with two glasses" title="For the home and for business" flip>
            <p>Order a single bottle, a set of 30 or a set of 90. For larger quantities, our seller team handles the request directly.</p>
            <CTAButton href="/shop" variant="outlineDark">Visit the shop</CTAButton>
          </PhotoSplit>
        </Container>
      </Section>
      <Chapters showWater={false} />
    </>
  );
}

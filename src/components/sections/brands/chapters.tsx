import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { H2O } from "@/components/shared/h2o";
import { Section } from "@/components/shared/section";

// Unannounced brands stay unnamed: add nothing here that hints at what they are.
const coming = ["misty-river", "starry-night", "archway", "silk"];

/** "One House, many chapters": BHULLEA H₂O and the unannounced ones. */
export function Chapters({ showWater = true }: { showWater?: boolean }) {
  return (
    <Section className="bg-charcoal text-cream">
      <Container>
        <h2 className="text-center text-4xl uppercase md:text-5xl">
          {showWater ? "One House. Many Chapters." : "Coming from the House of BHULLEA"}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-xl text-cream/75">
          Water is where our story begins. It will not be where our curiosity ends.
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {showWater && (
            <li>
              <Link href="/h2o" className="group relative flex h-80 items-end overflow-hidden rounded-sm">
                <Image src="/images/photos/waterfall.jpg" alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="relative w-full bg-linear-to-t from-black/90 to-transparent p-5 pt-16">
                  <span className="block text-2xl">BHULLEA <H2O /></span>
                  <span className="block text-cream/80">Our first chapter</span>
                </span>
              </Link>
            </li>
          )}
          {coming.map((image) => (
            <li key={image} className="relative flex h-80 items-end overflow-hidden rounded-sm">
              <Image src={`/images/photos/${image}.jpg`} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover brightness-50" />
              <p className="relative w-full p-5">
                <span className="block text-2xl">Coming Soon</span>
                <span className="block text-cream/70">A new chapter from the House</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <CTAButton href="/contact" variant="outline">Enquire about the House</CTAButton>
        </div>
      </Container>
    </Section>
  );
}

import { H2O } from "@/components/shared/h2o";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { Reveal } from "@/components/shared/reveal";

export function ProductHero() {
  return (
    <section className="relative flex min-h-[max(100svh,760px)] overflow-hidden bg-charcoal text-cream md:items-center">
      <Image
        src="/images/journal/hero.png"
        alt="Mountain stream at sunset"
        fill
        priority
        sizes="100vw"
        className="scale-105 object-cover blur-[3px]"
      />
      <div className="absolute inset-0 bg-linear-to-r from-[#0a1520]/80 via-[#0a1520]/45 to-[#0a1520]/20" />

      <Container className="relative z-10 pt-28 pb-12">
        <Reveal className="max-w-xl">
          <h1 className="text-5xl font-medium md:text-7xl">
            BHULLEA <H2O />
          </h1>
          <p className="mt-4 text-3xl leading-snug md:text-4xl">
            Crafted with Purity.
            <br />
            Rooted in Legacy.
          </p>
          <p className="mt-6 text-xl leading-snug text-cream/90">
            Pure water. Thoughtful design.
            <br />A healthier tomorrow.
          </p>
          <CTAButton href="#the-water" className="mt-7">
            Explore the Water
          </CTAButton>
          <Link href="/journal/story-behind-bhullea" className="group mt-10 flex w-fit items-center gap-4 text-lg">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/70 text-charcoal transition group-hover:bg-cream">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden />
            </span>
            Watch Our Story
          </Link>
        </Reveal>
      </Container>

      <Image
        src="/images/hero/bottle3.png"
        alt="BHULLEA H₂O bottle"
        width={1024}
        height={1536}
        priority
        sizes="(min-width: 768px) 500px, 200px"
        className="pointer-events-none absolute right-0 bottom-0 h-[30%] w-auto drop-shadow-2xl md:right-[5%] md:h-[82%]"
      />
    </section>
  );
}

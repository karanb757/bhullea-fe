import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { CTAButton } from "@/components/shared/cta-button";
import { Reveal } from "@/components/shared/reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-[max(100svh,780px)] flex-col overflow-hidden bg-charcoal text-cream">
      <Image
        src="/images/hero/home-hero1.png"
        alt="Mountain stream at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/15 to-black/45" />

      <Reveal className="relative flex flex-col items-center px-6 pt-24 text-center [text-shadow:0_2px_16px_rgb(0_0_0/0.55)] md:pt-28">
        <Image src="/icons/logo1.png" alt="" width={160} height={160} priority className="w-28 md:w-36" />
        <h1 className="mt-2 text-6xl leading-none font-medium tracking-wide md:text-8xl">BHULLEA</h1>
        <p className="mt-4 text-2xl leading-snug md:text-4xl">
          Crafted with Purity.
          <br />
          Rooted in Legacy.
        </p>
      </Reveal>

      <Reveal
        delay={0.15}
        className="relative mt-8 flex flex-col items-center px-6 text-center md:mt-14 md:mr-[22%]"
      >
        <p className="text-xl leading-snug [text-shadow:0_2px_12px_rgb(0_0_0/0.7)] md:text-2xl">
          A House of Brands,
          <br />
          Built for Generations.
        </p>
        <CTAButton href="/the-house" className="mt-5">
          Explore Our Story
        </CTAButton>
      </Reveal>

      <Image
        src="/images/hero/bottle3.png"
        alt="BHULLEA H₂O bottle"
        width={1024}
        height={1536}
        priority
        sizes="(min-width: 768px) 420px, 260px"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[34%] w-auto -translate-x-1/2 drop-shadow-2xl md:right-[2%] md:left-auto md:h-[53%] md:translate-x-0 xl:right-[9%] xl:h-[62%]"
      />

      <a
        href="#house"
        aria-label="Scroll to next section"
        className="absolute bottom-5 left-6 flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 text-gold md:left-1/2 md:-translate-x-1/2"
      >
        <ChevronDown className="h-5 w-5" aria-hidden />
      </a>
    </section>
  );
}

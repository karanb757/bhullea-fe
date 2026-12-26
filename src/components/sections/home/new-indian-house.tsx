import { Container } from "@/components/shared/container";
import { IconRow } from "@/components/shared/icon-row";
import { Reveal } from "@/components/shared/reveal";
import { pillars } from "@/data/values";
import { FirstChapterBanner } from "./first-chapter-banner";

export function NewIndianHouse() {
  return (
    <section id="house" className="bg-cream py-14 md:py-20">
      <Container>
        <Reveal className="text-center">
          <h2 className="text-3xl leading-snug font-semibold tracking-wide uppercase md:text-4xl">
            A New Indian House
            <br />
            For a Brighter Tomorrow
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 md:text-xl">
            BHULLEA is a house of brands rooted in purity, craftsmanship and a deeper responsibility — to people, to
            nature and to generations yet to come.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <IconRow items={pillars} />
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <FirstChapterBanner />
        </Reveal>
      </Container>
    </section>
  );
}

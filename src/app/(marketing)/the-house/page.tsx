import Image from "next/image";
import { HouseTabs } from "@/components/sections/house/house-tabs";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { people } from "@/data/house";

export const metadata = {
  title: "The House of BHULLEA",
  description:
    "A timeless vision. A brighter tomorrow. The story, vision, mission and values behind the House of BHULLEA.",
};

export default function TheHousePage() {
  return (
    <>
      <section className="relative flex min-h-[max(90svh,620px)] items-start overflow-hidden bg-charcoal md:items-center">
        <Image
          src="/images/house/story2.png"
          alt="Carved sandstone pavilion overlooking hills at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-transparent" />
        <Container className="relative flex justify-center pt-32 md:justify-end md:pt-0">
          <Reveal className="rounded-sm bg-cream/75 p-6 text-center text-charcoal md:bg-transparent md:p-0">
            <h1 className="text-4xl leading-tight font-medium uppercase sm:text-5xl lg:text-7xl">
              The House
              <br />
              of BHULLEA
            </h1>
            <p className="mt-5 text-xl leading-snug font-medium md:text-2xl">
              A timeless vision.
              <br />A brighter tomorrow.
            </p>
          </Reveal>
        </Container>
      </section>

      <HouseTabs />

      <section className="relative overflow-hidden bg-charcoal py-20 text-center text-cream md:py-28">
        <Image src="/images/photos/hands-team.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/70" />
        <Container className="relative max-w-3xl">
          <Reveal>
            <h2 className="text-4xl uppercase md:text-5xl">The People of BHULLEA</h2>
            <p className="mt-5 text-2xl leading-snug">
              A company may carry one name. But it is built by many hands.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-lg text-cream/80">
              {people.map((group) => (
                <li key={group}>{group}</li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

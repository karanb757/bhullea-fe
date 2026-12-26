import Image from "next/image";
import Link from "next/link";
import { Flower2, Hexagon, type LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/container";
import { IconRow } from "@/components/shared/icon-row";
import { Reveal } from "@/components/shared/reveal";
import { values } from "@/data/values";

export const metadata = {
  title: "The House of BHULLEA",
  description:
    "A timeless vision. A brighter tomorrow. The story, vision, mission and values behind the House of BHULLEA.",
};

const tabs = [
  { label: "Our Story", href: "#story" },
  { label: "Vision", href: "#vision" },
  { label: "Mission", href: "#mission" },
  { label: "Values", href: "#values" },
  { label: "Founder", href: "/journal/building-for-generations" },
];

const purpose: { id: string; title: string; icon: LucideIcon; body: string }[] = [
  {
    id: "vision",
    title: "Our Vision",
    icon: Flower2,
    body: "To create a family of world-class brands that enrich lives and protect what matters most.",
  },
  {
    id: "mission",
    title: "Our Mission",
    icon: Hexagon,
    body: "To build with integrity, deliver exceptional quality, and create long-term value for people, communities and the planet.",
  },
];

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

      <div className="bg-cream">
        <Container className="max-w-5xl">
          <nav aria-label="On this page" className="border-b border-charcoal/10">
            <ul className="flex flex-wrap justify-center gap-x-2 sm:justify-between">
              {tabs.map((tab, i) => (
                <li key={tab.label}>
                  <Link
                    href={tab.href}
                    className={`block border-b-2 px-3 py-3 text-lg sm:px-4 sm:py-4 font-semibold transition hover:border-gold-dark ${
                      i === 0 ? "border-gold-dark" : "border-transparent"
                    }`}
                  >
                    {tab.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section id="story" className="grid scroll-mt-20 items-center gap-10 py-14 md:grid-cols-[3fr_2fr]">
            <Reveal>
              <h2 className="text-4xl uppercase">Our Story</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">
                BHULLEA was born in Shivpuri, Madhya Pradesh, from a belief that progress does not have to mean
                leaving our roots behind. It can mean carrying them forward.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink/85">
                Our journey begins with water, but our ambition reaches much further — to build products,
                experiences and businesses that combine Indian heritage with contemporary craftsmanship. We want to
                create things that people don&apos;t simply purchase, but trust, remember and pass forward.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-square overflow-hidden rounded-sm">
                <Image
                  src="/images/house/story1.png"
                  alt="Heritage palace among the mountains"
                  fill
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </section>

          <div className="pb-8">
            {purpose.map(({ id, title, icon: Icon, body }) => (
              <section key={id} id={id} className="scroll-mt-20 border-t border-charcoal/10 py-10">
                <Reveal className="flex items-start gap-6 md:gap-12">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-charcoal/15 md:h-32 md:w-32">
                    <Icon className="h-10 w-10 md:h-16 md:w-16" strokeWidth={0.75} aria-hidden />
                  </div>
                  <div className="self-center">
                    <h2 className="text-3xl uppercase">{title}</h2>
                    <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/85 md:text-xl">{body}</p>
                  </div>
                </Reveal>
              </section>
            ))}
          </div>
        </Container>
      </div>

      <section id="values" className="scroll-mt-20 bg-[#0e0e0c] py-14 text-cream">
        <Container>
          <h2 className="mb-10 text-center text-3xl uppercase">Our Values</h2>
          <IconRow items={values} />
        </Container>
      </section>
    </>
  );
}

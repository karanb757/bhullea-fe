import Image from "next/image";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";

const moments = [
  { image: "family", alt: "A family eating together", text: "For the family gathered around the table." },
  { image: "traveller", alt: "Passengers at a train window", text: "For the traveller finding their way home." },
  { image: "celebration", alt: "A family celebrating at home", text: "For the celebration that becomes a memory." },
  { image: "entrepreneur", alt: "A blacksmith in a workshop", text: "For the entrepreneur building something from nothing." },
  { image: "child", alt: "A smiling child", text: "For the child who will inherit the world we leave behind." },
];

export function Human() {
  return (
    <Section id="house" className="bg-cream">
      <Container>
        <h2 className="mx-auto max-w-3xl text-center text-3xl leading-snug uppercase md:text-5xl">
          Built for people. Built for the moments between them.
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {moments.map((moment, i) => (
            <li key={moment.image} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Reveal>
                <figure className="relative flex aspect-[4/3] items-end overflow-hidden rounded-sm lg:aspect-auto lg:h-80">
                  <Image src={`/images/photos/${moment.image}.jpg`} alt={moment.alt} fill sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <figcaption className="relative w-full bg-linear-to-t from-black/85 to-transparent px-5 pt-16 pb-4 text-xl leading-snug text-cream">
                    {moment.text}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-2xl">BHULLEA is built for all of them.</p>
      </Container>
    </Section>
  );
}

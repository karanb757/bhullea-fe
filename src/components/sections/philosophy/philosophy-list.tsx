import Image from "next/image";
import { Plus } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { philosophyPillars } from "@/data/philosophy";

export function PhilosophyList() {
  return (
    <section className="bg-cream py-10 md:py-14">
      <Container className="max-w-5xl space-y-8">
        {philosophyPillars.map((pillar) => (
          <Reveal key={pillar.title}>
            <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,17rem)_auto_1fr] sm:gap-8">
              <div className="relative aspect-[17/10] overflow-hidden rounded-sm">
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  sizes="(min-width: 640px) 272px, 100vw"
                  className="object-cover"
                />
              </div>
              <span
                aria-hidden
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-gold-dark/30 text-gold-dark/70 sm:flex"
              >
                <Plus className="h-5 w-5" strokeWidth={1} />
              </span>
              <div>
                <h2 className="text-2xl font-semibold uppercase">{pillar.title}</h2>
                <p className="mt-2 max-w-md text-lg leading-snug text-ink/80">{pillar.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

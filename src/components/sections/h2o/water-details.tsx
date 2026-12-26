import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";

// Keep these to claims the business can substantiate.
const details = [
  {
    id: "the-source",
    title: "The Source",
    body: "Naturally sourced water, chosen with respect for the land it comes from.",
  },
  {
    id: "process",
    title: "Our Process",
    body: "Source, filtration, purification and bottling — each step handled with care.",
  },
  {
    id: "quality",
    title: "Quality",
    body: "We care about the details, because true quality is always in the details.",
  },
  {
    id: "bottle",
    title: "The Bottle",
    body: "A faceted glass bottle, designed to present the water simply and clearly.",
  },
];

export function WaterDetails() {
  return (
    <Section className="bg-charcoal text-cream">
      <Container className="grid gap-x-12 md:grid-cols-2">
        {details.map(({ id, title, body }) => (
          <div key={id} id={id} className="scroll-mt-24 border-t border-cream/15 py-8">
            <Reveal>
              <h2 className="text-3xl uppercase">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-cream/75">{body}</p>
            </Reveal>
          </div>
        ))}
      </Container>
    </Section>
  );
}

import Image from "next/image";
import { ProcessSteps } from "@/components/sections/h2o/process-steps";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { H2O } from "@/components/shared/h2o";
import { PhotoSplit } from "@/components/shared/photo-split";
import { Section } from "@/components/shared/section";
import { facts, faqs, generalBottling, generalStages } from "@/data/h2o";

function Heading({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-4xl uppercase">{title}</h2>
      {note && <p className="mt-4 text-lg opacity-75">{note}</p>}
    </div>
  );
}

export function WaterDetails() {
  return (
    <>
      <Section className="bg-cream">
        <Container>
          <PhotoSplit image="/images/photos/table-setting.jpg" alt="A glass carafe on a set table" title="Why water" flip>
            <p>Water carries nutrients, helps the body hold its temperature and is lost all day long, which is why it has to be replaced all day long.</p>
            <p>
              How much you need depends on heat, activity and health.{" "}
              <a className="underline" href="https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/" target="_blank" rel="noreferrer">
                The NHS guidance on drinks
              </a>{" "}
              is a sensible starting point.
            </p>
          </PhotoSplit>
        </Container>
      </Section>

      <Section id="the-source" className="bg-charcoal text-cream">
        <Container>
          <PhotoSplit image="/images/photos/stream.jpg" alt="A stream falling over mossy rocks" title="The source">
            {facts.source && <p className="text-xl">BHULLEA H₂O comes from: {facts.source}</p>}
            <p>Every water has a beginning: a spring, a well or borewell, or a municipal supply. It decides what the water carries with it and what treatment it needs.</p>
            <p>Ask any brand, including ours, where its water starts, how often it is tested and by whom.</p>
          </PhotoSplit>
        </Container>
      </Section>

      <Section id="process" className="bg-cream">
        <Container>
          <Heading
            title={facts.stages.length ? "Our process" : "How water is filtered"}
            note={facts.stages.length ? undefined : "A general guide to common treatment stages. It is not a description of BHULLEA's own plant, which we will publish once verified."}
          />
          <ProcessSteps steps={facts.stages.length ? facts.stages : generalStages} />
        </Container>
      </Section>

      <Section id="bottling" className="bg-[#ece5d8]">
        <Container>
          <Heading title="How a bottle is made and filled" note="A general guide to how bottled water is packed." />
          <ProcessSteps steps={generalBottling} />
        </Container>
      </Section>

      <Section id="quality" className="bg-charcoal text-cream">
        <Container>
          <PhotoSplit image="/images/photos/lab-room.jpg" alt="A technician in a laboratory" title="Quality testing" flip>
            <p>A packaged drinking water test generally looks at three things: microbiology (harmful organisms), physical character (clarity, colour, taste, smell) and chemistry (dissolved minerals and unwanted substances).</p>
            <p>In India, packaged drinking water is regulated, with limits set out in Indian Standard IS 14543.</p>
            {facts.quality.length > 0 && (
              <ul className="list-disc pl-5">
                {facts.quality.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </PhotoSplit>

          {facts.minerals.length > 0 && (
            <table className="mx-auto mt-14 w-full max-w-md text-lg">
              <caption className="mb-4 text-2xl">Mineral composition</caption>
              <tbody>
                {facts.minerals.map((mineral) => (
                  <tr key={mineral.name} className="border-t border-cream/20">
                    <th scope="row" className="py-2 text-left font-normal">{mineral.name}</th>
                    <td className="py-2 text-right">{mineral.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Container>
      </Section>

      <Section id="bottle" className="bg-cream">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative mx-auto h-[520px] w-full rounded-sm bg-linear-to-b from-[#2a3138] to-charcoal">
            <Image src="/images/hero/bottle3.png" alt="BHULLEA H₂O bottle" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain py-6" />
          </div>
          <div className="space-y-4 text-lg leading-relaxed">
            <h2 className="text-4xl uppercase">The bottle</h2>
            <p>A faceted bottle that keeps the water in view and carries the name of the House.</p>
            {facts.material && <p>Material: {facts.material}</p>}
            {facts.sizes.length > 0 && <p>Sizes: {facts.sizes.join(", ")}</p>}
            <p>Sold as a single bottle, or in sets of 30 and 90.</p>
            <CTAButton href="/shop">Shop <span className="ml-1.5"><H2O /></span></CTAButton>
          </div>
        </Container>
      </Section>

      <Section className="bg-[#ece5d8]">
        <Container>
          <PhotoSplit image="/images/photos/recycle.jpg" alt="Used glass bottles gathered on a table" title="Care and recycling">
            <p>Keep bottles sealed, cool and away from direct sunlight and strong smells.</p>
            <p>When a bottle is empty, rinse it, keep the cap with it and hand it to a recycler or your local collection. Do not burn or bury it.</p>
          </PhotoSplit>
        </Container>
      </Section>

      <Section className="bg-cream">
        <Container className="max-w-3xl">
          <Heading title="Questions" />
          {faqs.map((faq) => (
            <details key={faq.question} className="border-t border-charcoal/15 py-4">
              <summary className="cursor-pointer text-xl font-semibold">{faq.question}</summary>
              <p className="mt-3 text-lg leading-relaxed text-ink/80">{faq.answer}</p>
            </details>
          ))}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <CTAButton href="/shop">Order now</CTAButton>
            <CTAButton href="/shop#bulk" variant="outlineDark">Bulk orders</CTAButton>
          </div>
        </Container>
      </Section>
    </>
  );
}

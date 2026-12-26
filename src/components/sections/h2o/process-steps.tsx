import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import type { Step } from "@/data/h2o";

/** A numbered flow line followed by one photograph per stage. */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <>
      <ol aria-label="Order of stages" className="mb-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex items-center gap-3">
            <span className="rounded-full border border-gold-dark px-4 py-1 font-semibold">
              {i + 1}. {step.title}
            </span>
            {i < steps.length - 1 && <span aria-hidden className="text-gold-dark">→</span>}
          </li>
        ))}
      </ol>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image src={step.image} alt={step.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-4 text-2xl">
                {i + 1}. {step.title}
              </h3>
              <p className="mt-2 text-lg leading-relaxed opacity-80">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}

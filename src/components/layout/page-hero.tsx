import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";

export function PageHero({
  title,
  lines,
  image,
  alt,
}: {
  title: string;
  lines: React.ReactNode[];
  image: string;
  alt: string;
}) {
  return (
    <section className="relative flex min-h-[max(62svh,440px)] items-center justify-center overflow-hidden bg-charcoal text-center text-cream">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-black/55 via-black/25 to-black/60" />
      <Reveal className="relative px-6 pt-24 pb-10 [text-shadow:0_2px_16px_rgb(0_0_0/0.5)]">
        <h1 className="text-5xl tracking-wide uppercase md:text-7xl">{title}</h1>
        <p className="mt-4 text-xl leading-snug md:text-3xl">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
      </Reveal>
    </section>
  );
}

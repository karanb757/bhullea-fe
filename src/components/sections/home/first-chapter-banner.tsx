import { H2O } from "@/components/shared/h2o";
import Image from "next/image";
import { CTAButton } from "@/components/shared/cta-button";

export function FirstChapterBanner() {
  return (
    <div className="grid overflow-hidden rounded-sm bg-[#0c100c] text-cream md:grid-cols-[2fr_3fr]">
      <div className="relative min-h-72">
        <Image
          src="/images/hero/h2o-stream.png"
          alt="Clear mountain waterfall"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
        <h2 className="text-3xl leading-tight tracking-wide md:text-4xl">
          <span className="block text-2xl uppercase md:text-3xl">Our First Chapter</span>
          BHULLEA <H2O />
        </h2>
        <p className="text-xl text-cream/90">Premium water, for a better tomorrow.</p>
        <CTAButton href="/h2o" variant="outline" className="mt-2 w-fit">
          Discover&nbsp;<H2O />
        </CTAButton>
      </div>
    </div>
  );
}

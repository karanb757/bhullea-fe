import { H2O } from "@/components/shared/h2o";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { upcomingBrands } from "@/config/brands";
import { BrandCard } from "./brand-card";

export function BrandsGrid() {
  const [harvest, ...others] = upcomingBrands;
  return (
    <div className="grid gap-5 md:grid-cols-6">
      <Reveal className="md:col-span-3">
        <Link
          href="/h2o"
          className="group flex h-full min-h-80 items-center justify-center gap-4 rounded-sm sm:gap-6 bg-[#0c0f10] px-4 text-cream"
        >
          <Image
            src="/images/hero/bottle3.png"
            alt=""
            width={1024}
            height={1536}
            sizes="220px"
            className="h-56 w-auto sm:h-72"
          />
          <div>
            <Image src="/icons/logo1.png" alt="" width={56} height={56} />
            <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">
              BHULLEA <span className="block">
                <H2O />
              </span>
            </h2>
            <p className="mt-3 text-lg text-cream/80">Premium water.</p>
            <span className="mt-3 flex items-center gap-2 text-lg group-hover:text-gold">
              Learn More <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </div>
        </Link>
      </Reveal>
      <Reveal className="md:col-span-3">
        <BrandCard brand={harvest} />
      </Reveal>
      {others.map((brand) => (
        <Reveal key={brand.name} className="md:col-span-2">
          <BrandCard brand={brand} />
        </Reveal>
      ))}
    </div>
  );
}

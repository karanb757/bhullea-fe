import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";

const features = [
  { label: "The Water", image: "drop", href: "#the-water" },
  { label: "The Source", image: "spring", href: "#the-source" },
  { label: "Filtration", image: "pipework", href: "#process" },
  { label: "Quality", image: "lab", href: "#quality" },
  { label: "The Bottle", image: "caps", href: "#bottle" },
  { label: "Where to Buy", image: "warehouse", href: "/shop" },
];

/** Photo links to the sections of the page. */
export function FeatureIcons() {
  return (
    <nav aria-label="BHULLEA H₂O" className="bg-cream py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {features.map((feature) => (
            <li key={feature.label}>
              <Link href={feature.href} className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-sm">
                <Image
                  src={`/images/photos/${feature.image}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 180px, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="relative w-full bg-linear-to-t from-black/85 to-transparent px-3 pt-10 pb-3 text-lg font-semibold text-cream">
                  {feature.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

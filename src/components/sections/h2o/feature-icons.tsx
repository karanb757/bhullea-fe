import { Droplet, Lightbulb, Mountain, Package, ShieldCheck, Store } from "lucide-react";
import { Container } from "@/components/shared/container";
import { IconRow, type IconItem } from "@/components/shared/icon-row";

const features: IconItem[] = [
  { label: "The Water", icon: Droplet, href: "#the-water" },
  { label: "The Source", icon: Mountain, href: "#the-source" },
  { label: "Our Process", icon: Lightbulb, href: "#process" },
  { label: "Quality", icon: ShieldCheck, href: "#quality" },
  { label: "The Bottle", icon: Package, href: "#bottle" },
  { label: "Where to Buy", icon: Store, href: "/shop" },
];

export function FeatureIcons() {
  return (
    <nav aria-label="BHULLEA H₂O" className="bg-cream py-10">
      <Container>
        <IconRow items={features} />
      </Container>
    </nav>
  );
}

import { Droplet, Flower2, Globe, Hexagon, Lightbulb, ShieldCheck, Shield, Sprout } from "lucide-react";
import type { IconItem } from "@/components/shared/icon-row";

/** Home page row. */
export const pillars: IconItem[] = [
  { label: "Purity", icon: Droplet },
  { label: "Craftsmanship", icon: Flower2 },
  { label: "Innovation", icon: Lightbulb },
  { label: "Legacy", icon: ShieldCheck },
  { label: "Responsibility", icon: Globe },
];

/** The House page row. */
export const values: IconItem[] = [
  { label: "Integrity", icon: Hexagon },
  { label: "Quality", icon: ShieldCheck },
  { label: "Purity", icon: Droplet },
  { label: "Innovation", icon: Lightbulb },
  { label: "Legacy", icon: Shield },
  { label: "Responsibility", icon: Sprout },
];

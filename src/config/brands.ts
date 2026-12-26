import { Atom, Flower2, Leaf, Wheat, type LucideIcon } from "lucide-react";

export interface UpcomingBrand {
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export const upcomingBrands: UpcomingBrand[] = [
  { name: "Harvest", description: "Food & agriculture.", icon: Wheat, color: "text-gold-dark" },
  { name: "Life", description: "Wellness & nutrition.", icon: Leaf, color: "text-[#2f6b46]" },
  { name: "Living", description: "Lifestyle & experiences.", icon: Flower2, color: "text-[#a9713f]" },
  { name: "Labs", description: "Technology & innovation.", icon: Atom, color: "text-[#525a86]" },
];

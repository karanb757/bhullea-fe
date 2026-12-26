import { Mail, User, type LucideIcon } from "lucide-react";

export const contactChannels: { label: string; email: string; icon: LucideIcon }[] = [
  { label: "General Enquiries", email: "info@bhullea.com", icon: Mail },
  { label: "Business & Partnerships", email: "business@bhullea.com", icon: Mail },
  { label: "Media & Press", email: "press@bhullea.com", icon: Mail },
  { label: "Careers", email: "careers@bhullea.com", icon: User },
];

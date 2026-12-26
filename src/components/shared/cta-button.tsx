import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  gold: "bg-linear-to-b from-[#e6c794] to-[#cda66b] text-charcoal shadow-md hover:brightness-110",
  outline: "border border-cream/60 text-cream hover:bg-cream/10",
  outlineDark: "border border-gold-dark/50 text-charcoal hover:bg-gold/15",
};

export function CTAButton({
  href,
  children,
  variant = "gold",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-sm px-8 py-3 text-lg font-semibold transition",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="BHULLEA home"
      className={cn("text-3xl font-medium tracking-wide text-cream md:text-4xl", className)}
    >
      BHULLEA
    </Link>
  );
}

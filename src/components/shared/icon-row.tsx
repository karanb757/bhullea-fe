import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IconItem {
  label: string;
  icon: LucideIcon;
  href?: string;
}

export function IconRow({ items, className }: { items: IconItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-y-8", className)}>
      {items.map(({ label, icon: Icon, href }) => {
        const content = (
          <>
            <Icon className="h-10 w-10" strokeWidth={1} aria-hidden />
            <span className="text-base font-semibold">{label}</span>
          </>
        );
        const classes = "flex flex-col items-center gap-3 text-center";
        return (
          <li key={label} className={cn("basis-1/3", items.length === 5 ? "sm:basis-1/5" : "sm:basis-1/6")}>
            {href ? (
              <Link href={href} className={cn(classes, "transition hover:text-gold-dark")}>
                {content}
              </Link>
            ) : (
              <div className={classes}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

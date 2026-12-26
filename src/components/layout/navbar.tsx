"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navLinks, shopLink } from "@/config/navigation";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { Logo } from "@/components/shared/logo";
import { CartLink } from "@/components/sections/shop/cart-link";
import { MobileNav } from "./mobile-nav";

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrollPosition() > 40;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-charcoal/80 py-3 shadow-lg backdrop-blur-md"
          : "bg-linear-to-b from-black/65 to-transparent py-4 md:py-6",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "font-display text-lg font-medium text-cream/90 transition hover:text-cream",
                isActive(link.href) &&
                  "text-cream underline decoration-gold decoration-1 underline-offset-8",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={shopLink.href}
            className="rounded-sm border border-cream/70 px-7 py-1.5 font-display text-lg font-semibold text-cream transition hover:bg-cream hover:text-charcoal"
          >
            {shopLink.label}
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:ml-4">
          <CartLink />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

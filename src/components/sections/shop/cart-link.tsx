"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart-store";

export function CartLink() {
  const count = useCart((state) => Object.values(state.items).reduce((sum, n) => sum + n, 0));
  useEffect(() => {
    useCart.persist.rehydrate();
  }, []);

  return (
    <Link href="/shop/cart" aria-label={`Cart, ${count} items`} className="relative flex h-11 w-11 items-center justify-center text-cream">
      <ShoppingBag className="h-6 w-6" />
      {count > 0 && (
        <span className="absolute top-0.5 right-0 min-w-5 rounded-full bg-gold px-1 text-center text-sm font-semibold text-charcoal">
          {count}
        </span>
      )}
    </Link>
  );
}

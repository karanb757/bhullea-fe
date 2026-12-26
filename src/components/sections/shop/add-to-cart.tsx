"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/cart-store";

export function AddToCart({ id }: { id: string }) {
  const add = useCart((state) => state.add);
  const [added, setAdded] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => {
          add(id);
          setAdded(true);
        }}
        className="w-full rounded-sm bg-[#2b2b24] px-6 py-3 text-lg font-semibold text-cream transition hover:bg-charcoal"
      >
        Add to cart
      </button>
      <p role="status" className="mt-2 min-h-6 text-center">
        {added && (
          <>
            Added. <Link href="/shop/cart" className="underline">View cart</Link>
          </>
        )}
      </p>
    </div>
  );
}

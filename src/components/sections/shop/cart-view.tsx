"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { RequestForm, type FieldSpec } from "@/components/sections/shop/request-form";
import { formatPrice, products } from "@/data/products";
import { orderSchema } from "@/lib/validations/order";
import { useCart } from "@/store/cart-store";

const fields: FieldSpec[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "address", label: "Delivery address", type: "textarea", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "pincode", label: "PIN code", autoComplete: "postal-code" },
];

const useHydrated = () =>
  useSyncExternalStore(
    (onChange) => useCart.persist.onFinishHydration(onChange),
    () => useCart.persist.hasHydrated(),
    () => false,
  );

export function CartView() {
  const { items, setQuantity, clear } = useCart();
  const [ordered, setOrdered] = useState(false);
  const hydrated = useHydrated();
  const lines = products.filter((product) => items[product.id]).map((product) => ({ ...product, sets: items[product.id] }));
  const total = lines.reduce((sum, line) => sum + line.price * line.sets, 0);

  if (!hydrated) return <p className="py-10 text-center text-xl">Loading your cart…</p>;

  if (!lines.length && !ordered) {
    return (
      <div className="py-10 text-center">
        <p className="text-2xl">Your cart is empty.</p>
        <Link href="/shop" className="mt-4 inline-block text-lg underline">Browse the shop</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        {lines.length === 0 && <p className="text-xl">Your request has been sent and the cart is now empty.</p>}
        <ul>
          {lines.map((line) => (
            <li key={line.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/15 py-4">
              <div>
                <p className="text-xl font-semibold">{line.name}</p>
                <p className="text-lg text-ink/70">{formatPrice(line.price)} per set</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" aria-label={`Remove one ${line.name}`} onClick={() => setQuantity(line.id, line.sets - 1)} className="h-10 w-10 rounded-sm border border-charcoal/25 text-xl">−</button>
                <span className="w-8 text-center text-xl" aria-live="polite">{line.sets}</span>
                <button type="button" aria-label={`Add one ${line.name}`} onClick={() => setQuantity(line.id, line.sets + 1)} className="h-10 w-10 rounded-sm border border-charcoal/25 text-xl">+</button>
                <button type="button" onClick={() => setQuantity(line.id, 0)} className="ml-2 underline">Remove</button>
              </div>
            </li>
          ))}
        </ul>
        {lines.length > 0 && <p className="mt-4 text-right text-2xl font-semibold">Total: {formatPrice(total)}</p>}
      </div>

      <div>
        <h2 className="text-3xl">Request this order</h2>
        <p className="mt-2 mb-6 text-lg text-ink/75">
          No payment is taken here. Our seller team will contact you to confirm availability, delivery charges and payment.
        </p>
        <RequestForm
          schema={orderSchema}
          fields={fields}
          endpoint="/api/order"
          submitLabel="Request order"
          success="Thank you. Our seller team will contact you to confirm your order."
          extra={{ items: lines.map(({ id, sets }) => ({ id, sets })) }}
          onSuccess={() => {
            setOrdered(true);
            clear();
          }}
        />
      </div>
    </div>
  );
}

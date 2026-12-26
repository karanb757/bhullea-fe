"use client";

import { useState } from "react";
import Link from "next/link";
import { AddToCart } from "@/components/sections/shop/add-to-cart";
import { ProductImage } from "@/components/sections/shop/product-image";
import { PAGE_SIZE, Pagination } from "@/components/shared/pagination";
import { formatPrice, products } from "@/data/products";

export function Catalog() {
  const [size, setSize] = useState(0);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const filtered = products
    .filter((product) => !size || product.quantity === size)
    .sort((a, b) => (order === "asc" ? a.price - b.price : b.price - a.price));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter by set size" className="flex flex-wrap gap-2">
          {[0, ...products.map((product) => product.quantity)].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={size === value}
              onClick={() => {
                setSize(value);
                setPage(1);
              }}
              className={`rounded-sm px-4 py-1.5 text-lg font-semibold transition ${size === value ? "bg-[#4a4235] text-cream" : "hover:bg-charcoal/5"}`}
            >
              {value === 0 ? "All" : value === 1 ? "1 bottle" : `${value} bottles`}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-lg">
          Sort
          <select value={order} onChange={(event) => setOrder(event.target.value as "asc" | "desc")} className="rounded-sm border border-charcoal/20 bg-cream px-3 py-1.5">
            <option value="asc">Price: low to high</option>
            <option value="desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <ul className="grid gap-6 md:grid-cols-3">
        {visible.map((product) => (
          <li key={product.id} className="flex flex-col">
            <Link href={`/shop/${product.id}`} className="group block grow">
              <ProductImage quantity={product.quantity} />
              <h3 className="mt-4 text-2xl group-hover:underline">{product.name}</h3>
              <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
              <p className="mt-1 mb-4 text-lg text-ink/70">{product.description}</p>
            </Link>
            <AddToCart id={product.id} />
          </li>
        ))}
      </ul>

      <Pagination page={page} total={filtered.length} onChange={setPage} />
    </>
  );
}

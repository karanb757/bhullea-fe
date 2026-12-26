"use client";

import { useState } from "react";
import type { Post } from "@/data/journal";
import { PAGE_SIZE, Pagination } from "@/components/shared/pagination";
import { PostCard } from "./post-card";

// Filter label -> post category.
const filters: Record<string, string | null> = {
  All: null,
  News: "Company Updates",
  "Behind the Brand": "Behind the Brand",
  "Water & Wellness": "Water & Wellness",
  Sustainability: "Sustainability",
  "Founder Notes": "Founder Notes",
};

export function PostGrid({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState("All");
  const category = filters[active];
  const filtered = category ? posts.filter((post) => post.category === category) : posts;
  const [page, setPage] = useState(1);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-between gap-2">
        {Object.keys(filters).map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === label}
            onClick={() => {
              setActive(label);
              setPage(1);
            }}
            className={`rounded-sm px-4 py-1.5 text-lg font-semibold transition ${
              active === label ? "bg-[#4a4235] text-cream" : "hover:bg-charcoal/5"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul id="stories" className="grid scroll-mt-24 gap-5 md:grid-cols-6">
        {visible.map((post, i) => (
          <li key={post.slug} className={i < 2 && page === 1 ? "md:col-span-3" : "md:col-span-2"}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>

      <Pagination
        page={page}
        total={filtered.length}
        onChange={(next) => {
          setPage(next);
          document.getElementById("stories")?.scrollIntoView();
        }}
      />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type Post } from "@/data/journal";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-charcoal/10"
    >
      <div className="relative aspect-[7/3.6] shrink-0 overflow-hidden">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex grow flex-col p-5">
        <p className="font-semibold text-ink/60">{post.category}</p>
        <p className="text-ink/60">
          {formatDate(post.date)} · {post.readingTime}
        </p>
        <h2 className="mt-1 text-2xl leading-tight font-semibold">{post.title}</h2>
        <p className="mt-2 grow text-lg leading-snug text-ink/70">{post.excerpt}</p>
        <span className="mt-4 flex items-center gap-2 font-semibold transition group-hover:text-gold-dark">
          Read More <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

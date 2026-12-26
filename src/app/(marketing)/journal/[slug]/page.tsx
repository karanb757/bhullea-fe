import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Container } from "@/components/shared/container";
import { PostCard } from "@/components/sections/journal/post-card";
import { formatDate, posts, relatedPosts } from "@/data/journal";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return {
    title: post ? `${post.title} — Journal` : "Journal",
    description: post?.excerpt,
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-charcoal text-cream">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/75" />
        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pb-16 pt-40 lg:px-10">
          <Reveal>
            <p className="font-display text-xs uppercase tracking-widest text-gold">
              {post.category} · {formatDate(post.date)} · {post.readingTime}
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-tight md:text-6xl">
              {post.title}
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="bg-cream py-20 text-charcoal">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Link
              href="/journal"
              className="mb-10 inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-charcoal/50 transition hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
            </Link>
            <Reveal>
              <div className="prose prose-lg prose-stone max-w-none">
                {post.body.split("\n\n").map((para) =>
                  para.startsWith("## ") ? (
                    <h2 key={para} className="mt-10 mb-4 text-3xl">
                      {para.slice(3)}
                    </h2>
                  ) : (
                    <p key={para} className="mb-5 text-lg leading-relaxed text-charcoal/80">
                      {para}
                    </p>
                  ),
                )}
                {post.sources && (
                  <div className="mt-10 border-t border-charcoal/15 pt-6">
                    <h2 className="text-xl font-semibold">Sources</h2>
                    <ul className="mt-2 list-disc pl-5">
                      {post.sources.map((source) => (
                        <li key={source.url}>
                          <a className="underline" href={source.url} target="_blank" rel="noreferrer">
                            {source.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-charcoal/10 bg-cream py-14">
        <Container>
          <h2 className="mb-8 text-3xl">Related stories</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {relatedPosts(post).map((related) => (
              <li key={related.slug}>
                <PostCard post={related} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

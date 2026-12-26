import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Container } from "@/components/shared/container";
import { posts } from "@/data/journal";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return {
    title: post ? `${post.title} — Journal` : "Journal",
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream text-charcoal">
        <p className="font-heading text-3xl">Post not found.</p>
        <Link href="/journal" className="mt-6 font-display text-sm text-gold underline">
          ← Back to Journal
        </Link>
      </div>
    );
  }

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
              {post.category} · {post.readingTime}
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
                {post.body.split("\n\n").map((para, i) => (
                  <p key={i} className="mb-5 leading-relaxed text-charcoal/75">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

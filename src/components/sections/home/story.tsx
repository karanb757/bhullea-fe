import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/sections/journal/post-card";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { H2O } from "@/components/shared/h2o";
import { PhotoSplit } from "@/components/shared/photo-split";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { posts } from "@/data/journal";

export function Bottle() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-cream">
      <Image src="/images/photos/splash.jpg" alt="" fill sizes="100vw" className="object-cover opacity-50" />
      <Container className="relative grid items-center gap-10 md:grid-cols-2">
        <Image src="/images/hero/bottle3.png" alt="BHULLEA H₂O bottle" width={1024} height={1536} sizes="(min-width: 768px) 420px, 70vw" className="mx-auto h-[540px] w-auto drop-shadow-2xl" />
        <Reveal>
          <h2 className="text-5xl md:text-6xl">
            BHULLEA <H2O />
          </h2>
          <p className="mt-5 text-2xl leading-snug">Our first chapter. Water is where our story begins.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton href="/h2o">Discover the water</CTAButton>
            <CTAButton href="/shop" variant="outline">Visit the shop</CTAButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Seal() {
  return (
    <Section className="bg-cream">
      <Container>
        <PhotoSplit image="/images/photos/seal.jpg" alt="A wax seal on a folded letter" title="A seal is more than an ornament.">
          <p>Historically, it represented something simple: “This carries our name.”</p>
          <p>The BHULLEA seal represents the responsibility behind that name.</p>
          <p className="text-2xl">Crafted with Purity. Rooted in Legacy. Est. 2026.</p>
          <p className="font-semibold">Every product that carries this seal must earn it.</p>
        </PhotoSplit>
      </Container>
    </Section>
  );
}

export function PromiseSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-center text-cream md:py-32">
      <Image src="/images/photos/valley.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/65" />
      <Container className="relative max-w-3xl">
        <Reveal>
          <h2 className="text-4xl uppercase md:text-5xl">The BHULLEA Promise</h2>
          <div className="mt-8 space-y-4 text-xl leading-relaxed md:text-2xl">
            <p>We will never ask you to trust a name simply because it looks premium. We will earn it.</p>
            <p>Through what we make. Through how we make it. Through how we treat people. And through what we choose to do when nobody is watching.</p>
            <p>Because a legacy is not inherited. It is built.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function LatestStories() {
  return (
    <Section className="bg-cream">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl uppercase">Stories from the House</h2>
          <Link href="/journal" className="text-lg underline underline-offset-4">All stories</Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function Closing() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-center text-cream md:py-32">
      <Image src="/images/photos/dusk-hills.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/60" />
      <Container className="relative max-w-3xl">
        <h2 className="text-4xl uppercase md:text-5xl">This is only the beginning.</h2>
        <p className="mt-6 text-xl leading-relaxed md:text-2xl">From a place in central India, a new house is taking shape.</p>
        <p className="mt-3 text-xl leading-relaxed md:text-2xl">One product. One promise. One generation at a time.</p>
        <p className="mt-3 text-2xl italic">Welcome to BHULLEA.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <CTAButton href="/the-house">Explore the House →</CTAButton>
          <CTAButton href="/h2o" variant="outline">Discover BHULLEA H₂O</CTAButton>
        </div>
      </Container>
    </section>
  );
}

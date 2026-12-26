import { PageHero } from "@/components/layout/page-hero";
import { PostGrid } from "@/components/sections/journal/post-grid";
import { Container } from "@/components/shared/container";
import { posts } from "@/data/journal";

export const metadata = {
  title: "Journal",
  description: "Stories, ideas and insights from the House of BHULLEA.",
};

export default function JournalPage() {
  return (
    <>
      <PageHero
        title="Journal"
        lines={["Stories, ideas and insights", "from the House of BHULLEA."]}
        image="/images/journal/hero.png"
        alt="Mountain stream at sunset"
      />
      <section className="bg-cream py-8 md:py-10">
        <Container>
          <PostGrid posts={posts} />
        </Container>
      </section>
    </>
  );
}

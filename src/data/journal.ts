import { brandPosts } from "./journal-posts/brand";
import { housePosts } from "./journal-posts/house";
import { waterPosts } from "./journal-posts/water";

export interface PostSource {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** File name in public/images/photos. */
  photo: string;
  date: string;
  /** Paragraphs separated by blank lines; "## " starts a subheading. */
  body: string;
  sources?: { label: string; url: string }[];
}

export type Post = Omit<PostSource, "photo"> & { image: string; readingTime: string };

export const posts: Post[] = [...brandPosts, ...waterPosts, ...housePosts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(({ photo, ...post }) => ({
    ...post,
    image: `/images/photos/${photo}.jpg`,
    readingTime: `${Math.ceil(post.body.split(/\s+/).length / 200)} min read`,
  }));

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Same category first, then the newest of the rest. */
export function relatedPosts(post: Post, count = 3) {
  const others = posts.filter((other) => other.slug !== post.slug);
  return [
    ...others.filter((other) => other.category === post.category),
    ...others.filter((other) => other.category !== post.category),
  ].slice(0, count);
}

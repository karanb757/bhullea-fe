export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  readingTime: string;
  body: string;
}

export const posts: Post[] = [
  {
    slug: "story-behind-bhullea",
    title: "The Story Behind BHULLEA",
    excerpt: "Our vision, our values and why we began this journey.",
    category: "Behind the Brand",
    image: "/images/journal/story.png",
    readingTime: "4 min read",
    body: `BHULLEA was born from a simple belief — that true progress is built on purity, purpose and responsible growth. A modern Indian house of brands, inspired by our rich heritage and driven by a brighter future.\n\nWe began with water because water is life. It is purity in its most essential form. BHULLEA H₂O is our first chapter — a promise to deliver something pure, something meaningful, something built to last.\n\nThis is just the beginning.`,
  },
  {
    slug: "why-clean-water-matters",
    title: "Why Clean Water Matters",
    excerpt: "Exploring the role of pure water in a healthier life.",
    category: "Water & Wellness",
    image: "/images/journal/clean-water.png",
    readingTime: "3 min read",
    body: `Access to clean water is one of the most fundamental human rights — yet millions across India still lack it. At BHULLEA, we believe that premium water shouldn't mean compromise on purpose.\n\nEvery bottle of BHULLEA H₂O is a step toward a cleaner, healthier tomorrow — for you, and for the communities we serve.`,
  },
  {
    slug: "a-more-responsible-tomorrow",
    title: "A More Responsible Tomorrow",
    excerpt: "Our approach to sustainability and a cleaner planet.",
    category: "Sustainability",
    image: "/images/journal/sustainability.png",
    readingTime: "5 min read",
    body: `Responsibility isn't a value we wear on our sleeve — it is built into every decision we make. From our sourcing to our packaging, we are committed to minimising our footprint and maximising our impact on the planet.`,
  },
  {
    slug: "building-for-generations",
    title: "Building for Generations",
    excerpt: "A personal note from our founder.",
    category: "Founder Notes",
    image: "/images/journal/founder.png",
    readingTime: "3 min read",
    body: `A personal note from our founder: We didn't start BHULLEA to build a company. We started it to build a legacy — one that our children and grandchildren can be proud of. Every brand we create, every product we launch, is a brick in that foundation.`,
  },
  {
    slug: "our-journey-begins",
    title: "Our Journey Begins",
    excerpt: "Milestones, announcements and what's next.",
    category: "Company Updates",
    image: "/images/journal/journey.png",
    readingTime: "2 min read",
    body: `Today marks a milestone in the story of BHULLEA. We are proud to announce the launch of our flagship brand, BHULLEA H₂O — premium water, crafted with purity and rooted in legacy. This is the first of many chapters.`,
  },
];

export interface Block {
  title: string;
  image: string;
  alt: string;
  paragraphs: string[];
}

export interface Panel {
  id: string;
  label: string;
  intro: string;
  blocks: Block[];
  signature?: string;
}

const photo = (name: string) => `/images/photos/${name}.jpg`;

export const panels: Panel[] = [
  {
    id: "story",
    label: "Our Story",
    intro: "A new house, taking shape in central India. Est. 2026.",
    blocks: [
      {
        title: "It begins in Shivpuri",
        image: "/images/house/story1.png",
        alt: "Heritage palace among hills",
        paragraphs: [
          "BHULLEA was born in Shivpuri, Madhya Pradesh, from a belief that progress does not have to mean leaving our roots behind. It can mean carrying them forward.",
          "Our journey begins with water, but our ambition reaches much further: to build products, experiences and businesses that combine Indian heritage with contemporary craftsmanship. We want to create things that people don't simply purchase, but trust, remember and pass forward.",
        ],
      },
      {
        title: "Why water comes first",
        image: photo("pour"),
        alt: "Water being poured into a glass",
        paragraphs: [
          "Water is the one thing every home shares. It is on the table at a celebration and in the bag on a long journey. Nobody needs to be taught why it matters.",
          "That makes it an honest place to start. A house that asks to be trusted should begin with something where trust cannot be optional.",
        ],
      },
      {
        title: "What we mean by a House",
        image: photo("archway"),
        alt: "Arched wooden doors in a stone wall",
        paragraphs: [
          "A house is larger than any one thing made inside it. It has a name, a standard, and people who answer for both.",
          "Each BHULLEA brand will have its own purpose. All of them will carry the same responsibility.",
        ],
      },
    ],
  },
  {
    id: "vision",
    label: "Vision",
    intro: "To create a family of world-class brands that enrich lives and protect what matters most.",
    blocks: [
      {
        title: "From Shivpuri to the world",
        image: photo("blue-hills"),
        alt: "Layers of blue hills",
        paragraphs: [
          "What if something started in a relatively small place in India could eventually carry its name around the world? That is the question we are working on.",
          "We do not expect to answer it quickly. We expect to answer it by doing ordinary things well, again and again, until the name stands for something.",
        ],
      },
      {
        title: "Ambition with responsibility",
        image: photo("seedling"),
        alt: "Hands holding a young plant in soil",
        paragraphs: [
          "We want to grow. We also want to be able to look at how we grew without wishing we had done it differently.",
          "So ambition and responsibility are planned together: who is affected, what is used, and what is left behind.",
        ],
      },
    ],
  },
  {
    id: "mission",
    label: "Mission",
    intro: "To build with integrity, deliver quality, and create long-term value for people and communities.",
    blocks: [
      {
        title: "What we make",
        image: photo("carafe"),
        alt: "A carafe of water with two glasses",
        paragraphs: [
          "We begin with BHULLEA H₂O, our first chapter. Later chapters will be announced when they are ready, and not before.",
        ],
      },
      {
        title: "How we make it",
        image: photo("woodcarver"),
        alt: "A craftsman carving wood",
        paragraphs: [
          "Craft is attention: to the material, to the finish and to the person who will use what we made.",
          "We would rather show how a thing is made than ask anyone to take our word for it.",
        ],
      },
      {
        title: "Who it is for",
        image: photo("family"),
        alt: "A family sharing a meal",
        paragraphs: [
          "For the family at the table, the traveller going home, the entrepreneur starting out. The experience can be premium while the welcome stays open to everyone.",
        ],
      },
    ],
  },
  {
    id: "values",
    label: "Values",
    intro: "Six things we ask ourselves to be held to.",
    blocks: [
      {
        title: "Integrity",
        image: photo("seal"),
        alt: "A wax seal on a folded letter",
        paragraphs: ["We say only what we can show. When we do not yet know something, we say that too."],
      },
      {
        title: "Quality",
        image: photo("lab"),
        alt: "A gloved hand holding a laboratory beaker",
        paragraphs: ["A product carries our seal only when it has earned it. A deadline is not a reason to lower the bar."],
      },
      {
        title: "Purity",
        image: photo("drop"),
        alt: "A drop striking still water",
        paragraphs: ["Purity is something to demonstrate, not to announce. Know where it begins, how it is prepared and what goes into every bottle."],
      },
      {
        title: "Innovation",
        image: photo("glass-forming"),
        alt: "Glass being shaped with tongs",
        paragraphs: ["We improve how things are made without discarding what already works. New ideas have to prove they are better, not merely newer."],
      },
      {
        title: "Legacy",
        image: photo("stepwell"),
        alt: "Carved stone pillars of a stepwell",
        paragraphs: ["A legacy is not inherited. It is built. We make decisions we would be content to hand to the next generation."],
      },
      {
        title: "Responsibility",
        image: photo("planting"),
        alt: "Hands planting a seedling",
        paragraphs: ["What we do when nobody is watching counts as much as what we publish. We treat people fairly and account for what we use."],
      },
    ],
  },
  {
    id: "founder",
    label: "Founder",
    intro: "A note from the founder.",
    signature: "R. Shubhindra Sharma, Founder",
    blocks: [
      {
        title: "Things worth building take time",
        image: photo("notebook"),
        alt: "A pen resting on a blank notebook",
        paragraphs: [
          "I have always believed that the things worth building take time.",
          "BHULLEA began with an idea that seemed simple: create something people could trust. But the more we thought about it, the bigger the idea became.",
        ],
      },
      {
        title: "The questions we started with",
        image: photo("village-road"),
        alt: "A tree-lined road",
        paragraphs: [
          "What if a company could grow without forgetting where it came from? What if ambition and responsibility could grow together?",
          "What if something started in a relatively small place in India could eventually carry its name around the world? That is the journey we are beginning.",
        ],
      },
      {
        title: "Built properly",
        image: photo("sandstone"),
        alt: "A curved sandstone colonnade",
        paragraphs: ["BHULLEA is not meant to be built overnight. It is meant to be built properly."],
      },
    ],
  },
];

/** "The People of BHULLEA". No portraits until real photographs are supplied. */
export const people = [
  "Employees",
  "Farmers",
  "Manufacturers",
  "Partners",
  "Designers",
  "Retailers",
  "Customers",
];

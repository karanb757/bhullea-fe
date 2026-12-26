export interface Step {
  title: string;
  image: string;
  alt: string;
  text: string;
}

/**
 * BHULLEA's own facts. TODO: fill these in with verified information only.
 * A block on /h2o stays hidden while its value is null or empty.
 */
export const facts: {
  /** e.g. "A borewell in ..., Shivpuri district". */
  source: string | null;
  /** BHULLEA's actual treatment stages, in order. Replaces the general diagram. */
  stages: Step[];
  /** Bottle material, e.g. "PET" or "Glass". */
  material: string | null;
  /** Sizes on sale, e.g. ["500 ml", "1 litre"]. */
  sizes: string[];
  /** From a lab report. */
  minerals: { name: string; value: string }[];
  /** Laboratory, report date and licence numbers (FSSAI, BIS IS 14543). */
  quality: string[];
} = {
  source: null,
  stages: [],
  material: null,
  sizes: [],
  minerals: [],
  quality: [],
};

const photo = (name: string) => `/images/photos/${name}.jpg`;

/** General industry explanations. They do not describe BHULLEA's own plant. */
export const generalStages: Step[] = [
  { title: "Collection", image: photo("spring"), alt: "Water running over rocks", text: "Raw water is drawn from an approved source and held in closed tanks, where it is tested before anything else happens." },
  { title: "Sediment filtration", image: photo("river-stones"), alt: "Stones in a river", text: "Layers of sand or fine cartridges catch grit, silt and other particles you could see or feel." },
  { title: "Activated carbon", image: photo("tanks"), alt: "Industrial steel tanks", text: "Porous carbon holds on to chlorine and many of the compounds that affect taste and smell." },
  { title: "Membrane filtration", image: photo("pipework"), alt: "Steel pipework", text: "Fine membranes, such as ultrafiltration or reverse osmosis, remove much smaller particles and, in the case of reverse osmosis, most dissolved salts." },
  { title: "Disinfection", image: photo("filtration"), alt: "Water treatment equipment", text: "Ultraviolet light or ozone is used to deal with microorganisms before the water is filled." },
  { title: "Mineral balance", image: photo("lab-glass"), alt: "Laboratory beakers", text: "Where treatment strips out minerals, measured amounts may be added back for taste and balance." },
];

export const generalBottling: Step[] = [
  { title: "Forming the bottle", image: photo("glass-forming"), alt: "Glass being shaped", text: "Glass bottles are formed from molten glass in moulds. Plastic (PET) bottles are blown into shape from small heated tubes called preforms." },
  { title: "Rinsing", image: photo("clean-room"), alt: "A clean filling hall", text: "Empty bottles are rinsed in a controlled area so that nothing from storage or transport stays inside." },
  { title: "Filling", image: photo("conveyor"), alt: "Glass bottles on a filling machine", text: "Treated water is filled by machine, without hand contact, in an enclosed filling zone." },
  { title: "Capping and sealing", image: photo("caps"), alt: "Rows of bottle caps", text: "A cap is applied immediately and sealed so that any later opening is visible." },
  { title: "Inspection and coding", image: photo("filling-line"), alt: "A production line", text: "Each bottle is checked for fill level and seal, then marked with a batch number and date so it can be traced." },
];

export const faqs: { question: string; answer: string }[] = [
  { question: "What does BHULLEA H₂O cost?", answer: "₹200 per bottle. The shop offers sets of 1, 30 and 90 bottles." },
  { question: "How do I order?", answer: "Add a set to your cart and send an order request. Our seller team will contact you to confirm availability, delivery and payment. Nothing is charged on the website." },
  { question: "Can my business order in bulk?", answer: "Yes. Use the business enquiry form on the shop page and our seller team will handle your request." },
  { question: "Where can I see the source and lab details?", answer: "We will publish them on this page once they are verified. You can also ask us through the contact page." },
  { question: "How should I store the water?", answer: "Keep it sealed, clean, cool and out of direct sunlight. Once opened, finish it soon and follow the date on the label." },
];

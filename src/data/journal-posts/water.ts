import type { PostSource } from "../journal";

const who = { label: "World Health Organization: Drinking-water fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/drinking-water" };
const nhs = { label: "NHS: Water, drinks and hydration", url: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/" };

export const waterPosts: PostSource[] = [
  {
    slug: "why-clean-water-matters",
    title: "Why Water Matters",
    excerpt: "The plainest thing on the table does more than we notice.",
    category: "Water & Wellness",
    photo: "drop",
    date: "2026-12-23",
    sources: [who, nhs],
    body: `Water is so familiar that it is easy to stop noticing it. It arrives from a tap, a pot or a bottle, and we drink it while thinking about something else. It is worth a moment of attention.

## What it does

Your body uses water in almost everything it does. It is the main part of blood, which carries oxygen and nutrients. It helps remove waste through the kidneys. It cushions joints and, through sweat, helps keep your temperature within a comfortable range.

The body cannot store a large reserve of it. Water leaves all day through breathing, sweating and using the toilet, so it has to be replaced all day.

## Thirst and other signals

Thirst is a useful signal, though it is not the only one. Dark yellow urine often suggests you need more to drink. Headache, tiredness and difficulty concentrating can also appear when you are short of fluid, although each of these has many other causes.

## How much is enough

There is no single figure that suits everyone. The amount depends on your size, how active you are, the weather, and your health. Someone working outdoors through an Indian summer needs far more than someone at a desk in a cool room.

Public health guidance commonly suggests drinking regularly through the day, and more when it is hot, when you exercise or when you are ill with fever, vomiting or diarrhoea. Some people, including those with certain heart or kidney conditions, are told to limit fluids. Follow your doctor's advice over any general rule.

## Why clean matters as much as enough

Water that looks clear is not necessarily safe. It can carry microorganisms or dissolved substances that cannot be seen, smelled or tasted. The World Health Organization identifies contaminated drinking water as a route for diseases including diarrhoea, cholera, typhoid and dysentery.

That is why treatment and testing matter, whether water comes from a municipal system, a household well or a sealed bottle. Clarity is a pleasant quality. It is not proof.

## Simple habits at home

Keep drinking water covered. Use a clean ladle or a tap, not a cup dipped by hand. Wash storage containers regularly. If you use a home purifier, change its filters on schedule, since a neglected filter can do more harm than good.

With bottled water, check that the cap seal is unbroken, look for the date and licence details, and store it away from sunlight and strong-smelling goods.

## A shared matter

Safe water is not only a personal convenience. It shapes whether children miss school, how much time a household spends collecting it and how communities stay well. It is one of the basics on which other things depend.

That is the reason we chose it as our first chapter. It asks to be taken seriously, and it rewards nobody for cleverness. It only rewards care.

## Small checks worth making

Notice changes. If tap or stored water suddenly smells, tastes or looks different, stop drinking it until you know why. After flooding, assume that wells and tanks may be contaminated and follow local health advice on boiling or other treatment. For infants and people who are unwell, take particular care and ask a health worker what water is suitable. These checks take little time and can prevent a great deal of trouble.

None of this calls for anxiety. It calls for ordinary attention: knowing where the water in your home comes from, how it is stored and when its filter or tank was last looked after. A few minutes spent on those questions each month is a reasonable price for something the whole household depends on several times a day.`,
  },
  {
    slug: "how-water-is-treated",
    title: "From Source to Glass: How Water Is Treated",
    excerpt: "A plain guide to the stages most treatment systems draw on.",
    category: "Water & Wellness",
    photo: "pipework",
    date: "2026-12-16",
    sources: [who],
    body: `Between a raw source and a glass of drinking water there are usually several stages. This is a general guide to the common ones. It is not a description of any particular plant, and different sources call for different combinations.

## Start with testing

Treatment should begin with knowing what is in the water. A borewell in one district may be hard and high in dissolved minerals. A surface source after the monsoon may carry silt and organic matter. A test report decides which stages are needed and in what order.

## Settling and sediment filtration

The first job is often the least glamorous: removing particles. Water may be left to settle, then passed through sand or cartridge filters that catch grit, rust and suspended matter. This protects the finer equipment that follows.

## Activated carbon

Carbon treated to be extremely porous has a very large internal surface. Chlorine and many organic compounds cling to it as water passes, which improves taste and smell. Carbon does not remove everything, and it has to be replaced or regenerated, because a saturated bed stops working.

## Softening

Hard water carries high levels of calcium and magnesium. Softening exchanges them for other ions, mainly to prevent scale from building up in pipes and on membranes.

## Membranes

Membrane filtration pushes water through material with extremely small openings. Microfiltration and ultrafiltration hold back fine particles and many microorganisms while letting dissolved minerals pass. Reverse osmosis goes much further and removes most dissolved salts as well. It is effective, but it produces a stream of reject water that has to be managed thoughtfully.

## Disinfection

Disinfection deals with microorganisms. Ultraviolet light damages their genetic material without adding anything to the water. Ozone is a strong oxidising gas that acts quickly and breaks down afterwards. Chlorination is widely used in municipal supply because a small amount remains and keeps protecting water in the pipes.

## Remineralisation

Water stripped of minerals can taste flat. Where appropriate, measured quantities of minerals are added back. The amounts matter and should be checked, not guessed.

## Filling and sealing

Good treatment can be undone in the last metre. Filling should take place in a clean, enclosed area, with rinsed bottles and caps applied immediately. Each batch should be marked so that it can be traced if a question arises.

## Testing again

Finished water needs testing too. In India, packaged drinking water is a regulated product with requirements set out in Indian Standard IS 14543, covering microbiological and chemical limits among other things.

## What to ask

When a brand says its water is purified, reasonable questions follow. From what source? Through which stages? Tested by whom, and how often? A clear answer is worth more than an adjective. We expect to be asked the same, and we intend to publish our own details once they are verified.

## More is not always better

It is tempting to think the best system is the one with the most stages. In fact each stage has a cost in energy, water or upkeep, and an unnecessary one adds another part that can be neglected. A well designed process uses what the test results call for, maintains it properly and checks that it is doing its job. Simplicity that is monitored is safer than complexity that is not.

Maintenance is the unseen stage. Filters clog, membranes foul, ultraviolet lamps weaken with use and tanks need cleaning. A system that was excellent on the day it was installed can quietly stop being so. Records of what was checked, when and by whom are what turn a set of machines into a process that can be trusted.`,
  },
  {
    slug: "reading-a-water-label",
    title: "How to Read a Water Bottle Label",
    excerpt: "A minute with the small print tells you more than the front.",
    category: "Water & Wellness",
    photo: "carafe",
    date: "2026-12-12",
    sources: [who],
    body: `The front of a water bottle is designed to make you feel something. The back is where the facts are. A minute with the small print is well spent.

## What kind of water is it

In India, two categories are commonly seen. Packaged drinking water is water that has been treated and filled into sealed containers. Packaged natural mineral water comes from a specific natural source, such as a spring or protected borehole, and is subject to different rules about what may be done to it. They are not interchangeable terms, so look for which one the label states.

## Licences and marks

Look for an FSSAI licence number, which relates to food safety registration. Where certification under the Bureau of Indian Standards applies, look for the standard mark with its licence number; IS 14543 is the standard for packaged drinking water. A number you can look up is more useful than a badge you cannot.

## Who made it and where

The label should name the manufacturer or packer and give an address. This tells you who is responsible and where the bottle was filled, which may differ from where the brand is based.

## Batch and dates

The batch or lot number lets a producer trace a particular run. The packing date and best-before date tell you how fresh it is. Water that has sat for a long time in a hot godown may not taste as intended.

## The mineral table

Many labels list dissolved minerals. Common entries include calcium, magnesium, sodium, bicarbonate and total dissolved solids, often shortened to TDS.

TDS is the combined quantity of substances dissolved in the water. It influences taste: very low values can seem flat, higher values can taste heavier or slightly salty. On its own, a TDS figure does not tell you whether water is safe, because it says nothing about microorganisms.

The pH describes how acidic or alkaline the water is. Small differences are normal. Be cautious with claims that a particular pH will transform your health.

## Words that need evidence

Pure, natural, premium, mountain, Himalayan. Some of these have defined uses and some are atmosphere. When a claim matters to you, look for the detail behind it: a named source, a report, a certificate number.

## Check the bottle itself

Before opening, confirm that the cap ring is intact. Look for cloudiness, floating particles or damage. If anything seems wrong, do not drink it. Keep the bottle, note the batch number and inform the seller.

## A fair test for any brand

Choose a brand whose answers are easy to find. If the label is crowded with praise and thin on particulars, that is information too. We would like BHULLEA to pass this test, and you are welcome to hold us to it.

## Storage matters too

A label cannot tell you how a bottle has been treated since it left the packer. Look at where it is being sold. Stock kept shaded, off the floor and away from fuel, chemicals or strong smells is being looked after. Stock baking on a pavement is not. If a bottle feels warm, looks deformed or has a dusty, scuffed cap, choose another, and consider choosing another shop.

Keep the habit proportionate. You do not need to study every bottle. Read one label carefully when you choose a brand or a supplier, glance at the seal and date each time after that, and look again if anything about the taste, smell or appearance changes. That small routine catches most of what a buyer can catch.`,
  },
  {
    slug: "water-at-the-table",
    title: "Water at the Table: Small Habits of Hospitality",
    excerpt: "In many Indian homes, a glass of water is the first welcome.",
    category: "Water & Wellness",
    photo: "table-setting",
    date: "2026-12-08",
    sources: [nhs],
    body: `In a great many Indian homes, a guest is offered water before anything else. Before tea, before questions, often before they have properly sat down. It is such a small act that it passes almost without remark, and it says a good deal.

## The first welcome

Offering water recognises that the person has travelled to reach you, however short the distance. It asks nothing in return. Whether it arrives in a steel tumbler, a clay cup or a glass carafe, the meaning is the same: you are looked after here.

## Setting the table

For a meal with company, a little preparation helps. Fill a jug or set out bottles before guests arrive, so nobody has to ask. Put a glass at each place. In hot weather, chill some and keep some at room temperature, because people differ and some prefer not to drink very cold water.

Refill without fuss. The best hosting is often noticed only as an absence of small inconveniences.

## Older guests and children

Both may drink less than they need. Older people can feel thirst less keenly, and children get absorbed in what they are doing. Placing water within reach, and offering it now and then, works better than reminding.

## Clay, steel and glass

An earthen pot cools water gently through evaporation and is a familiar pleasure in summer. Wash it regularly and keep it covered. Steel is durable and easy to clean. Glass shows its contents and does not hold on to flavours. Each has a place, and cleanliness matters more than the material.

## Celebrations

Weddings and festivals bring crowds, heat and rich food. Water is easy to under-plan. It is sensible to estimate generously, set up more than one place to get it and keep sealed stock shaded. For large orders, a seller team can help work out quantities and delivery.

After the event, gather the empties. A few marked bins make it far more likely that bottles reach a recycler instead of the roadside.

## Journeys

For travel, carry a bottle and refill it from a source you trust. When buying on the way, check the seal before paying. Avoid bottles that have been standing in direct sun.

## A small discipline

None of this is complicated, which is rather the point. Hospitality is mostly the habit of thinking one step ahead about someone else.

We like to imagine our bottles at these tables: present when needed, not demanding attention, and reliable enough that the host does not have to think twice. That is a modest ambition for a product and a serious one for a company.

## When you are the guest

Hospitality runs both ways. Take what you will drink, and finish it or cap it instead of leaving several half used bottles around the room. If there is a bin for empties, use it. Offer to pour for the person beside you.

These are tiny courtesies, but they are how a shared table stays pleasant and how less water ends up thrown away at the end of an evening.

It also helps to think about who cannot easily get up: an elderly relative at the far end of the room, a cook working beside a hot stove, a driver waiting outside. Carrying a glass to them is perhaps the clearest form of the courtesy, because nobody had to ask for it and nothing is expected in return.`,
  },
];

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  readMinutes: number;
  excerpt: string;
  image: string;
  imageAlt: string;
  blocks: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "colour-is-never-just-a-colour",
    title: "Colour Is Never Just a Colour",
    date: "2026-08-11",
    dateLabel: "11 Aug 2026",
    readMinutes: 4,
    excerpt:
      "A colour doesn't exist on its own. It responds to light, materials and every surface around it.",
    image: "/images/journal/colour.jpg",
    imageAlt: "Orange wall beside a grey shutter in strong sunlight",
    blocks: [
      { type: "p", text: "Choosing a colour can seem like one of the simplest decisions in an interior. Find a shade you like. Choose a sample. Apply it to the wall." },
      { type: "p", text: "In reality, colour is rarely experienced that simply. A colour doesn't exist on its own. It responds to light, changes alongside different materials and is influenced by every surface surrounding it. The same shade can appear warmer in one room, cooler in another, softer in the morning and considerably deeper by evening." },
      { type: "p", text: "This is why working with colour isn't simply about choosing the right pigment. It's about understanding everything around it." },
      { type: "h2", text: "Colour changes with light" },
      { type: "p", text: "Natural daylight is constantly changing. Its direction, intensity and quality shift throughout the day, and colour shifts with it. A room receiving cooler northern light may make certain shades appear more muted, while warmer direct sunlight can bring completely different undertones to the surface." },
      { type: "p", text: "A colour that looks perfect on a screen, in a showroom or on a small sample card may feel surprisingly different once it reaches the wall. Where the light comes from, how it moves across the room and which surfaces it reaches all contribute to the way colour is perceived." },
      { type: "h2", text: "Materials change colour" },
      { type: "p", text: "A soft neutral applied to smooth plaster won't behave in exactly the same way when introduced through linen, timber or natural stone. A matt surface absorbs and diffuses light differently from one with a subtle sheen. Texture creates tiny areas of highlight and shadow." },
      { type: "p", text: "The warmth of oak isn't created by pigment alone. Neither is the depth of limestone, the softness of linen or the changing appearance of fluted glass. Their character comes from the combination of colour, texture, material and light." },
      { type: "h2", text: "Colour is always relative" },
      { type: "p", text: "We rarely see a colour completely on its own. A warm white can suddenly appear cooler beside timber. A muted green may feel almost neutral alongside a stronger colour, yet become much more noticeable against pale stone." },
      { type: "p", text: "Flooring, joinery, existing furniture, window frames and even the view outside can influence how a colour reads within the room. A successful palette is a collection of colours and materials that work together in a particular space." },
      { type: "h2", text: "Colour changes the experience of space" },
      { type: "p", text: "A continuous colour across several surfaces can soften boundaries. Contrast can emphasise an opening, piece of joinery or architectural detail. A darker tone can create depth, while a closely related palette can make separate elements feel more connected." },
      { type: "p", text: "The more useful question is not only which shade we like, but what this colour should do here." },
      { type: "h2", text: "Choosing colour for a space" },
      { type: "p", text: "Samples are useful for narrowing down a palette, but the final decision belongs in the space itself. A larger sample allows the colour to be seen alongside existing materials and under the actual lighting conditions of the room, at different times of day." },
      { type: "p", text: "There isn't necessarily one universally correct colour. There is a colour that works here — with this light, these materials and this particular space." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "Light changes colour. Materials give it texture. Surrounding tones alter how we perceive it. Architecture gives it context. In a space, colour is never just a colour." },
    ],
  },
  {
    slug: "why-light-is-the-first-design-decision",
    title: "Why Light Is the First Design Decision",
    date: "2026-08-05",
    dateLabel: "5 Aug 2026",
    readMinutes: 3,
    excerpt:
      "Light reveals texture, influences colour and defines the atmosphere of a space before a single finish is chosen.",
    image: "/images/journal/light.jpg",
    imageAlt: "Sunlight through blinds casting striped shadows across a dark room",
    blocks: [
      { type: "p", text: "When people think about interior design, materials are often the first things that come to mind. Timber. Stone. Glass. Metal. These are the elements we see, touch and remember." },
      { type: "p", text: "Yet before any of them can truly be experienced, there is light. Light reveals texture, influences colour and defines the atmosphere of a space. It quietly transforms the same room throughout the day — without moving a single piece of furniture." },
      { type: "p", text: "This is why we believe light is one of the first design decisions in every project. Long before finishes are specified or furniture is arranged, light has already begun shaping the experience of the space." },
      { type: "h2", text: "Light changes the way we experience a space" },
      { type: "p", text: "Morning light feels soft and gentle. Midday light creates clarity and contrast. As the afternoon progresses, colours become warmer and shadows grow longer. A well-designed interior isn't created for a single moment of the day. It is designed to feel balanced as light changes over time." },
      { type: "p", text: "Orientation, window placement, surrounding buildings and seasonal daylight all influence how a space is experienced. These qualities can't be added later with decoration — they need to be understood from the very beginning." },
      { type: "h2", text: "Every material depends on light" },
      { type: "p", text: "The warmth of oak, the depth of natural stone, the softness of linen or the texture of fluted glass all rely on light to reveal their character. A surface that appears calm on a bright morning may feel richer and more dramatic as daylight fades." },
      { type: "p", text: "Materials don't simply have a colour or a texture — they have a relationship with light. Understanding that relationship allows more thoughtful material choices than selecting finishes from samples or photographs alone." },
      { type: "h2", text: "Design begins before finishes" },
      { type: "p", text: "Before finishes are selected, we first observe how light enters the space. Which areas receive the most daylight? Where do shadows naturally fall? Which surfaces will change most throughout the day? These early observations influence almost every design decision that follows." },
      { type: "h2", text: "Why light matters before choosing colour" },
      { type: "p", text: "A paint colour that looks perfect in a showroom can feel completely different once it's exposed to the natural light of a home. Light comes first. Only then can colours, materials and finishes be evaluated as they will actually be experienced." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "The most memorable interiors are shaped by the relationship between light, texture and material. Before choosing what to add to a space, it's worth understanding what the light is already doing." },
    ],
  },
  {
    slug: "why-fluted-glass-continues-to-be-a-favourite-in-contemporary-interiors",
    title: "Why Fluted Glass Continues to Be a Favourite in Contemporary Interiors",
    date: "2026-07-28",
    dateLabel: "28 Jul 2026",
    readMinutes: 2,
    excerpt:
      "Fluted glass softens light, introduces subtle depth and provides privacy without closing a space.",
    image: "/images/journal/fluted.jpg",
    imageAlt: "Close view of fluted glass with daylight passing through",
    blocks: [
      { type: "p", text: "Fluted glass has remained a favourite in interior design for decades, not because it demands attention, but because of the way it quietly transforms a space." },
      { type: "p", text: "Its distinctive vertical texture softens light, introduces subtle depth and provides privacy without completely closing a space. Rather than separating areas entirely, it creates a gentle visual filter that allows interiors to feel brighter, calmer and more connected." },
      { type: "h2", text: "A material that shapes light" },
      { type: "p", text: "Instead of blocking daylight, fluted glass diffuses it. The result is a softer atmosphere, reduced glare and a subtle sense of privacy without sacrificing brightness. This makes it particularly suitable for homes and workplaces where natural light plays an important role." },
      { type: "h2", text: "Where fluted glass works best" },
      { type: "p", text: "One of the reasons designers continue to specify fluted glass is its versatility. It works beautifully in:" },
      { type: "ul", items: ["Internal doors", "Room dividers", "Shower screens", "Kitchen cabinetry", "Wardrobes", "Office partitions"] },
      { type: "p", text: "Rather than creating solid barriers, it helps define different areas while maintaining a sense of openness." },
      { type: "h2", text: "More than aesthetic appeal" },
      { type: "p", text: "Its textured surface naturally disguises fingerprints better than clear glass, making it easier to maintain in everyday use. When manufactured as toughened or laminated glass, it also offers the durability required for busy residential and commercial environments." },
      { type: "h2", text: "Why it continues to feel timeless" },
      { type: "p", text: "Fluted glass provides privacy while preserving daylight. It introduces texture without visual clutter. It defines spaces without closing them off. Those qualities have kept it relevant for decades." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "At Co.35, material selection is never only about appearance. Every choice influences how a space functions, feels and evolves over time. Fluted glass is a reminder that some of the most effective design decisions are often the quietest." },
    ],
  },
  {
    slug: "exploring-the-latest-home-design-trends-in-the-uk",
    title: "Exploring the Latest Home Design Trends in the UK",
    date: "2026-06-30",
    dateLabel: "30 Jun 2026",
    readMinutes: 4,
    excerpt:
      "UK homes are balancing natural materials, flexible layouts and quieter, more personal interiors.",
    image: "/images/journal/trends.jpg",
    imageAlt: "Living room with oak flooring and a stone fireplace",
    blocks: [
      { type: "p", text: "Homes in the UK are embracing fresh ideas while maintaining a sense of comfort and timelessness. The latest home design trends reflect a balance between innovation and tradition, offering spaces that feel both inspiring and practical." },
      { type: "h2", text: "Natural materials and earthy tones" },
      { type: "p", text: "Wood, stone and clay are bringing warmth and texture back into living spaces. Oak flooring with a matte finish, stone surfaces and smaller details such as terracotta or woven fibres create a grounded atmosphere. Earthy tones — beige, soft browns, muted greens and warm greys — give these materials room to breathe." },
      { type: "h2", text: "Multifunctional and flexible spaces" },
      { type: "p", text: "In London especially, rooms often need to do more than one job. A dining area might double as a workspace. Built-in storage, partial dividers and layered lighting help define zones without closing a home down." },
      { type: "h2", text: "Sustainable choices" },
      { type: "p", text: "More homeowners are prioritising reclaimed or responsibly sourced timber, low-VOC paints, energy-efficient appliances and fabrics that last. Quality pieces that can be repaired or repurposed sit more comfortably with this approach than short-lived trends." },
      { type: "h2", text: "Timeless elegance with modern restraint" },
      { type: "p", text: "Many homes are leaning towards cleaner lines and quieter palettes, then softening them with velvet, wool, timber and stone so the result feels calm rather than stark." },
      { type: "h2", text: "Personalising with art and objects" },
      { type: "p", text: "A home feels complete when it carries the people who live there: a painting, ceramics, vintage finds, books. These pieces give a room character without overwhelming the architecture." },
      { type: "h2", text: "Bringing it together" },
      { type: "p", text: "The most successful interiors are those where every element has been chosen with intention. Start with how the home is used each day, then layer materials, light and personal pieces around that." },
    ],
  },
  {
    slug: "elevate-your-space-with-branding-focused-interior-solutions",
    title: "Elevate Your Space with Branding-Focused Interior Solutions",
    date: "2026-06-30",
    dateLabel: "30 Jun 2026",
    readMinutes: 4,
    excerpt:
      "Brand-led interiors align colour, material, layout and lighting with the identity of a home or business.",
    image: "/images/journal/branding.jpg",
    imageAlt: "Modern meeting room with a calm, coordinated interior",
    blocks: [
      { type: "p", text: "A space can tell a story about identity, values and purpose. Branding-focused interiors go beyond decoration so that colour, material, layout and lighting work together." },
      { type: "h2", text: "What branding-focused interiors involve" },
      { type: "p", text: "The aim is a room that communicates clearly. A creative studio may want openness and collaboration. A quieter practice may need calm materials and controlled light. The same principle applies to a home: the space should feel like the people who live there." },
      { type: "h2", text: "How the process unfolds" },
      { type: "ol", items: ["Discovery: understand the brief, the users and the way the space needs to work.", "Concept: develop palette, materials, furniture and spatial arrangement.", "Design: resolve plans, details and finishes.", "Delivery and styling: build, install and finish the space so it feels complete."] },
      { type: "h2", text: "Practical ways to begin" },
      { type: "ul", items: ["Use brand or personal colours with restraint.", "Integrate identity through materials and details rather than applied graphics alone.", "Let lighting support the mood and the key moments in the plan.", "Create zones that match how people actually use the space."] },
      { type: "h2", text: "Why this matters in London" },
      { type: "p", text: "London spaces need to work hard and still feel specific. A considered interior can make a home feel personal, and a workplace feel coherent, without relying on excess." },
      { type: "p", text: "At Co.35, design and delivery sit together, so the idea and the finished space stay aligned." },
    ],
  },
  {
    slug: "interior-branding-solutions-for-businesses-brand-led-interior-design-agency-transforming-spaces",
    title: "Interior Branding Solutions for Businesses",
    date: "2026-06-30",
    dateLabel: "30 Jun 2026",
    readMinutes: 4,
    excerpt:
      "A workplace interior can carry a brand through colour, material, layout and the way people move through it.",
    image: "/images/journal/brand-led.jpg",
    imageAlt: "Office interior with coordinated furniture and finishes",
    blocks: [
      { type: "p", text: "Business interiors do more than house desks. They shape first impressions, daily routines and the way a company is understood by clients and staff." },
      { type: "h2", text: "What business interior branding includes" },
      { type: "ul", items: ["Colour schemes that support the identity of the organisation", "Materials and textures that match the intended character", "Furniture and layout that improve comfort and flow", "Signage and graphics used with restraint", "Lighting that clarifies the plan and sets the tone"] },
      { type: "h2", text: "How brand-led design changes a space" },
      { type: "p", text: "Consistency across a reception, meeting room and workspace builds recognition. Function comes first: a beautiful room that is awkward to use will not support the business. The strongest schemes also create an emotional connection, so the space feels considered rather than generic." },
      { type: "h2", text: "A practical sequence" },
      { type: "ol", items: ["Define what the organisation stands for and how people should feel on arrival.", "Write a brief covering goals, constraints, budget and timing.", "Focus on the touchpoints that matter most: arrival, meeting, work and pause.", "Protect comfort, acoustics and daylight.", "Choose durable materials that will still look right after years of use."] },
      { type: "h2", text: "Residential and commercial work" },
      { type: "p", text: "The same thinking applies at home, where the 'brand' is simply the household's way of living. In both cases, London's limited floor area makes clarity of plan especially valuable." },
    ],
  },
  {
    slug: "its-nice-creating-comfortable-and-inviting-spaces-in-london-homes-and-businesses",
    title: "Creating Comfortable and Inviting Spaces in London",
    date: "2026-06-02",
    dateLabel: "2 Jun 2026",
    readMinutes: 4,
    excerpt:
      "Comfort comes from light, colour, materials, layout and the small decisions that make a room easy to live with.",
    image: "/images/journal/nice.jpg",
    imageAlt: "Inviting living room with soft light and natural materials",
    blocks: [
      { type: "p", text: "A space that feels comfortable is more than decoration. It welcomes the people who use it, supports daily routines and still feels calm at the end of the day." },
      { type: "h2", text: "What makes a space feel right" },
      { type: "ul", items: ["Light: daylight first, then layered artificial lighting", "Colour: quiet grounds with a few considered accents", "Materials: timber, stone and textiles that age well", "Layout: clear circulation and less clutter", "Personal pieces: art, plants and objects with meaning"] },
      { type: "h2", text: "Practical ways to improve a room" },
      { type: "p", text: "Start with how the room is used. Then choose finishes that will last, furniture that fits the plan, and greenery that softens hard surfaces. In commercial rooms, acoustics matter as much as appearance." },
      { type: "h2", text: "London constraints" },
      { type: "p", text: "Many London homes and workplaces have limited floor area, older fabric and changing light. Built-in storage, flexible rooms and respect for existing features help a space feel generous without pretending it is larger than it is." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "Comfort is the result of many small, coordinated decisions. At Co.35 we treat design, delivery and aftercare as parts of the same job, so a space can keep feeling right after the work is finished." },
    ],
  },
  {
    slug: "how-thoughtful-interior-design-transforms-london-homes-and-workspaces",
    title: "How Thoughtful Interior Design Transforms London Homes and Workspaces",
    date: "2026-05-18",
    dateLabel: "18 May 2026",
    readMinutes: 4,
    excerpt:
      "In London, good design is often about using limited space well while respecting the building that is already there.",
    image: "/images/journal/thoughtful.jpg",
    imageAlt: "Bright living room with natural light",
    blocks: [
      { type: "p", text: "London homes and workplaces often combine historic fabric with the need for contemporary comfort. Thoughtful design helps a room feel larger, calmer and more useful." },
      { type: "h2", text: "Why design matters here" },
      { type: "p", text: "Limited floor area means every decision counts. Storage, daylight and circulation can change how a flat or office feels day to day. Bespoke design also allows a Victorian terrace and a modern apartment to be treated differently, rather than forced into the same scheme." },
      { type: "h2", text: "Design and construction together" },
      { type: "p", text: "A drawing is only useful if it can be built well. Coordination between design and site work keeps details, programme and finish aligned. That is especially important when walls move, services change or a building needs careful handling." },
      { type: "h2", text: "Practical moves" },
      { type: "ul", items: ["Use furniture that can do more than one job", "Keep larger surfaces light where a room needs to feel bigger", "Plan lighting in layers", "Add a few personal pieces rather than filling every surface"] },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "A successful project is one that still works after the photographs are taken. Design, delivery and maintenance each have a part in that." },
    ],
  },
  {
    slug: "key-elements-that-impact-design-costs",
    title: "Key Elements Influencing Design Costs in Every Project",
    date: "2026-01-19",
    dateLabel: "19 Jan 2026",
    readMinutes: 4,
    excerpt:
      "Scope, materials, labour, location and custom work all shape the cost of a design and build project.",
    image: "/images/journal/costs.jpg",
    imageAlt: "Wooden floor in a quiet interior",
    blocks: [
      { type: "p", text: "Understanding what drives cost helps a project stay clear from the start. Size, complexity, materials, labour, location and the amount of custom work all play a part." },
      { type: "h2", text: "Scope" },
      { type: "p", text: "A refresh with paint and furniture is a different undertaking from a renovation with structural change and bespoke fittings. Defining the scope early makes it easier to prioritise and to avoid surprises." },
      { type: "h2", text: "Materials and finishes" },
      { type: "p", text: "Natural stone, hardwood and made-to-measure joinery cost more than standard alternatives, and they also tend to last longer. The useful comparison is not only the purchase price, but how the finish will perform over time." },
      { type: "h2", text: "Labour and expertise" },
      { type: "p", text: "Skilled trades and careful coordination cost money, and they also reduce rework. On commercial projects, familiarity with regulations can prevent delays that are more expensive than the design itself." },
      { type: "h2", text: "Location and access" },
      { type: "p", text: "In London, access, parking and delivery windows can affect programme and cost. Planning logistics early is part of keeping a project controlled." },
      { type: "h2", text: "Custom work" },
      { type: "p", text: "Bespoke furniture, lighting and storage add character and cost. The useful question is where custom work genuinely improves the space, and where a well-chosen standard item is enough." },
      { type: "h2", text: "Managing the budget" },
      { type: "p", text: "Set a realistic budget, ask for clear quotes, and stay involved as decisions are made. At Co.35 we aim for spaces that are considered, buildable and lasting." },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export type ProjectImage = {
  src: string;
  alt: string;
  position?: string;
};

export type Project = {
  slug: string;
  title: string;
  strapline: string;
  discipline: string;
  year: string;
  location: string;
  services: string[];
  copy: [string, string];
  stats: { value: string; label: string }[];
  notes: [string, string];
  cover: ProjectImage;
  shots: [ProjectImage, ProjectImage, ProjectImage];
  endFrame?: ProjectImage;
  tone: string;
};

const image = (src: string, alt: string, position?: string): ProjectImage => ({
  src,
  alt,
  position,
});

export const site = {
  name: "Mira Vale",
  role: "Independent art director",
  descriptor: "Art direction / Visual identity / Image",
  location: "Working everywhere",
  email: "hello@miravale.studio",
  availability: "Taking on a small number of projects for 2027",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Are.na", href: "https://www.are.na/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

export const projects: Project[] = [
  {
    slug: "sora-atelier",
    title: "Sora Atelier",
    strapline: "Clothes for the long way home.",
    discipline: "Identity & campaign",
    year: "2025",
    location: "Copenhagen",
    services: ["Art direction", "Visual identity", "Photography"],
    copy: [
      "Sora had the clothes already. What was missing was a point of view. We found it in the people who wore them: friends, after dark, still in their day clothes. The identity borrows a little from a tailor’s chalk mark and leaves plenty of room for the clothes to speak.",
      "We spent four afternoons in a borrowed studio, then took the last roll of film outside. Nothing was over-styled. The best frame came just after everyone thought we were done.",
    ],
    stats: [
      { value: "04", label: "Shoot days" },
      { value: "27", label: "Looks in the edit" },
      { value: "01", label: "Visual system" },
      { value: "03", label: "People on set" },
    ],
    notes: [
      "The cast were Sora’s customers, not agency faces. We asked each person to bring one thing they already loved wearing and built the day around that.",
      "The identity is deliberately small: a wordmark, a chalk-line S, and a narrow palette that works just as well on a paper swing tag as it does on a phone screen.",
    ],
    cover: image(
      "/images/projects/sora-atelier/cover.jpg",
      "Black-and-white fashion portrait of a model in a loose tailored jacket",
      "50% 34%",
    ),
    shots: [
      image(
        "/images/projects/sora-atelier/detail-01.jpg",
        "Fashion portrait in dark tailoring against a charcoal studio wall",
        "50% 32%",
      ),
      image(
        "/images/projects/sora-atelier/detail-02.jpg",
        "Model in a long black coat, photographed between frames",
        "50% 30%",
      ),
      image(
        "/images/projects/sora-atelier/detail-03.jpg",
        "Woman in a simple black dress in a quiet studio portrait",
        "50% 32%",
      ),
    ],
    endFrame: image(
      "/images/projects/sora-atelier/cover.jpg",
      "A final close crop from the Sora Atelier campaign",
      "50% 67%",
    ),
    tone: "#8b8883",
  },
  {
    slug: "savia-pantry",
    title: "Savia Pantry",
    strapline: "A harvest with a place behind it.",
    discipline: "Identity & packaging",
    year: "2024",
    location: "Alentejo, Portugal",
    services: ["Brand identity", "Packaging", "Campaign direction"],
    copy: [
      "Savia is a family olive grove with a very short season and no interest in becoming a lifestyle brand. We kept the work close to the land: a hand-drawn harvest mark, a bottle that feels good to hold, and a label that changes with the picking date.",
      "The photographs were made in the packing shed before the morning shift. There was dust in the light, a borrowed table, and exactly enough olives for the day’s tasting.",
    ],
    stats: [
      { value: "06", label: "Harvest mornings" },
      { value: "03", label: "Olive varieties" },
      { value: "01", label: "Bottle shape" },
      { value: "11", label: "Independent shops" },
    ],
    notes: [
      "Each label carries the harvest month by hand. The small irregularity is part of the system; no two bottles from the same season are quite alike.",
      "We used one stock of warm, uncoated paper for everything. It takes the ink a little differently from sheet to sheet, which suits the way the oil is made.",
    ],
    cover: image(
      "/images/projects/savia-pantry/cover.jpg",
      "Three red heirloom tomatoes arranged as a dark still life",
      "50% 50%",
    ),
    shots: [
      image(
        "/images/projects/savia-pantry/detail-01.jpg",
        "Fresh green olives in a shallow ceramic bowl",
        "50% 48%",
      ),
      image(
        "/images/projects/savia-pantry/detail-02.jpg",
        "Olives and golden oil on a pale work surface",
        "50% 52%",
      ),
      image(
        "/images/projects/savia-pantry/detail-03.jpg",
        "A glass jar of preserved olives set beside a linen cloth",
        "50% 52%",
      ),
    ],
    endFrame: image(
      "/images/projects/savia-pantry/cover.jpg",
      "A closer view of the Savia harvest still life",
      "50% 76%",
    ),
    tone: "#7a3e30",
  },
  {
    slug: "lowtide",
    title: "Lowtide",
    strapline: "For the hours before the swell.",
    discipline: "Art direction",
    year: "2023",
    location: "Ericeira, Portugal",
    services: ["Art direction", "Campaign", "Motion"],
    copy: [
      "Lowtide makes boards for people who are happy to wait. We followed the crew through a week on the coast and let the weather set the brief: wind in the mic, a lot of grey water, and one afternoon when the light finally opened up.",
      "The campaign moves between still images and a short film. It is quieter than a typical surf launch, with the pauses left in and the best wave saved for the last frame.",
    ],
    stats: [
      { value: "08", label: "Days on the coast" },
      { value: "02", label: "Cameras carried" },
      { value: "06", label: "Good swells" },
      { value: "01", label: "Short film" },
    ],
    notes: [
      "We worked with the tide rather than a call sheet. The crew had a base at the harbour and checked the water together each morning before deciding where to go.",
      "A single frame from the first day became the colour reference for the whole campaign. We kept the greens cool and left the grain in the shadows.",
    ],
    cover: image(
      "/images/projects/lowtide/cover.jpg",
      "A surfer crossing a gold-lit wave at the end of the day",
      "50% 50%",
    ),
    shots: [
      image(
        "/images/projects/lowtide/detail-01.jpg",
        "A small surfer moving through a glassy ocean wave",
        "50% 50%",
      ),
      image(
        "/images/projects/lowtide/detail-02.jpg",
        "A surfer seen against a soft pink evening horizon",
        "50% 58%",
      ),
      image(
        "/images/projects/lowtide/detail-03.jpg",
        "A surfer disappears into a bright turquoise wave",
        "50% 50%",
      ),
    ],
    endFrame: image(
      "/images/projects/lowtide/cover.jpg",
      "The last light falling across the water on the Lowtide shoot",
      "50% 76%",
    ),
    tone: "#61766e",
  },
  {
    slug: "quiet-hours",
    title: "The Quiet Hours",
    strapline: "A journal for the end of the day.",
    discipline: "Editorial direction",
    year: "2024",
    location: "London",
    services: ["Editorial design", "Art direction", "Photography"],
    copy: [
      "The Quiet Hours is a small print journal about the moments when a day starts to loosen its grip. Issue one pairs short essays with portraits made in the last light, before anyone had time to tidy the room or find a better answer.",
      "The layout follows the pace of a conversation. There are long stretches of white paper, then a photograph that stays with you for a few pages.",
    ],
    stats: [
      { value: "64", label: "Pages in issue one" },
      { value: "04", label: "Contributors" },
      { value: "40m", label: "Useful evening light" },
      { value: "02", label: "Issues planned" },
    ],
    notes: [
      "Every portrait was made at the subject’s own home or a place they already go to think. No one was asked to perform a version of themselves for the camera.",
      "The type system is intentionally plain. It gives the writing the first word and lets the image interrupt when it needs to.",
    ],
    cover: image(
      "/images/projects/quiet-hours/cover.jpg",
      "A quiet profile in silhouette, framed by a warm sunset",
      "50% 54%",
    ),
    shots: [
      image(
        "/images/projects/quiet-hours/detail-01.jpg",
        "A figure looking out over a dusky horizon",
        "50% 48%",
      ),
      image(
        "/images/projects/quiet-hours/detail-02.jpg",
        "Portrait of a woman in late afternoon light",
        "50% 38%",
      ),
      image(
        "/images/projects/quiet-hours/detail-03.jpg",
        "A portrait made among trees as the light fell",
        "50% 44%",
      ),
    ],
    endFrame: image(
      "/images/projects/quiet-hours/cover.jpg",
      "Warm late-day light, photographed for The Quiet Hours",
      "50% 76%",
    ),
    tone: "#a07052",
  },
  {
    slug: "greenhouse-06",
    title: "Greenhouse 06",
    strapline: "A growing room under the city.",
    discipline: "Identity & campaign",
    year: "2022",
    location: "Berlin",
    services: ["Visual identity", "Art direction", "Packaging"],
    copy: [
      "Greenhouse 06 grows herbs in a set of old service rooms beneath the city. The rooms are practical, a little damp, and lit by whatever the plants need. We kept the identity just as direct: a numbered mark, simple field labels and photographs made where the work happens.",
      "Nothing was moved for the camera. The leaves, the trays and the morning condensation were already doing enough.",
    ],
    stats: [
      { value: "09", label: "Growing rooms" },
      { value: "12", label: "Crop varieties" },
      { value: "00", label: "Props added" },
      { value: "01", label: "Season documented" },
    ],
    notes: [
      "The team asked us not to make the rooms feel bigger or cleaner than they are. We photographed between harvests, with the working lights left on.",
      "The printed system uses one green ink and a different number for each growing room. On the subscription boxes, the number is the only thing that changes each week.",
    ],
    cover: image(
      "/images/projects/greenhouse-06/cover.jpg",
      "Dark green tropical leaves in a close, layered composition",
      "50% 48%",
    ),
    shots: [
      image(
        "/images/projects/greenhouse-06/detail-01.jpg",
        "Blue-green leaves with a soft edge of light",
        "50% 50%",
      ),
      image(
        "/images/projects/greenhouse-06/detail-02.jpg",
        "A close study of dark, textured leaves",
        "50% 52%",
      ),
      image(
        "/images/projects/greenhouse-06/detail-01.jpg",
        "Leaf detail from the Greenhouse 06 growing rooms",
        "50% 76%",
      ),
    ],
    endFrame: image(
      "/images/projects/greenhouse-06/cover.jpg",
      "Layered leaves in the Greenhouse 06 campaign",
      "50% 72%",
    ),
    tone: "#53665a",
  },
  {
    slug: "kado",
    title: "Kado",
    strapline: "Fourteen seats, one last bowl.",
    discipline: "Identity & campaign",
    year: "2023",
    location: "Kyoto",
    services: ["Brand identity", "Campaign direction", "Photography"],
    copy: [
      "Kado is a fourteen-seat counter that opens when the last train has gone. The owners wanted the place to feel like itself, not a set: warm lamps, a wet pavement and the regulars who already knew what they were ordering.",
      "We photographed after service and kept the room exactly as it was. The little identity works like the sign above the door—easy to find, easy to miss if you are not looking.",
    ],
    stats: [
      { value: "14", label: "Seats at the counter" },
      { value: "11p", label: "First serving" },
      { value: "00", label: "Lights brought in" },
      { value: "02", label: "Late nights on set" },
    ],
    notes: [
      "Most of the images were made after closing. The cook left one bowl on the counter while we packed away, and it ended up being the campaign’s first frame.",
      "The identity uses a single cut in the letter K. It appears on the menu, the take-away sleeve and the small enamel plate the team gives to regulars.",
    ],
    cover: image(
      "/images/projects/kado/cover.jpg",
      "A narrow Japanese restaurant glowing under neon signs at night",
      "50% 48%",
    ),
    shots: [
      image(
        "/images/projects/kado/detail-01.jpg",
        "Warm lamps and empty tables inside a small late-night restaurant",
        "50% 50%",
      ),
      image(
        "/images/projects/kado/detail-02.jpg",
        "A quiet restaurant room just before opening",
        "50% 48%",
      ),
      image(
        "/images/projects/kado/detail-03.jpg",
        "A steaming ramen bowl on a dark table, photographed from above",
        "50% 52%",
      ),
    ],
    endFrame: image(
      "/images/projects/kado/cover.jpg",
      "Neon reflected in the window outside Kado after midnight",
      "50% 80%",
    ),
    tone: "#9d7548",
  },
  {
    slug: "no-9",
    title: "No. 9",
    strapline: "A scent that stays after the room empties.",
    discipline: "Packaging & campaign",
    year: "2026",
    location: "Kyoto",
    services: ["Packaging", "Art direction", "Launch campaign"],
    copy: [
      "No. 9 makes three small-batch scents from cedar, dried flower and the cool air just before rain. The brief was to make the bottle feel like something kept, not something displayed. We started with the weight of the cap and worked outward.",
      "The campaign was shot over two evenings in a borrowed room, with one lamp and the last natural light left at the window. It never needed more than that.",
    ],
    stats: [
      { value: "03", label: "Scents released" },
      { value: "12m", label: "Window at dusk" },
      { value: "04", label: "Paper prototypes" },
      { value: "02", label: "Shoot evenings" },
    ],
    notes: [
      "The bottle’s shoulders echo the curve of the small wooden cap. It took four paper mock-ups and one very patient glassmaker to get the proportions right.",
      "The color shifts on purpose: a soft violet on the carton, a warm grey on the label, and no varnish. The paper takes the scent without trying to describe it.",
    ],
    cover: image(
      "/images/projects/no-9/cover.jpg",
      "An unlabelled amber perfume bottle against deep blue paper and yellow petals",
      "50% 48%",
    ),
    shots: [
      image(
        "/images/projects/no-9/detail-01.jpg",
        "Dry stems in a handmade grey vase, photographed in a quiet room",
        "50% 52%",
      ),
      image(
        "/images/projects/no-9/detail-02.jpg",
        "Dried botanical stems against a soft light wall",
        "50% 46%",
      ),
      image(
        "/images/projects/no-9/detail-03.jpg",
        "A clear fragrance oil bottle catching the late-afternoon light",
        "50% 48%",
      ),
    ],
    endFrame: image(
      "/images/projects/no-9/cover.jpg",
      "The No. 9 bottle in its warm, late-evening palette",
      "50% 76%",
    ),
    tone: "#6b525b",
  },
];

export function assetPath(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function nextProjectFor(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1 + projects.length) % projects.length];
}

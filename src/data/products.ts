/**
 * Static product catalogue. Source: Pramukh Spices brochure (Sept 2026).
 * Products with `images` have real pack mockups in /public/products/<slug>/.
 */

export type CategoryId = "ground-spices" | "blend-spices" | "whole-spices";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  promise: string[];
  description: string;
  swatch: string;
};

export const categories: Category[] = [
  {
    id: "ground-spices",
    name: "Ground Spices",
    short: "Single-spice powders, cold-ground",
    promise: ["Freshly Ground", "Rich Colour", "Consistent Taste"],
    description:
      "Manufactured using coldpress grinding technology to retain freshness, colour, aroma and flavour.",
    swatch: "#e9a21b",
  },
  {
    id: "blend-spices",
    name: "Blend Spices",
    short: "Masalas blended to family recipes",
    promise: ["Balanced Blends", "Regional Recipes", "Ready to Cook"],
    description:
      "Time-tested masala blends for everyday Indian cooking, from Kathiyawadi kadhi to Mumbai pav bhaji.",
    swatch: "#b8461f",
  },
  {
    id: "whole-spices",
    name: "Whole Spices",
    short: "Hand-sorted seeds, pods and barks",
    promise: ["Naturally Pure", "Rich Aroma", "Premium Quality"],
    description:
      "Premium whole spices carefully cleaned and hygienically packed to preserve their natural freshness, aroma, colour and authentic taste.",
    swatch: "#6b3f22",
  },
];

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  sizes: string[];
  /** Hindi name as printed on the pack, when known. */
  hindi?: string;
  /** Three-word promise printed on the pack, when known. */
  claims?: string[];
  ingredients?: string;
  description: string;
  uses: string[];
  /** Colour used for the product tile when there is no pack photo. */
  swatch: string;
  images?: { front: string; back: string; nutrition: string };
  /** Designed 1200x1200 gallery images (scripts/product-slides), shown after the front of the pack. */
  gallery?: { src: string; label: string }[];
  /** Loose spice on a wooden scoop, shown beside the pack. */
  scoop?: string;
  featured?: boolean;
};

const img = (slug: string) => ({
  front: `/products/${slug}/front.webp`,
  back: `/products/${slug}/back.webp`,
  nutrition: `/products/${slug}/nutrition.webp`,
});

/** Designed gallery images made by scripts/product-slides/render.mjs. */
const gallery = (slug: string) =>
  ["hero", "lifestyle", "ingredient", "applications", "features", "recipe"].map((k, i) => ({
    src: `/products/${slug}/gallery/0${i + 1}-${k}.webp`,
    label: k[0].toUpperCase() + k.slice(1),
  }));

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/w\/o/g, "without")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/* ---------- Hero products: real pack mockups ---------- */

const featured: Product[] = [
  {
    slug: "premium-chilli-powder",
    name: "Premium Chilli Powder",
    hindi: "प्रीमियम मिर्च पाउडर",
    category: "ground-spices",
    sizes: ["200 g", "500 g", "1 kg"],
    claims: ["Pure", "Bold", "Full of Flavour"],
    ingredients: "Red Chilli",
    description:
      "A balanced red chilli powder with steady heat and a rich red colour. The everyday chilli for curries, chutneys and farsan.",
    uses: ["Curries and gravies", "Chutneys", "Farsan and namkeen", "Tadka"],
    swatch: "#c8161f",
    images: img("premium-chilli-powder"),
    gallery: gallery("premium-chilli-powder"),
    scoop: "/images/scoop-red-chilli.webp",
    featured: true,
  },
  {
    slug: "turmeric-powder",
    name: "Turmeric Powder",
    hindi: "हल्दी पाउडर",
    category: "ground-spices",
    sizes: ["200 g", "500 g", "1 kg"],
    claims: ["Pure", "Fresh", "Natural"],
    ingredients: "Turmeric",
    description:
      "Bright, earthy haldi ground from sun-dried turmeric fingers. Its natural curcumin gives a deep golden colour to dals, sabzis and the evening glass of haldi doodh.",
    uses: [
      "Dal tadka and sabzi",
      "Haldi doodh",
      "Pickles and marinades",
      "Rice and pulao",
    ],
    swatch: "#f2b705",
    images: img("turmeric-powder"),
    gallery: gallery("turmeric-powder"),
    scoop: "/images/scoop-turmeric.webp",
    featured: true,
  },

  {
    slug: "hot-chilli-powder",
    name: "Hot Chilli Powder",
    hindi: "तीखा मिर्च पाउडर",
    category: "ground-spices",
    sizes: ["200 g", "500 g", "1 kg"],
    claims: ["Pure", "Vibrant", "Full of Flavour"],
    ingredients: "Red Chilli",
    description:
      "For kitchens that like it fiery. Made from high-pungency chillies for a sharp, clean heat that holds through long cooking.",
    uses: [
      "Kolhapuri and Andhra curries",
      "Misal and usal",
      "Spicy chutneys",
      "Marinades",
    ],
    swatch: "#a5121a",
    images: img("hot-chilli-powder"),
    gallery: gallery("hot-chilli-powder"),
    scoop: "/images/scoop-red-chilli.webp",
    featured: true,
  },

  {
    slug: "coriander-powder",
    name: "Coriander Powder",
    hindi: "धनिया पाउडर",
    category: "ground-spices",
    sizes: ["200 g", "500 g", "1 kg"],
    claims: ["Pure", "Fresh", "Aromatic"],
    ingredients: "Coriander",
    description:
      "Dhaniya ground from cleaned coriander seeds. Citrusy and warm, it thickens gravies and rounds out every masala.",
    uses: [
      "Gravies and curries",
      "Dry sabzi",
      "Chaat and raita",
      "Spice blends",
    ],
    swatch: "#8a9a3b",
    images: img("coriander-powder"),
    gallery: gallery("coriander-powder"),
    scoop: "/images/scoop-coriander.webp",
    featured: true,
  },
  {
    slug: "kashmiri-chilli-powder",
    name: "Kashmiri Chilli Powder",
    hindi: "कश्मीरी मिर्च पाउडर",
    category: "ground-spices",
    sizes: ["200 g", "500 g", "1 kg"],
    claims: ["Pure", "Rich Colour", "Mild Heat"],
    ingredients: "Kashmiri Red Chilli",
    description:
      "Gentle heat with a deep, natural red colour. The chilli behind restaurant-style butter masala, tandoori marinades and rogan josh.",
    uses: [
      "Tandoori marinades",
      "Paneer and butter masala",
      "Rogan josh",
      "Colour for tadka",
    ],
    swatch: "#d3272c",
    images: img("kashmiri-chilli-powder"),
    gallery: gallery("kashmiri-chilli-powder"),
    scoop: "/images/scoop-red-chilli.webp",
    featured: true,
  },
  {
    slug: "cumin-powder",
    name: "Cumin Powder",
    hindi: "जीरा पाउडर",
    category: "ground-spices",
    sizes: ["200 g", "500 g", "1 kg"],
    claims: ["Aromatic", "Fresh", "Rich Flavour"],
    ingredients: "Cumin",
    description:
      "Jeera powder with a smoky, nutty aroma. A pinch lifts raita, buttermilk, chaat and every dal.",
    uses: ["Raita and chaas", "Dal and rajma", "Chaat", "Jeera rice"],
    swatch: "#8b5a2b",
    images: img("cumin-powder"),
    gallery: gallery("cumin-powder"),
    scoop: "/images/scoop-cumin.webp",
    featured: true,
  },
];

/* ---------- Full range from the brochure ---------- */

type Row = [name: string, sizes: string[], swatch: string];

const groundRows: Row[] = [
  ["Amchoor Powder", ["100 g", "1 kg"], "#c9a55a"],
  ["Anardana Powder", ["100 g"], "#7a2e2a"],
  ["Black Pepper Powder", ["100 g", "500 g"], "#3b3330"],
  ["Cardamom Powder", ["100 g", "500 g", "1 kg"], "#7d8f4e"],
  ["Cinnamon Powder", ["100 g", "500 g"], "#8a4b2a"],
  ["Cloves Powder", ["100 g", "1 kg"], "#5a3222"],
  ["Curry Powder Hot", ["200 g", "1 kg"], "#c0661d"],
  ["Curry Powder Mild", ["200 g", "1 kg"], "#d0892a"],
  ["Fennel Powder", ["100 g", "1 kg"], "#9aa15a"],
  ["Fenugreek Powder", ["100 g", "1 kg"], "#c4973c"],
  ["Garlic Granules", ["5 kg"], "#d8c49a"],
  ["Ganthoda Powder", ["100 g"], "#8f6a3e"],
  ["Guntur Chilli Powder", ["1 kg"], "#b3141c"],
  ["Hing", ["100 g", "500 g"], "#d9c08a"],
  ["Hot Bird Eye Chilli Powder", ["200 g", "500 g", "1 kg"], "#9e1016"],
  ["Mace Powder", ["100 g", "500 g"], "#d98a2b"],
  ["Nutmeg Powder", ["100 g", "500 g"], "#9a6a3c"],
  ["Rajwadi Garam Masala", ["200 g", "1 kg"], "#6e3a22"],
  ["White Pepper Powder", ["100 g", "500 g", "1 kg"], "#cbbd9f"],
  ["Yellow Chilli Powder", ["200 g", "1 kg"], "#e0a020"],
];

const blendRows: Row[] = [
  ["Achar Masala", ["500 g"], "#b2421d"],
  ["Achar Masala w/o Hing", ["200 g"], "#a84a22"],
  ["Batata Vada Masala", ["100 g"], "#d08a24"],
  ["Bombay Biryani Masala", ["100 g"], "#8b3a1f"],
  ["Chana Masala", ["100 g", "500 g"], "#7a3420"],
  ["Chat Masala", ["100 g", "500 g"], "#a56a3a"],
  ["Chhas Masala", ["100 g"], "#7f8c4f"],
  ["Dabeli Masala", ["250 g"], "#9e2c1c"],
  ["Kathiyawadi Kadhi Masala", ["100 g"], "#d29a2e"],
  ["Khichdi Masala (Jain)", ["100 g"], "#caa040"],
  ["Kitchen King Masala", ["100 g", "500 g"], "#9c4320"],
  ["Mamra Poha Masala", ["100 g"], "#d6a33b"],
  ["Noodles Masala", ["100 g"], "#c2581f"],
  ["Paneer Tikka Masala", ["100 g"], "#c13a1f"],
  ["Pani Puri Masala", ["100 g"], "#6f7a3a"],
  ["Pav Bhaji Masala", ["100 g"], "#b8361d"],
  ["Sambhar Masala", ["100 g"], "#a6461f"],
  ["Sev Tomato Masala", ["100 g"], "#c8401f"],
  ["Sev Usal Masala", ["100 g"], "#8a3a1c"],
  ["Surti Undhiyu Masala", ["100 g"], "#5f6e2e"],
  ["Swaminarayan Khichdi Masala", ["100 g"], "#c99a3a"],
  ["Tea Masala", ["100 g"], "#7c4a2a"],
];

const wholeRows: Row[] = [
  ["Amchoor Slice", ["100 g", "1 kg"], "#c9a55a"],
  ["Anardana Seed", ["100 g"], "#7a2e2a"],
  ["Ajwain Seeds", ["100 g", "500 g"], "#8f7a4a"],
  ["Bay Leaves", ["100 g", "500 g"], "#6b7a3a"],
  ["Black Pepper Cracked", ["200 g", "500 g", "1 kg"], "#3b3330"],
  ["Black Pepper Whole", ["100 g", "500 g"], "#2e2826"],
  ["Cardamom Black", ["100 g", "500 g"], "#3d2e26"],
  ["Cardamom Green 7-8 mm", ["50 g", "500 g", "1 kg"], "#6f8a3a"],
  ["Cardamom Seed", ["100 g"], "#4a3a2a"],
  ["Char Magaz (Watermelon Seed)", ["100 g", "500 g"], "#cbbd98"],
  ["Charoli", ["100 g"], "#b08a5a"],
  ["Chilli Crushed", ["200 g", "500 g", "1 kg"], "#b3201c"],
  ["Cinnamon Bark 8 cm", ["100 g", "500 g"], "#8a4b2a"],
  ["Cinnamon Quills", ["100 g", "1 kg"], "#94532c"],
  ["Cloves Whole", ["100 g", "500 g"], "#5a3222"],
  ["Coriander Seeds", ["200 g", "500 g", "1 kg"], "#a99a5a"],
  ["Cumin Seed Whole", ["200 g", "500 g", "1 kg"], "#7d6040"],
  ["Dagad Phool Whole (Black Stone Flower)", ["100 g", "500 g"], "#5a5048"],
  ["Dill Seed", ["200 g"], "#8a8a5a"],
  ["Dry Curry Leaves", ["100 g"], "#4f6a2a"],
  ["Fennel Lakhnvi Seed", ["200 g"], "#8fa04a"],
  ["Fennel Seed", ["200 g", "500 g", "1 kg"], "#9aa15a"],
  ["Fenugreek Seed", ["200 g", "1 kg"], "#c4973c"],
  ["Garlic Flakes", ["1 kg", "5 kg"], "#cdbf95"],
  ["Garam Masala Whole", ["100 g"], "#6e3a22"],
  ["Kabab Chini", ["100 g"], "#4a3a30"],
  ["Kalonji Seeds", ["200 g", "1 kg"], "#1f1c1c"],
  ["Kamarkas", ["100 g"], "#9a6a4a"],
  ["Kashmiri Stemless Chilli Whole", ["100 g", "500 g"], "#c21f26"],
  ["Kokam Dry", ["200 g", "400 g"], "#4a1f2a"],
  ["Kokam Wet", ["200 g"], "#5a1f2e"],
  ["Long Pepper", ["100 g"], "#5a4a3a"],
  ["Mace Whole", ["50 g", "200 g", "500 g"], "#d98a2b"],
  ["Mulethi", ["100 g"], "#a8824a"],
  ["Mustard Seeds Brown", ["200 g", "500 g", "1 kg"], "#5a3a2a"],
  ["Mustard Seeds Yellow", ["200 g"], "#d6a83a"],
  ["Nutmeg Whole", ["100 g"], "#8a5a3a"],
  ["Paprika", ["100 g", "1 kg"], "#c8351f"],
  ["Poppy Seeds Blue", ["1 kg"], "#5a6a7a"],
  ["Poppy Seeds White", ["50 g", "1 kg"], "#cfc3aa"],
  ["Sesame Hulled", ["200 g", "500 g", "1 kg"], "#d6c49a"],
  ["Sesame Seed Black", ["100 g", "200 g", "500 g"], "#2a2626"],
  ["Sesame Seed White", ["1 kg"], "#cdbd92"],
  ["Shahi Jeera", ["200 g", "500 g", "1 kg"], "#3a2e28"],
  ["Star Aniseed Whole", ["100 g", "500 g", "1 kg"], "#6a3a22"],
  ["Super Stemless Chilli Whole", ["100 g", "500 g"], "#b3141c"],
  ["Super With Stem Chilli Whole", ["100 g"], "#a8161c"],
  ["Tamarind Block", ["500 g", "1 kg"], "#5a2a1a"],
  ["Tukmaria", ["200 g"], "#2a2a2a"],
  ["Turmeric Whole", ["100 g"], "#d99a1a"],
  ["White Pepper Whole", ["50 g", "1 kg"], "#cbbd9f"],
  ["Pure Spanish Saffron", ["1 g"], "#c2351f"],
];

const copy: Record<
  CategoryId,
  (n: string) => Pick<Product, "description" | "uses">
> = {
  "ground-spices": (n) => ({
    description: `Pramukh ${n} is cold-ground in small batches from cleaned, graded raw spice, so the colour, aroma and natural oils stay in the pack.`,
    uses: [
      "Everyday curries and dals",
      "Dry sabzi",
      "Marinades",
      "Home spice blends",
    ],
  }),
  "blend-spices": (n) => ({
    description: `Pramukh ${n} is blended from whole spices, roasted and ground to a time-tested recipe. Every batch is tasted against the last, so your dish tastes the same every time.`,
    uses: [
      "Add while sautéing onion and tomato",
      "Finish with a pinch for aroma",
      "Snacks and street food",
    ],
  }),
  "whole-spices": (n) => ({
    description: `Pramukh ${n} is machine-cleaned, hand-sorted and hygienically packed to keep its natural aroma, colour and essential oils intact until you open the pack.`,
    uses: [
      "Tempering and tadka",
      "Biryani and pulao",
      "Home-ground masalas",
      "Pickles",
    ],
  }),
};

const fromRows = (rows: Row[], category: CategoryId): Product[] =>
  rows.map(([name, sizes, swatch]) => ({
    slug: slugify(name),
    name,
    category,
    sizes,
    swatch,
    ...copy[category](name),
  }));

const all: Product[] = [
  ...featured,
  ...fromRows(groundRows, "ground-spices"),
  ...fromRows(blendRows, "blend-spices"),
  ...fromRows(wholeRows, "whole-spices"),
];

/** Every product, unique by slug (first entry wins). */
export const products: Product[] = all.filter(
  (p, i) => all.findIndex((q) => q.slug === p.slug) === i,
);

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
export const getCategory = (id: CategoryId) =>
  categories.find((c) => c.id === id)!;
export const featuredProducts = products.filter((p) => p.featured);
export const productsIn = (id: CategoryId) =>
  products.filter((p) => p.category === id);

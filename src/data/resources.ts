/** Static recipes and blog posts. Placeholder editorial content. */

export type Recipe = {
  slug: string;
  title: string;
  excerpt: string;
  time: string;
  serves: number;
  level: "Easy" | "Medium";
  /** Product slugs used in the recipe. */
  uses: string[];
  ingredients: string[];
  steps: string[];
  tint: string;
  /** Photo of the finished dish (free Unsplash License: commercial use, no credit required). */
  photo?: string;
  /** Where the photo came from, kept for our records. */
  photoSource?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  /** Product slug shown on the cover. */
  cover: string;
  /** Several packs shown together on the cover, instead of `cover`. */
  covers?: string[];
  tint: string;
  /** Optional cover photo; otherwise the pack is drawn on a sunburst. */
  photo?: string;
  sections: { heading: string; body: string[] }[];
};

export const recipes: Recipe[] = [
  {
    slug: "dal-tadka",
    title: "Dhaba-Style Dal Tadka",
    excerpt: "Yellow dal finished with a smoking tadka of ghee, jeera and Kashmiri chilli.",
    time: "35 min",
    serves: 4,
    level: "Easy",
    uses: ["turmeric-powder", "kashmiri-chilli-powder", "cumin-powder"],
    ingredients: [
      "1 cup toor dal, washed",
      "½ tsp Pramukh Turmeric Powder",
      "1 tsp Pramukh Kashmiri Chilli Powder",
      "½ tsp Pramukh Cumin Powder",
      "2 tbsp ghee",
      "1 tsp cumin seeds",
      "1 onion, 1 tomato, finely chopped",
      "4 cloves garlic, chopped",
      "Salt and fresh coriander",
    ],
    steps: [
      "Pressure-cook the dal with 3 cups water, salt and turmeric for 4 whistles. Whisk until smooth.",
      "Heat 1 tbsp ghee, add cumin seeds and garlic. When golden, add onion and cook until soft.",
      "Add tomato, cumin powder and half the chilli powder. Cook until the tomato breaks down, then pour in the dal and simmer for 5 minutes.",
      "For the tadka, heat the remaining ghee until smoking, take it off the heat and stir in the rest of the Kashmiri chilli. Pour over the dal and serve with rice.",
    ],
    tint: "#f2b705",
    photo: "/images/recipes/dal-tadka.webp",
    photoSource: "https://unsplash.com/photos/O_MFjbig3hA (Anil Sharma)",
  },
  {
    slug: "paneer-butter-masala",
    title: "Paneer Butter Masala",
    excerpt: "Restaurant-red gravy with mild heat, thanks to Kashmiri chilli.",
    time: "40 min",
    serves: 4,
    level: "Medium",
    uses: ["kashmiri-chilli-powder", "coriander-powder", "turmeric-powder"],
    ingredients: [
      "250 g paneer, cubed",
      "3 tomatoes and 1 onion, roughly chopped",
      "10 cashews",
      "1½ tsp Pramukh Kashmiri Chilli Powder",
      "1 tsp Pramukh Coriander Powder",
      "¼ tsp Pramukh Turmeric Powder",
      "2 tbsp butter, 2 tbsp cream",
      "1 tsp kasuri methi, salt, a pinch of sugar",
    ],
    steps: [
      "Simmer tomato, onion and cashews in ½ cup water for 10 minutes. Cool and blend to a smooth purée.",
      "Melt butter, add the purée, chilli, coriander and turmeric. Cook on low until the butter separates.",
      "Add salt, sugar and a splash of water for a pouring consistency. Fold in paneer and simmer 3 minutes.",
      "Finish with crushed kasuri methi and cream. Serve with naan or jeera rice.",
    ],
    tint: "#d3272c",
    photo: "/images/recipes/paneer-butter-masala.webp",
    photoSource: "https://unsplash.com/photos/gml9g1kRQcM (Kalyani Akella)",
  },
  {
    slug: "masala-chaas",
    title: "Gujarati Masala Chaas",
    excerpt: "Cooling spiced buttermilk with roasted jeera. Ready in five minutes.",
    time: "5 min",
    serves: 2,
    level: "Easy",
    uses: ["cumin-powder", "chhas-masala"],
    ingredients: [
      "1 cup fresh curd",
      "2 cups chilled water",
      "½ tsp Pramukh Cumin Powder",
      "½ tsp Pramukh Chhas Masala",
      "Small piece of ginger, a few mint and coriander leaves",
      "Black salt to taste",
    ],
    steps: [
      "Blend curd, water, ginger, mint and coriander until frothy.",
      "Stir in cumin powder, chhas masala and black salt.",
      "Serve chilled with an extra pinch of jeera on top.",
    ],
    tint: "#8b5a2b",
    photo: "/images/recipes/masala-chaas.webp",
    photoSource: "https://unsplash.com/photos/0sz-sfC_ekc (Mario Raj)",
  },
  {
    slug: "chilli-garlic-chutney",
    title: "Kathiyawadi Lasaniya Chutney",
    excerpt: "Fiery red garlic chutney for bajra rotla, thepla and dabeli.",
    time: "10 min",
    serves: 6,
    level: "Easy",
    uses: ["hot-chilli-powder", "premium-chilli-powder", "cumin-powder"],
    ingredients: [
      "15 cloves garlic",
      "2 tbsp Pramukh Hot Chilli Powder",
      "1 tbsp Pramukh Premium Chilli Powder",
      "½ tsp Pramukh Cumin Powder",
      "Juice of 1 lemon",
      "1 tbsp oil, salt",
    ],
    steps: [
      "Pound garlic with salt to a coarse paste.",
      "Add both chilli powders, cumin and lemon juice, and mix with 2–3 tbsp water.",
      "Heat oil until just smoking and pour over the chutney. Keeps for a week in the fridge.",
    ],
    tint: "#a5121a",
    photo: "/images/recipes/chilli-garlic-chutney.webp",
    photoSource: "https://unsplash.com/photos/gie59CNUoqY (Kalindu Waranga)",
  },
];

export const posts: Post[] = [
  {
    slug: "what-is-cold-grinding",
    title: "Why Cold-Ground Spices Taste Brighter",
    excerpt: "Heat is the enemy of aroma. Here is how cold grinding keeps the essential oils in your masala.",
    date: "2026-10-08",
    readTime: "4 min read",
    // Turmeric pack on the turmeric photo, so pack and background match.
    cover: "turmeric-powder",
    tint: "#f2b705",
    photo: "/images/turmeric-mound.webp",
    sections: [
      {
        heading: "The problem with heat",
        body: [
          "A conventional grinder can push spice temperatures well past 80 °C. At that heat the volatile oils that carry a spice's aroma start to evaporate, and colour begins to dull.",
          "That is why some powders smell strong when you open the pack and fade within weeks: most of the aroma was lost before the pack was ever sealed.",
        ],
      },
      {
        heading: "How cold grinding works",
        body: [
          "Pramukh ground spices are milled with temperature control, so the spice stays cool through the whole process. The essential oils, natural colour and flavour stay in the powder.",
          "The difference shows in the pan: turmeric that stays golden, chilli that stays red, and jeera that still smells of jeera.",
        ],
      },
      {
        heading: "How to keep it fresh at home",
        body: [
          "Close the zip pouch tightly after every use, keep it away from the stove, and always use a dry spoon. Moisture is the quickest way to lose aroma.",
        ],
      },
    ],
  },
  {
    slug: "kashmiri-vs-hot-chilli",
    title: "Kashmiri, Premium or Hot: Which Chilli for Which Dish?",
    excerpt: "Colour, heat and when to use each of our three red chilli powders.",
    date: "2026-09-21",
    readTime: "5 min read",
    cover: "kashmiri-chilli-powder",
    covers: ["premium-chilli-powder", "hot-chilli-powder", "kashmiri-chilli-powder"],
    tint: "#d3272c",
    sections: [
      {
        heading: "Kashmiri Chilli Powder: colour first",
        body: [
          "Deep red with gentle heat. Use it where you want colour without fire: tandoori marinades, butter masala, rogan josh and the final tadka on dal.",
        ],
      },
      {
        heading: "Premium Chilli Powder: the everyday balance",
        body: [
          "Medium heat and good colour. This is the all-rounder for daily sabzi, curries and farsan, the chilli most Gujarati kitchens reach for.",
        ],
      },
      {
        heading: "Hot Chilli Powder: for real heat",
        body: [
          "High pungency for Kolhapuri, Andhra and Kathiyawadi cooking. Start with half of what you would use of Premium and build up.",
          "Tip: mix Kashmiri and Hot in a 2:1 ratio for a curry that is both red and fiery.",
        ],
      },
    ],
  },
  {
    slug: "spice-storage-guide",
    title: "A Simple Guide to Storing Whole and Ground Spices",
    excerpt: "How long spices really last, and four habits that keep them fresh.",
    date: "2026-08-30",
    readTime: "3 min read",
    cover: "turmeric-powder",
    tint: "#f2b705",
    photo: "/images/spice-spoons.webp",
    sections: [
      {
        heading: "Whole spices last longer",
        body: [
          "Whole seeds, pods and barks keep their aroma for 12 to 18 months when stored well. Ground spices are best used within 6 to 9 months of opening.",
        ],
      },
      {
        heading: "Four habits that help",
        body: [
          "Store in airtight containers, away from sunlight and the heat of the stove.",
          "Use a dry spoon every time. Never sprinkle straight from the pack over a steaming pan.",
          "Buy the pack size you use. Our 100 g and 200 g packs suit small families; 500 g and 1 kg suit large kitchens and caterers.",
          "Dry-roast whole spices lightly before grinding at home to wake up their oils.",
        ],
      },
    ],
  },
];

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

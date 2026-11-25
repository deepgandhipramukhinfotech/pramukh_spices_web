import type { IconName } from "@/components/ui/icons";
import { products } from "./products";
import { company } from "./site";

/**
 * Homepage FAQ, grouped by topic. Each topic is one bowl in the masala dabba.
 * Answers only use facts stated elsewhere on the site: keep them in sync.
 */
export type FaqTopic = {
  id: string;
  label: string;
  icon: IconName;
  /** Bowl colours: the spice the topic is drawn as. */
  spice: string;
  base: string;
  light: string;
  dark: string;
};

export type Faq = {
  topic: string;
  q: string;
  a: string;
  link?: { href: string; label: string };
};

export const faqTopics: FaqTopic[] = [
  { id: "quality", label: "Purity & quality", icon: "leaf", spice: "Turmeric", base: "#eaa90c", light: "#ffd24d", dark: "#b97c00" },
  { id: "fresh", label: "Freshness & storage", icon: "snow", spice: "Coriander", base: "#8a9a3b", light: "#b8c665", dark: "#5f6d22" },
  { id: "range", label: "Range & pack sizes", icon: "pouch", spice: "Red chilli", base: "#c8161f", light: "#f0474c", dark: "#860c12" },
  { id: "trade", label: "Trade & private label", icon: "store", spice: "Cumin", base: "#8b5a2b", light: "#b98450", dark: "#5c3a19" },
  { id: "export", label: "Export", icon: "globe", spice: "Black pepper", base: "#3e322b", light: "#6b5a4e", dark: "#1f1814" },
  { id: "certs", label: "Certificates & visits", icon: "certificate", spice: "Kesar", base: "#e2661a", light: "#ff9a4a", dark: "#a8430a" },
];

const markets = `${company.exportMarkets.slice(0, -1).join(", ")} and ${company.exportMarkets.at(-1)}`;

/** Keep this list to 7 questions at most: one or two per topic. */
export const faqs: Faq[] = [
  {
    topic: "quality",
    q: "Do you add colour, preservatives or fillers?",
    a: "No. Pramukh spices have no artificial colours, no preservatives and no fillers. Each batch is checked for colour, moisture, aroma and taste, so the colour you see in a pack of haldi or Kashmiri mirch is the spice itself.",
  },
  {
    topic: "fresh",
    q: "What does “cold ground” mean, and why should I care?",
    a: "Ordinary milling heats the spice, and heat drives off the essential oils that carry aroma and colour. We use temperature-controlled milling, so more of that flavour stays in the powder and reaches your pan.",
  },
  {
    topic: "fresh",
    q: "How do I keep a pack fresh after opening?",
    a: "Our multi-layer zip pouches keep out air, light and moisture. Close the zip tightly after every use, keep the pack in a cool, dry place away from sunlight and always use a dry spoon.",
  },
  {
    topic: "range",
    q: "What do you make, and in which pack sizes?",
    a: `More than ${products.length} products in three families: single-spice powders like haldi, jeera and dhaniya, regional masala blends, and hand-sorted whole spices. Packs run from 50 g up to 5 kg.`,
    link: { href: "/products", label: "Browse all products" },
  },
  {
    topic: "trade",
    q: "Can I stock Pramukh, or get spices packed under my own brand?",
    a: "Yes to both. We supply retailers and distributors with Pramukh-branded spices in bulk packs, and offer private labelling. Send a trade enquiry with the products, pack sizes and quantities you need; our team replies within one working day.",
    link: { href: "/contact", label: "Send a trade enquiry" },
  },
  {
    topic: "export",
    q: "Which countries do you export to?",
    a: `Pramukh spices currently reach ${markets}, with export documentation and container-load supply. Shipping somewhere else? Tell us the destination and our export team will check the import requirements.`,
    link: { href: "/contact", label: "Talk to our export team" },
  },
  {
    topic: "certs",
    q: "Which certificates and registrations do you hold?",
    a: `${company.certifications.map((c) => c.name).join(", ")}. Our facility is in Chhani, Vadodara, Gujarat.`,
    link: { href: "/about", label: "See the certificates" },
  },
];

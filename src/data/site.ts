/** Company details. Placeholder values until final details are confirmed. */
export const company = {
  brand: "Pramukh Spices",
  legalName: "Pramukh Food Exports Pvt. Ltd.",
  tagline: "Quality Means Everything",
  since: 2011,
  address: {
    lines: [
      "On No. 8, Brushellz Industrial Park, 2, National Highway",
      "Opp. GSFC, next to Toyota Showroom, Chhani",
      "Vadodara, Gujarat 391740, India",
    ],
    lat: 22.382607,
    lng: 73.153624,
  },
  phone: { display: "+91 72111 42007", href: "tel:+917211142007" },
  /** WhatsApp number in international format, digits only. Assumed same as the phone line; confirm. */
  whatsapp: "917211142007",
  email: "info@pramukhfood.com",
  hours: [
    { day: "Monday", time: "9 AM – 5 PM" },
    { day: "Tuesday", time: "9 AM – 5 PM" },
    { day: "Wednesday", time: "9 AM – 5 PM" },
    { day: "Thursday", time: "9 AM – 5 PM" },
    { day: "Friday", time: "9 AM – 5 PM" },
    { day: "Saturday", time: "9 AM – 5 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  /** Australia first: it is our main export market. Every list on the site follows this order. */
  exportMarkets: ["Australia", "Canada", "United Kingdom", "UAE"],
  certifications: [
    { name: "FSSAI", logo: "/certifications/fssai.webp", detail: "Food Safety and Standards Authority of India" },
    { name: "ISO 9001:2015", logo: "/certifications/iso-9001.webp", detail: "Quality management system" },
    { name: "US FDA", logo: "/certifications/us-fda.webp", detail: "Registered food facility" },
    { name: "Spices Board India", logo: "/certifications/spices-board.webp", detail: "Registered exporter" },
    { name: "APEDA", logo: "/certifications/apeda.webp", detail: "Agricultural export authority" },
    { name: "FIEO", logo: "/certifications/fieo.webp", detail: "Federation of Indian Export Organisations" },
    { name: "Tea Board India", logo: "/certifications/tea-board.webp", detail: "Registered member" },
  ],
};

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${company.address.lat},${company.address.lng}&z=15&output=embed`;
export const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${company.address.lat},${company.address.lng}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/resources", label: "Recipes & Blog" },
  { href: "/contact", label: "Contact" },
];

/** WhatsApp chat link with an optional pre-filled message. */
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

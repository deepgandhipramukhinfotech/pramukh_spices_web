/**
 * Flavour profile shown as bars on product pages, scored 1 to 5.
 * Only products listed here show the profile. Scores describe the spice
 * itself (general culinary character), so the team can adjust them freely.
 */
export type Flavour = { heat: number; colour: number; aroma: number; pungency: number };

export const FLAVOUR_LABELS: { key: keyof Flavour; label: string; low: string; high: string }[] = [
  { key: "heat", label: "Heat", low: "Mild", high: "Fiery" },
  { key: "colour", label: "Colour", low: "Light", high: "Deep" },
  { key: "aroma", label: "Aroma", low: "Gentle", high: "Intense" },
  { key: "pungency", label: "Pungency", low: "Soft", high: "Sharp" },
];

export const flavours: Record<string, Flavour> = {
  "kashmiri-chilli-powder": { heat: 2, colour: 5, aroma: 3, pungency: 2 },
  "premium-chilli-powder": { heat: 3, colour: 4, aroma: 3, pungency: 3 },
  "hot-chilli-powder": { heat: 5, colour: 3, aroma: 3, pungency: 5 },
  "guntur-chilli-powder": { heat: 4, colour: 3, aroma: 3, pungency: 4 },
  "hot-bird-eye-chilli-powder": { heat: 5, colour: 3, aroma: 3, pungency: 5 },
  "yellow-chilli-powder": { heat: 3, colour: 2, aroma: 3, pungency: 3 },
  "turmeric-powder": { heat: 1, colour: 5, aroma: 3, pungency: 2 },
  "coriander-powder": { heat: 1, colour: 2, aroma: 4, pungency: 1 },
  "cumin-powder": { heat: 1, colour: 2, aroma: 5, pungency: 3 },
  "black-pepper-powder": { heat: 4, colour: 1, aroma: 4, pungency: 5 },
  "rajwadi-garam-masala": { heat: 3, colour: 3, aroma: 5, pungency: 4 },
};

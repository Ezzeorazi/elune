import type { Product } from "./types";

// Seasonal collection: any published product tagged "Navidad" (case-insensitive).
// When the season ends, unpublishing or retagging those products hides the section.
export function isChristmas(p: Product): boolean {
  return p.tag?.trim().toLowerCase() === "navidad";
}

// Customizable soaps for gifts and events (souvenirs, corporate, weddings).
export const EVENT_PRODUCT_IDS = [
  "souvenirs-para-eventos",
  "detalles-personalizados",
  "jabones-artesanales",
  "boxes-de-regalo",
];

export function groupProducts(products: Product[]) {
  const christmas = products.filter(isChristmas);
  const events = EVENT_PRODUCT_IDS
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => !!p && !isChristmas(p));
  const used = new Set([...christmas, ...events].map((p) => p.id));
  const rest = products.filter((p) => !used.has(p.id));
  return { christmas, events, rest };
}

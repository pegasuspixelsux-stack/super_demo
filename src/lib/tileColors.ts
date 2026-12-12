import type { Category } from "@/data/products";

/** Un color sólido por categoría para las cajas del inicio; todos dan contraste AA con texto blanco. */
export const tileColor: Record<Category, string> = {
  "Frutas y Verduras": "#1d6b28",
  "Lácteos": "#1e5a9c",
  "Panadería": "#a8480a",
  "Bebidas": "#6d3fa0",
  "Carnicería": "#b3261e",
  "Almacén": "#0f766e",
};

/** PNG transparente por categoría (créditos en public/offer_images/creditos.txt). */
export const tileImage: Record<Category, string> = {
  "Frutas y Verduras": "/offer_images/frutas.webp",
  "Lácteos": "/offer_images/lacteos.webp",
  "Panadería": "/offer_images/panaderia.webp",
  "Bebidas": "/offer_images/bebidas.webp",
  "Carnicería": "/offer_images/carniceria.png",
  "Almacén": "/offer_images/almacen.png",
};

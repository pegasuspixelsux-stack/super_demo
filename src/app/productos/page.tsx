import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsFromUrl } from "@/components/ProductsPage";

export const metadata: Metadata = { title: "Productos | Supermercado Demo" };

export default function Productos() {
  // La categoría y la búsqueda se leen en el navegador: así la página se prerenderiza.
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ProductsFromUrl />
    </Suspense>
  );
}

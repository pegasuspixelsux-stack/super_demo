import type { Metadata } from "next";
import { categories } from "@/data/products";
import { ProductsPage } from "@/components/ProductsPage";

export const metadata: Metadata = { title: "Productos | Supermercado Demo" };

export default async function Productos({ searchParams }: { searchParams: Promise<{ categoria?: string; q?: string }> }) {
  const { categoria, q } = await searchParams;
  const category = categories.find((c) => c === categoria) ?? "Todos";
  // key: al llegar con otra categoría o búsqueda se reinicia el estado.
  return <ProductsPage key={`${category}|${q ?? ""}`} initialCategory={category} initialQuery={q ?? ""} />;
}

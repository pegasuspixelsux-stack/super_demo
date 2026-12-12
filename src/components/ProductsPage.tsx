"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/data/products";
import { Catalog } from "@/components/Catalog";
import { CategoryPills } from "@/components/CategoryPills";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import type { Filter } from "@/components/Storefront";

export function ProductsPage({ initialCategory, initialQuery }: { initialCategory: Filter; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Filter>(initialCategory);

  return (
    <>
      <main className="mx-auto min-h-[70vh] max-w-[1440px] px-4">
        <SearchBar variant="mobile" value={query} onChange={setQuery} />
        {/* Escritorio: categorías y buscador en una sola fila, fija bajo la barra al desplazarse. */}
        <div className="md:sticky md:top-16 md:z-20 md:mt-4 md:flex md:items-center md:gap-6 md:bg-white/90 md:py-1 md:backdrop-blur-md">
          <CategoryPills value={category} onChange={setCategory} />
          <SearchBar variant="desktop" value={query} onChange={setQuery} />
        </div>
        <Catalog
          query={query}
          category={category}
          onReset={() => {
            setQuery("");
            setCategory("Todos");
          }}
        />
      </main>
      <Footer />
    </>
  );
}

/** Lee ?categoria= y ?q= de la dirección; al cambiarlos se reinicia el estado. */
export function ProductsFromUrl() {
  const params = useSearchParams();
  const category = categories.find((c) => c === params.get("categoria")) ?? "Todos";
  const query = params.get("q") ?? "";
  return <ProductsPage key={`${category}|${query}`} initialCategory={category} initialQuery={query} />;
}

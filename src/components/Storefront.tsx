"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { faqs, policies } from "@/data/content";
import { store } from "@/data/store";
import type { Category } from "@/data/products";
import { About } from "@/components/About";
import { Accordion } from "@/components/Accordion";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { OfferGrid } from "@/components/OfferGrid";
import { PromoBanner } from "@/components/PromoBanner";
import { SearchBar } from "@/components/SearchBar";

export type Filter = Category | "Todos";

export function Storefront() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const showOffer = (offer: Category) => router.push(`/productos?categoria=${encodeURIComponent(offer)}`);
  const search = () => query.trim() && router.push(`/productos?q=${encodeURIComponent(query.trim())}`);

  return (
    <>
      <div aria-hidden className="home-tint" />
      <main className="mx-auto max-w-[1440px] px-4">
        <SearchBar variant="mobile" value={query} onChange={setQuery} onSubmit={search} />
        <PromoBanner onShop={showOffer} />
        <OfferGrid onShop={showOffer} />
        <div className="md:mt-8 md:flex">
          <SearchBar variant="desktop" value={query} onChange={setQuery} onSubmit={search} />
        </div>
        <About />
        <section id="preguntas" aria-labelledby="preguntas-titulo" className="mt-24 md:mt-32 md:mx-auto md:grid md:max-w-[1200px] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-start md:gap-12">
          <div className="mb-4 md:sticky md:top-36">
            <h2 id="preguntas-titulo" className="text-3xl">Preguntas frecuentes</h2>
            <p className="mt-3 text-muted">
              ¿No encontrás lo que buscabas? Escribinos a <a href={`mailto:${store.email}`} className="text-secondary underline underline-offset-4">{store.email}</a> o llamanos al <span className="whitespace-nowrap">{store.phone}</span>. Te respondemos de {store.hours[0].days.toLowerCase()}, {store.hours[0].time}.
            </p>
          </div>
          <Accordion entries={[...policies, ...faqs]} />
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

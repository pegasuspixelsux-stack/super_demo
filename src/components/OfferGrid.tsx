"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Player } from "@remotion/player";
import { CircleDollarSign, Utensils } from "lucide-react";
import { categories, type Category, type Product } from "@/data/products";
import { CategoryIcon } from "@/components/CategoryIcons";
import { useCatalog } from "@/context/CatalogContext";
import { tileColor, tileImage } from "@/lib/tileColors";
import { BANNER, CategoryFlyer, SQUARE } from "@/components/remotion/CategoryFlyer";
import { ProductCard } from "@/components/ProductCard";

/* Solo móvil: sliders de productos y categorías. */
export function OfferGrid({ onShop }: { onShop: (category: Category) => void }) {
  const { products } = useCatalog();
  const stocked = products.filter((p) => p.inStock);
  const featured = stocked.slice(0, 10);
  const more = stocked.slice(10, 20);
  return (
    <div className="md:hidden">
      <section aria-label="Más ofertas" className="mt-3 grid grid-cols-2 gap-3">
        <FlyerBox category="Lácteos" text="Leche, yogur y quesos con descuento" onShop={onShop} />
        <FlyerBox category="Panadería" text="Pan, medialunas y más con descuento" wide onShop={onShop} />
      </section>
      <FlyerBox category="Bebidas" text="Aguas, gaseosas y más con descuento" banner onShop={onShop} />
      <ProductSlider id="slider-ofertas" title="Ofertas" icon={<CircleDollarSign aria-hidden className="size-7 text-secondary" />} items={featured} offer />
      <FlyerBox category="Carnicería" text="Cortes, pollo y fiambres con descuento" banner wide onShop={onShop} />
      <hr className="mt-6 border-line" />
      <ProductSlider id="slider-nuevos" title="Para tu mesa" icon={<Utensils aria-hidden className="size-7 text-secondary" />} items={more} />
      <hr className="mt-6 border-line" />
      <section aria-labelledby="mas-categorias" className="mt-6">
        <h2 id="mas-categorias" className="text-2xl font-extrabold">Categorías</h2>
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {categories.map((c) => (
            <li key={c}>
              <button type="button" onClick={() => onShop(c)} className="press flex w-full flex-col items-center gap-1.5 text-center text-xs font-semibold leading-tight">
                <span className="box grid aspect-square w-full place-items-center rounded-2xl bg-surface text-secondary">
                  <CategoryIcon name={c} className="size-8" />
                </span>
                {c}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function ProductSlider({ id, title, icon, items, offer = false }: { id: string; title: string; icon: React.ReactNode; items: Product[]; offer?: boolean }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id={id} className="flex items-center gap-2 text-2xl font-extrabold">{icon}{title}</h2>
        <Link href="/productos" className="shrink-0 font-semibold text-secondary underline underline-offset-4">Ver todas</Link>
      </div>
      <ul className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-2 pb-6 [&>li]:w-[calc((100vw-2rem-1.5rem)/2.5)] [&>li]:shrink-0 [&>li]:snap-start">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} view="grid" offer={offer} />
        ))}
      </ul>
    </section>
  );
}

const subscribeNever = () => () => {};
const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeMotion(notify: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/** Caja animada con Remotion; el botón es real para teclado y lector de pantalla. */
function FlyerBox({ category, text, wide, banner, onShop }: { category: Category; text: string; wide?: boolean; banner?: boolean; onShop: (category: Category) => void }) {
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const still = useSyncExternalStore(subscribeMotion, () => window.matchMedia(REDUCED).matches, () => false);
  return (
    <section aria-label={category} className={`on-dark box relative isolate overflow-hidden rounded-3xl bg-ink text-white ${banner ? "mt-3 aspect-[2/1]" : "aspect-square"}`}>
      {mounted && (
        <Player
          component={CategoryFlyer}
          inputProps={{ image: tileImage[category], title: category, text, color: tileColor[category], wide, banner }}
          durationInFrames={(banner ? BANNER : SQUARE).frames}
          fps={(banner ? BANNER : SQUARE).fps}
          compositionWidth={(banner ? BANNER : SQUARE).width}
          compositionHeight={(banner ? BANNER : SQUARE).height}
          initialFrame={still ? 90 : 0}
          autoPlay={!still}
          initiallyMuted
            controls={false}
          clickToPlay={false}
          acknowledgeRemotionLicense
          style={{ width: "100%", height: "100%" }}
        />
      )}
      <button type="button" tabIndex={-1} aria-hidden onClick={() => onShop(category)} className="absolute inset-0 rounded-3xl" />
      <button type="button" onClick={() => onShop(category)} className="press absolute bottom-4 left-4 min-h-11 rounded-full bg-primary px-6 text-on-primary shadow-md transition-[transform,scale,box-shadow,background-color] duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-xl !text-base !font-normal">
        Ver ofertas
      </button>
    </section>
  );
}

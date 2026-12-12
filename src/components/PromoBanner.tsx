"use client";

import { useSyncExternalStore } from "react";
import { Player } from "@remotion/player";
import type { Category } from "@/data/products";
import { FLYER, FruitFlyer } from "@/components/remotion/FruitFlyer";

const CATEGORY: Category = "Frutas y Verduras";
const REDUCED = "(prefers-reduced-motion: reduce)";

const subscribeNever = () => () => {};

function subscribeMotion(notify: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function PromoBanner({ onShop }: { onShop: (category: Category) => void }) {
  // Con movimiento reducido el flyer queda quieto en un cuadro donde ya terminó de entrar.
  // El Player usa la hora actual: solo se monta en el navegador, no al prerenderizar.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const still = useSyncExternalStore(subscribeMotion, () => window.matchMedia(REDUCED).matches, () => false);

  return (
    <section id="ofertas" aria-labelledby="promo-titulo" className="on-dark box relative isolate mt-1 aspect-[2/1] overflow-hidden rounded-3xl bg-ink text-white">
      {mounted && (
      <Player
        component={FruitFlyer}
        inputProps={{ image: "/offer_images/frutas.webp" }}
        durationInFrames={FLYER.frames}
        fps={FLYER.fps}
        compositionWidth={FLYER.width}
        compositionHeight={FLYER.height}
        initialFrame={still ? 90 : 0}
        autoPlay={!still}
        initiallyMuted
        controls={false}
        clickToPlay={false}
        acknowledgeRemotionLicense
        style={{ width: "100%", height: "100%" }}
      />
      )}
      <h1 id="promo-titulo" className="sr-only">{CATEGORY}: ofertas de la semana</h1>
      {/* Toda la caja es tocable; el botón visible es el que usa el teclado y el lector de pantalla. */}
      <button type="button" tabIndex={-1} aria-hidden onClick={() => onShop(CATEGORY)} className="absolute inset-0 rounded-3xl" />
      <button
        type="button"
        onClick={() => onShop(CATEGORY)}
        className="press absolute top-[58.5%] left-[4.5%] min-h-11 rounded-full bg-primary px-6 text-on-primary shadow-md transition-[transform,scale,box-shadow,background-color] duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-xl !text-base !font-normal sm:min-h-12 sm:px-7"
      >
        Ver ofertas
      </button>
    </section>
  );
}

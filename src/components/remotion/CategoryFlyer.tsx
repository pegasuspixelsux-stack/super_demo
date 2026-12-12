import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** `cycle`: cuadros de una vuelta del fondo. `frames` es largo para que la entrada ocurra una sola vez. */
export const SQUARE = { width: 600, height: 600, fps: 30, cycle: 240, frames: 240 * 120 } as const;
export const BANNER = { width: 1200, height: 600, fps: 30, cycle: 240, frames: 240 * 120 } as const;

const TAU = Math.PI * 2;

/** Flyer cuadrado: degradado animado del color de la categoría, producto flotando y título que entra. */
export function CategoryFlyer({ image, title, text, color, wide = false, banner = false }: { image: string; title: string; text?: string; color: string; wide?: boolean; banner?: boolean }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / SQUARE.cycle) * TAU;
  const enter = (delay: number) => spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 90 } });
  const product = enter(6);
  const heading = enter(14);
  const body = enter(22);

  return (
    <AbsoluteFill
      style={{
        fontFamily: "var(--font-sans), system-ui, sans-serif",
        color: "white",
        backgroundImage: [
          `radial-gradient(circle at ${68 + 10 * Math.cos(t)}% ${42 + 12 * Math.sin(t)}%, color-mix(in srgb, ${color} 55%, white), transparent 58%)`,
          `radial-gradient(circle at ${15 + 8 * Math.sin(t + 1)}% 105%, rgba(255, 255, 255, 0.22), transparent 50%)`,
          `linear-gradient(${145 + 28 * Math.sin(t)}deg, color-mix(in srgb, ${color} 55%, black), ${color} 60%, color-mix(in srgb, ${color} 75%, white))`,
        ].join(", "),
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${48 + i * 18 + 3 * Math.sin(t + i)}%`,
            top: `${12 + i * 28 + 5 * Math.cos(t + i * 2)}%`,
            width: 90 + i * 30,
            height: 90 + i * 30,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.09)",
          }}
        />
      ))}
      <div>
        <Img
          src={image}
          style={{
            position: "absolute",
            ...(banner && wide ? { right: -30, bottom: 30, width: 640 } : banner ? { right: 110, top: 40, height: 520, width: "auto" } : wide ? { right: -50, bottom: 10, width: 540 } : { right: -10, top: 40, height: 560, width: "auto" }),
            objectFit: "contain",
            opacity: product,
            transform: `translate(${(1 - product) * 120}px, ${12 * Math.sin(t * 2)}px) rotate(${3 * Math.sin(t * 2 + 1)}deg) scale(${0.7 + 0.3 * product})`,
          }}
        />
        <div style={{ position: "absolute", left: banner ? 54 : 55, top: banner ? 54 : 55, fontSize: banner ? 80 : 64, fontWeight: 500, lineHeight: 1, textShadow: "0 2px 14px rgba(0,0,0,0.45)", opacity: heading, transform: `translateX(${(1 - heading) * -80}px)` }}>
          {title}
        </div>
        {text && (
          <div style={{ position: "absolute", left: banner ? 54 : 55, top: banner ? 150 : 130, width: banner ? 520 : 300, fontSize: banner ? 40 : 34, lineHeight: 1.25, fontWeight: 400, textShadow: "0 2px 12px rgba(0,0,0,0.5)", opacity: body, transform: `translateY(${(1 - body) * 24}px)` }}>
            {text}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
}

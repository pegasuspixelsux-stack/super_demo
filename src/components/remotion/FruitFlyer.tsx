import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FLYER = { width: 1200, height: 600, fps: 30, frames: 240 } as const;

const TAU = Math.PI * 2;

/** Flyer animado de Frutas y Verduras: fondo con degradado en movimiento, fruta flotando y texto que entra. */
export function FruitFlyer({ image }: { image: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / FLYER.frames) * TAU; // una vuelta completa por ciclo: el fondo empalma sin saltos.

  const angle = 150 + 28 * Math.sin(t);
  const glowX = 72 + 9 * Math.cos(t);
  const glowY = 48 + 12 * Math.sin(t);
  const glow2X = 18 + 8 * Math.sin(t + 1);

  const enter = (delay: number) => spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 90 } });
  const fruit = enter(6);
  const kicker = enter(10);
  const title = enter(16);
  // Fundido al final para que el reinicio del ciclo no corte de golpe.
  const fade = interpolate(frame, [FLYER.frames - 14, FLYER.frames - 1], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill
      style={{
        fontFamily: "var(--font-sans), system-ui, sans-serif",
        color: "white",
        backgroundImage: [
          `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(120, 200, 90, 0.75), transparent 52%)`,
          `radial-gradient(circle at ${glow2X}% 105%, rgba(255, 212, 59, 0.28), transparent 45%)`,
          `linear-gradient(${angle}deg, #0d4015, #1d6b28 55%, #2f8a34)`,
        ].join(", "),
      }}
    >
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${42 + i * 15 + 3 * Math.sin(t + i)}%`,
            top: `${20 + (i % 2) * 40 + 6 * Math.cos(t * 1 + i * 2)}%`,
            width: 70 + i * 26,
            height: 70 + i * 26,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
      ))}

      <div style={{ opacity: fade }}>
        <Img
          src={image}
          style={{
            position: "absolute",
            right: -10,
            top: 100,
            height: 400,
            width: "auto",
            objectFit: "contain",
            opacity: fruit,
            transform: `translate(${(1 - fruit) * 160}px, ${14 * Math.sin(t * 2)}px) rotate(${2.2 * Math.sin(t * 2 + 1)}deg) scale(${0.7 + 0.3 * fruit})`,
          }}
        />

        <div style={{ position: "absolute", left: 54, top: 44 }}>
          <div style={{ fontSize: 30, letterSpacing: 8, textTransform: "uppercase", fontWeight: 600, opacity: kicker, transform: `translateX(${(1 - kicker) * -60}px)` }}>
            Ofertas de la semana
          </div>
          <div style={{ marginTop: 14, fontSize: 100, lineHeight: 1, fontWeight: 700, opacity: title, transform: `translateX(${(1 - title) * -90}px)` }}>
            Frutas
            <br />y Verduras
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

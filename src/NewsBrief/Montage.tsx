import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../fonts";
import { COLORS, SAFE, VIDEO } from "../theme";
import { Media } from "./Media";
import { Montage } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** The first photo snaps in almost at once, then one every 11 frames: under three a second. */
const FIRST_SNAP = 2;
const SNAP_EVERY = 11;
const snapAt = (i: number) => FIRST_SNAP + i * SNAP_EVERY;

const CENTER = { x: VIDEO.width / 2, y: 960 };
const CARD = { width: 380, height: 270 };
/**
 * Where the photos land, in snapping order: clockwise around the headline, in a band above
 * it and a band below it, so they never cover the figure.
 */
const SLOTS = [
  { x: 290, y: 360, tilt: -8, labelTop: false },
  { x: 790, y: 330, tilt: 7, labelTop: false },
  { x: 790, y: 1320, tilt: 6, labelTop: true },
  { x: 290, y: 1340, tilt: -7, labelTop: true },
  { x: 560, y: 585, tilt: -3, labelTop: false },
  { x: 540, y: 1545, tilt: 4, labelTop: false },
];
/** How far the photos travel round the headline over the montage: right on top, left below. */
const DRIFT = 90;
/** Frames over which the photos fly out and the montage gives way to the news layout. */
const EXIT = 12;

export const montageFrames = (montage: Montage) => Math.round(montage.seconds * VIDEO.fps);

/** Repeatable pseudo-random number in [0, 1), so every render shakes and tilts the same way. */
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const Card: React.FC<{ photo: Montage["photos"][number]; index: number; exit: number; durationInFrames: number }> = ({
  photo,
  index,
  exit,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = snapAt(index);
  if (frame < start) return null;
  const pop = spring({ frame: frame - start, fps, config: { damping: 13, stiffness: 280, mass: 0.6 } });
  const scale = interpolate(pop, [0, 1], [1.7, 1]);
  const opacity = interpolate(frame - start, [0, 2], [0, 1], clamp) * (1 - exit);
  // The photos keep turning clockwise round the headline, then fly outwards on exit.
  const slot = SLOTS[index % SLOTS.length];
  const above = slot.y < CENTER.y;
  const turn = frame / durationInFrames;
  const spread = 1 + exit * 1.2;
  const x = CENTER.x + (slot.x - CENTER.x + (above ? DRIFT : -DRIFT) * turn) * spread;
  const y = CENTER.y + (slot.y - CENTER.y) * spread;
  const tilt = slot.tilt + (above ? 5 : -5) * turn;
  const flash = interpolate(frame - start, [0, 5], [0.85, 0], clamp);
  const drift = 1.06 + 0.08 * interpolate(frame, [start, start + 90], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x - CARD.width / 2,
        top: y - CARD.height / 2,
        width: CARD.width,
        height: CARD.height,
        padding: 8,
        background: COLORS.white,
        borderRadius: 8,
        boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
        transform: `rotate(${tilt}deg) scale(${scale})`,
        opacity,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 4 }}>
        <Media
          src={photo.src}
          start={start}
          clipFrom={photo.clipFrom}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: photo.focus ?? "50% 50%",
            transform: `scale(${drift})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 12,
            // Labels go where the next photo will not cover them.
            ...(slot.labelTop ? { top: 12 } : { bottom: 12 }),
            padding: "6px 14px",
            background: COLORS.gold,
            color: COLORS.navyDeep,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 26,
            letterSpacing: 1,
          }}
        >
          {photo.label}
        </div>
        <div style={{ position: "absolute", inset: 0, background: COLORS.white, opacity: flash }} />
      </div>
    </div>
  );
};

/**
 * The opening hook over the whole frame: the headline figure in the middle, photos snapping
 * in around it with a shutter sound, a light flash and a small camera shake, the ring slowly
 * turning; then the photos fly out and the montage fades into the news layout.
 */
export const HookMontage: React.FC<{ montage: Montage; channel: string; durationInFrames: number }> = ({
  montage,
  channel,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const snapped = montage.photos.filter((_, i) => frame >= snapAt(i)).length;
  const last = snapped - 1;
  const sinceSnap = last >= 0 ? frame - snapAt(last) : Infinity;
  const kick = Math.max(0, 1 - sinceSnap / 4);
  const shakeX = kick * (rand(last + 11) * 2 - 1) * 12;
  const shakeY = kick * (rand(last + 17) * 2 - 1) * 12;
  const flash = interpolate(sinceSnap, [0, 3], [0.2, 0], clamp);
  const exitStart = durationInFrames - EXIT;
  const exit = interpolate(frame, [exitStart, durationInFrames - 2], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [durationInFrames - 5, durationInFrames], [1, 0], clamp);
  const background = last >= 0 ? montage.photos[last].src : montage.background;
  const up = (montage.direction ?? "up") === "up";

  return (
    <AbsoluteFill style={{ opacity: fadeOut, background: COLORS.navyDeep, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${shakeX}px, ${shakeY}px)` }}>
        <Media
          key={background}
          src={background}
          start={last >= 0 ? snapAt(last) : 0}
          clipFrom={last >= 0 ? montage.photos[last].clipFrom : 0}
          style={{
            position: "absolute",
            inset: -80,
            width: "calc(100% + 160px)",
            height: "calc(100% + 160px)",
            objectFit: "cover",
            filter: `blur(22px) brightness(${last >= 0 ? 0.42 : 0.6}) saturate(1.2)`,
            transform: `scale(${1.05 + frame * 0.0012})`,
          }}
        />
        {/* Light rays turning slowly behind the figure. */}
        <div
          style={{
            position: "absolute",
            left: CENTER.x - 1100,
            top: CENTER.y - 1100,
            width: 2200,
            height: 2200,
            background: `repeating-conic-gradient(from ${frame * 0.8}deg, rgba(245,196,0,0.10) 0deg 7deg, transparent 7deg 22deg)`,
            maskImage: "radial-gradient(circle, black 0%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 60%)",
          }}
        />
        {montage.photos.map((photo, i) => (
          <Card key={i} photo={photo} index={i} exit={exit} durationInFrames={durationInFrames} />
        ))}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 560px 330px at 50% ${CENTER.y}px, rgba(8,22,39,0.88), rgba(8,22,39,0) 75%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            right: VIDEO.width - SAFE.right,
            top: CENTER.y - 220,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${(1 + kick * 0.05) * (1 - exit * 0.3)})`,
            opacity: 1 - exit,
          }}
        >
          <div
            style={{
              padding: "8px 24px",
              background: COLORS.red,
              color: COLORS.white,
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 40,
              letterSpacing: 3,
            }}
          >
            {montage.kicker}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 6 }}>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                // Longer headlines such as "1,8 TỶ" stay on one line.
                fontSize: montage.title.length > 8 ? Math.floor(1300 / montage.title.length) : montage.title.length > 5 ? 200 : 270,
                lineHeight: 1.05,
                whiteSpace: "nowrap",
                color: COLORS.gold,
                textShadow: "0 12px 44px rgba(0,0,0,0.75)",
              }}
            >
              {montage.title}
            </div>
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: "52px solid transparent",
                borderRight: "52px solid transparent",
                [up ? "borderBottom" : "borderTop"]: `90px solid ${up ? COLORS.up : COLORS.down}`,
                filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.6))",
              }}
            />
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 52,
              color: COLORS.white,
              textAlign: "center",
              textShadow: "0 6px 24px rgba(0,0,0,0.8)",
            }}
          >
            {montage.subtitle}
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, background: COLORS.white, opacity: flash }} />
      </div>
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 36,
          letterSpacing: 2,
          color: COLORS.white,
          textShadow: "0 4px 16px rgba(0,0,0,0.8)",
          opacity: 1 - exit,
        }}
      >
        <div style={{ width: 16, height: 16, borderRadius: 8, background: COLORS.red }} />
        {channel}
      </div>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: VIDEO.width - SAFE.right,
          bottom: VIDEO.height - SAFE.bottom,
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontSize: 18,
          lineHeight: 1.35,
          color: "rgba(255,255,255,0.8)",
          textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          opacity: 1 - exit,
        }}
      >
        {montage.credit}
      </div>
      {montage.photos.map((_, i) => (
        <Sequence key={i} from={snapAt(i)} durationInFrames={10}>
          <Audio src={staticFile("sfx/snap.wav")} volume={0.35} />
        </Sequence>
      ))}
      <Sequence from={exitStart - 4} durationInFrames={16}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.3} />
      </Sequence>
    </AbsoluteFill>
  );
};

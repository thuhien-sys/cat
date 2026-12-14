import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../fonts";
import { COLORS, LAYOUT, VIDEO } from "../theme";
import { fadeUp, progress } from "./anim";
import { Media } from "./Media";
import { GalleryItem, PhotoShot } from "./types";

const FADE = 10;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const toFrame = (seconds: number | undefined, fallback: number) =>
  seconds !== undefined ? Math.round(seconds * VIDEO.fps) : fallback;

/**
 * First and last frame of each shot. A shot without `at` follows the one before it (or the
 * scene's content); a shot without `until` runs until the next one starts, or the scene ends.
 */
const shotWindows = (shots: PhotoShot[], from: number, durationInFrames: number) => {
  const windows: { shot: PhotoShot; start: number; end: number }[] = [];
  shots.forEach((shot, i) => {
    const start = toFrame(shot.at, windows.length ? windows[windows.length - 1].end : from);
    const next = shots[i + 1];
    const end =
      shot.until !== undefined
        ? toFrame(shot.until, 0)
        : next?.at !== undefined
          ? toFrame(next.at, 0)
          : durationInFrames + FADE;
    windows.push({ shot, start, end });
  });
  return windows;
};

/** A slow push in (or out) across the shot, so stills feel like footage; clips play as they move. */
const KenBurns: React.FC<{ shot: PhotoShot; start: number; end: number }> = ({ shot, start, end }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, end], [0, 1], clamp);
  const [z0, z1] = shot.zoom === "out" ? [1.14, 1.02] : [1.02, 1.14];
  const pan = shot.pan ?? 0;
  if (shot.fit === "contain") {
    // Logos and odd shapes: the whole image, centred above the lower third, on a blurred copy of itself.
    const z = 1 + ((z1 - z0) / 2) * t;
    return (
      <>
        <Media
          src={shot.src}
          start={start}
          clipFrom={shot.clipFrom}
          rate={shot.rate}
          style={{
            position: "absolute",
            inset: -60,
            width: "calc(100% + 120px)",
            height: "calc(100% + 120px)",
            objectFit: "cover",
            filter: "blur(28px) brightness(0.45)",
          }}
        />
        <Media
          src={shot.src}
          start={start}
          clipFrom={shot.clipFrom}
          rate={shot.rate}
          style={{
            position: "absolute",
            top: 112,
            bottom: 196,
            left: 100,
            right: 100,
            width: "calc(100% - 200px)",
            height: 640 - 112 - 196,
            objectFit: "contain",
            objectPosition: shot.focus ?? "50% 50%",
            transform: `scale(${z})`,
            transformOrigin: shot.focus ?? "50% 50%",
          }}
        />
      </>
    );
  }
  return (
    <Media
      src={shot.src}
      start={start}
      clipFrom={shot.clipFrom}
      rate={shot.rate}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: shot.focus ?? "50% 50%",
        transform: `scale(${z0 + (z1 - z0) * t}) translateX(${(t - 0.5) * pan}px)`,
      }}
    />
  );
};

/** Gold-edged caption that slides in over a full-screen photo, like a news location tag. */
const Caption: React.FC<{ kicker?: string; text: string; start: number }> = ({ kicker, text, start }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start + 6, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        bottom: 214,
        maxWidth: 820,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        opacity: p,
        transform: `translateX(${(1 - p) * -50}px)`,
      }}
    >
      {kicker ? (
        <div
          style={{
            padding: "4px 14px",
            background: COLORS.gold,
            color: COLORS.navyDeep,
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: 3,
          }}
        >
          {kicker}
        </div>
      ) : null}
      <div
        style={{
          padding: "8px 18px",
          background: "rgba(8,22,39,0.86)",
          borderLeft: `6px solid ${COLORS.gold}`,
          color: COLORS.white,
          fontFamily: FONT_DISPLAY,
          fontWeight: 800,
          fontSize: 32,
          letterSpacing: 1,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/**
 * Real photos on the news screen, edge to edge. `cut` shots cover the graphic for a while
 * with a caption, like cutting to footage; `backdrop` shots sit dimmed behind the graphic.
 */
export const PhotoLayer: React.FC<{
  photos: PhotoShot[];
  mode: "cut" | "backdrop";
  from: number;
  durationInFrames: number;
}> = ({ photos, mode, from, durationInFrames }) => {
  const frame = useCurrentFrame();
  const windows = shotWindows(photos, from, durationInFrames).filter(({ shot }) => (shot.mode ?? "cut") === mode);

  return (
    <>
      {windows.map(({ shot, start, end }) => {
        if (frame < start - 1 || frame > end + FADE) return null;
        const opacity = Math.min(progress(frame, start, FADE), 1 - progress(frame, end, FADE));
        return (
          <div key={shot.src + start} style={{ position: "absolute", inset: 0, opacity, overflow: "hidden" }}>
            <KenBurns shot={shot} start={start} end={end + FADE} />
            {mode === "backdrop" ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(180deg, rgba(8,22,39,${shot.dim ?? 0.62}) 0%, rgba(8,22,39,${Math.min(
                    0.92,
                    (shot.dim ?? 0.62) + 0.18,
                  )}) 100%)`,
                }}
              />
            ) : (
              <>
                {/* Shade the top and bottom so the top bar and lower third stay readable. */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(8,22,39,0.55) 0%, rgba(8,22,39,0) 26%, rgba(8,22,39,0) 52%, rgba(8,22,39,0.7) 100%)",
                  }}
                />
                {shot.caption ? <Caption kicker={shot.kicker} text={shot.caption} start={start} /> : null}
              </>
            )}
          </div>
        );
      })}
    </>
  );
};

/** Height of the strip under the ticker, where nothing else is drawn. */
const STRIP = Math.round((LAYOUT.screenHeight * (1 - LAYOUT.screenContentScale)) / 2);

/** Photo credits in the free strip under the ticker: the scene's own line, or that of the photo on screen. */
export const PhotoCredit: React.FC<{
  photos?: PhotoShot[];
  credit?: string;
  from: number;
  durationInFrames: number;
}> = ({ photos, credit, from, durationInFrames }) => {
  const frame = useCurrentFrame();
  const current = shotWindows(photos ?? [], from, durationInFrames).find(
    ({ start, end }) => frame >= start && frame < end + FADE,
  );
  const text = current?.shot.credit ?? credit;
  if (!text) return null;
  const start = current ? current.start : from;
  return (
    <div
      key={text}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: STRIP,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        padding: "0 100px",
        fontFamily: FONT_BODY,
        fontSize: 17,
        color: "rgba(255,255,255,0.78)",
        whiteSpace: "nowrap",
        opacity: progress(frame, start, FADE),
      }}
    >
      {text}
    </div>
  );
};

/** Up to three photo cards side by side, each popping in when it is read out. */
export const GalleryVisual: React.FC<{
  kicker: string;
  title: string;
  items: GalleryItem[];
  from: number;
}> = ({ kicker, title, items, from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gap = 26;
  const width = (960 - gap * (items.length - 1)) / items.length;

  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 92 }}>
      <div style={{ ...fadeUp(frame, from, 14), display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            padding: "6px 16px",
            background: COLORS.gold,
            color: COLORS.navyDeep,
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 3,
          }}
        >
          {kicker}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 46, color: COLORS.white, letterSpacing: 1 }}>
          {title}
        </div>
      </div>
      <div style={{ marginTop: 22, display: "flex", gap }}>
        {items.map((item, i) => {
          const start = toFrame(item.at, from + 12 + i * 12);
          const pop = spring({ frame: frame - start, fps, config: { damping: 13, mass: 0.7 } });
          const zoom = interpolate(frame, [start, start + 8 * fps], [1.0, 1.1], clamp);
          return (
            <div
              key={item.label}
              style={{
                width,
                flexShrink: 0,
                opacity: Math.min(1, pop * 1.4),
                transform: `translateY(${(1 - pop) * 60}px) scale(${0.85 + 0.15 * pop})`,
                background: COLORS.navyDeep,
                border: `4px solid ${COLORS.gold}`,
                boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
              }}
            >
              <div style={{ position: "relative", height: 196, overflow: "hidden", background: COLORS.white }}>
                <Media
                  src={item.src}
                  start={start}
                  clipFrom={item.clipFrom}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: item.fit ?? "cover",
                    objectPosition: item.focus ?? "50% 50%",
                    transform: `scale(${zoom})`,
                  }}
                />
              </div>
              <div style={{ padding: "10px 14px 12px" }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 32, color: COLORS.gold }}>
                  {item.label}
                </div>
                {item.note ? (
                  <div
                    style={{
                      marginTop: 2,
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 20,
                      color: COLORS.white,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.note}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

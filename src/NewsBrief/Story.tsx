import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_DISPLAY, FONT_IPA } from "../fonts";
import { COLORS, LAYOUT, SAFE, VIDEO } from "../theme";
import { FlagDisc } from "./Flags";
import { ICONS, IconName } from "./Icons";
import { Media } from "./Media";
import { RichText } from "./RichText";
import { Vocab } from "./Panels";
import { StoryLine, StoryScene, StoryShot, StorySticker, VocabItem } from "./types";

/**
 * The "story" edit: every scene is a full-bleed photo with the narration as big captions,
 * a graphic in the middle and a tag for each new word. Nothing on screen slides about once it
 * is in place: captions and tags only fade in, and the top bar never moves.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const f = (seconds: number) => Math.round(seconds * VIDEO.fps);
const ease = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

const PANEL = "rgba(8,22,39,0.82)";
const LEFT = SAFE.left;
const WIDTH = SAFE.right - SAFE.left;

/** `**word**` → highlighted spans. */
const Marked: React.FC<{ text: string; mark: React.CSSProperties }> = ({ text, mark }) => (
  <>
    {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
      i % 2 ? (
        <span key={i} style={mark}>
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    )}
  </>
);

/** Start and end frame of each item: it lasts until the next one starts, or the scene ends. */
const windows = <T extends { at: number; until?: number }>(items: T[], total: number) =>
  items.map((item, i) => ({
    item,
    start: f(item.at),
    end: item.until !== undefined ? f(item.until) : i + 1 < items.length ? f(items[i + 1].at) : total,
  }));

// ---------------------------------------------------------------------------------------------
// Background

const Shot: React.FC<{ shot: StoryShot; start: number; end: number }> = ({ shot, start, end }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, end], [0, 1], clamp);
  const [z0, z1] = shot.zoom === "out" ? [1.16, 1.04] : [1.04, 1.16];
  // A short cross-fade instead of a flash, so the cut never blinks.
  const opacity = interpolate(frame, [start, start + 5], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity }}>
      <Media
        src={shot.src}
        start={start}
        clipFrom={shot.clipFrom}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: shot.focus ?? "50% 50%",
          transform: `scale(${z0 + (z1 - z0) * t}) translateX(${(t - 0.5) * (shot.pan ?? 0)}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

const Background: React.FC<{ shots: StoryShot[]; total: number; height?: number }> = ({ shots, total, height }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COLORS.navyDeep, ...(height ? { bottom: "auto", height, overflow: "hidden" } : {}) }}>
      {windows(shots, total + 1).map(({ item, start, end }, i) =>
        frame >= start && frame < end + 6 ? <Shot key={i} shot={item} start={start} end={end + 6} /> : null,
      )}
      {/* Darker at the top and bottom, where the text sits. */}
      <AbsoluteFill
        style={{
          background: height
            ? "linear-gradient(180deg, rgba(5,12,24,0.8) 0%, rgba(5,12,24,0.3) 30%, rgba(5,12,24,0.22) 70%, rgba(5,12,24,0.55) 100%)"
            : "linear-gradient(180deg, rgba(5,12,24,0.78) 0%, rgba(5,12,24,0.25) 22%, rgba(5,12,24,0.18) 45%, rgba(5,12,24,0.7) 62%, rgba(5,12,24,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// Top bar: channel, date, chapter progress and chapter name. It never moves.

const TopBar: React.FC<{
  channel: string;
  date: string;
  chapter: string;
  index: number;
  count: number;
  total: number;
}> = ({ channel, date, chapter, index, count, total }) => {
  const frame = useCurrentFrame();
  const gap = 10;
  const segment = (WIDTH - gap * (count - 1)) / count;
  const shadow = "0 2px 8px rgba(0,0,0,0.6)";
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: LEFT,
          width: WIDTH,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 22,
          letterSpacing: 1.6,
          color: COLORS.white,
          textShadow: shadow,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: COLORS.red }} />
          {channel.toUpperCase()}
        </div>
        <div style={{ opacity: 0.9 }}>{date}</div>
      </div>
      <div style={{ position: "absolute", top: SAFE.top + 42, left: LEFT, width: WIDTH, display: "flex", gap }}>
        {Array.from({ length: count }, (_, i) => {
          const fill = i < index ? 1 : i > index ? 0 : interpolate(frame, [0, total], [0, 1], clamp);
          return (
            <div
              key={i}
              style={{ width: segment, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.3)", overflow: "hidden" }}
            >
              <div style={{ width: `${fill * 100}%`, height: "100%", background: COLORS.white }} />
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 66,
          left: LEFT,
          display: "flex",
          alignItems: "stretch",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 24,
          letterSpacing: 1.5,
          boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ background: COLORS.gold, color: COLORS.navyDeep, padding: "8px 14px" }}>
          {String(index + 1).padStart(2, "0")}
        </div>
        <div style={{ background: PANEL, color: COLORS.white, padding: "8px 18px", whiteSpace: "nowrap" }}>{chapter}</div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------------------------
// Captions and word tags

const CAPTION_BOTTOM = 1490;

const Caption: React.FC<{ line: StoryLine; start: number }> = ({ line, start }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [start, start + 4], [0, 1], clamp);
  const long = line.en.replace(/\*\*/g, "").length > 70;
  return (
    <div
      style={{
        position: "absolute",
        left: LEFT - 24,
        width: WIDTH + 48,
        bottom: VIDEO.height - CAPTION_BOTTOM,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          fontFamily: FONT_BODY,
          fontWeight: 800,
          fontSize: long ? 46 : 52,
          lineHeight: 1.24,
          color: COLORS.white,
          textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.65)",
        }}
      >
        <Marked
          text={line.en}
          mark={{
            background: COLORS.gold,
            color: COLORS.navyDeep,
            textShadow: "none",
            padding: "0 10px",
            borderRadius: 8,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
          }}
        />
      </div>
      <div
        style={{
          fontFamily: FONT_BODY,
          fontWeight: 500,
          fontSize: 32,
          lineHeight: 1.35,
          color: "rgba(255,255,255,0.94)",
          background: "rgba(5,12,24,0.66)",
          padding: "8px 22px",
          borderRadius: 14,
        }}
      >
        <Marked text={line.vi} mark={{ fontWeight: 800, color: COLORS.vocab }} />
      </div>
    </div>
  );
};

const VocabTag: React.FC<{ item: VocabItem; start: number }> = ({ item, start }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, start, 8);
  return (
    <div
      style={{
        position: "absolute",
        left: LEFT,
        top: CAPTION_BOTTOM + 30,
        display: "flex",
        alignItems: "stretch",
        opacity: p,
        boxShadow: "0 8px 22px rgba(0,0,0,0.4)",
      }}
    >
      <div
        style={{
          background: COLORS.gold,
          color: COLORS.navyDeep,
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: 1,
          padding: "10px 18px",
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
        }}
      >
        {item.word.toUpperCase()}
      </div>
      <div
        style={{
          background: PANEL,
          color: COLORS.white,
          padding: "10px 20px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ fontFamily: FONT_IPA, fontSize: 26, color: "rgba(255,255,255,0.8)" }}>
          {item.pos ? `(${item.pos}) ` : ""}
          {item.ipa}
        </span>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: COLORS.vocab }}>{item.meaning}</span>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------
// Stickers: the graphic in the middle of the frame

const STICKER_TOP = 330;

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      background: PANEL,
      borderRadius: 32,
      padding: "34px 40px",
      boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
      border: "2px solid rgba(255,255,255,0.12)",
      ...style,
    }}
  >
    {children}
  </div>
);

const Kicker: React.FC<{ text: string; color?: string }> = ({ text, color = COLORS.red }) => (
  <div
    style={{
      alignSelf: "flex-start",
      background: color,
      color: COLORS.white,
      fontFamily: FONT_DISPLAY,
      fontWeight: 900,
      fontSize: 24,
      letterSpacing: 1.5,
      padding: "7px 16px",
      borderRadius: 6,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

const Icon: React.FC<{ name: IconName; size: number; color?: string; strokeWidth?: number }> = ({
  name,
  size,
  color = COLORS.white,
  strokeWidth = 2.2,
}) => {
  const C = ICONS[name];
  return <C size={size} color={color} strokeWidth={strokeWidth} />;
};

/** Vietnamese number style: 31,7 and 1.234. */
const vn = (value: number, decimals = 0) =>
  value
    .toFixed(decimals)
    .replace(".", "#")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    .replace("#", ",");

/** A stamp that drops onto the page: big and faint, then down to size. */
const stamp = (frame: number, start: number) => {
  const p = ease(frame, start, 7);
  return { opacity: p, transform: `scale(${1.7 - 0.7 * p})` };
};

const FigureSticker: React.FC<{ s: Extract<StorySticker, { type: "figure" }>; start: number }> = ({ s, start }) => {
  const frame = useCurrentFrame();
  const n = s.value * ease(frame, start + 4, 26);
  return (
    <Card style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Kicker text={s.kicker} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 6 }}>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 176,
            lineHeight: 1,
            color: COLORS.gold,
            letterSpacing: -4,
          }}
        >
          {s.prefix ?? ""}
          {vn(n, s.decimals)}
          {s.suffix ?? ""}
        </div>
        {s.unit ? (
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 54, color: COLORS.white }}>{s.unit}</div>
        ) : null}
      </div>
      {s.note ? (
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 32, color: "rgba(255,255,255,0.92)" }}>{s.note}</div>
      ) : null}
    </Card>
  );
};

const RouteSticker: React.FC<{ s: Extract<StorySticker, { type: "route" }>; start: number }> = ({ s, start }) => {
  const frame = useCurrentFrame();
  const draw = ease(frame, start + 4, 22);
  const w = WIDTH - 80;
  const disc = 150;
  // The route arcs from one disc to the other; a container travels along it, over and over.
  const x0 = disc / 2;
  const x1 = w - disc / 2;
  const y = 170;
  const path = `M ${x0} ${y} Q ${w / 2} ${y - 170} ${x1} ${y}`;
  const loop = ((frame - start) % 75) / 75;
  const t = Math.max(0, loop);
  const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (w / 2) + t * t * x1;
  const by = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y - 170) + t * t * y;
  return (
    <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: w, height: 350 }}>
        <svg width={w} height={300} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path
            d={path}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={6}
            strokeDasharray={`18 14`}
            strokeDashoffset={-frame * 1.5}
            style={{ clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)` }}
          />
        </svg>
        <div style={{ position: "absolute", left: 0, top: y - disc / 2 }}>
          <FlagDisc country="vn" size={disc} />
        </div>
        <div style={{ position: "absolute", right: 0, top: y - disc / 2 }}>
          <FlagDisc country="us" size={disc} />
        </div>
        {draw > 0.95 ? (
          <div
            style={{
              position: "absolute",
              left: bx - 30,
              top: by - 30,
              width: 60,
              height: 60,
              borderRadius: 14,
              background: COLORS.gold,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
            }}
          >
            <Icon name="container" size={38} color={COLORS.navyDeep} />
          </div>
        ) : null}
        {[
          { text: s.from, left: 0 },
          { text: s.to, left: w - disc },
        ].map(({ text, left }) => (
          <div
            key={text}
            style={{
              position: "absolute",
              left,
              top: y + disc / 2 + 12,
              width: disc,
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 26,
              letterSpacing: 1,
              color: COLORS.white,
              whiteSpace: "nowrap",
            }}
          >
            {text}
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            width: w,
            top: 128,
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 66,
            color: COLORS.gold,
            opacity: ease(frame, start + 10, 12),
          }}
        >
          {s.label}
        </div>
        {s.note ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              width: w,
              top: 306,
              textAlign: "center",
              fontFamily: FONT_BODY,
              fontWeight: 600,
              fontSize: 30,
              color: "rgba(255,255,255,0.9)",
              opacity: ease(frame, start + 14, 12),
            }}
          >
            {s.note}
          </div>
        ) : null}
      </div>
      {s.badge ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: COLORS.up,
            color: COLORS.white,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 34,
            letterSpacing: 1.5,
            padding: "12px 26px",
            borderRadius: 40,
            boxShadow: "0 8px 22px rgba(0,0,0,0.4)",
            ...stamp(frame, f(s.badge.at)),
          }}
        >
          <Icon name="handshake" size={40} />
          {s.badge.text}
        </div>
      ) : null}
    </Card>
  );
};

const Squiggle: React.FC<{ seed: number }> = ({ seed }) => (
  <svg width={190} height={60} viewBox="0 0 190 60">
    <path
      d={
        seed
          ? "M5 40 C 25 5, 35 55, 55 30 S 85 10, 95 38 S 130 50, 140 22 S 170 30, 185 18"
          : "M5 35 C 20 10, 40 50, 60 25 C 75 8, 85 45, 105 30 C 120 18, 140 48, 160 28 L 185 26"
      }
      fill="none"
      stroke="#1d3b8f"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </svg>
);

const DocumentSticker: React.FC<{ s: Extract<StorySticker, { type: "document" }>; start: number }> = ({ s, start }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div
        style={{
          position: "relative",
          width: 700,
          background: "#fbfaf6",
          borderRadius: 10,
          padding: "40px 48px 34px",
          transform: "rotate(-2deg)",
          boxShadow: "0 22px 60px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: "#6b7280" }}>
          {s.kicker}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 52, color: COLORS.navyDeep, marginTop: 6 }}>
          {s.title}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: "#4b5563", marginTop: 6 }}>{s.meta}</div>
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
          {[100, 92, 97, 70].map((w, i) => (
            <div key={i} style={{ height: 12, width: `${w}%`, borderRadius: 6, background: "#d9dde3" }} />
          ))}
        </div>
        <div style={{ marginTop: 26, display: "flex", justifyContent: "space-between" }}>
          {["Việt Nam", "Hoa Kỳ"].map((name, i) => (
            <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Squiggle seed={i} />
              <div style={{ width: 210, height: 2, background: "#9ca3af" }} />
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 22, color: "#4b5563", marginTop: 6 }}>{name}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 196,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              border: `7px solid ${COLORS.red}`,
              borderRadius: 14,
              color: COLORS.red,
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 44,
              letterSpacing: 2,
              padding: "10px 24px",
              background: "rgba(251,250,246,0.82)",
              whiteSpace: "nowrap",
              rotate: "-10deg",
              ...stamp(frame, f(s.stamp.at)),
            }}
          >
            {s.stamp.text}
          </div>
        </div>
      </div>
      {s.note ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "#f59e0b",
            color: COLORS.navyDeep,
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 34,
            padding: "12px 28px",
            borderRadius: 40,
            boxShadow: "0 8px 22px rgba(0,0,0,0.4)",
            opacity: ease(frame, f(s.note.at), 8),
          }}
        >
          <Icon name="alert" size={36} color={COLORS.navyDeep} />
          {s.note.text}
        </div>
      ) : null}
    </div>
  );
};

const ChecklistSticker: React.FC<{ s: Extract<StorySticker, { type: "checklist" }> }> = ({ s }) => {
  const frame = useCurrentFrame();
  return (
    <Card style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <Kicker text={s.kicker} />
      {s.items.map((item, i) => {
        const p = ease(frame, f(item.at), 10);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, opacity: p }}>
            <div
              style={{
                width: 76,
                height: 76,
                flex: "none",
                borderRadius: 38,
                background: COLORS.gold,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name={item.icon} size={42} color={COLORS.navyDeep} />
            </div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: COLORS.white }}>
              <Marked text={item.text} mark={{ color: COLORS.gold, fontWeight: 900 }} />
            </div>
          </div>
        );
      })}
    </Card>
  );
};

const UnknownSticker: React.FC<{ s: Extract<StorySticker, { type: "unknown" }>; start: number }> = ({ s, start }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(((frame - start) / VIDEO.fps) * Math.PI * 2);
  return (
    <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <Kicker text={s.kicker} />
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 240,
          lineHeight: 1.05,
          color: COLORS.white,
          transform: `scale(${pulse})`,
        }}
      >
        <span style={{ color: COLORS.gold }}>{s.value.slice(0, 1)}</span>
        {s.value.slice(1)}
      </div>
      <div
        style={{
          border: `6px solid ${COLORS.down}`,
          color: COLORS.down,
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 44,
          letterSpacing: 2,
          padding: "8px 26px",
          borderRadius: 12,
          rotate: "-4deg",
          ...stamp(frame, f(s.badge.at)),
        }}
      >
        {s.badge.text}
      </div>
    </Card>
  );
};

const GoalSticker: React.FC<{ s: Extract<StorySticker, { type: "goal" }>; start: number }> = ({ s, start }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, start + 6, 30);
  const share = s.current / s.goal;
  const barWidth = WIDTH - 80;
  return (
    <Card style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Kicker text={s.kicker} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 4 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 132, lineHeight: 1, color: COLORS.gold, letterSpacing: -3 }}>
          {vn(s.current * p, 1)}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 46, color: COLORS.white }}>{s.unit}</div>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,0.9)" }}>{s.currentLabel}</div>
      <div style={{ position: "relative", width: barWidth, height: 120, marginTop: 10 }}>
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 0,
            width: barWidth,
            height: 36,
            borderRadius: 18,
            background: "rgba(255,255,255,0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${share * p * 100}%`,
              height: "100%",
              borderRadius: 18,
              background: `linear-gradient(90deg, ${COLORS.gold}, #ffe27a)`,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            right: -6,
            top: 0,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 30,
            color: COLORS.white,
            whiteSpace: "nowrap",
          }}
        >
          <Icon name="flag" size={34} color={COLORS.gold} />
          {s.goalLabel}
        </div>
        <div style={{ position: "absolute", right: 0, top: 54, width: 6, height: 56, borderRadius: 3, background: COLORS.white }} />
      </div>
    </Card>
  );
};

const QuestionSticker: React.FC<{ s: Extract<StorySticker, { type: "question" }> }> = ({ s }) => (
  <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center", padding: "44px 44px" }}>
    <Kicker text={s.kicker} color={COLORS.red} />
    <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 58, lineHeight: 1.22, color: COLORS.white }}>
      <Marked text={s.english} mark={{ color: COLORS.gold }} />
    </div>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 36, lineHeight: 1.35, color: "rgba(255,255,255,0.9)" }}>
      <Marked text={s.text} mark={{ color: COLORS.vocab, fontWeight: 800 }} />
    </div>
    <div style={{ display: "flex", gap: 22, marginTop: 6 }}>
      {(["cpu", "factory", "wheat", "ship", "plane"] as IconName[]).map((name) => (
        <div
          key={name}
          style={{
            width: 84,
            height: 84,
            borderRadius: 42,
            background: "rgba(255,255,255,0.12)",
            border: "2px solid rgba(255,255,255,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name={name} size={44} color={COLORS.gold} />
        </div>
      ))}
    </div>
  </Card>
);

const Sticker: React.FC<{ s: StorySticker; start: number; end: number; top?: number }> = ({ s, start, end, top = STICKER_TOP }) => {
  const frame = useCurrentFrame();
  const enter = ease(frame, start, 10);
  const leave = interpolate(frame, [end - 6, end], [1, 0], clamp);
  const body = (() => {
    switch (s.type) {
      case "figure":
        return <FigureSticker s={s} start={start} />;
      case "route":
        return <RouteSticker s={s} start={start} />;
      case "document":
        return <DocumentSticker s={s} start={start} />;
      case "checklist":
        return <ChecklistSticker s={s} />;
      case "unknown":
        return <UnknownSticker s={s} start={start} />;
      case "goal":
        return <GoalSticker s={s} start={start} />;
      case "question":
        return <QuestionSticker s={s} />;
    }
  })();
  return (
    <div
      style={{
        position: "absolute",
        left: LEFT,
        width: WIDTH,
        top,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(enter, leave),
        transform: `scale(${0.94 + 0.06 * enter})`,
        transformOrigin: "50% 0%",
      }}
    >
      <div style={{ width: s.type === "document" ? undefined : WIDTH }}>{body}</div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------

// ---------------------------------------------------------------------------------------------
// The classic text panel: English and Vietnamese on the left, the vocabulary on the right

const PANEL_TOP = LAYOUT.panelTop;
const DIVIDER_X = 730;
/** English size for a page: long sentences step down so a page never takes more than three lines. */
const pageSize = (en: string) => {
  const n = en.replace(/\*\*/g, "").length;
  return n <= 70 ? 44 : n <= 80 ? 41 : 39;
};
/** In the panel layout the stickers sit higher, so they end above the panel. */
const PANEL_STICKER_TOP = 262;

/** One page of text: it fades in, holds still, and fades out just before the next page. */
const Page: React.FC<{ line: StoryLine; start: number; end: number; last: boolean }> = ({ line, start, end, last }) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    interpolate(frame, [start, start + 6], [0, 1], clamp),
    last ? 1 : interpolate(frame, [end - 4, end], [1, 0], clamp),
  );
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, opacity }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: pageSize(line.en), lineHeight: 1.32, color: COLORS.white }}>
        <RichText text={line.en} />
      </div>
      <div style={{ marginTop: 36, fontFamily: FONT_BODY, fontWeight: 400, fontSize: 35, lineHeight: 1.4, color: COLORS.textSoft }}>
        <RichText text={line.vi} variant="bold" />
      </div>
    </div>
  );
};

const TextPanel: React.FC<{ scene: StoryScene; total: number }> = ({ scene, total }) => {
  const frame = useCurrentFrame();
  const pages = windows(scene.lines, total);
  const vocab = scene.vocab ?? [];
  return (
    <div style={{ position: "absolute", top: PANEL_TOP, left: 0, right: 0, bottom: 0, background: COLORS.navy }}>
      <div style={{ position: "absolute", top: 48, left: SAFE.left, width: (vocab.length ? DIVIDER_X - 24 : SAFE.right) - SAFE.left }}>
        {pages.map((w, i) =>
          frame >= w.start && frame < w.end ? <Page key={i} line={w.item} start={w.start} end={w.end} last={i === pages.length - 1} /> : null,
        )}
      </div>
      {vocab.length ? (
        <>
          <div style={{ position: "absolute", left: DIVIDER_X, top: 48, width: 3, height: 560, background: COLORS.divider }} />
          <div style={{ position: "absolute", top: 52, left: DIVIDER_X + 24, width: SAFE.right - DIVIDER_X - 24, display: "flex", flexDirection: "column", gap: 28 }}>
            {vocab.map((item, i) => (
              <Vocab key={item.word} item={item} delay={6 + i * 8} density={0} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
};

export const StoryView: React.FC<{
  scene: StoryScene;
  channel: string;
  date: string;
  index: number;
  count: number;
  durationInFrames: number;
}> = ({ scene, channel, date, index, count, durationInFrames }) => {
  const frame = useCurrentFrame();
  const total = durationInFrames;
  const lines = windows(scene.lines, total);
  const vocab = windows(scene.vocab ?? [], total);
  const stickers = windows(scene.stickers ?? [], total);
  const live = <T,>(w: { start: number; end: number; item: T }) => frame >= w.start && frame < w.end;
  const panel = scene.layout === "panel";
  return (
    <AbsoluteFill>
      <Background shots={scene.shots} total={total} height={panel ? PANEL_TOP : undefined} />
      {stickers.map((w, i) =>
        live(w) ? <Sticker key={i} s={w.item} start={w.start} end={w.end} top={panel ? PANEL_STICKER_TOP : undefined} /> : null,
      )}
      {panel ? (
        <TextPanel scene={scene} total={total} />
      ) : (
        <>
          {lines.map((w, i) => (live(w) ? <Caption key={i} line={w.item} start={w.start} /> : null))}
          {vocab.map((w, i) => (live(w) ? <VocabTag key={i} item={w.item} start={w.start} /> : null))}
        </>
      )}
      <TopBar channel={channel} date={date} chapter={scene.chapter} index={index} count={count} total={total} />
    </AbsoluteFill>
  );
};

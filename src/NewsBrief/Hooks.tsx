import { ArrowDown, ArrowLeftRight, Bot, ChevronLeft, Landmark, Phone, PhoneOff, Plane, QrCode, SendHorizontal, UserRound } from "lucide-react";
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
import { FONT_BODY, FONT_DISPLAY, FONT_FORM, FONT_HAND, FONT_SERIF, FONT_TODAY } from "../fonts";
import { COLORS, SAFE, VIDEO } from "../theme";
import { FlagDisc } from "./Flags";
import { Media } from "./Media";
import { HookMontage, montageFrames } from "./Montage";
import { ICONS } from "./Icons";
import { LAND_DOTS, VIETNAM_DOTS, VIETNAM_ISLANDS } from "./worldDots";
import { CalendarTicket, FinePrintPoster, Hook, HookFigure, HookShot, NotificationPhone, ReceiptSpec, ScalePan, SplitHalf, TodayChat, TodayDoc, TodayPhone, TodayScan } from "./types";

/**
 * The opening hooks. Every style opens on a full frame from the very first frame (no fade from
 * black), layers a visual interrupt (hard cuts, a shake, a flash) with a line of text, and plays
 * a sound on each beat; the last frames zoom into the news layout with a whoosh.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fps = VIDEO.fps;
const sec = (s: number) => Math.round(s * fps);
/** Frames over which the hook zooms out of the way at its end. */
const EXIT = 9;

export const hookFrames = (hook: Hook) =>
  hook.style === "collage" ? montageFrames(hook) : sec(hook.seconds);

/** Repeatable pseudo-random number in [0, 1), so every render shakes the same way. */
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** A thick black outline round white caption text, drawn with shadows so it works everywhere. */
const outline = (width: number, blur = 0.5) => {
  const shadows: string[] = [];
  for (let a = 0; a < 360; a += 30) {
    const r = (a * Math.PI) / 180;
    shadows.push(
      `${(Math.cos(r) * width).toFixed(1)}px ${(Math.sin(r) * width).toFixed(1)}px ${blur}px #000`,
    );
  }
  shadows.push(`0 ${width * 1.6}px ${width * 4}px rgba(0,0,0,0.65)`);
  return shadows.join(", ");
};

const Sfx: React.FC<{
  at: number;
  name: string;
  volume?: number;
  seconds?: number;
}> = ({ at, name, volume = 0.4, seconds = 1.6 }) => (
  <Sequence from={at} durationInFrames={sec(seconds)}>
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);

/** How hard the frame is still shaking `since` frames after a hit. */
const kickAfter = (since: number, frames = 6) =>
  since >= 0 ? Math.max(0, 1 - since / frames) : 0;

/**
 * Full-screen shots with hard cuts: shot k % shots.length appears at cuts[k]. Each cut punches
 * in, tilts a little, flashes white and shakes; between cuts the shot creeps closer.
 */
const ShotReel: React.FC<{
  shots: HookShot[];
  cuts: number[];
  dim?: number;
  blur?: number;
  /** Turn the cut effects down, e.g. for the slower question hook. */
  soft?: boolean;
  style?: React.CSSProperties;
}> = ({ shots, cuts, dim = 0.35, blur = 0, soft, style }) => {
  const frame = useCurrentFrame();
  let k = 0;
  while (k + 1 < cuts.length && frame >= cuts[k + 1]) k++;
  const shot = shots[k % shots.length];
  const since = frame - cuts[k];
  const punch = spring({
    frame: since,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.5 },
  });
  const scale =
    interpolate(punch, [0, 1], [soft ? 1.12 : 1.3, 1.04]) + since * 0.0025;
  const kick = kickAfter(since, 5) * (soft ? 0.4 : 1);
  const tilt = (k % 2 ? 1 : -1) * (soft ? 0.4 : 1.6) * kickAfter(since, 8);
  const flash = interpolate(since, [0, 3], [soft ? 0.25 : 0.6, 0], clamp);
  return (
    <AbsoluteFill
      style={{ overflow: "hidden", background: COLORS.navyDeep, ...style }}
    >
      <div
        key={k}
        style={{
          position: "absolute",
          inset: -40,
          transform: `translate(${(rand(k) * 2 - 1) * 22 * kick}px, ${(rand(k + 5) * 2 - 1) * 22 * kick}px) scale(${scale}) rotate(${tilt}deg)`,
        }}
      >
        <Media
          src={shot.src}
          start={cuts[k]}
          clipFrom={shot.clipFrom}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: shot.focus ?? "50% 50%",
            filter: blur ? `blur(${blur}px)` : undefined,
          }}
        />
      </div>
      <AbsoluteFill style={{ background: `rgba(8,22,39,${dim})` }} />
      <AbsoluteFill style={{ background: COLORS.white, opacity: flash }} />
    </AbsoluteFill>
  );
};

type Token = { word: string; hl: boolean; hidden: boolean };

/** Words of a caption; `**x**` marks highlighted words and `[[x]]` hidden ones. */
const tokens = (text: string): Token[] =>
  text
    .split(/(\*\*.+?\*\*|\[\[.+?\]\])/g)
    .filter(Boolean)
    .flatMap((part): Token[] => {
      const hl = part.startsWith("**");
      const hidden = part.startsWith("[[");
      const inner = hl || hidden ? part.slice(2, -2) : part;
      if (hidden) return [{ word: inner, hl: false, hidden: true }];
      return inner
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, hl, hidden: false }));
    });

/**
 * A TikTok-style caption: heavy white words with a black outline, highlighted words on a tilted
 * yellow box. Words pop in `perWord` frames apart from `start` (all at once when 0); a hidden
 * part shows as a shimmering ??? box until `revealAt`.
 */
const Caption: React.FC<{
  text: string;
  size: number;
  start?: number;
  perWord?: number;
  revealAt?: number;
  style?: React.CSSProperties;
}> = ({ text, size, start = 0, perWord = 0, revealAt, style }) => {
  const frame = useCurrentFrame();
  const words = tokens(text);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        columnGap: size * 0.26,
        rowGap: size * 0.12,
        fontFamily: FONT_BODY,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.12,
        textTransform: "uppercase",
        textAlign: "center",
        color: COLORS.white,
        ...style,
      }}
    >
      {words.map((t, i) => {
        const at = start + i * perWord;
        if (frame < at)
          return (
            <span key={i} style={{ visibility: "hidden" }}>
              {t.word}
            </span>
          );
        const pop = spring({
          frame: frame - at,
          fps,
          config: { damping: 11, stiffness: 320, mass: 0.5 },
        });
        const scale = perWord || start ? interpolate(pop, [0, 1], [1.6, 1]) : 1;
        if (t.hidden) {
          const shown = revealAt !== undefined && frame >= revealAt;
          const flip = shown
            ? spring({ frame: frame - revealAt, fps, config: { damping: 12 } })
            : 0;
          const shimmer = 0.75 + 0.25 * Math.sin(frame / 2.2);
          return (
            <span
              key={i}
              style={{
                position: "relative",
                display: "inline-block",
                padding: `0 ${size * 0.18}px`,
                borderRadius: size * 0.12,
                background: shown ? COLORS.gold : COLORS.red,
                color: shown ? COLORS.navyDeep : COLORS.white,
                textShadow: "none",
                transform: `scale(${scale * (shown ? interpolate(flip, [0, 1], [1.4, 1]) : 1)}) rotate(-2deg)`,
                boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
                opacity: shown ? 1 : shimmer,
              }}
            >
              {/* The box keeps the answer's width, so nothing moves when it is revealed. */}
              <span style={{ visibility: shown ? "visible" : "hidden" }}>
                {t.word}
              </span>
              {shown ? null : (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  ???
                </span>
              )}
            </span>
          );
        }
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              transform: `scale(${scale})${t.hl ? " rotate(-2deg)" : ""}`,
              ...(t.hl
                ? {
                    padding: `0 ${size * 0.14}px`,
                    borderRadius: size * 0.1,
                    background: COLORS.gold,
                    color: COLORS.navyDeep,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                  }
                : { textShadow: outline(size * 0.07) }),
            }}
          >
            {t.word}
          </span>
        );
      })}
    </div>
  );
};

/** The small English line under a Vietnamese caption. */
const English: React.FC<{ text?: string; at?: number }> = ({
  text,
  at = 0,
}) => {
  const frame = useCurrentFrame();
  if (!text) return null;
  const p = interpolate(frame, [at, at + 8], [0, 1], clamp);
  return (
    <div
      style={{
        marginTop: 26,
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        fontSize: 42,
        fontStyle: "italic",
        color: COLORS.gold,
        textAlign: "center",
        textShadow: outline(3),
        opacity: p,
      }}
    >
      {text}
    </div>
  );
};

/** Channel name at the top and the photo credit at the bottom, both small. */
const Frame: React.FC<{ channel: string; credit?: string }> = ({
  channel,
  credit,
}) => (
  <>
    {channel ? (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 14,
        fontFamily: FONT_DISPLAY,
        fontWeight: 900,
        fontSize: 30,
        letterSpacing: 2,
        color: COLORS.white,
        textShadow: outline(2.5),
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 7,
          background: COLORS.red,
        }}
      />
      {channel}
    </div>
    ) : null}
    {credit ? (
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
          textShadow: "0 2px 6px rgba(0,0,0,0.95)",
        }}
      >
        {credit}
      </div>
    ) : null}
  </>
);

/** A red label box, e.g. above a figure. */
const Kicker: React.FC<{ text: string; style?: React.CSSProperties }> = ({
  text,
  style,
}) => (
  <div
    style={{
      padding: "8px 26px",
      background: COLORS.red,
      color: COLORS.white,
      fontFamily: FONT_BODY,
      fontWeight: 900,
      fontSize: 44,
      letterSpacing: 2,
      textTransform: "uppercase",
      boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
      ...style,
    }}
  >
    {text}
  </div>
);

/** Cut times every `every` frames from 0 until `until`. */
const evenCuts = (every: number, until: number) => {
  const cuts: number[] = [];
  for (let f = 0; f < until; f += every) cuts.push(f);
  return cuts;
};

const BigFigure: React.FC<{
  text: string;
  size: number;
  direction?: "up" | "down";
  style?: React.CSSProperties;
}> = ({ text, size, direction, style }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: size * 0.1,
      ...style,
    }}
  >
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1,
        color: COLORS.gold,
        whiteSpace: "nowrap",
        textShadow: outline(size * 0.035, 1),
      }}
    >
      {text}
    </div>
    {direction ? (
      <div
        style={{
          width: 0,
          height: 0,
          borderLeft: `${size * 0.19}px solid transparent`,
          borderRight: `${size * 0.19}px solid transparent`,
          [direction === "up" ? "borderBottom" : "borderTop"]:
            `${size * 0.33}px solid ${
              direction === "up" ? COLORS.up : COLORS.down
            }`,
          filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.7))",
        }}
      />
    ) : null}
  </div>
);

const formatFigure = (f: HookFigure, value: number) => {
  const digits = value.toFixed(f.decimals ?? 0);
  const [whole, frac] = digits.split(".");
  // Thousands grouped with the opposite mark: 1,843 or 1.843.
  const group = (f.decimalMark ?? ".") === "," ? "." : ",";
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, group);
  return `${f.prefix ?? ""}${frac ? `${grouped}${f.decimalMark ?? "."}${frac}` : grouped}${f.suffix ?? ""}`;
};

const FlashCuts: React.FC<{
  hook: Extract<Hook, { style: "flashcuts" }>;
  total: number;
}> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const revealAt = sec(hook.reveal.at);
  const cuts = [...evenCuts(hook.cutEvery ?? 9, revealAt), revealAt];
  const after = frame >= revealAt;
  const slam = spring({
    frame: frame - revealAt,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.7 },
  });
  const kick = kickAfter(frame - revealAt, 8);
  const lift = interpolate(frame, [revealAt, revealAt + 8], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <>
      <ShotReel shots={hook.shots} cuts={cuts} dim={after ? 0.55 : 0.3} />
      <AbsoluteFill
        style={{
          transform: `translate(${(rand(3) * 2 - 1) * 26 * kick}px, ${(rand(4) * 2 - 1) * 26 * kick}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            right: VIDEO.width - SAFE.right,
            top: interpolate(lift, [0, 1], [760, 400]),
            transform: `scale(${interpolate(lift, [0, 1], [1, 0.78])})`,
          }}
        >
          <Caption text={hook.text} size={108} />
          <English text={hook.english} at={4} />
        </div>
        {after ? (
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              top: 880,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `scale(${interpolate(slam, [0, 1], [2.4, 1])})`,
              opacity: Math.min(1, slam * 3),
            }}
          >
            <BigFigure
              text={hook.reveal.title}
              size={hook.reveal.title.length > 7 ? 170 : 230}
              direction={hook.reveal.direction}
            />
            {hook.reveal.subtitle ? (
              <div
                style={{
                  marginTop: 18,
                  fontFamily: FONT_BODY,
                  fontWeight: 800,
                  fontSize: 56,
                  color: COLORS.white,
                  textAlign: "center",
                  textShadow: outline(4),
                }}
              >
                {hook.reveal.subtitle}
              </div>
            ) : null}
          </div>
        ) : null}
      </AbsoluteFill>
      {cuts.slice(0, -1).map((c, i) => (
        <Sfx key={i} at={c} name="snap" volume={0.3} />
      ))}
      <Sfx at={revealAt} name="boom" volume={0.55} />
    </>
  );
};

const Question: React.FC<{
  hook: Extract<Hook, { style: "question" }>;
  total: number;
}> = ({ hook, total }) => {
  const perWord = 3;
  const words = tokens(hook.question).length;
  const revealAt = hook.revealAt !== undefined ? sec(hook.revealAt) : undefined;
  const cuts = evenCuts(18, total);
  return (
    <>
      <ShotReel shots={hook.shots} cuts={cuts} dim={0.55} blur={3} soft />
      <div
        style={{
          position: "absolute",
          left: SAFE.left - 20,
          right: VIDEO.width - SAFE.right - 20,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Caption
          text={hook.question}
          size={100}
          perWord={perWord}
          revealAt={revealAt}
        />
        <English text={hook.english} at={words * perWord + 4} />
      </div>
      {Array.from({ length: words }).map((_, i) => (
        <Sfx key={i} at={i * perWord} name="pop" volume={0.22} />
      ))}
      {cuts.slice(1).map((c, i) => (
        <Sfx key={`c${i}`} at={c} name="snap" volume={0.18} />
      ))}
      {revealAt !== undefined ? (
        <Sfx at={revealAt} name="chime" volume={0.4} />
      ) : null}
    </>
  );
};

const Counter: React.FC<{
  hook: Extract<Hook, { style: "counter" }>;
  total: number;
}> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const landAt = sec(hook.landAt);
  const cuts = [...evenCuts(5, landAt), landAt];
  const t = interpolate(frame, [0, landAt], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.exp),
  });
  // Before it lands the last digits flicker like a slot machine.
  const from = hook.from ?? 0;
  const span = Math.abs(hook.figure.value - from);
  const jitter =
    frame < landAt ? (rand(frame) - 0.5) * span * 0.04 * (1 - t) : 0;
  const value =
    frame >= landAt
      ? hook.figure.value
      : Math.max(0, from + (hook.figure.value - from) * t + jitter);
  const landed = frame >= landAt;
  const slam = spring({
    frame: frame - landAt,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.6 },
  });
  const kick = kickAfter(frame - landAt, 9);
  const text = formatFigure(hook.figure, value);
  const sub = interpolate(frame, [landAt + 2, landAt + 10], [0, 1], clamp);
  return (
    <>
      <ShotReel shots={hook.shots} cuts={cuts} dim={landed ? 0.58 : 0.48} />
      <AbsoluteFill
        style={{
          transform: `translate(${(rand(7) * 2 - 1) * 30 * kick}px, ${(rand(8) * 2 - 1) * 30 * kick}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: `0 ${SAFE.left - 40}px`,
        }}
      >
        <Kicker text={hook.kicker} />
        <BigFigure
          text={text}
          size={text.length > 8 ? 168 : 220}
          style={{
            marginTop: 26,
            transform: `scale(${landed ? interpolate(slam, [0, 1], [1.35, 1]) : 1})`,
          }}
        />
        <div
          style={{ opacity: sub, transform: `translateY(${(1 - sub) * 30}px)` }}
        >
          <Caption text={hook.subtitle} size={66} style={{ marginTop: 26 }} />
          <English text={hook.english} at={landAt + 6} />
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="riser" volume={0.35} />
      {cuts
        .slice(0, -1)
        .filter((_, i) => i % 2 === 0)
        .map((c, i) => (
          <Sfx key={i} at={c} name="tick" volume={0.18} />
        ))}
      <Sfx at={landAt} name="boom" volume={0.6} />
    </>
  );
};

const Half: React.FC<{
  shot: HookShot;
  top: boolean;
  label: string;
  value: string;
  at: number;
  start: number;
}> = ({ shot, top, label, value, at, start }) => {
  const frame = useCurrentFrame();
  const slide = spring({
    frame: frame - start,
    fps,
    config: { damping: 15, stiffness: 220 },
  });
  const pop = spring({
    frame: frame - at,
    fps,
    config: { damping: 11, stiffness: 300, mass: 0.5 },
  });
  const shown = frame >= at;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: top ? 0 : VIDEO.height / 2,
        height: VIDEO.height / 2,
        overflow: "hidden",
        transform: `translateX(${(1 - slide) * (top ? -VIDEO.width : VIDEO.width) * 0.6}px)`,
      }}
    >
      <ShotReel shots={[shot]} cuts={[start]} dim={0.5} soft />
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: VIDEO.width - SAFE.right,
          // Keep clear of the channel name and kicker above and the TikTok caption below.
          top: top ? 330 : 130,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: shown ? 1 : 0,
          transform: `scale(${interpolate(pop, [0, 1], [1.5, 1])})`,
        }}
      >
        <Kicker
          text={label}
          style={{
            background: top ? "rgba(8,22,39,0.85)" : COLORS.red,
            fontSize: 40,
          }}
        />
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_BODY,
            fontWeight: 900,
            fontSize: value.length > 10 ? 116 : 150,
            lineHeight: 1,
            color: top ? COLORS.white : COLORS.gold,
            whiteSpace: "nowrap",
            textShadow: outline(5, 1),
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
};

const Versus: React.FC<{
  hook: Extract<Hook, { style: "versus" }>;
  total: number;
}> = ({ hook }) => {
  const frame = useCurrentFrame();
  const afterAt = sec(hook.after.at ?? 0.9);
  const changeAt = sec(hook.change.at ?? 1.8);
  const slam = spring({
    frame: frame - changeAt,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.6 },
  });
  const kick = kickAfter(frame - changeAt, 9);
  const up = (hook.change.direction ?? "up") === "up";
  return (
    <>
      <AbsoluteFill
        style={{
          transform: `translate(${(rand(9) * 2 - 1) * 26 * kick}px, ${(rand(10) * 2 - 1) * 26 * kick}px)`,
        }}
      >
        <Half
          shot={hook.shots[0]}
          top
          label={hook.before.label}
          value={hook.before.value}
          at={0}
          start={-4}
        />
        <Half
          shot={hook.shots[1] ?? hook.shots[0]}
          top={false}
          label={hook.after.label}
          value={hook.after.value}
          at={afterAt}
          start={-2}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: VIDEO.height / 2 - 6,
            height: 12,
            background: COLORS.gold,
            boxShadow: "0 0 30px rgba(245,196,0,0.7)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: VIDEO.height / 2 - 72,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              height: 144,
              minWidth: 144,
              padding: frame >= changeAt ? "0 44px" : 0,
              borderRadius: 72,
              background:
                frame >= changeAt
                  ? up
                    ? COLORS.up
                    : COLORS.down
                  : COLORS.navyDeep,
              border: `6px solid ${COLORS.gold}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: frame >= changeAt ? 76 : 86,
              color: COLORS.white,
              whiteSpace: "nowrap",
              boxShadow: "0 14px 40px rgba(0,0,0,0.6)",
              transform: `scale(${frame >= changeAt ? interpolate(slam, [0, 1], [1.8, 1]) : 1})`,
            }}
          >
            {frame >= changeAt ? (
              hook.change.text
            ) : (
              <ArrowDown size={84} strokeWidth={3.5} color={COLORS.gold} />
            )}
          </div>
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: SAFE.top + 74,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Kicker text={hook.kicker} style={{ fontSize: 40 }} />
      </div>
      <Sfx at={0} name="whoosh" volume={0.3} />
      <Sfx at={afterAt} name="snap" volume={0.3} />
      <Sfx at={changeAt} name="boom" volume={0.55} />
    </>
  );
};

/** Frames at which the TRUE/FALSE selector moves: quick at first, slowing down. */
const selectorSteps = (until: number) => {
  const steps: number[] = [];
  let f = 10;
  let gap = 4;
  while (f < until) {
    steps.push(f);
    f += gap;
    gap = Math.min(10, gap + 0.7);
  }
  return steps.map(Math.round);
};

const TrueFalse: React.FC<{
  hook: Extract<Hook, { style: "truefalse" }>;
  total: number;
}> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const labels = hook.labels ?? {
    question: "ĐÚNG HAY SAI?",
    yes: "ĐÚNG",
    no: "SAI",
  };
  const perWord = 2;
  const words = tokens(hook.statement).length;
  const steps = selectorSteps(total - 14);
  const step = steps.filter((s) => frame >= s).length;
  const settled = frame >= total - 14;
  const pulse = settled ? 1 + 0.06 * Math.sin((frame - (total - 14)) / 2) : 1;
  const pill = (text: string, color: string, on: boolean) => (
    <div
      style={{
        width: 360,
        height: 140,
        borderRadius: 70,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT_BODY,
        fontWeight: 900,
        fontSize: 72,
        color: COLORS.white,
        background: on || settled ? color : "rgba(8,22,39,0.8)",
        border: `6px solid ${color}`,
        boxShadow: on ? `0 0 50px ${color}` : "0 12px 30px rgba(0,0,0,0.5)",
        transform: `scale(${(on ? 1.1 : 1) * pulse})`,
      }}
    >
      {text}
    </div>
  );
  return (
    <>
      <ShotReel shots={hook.shots} cuts={evenCuts(15, total)} dim={0.55} />
      <div
        style={{
          position: "absolute",
          left: SAFE.left - 20,
          right: VIDEO.width - SAFE.right - 20,
          top: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Kicker
          text={labels.question}
          style={{ fontSize: 52, transform: "rotate(-2deg)" }}
        />
        <Caption
          text={hook.statement}
          size={92}
          perWord={perWord}
          start={4}
          style={{ marginTop: 60 }}
        />
        <English text={hook.english} at={4 + words * perWord + 4} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1300,
          display: "flex",
          justifyContent: "center",
          gap: 60,
        }}
      >
        {pill(labels.yes, COLORS.up, !settled && step > 0 && step % 2 === 1)}
        {pill(labels.no, COLORS.down, !settled && step > 0 && step % 2 === 0)}
      </div>
      {steps.map((s, i) => (
        <Sfx key={i} at={s} name={i % 2 ? "tock" : "tick"} volume={0.3} />
      ))}
      <Sfx at={0} name="boom" volume={0.4} />
    </>
  );
};

/** Where a cut-out graphic sits in the moment hook: under the channel name, above the headline. */
const BOX = { top: 250, height: 640 };
const fill: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain",
};

/**
 * A press moment: the shot creeps closer while camera flashes go off round the room and the
 * crowd murmurs; at `at` one big flash, the shot freezes with a jolt and the headline stamps in
 * between the two flags. A figure, if any, then counts up under it.
 */
const Moment: React.FC<{ hook: Extract<Hook, { style: "moment" }> }> = ({
  hook,
}) => {
  const frame = useCurrentFrame();
  const at = sec(hook.at);
  const shot = hook.shots[0];
  const landed = frame >= at;
  // Camera flashes from the crowd before the moment, a little uneven like real ones.
  const flashes = Array.from({ length: 7 }, (_, k) =>
    Math.round(((k + 0.3 + rand(k + 40) * 0.5) * at) / 7.4),
  );
  const last = [...flashes].reverse().find((f) => f <= frame);
  const pop =
    last !== undefined && !landed
      ? interpolate(frame - last, [0, 3], [0.55, 0], clamp)
      : 0;
  const bloom = last !== undefined ? flashes.indexOf(last) : 0;
  const big = landed ? interpolate(frame - at, [0, 10], [1, 0], clamp) : 0;
  const jolt = spring({
    frame: frame - at,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.5 },
  });
  const creep = Math.min(frame, at) / Math.max(1, at);
  const contain = shot.fit === "contain";
  const approach = hook.approach;
  const gap = interpolate(frame, [0, at], [250, 0], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const scale = contain
    ? 0.92 + 0.04 * creep + (landed ? 0.05 * jolt : 0)
    : 1.22 - 0.1 * creep + (landed ? 0.06 * jolt : 0);
  const kick = kickAfter(frame - at, 9);
  const drift = landed ? 0 : Math.sin(frame / 9) * 6;
  const flagIn = spring({
    frame: frame - at,
    fps,
    config: { damping: 13, stiffness: 220 },
  });
  const fig = hook.figure;
  const figAt = fig ? sec(fig.at) : 0;
  const count = fig
    ? interpolate(frame, [figAt, figAt + 16], [0, 1], {
        ...clamp,
        easing: Easing.out(Easing.cubic),
      })
    : 0;
  const figLanded = fig !== undefined && frame >= figAt + 16;
  const figPop = spring({
    frame: frame - figAt - 16,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.6 },
  });
  const figIn = interpolate(frame, [figAt, figAt + 5], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden", background: COLORS.navyDeep }}>
        {contain ? (
          <>
            {hook.backdrop ? (
              <Media
                src={hook.backdrop}
                start={0}
                style={{
                  position: "absolute",
                  inset: -60,
                  width: VIDEO.width + 120,
                  height: VIDEO.height + 120,
                  objectFit: "cover",
                  filter: "blur(16px) brightness(0.42) saturate(0.8)",
                  transform: `scale(${1.08 + 0.04 * creep})`,
                }}
              />
            ) : null}
            <AbsoluteFill
              style={{
                background: `radial-gradient(ellipse at 50% ${BOX.top + BOX.height / 2}px, rgba(255,214,102,${landed ? 0.28 : 0.12}) 0%, rgba(8,22,39,0) 55%)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 70,
                right: 70,
                top: BOX.top,
                height: BOX.height,
                transform: `translate(${(rand(3) * 2 - 1) * 26 * kick}px, ${(rand(4) * 2 - 1) * 26 * kick}px) scale(${scale})`,
                filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.55))",
              }}
            >
              {approach && !landed ? (
                <>
                  {/* The two sides reach for each other, faster and faster, and meet on the flash. */}
                  <Media
                    src={shot.src}
                    start={0}
                    style={{
                      ...fill,
                      clipPath: `polygon(0% 0%, ${approach.left[0] * 100}% 0%, ${approach.left[1] * 100}% 100%, 0% 100%)`,
                      transform: `translateX(${-gap}px)`,
                    }}
                  />
                  <Media
                    src={shot.src}
                    start={0}
                    style={{
                      ...fill,
                      clipPath: `polygon(${approach.right[0] * 100}% 0%, 100% 0%, 100% 100%, ${approach.right[1] * 100}% 100%)`,
                      transform: `translateX(${gap}px)`,
                    }}
                  />
                </>
              ) : (
                <Media
                  src={shot.src}
                  start={0}
                  clipFrom={shot.clipFrom}
                  style={fill}
                />
              )}
            </div>
          </>
        ) : (
          <div
            style={{
              position: "absolute",
              inset: -40,
              transform: `translate(${drift + (rand(3) * 2 - 1) * 26 * kick}px, ${(rand(4) * 2 - 1) * 26 * kick}px) scale(${scale})`,
            }}
          >
            <Media
              src={shot.src}
              start={0}
              clipFrom={shot.clipFrom}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: shot.focus ?? "50% 50%",
              }}
            />
          </div>
        )}
        <AbsoluteFill
          style={{
            background: contain
              ? "transparent"
              : landed
                ? `linear-gradient(180deg, rgba(8,22,39,0.35) 0%, rgba(8,22,39,${0.62 * Math.min(1, (frame - at) / 6)}) 45%, rgba(8,22,39,0.7) 100%)`
                : "rgba(8,22,39,0.12)",
          }}
        />
        {/* A flashgun going off somewhere in the crowd, then the whole frame catching it. */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at ${15 + rand(bloom + 9) * 70}% ${55 + rand(bloom + 19) * 35}%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 38%)`,
            opacity: pop * 1.6,
          }}
        />
        <AbsoluteFill
          style={{
            background: COLORS.white,
            opacity: Math.max(pop * 0.6, big),
          }}
        />
      </AbsoluteFill>
      {hook.dateline ? (
        <div
          style={{
            position: "absolute",
            top: SAFE.top + 62,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "8px 22px",
              background: COLORS.red,
              color: COLORS.white,
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: 2,
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                background: COLORS.white,
              }}
            />
            {hook.dateline}
          </div>
        </div>
      ) : null}
      <AbsoluteFill
        style={{
          transform: `translate(${(rand(7) * 2 - 1) * 20 * kick}px, ${(rand(8) * 2 - 1) * 20 * kick}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: contain ? "flex-start" : "center",
          padding: `0 ${SAFE.left - 30}px`,
          paddingTop: contain ? BOX.top + BOX.height + 10 : 120,
        }}
      >
        {hook.flags ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 34,
              opacity: landed ? 1 : 0,
            }}
          >
            <div style={{ transform: `translateX(${(1 - flagIn) * -260}px)` }}>
              <FlagDisc country={hook.flags[0]} size={130} />
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 64,
                color: COLORS.gold,
                textShadow: outline(3),
                opacity: flagIn,
              }}
            >
              ×
            </div>
            <div style={{ transform: `translateX(${(1 - flagIn) * 260}px)` }}>
              <FlagDisc country={hook.flags[1]} size={130} />
            </div>
          </div>
        ) : null}
        {hook.teaser && !landed ? (
          // Until the moment, a question in the headline's place; the headline answers it.
          <div
            style={{
              position: "absolute",
              left: SAFE.left - 30,
              right: VIDEO.width - SAFE.right + 30,
              top: contain ? BOX.top + BOX.height + 10 : 760,
            }}
          >
            <Caption text={hook.teaser} size={84} />
          </div>
        ) : null}
        <Caption
          text={hook.headline}
          size={hook.headline.length > 34 ? 88 : 100}
          start={at + 2}
          style={{ marginTop: hook.flags ? 34 : 0 }}
        />
        <English text={hook.english} at={at + 10} />
        {fig ? (
          <div
            style={{
              marginTop: contain ? 40 : 56,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: figIn,
            }}
          >
            <Kicker text={fig.kicker} style={{ fontSize: 38 }} />
            <BigFigure
              text={formatFigure(fig.value, fig.value.value * count)}
              size={176}
              style={{
                marginTop: 18,
                transform: `scale(${figLanded ? interpolate(figPop, [0, 1], [1.25, 1]) : 1})`,
              }}
            />
            {fig.note ? (
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONT_BODY,
                  fontWeight: 800,
                  fontSize: 40,
                  color: COLORS.white,
                  textShadow: outline(3),
                  opacity: interpolate(
                    frame,
                    [figAt + 16, figAt + 24],
                    [0, 1],
                    clamp,
                  ),
                }}
              >
                {fig.note}
              </div>
            ) : null}
          </div>
        ) : null}
      </AbsoluteFill>
      {/* The room is loud until the moment, then drops under the voice that comes in with it. */}
      <Sequence from={0} durationInFrames={sec(hook.seconds)}>
        <Audio
          src={staticFile("sfx/press-crowd.wav")}
          volume={(f) => interpolate(f, [at, at + 10], [0.5, 0.12], clamp)}
        />
      </Sequence>
      {flashes.map((f, i) => (
        <Sfx key={i} at={f} name="snap" volume={0.16 + rand(i + 60) * 0.16} />
      ))}
      <Sfx at={at} name="boom" volume={0.6} />
      {fig ? (
        <>
          {[0, 4, 8, 12].map((d) => (
            <Sfx key={d} at={figAt + d} name="tick" volume={0.16} />
          ))}
          <Sfx at={figAt + 16} name="chime" volume={0.3} />
        </>
      ) : null}
    </>
  );
};

const VI_WEEKDAYS = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];
const DAY_MS = 86400000;
const utcDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

/** One page of the tear-off calendar: month, big day number, weekday and the countdown line. */
const CalendarPage: React.FC<{
  time: number;
  to: number;
  note: string;
  style?: React.CSSProperties;
}> = ({ time, to, note, style }) => {
  const d = new Date(time);
  const left = Math.round((to - time) / DAY_MS);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLORS.white,
        borderRadius: "0 0 22px 22px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "0 2px 0 #d9dde3, 0 4px 0 #c9ced6",
        ...style,
      }}
    >
      <div
        style={{
          alignSelf: "stretch",
          background: COLORS.red,
          color: COLORS.white,
          textAlign: "center",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 50,
          letterSpacing: 3,
          padding: "18px 0",
        }}
      >
        THÁNG {d.getUTCMonth() + 1} · {d.getUTCFullYear()}
      </div>
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 360,
          lineHeight: 1.04,
          color: COLORS.red,
          marginTop: 6,
        }}
      >
        {d.getUTCDate()}
      </div>
      <div
        style={{
          fontFamily: FONT_BODY,
          fontWeight: 800,
          fontSize: 58,
          color: COLORS.navyDeep,
        }}
      >
        {VI_WEEKDAYS[d.getUTCDay()]}
      </div>
      <div
        style={{
          marginTop: 20,
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 38,
          color: "#5b6775",
        }}
      >
        {note.replace("{n}", String(left))}
      </div>
    </div>
  );
};

/** The plane ticket that slides up over the calendar: route, price, then a stamp. */
const Ticket: React.FC<{ ticket: CalendarTicket }> = ({ ticket }) => {
  const frame = useCurrentFrame();
  const at = sec(ticket.at);
  const priceAt = sec(ticket.priceAt);
  const stampAt = ticket.stamp ? sec(ticket.stamp.at) : Infinity;
  const enter = spring({
    frame: frame - at,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const priced = frame >= priceAt;
  const slam = spring({
    frame: frame - priceAt,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.6 },
  });
  const stamped = frame >= stampAt;
  const thud = spring({
    frame: frame - stampAt,
    fps,
    config: { damping: 11, stiffness: 300, mass: 0.7 },
  });
  const kick = Math.max(
    kickAfter(frame - priceAt, 7) * 0.6,
    kickAfter(frame - stampAt, 9),
  );
  const shimmer = 0.55 + 0.25 * Math.sin(frame / 2.4);
  if (frame < at) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        right: 110,
        top: 310,
        height: 800,
        borderRadius: 34,
        background: COLORS.white,
        color: COLORS.navyDeep,
        overflow: "hidden",
        boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        transform: `translate(${(rand(frame) * 2 - 1) * 16 * kick}px, ${(1 - enter) * 1300 + (rand(frame + 3) * 2 - 1) * 16 * kick}px) rotate(${(1 - enter) * 8}deg)`,
      }}
    >
      <div
        style={{
          background: COLORS.navy,
          color: COLORS.white,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "26px 40px",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 40,
          letterSpacing: 3,
        }}
      >
        <Plane size={44} color={COLORS.gold} strokeWidth={2.4} />
        {ticket.title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "36px 50px 0",
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 120,
            lineHeight: 1,
          }}
        >
          {ticket.from.code}
        </div>
        <ArrowLeftRight size={76} color={COLORS.gold} strokeWidth={3} />
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 120,
            lineHeight: 1,
          }}
        >
          {ticket.to.code}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "8px 54px 0",
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 34,
          color: "#5b6775",
        }}
      >
        <div>{ticket.from.name}</div>
        <div>{ticket.to.name}</div>
      </div>
      <div
        style={{
          position: "relative",
          margin: "34px 0 26px",
          borderTop: "6px dashed #c9ced6",
        }}
      >
        {[-1, 1].map((side) => (
          <div
            key={side}
            style={{
              position: "absolute",
              top: -30,
              [side < 0 ? "left" : "right"]: -30,
              width: 54,
              height: 54,
              borderRadius: 27,
              background: COLORS.navyDeep,
            }}
          />
        ))}
      </div>
      <div
        style={{
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontWeight: 800,
          fontSize: 34,
          color: "#5b6775",
          textTransform: "uppercase",
        }}
      >
        {ticket.label}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "baseline",
          gap: 18,
          marginTop: 6,
          color: priced ? COLORS.red : "#c3c9d1",
          opacity: priced ? 1 : shimmer,
          transform: `scale(${priced ? interpolate(slam, [0, 1], [1.5, 1]) : 1})`,
        }}
      >
        {ticket.pricePrefix ? (
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: 52,
              visibility: priced ? "visible" : "hidden",
            }}
          >
            {ticket.pricePrefix}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 124,
            lineHeight: 1.1,
            whiteSpace: "nowrap",
          }}
        >
          {priced ? ticket.price : ticket.price.replace(/[0-9]/g, "?")}
        </div>
      </div>
      {ticket.footnote ? (
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            bottom: 26,
            textAlign: "center",
            fontFamily: FONT_BODY,
            fontWeight: 600,
            fontSize: 27,
            color: "#6b7785",
            opacity: interpolate(
              frame,
              [stampAt + 6, stampAt + 14],
              [0, 1],
              clamp,
            ),
          }}
        >
          {ticket.footnote}
        </div>
      ) : null}
      {ticket.stamp && stamped ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 600,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              padding: "8px 24px",
              border: `9px solid ${COLORS.red}`,
              borderRadius: 16,
              background: "rgba(255,255,255,0.86)",
              color: COLORS.red,
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: 50,
              letterSpacing: 1,
              whiteSpace: "nowrap",
              transform: `rotate(-6deg) scale(${interpolate(thud, [0, 1], [2.4, 1])})`,
              opacity: interpolate(thud, [0, 0.3], [0, 1], clamp),
            }}
          >
            {ticket.stamp.text}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const Calendar: React.FC<{
  hook: Extract<Hook, { style: "calendar" }>;
  total: number;
}> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const last = utcDay(hook.date);
  const to = utcDay(hook.countdown.to);
  const tears = hook.tear ?? 7;
  const every = 3;
  const t0 = 2;
  const fly = 10;
  const landAt = t0 + (tears - 1) * every;
  // Pages torn so far; the page under them shows `tears - torn` days before the last one.
  const torn =
    frame < t0 ? 0 : Math.min(tears, Math.floor((frame - t0) / every) + 1);
  const under = last - (tears - torn) * DAY_MS;
  const ticketAt = hook.ticket ? sec(hook.ticket.at) : Infinity;
  const away = spring({
    frame: frame - ticketAt,
    fps,
    config: { damping: 18, stiffness: 140 },
  });
  const land = kickAfter(frame - landAt - every, 7);
  const lineIdx = hook.lines.reduce(
    (k, l, i) => (frame >= sec(l.at) ? i : k),
    -1,
  );
  const line = lineIdx >= 0 ? hook.lines[lineIdx] : undefined;
  const lineStart = line ? sec(line.at) : 0;
  const perWord = 2;
  return (
    <>
      <ShotReel
        shots={hook.shots}
        cuts={evenCuts(45, total)}
        dim={0.62}
        blur={5}
        soft
      />
      <div
        style={{
          position: "absolute",
          left: 220,
          width: 640,
          top: 300,
          height: 820,
          opacity: frame >= ticketAt ? 1 - away : 1,
          transform: `translate(${(rand(frame) * 2 - 1) * 14 * land}px, ${-away * 260}px) scale(${1 - away * 0.2})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 46,
            borderRadius: "18px 18px 0 0",
            background: "#c9ced6",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            zIndex: 3,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                background: "#5d6573",
              }}
            />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 46,
            bottom: 0,
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            borderRadius: "0 0 22px 22px",
          }}
        >
          <CalendarPage time={under} to={to} note={hook.countdown.note} />
          {Array.from({ length: tears })
            .map((_, k) => k)
            .reverse()
            .map((k) => {
              const start = t0 + k * every;
              const p = (frame - start) / fly;
              if (p < 0 || p >= 1) return null;
              const e = Easing.in(Easing.quad)(p);
              return (
                <CalendarPage
                  key={k}
                  time={last - (tears - k) * DAY_MS}
                  to={to}
                  note={hook.countdown.note}
                  style={{
                    transformOrigin: "0% 0%",
                    transform: `translate(${-e * 420}px, ${e * 520}px) rotate(${-e * 48}deg)`,
                    opacity: 1 - e,
                  }}
                />
              );
            })}
        </div>
      </div>
      {hook.ticket ? <Ticket ticket={hook.ticket} /> : null}
      {line ? (
        <div
          key={lineIdx}
          style={{
            position: "absolute",
            left: SAFE.left - 30,
            right: VIDEO.width - SAFE.right - 30,
            top: 1140,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Caption
            text={line.text}
            size={84}
            start={lineStart}
            perWord={perWord}
          />
          <English
            text={line.english}
            at={lineStart + tokens(line.text).length * perWord + 4}
          />
        </div>
      ) : null}
      {Array.from({ length: tears }).map((_, k) => (
        <Sfx
          key={k}
          at={t0 + k * every}
          name="tear"
          volume={0.5}
          seconds={0.4}
        />
      ))}
      <Sfx at={landAt + every} name="pop" volume={0.3} />
      {hook.lines.map((l, i) => (
        <Sfx key={`l${i}`} at={sec(l.at)} name="pop" volume={0.22} />
      ))}
      {hook.ticket ? (
        <>
          <Sfx at={ticketAt} name="whoosh" volume={0.35} />
          <Sfx at={sec(hook.ticket.priceAt)} name="boom" volume={0.45} />
          {hook.ticket.stamp ? (
            <Sfx at={sec(hook.ticket.stamp.at)} name="boom" volume={0.6} />
          ) : null}
        </>
      ) : null}
    </>
  );
};

const PIVOT = { x: 540, y: 470 };
const ARM = 300;
const ROPE = 220;
const BOWL = { w: 320, h: 60 };

/** Three gold bars, two side by side with one on top, sitting on a pan rim at (0, 0). */
const GoldBars: React.FC<{ count: number }> = ({ count }) => {
  const bar = (x: number, y: number, k: number) => (
    <g key={k} transform={`translate(${x}, ${y})`}>
      <polygon
        points="-62,0 62,0 48,-40 -48,-40"
        fill="url(#goldSide)"
        stroke="#7a5a12"
        strokeWidth={2}
      />
      <polygon
        points="-48,-40 48,-40 40,-46 -40,-46"
        fill="#fff2b0"
        opacity={0.85}
      />
      <rect
        x={-30}
        y={-30}
        width={22}
        height={5}
        rx={2}
        fill="#fff7cf"
        opacity={0.7}
      />
    </g>
  );
  const spots: [number, number][] = [
    [-64, 0],
    [64, 0],
    [0, -46],
    [-64, -92],
    [64, -92],
  ];
  return <>{spots.slice(0, count).map(([x, y], k) => bar(x, y, k))}</>;
};

/** A pan's price tag: label, then the price, hidden as "???" until `at`. */
const ScaleTag: React.FC<{
  pan: ScalePan;
  x: number;
  y: number;
  accent: string;
}> = ({ pan, x, y, accent }) => {
  const frame = useCurrentFrame();
  const at = sec(pan.at);
  const shown = frame >= at;
  const slam = spring({
    frame: frame - at,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.6 },
  });
  const shimmer = 0.5 + 0.25 * Math.sin(frame / 2.4);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 185,
        top: y,
        width: 370,
        borderRadius: 26,
        background: "rgba(8,22,39,0.88)",
        border: `4px solid ${shown ? accent : "rgba(255,255,255,0.25)"}`,
        boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        padding: "16px 10px 18px",
        textAlign: "center",
        color: COLORS.white,
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 40,
          letterSpacing: 3,
          color: accent,
        }}
      >
        {pan.label}
      </div>
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 84,
          lineHeight: 1.1,
          whiteSpace: "nowrap",
          opacity: shown ? 1 : shimmer,
          color: shown ? COLORS.white : "#8d99a8",
          transform: `scale(${shown ? interpolate(slam, [0, 1], [1.6, 1]) : 1})`,
        }}
      >
        {(() => {
          // "135,5 triệu": the number large, the unit after it smaller.
          const [num, ...unit] = pan.value.split(" ");
          return (
            <>
              {shown ? num : num.replace(/[0-9]/g, "?")}
              {unit.length ? (
                <span style={{ fontSize: 40, marginLeft: 10 }}>
                  {unit.join(" ")}
                </span>
              ) : null}
            </>
          );
        })()}
      </div>
      {pan.note ? (
        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 28,
            color: "#c3ccd8",
            opacity: shown ? 1 : 0.5,
          }}
        >
          {pan.note}
        </div>
      ) : null}
    </div>
  );
};

const Scale: React.FC<{
  hook: Extract<Hook, { style: "scale" }>;
  total: number;
}> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const tiltAt = sec(hook.tiltAt);
  const drop = spring({
    frame: frame - tiltAt,
    fps,
    config: { damping: 7, stiffness: 90, mass: 0.9 },
  });
  // A gentle sway before the drop, then the beam falls to the dearer side and settles.
  const sway =
    2.4 *
    Math.sin(frame / 8) *
    (frame < tiltAt ? 1 : Math.max(0, 1 - (frame - tiltAt) / 10));
  const angle = sway + (frame >= tiltAt ? drop * 13 : 0);
  const r = (angle * Math.PI) / 180;
  const ends = [-1, 1].map((side) => ({
    x: PIVOT.x + side * ARM * Math.cos(r),
    y: PIVOT.y + side * ARM * Math.sin(r),
  }));
  const kick = kickAfter(frame - tiltAt - 4, 9);
  const shake = {
    x: (rand(frame) * 2 - 1) * 16 * kick,
    y: (rand(frame + 5) * 2 - 1) * 16 * kick,
  };
  const lineIdx = hook.lines.reduce(
    (k, l, i) => (frame >= sec(l.at) ? i : k),
    -1,
  );
  const line = lineIdx >= 0 ? hook.lines[lineIdx] : undefined;
  const lineStart = line ? sec(line.at) : 0;
  const perWord = 2;
  const badgeAt = hook.badge ? sec(hook.badge.at) : Infinity;
  const thud = spring({
    frame: frame - badgeAt,
    fps,
    config: { damping: 11, stiffness: 300, mass: 0.7 },
  });
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 150 } });
  const pans = [hook.left, hook.right];
  const accents = ["#9fd3ff", COLORS.gold];
  return (
    <>
      <ShotReel
        shots={hook.shots}
        cuts={evenCuts(45, total)}
        dim={0.64}
        blur={6}
        soft
      />
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y + (1 - enter) * 500}px)`,
          opacity: enter,
        }}
      >
        <svg
          width={VIDEO.width}
          height={VIDEO.height}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <defs>
            <linearGradient id="goldSide" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe27a" />
              <stop offset="0.45" stopColor="#e3ac22" />
              <stop offset="1" stopColor="#a8760c" />
            </linearGradient>
            <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8a6a2a" />
              <stop offset="0.5" stopColor="#e9d08a" />
              <stop offset="1" stopColor="#8a6a2a" />
            </linearGradient>
            <linearGradient id="bowl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f1dc9a" />
              <stop offset="1" stopColor="#8c6a22" />
            </linearGradient>
          </defs>
          {/* Post and base. */}
          <rect
            x={PIVOT.x - 16}
            y={PIVOT.y}
            width={32}
            height={600}
            fill="url(#brass)"
          />
          <path
            d={`M ${PIVOT.x - 150} 1110 L ${PIVOT.x + 150} 1110 L ${PIVOT.x + 100} 1066 L ${PIVOT.x - 100} 1066 Z`}
            fill="url(#brass)"
          />
          {/* Ropes and pans hang straight down from each end of the beam. */}
          {ends.map((e, k) => (
            <g key={k}>
              <line
                x1={e.x}
                y1={e.y}
                x2={e.x - BOWL.w / 2 + 14}
                y2={e.y + ROPE}
                stroke="#d9c27c"
                strokeWidth={5}
              />
              <line
                x1={e.x}
                y1={e.y}
                x2={e.x + BOWL.w / 2 - 14}
                y2={e.y + ROPE}
                stroke="#d9c27c"
                strokeWidth={5}
              />
              <g transform={`translate(${e.x}, ${e.y + ROPE})`}>
                <g transform="scale(1.18)">
                  <GoldBars count={pans[k].bars ?? 3} />
                </g>
                <path
                  d={`M ${-BOWL.w / 2} 0 L ${BOWL.w / 2} 0 Q ${BOWL.w / 2 - 20} ${BOWL.h} 0 ${BOWL.h} Q ${-BOWL.w / 2 + 20} ${BOWL.h} ${-BOWL.w / 2} 0 Z`}
                  fill="url(#bowl)"
                  stroke="#6e5214"
                  strokeWidth={3}
                />
              </g>
            </g>
          ))}
          {/* Beam over the ropes, with its pivot knob. */}
          <g transform={`rotate(${angle}, ${PIVOT.x}, ${PIVOT.y})`}>
            <rect
              x={PIVOT.x - ARM - 14}
              y={PIVOT.y - 12}
              width={ARM * 2 + 28}
              height={24}
              rx={12}
              fill="url(#brass)"
              stroke="#6e5214"
              strokeWidth={2}
            />
          </g>
          <circle
            cx={PIVOT.x}
            cy={PIVOT.y}
            r={30}
            fill="url(#brass)"
            stroke="#6e5214"
            strokeWidth={3}
          />
          <circle cx={PIVOT.x} cy={PIVOT.y} r={10} fill="#6e5214" />
        </svg>
        {ends.map((e, k) => (
          <ScaleTag
            key={k}
            pan={pans[k]}
            x={e.x}
            y={e.y + ROPE + BOWL.h + 22}
            accent={accents[k]}
          />
        ))}
        {hook.badge && frame >= badgeAt ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 205,
              display: "flex",
              justifyContent: "center",
              opacity: interpolate(thud, [0, 0.3], [0, 1], clamp),
              transform: `scale(${interpolate(thud, [0, 1], [2.2, 1])}) rotate(-3deg)`,
            }}
          >
            <div
              style={{
                background: COLORS.red,
                color: COLORS.white,
                borderRadius: 22,
                padding: "10px 40px 14px",
                textAlign: "center",
                boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
                border: `5px solid ${COLORS.gold}`,
              }}
            >
              {hook.badge.kicker ? (
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontWeight: 900,
                    fontSize: 34,
                    letterSpacing: 4,
                    color: COLORS.gold,
                  }}
                >
                  {hook.badge.kicker}
                </div>
              ) : null}
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 92,
                  lineHeight: 1.05,
                  whiteSpace: "nowrap",
                }}
              >
                {hook.badge.text}
              </div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
      {line ? (
        <div
          key={lineIdx}
          style={{
            position: "absolute",
            left: SAFE.left - 30,
            right: VIDEO.width - SAFE.right - 30,
            top: 1150,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Caption
            text={line.text}
            size={84}
            start={lineStart}
            perWord={perWord}
          />
          <English
            text={line.english}
            at={lineStart + tokens(line.text).length * perWord + 4}
          />
        </div>
      ) : null}
      {hook.lines.map((l, i) => (
        <Sfx key={`l${i}`} at={sec(l.at)} name="pop" volume={0.22} />
      ))}
      {pans.map((p, i) => (
        <Sfx key={`p${i}`} at={sec(p.at)} name="boom" volume={0.35} />
      ))}
      <Sfx at={tiltAt - 24} name="riser" volume={0.25} seconds={0.9} />
      <Sfx at={tiltAt} name="whoosh" volume={0.4} />
      {hook.badge ? <Sfx at={badgeAt} name="boom" volume={0.6} /> : null}
    </>
  );
};

/** Sentence-case text where `**x**` is set in gold: colour is the only emphasis, no boxes. */
const Gold: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
      part.startsWith("**") ? (
        <span key={i} style={{ color: COLORS.gold }}>
          {part.slice(2, -2)}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    )}
  </>
);

/** A line that rises into place from behind a mask over `dur` frames from frame `at`. */
const Rise: React.FC<{ at: number; dur?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  at,
  dur = 14,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  // The padding keeps Vietnamese accents inside the mask.
  return (
    <div style={{ overflow: "hidden", paddingTop: 14, marginTop: -14, ...style }}>
      <div style={{ transform: `translateY(${(1 - p) * 100}%)`, opacity: p }}>{children}</div>
    </div>
  );
};

/** A red pen line drawn left to right over its parent from frame `at`. */
const Strike: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = interpolate(frame, [at, at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <div
      style={{
        position: "absolute",
        left: -6,
        top: "54%",
        height: 5,
        width: `calc(${p * 100}% + 12px)`,
        background: COLORS.red,
        borderRadius: 3,
        transform: "rotate(-3deg)",
      }}
    />
  );
};

/** A pen correction written above the struck text, from frame `at`. */
const Correction: React.FC<{ at: number; text: string; align: "left" | "right" }> = ({ at, text, align }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = interpolate(frame, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        [align]: -4,
        top: -50,
        fontFamily: FONT_SERIF,
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: 44,
        color: COLORS.red,
        whiteSpace: "nowrap",
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px) rotate(-4deg)`,
      }}
    >
      {text}
    </div>
  );
};

const RECEIPT_ROW_GAP = 6;

const Receipt: React.FC<{ spec: ReceiptSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const at = sec(spec.at);
  const enter = interpolate(frame, [at, at + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fixAt = spec.fix ? sec(spec.fix.at) : Infinity;
  const note = spring({ frame: frame - fixAt - 14, fps, config: { damping: 14, stiffness: 160 } });
  if (frame < at) return null;
  const ink = "#1b2430";
  const faint = "#7a8190";
  return (
    <div style={{ position: "absolute", left: 110, right: 110, top: 1000, transform: `translateY(${(1 - enter) * 140}px)`, opacity: enter }}>
      <div style={{ background: "#fbf8f1", color: ink, borderRadius: "12px 12px 0 0", padding: "30px 48px 24px", boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, letterSpacing: 5, color: faint }}>{spec.title}</div>
          {spec.tag ? (
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 24, color: faint, border: `2px solid ${faint}`, borderRadius: 20, padding: "2px 14px" }}>
              {spec.tag}
            </div>
          ) : null}
        </div>
        <div style={{ borderTop: `3px dashed #c8c2b4`, margin: "20px 0 6px" }} />
        {spec.rows.map((row, i) => {
          const rowAt = at + 10 + i * RECEIPT_ROW_GAP;
          const shown = interpolate(frame, [rowAt, rowAt + 6], [0, 1], clamp);
          const fixed = row.fixLabel !== undefined || row.fixValue !== undefined;
          const mark = row.markAt === undefined ? 0 : interpolate(frame, [sec(row.markAt), sec(row.markAt) + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
          return (
            <div key={i} style={{ opacity: shown, position: "relative" }}>
              {mark ? (
                <div
                  style={{
                    position: "absolute",
                    left: -18,
                    bottom: 0,
                    height: 62,
                    width: `calc(${mark * 100}% + 36px)`,
                    background: "rgba(240,180,41,0.32)",
                    borderRadius: 6,
                  }}
                />
              ) : null}
              {row.total ? <div style={{ borderTop: `3px dashed #c8c2b4`, margin: "14px 0 0" }} /> : null}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingTop: fixed ? 50 : 16,
                  paddingBottom: 6,
                  fontFamily: FONT_BODY,
                  fontWeight: row.total ? 800 : 600,
                  fontSize: row.total ? 52 : 44,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {row.fixLabel ? (
                  <span>
                    {row.label.slice(0, row.label.lastIndexOf(" ") + 1)}
                    <span style={{ position: "relative" }}>
                      {row.label.slice(row.label.lastIndexOf(" ") + 1)}
                      <Strike at={fixAt} />
                      <Correction at={fixAt + 6} text={row.fixLabel} align="left" />
                    </span>
                  </span>
                ) : (
                  <span>{row.label}</span>
                )}
                <span style={{ position: "relative" }}>
                  {row.value}
                  {row.fixValue ? <Strike at={fixAt + 3} /> : null}
                  {row.fixValue ? <Correction at={fixAt + 9} text={row.fixValue} align="right" /> : null}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <svg width={860} height={22} style={{ display: "block" }}>
        <polygon
          points={Array.from({ length: 29 }, (_, k) => `${k * 30},0 ${k * 30 + 15},20`).join(" ") + " 860,0"}
          fill="#fbf8f1"
        />
      </svg>
      {spec.fix?.note ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -40,
            whiteSpace: "nowrap",
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 42,
            color: COLORS.white,
            background: COLORS.red,
            borderRadius: 40,
            padding: "8px 26px",
            boxShadow: "0 14px 34px rgba(0,0,0,0.45)",
            opacity: frame >= fixAt + 14 ? note : 0,
            transform: `translateX(-50%) rotate(-4deg) scale(${interpolate(note, [0, 1], [0.6, 1])})`,
          }}
        >
          {spec.fix.note}
        </div>
      ) : null}
      {spec.footnote ? (
        <Rise at={sec(spec.footnote.at)} style={{ marginTop: 44 }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 32, color: "rgba(255,255,255,0.78)", textAlign: "center" }}>
            {spec.footnote.text}
          </div>
        </Rise>
      ) : null}
    </div>
  );
};

/**
 * The calm editorial opening: a sharp photo on the top half that drifts in slowly, a headline
 * that builds line by line, and a receipt that prints itself and then gets corrected in pen.
 */
const ReceiptHook: React.FC<{ hook: Extract<Hook, { style: "receipt" }>; total: number }> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  // A slow push-in towards the photo's focus point, tight enough to keep shop signs at the top out.
  const drift = interpolate(frame, [0, total], [1.12, 1.2]);
  const fixAt = hook.receipt.fix ? sec(hook.receipt.fix.at) : Infinity;
  return (
    <>
      <AbsoluteFill style={{ background: "#0b1422" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: VIDEO.width, height: 900, overflow: "hidden" }}>
        <Media
          src={hook.shots[0].src}
          clipFrom={hook.shots[0].clipFrom}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: hook.shots[0].focus ?? "50% 50%",
            transform: `scale(${drift})`,
            transformOrigin: hook.shots[0].focus ?? "50% 50%",
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0) 24%, rgba(11,20,34,0) 40%, rgba(11,20,34,0.82) 70%, #0b1422 96%)" }} />
      </div>
      <div style={{ position: "absolute", left: 90, right: 150, top: 530, textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}>
        {hook.kicker ? (
          <Rise at={-15}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: COLORS.gold }}>{hook.kicker}</div>
          </Rise>
        ) : null}
        <div style={{ marginTop: 10 }}>
          {hook.lines.map((l, i) => (
            <Rise key={i} at={sec(l.at)}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 82, lineHeight: 1.14, letterSpacing: -1, color: COLORS.white }}>
                <Gold text={l.text} />
              </div>
            </Rise>
          ))}
        </div>
        <EnglishSwap lines={hook.english ?? []} />
      </div>
      <Receipt spec={hook.receipt} />
      {hook.lines.map((l, i) =>
        l.at > 0 ? <Sfx key={`l${i}`} at={sec(l.at)} name="tick" volume={0.12} /> : null,
      )}
      {hook.receipt.rows.map((row, i) => {
        const printAt = sec(hook.receipt.at) + 10 + i * RECEIPT_ROW_GAP;
        return (
          <React.Fragment key={`r${i}`}>
            {printAt >= 0 ? <Sfx at={printAt} name="tick" volume={0.1} /> : null}
            {row.markAt !== undefined ? <Sfx at={sec(row.markAt)} name="tick" volume={0.16} /> : null}
          </React.Fragment>
        );
      })}
      {hook.receipt.fix ? <Sfx at={fixAt + 14} name="chime" volume={0.3} /> : null}
    </>
  );
};

/** Small English lines under a headline, each replacing the one before as it is read out. */
const EnglishSwap: React.FC<{ lines: { text: string; at: number }[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", height: 52, marginTop: 14 }}>
      {lines.map((e, i) => {
        const from = sec(e.at);
        const fadeIn = interpolate(frame, [from, from + 8], [0, 1], clamp);
        const next = lines[i + 1];
        const o = next ? fadeIn * interpolate(frame, [sec(next.at) - 4, sec(next.at)], [1, 0], clamp) : fadeIn;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", fontFamily: FONT_BODY, fontWeight: 500, fontSize: 34, color: "rgba(255,255,255,0.78)", opacity: o }}
          >
            {e.text}
          </div>
        );
      })}
    </div>
  );
};

const SPLIT_SEAM = 960;
const SPLIT_SHIFT = 130;
const CHIP = { x: 700, y: 400, size: 300, pins: 9, pin: 34 };

/** Circuit traces leaving a chip's pins, as SVG paths in the bottom half's own coordinates. */
const chipTraces = (() => {
  const { x, y, size, pins, pin } = CHIP;
  const h = size / 2;
  const step = size / (pins + 1);
  const out: string[] = [];
  for (let i = 0; i < pins; i++) {
    const t = -h + step * (i + 1);
    const bend = (i - (pins - 1) / 2) * 26;
    const jog = 50 + Math.abs(i - (pins - 1) / 2) * 16;
    out.push(`M${x - h - pin} ${y + t} H${x - h - pin - jog} V${y + t + bend} H-20`);
    out.push(`M${x + h + pin} ${y + t} H${x + h + pin + jog / 2} V${y + t + bend / 2} H1100`);
    out.push(`M${x + t} ${y - h - pin} V${y - h - pin - jog} H${x + t + bend} V-20`);
    out.push(`M${x + t} ${y + h + pin} V${y + h + pin + jog} H${x + t + bend * 1.6} V1200`);
  }
  return out;
})();

/** A drawn microchip marked "AI", with slow light pulses running out along its traces. */
const Chip: React.FC = () => {
  const frame = useCurrentFrame();
  const { x, y, size, pins, pin } = CHIP;
  const h = size / 2;
  const step = size / (pins + 1);
  const pinRects: React.ReactNode[] = [];
  for (let i = 0; i < pins; i++) {
    const t = -h + step * (i + 1) - 6;
    pinRects.push(
      <rect key={`l${i}`} x={x - h - pin} y={y + t} width={pin} height={12} rx={3} />,
      <rect key={`r${i}`} x={x + h} y={y + t} width={pin} height={12} rx={3} />,
      <rect key={`t${i}`} x={x + t} y={y - h - pin} width={12} height={pin} rx={3} />,
      <rect key={`b${i}`} x={x + t} y={y + h} width={12} height={pin} rx={3} />,
    );
  }
  return (
    <svg width={VIDEO.width} height={1100} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="chipBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#24344f" />
          <stop offset="1" stopColor="#111c2e" />
        </linearGradient>
        <linearGradient id="chipDie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a4d6e" />
          <stop offset="1" stopColor="#1a2740" />
        </linearGradient>
        <filter id="pulseGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <g fill="none" stroke="rgba(130,175,240,0.2)" strokeWidth={3} strokeLinejoin="round">
        {chipTraces.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g fill="none" stroke="rgba(150,205,255,0.85)" strokeWidth={4} strokeLinecap="round" filter="url(#pulseGlow)">
        {chipTraces.map((d, i) =>
          i % 3 === 0 ? <path key={i} d={d} strokeDasharray="46 1500" strokeDashoffset={-((frame * 7 + i * 173) % 1546)} /> : null,
        )}
      </g>
      <g fill="#b8a46a">{pinRects}</g>
      <rect x={x - h} y={y - h} width={size} height={size} rx={22} fill="url(#chipBody)" stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
      <rect x={x - 88} y={y - 88} width={176} height={176} rx={10} fill="url(#chipDie)" stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
      <circle cx={x - h + 26} cy={y - h + 26} r={8} fill="rgba(255,255,255,0.25)" />
      <text x={x} y={y + 24} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={900} fontSize={68} letterSpacing={4} fill="rgba(255,255,255,0.82)">
        AI
      </text>
    </svg>
  );
};

/** A label in small gold capitals over a value whose number is large and whose unit is smaller. */
const SplitValue: React.FC<{ half: SplitHalf }> = ({ half }) => {
  const cut = half.value.indexOf(" ");
  const num = cut < 0 ? half.value : half.value.slice(0, cut);
  const unit = cut < 0 ? "" : half.value.slice(cut + 1);
  return (
    <div style={{ textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: COLORS.gold }}>{half.label}</div>
      <Rise at={sec(half.at)} dur={16}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, color: COLORS.white, lineHeight: 1.05, whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 120, letterSpacing: -2, fontVariantNumeric: "tabular-nums" }}>{num}</span>
          {unit ? <span style={{ fontSize: 46, marginLeft: 16 }}>{unit}</span> : null}
        </div>
      </Rise>
    </div>
  );
};

/**
 * Two halves facing each other: a photo on top, a drawn chip below, each with what it stands for
 * and its value. When the narrator names the gap, the seam slides away from the bigger half and
 * a badge lands on it.
 */
const Split: React.FC<{ hook: Extract<Hook, { style: "split" }>; total: number }> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const shiftAt = sec(hook.shiftAt);
  const move = interpolate(frame, [shiftAt, shiftAt + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const seam = SPLIT_SEAM + (hook.bigger === "bottom" ? -1 : 1) * SPLIT_SHIFT * move;
  const drift = interpolate(frame, [0, total], [1.04, 1.1]);
  const badgeAt = hook.badge ? sec(hook.badge.at) : 0;
  const badge = spring({ frame: frame - badgeAt, fps, config: { damping: 18, stiffness: 140 } });
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#0d1d33, #081627)" }} />
      <div style={{ position: "absolute", left: 0, top: seam, width: VIDEO.width, height: VIDEO.height - seam, overflow: "hidden" }}>
        <Chip />
        <div style={{ position: "absolute", left: 90, top: 46 }}>
          <SplitValue half={hook.bottom} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: VIDEO.width, height: seam, overflow: "hidden" }}>
        <Media
          src={hook.shots[0].src}
          clipFrom={hook.shots[0].clipFrom}
          style={{
            width: "100%",
            height: SPLIT_SEAM + SPLIT_SHIFT,
            objectFit: "cover",
            objectPosition: hook.shots[0].focus ?? "50% 50%",
            transform: `scale(${drift})`,
            transformOrigin: "50% 60%",
          }}
        />
        {/* Fixed heights, so the shade stays under the headline and the label when the seam moves. */}
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 600, background: "linear-gradient(rgba(8,22,39,0.9), rgba(8,22,39,0.8) 72%, rgba(8,22,39,0))" }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 330, background: "linear-gradient(rgba(8,22,39,0), rgba(8,22,39,0.88))" }} />
        <div style={{ position: "absolute", left: 90, bottom: 40 }}>
          <SplitValue half={hook.top} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: seam - 2, width: VIDEO.width, height: 4, background: "rgba(255,255,255,0.9)", boxShadow: "0 0 18px rgba(0,0,0,0.6)" }} />
      <div style={{ position: "absolute", left: 90, right: 150, top: 222, textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}>
        {hook.kicker ? (
          <Rise at={-15}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: COLORS.gold }}>{hook.kicker}</div>
          </Rise>
        ) : null}
        <div style={{ marginTop: 6 }}>
          {hook.lines.map((l, i) => (
            <Rise key={i} at={sec(l.at)}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 76, lineHeight: 1.12, letterSpacing: -1, color: COLORS.white }}>
                <Gold text={l.text} />
              </div>
            </Rise>
          ))}
        </div>
        <EnglishSwap lines={hook.english ?? []} />
      </div>
      {hook.badge ? (
        <div
          style={{
            position: "absolute",
            right: 170,
            top: seam - 38,
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 42,
            color: COLORS.red,
            background: COLORS.white,
            borderRadius: 40,
            padding: "8px 28px",
            whiteSpace: "nowrap",
            boxShadow: "0 14px 34px rgba(0,0,0,0.45)",
            opacity: frame >= badgeAt ? badge : 0,
            transform: `scale(${interpolate(badge, [0, 1], [0.8, 1])})`,
          }}
        >
          {hook.badge.text}
        </div>
      ) : null}
      {hook.lines.map((l, i) => (l.at > 0 ? <Sfx key={`l${i}`} at={sec(l.at)} name="tick" volume={0.12} /> : null))}
      <Sfx at={sec(hook.top.at)} name="tick" volume={0.16} />
      <Sfx at={sec(hook.bottom.at)} name="tick" volume={0.16} />
      <Sfx at={shiftAt} name="tock" volume={0.22} />
      {hook.badge ? <Sfx at={badgeAt} name="chime" volume={0.28} /> : null}
    </>
  );
};

const PHONE = { left: 220, top: 540, width: 640, height: 1010, bezel: 12 };

/**
 * A drawn phone: lock screen with the time, a bank alert that slides down, then an incoming
 * call from an unknown number with the caller's words as bubbles; at `stopAt` the call is
 * declined and the screen dims.
 */
const LockPhone: React.FC<{ phone: NotificationPhone }> = ({ phone }) => {
  const frame = useCurrentFrame();
  const alertAt = sec(phone.alert.at);
  const alertIn = spring({ frame: frame - alertAt, fps, config: { damping: 16, stiffness: 150 } });
  const callAt = phone.call ? sec(phone.call.at) : Infinity;
  const call = phone.call ? interpolate(frame, [callAt, callAt + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  const stopAt = phone.stopAt !== undefined ? sec(phone.stopAt) : Infinity;
  const stop = phone.stopAt !== undefined ? interpolate(frame, [stopAt, stopAt + 10], [0, 1], clamp) : 0;
  // While the phone rings, rings pulse out from the caller's picture.
  const ringing = frame >= callAt && frame < stopAt;
  const inner = { w: PHONE.width - PHONE.bezel * 2, h: PHONE.height - PHONE.bezel * 2 };
  // The alert sits under the clock, then moves up to make room for the call.
  const alertTop = interpolate(call, [0, 1], [350, 78]);
  return (
    <div
      style={{
        position: "absolute",
        left: PHONE.left,
        top: PHONE.top,
        width: PHONE.width,
        height: PHONE.height,
        borderRadius: 78,
        background: "#0c0d10",
        boxShadow: "0 40px 90px rgba(0,0,0,0.55), inset 0 0 0 3px #30333b",
        padding: PHONE.bezel,
        transform: phone.alert && frame >= alertAt && frame < alertAt + 18 ? `translateX(${Math.sin((frame - alertAt) * 2.2) * 3 * (1 - (frame - alertAt) / 18)}px)` : undefined,
      }}
    >
      <div
        style={{
          position: "relative",
          width: inner.w,
          height: inner.h,
          borderRadius: 66,
          overflow: "hidden",
          background: "linear-gradient(160deg, #22355c 0%, #2b2552 55%, #3b2246 100%)",
          fontFamily: FONT_BODY,
          color: COLORS.white,
        }}
      >
        <div style={{ position: "absolute", left: "50%", top: 18, width: 150, height: 40, marginLeft: -75, borderRadius: 20, background: "#000" }} />
        {/* Lock screen clock, which gives way to the caller. */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", opacity: 1 - call }}>
          <div style={{ fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>{phone.date}</div>
          <div style={{ fontWeight: 500, fontSize: 160, letterSpacing: -4, lineHeight: 1.05 }}>{phone.time}</div>
        </div>
        {phone.call ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", opacity: call, transform: `translateY(${(1 - call) * 30}px)` }}>
            <div style={{ position: "relative", width: 120, height: 120, margin: "0 auto" }}>
              {ringing
                ? [0, 1].map((k) => {
                    const p = (((frame - callAt) / 36 + k / 2) % 1 + 1) % 1;
                    return (
                      <div
                        key={k}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "50%",
                          border: "3px solid rgba(255,255,255,0.5)",
                          transform: `scale(${1 + p * 0.7})`,
                          opacity: 1 - p,
                        }}
                      />
                    );
                  })
                : null}
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <UserRound size={66} color="rgba(255,255,255,0.9)" strokeWidth={1.6} />
              </div>
            </div>
            <div style={{ marginTop: 16, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,0.78)" }}>{phone.call.label}</div>
            <div style={{ fontWeight: 700, fontSize: 54, letterSpacing: 1 }}>{phone.call.number}</div>
          </div>
        ) : null}
        {/* What the caller says, stacked between the caller and the buttons. */}
        <div style={{ position: "absolute", left: 30, right: 54, top: 600, display: "flex", flexDirection: "column", gap: 14 }}>
          {(phone.bubbles ?? []).map((b, i) => {
            const at = sec(b.at);
            const p = spring({ frame: frame - at, fps, config: { damping: 18, stiffness: 170 } });
            if (frame < at) return null;
            return (
              <div
                key={i}
                style={{
                  alignSelf: "flex-start",
                  padding: "14px 24px",
                  borderRadius: "28px 28px 28px 8px",
                  background: "rgba(255,255,255,0.95)",
                  color: "#1b2430",
                  fontWeight: 600,
                  fontSize: 31,
                  lineHeight: 1.3,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 16}px)`,
                }}
              >
                {b.text}
              </div>
            );
          })}
        </div>
        {phone.call ? (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", justifyContent: "space-around", opacity: call }}>
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: "50%",
                background: "#e5383b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${1 + stop * 0.12})`,
                boxShadow: stop ? `0 0 0 ${stop * 14}px rgba(229,56,59,0.25)` : undefined,
              }}
            >
              <PhoneOff size={48} color="#fff" strokeWidth={2.2} />
            </div>
            <div style={{ width: 104, height: 104, borderRadius: "50%", background: "#34c759", display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - stop }}>
              <Phone size={48} color="#fff" strokeWidth={2.2} />
            </div>
          </div>
        ) : null}
        {/* The bank alert: a generic app, not any real bank. */}
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            top: alertTop,
            padding: "20px 24px",
            borderRadius: 34,
            background: "rgba(245,246,250,0.95)",
            color: "#1b2430",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            opacity: frame >= alertAt ? alertIn : 0,
            transform: `translateY(${(1 - alertIn) * -60}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#1d3b5c", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Landmark size={30} color="#fff" strokeWidth={2} />
            </div>
            <div style={{ flex: 1, fontWeight: 700, fontSize: 28, color: "#5b6270" }}>{phone.alert.app}</div>
            <div style={{ fontWeight: 500, fontSize: 26, color: "#8a909c" }}>bây giờ</div>
          </div>
          <div style={{ marginTop: 10, fontWeight: 700, fontSize: 32 }}>{phone.alert.title}</div>
          <div style={{ fontWeight: 800, fontSize: 52, lineHeight: 1.15, color: "#14853b", fontVariantNumeric: "tabular-nums" }}>{phone.alert.amount}</div>
          <div style={{ fontWeight: 500, fontSize: 27, color: "#5b6270" }}>{phone.alert.body}</div>
        </div>
        {/* Declined: the screen dims. */}
        <div style={{ position: "absolute", inset: 0, background: "#05080f", opacity: stop * 0.55, pointerEvents: "none" }} />
      </div>
    </div>
  );
};

/** The notification hook: a headline over a drawn phone that receives money, then a call. */
const NotificationHook: React.FC<{ hook: Extract<Hook, { style: "notification" }> }> = ({ hook }) => {
  const { phone } = hook;
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 55% at 50% 62%, #1c3358 0%, #0b1527 70%, #081019 100%)" }} />
      <div style={{ position: "absolute", left: 90, right: 150, top: 222 }}>
        {hook.kicker ? (
          <Rise at={-15}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: COLORS.gold }}>{hook.kicker}</div>
          </Rise>
        ) : null}
        <div style={{ marginTop: 6 }}>
          {hook.lines.map((l, i) => (
            <Rise key={i} at={sec(l.at)}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1, color: COLORS.white, whiteSpace: "nowrap" }}>
                <Gold text={l.text} />
              </div>
            </Rise>
          ))}
        </div>
        <EnglishSwap lines={hook.english ?? []} />
      </div>
      <LockPhone phone={phone} />
      <Sfx at={sec(phone.alert.at)} name="buzz" volume={0.35} />
      <Sfx at={sec(phone.alert.at) + 2} name="pop" volume={0.12} />
      {phone.call ? <Sfx at={sec(phone.call.at)} name="ring" volume={0.22} seconds={2} /> : null}
      {phone.call && phone.stopAt !== undefined && phone.stopAt - phone.call.at > 2.2 ? (
        <Sfx at={sec(phone.call.at + 1.9)} name="ring" volume={0.18} seconds={Math.min(2, phone.stopAt - phone.call.at - 1.9)} />
      ) : null}
      {(phone.bubbles ?? []).map((b, i) => (
        <Sfx key={`b${i}`} at={sec(b.at)} name="tick" volume={0.12} />
      ))}
      {phone.stopAt !== undefined ? <Sfx at={sec(phone.stopAt)} name="tock" volume={0.25} /> : null}
      {hook.lines.map((l, i) => (l.at > 0 ? <Sfx key={`l${i}`} at={sec(l.at)} name="tick" volume={0.12} /> : null))}
    </>
  );
};

const POSTER = { left: 150, top: 560, width: 780, height: 960 };
/** The small-print band at the bottom of the poster, in poster pixels. */
const FINE = { top: 784, padX: 36, padY: 22, size: 20, line: 31 };
const LENS = { r: 220, zoom: 2.1 };

/** Poster coordinates of a point on the small print. */
const finePoint = (s: { line: number; x: number }) => ({
  x: FINE.padX + s.x,
  y: FINE.top + FINE.padY + s.line * FINE.line + FINE.line / 2,
});

/** One piece of the small print; a marked piece gets a gold highlighter swept under it. */
const FineSegment: React.FC<{ seg: { text: string; markAt?: number } }> = ({ seg }) => {
  const frame = useCurrentFrame();
  if (seg.markAt === undefined) return <span>{seg.text}</span>;
  const p = interpolate(frame, [sec(seg.markAt), sec(seg.markAt) + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <span
      style={{
        color: p > 0 ? `rgba(255,255,255,${0.62 + p * 0.38})` : undefined,
        fontWeight: p > 0.5 ? 700 : 500,
        backgroundImage: "linear-gradient(transparent 52%, rgba(245,196,0,0.62) 52%, rgba(245,196,0,0.62) 92%, transparent 92%)",
        backgroundRepeat: "no-repeat",
        backgroundSize: `${p * 100}% 100%`,
      }}
    >
      {seg.text}
    </span>
  );
};

/** The poster itself, in its own pixels; drawn twice: on the page and inside the lens. */
const PosterArt: React.FC<{ poster: FinePrintPoster; shineAt: number }> = ({ poster, shineAt }) => {
  const frame = useCurrentFrame();
  const shine = interpolate(frame, [sec(shineAt), sec(shineAt) + 30], [-0.5, 1.5], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: POSTER.width,
        height: POSTER.height,
        borderRadius: 36,
        overflow: "hidden",
        background: "radial-gradient(ellipse 95% 62% at 50% 32%, #d8262e 0%, #a8131b 55%, #74090f 100%)",
        boxShadow: "inset 0 0 0 4px rgba(245,196,0,0.9), inset 0 0 0 14px rgba(245,196,0,0.14)",
        fontFamily: FONT_BODY,
      }}
    >
      {/* A faint pattern of rings, like Tết wrapping paper. */}
      <svg width={POSTER.width} height={POSTER.height} style={{ position: "absolute", left: 0, top: 0, opacity: 0.1 }}>
        {Array.from({ length: 7 }).flatMap((_, r) =>
          Array.from({ length: 6 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={60 + c * 132 + (r % 2) * 66} cy={70 + r * 118} r={34} fill="none" stroke="#f5c400" strokeWidth={3} />
          )),
        )}
      </svg>
      <div style={{ position: "absolute", left: 40, top: 40, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 54, height: 54, borderRadius: 27, background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Landmark size={30} color="#fff" strokeWidth={2} />
        </div>
        <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: 4, color: "rgba(255,255,255,0.88)" }}>NGÂN HÀNG</div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 38,
          top: 46,
          padding: "9px 20px",
          borderRadius: 999,
          background: COLORS.gold,
          color: "#74090f",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: 2,
        }}
      >
        {poster.ribbon}
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 150, textAlign: "center" }}>
        <div style={{ fontWeight: 800, fontSize: 56, letterSpacing: 3, color: "#fff" }}>{poster.lead}</div>
        <div style={{ fontWeight: 900, fontSize: 84, lineHeight: 1.08, color: COLORS.gold, marginTop: 4 }}>{poster.prize}</div>
        <div style={{ position: "relative", display: "inline-flex", alignItems: "flex-end", marginTop: 6 }}>
          <span
            style={{
              fontWeight: 900,
              fontSize: 230,
              lineHeight: 1.02,
              letterSpacing: -4,
              backgroundImage: "linear-gradient(180deg, #fff7c4 0%, #ffd53d 46%, #d99a00 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 8px 0 rgba(80,0,0,0.35))",
            }}
          >
            {poster.value}
          </span>
          {poster.unit ? (
            <span style={{ fontWeight: 800, fontSize: 46, color: COLORS.gold, marginLeft: 16, marginBottom: 44 }}>{poster.unit}</span>
          ) : null}
          {/* One slow shine across the prize. */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", mixBlendMode: "overlay" }}>
            <div
              style={{
                position: "absolute",
                top: -30,
                bottom: -30,
                width: 120,
                left: `${shine * 100}%`,
                transform: "skewX(-20deg)",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)",
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 640, display: "flex", justifyContent: "center", gap: 16 }}>
        {poster.perks.map((perk, i) => {
          const Icon = ICONS[perk.icon];
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
                border: "2px solid rgba(245,196,0,0.5)",
                color: "#fff",
                fontWeight: 700,
                fontSize: 26,
                whiteSpace: "nowrap",
              }}
            >
              <Icon size={30} color={COLORS.gold} strokeWidth={2.2} />
              {perk.text}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: FINE.top,
          bottom: 0,
          padding: `${FINE.padY}px ${FINE.padX}px`,
          background: "rgba(40,0,4,0.38)",
        }}
      >
        {poster.fine.map((line, i) => (
          <div
            key={i}
            style={{ height: FINE.line, lineHeight: `${FINE.line}px`, whiteSpace: "nowrap", fontWeight: 500, fontSize: FINE.size, color: "rgba(255,255,255,0.62)" }}
          >
            {line.map((seg, j) => (
              <FineSegment key={j} seg={seg} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * The deposit poster with its magnifying glass: the lens slides in from the bottom right to the
 * first stop, then glides from stop to stop; inside it the poster is drawn again, larger, so the
 * small print becomes readable. The top of the poster dims while the lens is out.
 */
const PosterWithLens: React.FC<{ poster: FinePrintPoster; shineAt: number; total: number }> = ({ poster, shineAt, total }) => {
  const frame = useCurrentFrame();
  const stops = poster.stops;
  const first = sec(stops[0].at) - 14;
  const enter = spring({ frame: frame - first, fps, config: { damping: 20, stiffness: 110 } });
  const start = { x: POSTER.width + 120, y: POSTER.height + 260 };
  let p = finePoint(stops[0]);
  let x = start.x + (p.x - start.x) * enter;
  let y = start.y + (p.y - start.y) * enter;
  for (let i = 1; i < stops.length; i++) {
    const from = finePoint(stops[i - 1]);
    p = finePoint(stops[i]);
    const t = interpolate(frame, [sec(stops[i].at) - 12, sec(stops[i].at)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    x += (p.x - from.x) * t;
    y += (p.y - from.y) * t;
  }
  const dim = interpolate(frame, [first, first + 14], [0, 1], clamp);
  // A slow push in over the whole hook keeps the still poster alive.
  const push = interpolate(frame, [0, total], [1, 1.035], clamp);
  const { r, zoom } = LENS;
  return (
    <div
      style={{
        position: "absolute",
        left: POSTER.left,
        top: POSTER.top,
        width: POSTER.width,
        height: POSTER.height,
        transform: `scale(${push})`,
        transformOrigin: "50% 100%",
      }}
    >
      <div style={{ position: "absolute", inset: 0, borderRadius: 36, boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }} />
      <PosterArt poster={poster} shineAt={shineAt} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: FINE.top,
          borderRadius: "36px 36px 0 0",
          background: "rgba(8,12,24,0.5)",
          opacity: dim,
        }}
      />
      {frame >= first ? (
        <>
          {/* The handle, behind the lens, towards the bottom right. */}
          <div
            style={{
              position: "absolute",
              left: x + r * 0.62,
              top: y + r * 0.62,
              width: 170,
              height: 38,
              borderRadius: 19,
              background: "linear-gradient(180deg, #3a2a12, #1c140a)",
              boxShadow: "inset 0 0 0 3px rgba(245,196,0,0.55), 0 10px 24px rgba(0,0,0,0.5)",
              transform: "rotate(45deg)",
              transformOrigin: "0% 50%",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: x - r,
              top: y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              overflow: "hidden",
              background: "#74090f",
              boxShadow: "0 0 0 10px #d9dde6, 0 0 0 13px rgba(245,196,0,0.9), 0 24px 50px rgba(0,0,0,0.55)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: r - x * zoom,
                top: r - y * zoom,
                width: POSTER.width,
                height: POSTER.height,
                transform: `scale(${zoom})`,
                transformOrigin: "0 0",
              }}
            >
              <PosterArt poster={poster} shineAt={shineAt} />
            </div>
            {/* Glass: a soft reflection at the top left. */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background: "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 32%, transparent 55%)",
                boxShadow: "inset 0 0 30px rgba(0,0,0,0.35)",
              }}
            />
          </div>
        </>
      ) : null}
    </div>
  );
};

const FinePrintHook: React.FC<{ hook: Extract<Hook, { style: "fineprint" }>; total: number }> = ({ hook, total }) => {
  const { poster } = hook;
  const marks = poster.fine.flat().filter((s) => s.markAt !== undefined);
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 55% at 50% 64%, #2a1d3c 0%, #120f22 62%, #090814 100%)" }} />
      <div style={{ position: "absolute", left: 90, right: 150, top: 222 }}>
        {hook.kicker ? (
          <Rise at={-15}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: COLORS.gold }}>{hook.kicker}</div>
          </Rise>
        ) : null}
        <div style={{ marginTop: 6 }}>
          {hook.lines.map((l, i) => (
            <Rise key={i} at={sec(l.at)}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1, color: COLORS.white, whiteSpace: "nowrap" }}>
                <Gold text={l.text} />
              </div>
            </Rise>
          ))}
        </div>
        <EnglishSwap lines={hook.english ?? []} />
      </div>
      <PosterWithLens poster={poster} shineAt={hook.english?.[0]?.at ?? 0.3} total={total} />
      <Sfx at={sec(poster.stops[0].at) - 14} name="whoosh" volume={0.1} />
      {marks.map((m, i) => (
        <Sfx key={`m${i}`} at={sec(m.markAt as number)} name="tick" volume={0.14} />
      ))}
      {hook.lines.map((l, i) => (l.at > 0 ? <Sfx key={`l${i}`} at={sec(l.at)} name="tock" volume={0.16} /> : null))}
    </>
  );
};

const GLASS = { left: 290, top: 1040, width: 320, height: 470 };

/** A drawn glass of an unbranded fizzy drink: ice, a striped straw, rising bubbles, condensation. */
const SodaGlass: React.FC<{ jolt: number }> = ({ jolt }) => {
  const frame = useCurrentFrame();
  const { width: w, height: h } = GLASS;
  // The glass: wider at the rim than at the base.
  const rimY = 46;
  const baseY = h - 26;
  const inner = `M 28 ${rimY} L ${w - 28} ${rimY} L ${w - 52} ${baseY - 18} Q ${w - 56} ${baseY} ${w - 78} ${baseY} L 78 ${baseY} Q 56 ${baseY} 52 ${baseY - 18} Z`;
  const level = 128;
  const bubbles = Array.from({ length: 22 }).map((_, i) => {
    const speed = 2.2 + rand(i + 3) * 2.8;
    const span = baseY - level - 20;
    const y = baseY - 14 - ((frame * speed + rand(i + 40) * span) % span);
    const x = 70 + rand(i + 7) * (w - 140) + Math.sin((frame + i * 9) / 7) * 3;
    return { x, y, r: 2.2 + rand(i + 13) * 3.6 };
  });
  const drops = Array.from({ length: 14 }).map((_, i) => ({
    x: 44 + rand(i + 60) * (w - 88),
    y: level + 20 + rand(i + 80) * (baseY - level - 60),
    r: 2.4 + rand(i + 90) * 3,
  }));
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", left: GLASS.left, top: GLASS.top + jolt, overflow: "visible" }}
    >
      <defs>
        <linearGradient id="soda-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8541c" />
          <stop offset="0.45" stopColor="#6b2c0c" />
          <stop offset="1" stopColor="#2e1005" />
        </linearGradient>
        <linearGradient id="soda-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.35" />
          <stop offset="0.3" stopColor="#000" stopOpacity="0" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="soda-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.82" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.22" />
        </linearGradient>
        <pattern id="soda-straw" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="26" height="26" fill="#f4f4f4" />
          <rect width="13" height="26" fill="#d7262e" />
        </pattern>
        <clipPath id="soda-inside">
          <path d={inner} />
        </clipPath>
      </defs>
      <ellipse cx={w / 2} cy={baseY + 8} rx={w * 0.46} ry={16} fill="#000" opacity={0.5} />
      {/* The straw, behind the front of the glass. */}
      <g transform={`rotate(14 ${w * 0.62} ${rimY})`}>
        <rect x={w * 0.62} y={-70} width={26} height={360} rx={8} fill="url(#soda-straw)" />
      </g>
      <g clipPath="url(#soda-inside)">
        <rect x={0} y={0} width={w} height={h} fill="url(#soda-glass)" />
        <rect x={0} y={level} width={w} height={h - level} fill="url(#soda-liquid)" />
        <rect x={0} y={level} width={w} height={h - level} fill="url(#soda-shade)" />
        <ellipse cx={w / 2} cy={level} rx={w / 2 - 34} ry={11} fill="#c98a4f" opacity={0.85} />
        {bubbles.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="#fff" opacity={0.5} />
        ))}
        {[
          { x: 70, y: level - 34, s: 74, r: -12 },
          { x: 150, y: level - 22, s: 68, r: 9 },
          { x: 104, y: level + 18, s: 62, r: 24 },
        ].map((c, i) => (
          <rect
            key={i}
            x={c.x}
            y={c.y}
            width={c.s}
            height={c.s}
            rx={14}
            transform={`rotate(${c.r} ${c.x + c.s / 2} ${c.y + c.s / 2})`}
            fill="#fff"
            fillOpacity={0.3}
            stroke="#fff"
            strokeOpacity={0.7}
            strokeWidth={3}
          />
        ))}
      </g>
      {drops.map((d, i) => (
        <ellipse key={i} cx={d.x} cy={d.y} rx={d.r * 0.8} ry={d.r} fill="#fff" opacity={0.45} />
      ))}
      <path d={inner} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={5} />
      <ellipse cx={w / 2} cy={rimY} rx={w / 2 - 28} ry={13} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={5} />
      <rect x={46} y={rimY + 30} width={14} height={baseY - rimY - 80} rx={7} fill="#fff" opacity={0.35} />
    </svg>
  );
};

/** A round yellow price sticker: a small word over a big value. */
const PriceSticker: React.FC<{ top: string; value: string; at: number; pulseAt?: number }> = ({ top, value, at, pulseAt }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const slap = spring({ frame: frame - at, fps, config: { damping: 13, stiffness: 260, mass: 0.6 } });
  const pulse =
    pulseAt !== undefined && frame >= pulseAt
      ? 1 + 0.12 * Math.sin(Math.min(1, (frame - pulseAt) / 10) * Math.PI)
      : 1;
  const size = 270;
  return (
    <div
      style={{
        position: "absolute",
        left: GLASS.left + GLASS.width - 120,
        top: GLASS.top - 40,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "radial-gradient(circle at 35% 30%, #ffe680 0%, #f5c400 55%, #e0a800 100%)",
        boxShadow: "0 0 0 7px #fff, 0 18px 40px rgba(0,0,0,0.55)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `rotate(-10deg) scale(${interpolate(slap, [0, 1], [2.3, 1]) * pulse})`,
        opacity: interpolate(frame - at, [0, 3], [0, 1], clamp),
        fontFamily: FONT_BODY,
      }}
    >
      <div style={{ position: "absolute", inset: 14, borderRadius: "50%", border: "4px dashed rgba(122,10,16,0.45)" }} />
      <div style={{ fontWeight: 900, fontSize: 40, letterSpacing: 3, color: COLORS.navyDeep, lineHeight: 1 }}>{top}</div>
      <div style={{ fontWeight: 900, fontSize: 128, letterSpacing: -4, color: COLORS.red, lineHeight: 1 }}>{value}</div>
    </div>
  );
};

/** English lines that replace each other, centred under the headline. */
const CenterSwap: React.FC<{ lines: { text: string; at: number }[]; hideFrom?: number }> = ({ lines, hideFrom }) => {
  const frame = useCurrentFrame();
  const hide = hideFrom !== undefined ? interpolate(frame, [hideFrom - 4, hideFrom], [1, 0], clamp) : 1;
  return (
    <div style={{ position: "relative", height: 60, marginTop: 22, opacity: hide }}>
      {lines.map((e, i) => {
        const from = sec(e.at);
        const fadeIn = interpolate(frame, [from, from + 6], [0, 1], clamp);
        const next = lines[i + 1];
        const o = next ? fadeIn * interpolate(frame, [sec(next.at) - 4, sec(next.at)], [1, 0], clamp) : fadeIn;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              textAlign: "center",
              whiteSpace: "nowrap",
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontStyle: "italic",
              fontSize: 46,
              color: COLORS.gold,
              textShadow: outline(3),
              opacity: o,
            }}
          >
            {e.text}
          </div>
        );
      })}
    </div>
  );
};

/** One full-bleed photo that creeps closer, darkened top and bottom for big type. */
const FullPhoto: React.FC<{ shot: HookShot; total: number }> = ({ shot, total }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, total], [1.06, 1.16]);
  return (
    <>
      <AbsoluteFill style={{ background: COLORS.navyDeep }} />
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Media
          src={shot.src}
          clipFrom={shot.clipFrom}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: shot.focus ?? "50% 50%",
            transform: `scale(${drift})`,
            transformOrigin: shot.focus ?? "50% 50%",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(rgba(6,10,22,0.72) 0%, rgba(6,10,22,0.45) 30%, rgba(6,10,22,0.3) 50%, rgba(6,10,22,0.55) 70%, rgba(6,10,22,0.85) 100%)",
          }}
        />
      </AbsoluteFill>
    </>
  );
};

/**
 * The big-type block at the top of a hook: a red kicker, the headline in large uppercase words
 * (a "\n" keeps a highlighted phrase on one line), then English lines that a question replaces.
 */
const BigHeadline: React.FC<{
  kicker: string;
  headline: string;
  size: number;
  english?: { text: string; at: number }[];
  question?: { text: string; at: number };
}> = ({ kicker, headline, size, english, question }) => {
  const frame = useCurrentFrame();
  const questionAt = question ? sec(question.at) : undefined;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 290, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Kicker text={kicker} style={{ transform: "rotate(-2deg)" }} />
      <div style={{ marginTop: 26 }}>
        {headline.split("\n").map((line, i) => (
          <Caption key={i} text={line} size={size} style={{ marginTop: i ? 10 : 0 }} />
        ))}
      </div>
      {question && questionAt !== undefined ? (
        <div style={{ position: "relative", width: "100%" }}>
          <CenterSwap lines={english ?? []} hideFrom={questionAt} />
          {frame >= questionAt ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 6 }}>
              <Caption text={question.text} size={78} start={questionAt} />
            </div>
          ) : null}
        </div>
      ) : (
        <CenterSwap lines={english ?? []} />
      )}
    </div>
  );
};

const StickerHook: React.FC<{ hook: Extract<Hook, { style: "sticker" }>; total: number }> = ({ hook, total }) => {
  const frame = useCurrentFrame();
  const at = sec(hook.sticker.at);
  // The glass dips a little as the sticker hits it.
  const jolt = frame >= at ? 10 * Math.exp(-(frame - at) / 4) * Math.sin(((frame - at) / 3) * Math.PI) : 0;
  const questionAt = hook.question ? sec(hook.question.at) : undefined;
  return (
    <>
      <FullPhoto shot={hook.shots[0]} total={total} />
      <BigHeadline kicker={hook.kicker} headline={hook.headline} size={108} english={hook.english} question={hook.question} />
      <SodaGlass jolt={jolt} />
      <PriceSticker top={hook.sticker.top} value={hook.sticker.value} at={at} pulseAt={hook.sticker.pulseAt !== undefined ? sec(hook.sticker.pulseAt) : undefined} />
      <Sfx at={at} name="snap" volume={0.45} />
      <Sfx at={at} name="boom" volume={0.18} />
      {hook.sticker.pulseAt !== undefined ? <Sfx at={sec(hook.sticker.pulseAt)} name="tick" volume={0.2} /> : null}
      {questionAt !== undefined ? <Sfx at={questionAt} name="pop" volume={0.25} /> : null}
    </>
  );
};

/** Where the written-out number sits: centred, clear of TikTok's right-hand buttons. */
const WALL = { top: 930, digit: 140, step: 3 };

/**
 * A huge number in giant digits, one row per line. Digits other than zero (and the dots) show
 * from the start and every zero waits as a faint outline, so the size of the number reads at
 * once; each zero then lights up gold `WALL.step` frames after the one before, with a click.
 * Then a red badge slaps onto the corner to count them.
 */
const ZeroWall: React.FC<{ rows: string[]; unit: string; at: number; badge?: { text: string; at: number } }> = ({
  rows,
  unit,
  at,
  badge,
}) => {
  const frame = useCurrentFrame();
  let zero = 0;
  const ticks: number[] = [];
  const lines = rows.map((row) =>
    [...row].map((ch) => {
      if (ch !== "0") return { ch, from: -1 };
      const from = at + zero++ * WALL.step;
      ticks.push(from);
      return { ch, from };
    }),
  );
  const done = ticks.length ? ticks[ticks.length - 1] + 6 : at;
  // The panel glows once the last zero is in.
  const glow = interpolate(frame, [done, done + 8], [0, 1], clamp);
  const badgeAt = badge ? sec(badge.at) : undefined;
  const slap = badgeAt !== undefined && frame >= badgeAt
    ? spring({ frame: frame - badgeAt, fps, config: { damping: 12, stiffness: 260, mass: 0.6 } })
    : 0;
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: WALL.top, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            position: "relative",
            padding: "24px 50px 20px",
            borderRadius: 40,
            background: "rgba(6,10,22,0.62)",
            border: `4px solid rgba(245,196,0,${0.45 + 0.55 * glow})`,
            boxShadow: `0 24px 60px rgba(0,0,0,0.55), 0 0 ${60 * glow}px rgba(245,196,0,${0.35 * glow})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {lines.map((line, r) => (
            <div key={r} style={{ display: "flex", fontFamily: FONT_BODY, fontWeight: 900, fontSize: WALL.digit, lineHeight: 1.08, letterSpacing: -2 }}>
              {line.map((d, i) => {
                if (d.from < 0)
                  return (
                    <span key={i} style={{ color: COLORS.white, textShadow: outline(4) }}>
                      {d.ch}
                    </span>
                  );
                const shown = frame >= d.from;
                if (!shown)
                  return (
                    <span key={i} style={{ display: "inline-block", color: "transparent", WebkitTextStroke: "3px rgba(255,255,255,0.32)" }}>
                      {d.ch}
                    </span>
                  );
                const pop = spring({ frame: frame - d.from, fps, config: { damping: 12, stiffness: 360, mass: 0.45 } });
                return (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      color: COLORS.gold,
                      textShadow: outline(4),
                      transform: `scale(${interpolate(pop, [0, 1], [1.45, 1])}) rotate(${interpolate(pop, [0, 1], [rand(d.from) * 16 - 8, 0])}deg)`,
                    }}
                  >
                    {d.ch}
                  </span>
                );
              })}
            </div>
          ))}
          <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontWeight: 900, fontSize: 44, letterSpacing: 10, color: COLORS.white, textShadow: outline(3) }}>
            {unit}
          </div>
          {badgeAt !== undefined && frame >= badgeAt ? (
            <div
              style={{
                position: "absolute",
                right: 6,
                top: -50,
                padding: "10px 26px",
                borderRadius: 18,
                background: COLORS.red,
                boxShadow: "0 0 0 5px #fff, 0 16px 36px rgba(0,0,0,0.55)",
                fontFamily: FONT_BODY,
                fontWeight: 900,
                fontSize: 58,
                lineHeight: 1.1,
                color: COLORS.white,
                whiteSpace: "nowrap",
                transform: `rotate(8deg) scale(${interpolate(slap, [0, 1], [2.2, 1])})`,
                opacity: interpolate(frame - badgeAt, [0, 3], [0, 1], clamp),
              }}
            >
              {badge!.text}
            </div>
          ) : null}
        </div>
      </div>
      {ticks.map((t, i) => (
        <Sfx key={i} at={t} name="tick" volume={0.13} seconds={0.4} />
      ))}
      {badgeAt !== undefined ? (
        <>
          <Sfx at={badgeAt} name="snap" volume={0.45} />
          <Sfx at={badgeAt} name="boom" volume={0.18} />
        </>
      ) : null}
    </>
  );
};

const ZerosHook: React.FC<{ hook: Extract<Hook, { style: "zeros" }>; total: number }> = ({ hook, total }) => {
  const questionAt = hook.question ? sec(hook.question.at) : undefined;
  return (
    <>
      <FullPhoto shot={hook.shots[0]} total={total} />
      <BigHeadline kicker={hook.kicker} headline={hook.headline} size={100} english={hook.english} question={hook.question} />
      <ZeroWall rows={hook.zeros.rows} unit={hook.zeros.unit} at={sec(hook.zeros.at)} badge={hook.zeros.badge} />
      {questionAt !== undefined ? <Sfx at={questionAt} name="pop" volume={0.25} /> : null}
    </>
  );
};

/** A padlock drawn in SVG: the shackle drops shut as `shut` goes from 0 to 1. */
const Padlock: React.FC<{ size: number; shut: number }> = ({ size, shut }) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 200 230">
    <path
      d="M50 112 V72 a50 50 0 0 1 100 0 V112"
      fill="none"
      stroke="#e8edf6"
      strokeWidth={22}
      strokeLinecap="round"
      transform={`translate(0 ${(1 - shut) * -34})`}
    />
    <rect x={18} y={100} width={164} height={124} rx={26} fill="#f5c400" />
    <rect x={18} y={100} width={164} height={30} rx={14} fill="rgba(255,255,255,0.28)" />
    <circle cx={100} cy={152} r={17} fill="#0a1428" />
    <rect x={92} y={160} width={16} height={36} rx={6} fill="#0a1428" />
  </svg>
);

/**
 * The whole screen is a banking app about to send a large amount. A fingertip taps the button at
 * `tapAt` (it shows a spinner), at `lockAt` the app blurs and darkens and a padlock slams shut
 * with a jolt and a buzz, and at `textAt` the headline pops in word by word over the lock.
 */
const HoldHook: React.FC<{ hook: Extract<Hook, { style: "hold" }>; total: number }> = ({ hook }) => {
  const frame = useCurrentFrame();
  const p = hook.phone;
  const tap = sec(p.tapAt);
  const lock = sec(p.lockAt);
  const textAt = sec(hook.textAt);
  // The fingertip comes down onto the button just before the tap.
  const touch = interpolate(frame, [tap - 8, tap], [0, 1], clamp);
  const lifted = frame > tap + 6 ? interpolate(frame, [tap + 6, tap + 12], [1, 0], clamp) : 1;
  const press = frame >= tap ? interpolate(frame - tap, [0, 3, 8], [1, 0.95, 1], clamp) : 1;
  const ripple = frame >= tap ? interpolate(frame - tap, [0, 16], [0, 1], clamp) : 0;
  const busy = frame >= tap + 3 && frame < lock;
  // The lock: the app goes dark and soft, the padlock lands and its shackle drops.
  const dark = interpolate(frame, [lock, lock + 5], [0, 1], clamp);
  const land = frame >= lock ? spring({ frame: frame - lock, fps, config: { damping: 11, stiffness: 300, mass: 0.6 } }) : 0;
  const shut = interpolate(frame, [lock + 5, lock + 9], [0, 1], clamp);
  const jolt = frame >= lock + 8 ? 14 * kickAfter(frame - lock - 8, 8) * (frame % 2 ? 1 : -1) : 0;
  const glow = frame >= lock + 9 ? 0.5 + 0.5 * Math.sin((frame - lock) / 5) : 0;
  const card: React.CSSProperties = {
    position: "absolute",
    left: 70,
    right: 70,
    background: COLORS.white,
    borderRadius: 40,
    boxShadow: "0 18px 40px rgba(10,20,40,0.12)",
  };
  return (
    <AbsoluteFill style={{ transform: `translateX(${jolt}px)` }}>
      <AbsoluteFill style={{ background: "#eef1f7", fontFamily: FONT_BODY, filter: dark ? `blur(${dark * 7}px)` : undefined }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 300, background: `linear-gradient(180deg, #0a1428 0%, ${COLORS.navyDeep} 100%)` }}>
          {/* The phone's status bar. */}
          <div style={{ position: "absolute", left: 70, top: 30, fontSize: 34, fontWeight: 800, color: COLORS.white }}>9:41</div>
          <div style={{ position: "absolute", right: 70, top: 36, display: "flex", alignItems: "flex-end", gap: 6 }}>
            {[12, 18, 24, 30].map((h) => (
              <div key={h} style={{ width: 8, height: h, borderRadius: 2, background: COLORS.white }} />
            ))}
            <div style={{ marginLeft: 16, width: 52, height: 26, borderRadius: 7, border: "3px solid #fff", padding: 3 }}>
              <div style={{ width: "78%", height: "100%", borderRadius: 3, background: "#3ddc84" }} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 76, top: 196, fontSize: 64, fontWeight: 700, color: "rgba(255,255,255,0.8)", lineHeight: 1 }}>‹</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 204, textAlign: "center", fontSize: 50, fontWeight: 800, color: COLORS.white }}>{p.title}</div>
        </div>
        {p.from ? (
          <div style={{ ...card, top: 330, height: 150, padding: "26px 50px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2, color: "#6b7385" }}>{p.from.label}</div>
            <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 30 }}>
              <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: 2, color: COLORS.navyDeep }}>{p.from.account}</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: "#1f8a4c" }}>{p.from.balance}</span>
            </div>
          </div>
        ) : null}
        <div style={{ ...card, top: 510, height: 210, display: "flex", alignItems: "center", padding: "0 50px", gap: 34 }}>
          <div
            style={{
              width: 124,
              height: 124,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #ff9a62 0%, #e8484f 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: COLORS.white,
              fontSize: 50,
              fontWeight: 900,
            }}
          >
            {p.to
              .split(" ")
              .filter(Boolean)
              .slice(-2)
              .map((w) => w[0])
              .join("")}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2, color: "#6b7385" }}>{p.toLabel}</span>
              {p.badge ? (
                <span style={{ padding: "4px 14px", borderRadius: 12, background: "#fff1d6", color: "#c26a00", fontSize: 26, fontWeight: 800 }}>{p.badge}</span>
              ) : null}
            </div>
            <div style={{ marginTop: 8, fontSize: 48, fontWeight: 900, color: COLORS.navyDeep, letterSpacing: 1 }}>{p.to}</div>
            <div style={{ marginTop: 4, fontSize: 32, fontWeight: 700, letterSpacing: 1, color: "#6b7385" }}>{p.account}</div>
          </div>
        </div>
        <div style={{ ...card, top: 750, height: 330, padding: "38px 50px 0" }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2, color: "#6b7385" }}>{p.amountLabel}</div>
          <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 18, color: COLORS.navyDeep, whiteSpace: "nowrap" }}>
            <span style={{ fontSize: 104, fontWeight: 900, letterSpacing: -3, lineHeight: 1 }}>{p.amount}</span>
            <span style={{ fontSize: 60, fontWeight: 800 }}>{p.unit}</span>
          </div>
          <div style={{ marginTop: 22, height: 4, borderRadius: 2, background: "#1d6fe8" }} />
          {p.words ? <div style={{ marginTop: 22, fontSize: 34, fontWeight: 600, fontStyle: "italic", color: "#6b7385" }}>{p.words}</div> : null}
        </div>
        {p.rows?.length ? (
          <div style={{ ...card, top: 1110, height: 180, padding: "0 50px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
            {p.rows.map((r) => (
              <div key={r.label} style={{ display: "flex", alignItems: "baseline", fontSize: 36 }}>
                <span style={{ width: 230, fontWeight: 700, color: "#6b7385" }}>{r.label}</span>
                <span style={{ fontWeight: 800, color: COLORS.navyDeep }}>{r.value}</span>
              </div>
            ))}
          </div>
        ) : null}
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            top: 1330,
            height: 170,
            borderRadius: 44,
            background: "#1d6fe8",
            boxShadow: "0 18px 36px rgba(29,111,232,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            color: COLORS.white,
            fontSize: 62,
            fontWeight: 900,
            letterSpacing: 4,
            transform: `scale(${press})`,
            overflow: "hidden",
          }}
        >
          {busy ? (
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                border: "9px solid rgba(255,255,255,0.35)",
                borderTopColor: COLORS.white,
                transform: `rotate(${(frame - tap) * 40}deg)`,
              }}
            />
          ) : (
            p.button
          )}
          {ripple > 0 && ripple < 1 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 80 + 900 * ripple,
                height: 80 + 900 * ripple,
                marginLeft: -(40 + 450 * ripple),
                marginTop: -(40 + 450 * ripple),
                borderRadius: "50%",
                background: `rgba(255,255,255,${0.4 * (1 - ripple)})`,
              }}
            />
          ) : null}
        </div>
        {/* The fingertip. */}
        {touch > 0 && lifted > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 540 - 70,
              top: 1415 - 70,
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.55)",
              border: "6px solid rgba(255,255,255,0.9)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
              opacity: touch * lifted,
              transform: `scale(${interpolate(touch, [0, 1], [1.6, 1]) * (frame >= tap && frame < tap + 6 ? 0.88 : 1)})`,
            }}
          />
        ) : null}
      </AbsoluteFill>
      {dark > 0 ? (
        <AbsoluteFill style={{ background: `rgba(6,10,22,${0.86 * dark})` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center" }}>
            <div
              style={{
                position: "relative",
                transform: `scale(${interpolate(land, [0, 1], [2.4, 1])})`,
                opacity: interpolate(frame - lock, [0, 3], [0, 1], clamp),
                filter: `drop-shadow(0 0 ${30 + 40 * glow}px rgba(245,196,0,${0.35 + 0.3 * glow}))`,
              }}
            >
              <Padlock size={300} shut={shut} />
            </div>
          </div>
          {frame >= textAt ? (
            <div style={{ position: "absolute", left: 60, right: 60, top: 930 }}>
              {hook.headline.split("\n").map((line, i) => (
                <Caption key={i} text={line} size={100} start={textAt + i * 6} perWord={3} style={{ marginTop: i ? 14 : 0 }} />
              ))}
            </div>
          ) : null}
        </AbsoluteFill>
      ) : null}
      <Sfx at={tap} name="pop" volume={0.35} />
      <Sfx at={lock} name="snap" volume={0.5} />
      <Sfx at={lock} name="boom" volume={0.2} />
      <Sfx at={lock + 2} name="buzz" volume={0.25} seconds={0.8} />
      <Sfx at={textAt} name="pop" volume={0.25} />
    </AbsoluteFill>
  );
};

const RAD = Math.PI / 180;
type Vec3 = [number, number, number];
const toVec = (lat: number, lon: number): Vec3 => [
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
];
const vecsOf = (flat: number[]) => Array.from({ length: flat.length / 2 }, (_, i) => toVec(flat[2 * i], flat[2 * i + 1]));
const LAND_VECS = vecsOf(LAND_DOTS);
const VIETNAM_VECS = vecsOf([...VIETNAM_DOTS, ...VIETNAM_ISLANDS]);

/** A point on the unit sphere seen from straight above (lat0, lon0): x right, y up, z towards us. */
const viewOf = (v: Vec3, lat0: number, lon0: number) => {
  const cl = Math.cos(lon0 * RAD);
  const sl = Math.sin(lon0 * RAD);
  const x1 = v[0] * cl + v[1] * sl;
  const y1 = -v[0] * sl + v[1] * cl;
  const ct = Math.cos(lat0 * RAD);
  const st = Math.sin(lat0 * RAD);
  return { x: y1, y: -x1 * st + v[2] * ct, z: x1 * ct + v[2] * st };
};

/** One SVG path of small round dots, smaller towards the rim of the globe. */
const dotPath = (vecs: Vec3[], lat0: number, lon0: number, cx: number, cy: number, R: number, r0: number, minZ: number, maxZ: number) => {
  let d = "";
  for (const v of vecs) {
    const p = viewOf(v, lat0, lon0);
    if (p.z <= minZ || p.z > maxZ) continue;
    const r = r0 * (0.35 + 0.65 * p.z);
    const X = cx + R * p.x;
    const Y = cy - R * p.y;
    d += `M${(X - r).toFixed(1)} ${Y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`;
  }
  return d;
};

/** A point `t` of the way along the great circle from a to b, lifted off the globe by `lift`. */
const arcPoint = (a: Vec3, b: Vec3, t: number, lift: number): Vec3 => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(dot);
  const s = Math.sin(w) || 1;
  const ka = Math.sin((1 - t) * w) / s;
  const kb = Math.sin(t * w) / s;
  const h = 1 + lift * Math.sin(Math.PI * t);
  return [(ka * a[0] + kb * b[0]) * h, (ka * a[1] + kb * b[1]) * h, (ka * a[2] + kb * b[2]) * h];
};

/** A red Tết envelope with a gold flap and seal, centred on (0, 0). */
const Envelope: React.FC<{ w: number }> = ({ w }) => {
  const h = w * 0.68;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.08} fill="#d6202a" stroke="#ffcd3c" strokeWidth={w * 0.05} />
      <path d={`M${-w / 2 + 2} ${-h / 2 + 2} L0 ${h * 0.08} L${w / 2 - 2} ${-h / 2 + 2}`} fill="none" stroke="#ffcd3c" strokeWidth={w * 0.05} strokeLinejoin="round" />
      <circle cx={0} cy={h * 0.1} r={w * 0.12} fill="#ffcd3c" />
    </g>
  );
};

/**
 * A dotted globe on a night sky turns towards home. Envelopes fly in along glowing arcs, each
 * leaving a gold trail and landing with a ring and a chime; home glows brighter with every one.
 * The kicker and the headline sit above the globe.
 */
type GlobePlacement = { cy: number; r: [number, number]; labelY: [number, number] };
const GLOBE_HOOK: GlobePlacement = { cy: 1200, r: [495, 530], labelY: [700, 1560] };

const GlobeHook: React.FC<{
  hook: Extract<Hook, { style: "globe" }>;
  total: number;
  /** Only the globe, the flights and the labels: no kicker or headline. */
  bare?: boolean;
  place?: GlobePlacement;
}> = ({ hook, total, bare, place = GLOBE_HOOK }) => {
  const frame = useCurrentFrame();
  const t = frame / Math.max(1, total);
  const lon0 = interpolate(t, [0, 1], [hook.spin.from, hook.spin.to]);
  const lat0 = hook.spin.lat;
  const R = interpolate(t, [0, 1], place.r);
  const cx = 540;
  const cy = place.cy;
  const home = toVec(hook.home.lat, hook.home.lon);
  const homeView = viewOf(home, lat0, lon0);
  const hx = cx + R * homeView.x;
  const hy = cy - R * homeView.y;
  const textAt = sec(hook.textAt);
  const arcs = hook.arcs.map((a) => {
    const from = toVec(a.lat, a.lon);
    const angle = Math.acos(Math.min(1, from[0] * home[0] + from[1] * home[1] + from[2] * home[2]));
    return { ...a, from, lift: 0.05 + 0.32 * (angle / Math.PI), startF: sec(a.start), arriveF: sec(a.arrive) };
  });
  const landed = arcs.filter((a) => frame >= a.arriveF).length;
  const firstLanding = Math.min(...arcs.map((a) => a.arriveF));
  const glow = landed / arcs.length;
  const project = (v: Vec3) => {
    const p = viewOf(v, lat0, lon0);
    const hidden = p.z < 0 && p.x * p.x + p.y * p.y < 1;
    return { X: cx + R * p.x, Y: cy - R * p.y, hidden };
  };
  const STEPS = 72;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 62%, #0f2a52 0%, #071328 55%, #030812 100%)" }}>
      <svg width={VIDEO.width} height={VIDEO.height} viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="globe-sea" cx="42%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#173f72" />
            <stop offset="70%" stopColor="#0b2347" />
            <stop offset="100%" stopColor="#071833" />
          </radialGradient>
          <radialGradient id="globe-air" cx="50%" cy="50%" r="50%">
            <stop offset="86%" stopColor="rgba(80,150,255,0)" />
            <stop offset="92%" stopColor="rgba(80,150,255,0.35)" />
            <stop offset="100%" stopColor="rgba(80,150,255,0)" />
          </radialGradient>
        </defs>
        {Array.from({ length: 90 }, (_, i) => (
          <circle
            key={i}
            cx={rand(i + 11) * VIDEO.width}
            cy={rand(i + 211) * VIDEO.height}
            r={0.8 + rand(i + 411) * 1.8}
            fill="#ffffff"
            opacity={0.15 + 0.35 * rand(i + 611) * (0.6 + 0.4 * Math.sin(frame / 9 + i))}
          />
        ))}
        <circle cx={cx} cy={cy} r={R * 1.16} fill="url(#globe-air)" />
        <circle cx={cx} cy={cy} r={R} fill="url(#globe-sea)" />
        <path d={dotPath(LAND_VECS, lat0, lon0, cx, cy, R, 3.4, 0.02, 0.35)} fill="#6f9fe0" opacity={0.45} />
        <path d={dotPath(LAND_VECS, lat0, lon0, cx, cy, R, 3.4, 0.35, 1.01)} fill="#9cc3ff" opacity={0.78} />
        <g style={{ filter: `drop-shadow(0 0 ${6 + 14 * glow}px rgba(255,205,60,${0.5 + 0.4 * glow}))` }}>
          <path d={dotPath(VIETNAM_VECS, lat0, lon0, cx, cy, R, 2.9, 0, 1.01)} fill="#ffcd3c" opacity={0.75 + 0.25 * glow} />
        </g>
        {/* The arcs: a faint path once landed, a bright trail behind each envelope in flight. */}
        <g style={{ filter: "drop-shadow(0 0 8px rgba(255,205,60,0.85))" }}>
          {arcs.map((a, k) => {
            const p = interpolate(frame, [a.startF, a.arriveF], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
            if (p <= 0) return null;
            const tail = frame >= a.arriveF ? 0 : Math.max(0, p - 0.45);
            const pts: string[] = [];
            const segs: string[] = [];
            for (let i = 0; i <= STEPS; i++) {
              const u = tail + ((p - tail) * i) / STEPS;
              const q = project(arcPoint(a.from, home, u, a.lift));
              if (q.hidden) {
                if (pts.length > 1) segs.push(pts.join(" "));
                pts.length = 0;
              } else pts.push(`${q.X.toFixed(1)},${q.Y.toFixed(1)}`);
            }
            if (pts.length > 1) segs.push(pts.join(" "));
            const done = frame >= a.arriveF;
            return segs.map((sg, j) => (
              <polyline
                key={`${k}-${j}`}
                points={sg}
                fill="none"
                stroke="#ffcd3c"
                strokeWidth={done ? 3 : 6}
                strokeLinecap="round"
                opacity={done ? 0.45 : 0.95}
              />
            ));
          })}
        </g>
        {/* Rings at home, one per landing. */}
        {arcs.map((a, k) => {
          const since = frame - a.arriveF;
          if (since < 0 || since > 22) return null;
          const u = since / 22;
          return <circle key={k} cx={hx} cy={hy} r={14 + 120 * u} fill="none" stroke="#ffcd3c" strokeWidth={6 * (1 - u) + 1} opacity={1 - u} />;
        })}
        <circle cx={hx} cy={hy} r={12 + 5 * glow} fill="#ffcd3c" stroke="#ffffff" strokeWidth={4} />
        {/* The envelopes. */}
        {arcs.map((a, k) => {
          if (frame < a.startF - 1 || frame >= a.arriveF) return null;
          const p = interpolate(frame, [a.startF, a.arriveF], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
          const q = project(arcPoint(a.from, home, p, a.lift));
          if (q.hidden) return null;
          const q2 = project(arcPoint(a.from, home, Math.min(1, p + 0.02), a.lift));
          const tilt = q2.X >= q.X ? 14 : -14;
          const size = 62 * interpolate(p, [0, 0.12, 0.85, 1], [0.5, 1, 1, 0.45], clamp);
          return (
            <g key={k} transform={`translate(${q.X.toFixed(1)} ${q.Y.toFixed(1)}) rotate(${tilt})`} style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))" }}>
              <Envelope w={size} />
            </g>
          );
        })}
      </svg>
      {/* Where each envelope comes from, in English: at the place, or where its arc comes over the rim. */}
      {arcs.map((a, k) => {
        if (frame < a.startF) return null;
        let spot = project(a.from);
        for (let i = 0; spot.hidden && i <= 40; i++) spot = project(arcPoint(a.from, home, i / 40, a.lift));
        const pop = spring({ frame: frame - Math.max(0, a.startF), fps, config: { damping: 12, stiffness: 260, mass: 0.5 } });
        const X = Math.max(150, Math.min(860, spot.X + (a.nudge?.[0] ?? 0)));
        const Y = Math.max(place.labelY[0], Math.min(place.labelY[1], spot.Y - 46 + (a.nudge?.[1] ?? 0)));
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: X,
              top: Y,
              transform: `translate(-50%, -50%) scale(${pop})`,
              padding: "6px 20px",
              borderRadius: 30,
              background: "rgba(5,12,28,0.82)",
              border: "3px solid #ffcd3c",
              color: COLORS.white,
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: 2,
              whiteSpace: "nowrap",
            }}
          >
            {a.label}
          </div>
        );
      })}
      {frame >= firstLanding ? (
        <div
          style={{
            position: "absolute",
            left: hx - 30,
            top: hy,
            transform: `translate(-100%, -50%) scale(${spring({ frame: frame - firstLanding, fps, config: { damping: 11, stiffness: 300, mass: 0.5 } })})`,
            transformOrigin: "100% 50%",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 22px 8px 10px",
            borderRadius: 40,
            background: "#ffcd3c",
            color: COLORS.navyDeep,
            fontFamily: FONT_BODY,
            fontWeight: 900,
            fontSize: 40,
            letterSpacing: 2,
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <FlagDisc country="vn" size={48} />
          {hook.home.label}
        </div>
      ) : null}
      {bare ? null : (
        <div style={{ position: "absolute", left: 60, right: 60, top: 270, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Kicker text={hook.kicker} style={{ transform: "rotate(-2deg)" }} />
          <div style={{ marginTop: 26 }}>
            {hook.headline.split("\n").map((line, i) => (
              <Caption key={i} text={line} size={100} start={textAt + i * 20} perWord={8} style={{ marginTop: i ? 10 : 0 }} />
            ))}
          </div>
        </div>
      )}
      {arcs.map((a, k) => (
        <React.Fragment key={k}>
          {a.startF >= 0 ? <Sfx at={a.startF} name="tick" volume={0.12} /> : null}
          <Sfx at={a.arriveF} name={k === arcs.length - 1 ? "chime" : "pop"} volume={k === arcs.length - 1 ? 0.3 : 0.2} />
        </React.Fragment>
      ))}
      {bare ? null : <Sfx at={textAt} name="pop" volume={0.22} />}
    </AbsoluteFill>
  );
};

/** The zone's outline: an ellipse with a gentle wobble, growing from the small shape to the big. */
const ZONE_SMALL = { cx: 560, cy: 1135, rx: 230, ry: 300, bulge: 0 };
const ZONE_BIG = { cx: 500, cy: 1120, rx: 395, ry: 420, bulge: 0.1 };
const zoneAt = (m: number) => {
  const mix = (a: number, b: number) => a + (b - a) * m;
  return {
    cx: mix(ZONE_SMALL.cx, ZONE_BIG.cx),
    cy: mix(ZONE_SMALL.cy, ZONE_BIG.cy),
    rx: mix(ZONE_SMALL.rx, ZONE_BIG.rx),
    ry: mix(ZONE_SMALL.ry, ZONE_BIG.ry),
    bulge: mix(ZONE_SMALL.bulge, ZONE_BIG.bulge),
  };
};
/** The point of the zone's edge in direction `a` (degrees, y pointing down). */
const zoneEdge = (z: ReturnType<typeof zoneAt>, a: number) => {
  const t = a * RAD;
  const k = 1 + 0.045 * Math.sin(3 * t + 0.6) + z.bulge * Math.max(0, Math.cos(t - 135 * RAD));
  return { x: z.cx + z.rx * k * Math.cos(t), y: z.cy + z.ry * k * Math.sin(t) };
};
const zonePath = (z: ReturnType<typeof zoneAt>) => {
  let d = "";
  for (let i = 0; i < 96; i++) {
    const p = zoneEdge(z, (i * 360) / 96);
    d += `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }
  return d + "Z";
};

/** A side-on motorbike with its rider, facing right, about 180 px wide; `electric` paints it green. */
const Motorbike: React.FC<{ electric?: boolean }> = ({ electric }) => {
  const body = electric ? "#21c07a" : "#9aa1ad";
  const trim = electric ? "#0f7a4b" : "#c9363e";
  return (
    <g>
      <circle cx={-58} cy={34} r={26} fill="#1b2230" stroke="#cfd6e4" strokeWidth={6} />
      <circle cx={62} cy={34} r={26} fill="#1b2230" stroke="#cfd6e4" strokeWidth={6} />
      <path d="M-86 22 C-80 -6 -40 -14 -10 -10 L40 -10 C58 -10 70 0 78 22 Z" fill={body} />
      <path d="M-30 -10 L30 -10 L22 8 L-24 8 Z" fill={trim} />
      <rect x={-52} y={-24} width={62} height={14} rx={7} fill="#20242c" />
      <path d="M60 -8 L80 -56" stroke="#20242c" strokeWidth={9} strokeLinecap="round" />
      <path d="M72 -56 L92 -56" stroke="#20242c" strokeWidth={9} strokeLinecap="round" />
      {/* The rider. */}
      <path d="M-16 -26 L6 -92" stroke="#2b3548" strokeWidth={26} strokeLinecap="round" />
      <path d="M2 -78 L70 -58" stroke="#2b3548" strokeWidth={14} strokeLinecap="round" />
      <path d="M-14 -28 L30 -18 L36 14" stroke="#2b3548" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={12} cy={-116} r={22} fill={electric ? "#ffcd3c" : "#e8edf6"} />
      {electric ? <path d="M-6 6 L6 -16 L2 -4 L12 -4 L0 18 L4 6 Z" fill="#ffffff" transform="translate(-34 -2) scale(1.2)" /> : null}
    </g>
  );
};

/** A round badge: a red no-entry sign or a green tick. */
const ZoneBadge: React.FC<{ ok: boolean; size: number }> = ({ ok, size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.55))" }}>
    <circle cx={50} cy={50} r={46} fill={ok ? "#1fbf75" : "#ffffff"} stroke={ok ? "#ffffff" : "#d0202e"} strokeWidth={ok ? 6 : 12} />
    {ok ? (
      <path d="M28 52 L44 67 L73 35" fill="none" stroke="#ffffff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M22 78 L78 22" stroke="#d0202e" strokeWidth={12} />
    )}
  </svg>
);

const chipStyle = (bg: string, color = COLORS.white): React.CSSProperties => ({
  padding: "6px 18px",
  borderRadius: 24,
  background: bg,
  color,
  fontFamily: FONT_BODY,
  fontWeight: 900,
  fontSize: 32,
  letterSpacing: 2,
  whiteSpace: "nowrap",
  boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
});

/**
 * A rule drawn on a night map. The zone's glowing edge draws itself round the lake; a petrol
 * motorbike in a cloud of smoke rides up and is stopped at the line with a no-entry sign and a
 * buzz; an electric one glides in with a tick and a chime. Then a date chip lands, the zone grows
 * (pushing the petrol bike back) and the area names appear.
 */
const ZoneHook: React.FC<{ hook: Extract<Hook, { style: "zone" }>; total: number }> = ({ hook }) => {
  const frame = useCurrentFrame();
  const stop = sec(hook.stopAt);
  const pass = sec(hook.passAt);
  const dateAt = sec(hook.date.at);
  const grow = sec(hook.growAt);
  const textAt = sec(hook.textAt);
  const m = frame >= grow ? spring({ frame: frame - grow, fps, config: { damping: 16, stiffness: 200, mass: 0.7 } }) : 0;
  const zone = zoneAt(m);
  const path = zonePath(zone);
  const draw = interpolate(frame, [0, 22], [0.45, 1], clamp);
  // The petrol bike rides in from the left and stops just outside the edge, which later pushes it back.
  const stopEdge = zoneEdge(zone, 182);
  const stopX = stopEdge.x - 150;
  const petrolX = frame < stop ? interpolate(frame, [0, stop], [90, stopX], { ...clamp, easing: Easing.out(Easing.quad) }) : stopX;
  const petrolY = stopEdge.y + 50;
  const shake = frame >= stop ? 12 * kickAfter(frame - stop, 10) * (frame % 2 ? 1 : -1) : 0;
  // The electric bike comes up from the bottom right towards the lake and crosses the edge at `pass`.
  const passEdge = zoneEdge(zoneAt(0), 55);
  const from = { x: 930, y: 1780 };
  const to = { x: 770, y: 1270 };
  const u = interpolate(frame, [pass - 40, pass + 30], [0, 1], clamp);
  const crossU = 40 / 70;
  const eX = interpolate(u, [0, crossU, 1], [from.x, passEdge.x, to.x]);
  const eY = interpolate(u, [0, crossU, 1], [from.y, passEdge.y, to.y]);
  const pulse = frame >= pass ? interpolate(frame - pass, [0, 18], [1, 0], clamp) : 0;
  const streets: string[] = [];
  for (let i = 0; i < 13; i++) {
    const y = 560 + i * 100 + rand(i) * 30;
    streets.push(`M-20 ${y.toFixed(0)} Q540 ${(y + (rand(i + 50) - 0.5) * 120).toFixed(0)} 1100 ${(y + (rand(i + 90) - 0.5) * 80).toFixed(0)}`);
  }
  for (let i = 0; i < 10; i++) {
    const x = 40 + i * 110 + rand(i + 7) * 30;
    streets.push(`M${x.toFixed(0)} 520 Q${(x + (rand(i + 30) - 0.5) * 140).toFixed(0)} 1200 ${(x + (rand(i + 70) - 0.5) * 90).toFixed(0)} 1950`);
  }
  const pop = (at: number) => (frame >= at ? spring({ frame: frame - at, fps, config: { damping: 11, stiffness: 300, mass: 0.5 } }) : 0);
  return (
    <AbsoluteFill style={{ background: "#0a1324" }}>
      <svg width={VIDEO.width} height={VIDEO.height} viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} style={{ position: "absolute", inset: 0 }}>
        {/* The river along the east side. */}
        <path d="M930 420 C900 900 1010 1300 960 1950 L1120 1950 L1120 420 Z" fill="#14305a" />
        {streets.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#7d9bd0" strokeWidth={i % 4 === 0 ? 9 : 4} opacity={i % 4 === 0 ? 0.5 : 0.32} />
        ))}
        {/* Outside the zone is a little darker. */}
        <path d={`M0 0 H1080 V1920 H0 Z ${path}`} fill="rgba(3,6,14,0.35)" fillRule="evenodd" />
        <path d={path} fill="rgba(61,220,132,0.12)" />
        {/* The lake, its red bridge and the little tower. */}
        <g transform="translate(556 1150) scale(1.25) translate(-556 -1150)">
          <path d="M548 1010 C600 1014 612 1080 604 1150 C598 1230 590 1290 556 1296 C520 1300 506 1240 508 1170 C510 1090 500 1008 548 1010 Z" fill="#1b6f8c" stroke="#4fb6d6" strokeWidth={4} />
          <path d="M600 1060 L640 1040" stroke="#e0443e" strokeWidth={8} strokeLinecap="round" />
          <circle cx={646} cy={1037} r={9} fill="#e8c36a" />
          <rect x={548} y={1196} width={14} height={18} fill="#e8c36a" />
        </g>
        <text x={556} y={1350} textAnchor="middle" fill="#bfe8f5" fontFamily={FONT_BODY} fontWeight={800} fontSize={30} letterSpacing={2}>
          {hook.lake}
        </text>
        <path
          d={path}
          fill="none"
          stroke="#3ddc84"
          strokeWidth={7 + 5 * pulse}
          strokeDasharray="26 16"
          strokeDashoffset={-frame * 2.2}
          pathLength={1000}
          style={{ filter: `drop-shadow(0 0 ${10 + 18 * pulse}px rgba(61,220,132,0.95))` }}
          opacity={draw}
        />
        {/* The petrol bike and its smoke. */}
        {Array.from({ length: 9 }, (_, k) => {
          const born = Math.floor(frame / 4) * 4 - k * 4;
          const age = frame - born;
          const life = age / 36;
          if (life > 1 || born < -12) return null;
          const bx = frame < stop ? petrolX - (age * (frame < stop ? 7 : 0)) : stopX;
          return (
            <circle
              key={k}
              cx={bx - 140 - age * 2.6 + shake}
              cy={petrolY + 18 - age * 1.8}
              r={18 + age * 1.8}
              fill="#8b8f96"
              opacity={0.5 * (1 - life)}
            />
          );
        })}
        <g transform={`translate(${(petrolX + shake).toFixed(1)} ${petrolY.toFixed(1)}) scale(1.3)`}>
          <Motorbike />
        </g>
        <g transform={`translate(${eX.toFixed(1)} ${eY.toFixed(1)}) scale(-1.3 1.3) rotate(-12)`}>
          <Motorbike electric />
        </g>
      </svg>
      {/* Labels on the bikes, and their badges. */}
      <div style={{ position: "absolute", left: petrolX + shake, top: petrolY - 265, transform: "translateX(-50%)", ...chipStyle("#c9363e"), opacity: 1 - m }}>{hook.blocked}</div>
      <div style={{ position: "absolute", left: eX, top: eY - 260, transform: "translateX(-50%)", ...chipStyle("#13995e") }}>{hook.allowed}</div>
      {frame >= stop ? (
        <div style={{ position: "absolute", left: stopEdge.x - 60, top: stopEdge.y - 40, transform: `scale(${pop(stop)})`, opacity: 1 - m }}>
          <ZoneBadge ok={false} size={140} />
        </div>
      ) : null}
      {frame >= pass && frame < grow ? (
        <div style={{ position: "absolute", left: passEdge.x + 10, top: passEdge.y - 150, transform: `scale(${pop(pass)})` }}>
          <ZoneBadge ok size={120} />
        </div>
      ) : null}
      {/* The zone's name on its top edge, the date, and the areas once it has grown. */}
      <div
        style={{
          position: "absolute",
          left: zone.cx,
          top: zone.cy - zone.ry - 30,
          transform: "translate(-50%, -50%)",
          ...chipStyle("#3ddc84", "#062014"),
          opacity: draw,
        }}
      >
        {hook.zoneLabel}
      </div>
      {frame >= dateAt ? (
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1600,
            transform: `translate(-50%, 0) scale(${pop(dateAt)}) rotate(-2deg)`,
            ...chipStyle("#ffcd3c", COLORS.navyDeep),
            fontSize: 50,
            padding: "10px 30px",
          }}
        >
          {hook.date.text}
        </div>
      ) : null}
      {hook.areas.map((name, i) => {
        const at = grow + 10 + i * 6;
        if (frame < at) return null;
        const spot = i === 0 ? { x: zone.cx + 150, y: zone.cy - 280 } : { x: zone.cx - 170, y: zone.cy + 250 };
        return (
          <div
            key={name}
            style={{
              position: "absolute",
              left: spot.x,
              top: spot.y,
              transform: `translate(-50%, -50%) scale(${pop(at)})`,
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: 44,
              letterSpacing: 3,
              color: COLORS.white,
              textShadow: outline(2.5),
              whiteSpace: "nowrap",
            }}
          >
            {name}
          </div>
        );
      })}
      {/* The headline over a dark band at the top. */}
      <AbsoluteFill style={{ background: "linear-gradient(rgba(5,9,20,0.92) 0%, rgba(5,9,20,0.8) 26%, rgba(5,9,20,0) 36%)" }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 270, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Kicker text={hook.kicker} style={{ transform: "rotate(-2deg)" }} />
        <div style={{ marginTop: 26 }}>
          {hook.headline.split("\n").map((line, i) => (
            <Caption key={i} text={line} size={104} start={textAt + i * 14} perWord={8} style={{ marginTop: i ? 10 : 0 }} />
          ))}
        </div>
      </div>
      <Sfx at={stop} name="buzz" volume={0.3} seconds={0.7} />
      <Sfx at={stop} name="snap" volume={0.3} />
      <Sfx at={pass} name="chime" volume={0.28} />
      <Sfx at={dateAt} name="pop" volume={0.22} />
      <Sfx at={grow} name="riser" volume={0.18} seconds={1} />
      <Sfx at={grow + 10} name="pop" volume={0.2} />
    </AbsoluteFill>
  );
};

const TODAY_YELLOW = "#ffd84d";
const ordinal = (n: number) => {
  const t = n % 100;
  if (t >= 11 && t <= 13) return "th";
  return ["th", "st", "nd", "rd"][n % 10] ?? "th";
};

/** Photos one after another under the opening, each drifting in slowly. */
const TodayPhotos: React.FC<{ shots: HookShot[]; total: number }> = ({ shots, total }) => {
  const frame = useCurrentFrame();
  const each = total / shots.length;
  return (
    <AbsoluteFill style={{ background: COLORS.navyDeep, overflow: "hidden" }}>
      {shots.map((shot, i) => {
        const start = i * each;
        if (frame < start - 1) return null;
        const t = interpolate(frame, [start, start + each + EXIT], [0, 1], clamp);
        const fade = i ? interpolate(frame, [start, start + 8], [0, 1], clamp) : 1;
        return (
          <AbsoluteFill key={i} style={{ opacity: fade }}>
            <Media
              src={shot.src}
              clipFrom={shot.clipFrom}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: shot.focus ?? "50% 50%",
                transform: `scale(${1.04 + 0.08 * t})`,
                transformOrigin: shot.focus ?? "50% 50%",
              }}
            />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

const INK = "#1c3c96";
const STAMP_RED = "rgba(196,26,34,0.9)";
/** Frames the pen takes for each handwritten value on the form. */
const DOC_WRITE = 22;

/** When each step of the paper form happens, from `enterAt`. */
const docTimes = (doc: TodayDoc) => {
  // On screen from the first frame (enterAt 0), the pen starts almost at once.
  const write = doc.enterAt > 0 ? doc.enterAt + 18 : 8;
  const sign = write + doc.fields.length * DOC_WRITE;
  return { write, sign, stamp: sign + 18 };
};

/**
 * The paper form over the opening's photo: it slides up onto the frame, the pen writes in each
 * value in blue ink and signs, then a red rubber stamp lands with a thump. Real paperwork, drawn
 * like paper (grain, shadow, a slight tilt), so the only people on screen are the real ones in
 * the photo behind it.
 */
const TodayDocView: React.FC<{ doc: TodayDoc }> = ({ doc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = docTimes(doc);
  const enter = doc.enterAt > 0 ? spring({ frame: frame - doc.enterAt, fps, config: { damping: 17, stiffness: 110, mass: 0.9 } }) : 1;
  // Already lying there at frame 0: it only settles a touch, so it reads from the first frame.
  const settle = doc.enterAt > 0 ? 1 : interpolate(frame, [0, 12], [1.025, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const s = frame - at.stamp;
  const stampScale = interpolate(s, [0, 5], [1.9, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const stampOpacity = interpolate(s, [0, 3], [0, 1], clamp);
  const shake = s >= 5 && s < 14 ? Math.sin((s - 5) * 2.4) * (14 - s) * 0.9 : 0;
  const dim = doc.enterAt > 0 ? interpolate(frame, [doc.enterAt, doc.enterAt + 14], [0, 0.4], clamp) : 0.22;
  const pen = (k: number) => interpolate(frame, [at.write + k * DOC_WRITE, at.write + (k + 1) * DOC_WRITE - 2], [0, 1], clamp);
  const sign = interpolate(frame, [at.sign, at.sign + 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  if (frame < doc.enterAt - 1) return null;
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id="today-doc-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0 0.32  0 0 0 0.55 0" />
        </filter>
        <filter id="today-doc-ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="4" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.55" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" />
        </filter>
      </svg>
      <AbsoluteFill style={{ background: `rgba(5,8,16,${dim})` }} />
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 446,
          width: 700,
          padding: "30px 40px 26px",
          background: "linear-gradient(160deg, #fdfbf4 0%, #f6f1e3 60%, #efe8d6 100%)",
          borderRadius: 4,
          boxShadow: "0 30px 60px rgba(0,0,0,0.5), 0 6px 12px rgba(0,0,0,0.35)",
          transform: `translate(${shake}px, ${(1 - enter) * 1150}px) rotate(${-2.5 + (1 - enter) * 9}deg) scale(${settle})`,
          transformOrigin: "50% 100%",
          overflow: "hidden",
          color: "#1d1d1f",
          fontFamily: FONT_FORM,
        }}
      >
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.16, mixBlendMode: "multiply" }}>
          <rect width="100%" height="100%" filter="url(#today-doc-grain)" />
        </svg>
        <div style={{ position: "relative", textAlign: "center", fontWeight: 700, fontSize: 21, lineHeight: 1.35 }}>
          {doc.header.map((line, i) => (
            <div key={i} style={i ? { fontSize: 20, textDecoration: "underline", textUnderlineOffset: 5 } : undefined}>
              {line}
            </div>
          ))}
          <div style={{ marginTop: 22, fontSize: 38, letterSpacing: 0.5 }}>{doc.title}</div>
          {doc.subtitle ? <div style={{ fontWeight: 400, fontStyle: "italic", fontSize: 21, marginTop: 2 }}>{doc.subtitle}</div> : null}
        </div>
        <div style={{ position: "relative", marginTop: 20 }}>
          {doc.fields.map((field, i) => (
            <div key={i} style={{ display: "flex", flexWrap: field.big ? "wrap" : "nowrap", alignItems: "flex-end", marginTop: 14, fontSize: 24 }}>
              <span style={{ whiteSpace: "nowrap", paddingBottom: 6 }}>{field.label}</span>
              <span
                style={{
                  position: "relative",
                  flex: 1,
                  minWidth: field.big ? "100%" : 0,
                  marginLeft: field.big ? 0 : 12,
                  borderBottom: "2px dotted rgba(30,30,30,0.55)",
                  height: field.big ? 66 : 40,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: field.big ? 40 : 6,
                    bottom: field.big ? -4 : -2,
                    fontFamily: FONT_HAND,
                    fontSize: field.big ? 60 : 38,
                    lineHeight: 1,
                    color: INK,
                    whiteSpace: "nowrap",
                    transform: "rotate(-1.2deg)",
                    clipPath: `inset(-20% ${(1 - pen(i)) * 100}% -20% -5%)`,
                  }}
                >
                  {field.value}
                </span>
              </span>
            </div>
          ))}
        </div>
        <div style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
          <div style={{ width: 280, textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 22 }}>{doc.signer}</div>
            <div style={{ fontStyle: "italic", fontSize: 17 }}>(Ký, ghi rõ họ tên)</div>
            <svg width={260} height={92} viewBox="0 0 260 92" style={{ marginTop: 2 }}>
              <path
                d="M14 62 C 26 20, 44 12, 42 52 C 40 76, 58 70, 70 44 C 80 22, 92 26, 88 56 C 86 72, 100 66, 112 46 C 122 30, 132 36, 128 58 C 126 70, 142 62, 156 40 C 168 22, 186 24, 178 50 C 172 68, 196 58, 214 44 L 246 34"
                fill="none"
                stroke={INK}
                strokeWidth={3.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - sign}
              />
            </svg>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 30,
            bottom: 34,
            padding: "8px 26px 6px",
            border: `6px double ${STAMP_RED}`,
            borderRadius: 10,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 62,
            letterSpacing: 4,
            color: STAMP_RED,
            whiteSpace: "nowrap",
            mixBlendMode: "multiply",
            filter: "url(#today-doc-ink)",
            opacity: stampOpacity,
            transform: `rotate(-13deg) scale(${stampScale})`,
          }}
        >
          {doc.stamp}
        </div>
      </div>
      {doc.enterAt > 0 ? <Sfx at={doc.enterAt} name="whoosh" volume={0.22} /> : null}
      <Sfx at={at.stamp + 4} name="snap" volume={0.45} />
    </AbsoluteFill>
  );
};

const PHONE_NAVY = "#0d2a5c";

/**
 * The phone body the "today" openings draw an app into: a dark frame tilted a little, the camera
 * pill, a status bar and a glass glare on top. Its bottom fades into the dark under the title.
 */
const TodayPhoneShell: React.FC<{ shake: number; settle: number; children: React.ReactNode }> = ({ shake, settle, children }) => (
  <div
    style={{
      position: "absolute",
      left: 238,
      top: 412,
      width: 604,
      height: 1020,
      borderRadius: 84,
      padding: 16,
      background: "linear-gradient(145deg, #3a3d44 0%, #15161a 40%, #2b2d33 100%)",
      boxShadow: "0 40px 90px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.14)",
      transform: `translateX(${shake}px) rotate(-2deg) scale(${settle})`,
      transformOrigin: "50% 30%",
      WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 65%, transparent 72%)",
      maskImage: "linear-gradient(180deg, #000 0%, #000 65%, transparent 72%)",
    }}
  >
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 70, overflow: "hidden", background: "#eef2f8", fontFamily: FONT_BODY, color: PHONE_NAVY }}>
      {/* Status bar and the camera pill. */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 44px 0", fontWeight: 700, fontSize: 24 }}>
        <span>9:41</span>
        <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ width: 30, height: 14, borderRadius: 4, border: `2px solid ${PHONE_NAVY}`, position: "relative" }}>
            <span style={{ position: "absolute", left: 2, top: 2, bottom: 2, width: 18, borderRadius: 2, background: PHONE_NAVY }} />
          </span>
        </span>
      </div>
      <div style={{ position: "absolute", left: "50%", top: 16, width: 150, height: 40, marginLeft: -75, borderRadius: 20, background: "#0b0b0d" }} />
      {children}
      {/* Glass glare. */}
      <AbsoluteFill style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 32%)", pointerEvents: "none" }} />
    </div>
  </div>
);

/** Thousands with dots, as Vietnamese apps write them: 1113 -> "1.113". */
const viNumber = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** When each step of the phone happens, in frames from the start of the opening. */
const TODAY_PHONE = { countFrom: 8, countTo: 52, warnFrom: 58, warnStep: 12 };

/**
 * A phone with a banking app over the opening's photo, on screen from frame 0: the account card,
 * a counter that runs up (days with no transactions), red warning rows sliding in, then the screen
 * greys and a padlock slams shut over a red status. The phone fades into the dark under the title
 * so the yellow title stays readable.
 */
const TodayPhoneView: React.FC<{ phone: TodayPhone }> = ({ phone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = interpolate(frame, [TODAY_PHONE.countFrom, TODAY_PHONE.countTo], [0, phone.counter.to], { ...clamp, easing: Easing.out(Easing.cubic) });
  const counted = frame >= TODAY_PHONE.countTo;
  const statusAt = TODAY_PHONE.warnFrom + phone.warnings.length * TODAY_PHONE.warnStep + 8;
  const s = frame - statusAt;
  const slam = s >= 0 ? spring({ frame: s, fps, config: { damping: 13, stiffness: 240, mass: 0.6 } }) : 0;
  const grey = interpolate(s, [0, 6], [0, 1], clamp);
  const shake = s >= 2 && s < 12 ? Math.sin((s - 2) * 2.5) * (12 - s) * 1.1 : 0;
  const settle = interpolate(frame, [0, 12], [1.02, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const NAVY = "#0d2a5c";
  const row = { display: "flex", justifyContent: "space-between", alignItems: "center" } as const;
  return (
    <AbsoluteFill>
      <TodayPhoneShell shake={shake} settle={settle}>
          <div style={{ padding: "18px 34px 0", fontWeight: 800, fontSize: 30 }}>{phone.title}</div>
          {/* The account card. */}
          <div
            style={{
              margin: "12px 28px 0",
              padding: "18px 28px",
              borderRadius: 26,
              background: "linear-gradient(135deg, #123a7a 0%, #1d5fbf 100%)",
              color: COLORS.white,
              boxShadow: "0 14px 30px rgba(13,42,92,0.35)",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 19, letterSpacing: 2, opacity: 0.85 }}>{phone.card.label}</div>
            <div style={{ marginTop: 6, fontWeight: 600, fontSize: 28, letterSpacing: 4 }}>{phone.card.number}</div>
            <div style={{ marginTop: 10, fontSize: 19, opacity: 0.8 }}>{phone.card.balanceLabel}</div>
            <div style={{ fontWeight: 800, fontSize: 38 }}>{phone.card.balance}</div>
          </div>
          <div style={{ ...row, margin: "14px 34px 0", paddingBottom: 10, borderBottom: "2px solid rgba(13,42,92,0.12)", fontSize: 24 }}>
            <span style={{ opacity: 0.7 }}>{phone.last.label}</span>
            <span style={{ fontWeight: 800 }}>{phone.last.value}</span>
          </div>
          {/* The counter. */}
          <div style={{ margin: "10px 34px 0" }}>
            <div style={{ fontSize: 22, opacity: 0.7 }}>{phone.counter.label}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <span style={{ fontWeight: 900, fontSize: 72, lineHeight: 1.05, color: counted ? "#c8202a" : NAVY, fontVariantNumeric: "tabular-nums" }}>
                {viNumber(count)}
              </span>
              <span style={{ fontWeight: 800, fontSize: 34 }}>{phone.counter.unit}</span>
              {phone.counter.note ? (
                <span style={{ fontSize: 22, opacity: interpolate(frame, [TODAY_PHONE.countTo, TODAY_PHONE.countTo + 6], [0, 0.75], clamp) }}>
                  ({phone.counter.note})
                </span>
              ) : null}
            </div>
          </div>
          {/* Warnings, sliding in. */}
          <div style={{ margin: "4px 28px 0" }}>
            {phone.warnings.map((w, i) => {
              const at = TODAY_PHONE.warnFrom + i * TODAY_PHONE.warnStep;
              const inn = spring({ frame: frame - at, fps, config: { damping: 15, stiffness: 200, mass: 0.6 } });
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginTop: 8,
                    padding: "10px 18px",
                    borderRadius: 16,
                    background: "#fde8e8",
                    color: "#b3121c",
                    fontWeight: 700,
                    fontSize: 23,
                    opacity: frame < at ? 0 : inn,
                    transform: `translateX(${(1 - inn) * 80}px)`,
                  }}
                >
                  <span style={{ flex: "none", width: 30, height: 30, borderRadius: 15, background: "#d3222c", color: "#fff", fontWeight: 900, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>!</span>
                  {w}
                </div>
              );
            })}
          </div>
          {/* The screen greys, a padlock slams shut over the red status. */}
          <AbsoluteFill style={{ background: `rgba(40,44,52,${0.55 * grey})` }} />
          {s >= 0 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 150,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transform: `scale(${interpolate(slam, [0, 1], [1.8, 1])})`,
                opacity: interpolate(s, [0, 3], [0, 1], clamp),
              }}
            >
              <Padlock size={130} shut={interpolate(s, [3, 9], [0, 1], clamp)} />
              <div
                style={{
                  marginTop: 14,
                  padding: "14px 34px",
                  borderRadius: 20,
                  background: "#d3222c",
                  color: COLORS.white,
                  fontWeight: 900,
                  fontSize: 44,
                  letterSpacing: 1,
                  whiteSpace: "nowrap",
                  boxShadow: "0 0 0 5px #fff, 0 18px 40px rgba(0,0,0,0.45)",
                }}
              >
                {phone.status}
              </div>
            </div>
          ) : null}
      </TodayPhoneShell>
      {phone.warnings.map((_, i) => (
        <Sfx key={i} at={TODAY_PHONE.warnFrom + i * TODAY_PHONE.warnStep} name="tick" volume={0.2} seconds={0.4} />
      ))}
      <Sfx at={statusAt + 3} name="snap" volume={0.45} />
      <Sfx at={statusAt + 3} name="boom" volume={0.15} />
    </AbsoluteFill>
  );
};

/** How long before a bubble the "me" text is typed and the assistant's dots show, in frames. */
const CHAT = { typeFor: 22, dotsFor: 22 };

/**
 * A chat with a bank's assistant on a phone, on screen from frame 0: the greeting is already
 * there, your message is typed into the bar and sent, the assistant types, then a yellow banner
 * slides down to say you are talking to AI, the avatar turns into a robot and an AI badge pops
 * up next to its name.
 */
const TodayChatView: React.FC<{ chat: TodayChat }> = ({ chat }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = interpolate(frame, [0, 12], [1.02, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const b = frame - chat.banner.at;
  const drop = b >= 0 ? spring({ frame: b, fps, config: { damping: 14, stiffness: 190, mass: 0.7 } }) : 0;
  const shake = b >= 4 && b < 14 ? Math.sin((b - 4) * 2.4) * (14 - b) * 0.8 : 0;
  // The avatar flips from a person to a robot as the banner lands.
  const flip = interpolate(b, [2, 6, 10], [1, 0, 1], clamp);
  const isBot = b >= 6;
  const badge = b >= 8 ? spring({ frame: b - 8, fps, config: { damping: 10, stiffness: 260, mass: 0.5 } }) : 0;
  const typing = chat.messages.find((m) => m.from === "me" && frame >= m.at - CHAT.typeFor && frame < m.at);
  const typed = typing ? typing.text.slice(0, Math.round(interpolate(frame, [typing.at - CHAT.typeFor, typing.at - 4], [0, typing.text.length], clamp))) : "";
  const dots = chat.messages.find((m) => m.from === "bot" && m.at > 0 && frame >= m.at - CHAT.dotsFor && frame < m.at);
  const bubble = (from: "bot" | "me"): React.CSSProperties => ({
    alignSelf: from === "me" ? "flex-end" : "flex-start",
    maxWidth: "88%",
    padding: "12px 18px",
    borderRadius: 26,
    borderBottomLeftRadius: from === "bot" ? 8 : 26,
    borderBottomRightRadius: from === "me" ? 8 : 26,
    background: from === "me" ? "#1d5fbf" : COLORS.white,
    color: from === "me" ? COLORS.white : PHONE_NAVY,
    fontSize: 24,
    lineHeight: 1.3,
    fontWeight: 500,
    boxShadow: "0 4px 12px rgba(13,42,92,0.12)",
  });
  return (
    <AbsoluteFill>
      <TodayPhoneShell shake={shake} settle={settle}>
        {/* Header: back arrow, avatar, name, status, then the AI badge. */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 62, height: 96, display: "flex", alignItems: "center", gap: 14, padding: "0 22px", background: COLORS.white, borderBottom: "2px solid rgba(13,42,92,0.08)" }}>
          <ChevronLeft size={34} color={PHONE_NAVY} strokeWidth={2.6} />
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 31,
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: isBot ? "linear-gradient(135deg, #1b2a44, #0d2a5c)" : "linear-gradient(135deg, #123a7a, #1d5fbf)",
              transform: `scaleX(${flip})`,
            }}
          >
            {isBot ? <Bot size={38} color={TODAY_YELLOW} strokeWidth={2.2} /> : <UserRound size={36} color={COLORS.white} strokeWidth={2.2} />}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontWeight: 800, fontSize: 27 }}>{chat.name}</span>
              {b >= 8 ? (
                <span style={{ padding: "2px 12px", borderRadius: 10, background: TODAY_YELLOW, color: "#141414", fontWeight: 900, fontSize: 22, transform: `scale(${badge})` }}>
                  {chat.badge}
                </span>
              ) : null}
            </div>
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 20, opacity: 0.7 }}>
              <span style={{ width: 10, height: 10, borderRadius: 5, background: "#22a55a" }} />
              {chat.status}
            </span>
          </div>
        </div>
        {/* The messages. */}
        <div style={{ position: "absolute", left: 22, right: 22, top: 180 + 104 * drop, display: "flex", flexDirection: "column", gap: 14 }}>
          {chat.messages.map((m, i) => {
            if (frame < m.at) return null;
            const pop = m.at <= 0 ? 1 : spring({ frame: frame - m.at, fps, config: { damping: 13, stiffness: 230, mass: 0.6 } });
            return (
              <div key={i} style={{ ...bubble(m.from), opacity: pop, transform: `scale(${0.86 + 0.14 * pop})`, transformOrigin: m.from === "me" ? "100% 100%" : "0% 100%" }}>
                {m.text}
              </div>
            );
          })}
          {dots ? (
            <div style={{ ...bubble("bot"), display: "flex", gap: 8, padding: "20px 22px" }}>
              {[0, 1, 2].map((k) => (
                <span key={k} style={{ width: 12, height: 12, borderRadius: 6, background: PHONE_NAVY, opacity: 0.35 + 0.5 * Math.max(0, Math.sin((frame - k * 4) / 3)) }} />
              ))}
            </div>
          ) : null}
        </div>
        {/* The input bar. */}
        <div style={{ position: "absolute", left: 18, right: 18, top: 588, height: 66, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, height: 62, borderRadius: 31, background: COLORS.white, border: "2px solid rgba(13,42,92,0.12)", display: "flex", alignItems: "center", padding: "0 22px", fontSize: 24, whiteSpace: "nowrap", overflow: "hidden" }}>
            {typed ? (
              <span>
                {typed}
                <span style={{ display: "inline-block", width: 3, height: 28, marginLeft: 2, background: "#1d5fbf", verticalAlign: "middle" }} />
              </span>
            ) : (
              <span style={{ opacity: 0.45 }}>Nhập tin nhắn...</span>
            )}
          </div>
          <div style={{ width: 62, height: 62, borderRadius: 31, background: "#1d5fbf", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <SendHorizontal size={30} color={COLORS.white} strokeWidth={2.4} />
          </div>
        </div>
        {/* The banner. */}
        {b >= 0 ? (
          <div
            style={{
              position: "absolute",
              left: 14,
              right: 14,
              top: 168,
              transform: `translateY(${(drop - 1) * 40}px)`,
              opacity: interpolate(b, [0, 4], [0, 1], clamp),
              padding: "14px 20px",
              borderRadius: 24,
              background: TODAY_YELLOW,
              color: "#141414",
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
            }}
          >
            <div style={{ width: 64, height: 64, borderRadius: 32, flex: "none", background: "#141414", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bot size={40} color={TODAY_YELLOW} strokeWidth={2.2} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 900, fontSize: 34, lineHeight: 1.15, whiteSpace: "nowrap" }}>{chat.banner.text}</span>
              {chat.banner.sub ? <span style={{ fontWeight: 600, fontSize: 22, marginTop: 4 }}>{chat.banner.sub}</span> : null}
            </div>
          </div>
        ) : null}
      </TodayPhoneShell>
      {chat.messages.map((m, i) => (m.at > 0 ? <Sfx key={i} at={m.at} name="pop" volume={0.22} seconds={0.5} /> : null))}
      <Sfx at={chat.banner.at} name="chime" volume={0.4} />
      <Sfx at={chat.banner.at + 4} name="boom" volume={0.1} />
    </AbsoluteFill>
  );
};

/** When each step of the scan happens, in frames from the start of the opening. */
const SCAN = { sweepFrom: 6, sweepTo: 54, rowsFrom: 56, rowStep: 9 };

/**
 * A scanner screen over the opening's photo: the real photo inside it is tinted like a scan, a
 * bright line sweeps down and leaves the photo in true colour behind it, boxes lock onto what it
 * finds, rows of details fill in, then the screen tints red and the verdict slams across it.
 */
const TodayScanView: React.FC<{ scan: TodayScan }> = ({ scan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineY = interpolate(frame, [SCAN.sweepFrom, SCAN.sweepTo], [0, 100], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const lineOn = interpolate(frame, [SCAN.sweepFrom, SCAN.sweepFrom + 3, SCAN.sweepTo, SCAN.sweepTo + 6], [0, 1, 1, 0], clamp);
  const verdictAt = SCAN.rowsFrom + scan.rows.length * SCAN.rowStep + 8;
  const v = frame - verdictAt;
  const slam = v >= 0 ? spring({ frame: v, fps, config: { damping: 12, stiffness: 240, mass: 0.6 } }) : 0;
  const red = interpolate(v, [0, 6], [0, 1], clamp);
  const shake = v >= 2 && v < 13 ? Math.sin((v - 2) * 2.6) * (13 - v) * 1.2 : 0;
  const settle = interpolate(frame, [0, 12], [1.02, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const CYAN = "#5fdcff";
  const PHOTO_H = 400;
  const photo = (style: React.CSSProperties) => (
    <Media
      src={scan.src}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: scan.focus ?? "50% 50%", ...style }}
    />
  );
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 420,
          width: 888,
          padding: 14,
          borderRadius: 30,
          background: "linear-gradient(160deg, #2a2f38 0%, #12151a 55%, #23272e 100%)",
          boxShadow: "0 40px 90px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.12)",
          transform: `translateX(${shake}px) scale(${settle})`,
          transformOrigin: "50% 30%",
        }}
      >
        <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", background: "#071018", fontFamily: FONT_BODY }}>
          {/* Top bar. */}
          <div style={{ height: 58, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", background: "#0c1824", borderBottom: `2px solid ${v >= 0 ? "#d3222c" : "rgba(95,220,255,0.35)"}` }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 23, letterSpacing: 2, color: CYAN }}>{scan.label}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 20, letterSpacing: 1, color: v >= 0 ? "#ff5a5f" : "#4ade80" }}>
              <span style={{ width: 12, height: 12, borderRadius: 6, background: v >= 0 ? "#ff3b42" : "#22c55e" }} />
              {v >= 0 ? "KHÔNG ĐẠT" : frame >= SCAN.sweepTo ? "ĐÃ QUÉT" : "ĐANG QUÉT"}
            </span>
          </div>
          {/* The photo: tinted like a scan, true colour above the line. */}
          <div style={{ position: "relative", height: PHOTO_H, overflow: "hidden" }}>
            {photo({ filter: "grayscale(1) brightness(0.75) contrast(1.25) sepia(1) hue-rotate(160deg) saturate(2.2)" })}
            <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${100 - lineY}% 0)` }}>{photo({})}</div>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "repeating-linear-gradient(0deg, rgba(95,220,255,0.10) 0 2px, transparent 2px 46px), repeating-linear-gradient(90deg, rgba(95,220,255,0.10) 0 2px, transparent 2px 46px)",
              }}
            />
            {/* The sweep line and its trail. */}
            <div style={{ position: "absolute", left: 0, right: 0, top: `calc(${lineY}% - 90px)`, height: 90, opacity: lineOn, background: "linear-gradient(180deg, rgba(95,220,255,0) 0%, rgba(95,220,255,0.28) 100%)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: `calc(${lineY}% - 2px)`, height: 4, opacity: lineOn, background: CYAN, boxShadow: "0 0 26px 8px rgba(95,220,255,0.75)" }} />
            {/* Boxes lock on as the line passes them. */}
            {scan.boxes.map((bx, i) => {
              if (lineY < bx.y) return null;
              const lockAt = interpolate(bx.y, [0, 100], [SCAN.sweepFrom, SCAN.sweepTo]);
              const lock = spring({ frame: frame - lockAt, fps, config: { damping: 14, stiffness: 260, mass: 0.5 } });
              const c = v >= 0 ? "#ff3b42" : CYAN;
              const corner = (pos: React.CSSProperties) => <span style={{ position: "absolute", width: 26, height: 26, ...pos }} />;
              return (
                <div key={i} style={{ position: "absolute", left: `${bx.x}%`, top: `${bx.y}%`, width: `${bx.w}%`, height: `${bx.h}%`, transform: `scale(${1.35 - 0.35 * lock})`, opacity: lock }}>
                  {corner({ left: 0, top: 0, borderLeft: `5px solid ${c}`, borderTop: `5px solid ${c}` })}
                  {corner({ right: 0, top: 0, borderRight: `5px solid ${c}`, borderTop: `5px solid ${c}` })}
                  {corner({ left: 0, bottom: 0, borderLeft: `5px solid ${c}`, borderBottom: `5px solid ${c}` })}
                  {corner({ right: 0, bottom: 0, borderRight: `5px solid ${c}`, borderBottom: `5px solid ${c}` })}
                  <span style={{ position: "absolute", left: "calc(100% + 12px)", top: 0, padding: "4px 12px", borderRadius: 8, background: "#d3222c", color: COLORS.white, fontWeight: 800, fontSize: 20, whiteSpace: "nowrap" }}>
                    {bx.tag}
                  </span>
                </div>
              );
            })}
            <AbsoluteFill style={{ background: `rgba(190,16,26,${0.32 * red})` }} />
          </div>
          {/* Rows of details. */}
          <div style={{ padding: "10px 24px 16px" }}>
            {scan.rows.map((r, i) => {
              const at = SCAN.rowsFrom + i * SCAN.rowStep;
              const inn = interpolate(frame, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 0", borderBottom: i < scan.rows.length - 1 ? "1px solid rgba(95,220,255,0.18)" : "none" }}>
                  <span style={{ fontSize: 24, color: "rgba(220,240,255,0.7)" }}>{r.label}</span>
                  {inn > 0 ? (
                    <span style={{ fontSize: 27, fontWeight: 800, color: r.alert ? "#ff5a5f" : COLORS.white, opacity: inn, transform: `translateX(${(1 - inn) * 24}px)` }}>{r.value}</span>
                  ) : (
                    <span style={{ fontSize: 27, fontWeight: 800, color: "rgba(95,220,255,0.6)", letterSpacing: 4 }}>{"•".repeat(1 + (Math.floor(frame / 5) % 3))}</span>
                  )}
                </div>
              );
            })}
          </div>
          {/* The verdict. */}
          {v >= 0 ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 58 + PHOTO_H / 2 - 70, display: "flex", justifyContent: "center", opacity: interpolate(v, [0, 3], [0, 1], clamp) }}>
              <div
                style={{
                  padding: "14px 40px 16px",
                  borderRadius: 18,
                  background: "#d3222c",
                  color: COLORS.white,
                  textAlign: "center",
                  boxShadow: "0 0 0 6px #fff, 0 24px 50px rgba(0,0,0,0.5)",
                  transform: `rotate(-5deg) scale(${interpolate(slam, [0, 1], [1.9, 1])})`,
                }}
              >
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 64, letterSpacing: 1, lineHeight: 1.05, whiteSpace: "nowrap" }}>{scan.verdict}</div>
                {scan.note ? <div style={{ fontWeight: 700, fontSize: 26, marginTop: 4 }}>{scan.note}</div> : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <Sfx at={SCAN.sweepFrom} name="whoosh" volume={0.18} />
      {scan.boxes.map((bx, i) => (
        <Sfx key={i} at={Math.round(interpolate(bx.y, [0, 100], [SCAN.sweepFrom, SCAN.sweepTo]))} name="tick" volume={0.22} seconds={0.4} />
      ))}
      <Sfx at={verdictAt} name="buzz" volume={0.32} />
      <Sfx at={verdictAt + 2} name="boom" volume={0.14} />
    </AbsoluteFill>
  );
};

/**
 * The fixed opening, after the owner's Canva design: the channel's usual name line at the top; a yellow tag
 * ("Today News") over a black date tag; today's English title in big yellow italics on a
 * translucent yellow block with a yellow bar down the left; a short Vietnamese line in white on a
 * golden panel under it. Everything is on screen from frame 0 and stays still; only the
 * background moves. The text sits inside TikTok's safe area (its caption covers the bottom fifth).
 */
const TodayHook: React.FC<{ hook: Extract<Hook, { style: "today" }>; total: number }> = ({ hook, total }) => {
  const TITLE_TOP = 1160;
  const LINE = 112;
  const lines = hook.title.split("\n");
  const teaserTop = TITLE_TOP + lines.length * LINE + 30;
  const panelBottom = teaserTop + 262;
  const tag = {
    position: "absolute",
    fontFamily: FONT_TODAY,
    fontStyle: "italic",
    lineHeight: 1.15,
    whiteSpace: "nowrap",
    clipPath: "polygon(0 0, 100% 0, calc(100% - 28px) 100%, 0 100%)",
  } as const;
  return (
    <AbsoluteFill>
      {hook.globe ? (
        <GlobeHook
          hook={{ ...hook.globe, style: "globe", seconds: hook.seconds, shots: [], kicker: "", headline: "", textAt: 0 }}
          total={total}
          bare
          place={{ cy: 750, r: [430, 455], labelY: [470, 1060] }}
        />
      ) : (
        <TodayPhotos shots={hook.shots} total={total} />
      )}
      {/* Shade the top for the tags and the bottom for the title. */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,16,0.6) 0%, rgba(5,8,16,0.2) 22%, rgba(5,8,16,0) 32%, rgba(5,8,16,0) 44%, rgba(5,8,16,0.5) 58%, rgba(5,8,16,0.72) 100%)",
        }}
      />
      {hook.doc ? <TodayDocView doc={hook.doc} /> : null}
      {hook.phone ? <TodayPhoneView phone={hook.phone} /> : null}
      {hook.chat ? <TodayChatView chat={hook.chat} /> : null}
      {hook.scan ? <TodayScanView scan={hook.scan} /> : null}
      <div style={{ ...tag, top: 226, left: 96, padding: "8px 52px 10px 34px", background: TODAY_YELLOW, fontWeight: 800, fontSize: 62, color: "#141414" }}>
        {hook.tag}
      </div>
      <div style={{ ...tag, top: 318, left: 0, padding: "10px 70px 12px 46px", background: "#0b0b0d", fontWeight: 500, fontSize: 46, color: COLORS.white }}>
        {hook.date.month} {hook.date.day}
        <span style={{ fontSize: 26, position: "relative", top: -18, marginLeft: 2 }}>{ordinal(hook.date.day)}</span> {hook.date.year}
      </div>
      {/* The yellow bar down the left and the golden panel. The title itself has no background: only its letters, on the photo (the owner, 26/12). */}
      <div style={{ position: "absolute", left: 0, width: 96, top: TITLE_TOP - 34, height: panelBottom - TITLE_TOP + 34, background: "rgba(255,216,77,0.7)" }} />
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 0,
          top: teaserTop,
          height: panelBottom - teaserTop,
          background: "linear-gradient(90deg, rgba(118,94,12,0.9), rgba(118,94,12,0.74))",
        }}
      />
      {lines.map((line, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 120,
            top: TITLE_TOP + i * LINE,
            fontFamily: FONT_TODAY,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 106,
            lineHeight: 1,
            letterSpacing: -1,
            color: TODAY_YELLOW,
            textShadow: "0 4px 18px rgba(0,0,0,0.6), 0 2px 3px rgba(0,0,0,0.55)",
            whiteSpace: "nowrap",
          }}
        >
          {line}
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: 136,
          width: 790,
          top: teaserTop,
          height: panelBottom - teaserTop,
          display: "flex",
          alignItems: "center",
          fontFamily: FONT_BODY,
          fontWeight: 500,
          fontSize: 40,
          lineHeight: 1.42,
          color: COLORS.white,
          textShadow: "0 2px 6px rgba(0,0,0,0.35)",
        }}
      >
        {hook.teaser}
      </div>
    </AbsoluteFill>
  );
};

/** The hook for an episode's first scene, over the whole frame, whatever its style. */
export const HookView: React.FC<{ hook: Hook; channel: string }> = ({
  hook,
  channel,
}) => {
  const frame = useCurrentFrame();
  const total = hookFrames(hook);
  if (hook.style === "collage")
    return (
      <HookMontage montage={hook} channel={channel} durationInFrames={total} />
    );
  const exit = interpolate(frame, [total - EXIT, total], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const body = (() => {
    switch (hook.style) {
      case "flashcuts":
        return <FlashCuts hook={hook} total={total} />;
      case "question":
        return <Question hook={hook} total={total} />;
      case "counter":
        return <Counter hook={hook} total={total} />;
      case "versus":
        return <Versus hook={hook} total={total} />;
      case "truefalse":
        return <TrueFalse hook={hook} total={total} />;
      case "moment":
        return <Moment hook={hook} />;
      case "calendar":
        return <Calendar hook={hook} total={total} />;
      case "scale":
        return <Scale hook={hook} total={total} />;
      case "receipt":
        return <ReceiptHook hook={hook} total={total} />;
      case "split":
        return <Split hook={hook} total={total} />;
      case "notification":
        return <NotificationHook hook={hook} />;
      case "fineprint":
        return <FinePrintHook hook={hook} total={total} />;
      case "sticker":
        return <StickerHook hook={hook} total={total} />;
      case "zeros":
        return <ZerosHook hook={hook} total={total} />;
      case "hold":
        return <HoldHook hook={hook} total={total} />;
      case "globe":
        return <GlobeHook hook={hook} total={total} />;
      case "zone":
        return <ZoneHook hook={hook} total={total} />;
      case "today":
        return <TodayHook hook={hook} total={total} />;
    }
  })();
  // The calm styles leave with a plain fade; the others zoom through with a whoosh.
  const calm =
    hook.style === "receipt" || hook.style === "split" || hook.style === "notification" || hook.style === "fineprint" || hook.style === "today";
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - exit,
        transform: calm ? undefined : `scale(${1 + exit * 0.25})`,
        filter: exit && !calm ? `blur(${exit * 12}px)` : undefined,
      }}
    >
      {body}
      <Frame channel={channel} credit={hook.credit} />
      {calm ? null : <Sfx at={total - EXIT - 3} name="whoosh" volume={0.3} />}
    </AbsoluteFill>
  );
};

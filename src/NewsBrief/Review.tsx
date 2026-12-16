import { Bookmark } from "lucide-react";
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY, FONT_IPA } from "../fonts";
import { COLORS, SAFE, VIDEO } from "../theme";
import { fadeUp } from "./anim";
import { Media } from "./Media";
import { ReviewCard, ReviewScene } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CARD = { width: 840, height: 1040, top: 320 };
const sec = (s: number) => Math.round(s * VIDEO.fps);

/** The example sentence, with **word** in gold. */
const Example: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
      i % 2 ? (
        <span key={i} style={{ color: COLORS.gold, fontWeight: 800 }}>
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    )}
  </>
);

/** Big enough to read at a glance, small enough that the longest word (e.g. NEGOTIATION) fits the card. */
const wordSize = (word: string) => {
  const longest = Math.max(...word.split(" ").map((w) => w.length), 6);
  return Math.max(72, Math.min(132, Math.round(1000 / longest)));
};

const Card: React.FC<{ card: ReviewCard; next?: ReviewCard; index: number; total: number }> = ({ card, next, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = sec(card.at);
  const flipAt = sec(card.flipAt);
  const leaveAt = next ? sec(next.at) : Infinity;
  if (frame < at - 1 || frame > leaveAt + 14) return null;
  const enter = spring({ frame: frame - at, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
  const leave = next ? spring({ frame: frame - leaveAt, fps, config: { damping: 18, stiffness: 160 } }) : 0;
  const flip = spring({ frame: frame - flipAt, fps, config: { damping: 14, stiffness: 120, mass: 0.8 } });
  const angle = interpolate(flip, [0, 1], [0, 180]);
  // The bar under the prompt runs out just as the card turns over: time to recall the meaning.
  const left = interpolate(frame, [at + 8, flipAt], [1, 0], clamp);
  const x = (1 - enter) * 1000 - leave * 1200;
  const tilt = (1 - enter) * 14 - leave * 16;
  const face: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: 44,
    overflow: "hidden",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    boxShadow: "0 40px 90px rgba(0,0,0,0.55)",
  };
  return (
    <div
      style={{
        position: "absolute",
        left: (VIDEO.width - CARD.width) / 2,
        top: CARD.top,
        width: CARD.width,
        height: CARD.height,
        perspective: 2600,
        transform: `translateX(${x}px) rotate(${tilt}deg)`,
      }}
    >
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${angle}deg)` }}>
        {/* Front: the English word. */}
        <div style={{ ...face, background: COLORS.white, display: "flex", flexDirection: "column" }}>
          {card.image ? (
            <div style={{ position: "relative", height: 470, overflow: "hidden", flexShrink: 0 }}>
              <Media
                src={card.image}
                start={at}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: card.focus ?? "50% 50%",
                  transform: `scale(${1.04 + 0.06 * interpolate(frame, [at, flipAt], [0, 1], clamp)})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 28,
                  top: 28,
                  padding: "6px 18px",
                  borderRadius: 30,
                  background: COLORS.navyDeep,
                  color: COLORS.white,
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  letterSpacing: 2,
                }}
              >
                {index + 1} / {total}
              </div>
            </div>
          ) : null}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 50px" }}>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: wordSize(card.word),
                lineHeight: 1.02,
                color: COLORS.navyDeep,
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              {card.word}
            </div>
            {card.ipa || card.pos ? (
              <div style={{ marginTop: 18, fontFamily: FONT_IPA, fontStyle: "italic", fontSize: 44, color: "#5b6b7f" }}>
                {card.pos ? `(${card.pos}) ` : ""}
                {card.ipa}
              </div>
            ) : null}
            <div
              style={{
                marginTop: 40,
                fontFamily: FONT_BODY,
                fontWeight: 800,
                fontSize: 40,
                color: COLORS.red,
              }}
            >
              Nghĩa là gì?
            </div>
            <div style={{ marginTop: 16, width: 420, height: 14, borderRadius: 7, background: "#e3e8ef", overflow: "hidden" }}>
              <div style={{ width: `${left * 100}%`, height: "100%", borderRadius: 7, background: COLORS.red }} />
            </div>
          </div>
        </div>
        {/* Back: the Vietnamese meaning and an example. */}
        <div
          style={{
            ...face,
            transform: "rotateY(180deg)",
            background: `linear-gradient(160deg, #23507f 0%, ${COLORS.navyDeep} 75%)`,
            border: `8px solid ${COLORS.gold}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 64px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 56, color: COLORS.white, textTransform: "uppercase", letterSpacing: 2 }}>
            {card.word}
          </div>
          <div style={{ marginTop: 10, width: 120, height: 6, borderRadius: 3, background: COLORS.gold }} />
          <div
            style={{
              marginTop: 34,
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: card.meaning.length > 18 ? 84 : 108,
              lineHeight: 1.1,
              color: COLORS.gold,
            }}
          >
            {card.meaning}
          </div>
          <div
            style={{
              marginTop: 60,
              padding: "26px 34px",
              borderRadius: 24,
              background: "rgba(255,255,255,0.08)",
              fontFamily: FONT_BODY,
              fontWeight: 600,
              fontSize: 46,
              lineHeight: 1.3,
              color: COLORS.white,
            }}
          >
            <Example text={card.example} />
          </div>
        </div>
      </div>
    </div>
  );
};

/** Full-screen flashcard review at the end of an episode. */
export const ReviewCards: React.FC<{ scene: ReviewScene; durationInFrames: number }> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [0, 1], clamp);
  const current = [...scene.cards].reverse().find((c) => frame >= sec(c.at)) ?? scene.cards[0];
  const ctaAt = scene.cta ? sec(scene.cta.at) : Infinity;
  const cta = scene.cta ? spring({ frame: frame - ctaAt, fps, config: { damping: 11 } }) : 0;
  const pulse = frame >= ctaAt ? 1 + 0.04 * Math.sin((frame - ctaAt) / 4) : 1;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #24558f 0%, ${COLORS.navyDark} 50%, ${COLORS.navyDeep} 100%)`,
        opacity: 1 - exit,
        overflow: "hidden",
      }}
    >
      {current.image ? (
        <Media
          key={current.image}
          src={current.image}
          start={sec(current.at)}
          style={{
            position: "absolute",
            inset: -80,
            width: "calc(100% + 160px)",
            height: "calc(100% + 160px)",
            objectFit: "cover",
            filter: "blur(40px) brightness(0.35) saturate(1.2)",
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          opacity: 0.07,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        style={{
          ...fadeUp(frame, 0, 12, -20),
          position: "absolute",
          top: SAFE.top + 20,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            padding: "6px 22px",
            background: COLORS.red,
            color: COLORS.white,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 30,
            letterSpacing: 3,
          }}
        >
          {scene.kicker ?? "QUICK REVIEW"}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 900, fontSize: 64, color: COLORS.white, textShadow: "0 6px 24px rgba(0,0,0,0.5)" }}>
          {scene.title ?? "Words from today's news"}
        </div>
      </div>
      {scene.cards.map((card, i) => (
        <Card key={card.word} card={card} next={scene.cards[i + 1]} index={i} total={scene.cards.length} />
      ))}
      {scene.cta ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: CARD.top + CARD.height + 50,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, cta * 2),
            transform: `scale(${interpolate(cta, [0, 1], [0.6, 1]) * pulse})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "20px 44px",
              borderRadius: 60,
              background: COLORS.gold,
              color: COLORS.navyDeep,
              fontFamily: FONT_BODY,
              fontWeight: 900,
              fontSize: 48,
              boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
            }}
          >
            <Bookmark size={52} strokeWidth={3} fill={COLORS.navyDeep} />
            {scene.cta.text}
          </div>
        </div>
      ) : null}
      {scene.credit ? (
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            right: VIDEO.width - SAFE.right,
            bottom: VIDEO.height - SAFE.bottom,
            textAlign: "center",
            fontFamily: FONT_BODY,
            fontSize: 18,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          {scene.credit}
        </div>
      ) : null}
      {scene.cards.map((card) => (
        <React.Fragment key={card.word}>
          <Sequence from={sec(card.at)} durationInFrames={fps}>
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.3} />
          </Sequence>
          <Sequence from={sec(card.flipAt)} durationInFrames={fps}>
            <Audio src={staticFile("sfx/pop.wav")} volume={0.4} />
          </Sequence>
        </React.Fragment>
      ))}
      {scene.cta ? (
        <Sequence from={ctaAt} durationInFrames={2 * fps}>
          <Audio src={staticFile("sfx/chime.wav")} volume={0.35} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

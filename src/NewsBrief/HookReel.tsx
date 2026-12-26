import React from "react";
import { AbsoluteFill, Series } from "remotion";
import "../fonts";
import { FONT_BODY } from "../fonts";
import { COLORS } from "../theme";
import { HookView, hookFrames } from "./Hooks";
import { Hook } from "./types";

/** Vietnamese names of the hook styles, as used in docs/FORMAT.md. */
export const HOOK_NAMES: Record<Hook["style"], string> = {
  counter: "Số chạy",
  flashcuts: "Cắt nhanh",
  question: "Câu hỏi bỏ ngỏ",
  versus: "Trước / Sau",
  truefalse: "Đúng hay sai",
  collage: "Ghép ảnh",
  moment: "Khoảnh khắc",
  calendar: "Lịch đếm ngược",
  scale: "Cán cân",
  receipt: "Hóa đơn",
  split: "Tách đôi",
  notification: "Thông báo",
  fineprint: "Chữ nhỏ",
  sticker: "Tem giá",
  zeros: "Đếm số 0",
  hold: "Tạm giữ",
  globe: "Quả địa cầu",
  zone: "Vùng trên bản đồ",
  today: "Bản tin hôm nay",
};

export const hookReelFrames = (hooks: Hook[]) =>
  hooks.reduce((total, hook) => total + hookFrames(hook) + 15, 0);

/**
 * Every hook option for one episode back to back, each tagged with its number and style, for
 * choosing an opener. Not for publishing.
 */
export const HookReel: React.FC<{ hooks: Hook[]; channel: string }> = ({
  hooks,
  channel,
}) => (
  <AbsoluteFill style={{ background: COLORS.navyDeep }}>
    <Series>
      {hooks.map((hook, i) => (
        <Series.Sequence key={i} durationInFrames={hookFrames(hook) + 15}>
          <HookView hook={hook} channel={channel} />
          <div
            style={{
              position: "absolute",
              left: 24,
              top: 24,
              padding: "6px 16px",
              borderRadius: 8,
              background: "rgba(0,0,0,0.75)",
              color: COLORS.white,
              fontFamily: FONT_BODY,
              fontWeight: 800,
              fontSize: 26,
            }}
          >
            Phương án {i + 1}/{hooks.length} · {HOOK_NAMES[hook.style]}
          </div>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

import React from "react";
import { Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { VIDEO } from "../theme";

/** Video clips are told apart from photos by their extension. */
export const isClip = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

/**
 * A photo, or a muted video clip that starts playing at frame `start` of the parent sequence,
 * `clipFrom` seconds into the file. Both take the same style, so a shot can swap one for the
 * other without changing its framing.
 */
export const Media: React.FC<{
  src: string;
  style: React.CSSProperties;
  start?: number;
  clipFrom?: number;
  /** Playback speed of a clip, e.g. 0.8 for slow motion. */
  rate?: number;
}> = ({ src, style, start = 0, clipFrom = 0, rate = 1 }) => {
  if (!isClip(src)) return <Img src={staticFile(src)} style={style} />;
  return (
    <Sequence from={start} layout="none">
      <OffthreadVideo
        src={staticFile(src)}
        muted
        playbackRate={rate}
        trimBefore={Math.round(clipFrom * VIDEO.fps)}
        style={style}
      />
    </Sequence>
  );
};

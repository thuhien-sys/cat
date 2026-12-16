import React from "react";
import { AbsoluteFill, Audio, Sequence, Series, staticFile } from "remotion";
import "../fonts";
import { BrandCard } from "./Brand";
import { COLORS, VIDEO } from "../theme";
import { Header } from "./Header";
import { HookView, hookFrames } from "./Hooks";
import { HookMontage, montageFrames } from "./Montage";
import { NewsScreen, OPENER_FRAMES, ScreenBackground, Ticker } from "./NewsScreen";
import { CardPanel, NewsPanel, PatternPanel, QuizPanel, VerbListPanel } from "./Panels";
import { QuizSounds } from "./Quiz";
import { ReviewCards } from "./Review";
import { StoryView } from "./Story";
import { Episode, isFullScreen, Scene, ScreenScene, StoryScene } from "./types";

export const sceneFrames = (scene: Scene) => Math.round(scene.seconds * VIDEO.fps);

export const episodeFrames = (episode: Episode) =>
  episode.scenes.reduce((total, scene) => total + sceneFrames(scene), 0);

/**
 * Frames a scene's panel (and, for the first scene, the channel header) is already into its
 * entrance at frame 0: with opener "none" the hook lands fully composed on the first frame.
 */
const leadFrames = (scene: Scene) => (!isFullScreen(scene) && scene.opener === "none" ? -OPENER_FRAMES.none : 0);

const ScenePanel: React.FC<{ scene: ScreenScene; durationInFrames: number }> = ({ scene, durationInFrames }) => {
  switch (scene.type) {
    case "news":
      return <NewsPanel scene={scene} durationInFrames={durationInFrames} />;
    case "verbList":
      return <VerbListPanel scene={scene} durationInFrames={durationInFrames} />;
    case "patterns":
      return <PatternPanel scene={scene} durationInFrames={durationInFrames} />;
    case "card":
      return <CardPanel scene={scene} durationInFrames={durationInFrames} />;
    case "quiz":
      return <QuizPanel scene={scene} durationInFrames={durationInFrames} />;
  }
};

const VoiceSlice: React.FC<{ src: string; voice: NonNullable<Scene["voice"]> }> = ({ src, voice }) => {
  const fps = VIDEO.fps;
  return (
    <Sequence from={Math.round((voice.at ?? 0.3) * fps)}>
      <Audio
        src={staticFile(src)}
        trimBefore={Math.round(voice.from * fps)}
        durationInFrames={Math.round((voice.to - voice.from) * fps)}
      />
    </Sequence>
  );
};

const SLOGAN = "Understand the news. Learn the language.";

export const NewsBrief: React.FC<{ episode: Episode }> = ({ episode }) => {
  // Brand scenes cover the whole frame, header and ticker included, so they go on top.
  const stories = episode.scenes.filter((scene): scene is StoryScene => scene.type === "story");
  const starts = episode.scenes.map((_, i) =>
    episode.scenes.slice(0, i).reduce((total, scene) => total + sceneFrames(scene), 0),
  );
  return (
    <AbsoluteFill style={{ background: COLORS.navy }}>
      {episode.audio && !episode.scenes.some((scene) => scene.voice) ? <Audio src={staticFile(episode.audio)} /> : null}
      {episode.music ? <Audio src={staticFile(episode.music)} volume={episode.musicVolume ?? 0.1} loop /> : null}
      <ScreenBackground backgroundVideo={episode.backgroundVideo} />
      <Series>
        {episode.scenes.map((scene, i) => {
          const frames = sceneFrames(scene);
          return (
            <Series.Sequence key={i} durationInFrames={frames}>
              {!isFullScreen(scene) ? (
                <>
                  <NewsScreen episode={episode} scene={scene} durationInFrames={frames} />
                  <Sequence from={-leadFrames(scene)} durationInFrames={frames + leadFrames(scene)} layout="none">
                    <ScenePanel scene={scene} durationInFrames={frames + leadFrames(scene)} />
                  </Sequence>
                </>
              ) : null}
              {scene.type === "quiz" ? <QuizSounds scene={scene} /> : null}
              {episode.audio && scene.voice ? <VoiceSlice src={episode.audio} voice={scene.voice} /> : null}
            </Series.Sequence>
          );
        })}
      </Series>
      <Ticker source={episode.source} date={episode.date} items={episode.tickers} totalFrames={episodeFrames(episode)} />
      <Sequence from={-leadFrames(episode.scenes[0])} layout="none">
        <Header channel={episode.channel} />
      </Sequence>
      {episode.scenes.map((scene, i) =>
        scene.type === "story" ? (
          <Sequence key={`story-${i}`} from={starts[i]} durationInFrames={sceneFrames(scene)}>
            <StoryView
              scene={scene}
              channel={episode.channel}
              date={episode.date}
              index={stories.indexOf(scene)}
              count={stories.length}
              durationInFrames={sceneFrames(scene)}
            />
          </Sequence>
        ) : null,
      )}
      {episode.scenes.map((scene, i) =>
        !isFullScreen(scene) && scene.montage ? (
          <Sequence key={`montage-${i}`} from={starts[i]} durationInFrames={montageFrames(scene.montage)}>
            <HookMontage
              montage={scene.montage}
              channel={episode.channel}
              durationInFrames={montageFrames(scene.montage)}
            />
          </Sequence>
        ) : null,
      )}
      {episode.scenes.map((scene, i) =>
        (!isFullScreen(scene) || scene.type === "story") && scene.hook ? (
          <Sequence key={`hook-${i}`} from={starts[i]} durationInFrames={hookFrames(scene.hook)}>
            <HookView hook={scene.hook} channel={episode.channel} />
          </Sequence>
        ) : null,
      )}
      {episode.scenes.map((scene, i) =>
        scene.type === "review" ? (
          <Sequence key={`review-${i}`} from={starts[i]} durationInFrames={sceneFrames(scene)}>
            <ReviewCards scene={scene} durationInFrames={sceneFrames(scene)} />
          </Sequence>
        ) : null,
      )}
      {episode.scenes.map((scene, i) =>
        scene.type === "brand" ? (
          <Sequence key={`brand-${i}`} from={starts[i]} durationInFrames={sceneFrames(scene)}>
            <BrandCard
              scene={scene}
              channel={episode.channel}
              slogan={SLOGAN}
              date={episode.date}
              durationInFrames={sceneFrames(scene)}
            />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};

import React from 'react';
import {AbsoluteFill, Sequence, Series, getInputProps} from 'remotion';
import storyboard from './storyboard.json';
import theme from './theme.json';
import {BeforeAfter, ClosingScene, CodeDemo, DesignDecision, IntroTitle, WebsiteShowcase} from './components/scenes';
import {SceneTransition} from './components/base';
import {TitleCard} from './components/titles';

export type Scene = (typeof storyboard)[number];
const kinds: Record<string, React.FC<{s: Scene}>> = {intro: IntroTitle, showcase: WebsiteShowcase, decision: DesignDecision, compare: BeforeAfter, code: CodeDemo, closing: ClosingScene};
export const totalFrames = storyboard.reduce((n, s) => n + s.seconds * theme.video.fps, 0);
const card = theme.motion.titleCardFrames;

export const CaseStudy: React.FC = () => (
  <AbsoluteFill style={{background: theme.color.cream}}>
    <Series>
      {storyboard.map((s) => {
        const C = kinds[s.kind];
        return (
          <Series.Sequence key={s.id} durationInFrames={s.seconds * theme.video.fps}>
            <SceneTransition>
              {s.kind === 'intro' ? <C s={s} /> : (
                <>
                  <Sequence durationInFrames={card}><TitleCard number={s.id} title={s.title} /></Sequence>
                  <Sequence from={card}><C s={s} /></Sequence>
                </>
              )}
            </SceneTransition>
          </Series.Sequence>
        );
      })}
    </Series>
    {/* Marks review copies, made with --props='{"preview":true}'. */}
    {getInputProps().preview ? <div style={{position: 'absolute', right: 32, top: 24, padding: '8px 20px', background: theme.color.ink, color: theme.color.cream, font: `700 ${theme.type.label}px ${theme.font.body}`}}>PREVIEW · NOT FINAL</div> : null}
  </AbsoluteFill>
);

import React from 'react';
import {AbsoluteFill, Audio, Sequence, Series, useCurrentFrame} from 'remotion';
import film_ from './film.json';
import envelope from './envelope.json';
import {SCENES} from './scenes';
import {Narrator} from './Narrator';
import {C, film, Headline, lin, sans} from './ui';

const FPS = 30, VOICE_AT = 12;
export const totalFrames = film_.reduce((n, s) => n + s.seconds * FPS, 0);
const starts = film_.map((_, i) => film_.slice(0, i).reduce((n, s) => n + s.seconds * FPS, 0));
const levels = new Array<number>(totalFrames).fill(0);
envelope.forEach((e, i) => e.forEach((v, k) => { levels[starts[i] + VOICE_AT + k] = v; }));

const Scene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const s = film_[i], n = s.seconds * FPS;
  const Body = SCENES[s.id];
  const out = i === film_.length - 1 ? 1 : lin(f, n - 8, n, 1, 0);
  return (
    <AbsoluteFill style={{opacity: Math.min(lin(f, 0, 10), out)}}>
      {s.id !== 'opening' && <Headline title={s.title} support={s.support} />}
      <Body />
    </AbsoluteFill>
  );
};

export const CaseStudy: React.FC = () => (
  <AbsoluteFill style={{background: C.cream, fontFamily: sans}}>
    <Series>{film_.map((s, i) => <Series.Sequence key={s.id} durationInFrames={s.seconds * FPS}><Scene i={i} /></Series.Sequence>)}</Series>
    {film_.map((s, i) => (
      <Sequence key={s.id} from={starts[i] + VOICE_AT}><Audio src={film(`vo/n${String(i + 1).padStart(2, '0')}.mp3`)} /></Sequence>
    ))}
    <Narrator levels={levels} offset={0} />
  </AbsoluteFill>
);

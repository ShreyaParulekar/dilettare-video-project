import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import theme from '../theme.json';
import layout from '../layout.json';
import assets from '../assets.json';
import ready from '../ready.json';
import starts from '../starts.json';

export const t = theme;
export type Zone = keyof typeof layout;
export type AssetId = keyof typeof assets;
export const isReady = (id: AssetId) => (ready as Record<string, boolean>)[id] === true;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Box: React.FC<{zone: Zone; children?: React.ReactNode; style?: React.CSSProperties}> = ({zone, children, style}) => {
  const z = layout[zone];
  return <div style={{position: 'absolute', left: z.x, top: z.y, width: z.w, height: z.h, ...style}}>{children}</div>;
};

export const Enter: React.FC<{delay?: number; children: React.ReactNode}> = ({delay = 0, children}) => {
  const p = interpolate(useCurrentFrame() - delay, [0, t.motion.enterFrames], [0, 1], clamp);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * t.motion.rise}px)`, height: '100%'}}>{children}</div>;
};

/** Fade between chapters. */
export const SceneTransition: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {durationInFrames: d} = useVideoConfig();
  const n = t.motion.transitionFrames;
  const o = interpolate(useCurrentFrame(), [0, n, d - n, d - 1], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/** Real media when the file exists, otherwise a labelled placeholder. `pan` scrolls a tall screenshot. */
export const Asset: React.FC<{id: AssetId; pan?: boolean}> = ({id, pan}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const a = assets[id];
  const y = pan ? interpolate(frame, [30, durationInFrames - 30], [0, 100], clamp) : 0;
  const fill: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${y}%`};
  if (isReady(id)) return /\.(mp4|webm)$/.test(a.file) ? <OffthreadVideo muted src={staticFile(a.file)} trimBefore={Math.round(((starts as Record<string, number>)[id] ?? 0) * fps)} playbackRate={'playbackRate' in a ? a.playbackRate : 1} style={{...fill, objectFit: 'contain'}} /> : <Img src={staticFile(a.file)} style={fill} />;
  return (
    <div style={{...fill, boxSizing: 'border-box', border: `3px dashed ${t.color.line}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 24, gap: 12, font: `500 ${t.type.label}px ${t.font.body}`, color: t.color.muted}}>
      <strong>PLACEHOLDER</strong><span>{a.need}</span>
    </div>
  );
};

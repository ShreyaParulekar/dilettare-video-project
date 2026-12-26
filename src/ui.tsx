import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';

export const C = {cream: '#FFF0E0', peach: '#F5E0CC', brown: '#4A2E17', red: '#C94A3B', yellow: '#FFE481', white: '#FFF9F2'};
export const display = "'Mouse Memoirs', sans-serif";
export const sans = "'Geist Sans', sans-serif";
/** The media area: every scene keeps inside it, so the narrator column stays clear. */
export const M = {x: 80, y: 244, w: 1560, h: 786};

export const film = (name: string) => staticFile(`film/${name}`);
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const lin = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

export const Rise: React.FC<{at?: number; y?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at = 0, y = 30, style, children}) => {
  const f = useCurrentFrame();
  return <div style={{opacity: lin(f, at, at + 14), translate: `0 ${lin(f, at, at + 18, y, 0)}px`, ...style}}>{children}</div>;
};

export const Box: React.FC<{x: number; y: number; w: number; h: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>
);

export const Headline: React.FC<{title: string; support: string}> = ({title, support}) => (
  <Box x={M.x} y={44} w={1760} h={180}>
    <Rise at={2}><div style={{fontFamily: display, fontSize: 112, lineHeight: 1, color: C.brown}}>{title}</div></Rise>
    <Rise at={8} y={16}><div style={{fontSize: 30, color: C.brown, marginTop: 8, display: 'flex', alignItems: 'center', gap: 16}}>
      <span style={{width: 44, height: 6, borderRadius: 3, background: C.red}} />{support}
    </div></Rise>
  </Box>
);

const BAR = 46;
/** A desktop browser window. The screen is (w) x (h - 46). */
export const Browser: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({x, y, w, h, children}) => (
  <Box x={x} y={y} w={w} h={h} style={{borderRadius: 18, overflow: 'hidden', background: C.cream, boxShadow: '0 22px 60px rgba(74,46,23,0.22)', border: '2px solid rgba(74,46,23,0.35)'}}>
    <div style={{height: BAR, background: C.peach, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20, borderBottom: '2px solid rgba(74,46,23,0.18)'}}>
      {[C.red, C.yellow, C.brown].map((c) => <span key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
    </div>
    <div style={{position: 'relative', height: h - BAR - 4, overflow: 'hidden'}}>{children}</div>
  </Box>
);

/** An image that fills its parent, with an optional slow zoom toward `focus`. */
export const Shot: React.FC<{src: string; fit?: 'cover' | 'contain'; position?: string; zoom?: [number, number]; focus?: string; frames?: number}> = ({src, fit = 'cover', position = 'top center', zoom = [1, 1], focus = '50% 50%', frames = 300}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Img src={film(src)} style={{width: '100%', height: '100%', objectFit: fit, objectPosition: position, scale: String(interpolate(f, [0, frames], zoom, {extrapolateRight: 'clamp'})), transformOrigin: focus}} />
    </AbsoluteFill>
  );
};

/** Shows one child at a time, crossfading at the given frames. */
export const Steps: React.FC<{at: number[]; children: React.ReactNode[]; fade?: number}> = ({at, children, fade = 8}) => {
  const f = useCurrentFrame();
  return <>{React.Children.map(children, (c, i) => (f >= at[i] && (i === at.length - 1 || f < at[i + 1] + fade)
    ? <AbsoluteFill style={{opacity: i ? lin(f, at[i], at[i] + fade) : 1}}>{c}</AbsoluteFill> : null))}</>;
};

export const Label: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <span style={{display: 'inline-block', fontSize: 26, fontWeight: 600, color: C.brown, background: C.yellow, border: `2px solid ${C.brown}`, borderRadius: 99, padding: '10px 24px', ...style}}>{children}</span>
);

import React from 'react';
import {Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Asset, AssetId, Box, Enter, t} from './base';
import {Callouts} from './Callout';
import {DeviceFrame} from './DeviceFrame';
import {SectionTitle} from './titles';
import code from '../code.json';
import type {Scene} from '../Video';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const Screen: React.FC<{id: AssetId; pan?: boolean}> = ({id, pan}) => (
  <DeviceFrame device={/mobile/.test(id) ? 'phone' : 'browser'}><Asset id={id} pan={pan} /></DeviceFrame>
);
/** Splits the available time between several screens. */
const Beats: React.FC<{ids: AssetId[]}> = ({ids}) => {
  const {durationInFrames} = useVideoConfig();
  const frames = durationInFrames - t.motion.titleCardFrames;
  const each = Math.floor(frames / ids.length);
  return <>{ids.map((id, i) => (
    <Sequence key={id} from={i * each} durationInFrames={i === ids.length - 1 ? frames - i * each : each} layout="none"><Enter><Screen id={id} /></Enter></Sequence>
  ))}</>;
};
const Head: React.FC<{s: Scene}> = ({s}) => <SectionTitle number={s.id} label={s.label} heading={s.heading} />;

export const IntroTitle: React.FC<{s: Scene}> = ({s}) => (
  <>
    <Box zone="left" style={{top: 200}}><Enter>
      <div style={{font: `600 ${t.type.label}px ${t.font.body}`, letterSpacing: '0.16em', color: t.color.espresso}}>{s.label}</div>
      <div style={{font: `800 ${t.type.hero}px/1.05 ${t.font.display}`, color: t.color.ink, margin: '24px 0 48px'}}>{s.heading}</div>
      {s.text.map((x) => <div key={x} style={{font: `500 ${t.type.body}px/1.4 ${t.font.body}`, color: t.color.ink, marginBottom: 16}}>{x}</div>)}
    </Enter></Box>
    <Box zone="right"><Enter delay={15}><Screen id={s.assets[0] as AssetId} /></Enter></Box>
  </>
);
export const WebsiteShowcase: React.FC<{s: Scene}> = ({s}) => (
  <><Head s={s} /><Box zone="main"><Beats ids={s.assets as AssetId[]} /></Box><Box zone="note"><Callouts items={s.text} /></Box></>
);
export const DesignDecision = WebsiteShowcase;

/** Two views in identical frames, revealed by a wipe, panning together. */
export const BeforeAfter: React.FC<{s: Scene}> = ({s}) => {
  const wipe = interpolate(useCurrentFrame(), [15, 45], [100, 0], clamp);
  const [a, b] = s.assets as AssetId[];
  const [labelA, labelB, ...rest] = s.text;
  const caption: React.CSSProperties = {font: `600 ${t.type.label}px ${t.font.body}`, color: t.color.ink, marginBottom: 16};
  return (
    <><Head s={s} />
      <Box zone="left" style={{height: 580}}><div style={caption}>{labelA}</div><Screen id={a} pan /></Box>
      <Box zone="right" style={{height: 580, clipPath: `inset(-80px ${wipe}% -80px 0)`}}><div style={caption}>{labelB}</div><Screen id={b} pan /></Box>
      {rest.length > 0 && <Box zone="stage" style={{top: 940, height: 60, font: `500 ${t.type.body}px ${t.font.body}`, color: t.color.muted}}>{rest.join(' · ')}</Box>}
    </>
  );
};
export const CodeDemo: React.FC<{s: Scene}> = ({s}) => {
  const {durationInFrames} = useVideoConfig();
  const half = Math.floor((durationInFrames - t.motion.titleCardFrames) / 2);
  const [before, after] = s.assets as AssetId[];
  return (
    <><Head s={s} />
      <Box zone="left" style={{width: 600, background: t.color.code, color: t.color.paper, borderRadius: t.radius.card, padding: 32, boxSizing: 'border-box', overflow: 'hidden'}}>
        {/* Only the real excerpt from public/code/excerpt.txt is ever shown. */}
        <pre style={{margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', font: `400 ${t.type.code}px/1.6 ${t.font.mono}`, fontVariantLigatures: 'none'}}>{code || 'PLACEHOLDER: your real code excerpt'}</pre>
      </Box>
      <Box zone="left" style={{left: 728, width: 600}}>
        <Sequence durationInFrames={half} layout="none"><Screen id={before} /></Sequence>
        <Sequence from={half} layout="none"><Enter><Screen id={after} /></Enter></Sequence>
      </Box>
      <Box zone="note"><Callouts items={s.text} /></Box></>
  );
};
export const ClosingScene: React.FC<{s: Scene}> = ({s}) => (
  <><Head s={s} /><Box zone="main"><Screen id={s.assets[0] as AssetId} pan /></Box><Box zone="note"><Callouts items={s.text} /></Box></>
);

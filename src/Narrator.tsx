import React from 'react';
import {Img, useCurrentFrame} from 'remotion';
import {Box, C, film} from './ui';

/** The narrator: one approved illustration, gently breathing, with a ring that follows the voice. */
export const Narrator: React.FC<{levels: number[]; offset: number}> = ({levels, offset}) => {
  const f = useCurrentFrame();
  const at = (k: number) => levels[k - offset] ?? 0;
  const v = (at(f - 1) + at(f) + at(f + 1)) / 3;
  const bob = Math.sin((f / 30) * Math.PI * 0.55);
  const D = 196;
  return (
    <Box x={1678} y={836} w={D} h={D}>
      <div style={{position: 'absolute', inset: -10 - v * 14, borderRadius: '50%', border: `5px solid ${C.red}`, opacity: 0.25 + Math.min(1, v * 2) * 0.6}} />
      <div style={{width: D, height: D, borderRadius: '50%', overflow: 'hidden', border: `6px solid ${C.white}`, boxSizing: 'border-box', boxShadow: '0 10px 30px rgba(74,46,23,0.3)'}}>
        <Img src={film('avatar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', scale: String(1.05 + bob * 0.008), translate: `0 ${bob * 1.6 + v * 1.5}px`, rotate: `${Math.sin(f / 47) * 0.7}deg`}} />
      </div>
    </Box>
  );
};

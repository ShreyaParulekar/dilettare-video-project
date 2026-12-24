import React from 'react';
import {Box, Enter, t} from './base';
const Label: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{font: `600 ${t.type.label}px ${t.font.body}`, letterSpacing: '0.16em', color: t.color.espresso}}>{children}</div>
);
export const SectionTitle: React.FC<{number: string; label: string; heading: string}> = ({number, label, heading}) => (
  <Box zone="header"><Enter><Label>{number} · {label}</Label>
    <div style={{font: `800 ${t.type.title}px/1.1 ${t.font.display}`, color: t.color.ink, marginTop: 16}}>{heading}</div>
  </Enter></Box>
);
/** Full-screen chapter card shown before each chapter's content. */
export const TitleCard: React.FC<{number: string; title: string}> = ({number, title}) => (
  <Box zone="stage" style={{top: 360, height: 360}}><Enter><Label>CHAPTER {number}</Label>
    <div style={{font: `800 ${t.type.hero}px/1.05 ${t.font.display}`, color: t.color.ink, marginTop: 24, maxWidth: 1500}}>{title}</div>
  </Enter></Box>
);

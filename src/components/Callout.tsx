import React from 'react';
import {Enter, t} from './base';
/** Numbered design-decision callouts. */
export const Callouts: React.FC<{items: string[]}> = ({items}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
    {items.map((text, i) => (
      <Enter key={text} delay={12 + i * 14}>
        <div style={{background: t.color.paper, border: `1px solid ${t.color.line}`, borderRadius: t.radius.card, padding: 32}}>
          <div style={{font: `600 ${t.type.label}px ${t.font.body}`, color: t.color.espresso, marginBottom: 8}}>{String(i + 1).padStart(2, '0')}</div>
          <div style={{font: `500 ${t.type.body}px/1.35 ${t.font.body}`, color: t.color.ink}}>{text}</div>
        </div>
      </Enter>
    ))}
  </div>
);

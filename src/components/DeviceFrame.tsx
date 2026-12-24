import React from 'react';
import {t} from './base';
export const DeviceFrame: React.FC<{device: 'browser' | 'phone'; children: React.ReactNode}> = ({device, children}) =>
  device === 'phone' ? (
    <div style={{height: '100%', maxWidth: '100%', aspectRatio: '390 / 844', margin: '0 auto', border: `12px solid ${t.color.ink}`, borderRadius: 52, overflow: 'hidden', background: t.color.paper, boxSizing: 'border-box'}}>{children}</div>
  ) : (
    // Screen area keeps the 1440 x 900 capture ratio, so screenshots are never cropped at the sides.
    <div style={{height: '100%', containerType: 'size'}}>
      <div style={{width: 'min(100cqw, calc((100cqh - 46px) * 1.6))', margin: '0 auto', background: t.color.paper, border: `1px solid ${t.color.line}`, borderRadius: t.radius.frame, overflow: 'hidden', boxShadow: '0 24px 60px rgba(28,23,20,0.12)'}}>
        <div style={{height: 44, display: 'flex', gap: 8, alignItems: 'center', paddingLeft: 20, borderBottom: `1px solid ${t.color.line}`}}>
          {[0, 1, 2].map((i) => <span key={i} style={{width: 12, height: 12, borderRadius: 6, background: t.color.line}} />)}
        </div>
        <div style={{aspectRatio: '16 / 10'}}>{children}</div>
      </div>
    </div>
  );

import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {Box, Browser, C, display, film, Label, lin, M, Rise, sans, Shot, Steps} from './ui';
import message from '../public/film/message.json';

const Opening: React.FC = () => (
  <>
    <Box x={M.x} y={250} w={600} h={600}>
      <Rise at={4}><div style={{fontFamily: display, fontSize: 210, lineHeight: 0.9, color: C.brown}}>Dilettare</div></Rise>
      <Rise at={14}><div style={{width: 90, height: 10, borderRadius: 5, background: C.red, margin: '26px 0'}} /></Rise>
      <Rise at={18}><div style={{fontFamily: display, fontSize: 58, color: C.red}}>Design engineering case study</div></Rise>
      <Rise at={26}><div style={{fontSize: 30, lineHeight: 1.5, color: C.brown, marginTop: 14}}>Website design · Code · Backend<br />Testing · Deployment</div></Rise>
    </Box>
    <Rise at={10} y={60}><Browser x={700} y={140} w={1140} h={664}><Shot src="home.jpg" zoom={[1, 1.04]} /></Browser></Rise>
  </>
);

const College: React.FC = () => {
  const f = useCurrentFrame();
  const w = 1180, scrollable = w * (8050 / 2880) - (M.h - 50);
  return (
    <>
      <Browser x={M.x} y={M.y} w={w} h={M.h}>
        <Img src={film('orig-full.jpg')} style={{width: '100%', translate: `0 ${-lin(f, 50, 390, 0, scrollable)}px`}} />
      </Browser>
      {['Introduction', 'Story', 'Menu', 'Prices', 'Ordering'].map((s, i) => (
        <Rise key={s} at={20 + i * 14} style={{position: 'absolute', left: 1330, top: M.y + 80 + i * 92}}><Label>{s}</Label></Rise>
      ))}
    </>
  );
};

const Chip: React.FC<{x: number; at: number; big: string; small: string; on?: boolean}> = ({x, at, big, small, on}) => (
  <Box x={x} y={420} w={420} h={360}>
    <Rise at={at} y={50}>
      <div style={{height: 360, borderRadius: 36, background: on ? C.brown : C.peach, color: on ? C.cream : C.brown, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, textAlign: 'center', padding: 30, boxSizing: 'border-box'}}>
        <div style={{fontFamily: display, fontSize: 92, lineHeight: 0.95}}>{big}</div>
        <div style={{fontSize: 28}}>{small}</div>
      </div>
    </Rise>
  </Box>
);
const Arrow: React.FC<{x: number; at: number}> = ({x, at}) => (
  <Box x={x} y={545} w={80} h={100}><Rise at={at}><div style={{fontSize: 80, color: C.red, textAlign: 'center'}}>→</div></Rise></Box>
);
const Gap: React.FC = () => (
  <>
    <Chip x={130} at={12} big="One page" small="The college project" />
    <Arrow x={570} at={80} />
    <Chip x={670} at={90} big="Google Forms" small="How orders were collected" />
    <Arrow x={1110} at={180} />
    <Chip x={1210} at={190} big="A full website" small="Browsing and ordering, together" on />
  </>
);

const Explore: React.FC = () => {
  const card = (file: string, name: string, i: number) => (
    <Box key={file} x={M.x + i * 790} y={M.y + 40} w={770} h={640}>
      <Rise at={6 + i * 8} y={60}>
        <div style={{height: 560, borderRadius: 26, background: C.white, border: `2px solid rgba(74,46,23,0.3)`, overflow: 'hidden', position: 'relative'}}>
          <Shot src={file} fit="contain" position="center" />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22}}>
          <span style={{fontFamily: display, fontSize: 52, color: C.brown}}>{name}</span>
          <Label style={{background: C.peach, fontSize: 22}}>Not used</Label>
        </div>
      </Rise>
    </Box>
  );
  return (
    <Steps at={[0, 250]} fade={12}>
      {[
        <AbsoluteFill key="a">{card('explore/e1.jpg', 'Stacked photo collection', 0)}{card('explore/e2.jpg', 'A simpler baker’s story', 1)}</AbsoluteFill>,
        <AbsoluteFill key="b" style={{background: C.cream, top: M.y, height: 'auto'}}><AbsoluteFill style={{top: -M.y}}>{card('explore/e3.jpg', 'Icon-led menu', 0)}{card('explore/e4.jpg', 'Big wordmark footer', 1)}</AbsoluteFill></AbsoluteFill>,
      ]}
    </Steps>
  );
};

const PAGES: [string, string][] = [
  ['canvas.jpg', 'Designed in Framer'], ['home.jpg', 'Home'], ['menu-hero.jpg', 'Menu'],
  ['menu-classics.jpg', 'Menu categories'], ['dessert.jpg', 'Dessert page'], ['about.jpg', 'About'],
];
const PAGE_AT = [0, 120, 240, 350, 460, 560];
const Page: React.FC<{src: string; name: string; i: number}> = ({src, name, i}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.cream}}>
      {i === 0
        ? <Img src={film(src)} style={{width: '62%', marginLeft: '19%', translate: `0 ${-lin(f, 20, 130, 0, 560)}px`}} />
        : <Shot src={src} zoom={[1, 1.02]} focus="50% 0%" frames={PAGE_AT[i] + 120} />}
      <Box x={28} y={662} w={600} h={60}><Label>{name}</Label></Box>
    </AbsoluteFill>
  );
};
const Final: React.FC = () => (
  <Browser x={M.x + 140} y={M.y} w={1280} h={M.h}>
    <Steps at={PAGE_AT} fade={12}>{PAGES.map(([s, n], i) => <Page key={s} src={s} name={n} i={i} />)}</Steps>
  </Browser>
);

/** Frames are matched to the narration: first tub, second tub, cart, details. */
const ORDER_AT = [0, 70, 110, 160, 200, 255, 345, 390, 430, 470, 560, 760];
const ORDER = ['dessert.jpg', 'prod02.jpg', 'prod04.jpg', 'prod05.jpg', 'prod06.jpg', 'prod07.jpg', 'prod09.jpg', 'prod10.jpg', 'prod10.jpg', 'cart.jpg', 'details.jpg', 'details.jpg'];
const Config: React.FC<{at: number; n: string; text: string}> = ({at, n, text}) => (
  <Rise at={at}>
    <div style={{background: C.white, borderRadius: 22, border: `2px solid ${C.brown}`, padding: '20px 26px', marginBottom: 20, color: C.brown}}>
      <div style={{fontSize: 22, fontWeight: 600, color: C.red}}>{n}</div>
      <div style={{fontSize: 27, margin: '6px 0'}}>{text}</div>
      <div style={{fontFamily: display, fontSize: 58, lineHeight: 1}}>₹429 · Qty 1</div>
    </div>
  </Rise>
);
const Order: React.FC = () => (
  <>
    <Browser x={M.x} y={M.y} w={1040} h={M.h}>
      <Steps at={ORDER_AT}>
        {ORDER.map((s, i) => (
          <AbsoluteFill key={i} style={{background: C.cream}}>
            <Shot src={s} fit={s === 'dessert.jpg' ? 'cover' : 'contain'} position={s === 'dessert.jpg' ? '50% 40%' : 'center'} />
          </AbsoluteFill>
        ))}
      </Steps>
    </Browser>
    <Box x={1160} y={M.y} w={480} h={M.h} style={{fontFamily: sans}}>
      <div style={{fontFamily: display, fontSize: 56, color: C.brown, marginBottom: 16}}>Filter Kaapi Tiramisu</div>
      <Config at={165} n="Tub one" text="Sponge-based · Eggless · 350ml" />
      <Config at={350} n="Tub two" text="Ladyfinger-based · Egg · 300ml" />
      <Rise at={490}>
        <div style={{background: C.brown, color: C.cream, borderRadius: 22, padding: '20px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontSize: 28}}>Total</span><span style={{fontFamily: display, fontSize: 72}}>₹858</span>
        </div>
      </Rise>
      <Rise at={620} style={{marginTop: 20}}><Label>Pickup · 9 Jan 2027 · 5:00 PM</Label></Rise>
    </Box>
  </>
);

const Rich: React.FC<{text: string}> = ({text}) => (
  <>{text.split('\n').map((l, i) => <div key={i} style={{minHeight: l ? undefined : 8, whiteSpace: 'pre'}}>{l.split('*').map((p, j) => (j % 2 ? <b key={j}>{p}</b> : p))}</div>)}</>
);
/** A recreated desktop chat. The message text is the website's own output for the demo order. */
const Chat: React.FC = () => {
  const f = useCurrentFrame();
  const split = message.indexOf('\n\n*Order Summary:*');
  const bubble: React.CSSProperties = {background: '#D9FDD3', borderRadius: 14, padding: '18px 24px', fontSize: 19, lineHeight: 1.36, color: '#111B21', boxShadow: '0 1px 2px rgba(0,0,0,0.15)'};
  return (
    <Box x={M.x} y={M.y} w={M.w} h={M.h} style={{display: 'flex', borderRadius: 18, overflow: 'hidden', boxShadow: '0 22px 60px rgba(74,46,23,0.22)', background: '#EFEAE2'}}>
      <div style={{width: 340, background: '#fff', borderRight: '1px solid #ddd', color: '#111B21'}}>
        <div style={{padding: '24px 26px', fontSize: 30, fontWeight: 600}}>Chats</div>
        <div style={{display: 'flex', gap: 16, padding: '18px 22px', background: '#F0F2F5', alignItems: 'center'}}>
          <div style={{width: 58, height: 58, borderRadius: 29, background: C.brown, color: C.cream, fontFamily: display, fontSize: 40, textAlign: 'center', lineHeight: '58px'}}>D</div>
          <div><div style={{fontSize: 23, fontWeight: 600}}>Dilettare</div><div style={{fontSize: 18, color: '#667781'}}>Demo conversation</div></div>
        </div>
      </div>
      <div style={{flex: 1, position: 'relative'}}>
        <div style={{height: 76, background: '#F0F2F5', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', color: '#111B21'}}>
          <span style={{fontSize: 24, fontWeight: 600}}>Dilettare</span>
          <Label style={{fontSize: 18, padding: '7px 18px'}}>Recreated chat · fictional details</Label>
        </div>
        <Rise at={24} style={{position: 'absolute', right: 30, top: 96}}>
          <div style={{...bubble, display: 'flex', gap: 46}}>
            <div><Rich text={message.slice(0, split)} /></div>
            <div style={{width: 470, whiteSpace: 'normal'}}>
              {message.slice(split + 2).split('\n').map((l, i) => <div key={i} style={{minHeight: l ? undefined : 16}}>{l.split('*').map((p, j) => (j % 2 ? <b key={j}>{p}</b> : p))}</div>)}
              <div style={{textAlign: 'right', fontSize: 15, color: '#667781', marginTop: 8}}>You · demo</div>
            </div>
          </div>
        </Rise>
        <div style={{position: 'absolute', left: 30, bottom: 28, opacity: lin(f, 340, 355)}}>
          <div style={{...bubble, background: '#fff', fontSize: 23}}>Thank you! I’ll check availability and send the payment details here.<div style={{fontSize: 15, color: '#667781', marginTop: 6}}>Illustrative reply</div></div>
        </div>
      </div>
    </Box>
  );
};

const CODE = `// Removed in commit 7beb322
// script that mounted the badge
(function(){X&&i(()=>{h(document.getElementById(
  \`__framer-badge-container\`), u(d,{}, …))})})()

<!-- container, in 20 pages -->
<div id="__framer-badge-container">

/* its positioning rule */
#__framer-badge-container{ … position:fixed; bottom:0 }`;
const mono: React.CSSProperties = {fontFamily: "'JetBrains Mono', monospace", color: C.cream, background: '#2E1C0E', borderRadius: 22, boxSizing: 'border-box', whiteSpace: 'pre', lineHeight: 1.6};
const Code: React.FC = () => (
  <Steps at={[0, 200]} fade={12}>
    {[
      <AbsoluteFill key="a">
        {[['Framer', 'Design'], ['Uncage', 'Local export'], ['Custom code', 'Edits and fixes']].map(([a, b], i) => (
          <React.Fragment key={a}><Chip x={130 + i * 540} at={10 + i * 30} big={a} small={b} on={i === 2} />{i < 2 && <Arrow x={570 + i * 540} at={28 + i * 30} />}</React.Fragment>
        ))}
      </AbsoluteFill>,
      <AbsoluteFill key="b">
        <Box x={M.x} y={M.y} w={760} h={M.h} style={{background: C.cream}}>
          <Label>Before: the badge on the published page</Label>
          <Box x={0} y={80} w={760} h={380} style={{borderRadius: 22, overflow: 'hidden', border: `3px solid ${C.brown}`}}><Shot src="badge.jpg" position="center" /></Box>
          <Box x={0} y={490} w={520} h={296} style={{borderRadius: 14, overflow: 'hidden', border: `2px solid ${C.brown}`}}><Shot src="published.jpg" /></Box>
        </Box>
        <Box x={880} y={M.y} w={760} h={M.h}>
          <Label style={{background: C.peach}}>Removed code (excerpt, shortened)</Label>
          <div style={{...mono, position: 'absolute', top: 80, left: 0, width: 760, height: 480, padding: 30, fontSize: 19}}>{CODE}</div>
        </Box>
      </AbsoluteFill>,
    ]}
  </Steps>
);

const INSERT = `await fetch(url, {
  method: 'POST',
  headers: /* key not shown */,
  body: JSON.stringify({
    customer_name, review_text,
    rating, image_url
  })
});`;
const Reviews: React.FC = () => (
  <>
    <Chip x={M.x} at={14} big="Visitor" small="Reads reviews, adds a review, star rating, optional photo" />
    <Arrow x={505} at={60} />
    <Box x={590} y={300} w={460} h={640}>
      <Rise at={70}><div style={{background: C.brown, color: C.cream, borderRadius: 36, height: 600, padding: 40, boxSizing: 'border-box', textAlign: 'center'}}>
        <div style={{fontFamily: display, fontSize: 92}}>Supabase</div>
        {['PostgreSQL · review data', 'Storage · review photos', 'Row level security'].map((t, i) => (
          <Rise key={t} at={110 + i * 50}><div style={{background: C.cream, color: C.brown, borderRadius: 20, padding: '30px 14px', marginTop: 26, fontSize: 28, fontWeight: 600}}>{t}</div></Rise>
        ))}
      </div></Rise>
    </Box>
    <Box x={1090} y={300} w={550} h={600}>
      <Rise at={200}>
        <Label style={{background: C.peach}}>Adding a review (simplified)</Label>
        <div style={{...mono, marginTop: 22, padding: 30, fontSize: 22}}>{INSERT}</div>
      </Rise>
    </Box>
  </>
);

const Close: React.FC = () => (
  <>
    <Rise at={6} style={{position: 'absolute', left: M.x, top: 300}}><Label style={{background: C.peach}}>Before · one page</Label></Rise>
    <Rise at={10}><Browser x={M.x} y={370} w={640} h={450}><Shot src="orig-home.jpg" /></Browser></Rise>
    <Rise at={40} style={{position: 'absolute', left: 760, top: 250}}><Label>After · the redesign</Label></Rise>
    <Rise at={44} y={60}><Browser x={760} y={320} w={880} h={596}><Shot src="home.jpg" zoom={[1, 1.04]} frames={450} /></Browser></Rise>
    <Rise at={240} style={{position: 'absolute', left: M.x, top: 880}}><div style={{fontFamily: display, fontSize: 84, color: C.red}}>Dilettare</div></Rise>
  </>
);

export const SCENES: Record<string, React.FC> = {opening: Opening, college: College, gap: Gap, explore: Explore, final: Final, order: Order, whatsapp: Chat, code: Code, reviews: Reviews, close: Close};

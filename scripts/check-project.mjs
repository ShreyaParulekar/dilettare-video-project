import {existsSync, readFileSync} from 'node:fs';
const read = (f) => JSON.parse(readFileSync(new URL(`../src/${f}.json`, import.meta.url)));
const [story, assets, layout, theme] = ['storyboard', 'assets', 'layout', 'theme'].map(read);
const errors = [];

const total = story.reduce((n, s) => n + s.seconds, 0);
console.log(`Duration: ${total} s`);
if (total !== 180) errors.push(`Duration is ${total} s, target 180 s`);

for (const [name, z] of Object.entries(layout)) {
  if (z.x + z.w > theme.video.width || z.y + z.h > theme.video.height) errors.push(`${name} leaves the frame`);
}

const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((n, c, i) => n + c * [0.2126, 0.7152, 0.0722][i], 0);
for (const fg of ['ink', 'muted', 'espresso']) {
  const r = (lum(theme.color.cream) + 0.05) / (lum(theme.color[fg]) + 0.05);
  console.log(`Contrast ${fg} on cream: ${r.toFixed(2)}:1`);
  if (r < 4.5) errors.push(`${fg} contrast below 4.5:1`);
}

for (const s of story) for (const a of s.assets) if (!assets[a]) errors.push(`Scene ${s.id}: unknown asset ${a}`);
const used = [...new Set(story.flatMap((x) => x.assets))];
const missing = used.filter((id) => assets[id] && !existsSync(new URL(`../public/${assets[id].file}`, import.meta.url)));
console.log(`Assets the storyboard uses: ${used.length}, missing: ${missing.length}`);
if (process.argv.includes('--strict') && missing.length) errors.push(`Cannot render while assets are missing: ${missing.join(', ')}`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Checks passed');

import {existsSync, readFileSync} from 'node:fs';
const root = new URL('../', import.meta.url);
const film = JSON.parse(readFileSync(new URL('src/film.json', root)));
const env = JSON.parse(readFileSync(new URL('src/envelope.json', root)));
const errors = [];
const total = film.reduce((n, s) => n + s.seconds, 0);
console.log(`Duration: ${total} s`);
if (total !== 180) errors.push('Duration is not 180 s');
film.forEach((s, i) => {
  const voice = env[i].length / 30;
  if (voice + 0.4 > s.seconds) errors.push(`${s.id}: narration ${voice.toFixed(1)} s does not fit ${s.seconds} s`);
  if (!existsSync(new URL(`public/film/vo/n${String(i + 1).padStart(2, '0')}.mp3`, root))) errors.push(`${s.id}: voice file missing`);
});
const src = readFileSync(new URL('src/scenes.tsx', root), 'utf8');
for (const [, f] of src.matchAll(/['"]((?:explore\/)?[\w-]+\.jpg)['"]/g)) if (!existsSync(new URL(`public/film/${f}`, root))) errors.push(`Missing public/film/${f}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Checks passed');

import {existsSync, readFileSync, writeFileSync} from 'node:fs';
const root = new URL('../', import.meta.url);
const assets = JSON.parse(readFileSync(new URL('src/assets.json', root)));
const ready = Object.fromEntries(Object.entries(assets).map(([id, a]) => [id, existsSync(new URL(`public/${a.file}`, root))]));
writeFileSync(new URL('src/ready.json', root), JSON.stringify(ready, null, 1));
const code = new URL('public/code/excerpt.txt', root);
writeFileSync(new URL('src/code.json', root), JSON.stringify(existsSync(code) ? readFileSync(code, 'utf8') : ''));
const list = (source) => Object.entries(assets).filter(([, a]) => a.source === source)
  .map(([id, a]) => `- [${ready[id] ? 'x' : ' '}] \`public/${a.file}\`: ${a.need}`).join('\n');
writeFileSync(new URL('ASSETS.md', root), `# Asset checklist\n\nA tick means the file exists. Regenerate with \`npm run sync\`.\n\n## Captured by \`npm run capture\`\n\n${list('capture')}\n\n## Supplied by you\n\n${list('you')}\n`);
console.log(`Assets present: ${Object.values(ready).filter(Boolean).length} of ${Object.keys(ready).length}`);

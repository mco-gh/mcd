// Gives each CD in cds.js an "edge": the main colour down the left edge of its cover,
// which is what a real spine sits next to. Run on a Mac (uses sips): node build/spines.mjs <temp-dir>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const dir = process.argv[2], file = new URL('../cds.js', import.meta.url);
const { CDS } = await import(file);
const edge = {};
const todo = [...new Set(CDS.map(c => c.cover).filter(Boolean))];
async function one(cover) {
  const jpg = `${dir}/${cover}.jpg`, bmp = `${dir}/${cover}.bmp`;
  if (!existsSync(jpg)) {
    const r = await fetch(`https://i.scdn.co/image/ab67616d00001e02${cover}`);
    if (!r.ok) throw new Error(`${cover}: ${r.status}`);
    writeFileSync(jpg, Buffer.from(await r.arrayBuffer()));
  }
  execFileSync('sips', ['-s', 'format', 'bmp', jpg, '--out', bmp], { stdio: 'ignore' });
  const b = readFileSync(bmp), start = b.readUInt32LE(10), w = b.readInt32LE(18), h = Math.abs(b.readInt32LE(22)), bytes = b.readUInt16LE(28) / 8;
  const row = Math.ceil(w * bytes / 4) * 4, bins = new Map();
  for (let y = 0; y < h; y++) for (let x = 3; x < 15; x++) {
    const p = start + y * row + x * bytes, px = [b[p + 2], b[p + 1], b[p]], key = px.map(v => v >> 5).join();
    const bin = bins.get(key) ?? [0, 0, 0, 0]; px.forEach((v, i) => { bin[i] += v; }); bin[3]++; bins.set(key, bin);
  }
  const [r, g, bl, n] = [...bins.values()].sort((a, c) => c[3] - a[3])[0];
  edge[cover] = '#' + [r, g, bl].map(v => Math.round(v / n).toString(16).padStart(2, '0')).join('');
}
const queue = [...todo];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await one(queue.pop()); }));
const src = readFileSync(file, 'utf8').split('\n').map(line => {
  if (!line.startsWith('  {')) return line;
  const cd = JSON.parse(line.trim().replace(/,$/, ''));
  if (cd.cover) cd.edge = edge[cd.cover];
  return `  ${JSON.stringify(cd)},`;
}).join('\n');
writeFileSync(file, src);
console.log(Object.keys(edge).length, 'covers', Object.values(edge).join(' '));

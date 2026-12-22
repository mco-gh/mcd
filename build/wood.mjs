// Draws the wood textures: node build/wood.mjs <temp-dir> (uses sips to make JPEGs, on a Mac).
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { execFileSync } from 'node:child_process';
const dir = process.argv[2], out = new URL('../img/', import.meta.url).pathname;
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const smooth = t => t * t * (3 - 2 * t);
// Value noise that repeats every nx, ny cells, so the picture tiles.
function noise(u, v, nx, ny, s) {
  const x = u * nx, y = v * ny, i = Math.floor(x), j = Math.floor(y), a = smooth(x - i), b = smooth(y - j);
  const at = (p, q) => hash(((p % nx) + nx) % nx, ((q % ny) + ny) % ny, s);
  return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function wood(name, W, H, seed, dark, light, turn) {
  const px = new Uint8Array(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x / W, v = y / H;
    const bend = noise(u, v, 3, 4, seed) * .6 + noise(u, v, 6, 9, seed + 1) * .25;
    const ring = (v * 9 + bend * 4) % 1, band = ring < .82 ? ring / .82 : (1 - ring) / .18; // slow light side, sharp dark line
    const fibre = noise(u, v, 14, H / 2, seed + 2) * .6 + noise(u, v, 40, H, seed + 3) * .4;
    const pore = noise(u, v, 26, H, seed + 4);
    const tone = .72 - band * .42 + (fibre - .5) * .5 + (noise(u, v, 4, 3, seed + 5) - .5) * .3 - (pore > .86 ? (pore - .86) * 2.2 : 0);
    const c = mix(dark, light, Math.max(0, Math.min(1, tone)));
    px.set(c.map(n => Math.max(0, Math.min(255, Math.round(n)))), (y * W + x) * 3);
  }
  const w = turn ? H : W, h = turn ? W : H, raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let k = 0; k < 3; k++)
    raw[y * (w * 3 + 1) + 1 + x * 3 + k] = px[(turn ? x * W + y : y * W + x) * 3 + k];
  const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc32(b)); return Buffer.concat([l, b, c]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head.set([8, 2, 0, 0, 0], 8);
  writeFileSync(`${dir}/${name}.png`, Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '62', `${dir}/${name}.png`, '--out', `${out}${name}.jpg`], { stdio: 'ignore' });
}
wood('plank', 1200, 256, 11, [88, 48, 24], [186, 122, 72], false);
wood('side', 1200, 256, 47, [80, 43, 21], [172, 111, 64], true);
wood('back', 1200, 512, 83, [98, 58, 32], [164, 108, 66], true);

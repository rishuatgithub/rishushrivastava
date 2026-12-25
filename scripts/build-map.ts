// Builds src/map.json: an embedding and a 2D position for every fact on the site.
//   npm run map            rebuild after editing src/data.ts
//   tsx scripts/build-map.ts --check   fail if the map is out of date (runs before each build)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { FACTS, MODEL, QUESTIONS, cleanQuery, embedText } from '../src/facts';

const file = new URL('../src/map.json', import.meta.url);
const texts = FACTS.map(embedText);
const queries = QUESTIONS.map(cleanQuery);
const hash = createHash('sha256').update(JSON.stringify([MODEL, texts, queries])).digest('hex').slice(0, 16);

if (process.argv.includes('--check')) {
  if (!existsSync(file) || JSON.parse(readFileSync(file, 'utf8')).hash !== hash) {
    console.error('src/map.json is out of date with src/data.ts. Run: npm run map');
    process.exit(1);
  }
  process.exit(0);
}

const { pipeline } = await import('@huggingface/transformers');
const embed = await pipeline('feature-extraction', MODEL, { dtype: 'q8' });
const run = async (t: string[]) => (await embed(t, { pooling: 'mean', normalize: true })).tolist() as number[][];
const vectors: number[][] = [];
for (const t of texts) vectors.push(...await run([t])); // one at a time, as the browser does
const questions: number[][] = [];
for (const q of queries) questions.push(...await run([q]));

// Place facts so that distance on the map follows distance in meaning (stress minimisation).
const n = vectors.length;
const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
const target = vectors.map(a => vectors.map(b => Math.max(0.12, 1 - dot(a, b))));
let points = vectors.map((_, i) => [Math.cos(i * 2.4) * Math.sqrt(i / n), Math.sin(i * 2.4) * Math.sqrt(i / n)]);
for (let step = 0; step < 1500; step++) {
  points = points.map(([x, y], i) => {
    let sx = 0, sy = 0, sw = 0;
    points.forEach(([px, py], j) => {
      if (i === j) return;
      const d = Math.hypot(x - px, y - py) || 1e-6, w = 1 / target[i][j] ** 2;
      sx += w * (px + target[i][j] * (x - px) / d); sy += w * (py + target[i][j] * (y - py) / d); sw += w;
    });
    return [sx / sw, sy / sw];
  });
}
const range = (k: number) => { const v = points.map(p => p[k]); return [Math.min(...v), Math.max(...v)]; };
const [x0, x1] = range(0), [y0, y1] = range(1);
const pack = (rows: number[][]) => Buffer.from(Int8Array.from(rows.flat().map(v => Math.round(Math.max(-1, Math.min(1, v * 3)) * 127))).buffer).toString('base64');

writeFileSync(file, JSON.stringify({
  hash,
  points: points.map(([x, y]) => [+((x - x0) / (x1 - x0)).toFixed(3), +((y - y0) / (y1 - y0)).toFixed(3)]),
  vectors: pack(vectors),
  questions: questions.map(q => pack([q])),
}) + '\n');
console.log(`Mapped ${n} facts and ${questions.length} questions.`);

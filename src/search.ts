import { FACTS, cleanQuery } from './facts';
import map from './map.json';

export type Vector = ArrayLike<number>;
export const DIMENSIONS = 384;

const decode = (base64: string) => new Int8Array(Uint8Array.from(atob(base64), c => c.charCodeAt(0)).buffer);
const all = decode(map.vectors);
const vectors = FACTS.map((_, i) => all.subarray(i * DIMENSIONS, (i + 1) * DIMENSIONS));
export const POINTS = map.points as [number, number][];
export const LINKS = vectors.flatMap((v, i) => vectors
  .map((other, j) => ({ j, score: i === j ? -1 : cosine(v, other) }))
  .sort((a, b) => b.score - a.score).slice(0, 2)
  .map(({ j }) => [i, j]));
export const questionVector = (i: number) => decode(map.questions[i]);

export function cosine(a: Vector, b: Vector) {
  let dot = 0, aa = 0, bb = 0;
  for (let i = 0; i < DIMENSIONS; i++) { dot += a[i] * b[i]; aa += a[i] ** 2; bb += b[i] ** 2; }
  return dot / Math.sqrt(aa * bb);
}

// Below this, a match is more likely noise than an answer.
const MINIMUM = 0.3;
// Work and open source are evidence. Skill names, courses and headlines only fill the remaining places.
const isEvidence = (index: number) => FACTS[index].kind === 'work' || FACTS[index].kind === 'open source';
const KEYWORD_WEIGHT = 0.3;

const STOP = new Set('a about ai an and any are as at be been building built by can could did do does experience for from had handle has have how in is it know like make many me much my of on or show some tell that the their them this to used using was were what when where which who why will with work worked would you your'.split(' '));
const IRREGULAR: Record<string, string> = { led: 'lead', wrote: 'write', written: 'write', coding: 'code', coded: 'code', agentic: 'agent' };
const words = (text: string) => new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
  .filter(w => !STOP.has(w))
  .map(w => IRREGULAR[w] ?? w.replace(/(ing|ed|es|s)$/, m => w.length - m.length > 2 ? '' : m)));
const factWords = FACTS.map(f => words(`${f.source} ${f.text}`));

export interface Match { index: number; score: number; }

// Meaning (embeddings) plus exact words. Without a vector it falls back to words alone.
export function search(question: string, vector: Vector | null, limit = 3): Match[] {
  const asked = [...words(cleanQuery(question))];
  const ranked = FACTS.map((fact, index) => {
    const overlap = asked.length ? asked.filter(w => factWords[index].has(w)).length / asked.length : 0;
    const base = vector ? cosine(vector, vectors[index]) + KEYWORD_WEIGHT * overlap : overlap;
    return { index, score: base };
  }).sort((a, b) => b.score - a.score);
  // Evidence leads only when it is a comparably good match.
  const strong = (m: Match) => isEvidence(m.index) && m.score > ranked[0].score * 0.55;
  const ordered = [...ranked.filter(strong), ...ranked.filter(m => !strong(m))];
  const picked: Match[] = [];
  for (const m of ordered) {
    if (picked.length === limit) break;
    if (m.score < MINIMUM) continue;
    if (picked.every(p => cosine(vectors[p.index], vectors[m.index]) < 0.8)) picked.push(m);
  }
  return picked;
}

import { BLOG_ARTICLES, CERTIFICATIONS, ENTERPRISE_PROJECTS, EXPERIENCE_HISTORY, OPEN_SOURCE_PROJECTS, SKILL_CATEGORIES } from './data';

export type FactKind = 'work' | 'open source' | 'skill' | 'training' | 'writing';
export interface Fact { kind: FactKind; source: string; text: string; href: string; }

// Every searchable statement on the site. Text is quoted from data.ts, never generated.
// After changing data.ts, run `npm run map` to refresh src/map.json.
export const FACTS: Fact[] = [
  ...EXPERIENCE_HISTORY.flatMap(job => job.bulletPoints.map(text => ({ kind: 'work' as const, source: `${job.company}, ${job.period}`, text, href: `#${job.id}` }))),
  ...ENTERPRISE_PROJECTS.map(p => ({ kind: 'work' as const, source: `${p.name}, ${p.company}`, text: p.description, href: '#projects' })),
  ...OPEN_SOURCE_PROJECTS.flatMap(p => [p.description, ...p.highlights].map(text => ({ kind: 'open source' as const, source: p.name, text, href: `#${p.id}` }))),
  ...SKILL_CATEGORIES.flatMap(c => c.skills.map(s => ({ kind: 'skill' as const, source: 'Skills', text: s.name, href: '#skills' }))),
  ...CERTIFICATIONS.map(c => ({ kind: 'training' as const, source: `${c.issuer}, ${c.year}`, text: c.name, href: '#training' })),
  ...BLOG_ARTICLES.map(a => ({ kind: 'writing' as const, source: `Article, ${a.publishDate.slice(0, 4)}`, text: a.title, href: a.url })),
];

export const QUESTIONS = [
  'What has Rishu built with AI agents?',
  'Has Rishu led teams?',
  'How does Rishu handle sensitive data?',
  'What about AWS and Snowflake?',
];

export const MODEL = 'Xenova/multi-qa-MiniLM-L6-cos-v1';
export const embedText = (f: Fact) => f.kind === 'open source' ? `${f.source}: ${f.text}` : f.text;
// The name adds nothing: every fact here is about the same person.
export const cleanQuery = (q: string) => q.replace(/\b(rishu('s)?|shrivastava|he|she|they)\b/gi, ' ').replace(/\s+/g, ' ').trim();

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { FACTS, QUESTIONS } from '../facts';
import { LINKS, POINTS, questionVector, search } from '../search';
import type { Match } from '../search';
import { loadModel } from '../model';

const W = 600, H = 540, PAD = 34;
const at = (i: number) => [PAD + POINTS[i][0] * (W - 2 * PAD), PAD + POINTS[i][1] * (H - 2 * PAD)];

function FactMap({ matches, onHover }: { matches: Match[]; onHover: (index: number | null) => void }) {
  const total = matches.reduce((sum, m) => sum + m.score, 0);
  const centre = matches.length ? [0, 1].map(k => matches.reduce((sum, m) => sum + at(m.index)[k] * m.score, 0) / total) : null;
  return (
    <svg className="map" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" onMouseLeave={() => onHover(null)}>
      {LINKS.map(([a, b]) => <line key={`${a}-${b}`} className="map-link" x1={at(a)[0]} y1={at(a)[1]} x2={at(b)[0]} y2={at(b)[1]} />)}
      {centre && matches.map(m => <line key={`${m.index}-${centre}`} className="map-ray" pathLength={1} x1={centre[0]} y1={centre[1]} x2={at(m.index)[0]} y2={at(m.index)[1]} />)}
      {FACTS.map((fact, i) => {
        const [x, y] = at(i);
        const rank = matches.findIndex(m => m.index === i);
        return (
          <g key={i} className={`map-point ${fact.kind.replace(' ', '-')} ${rank >= 0 ? 'is-match' : ''}`} onMouseEnter={() => onHover(i)}>
            <circle className="hit" cx={x} cy={y} r={16} />
            <circle className="dot" cx={x} cy={y} r={rank >= 0 ? 15 : fact.kind === 'skill' ? 3.5 : 5.5} />
            {rank >= 0 && <text x={x} y={y + 5.5}>{rank + 1}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export default function Ask() {
  const [draft, setDraft] = useState('');
  const [asked, setAsked] = useState(QUESTIONS[0]);
  const [matches, setMatches] = useState(() => search(QUESTIONS[0], questionVector(0)));
  const [status, setStatus] = useState('');
  const [hovered, setHovered] = useState<number | null>(null);
  const latest = useRef(0);

  const askSample = (i: number) => {
    latest.current++;
    setDraft(''); setStatus(''); setAsked(QUESTIONS[i]); setMatches(search(QUESTIONS[i], questionVector(i)));
  };

  const askOwn = async (event: FormEvent) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    const id = ++latest.current;
    const current = () => id === latest.current;
    setAsked(question);
    setMatches(search(question, null)); // keyword matches straight away, refined once the model is ready
    setStatus('Loading the language model (26 MB, first time only)…');
    try {
      const embed = await loadModel(percent => { if (current()) setStatus(`Loading the language model… ${percent}%`); });
      const vector = await embed(question);
      if (current()) { setMatches(search(question, vector)); setStatus('Answered by a language model running in your browser.'); }
    } catch {
      if (current()) setStatus('The language model could not load here, so these are keyword matches.');
    }
  };

  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div className="intro">
          <h1>Rishu Shrivastava <span>Data & AI Architect</span></h1>
          <p className="lede">I help enterprises put AI into production, and I build the open-source tools that make agents safe to run.</p>
          <p className="now"><img src="https://github.com/rishuatgithub.png" alt="" width="44" height="44" onError={e => { e.currentTarget.style.display = 'none'; }} /> Senior Solutions Architect at Pentaho, London</p>

          <form className="ask" onSubmit={askOwn}>
            <label htmlFor="question">Ask my work a question</label>
            <div className="ask-box">
              <input id="question" value={draft} onChange={e => setDraft(e.target.value)} placeholder="Do you have banking experience?" maxLength={200} autoComplete="off" />
              <button type="submit" aria-label="Ask"><ArrowUp size={20} /></button>
            </div>
          </form>
          <div className="samples">{QUESTIONS.map((q, i) => <button key={q} type="button" aria-pressed={asked === q} onClick={() => askSample(i)}>{q}</button>)}</div>
        </div>
        <figure className="map-figure">
          <FactMap matches={matches} onHover={setHovered} />
          <figcaption>{hovered === null ? `${FACTS.length} facts from my career, placed by meaning. Closer dots are more alike.` : <><strong>{FACTS[hovered].source}</strong> {FACTS[hovered].text}</>}</figcaption>
        </figure>
      </div>

      <section className="wrap answers" aria-label="Answers">
        <div className="answers-head" aria-live="polite"><h2>{asked}</h2><p>{status || 'Answers are quoted from this site, never generated.'}</p></div>
        {matches.length ? (
          <ol>{matches.map((m, i) => {
            const fact = FACTS[m.index];
            const external = fact.href.startsWith('http');
            return (
              <li key={m.index}>
                <span className="rank" aria-hidden="true">{i + 1}</span>
                <p>{fact.text}</p>
                <a href={fact.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{fact.source}{external && <ArrowUpRight size={15} />}</a>
              </li>
            );
          })}</ol>
        ) : <p className="no-answer">Nothing on this site answers that. <a href="#contact">Ask me directly</a>.</p>}
      </section>
    </header>
  );
}

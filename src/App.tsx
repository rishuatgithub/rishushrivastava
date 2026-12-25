import { useState } from 'react';
import { ArrowUpRight, ArrowUp, Linkedin, Github, Download, Calendar, Mail, Menu, X } from 'lucide-react';
import { INTRO_HIGHLIGHTS as profile, EXPERIENCE_HISTORY, ENTERPRISE_PROJECTS, SKILL_CATEGORIES, CERTIFICATIONS, BLOG_ARTICLES, OPEN_SOURCE_PROJECTS } from './data';
import type { OpenSourceProject } from './types';

const email = 'rishu.shrivastava@gmail.com';
const calendar = 'https://calendly.com/rishu-shrivastava/meet-with-rishu';
const [leadProject, ...otherProjects] = OPEN_SOURCE_PROJECTS;

const navItems = [['Open source', 'open-source'], ['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Writing', 'writing']];

const results = [
  [profile.experienceYears, 'years in enterprise data and AI'],
  ['$2M', 'GenAI initiative directed'],
  ['60–70%', 'less migration effort on a customer project'],
  [String(OPEN_SOURCE_PROJECTS.length), 'open-source products published'],
];

const skillGroups = [
  ['Applied AI & engineering', 'Agents, LLM applications and the software around them.'],
  ['Data & cloud architecture', 'Scalable platforms, trusted data and real-time integration.'],
  ['Advisory & delivery', 'From executive conversations to repeatable infrastructure.'],
];

// An illustrative LangBraid run: approval, crash and resume without repeating a side effect.
const exampleRun = [
  ['Model call', 'Agent decides to issue a refund'],
  ['Approval', 'Run pauses for a person', 'waiting'],
  ['Crash', 'Process stops while waiting', 'stopped'],
  ['Resume', 'Another process continues from the journal'],
  ['Tool call', 'Approved, and the refund runs once', 'done'],
];

const articleSource = (url: string) => url.includes('pentaho.com') ? 'Pentaho' : url.includes('appsthatmatter.uk') ? 'Apps That Matter' : 'Tech Spaghetti';

function ProjectLinks({ project }: { project: OpenSourceProject }) {
  return (
    <div className="project-links">
      <a href={project.productUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} product page`}>Product <ArrowUpRight size={16} /></a>
      <a href={project.codeUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} source code on GitHub`}><Github size={16} /> Code</a>
      <span className="licence">{project.licence}</span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      <div className="nav-bar">
        <nav className="navigation container" aria-label="Main navigation">
          <a className="wordmark" href="#top"><span className="monogram" aria-hidden="true">rs</span>Rishu Shrivastava</a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
            <a href="#contact" className="nav-contact" onClick={closeMenu}>Contact</a>
          </div>
        </nav>
      </div>

      <main id="main">
        <header className="hero">
          <div className="container hero-layout">
            <div>
              <h1>Rishu Shrivastava<span>Data & AI Architect</span></h1>
              <p className="hero-description">I help enterprises put AI into production, and I build the open-source tools that make agents safe to run.</p>
              <p className="hero-context">Senior Solutions Architect at <strong>Pentaho</strong> and AI-native product builder, based in London.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={profile.resume} download><Download size={18} /> Download resume</a>
                <a className="button button-secondary" href={`mailto:${email}`}><Mail size={18} /> Get in touch</a>
                <a className="icon-link" href={profile.linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a>
                <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={20} /></a>
              </div>
            </div>
            <div className="portrait"><span aria-hidden="true">RS</span><img src="https://github.com/rishuatgithub.png" alt="Rishu Shrivastava" width="460" height="460" onError={e => { e.currentTarget.style.display = 'none'; }} /></div>
          </div>
        </header>

        <section className="results" aria-label="Career highlights">
          <div className="container results-grid">{results.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        </section>

        <section id="open-source" className="section container">
          <div className="section-heading"><h2>Open source</h2><p>Independent work published under Apps That Matter, separate from my role at Pentaho.</p></div>
          <article className="lead-project">
            <div className="lead-copy">
              <h3>{leadProject.name}</h3>
              <p className="tagline">{leadProject.tagline}</p>
              <p>{leadProject.description}</p>
              <ul>{leadProject.highlights.map(point => <li key={point}>{point}</li>)}</ul>
              <p className="technologies">{leadProject.technologies.join(' · ')}</p>
              <ProjectLinks project={leadProject} />
            </div>
            <figure className="run">
              <figcaption>Example run</figcaption>
              <ol>{exampleRun.map(([step, detail, state]) => <li key={step} className={state}><strong>{step}</strong><span>{detail}</span></li>)}</ol>
            </figure>
          </article>
          <div className="card-grid">{otherProjects.map(project => <article className="card" key={project.id}><h3>{project.name}</h3><p className="tagline">{project.tagline}</p><p>{project.description}</p><p className="technologies">{project.technologies.join(' · ')}</p><ProjectLinks project={project} /></article>)}</div>
        </section>

        <section id="experience" className="section tinted">
          <div className="container">
            <div className="section-heading"><h2>Experience</h2><a className="text-link" href={profile.resume} download><Download size={17} /> Download resume</a></div>
            <div className="experience-list">{EXPERIENCE_HISTORY.map((job, index) => (
              <article className="job" key={job.id}>
                <div className="job-meta"><strong>{job.period}</strong><span>{job.location}</span>{index === 0 && <span className="current">Current role</span>}</div>
                <div>
                  <h3>{job.company}</h3>
                  <p className="job-role">{job.role}</p>
                  {job.team && <p className="job-note">{job.team}</p>}
                  {job.progression && <p className="job-note">{job.progression}</p>}
                  <ul>{job.bulletPoints.map(point => <li key={point}>{point}</li>)}</ul>
                  <p className="technologies">{job.technologies.join(' · ')}</p>
                </div>
              </article>
            ))}</div>
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="section-heading"><h2>Enterprise projects</h2></div>
          <div className="card-grid">{ENTERPRISE_PROJECTS.map(project => <article className="card" key={project.name}><p className="card-company">{project.company}</p><h3>{project.name}</h3><p>{project.description}</p></article>)}</div>
        </section>

        <section id="skills" className="section tinted">
          <div className="container">
            <div className="section-heading"><h2>Skills</h2></div>
            <div className="skill-groups">{SKILL_CATEGORIES.map((category, i) => <article key={category.title}><h3>{skillGroups[i][0]}</h3><p>{skillGroups[i][1]}</p><ul>{category.skills.map(skill => <li key={skill.name}>{skill.name}</li>)}</ul></article>)}</div>
            <div className="certifications">
              <h3>Certifications and training</h3>
              <ul>{CERTIFICATIONS.map(cert => <li key={cert.name}><span>{cert.name}<small>{cert.issuer}</small></span><time dateTime={cert.year}>{cert.year}</time></li>)}</ul>
            </div>
          </div>
        </section>

        <section id="writing" className="section container">
          <div className="section-heading"><h2>Writing</h2><a className="text-link" href={profile.blog} target="_blank" rel="noreferrer">Visit the blog <ArrowUpRight size={17} /></a></div>
          <div className="articles">{BLOG_ARTICLES.map(article => <a className="article-row" key={article.id} href={article.url} target="_blank" rel="noreferrer"><time dateTime={article.publishDate}>{article.publishDate.slice(0, 4)}</time><span><strong>{article.title}</strong><small>{articleSource(article.url)} · {article.category}</small></span><ArrowUpRight size={20} /></a>)}</div>
        </section>

        <section id="contact" className="contact">
          <div className="container contact-layout">
            <div><h2>Let’s talk</h2><p>I’m happy to talk about applied AI, data architecture, open source and speaking.</p><a className="email-link" href={`mailto:${email}`}>{email}</a></div>
            <div className="contact-links">
              <a href={calendar} target="_blank" rel="noreferrer"><Calendar size={20} /> Book a conversation <ArrowUpRight size={18} /></a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer"><Linkedin size={20} /> Connect on LinkedIn <ArrowUpRight size={18} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={20} /> See my code on GitHub <ArrowUpRight size={18} /></a>
            </div>
          </div>
          <footer className="container footer"><span>© {new Date().getFullYear()} Rishu Shrivastava</span><a href="#top">Back to top <ArrowUp size={15} /></a></footer>
        </section>
      </main>
    </div>
  );
}

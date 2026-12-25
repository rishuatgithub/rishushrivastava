import { useState } from 'react';
import { ArrowUpRight, BookOpen, Download, Menu, X } from 'lucide-react';
import { INTRO_HIGHLIGHTS as profile, EXPERIENCE_HISTORY, ENTERPRISE_PROJECTS, SKILL_CATEGORIES, CERTIFICATIONS, BLOG_ARTICLES, OPEN_SOURCE_PROJECTS } from './data';
import type { OpenSourceProject } from './types';
import Ask from './components/Ask';
import AgentDemo from './components/AgentDemo';
import { CompanyName, Icon, IssuerLogo, Logos, Mark, Stack } from './components/Logo';

const email = 'rishu.shrivastava@gmail.com';
const calendar = 'https://calendly.com/rishu-shrivastava/meet-with-rishu';
const [leadProject, ...otherProjects] = OPEN_SOURCE_PROJECTS;
const navItems = [['Open source', 'open-source'], ['Experience', 'experience'], ['Skills', 'skills'], ['Writing', 'writing'], ['Contact', 'contact']];
const results = [
  ['60–70%', 'less migration effort on a customer project, using agents'],
  ['$2M', 'GenAI initiative directed with Hitachi Ltd'],
  [profile.experienceYears, 'years in enterprise data and AI'],
  [String(OPEN_SOURCE_PROJECTS.length), 'open-source products published'],
];
const skillTitles = ['Applied AI & engineering', 'Data & cloud architecture', 'Advisory & delivery'];
const articleSource = (url: string) => url.includes('pentaho.com') ? 'Pentaho' : url.includes('appsthatmatter.uk') ? 'Apps That Matter' : 'Tech Spaghetti';
const sourceLogos: Record<string, string> = { Pentaho: 'pentaho.png', 'Apps That Matter': 'apps-that-matter.svg', 'Tech Spaghetti': 'tech-spaghetti.png' };
const projectLogos: Record<string, string> = { langbraid: 'langbraid.png', koonj: 'koonj.svg', 'storage-connectors': 'storage-connectors.svg', openmarkdown: 'openmarkdown.svg' };
const external = { target: '_blank', rel: 'noreferrer' };

function ProjectLinks({ project }: { project: OpenSourceProject }) {
  return (
    <p className="links">
      <a href={project.productUrl} {...external} aria-label={`${project.name} product page`}>Product <ArrowUpRight size={16} /></a>
      <a href={project.codeUrl} {...external} aria-label={`${project.name} source code on GitHub`}>Code <ArrowUpRight size={16} /></a>
      <span>{project.licence}</span>
    </p>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="nav-bar">
        <nav className="wrap" aria-label="Main navigation">
          <a className="wordmark" href="#top" onClick={closeMenu}>Rishu Shrivastava</a>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>{navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}</div>
          <a className="pill" href={profile.resume} download>Resume</a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </div>

      <main id="main">
        <Ask />

        <section className="results wrap" aria-label="Career highlights">{results.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section>

        <section id="open-source" className="wrap section">
          <h2>Open source</h2>
          <p className="section-note">Independent work published under Apps That Matter, separate from my role at Pentaho.</p>
          <article className="lead" id={leadProject.id}>
            <div>
              <h3 className="with-logo"><Mark file={projectLogos[leadProject.id]} size={64} />{leadProject.name}</h3>
              <p className="tagline">{leadProject.tagline}</p>
              <p>{leadProject.description}</p>
              <ul>{leadProject.highlights.map(point => <li key={point}>{point}</li>)}</ul>
              <Stack items={leadProject.technologies} />
              <ProjectLinks project={leadProject} />
            </div>
            <AgentDemo />
          </article>
          {otherProjects.map(project => (
            <article className="row" key={project.id} id={project.id}>
              <div><h3 className="with-logo"><Mark file={projectLogos[project.id]} size={44} />{project.name}</h3><p className="tagline">{project.tagline}</p></div>
              <div><p>{project.description}</p><Stack items={project.technologies} /><ProjectLinks project={project} /></div>
            </article>
          ))}
        </section>

        <section id="experience" className="wrap section">
          <h2>Experience</h2>
          {EXPERIENCE_HISTORY.map(job => (
            <article className="row job" key={job.id} id={job.id}>
              <div><h3><CompanyName name={job.company} /></h3><p className="tagline">{job.role}</p><p className="tech">{job.period}<br />{job.location}</p></div>
              <div>
                {(job.team || job.progression) && <p className="tech">{job.team || job.progression}</p>}
                <ul>{job.bulletPoints.map(point => <li key={point}>{point}</li>)}</ul>
                <Stack items={job.technologies} />
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className="wrap section">
          <h2>Enterprise projects</h2>
          <div className="columns">{ENTERPRISE_PROJECTS.map(project => <article key={project.name}><h3>{project.name}</h3><p className="tech">{project.company}</p><p>{project.description}</p></article>)}</div>
        </section>

        <section id="skills" className="wrap section">
          <h2>Skills</h2>
          <div className="columns">{SKILL_CATEGORIES.map((category, i) => <article key={category.title}><h3>{skillTitles[i]}</h3><ul className="plain">{category.skills.map(skill => <li key={skill.name}>{skill.name}<span className="skill-logos"><Logos of={skill.name} /></span></li>)}</ul></article>)}</div>
          <div className="row" id="training">
            <h3>Certifications and training</h3>
            <ul className="plain">{CERTIFICATIONS.map(cert => <li key={cert.name}><IssuerLogo issuer={cert.issuer} /><span>{cert.name}<small>{cert.issuer}</small></span><time dateTime={cert.year}>{cert.year}</time></li>)}</ul>
          </div>
        </section>

        <section id="writing" className="wrap section">
          <h2>Writing</h2>
          <div className="articles">{BLOG_ARTICLES.map(article => <a key={article.id} href={article.url} {...external}><Mark file={sourceLogos[articleSource(article.url)]} size={36} /><span>{article.title}<small>{articleSource(article.url)}, {article.publishDate.slice(0, 4)}</small></span><ArrowUpRight size={22} /></a>)}</div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Let’s talk about applied AI, data architecture or open source.</h2>
            <a className="email" href={`mailto:${email}`}>{email}</a>
            <p className="contact-links">
              <a href={calendar} {...external}><Icon name="calendly" />Book a conversation</a>
              <a href={profile.linkedIn} {...external}><Icon name="linkedin" />LinkedIn</a>
              <a href={profile.github} {...external}><Icon name="github" />GitHub</a>
              <a href={profile.blog} {...external}><BookOpen size={18} />Blog</a>
              <a href={profile.resume} download><Download size={18} />Download resume</a>
            </p>
            <footer>© {new Date().getFullYear()} Rishu Shrivastava</footer>
          </div>
        </section>
      </main>
    </div>
  );
}

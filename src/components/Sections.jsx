import { useState } from 'react'
import { Reveal, SectionTitle, Chips } from './Common'
import {
  profile, about, stats, experience, skills, projects,
  education, certifications, achievements,
} from '../data'

const YEAR = new Date().getFullYear()
const links = ['About', 'Experience', 'Skills', 'Projects', 'Journey', 'Contact']

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav>
      <div className="container">
        <a href="#" className="logo">amrit<span>.</span>dev</a>
        <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>☰</button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function Hero() {
  return (
    <header className="hero">
      <div className="container hero-inner">
        <p className="tag mono">Hi, my name is</p>
        <h1>{profile.name}.</h1>
        <h2>{profile.headline}</h2>
        <p>{profile.intro}</p>
        <div className="cta">
          <a href="#projects" className="btn primary">View my work</a>
          <a href={profile.resume} className="btn" target="_blank" rel="noopener">Download resume</a>
        </div>
        <div className="socials mono">
          <a href={profile.github} target="_blank" rel="noopener">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
        </div>
      </div>
    </header>
  )
}

export function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle num="01" title="About me" />
        <div className="about-grid">
          <Reveal>
            {about.map((html, i) => <p key={i} dangerouslySetInnerHTML={{ __html: html }} />)}
          </Reveal>
          <Reveal className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionTitle num="02" title="Experience" />
        {experience.map((job) => (
          <Reveal key={job.role} className="card project">
            <div className="exp-head">
              <h4>
                {job.role}
                {job.current && <span className="badge-live mono">current</span>}
              </h4>
              <span className="date mono">{job.date}</span>
            </div>
            <div className="exp-company">{job.company}</div>
            <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <Chips items={job.tags} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle num="03" title="Skills" />
        <div className="skills-grid">
          {skills.map((group) => (
            <Reveal key={group.title} className="card">
              <h4>{group.title}</h4>
              <Chips items={group.items} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionTitle num="04" title="Projects" />
        <div className="projects-grid">
          {projects.map((p) => (
            <Reveal key={p.title} className="card project">
              <div className="project-top">
                <span className="project-icon">{p.icon}</span>
                <span className="date mono">{p.date}</span>
              </div>
              <h4>{p.title}</h4>
              <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              <Chips items={p.tags} />
            </Reveal>
          ))}
        </div>
        <Reveal as="p" style={{ textAlign: 'center', marginTop: 36 }}>
          <a href={profile.github} className="btn" target="_blank" rel="noopener">See more on GitHub ↗</a>
        </Reveal>
      </div>
    </section>
  )
}

function ListCard({ title, rows, style }) {
  return (
    <Reveal className="card" style={style}>
      <h4>{title}</h4>
      {rows.map((r) => (
        <div key={r.name} className="list-row">
          <span>{r.name}</span>
          <span className="mono">{r.date}</span>
        </div>
      ))}
    </Reveal>
  )
}

export function Journey() {
  return (
    <section id="journey">
      <div className="container">
        <SectionTitle num="05" title="Journey" />
        <div className="two-col">
          <Reveal>
            <h4 style={{ marginBottom: 24, fontSize: '1.2rem' }}>🎓 Education</h4>
            <div className="timeline">
              {education.map((e) => (
                <div key={e.school} className="tl-item">
                  <h4>{e.school}</h4>
                  <div className="meta mono">{e.meta}</div>
                  <p>{e.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div>
            <ListCard title="📜 Certifications" rows={certifications} style={{ marginBottom: 24 }} />
            <ListCard title="🏆 Achievements" rows={achievements} />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="contact">
      <Reveal className="container">
        <p className="mono" style={{ color: 'var(--accent)', marginBottom: 10 }}>06. What's next?</p>
        <h3>Get in touch</h3>
        <p>I'm open to full-stack, backend and DevOps opportunities. If you have a role in mind or just want to say hi, my inbox is open.</p>
        <a href={`mailto:${profile.email}`} className="btn primary">Say hello 👋</a>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="container">Designed &amp; built by {profile.name} · © {YEAR}</div>
    </footer>
  )
}

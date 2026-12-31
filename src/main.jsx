import Cover from './Cover.jsx'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { email, linkedin, projects, roles, skills } from './content.js'
import './styles.css'

const asset = (name) => import.meta.env.BASE_URL + name
const navigation = [['work', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills']]

function Arrow({ down = false }) {
  return <span aria-hidden="true">{down ? '↓' : '↗'}</span>
}

function SectionHeading({ label, children }) {
  return <header className="section-heading reveal">
    <p className="eyebrow">{label}</p>
    <h2>{children}</h2>
  </header>
}

function Tags({ values }) {
  return <ul className="tags">{values.map((value) => <li key={value}>{value}</li>)}</ul>
}

function ProjectArt({ variant }) {
  return variant === 'margdarshi'
    ? <div className="project-art margdarshi" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="guidance-preview"><div className="orb">✦</div><span>Margdarshi</span><div className="preview-line" /><div className="preview-line short" /></div>
      </div>
    : <div className="project-art portal" aria-hidden="true">
        <div className="portal-preview">
          <div className="preview-sidebar"><b>◈</b><i /><i /><i /></div>
          <div className="preview-main"><b>Complaints</b><div className="preview-tiles"><i /><i /><i /></div>
            {['Registered', 'In progress', 'Resolved'].map((state) => <div className="preview-row" key={state}><i /><span>{state}</span></div>)}
          </div>
        </div>
      </div>
}

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [activeSection, setActiveSection] = useState('')
  const projectDialog = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reveals = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('awaiting')
        reveals.unobserve(entry.target)
      }
    }, { threshold: 0.1 })
    if (!reducedMotion.matches) {
      for (const element of document.querySelectorAll('.reveal')) {
        if (element.getBoundingClientRect().top < window.innerHeight) continue
        element.classList.add('awaiting')
        reveals.observe(element)
      }
    }
    const sections = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting)
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-20% 0px -60% 0px' })
    document.querySelectorAll('main section[id], footer[id]').forEach((section) => sections.observe(section))
    return () => {
      reveals.disconnect()
      sections.disconnect()
    }
  }, [])

  useEffect(() => {
    if (activeProject && !projectDialog.current.open) projectDialog.current.showModal()
  }, [activeProject])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-nav">
      <div className="nav-inner">
        <a href="#home" className="brand" aria-label="Kunal Malviya home">
          <img src={asset('kunal-portrait-logo.png')} alt="" width="37" height="37" /><span>Kunal Malviya</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map(([id, label]) => <a href={'#' + id} key={id} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}
        </nav>
        <a className="button nav-contact" href="#contact">Contact <Arrow /></a>
      </div>
    </header>

    <main id="main">
      <Cover />

      <section className="section shell" id="work">
        <SectionHeading label="PORTFOLIO">Selected projects</SectionHeading>
        <div className="project-grid">
          {projects.slice(0, 2).map((project) => <article className="project reveal" key={project.name}>
            <ProjectArt variant={project.style} />
            <div className="project-copy">
              <p className="eyebrow">{project.kind}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Tags values={project.tags} />
              <button className="text-button" type="button" aria-haspopup="dialog" onClick={() => setActiveProject(project)}>Project details <Arrow /></button>
            </div>
          </article>)}
        </div>
        <div className="other-projects">
          {projects.slice(2).map((project) => <article className="project-copy reveal" key={project.name}><p className="eyebrow">{project.kind}</p><h3>{project.name}</h3><p>{project.description}</p></article>)}
        </div>
      </section>

      <section className="experience section shell" id="experience">
        <SectionHeading label="CAREER">Experience</SectionHeading>
        <div className="role-list">
          {roles.map((role, index) => <details className="role reveal" name="career" key={role.title} open={index === 0}>
            <summary>
              <span className="role-company">{role.company}<small>{role.location}</small></span>
              <span className="role-title">{role.title}<small>{role.period}</small></span>
              <span className="toggle" aria-hidden="true">+</span>
            </summary>
            <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </details>)}
        </div>
      </section>

      <section className="section shell" id="skills">
        <SectionHeading label="TOOLKIT">Skills &amp; technologies</SectionHeading>
        <div className="skill-groups">
          {skills.map((group) => <div className="skill-group reveal" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="skills-grid">
              {group.items.map((skill) => <li className="skill-tile" key={skill.name}>
                <span className="skill-symbol" aria-hidden="true">
                  {skill.logo
                    ? <img src={asset('skills/' + skill.logo + '.svg')} alt="" width="36" height="36" loading="lazy" />
                    : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
                        <path d={skill.icon} />
                      </svg>}
                </span>
                <span>{skill.name}</span>
              </li>)}
            </ul>
          </div>)}
        </div>
      </section>

      <section className="section shell" id="education">
        <SectionHeading label="BACKGROUND">Education &amp; credentials</SectionHeading>
        <div className="credentials">
          <article className="reveal">
            <h3>Computer Applications</h3>
            <p>International Institute of Professional Studies, Devi Ahilya Vishwavidyalaya, Indore</p>
            <p><strong>Integrated MCA</strong> ? May 2026<br /><strong>BCA</strong> ? April 2024</p>
            <ul>
              <li>Data structures, algorithm design and analysis, including how to compare solutions by time and space complexity.</li>
              <li>Object-oriented programming, operating systems and relational databases, the foundations I draw on when building APIs and working with application data.</li>
              <li>Mathematics I and II as part of the five-year integrated programme.</li>
            </ul>
          </article>
          <article className="reveal">
            <h3>Certifications &amp; community</h3>
            <ul><li>Microsoft Azure Fundamentals (AZ-900)</li><li>Google Advanced Data Analytics (Coursera)</li><li>Mastering React and n8n AI Agents (Udemy)</li></ul>
            <p><strong>Beyond coursework</strong></p>
            <p>Core member of the AWS Cloud Club at IIPS and an open-source contributor. I also practice data structures and algorithms through LeetCode problems.</p>
          </article>
        </div>
      </section>
    </main>

    <footer id="contact" className="footer">
      <div className="shell">
        <div className="contact-panel reveal">
          <p className="eyebrow">CONTACT</p><h2>Let’s connect.</h2>
          <p>Have a full-stack SDE role in mind? I'd be happy to discuss my work on React interfaces, backend APIs and production releases at 2xCabs.</p>
          <div className="actions">
            <a className="button primary" href={'mailto:' + email}>Email me <Arrow /></a>
            <a className="button secondary" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          </div>
          <a className="email" href={'mailto:' + email}>{email}</a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Kunal Malviya</span><a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>

    <dialog ref={projectDialog} className="project-dialog" aria-labelledby="project-title" onClose={() => setActiveProject(null)}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      {activeProject && <div className="dialog-body">
        <form method="dialog"><button className="dialog-close" aria-label="Close project details" autoFocus>×</button></form>
        <p className="eyebrow">{activeProject.kind}</p><h2 id="project-title">{activeProject.name}</h2>
        <p>{activeProject.description}</p>
        <ul>{activeProject.points.map((point) => <li key={point}>{point}</li>)}</ul>
        <Tags values={activeProject.tags} />
      </div>}
    </dialog>
  </>
}

createRoot(document.getElementById('root')).render(<App />)

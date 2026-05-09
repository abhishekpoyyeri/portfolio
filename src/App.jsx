import React, { useEffect, useMemo, useState } from 'react'
import './App.css'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const stats = [
  { value: '6+', label: 'Featured builds' },
  { value: 'AI', label: 'Computer vision focus' },
  { value: 'Web', label: 'React product work' },
]

const focusAreas = [
  {
    title: 'AI prototypes',
    text: 'Computer vision experiments, model workflows, and practical AI tools that move from idea to demo quickly.',
  },
  {
    title: 'Interactive web',
    text: 'Responsive React experiences with clear structure, motion, and product-minded details.',
  },
  {
    title: 'Systems thinking',
    text: 'Low-level projects and electronics logic that help shape more thoughtful technical decisions.',
  },
]

const skills = [
  { name: 'Python', type: 'AI' },
  { name: 'YOLOv5', type: 'AI' },
  { name: 'React', type: 'Web' },
  { name: 'JavaScript', type: 'Web' },
  { name: 'UI/UX', type: 'Design' },
  { name: 'Java', type: 'Core' },
  { name: 'C/C++', type: 'Systems' },
  { name: 'Assembly', type: 'Systems' },
]

const filters = ['All', 'AI', 'Web', 'Systems']

const projects = [
  {
    title: 'Sign Language Detector',
    category: 'AI',
    description:
      'Real-time gesture detection using YOLOv5, webcam inputs, and computer vision workflows.',
    link: 'https://github.com/abhishekpoyyeri/sign-language',
    action: 'View code',
    tags: ['YOLOv5', 'Python', 'Vision'],
    accent: 'mint',
  },
  {
    title: 'Road Sign Detector',
    category: 'AI',
    description:
      'Image recognition project for detecting and classifying road signs from visual inputs.',
    link: 'https://github.com/abhishekpoyyeri/road-sign-detector',
    action: 'View code',
    tags: ['ML', 'Python', 'Detection'],
    accent: 'sky',
  },
  {
    title: 'Studentz Bangalore',
    category: 'Web',
    description:
      'Student support platform for resources, discovery, and everyday college needs in Bangalore.',
    link: 'https://studentzbangalor.vercel.app/',
    action: 'Open site',
    tags: ['Product', 'React', 'Community'],
    accent: 'coral',
  },
  {
    title: 'My OS',
    category: 'Systems',
    description:
      'A small operating system built with Assembly and C to explore system architecture from the ground up.',
    link: 'https://github.com/abhishekpoyyeri/os',
    action: 'View code',
    tags: ['C', 'Assembly', 'OS'],
    accent: 'amber',
  },
  {
    title: 'Healthcare Report Explainer',
    category: 'AI',
    description:
      'Local AI assistant for explaining medical imaging and lab report information in plain language.',
    link: 'https://github.com/abhishekpoyyeri/Healthcare-Report-Explainer',
    action: 'View code',
    tags: ['AI', 'Healthcare', 'Local'],
    accent: 'violet',
  },
  {
    title: 'Nexora',
    category: 'Web',
    description:
      'Smart personal finance and expense tracker focused on clarity, habits, and quick money insights.',
    link: 'https://github.com/abhishekpoyyeri/nexoraHackathon',
    action: 'View code',
    tags: ['Finance', 'Dashboard', 'Hackathon'],
    accent: 'lime',
  },
]

function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#about')
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') {
      return projects
    }

    return projects.filter((project) => project.category === selectedFilter)
  }, [selectedFilter])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.14,
      },
    )

    revealItems.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [selectedFilter])

  const closeMenu = () => setIsMenuOpen(false)

  const handlePointerMove = (event) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()

    target.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
    target.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div className="portfolio-shell">
      <nav className={`site-nav ${isScrolled ? 'is-scrolled' : ''}`}>
        <a className="brand-mark" href="#about" onClick={closeMenu}>
          <span>AP</span>
          <strong>Abhishek</strong>
        </a>

        <button
          className={`menu-toggle ${isMenuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                className={activeSection === item.href ? 'is-active' : ''}
                href={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        <section className="hero-section" id="about">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Creative developer / AI builder</p>
            <h1>Abhishek Poyyeri</h1>
            <p className="hero-lede">
              I build modern web experiences, computer vision projects, and
              systems experiments with a practical, design-aware engineering
              mindset.
            </p>

            <div className="hero-actions">
              <a className="button primary-button" href="#projects">
                Explore work
              </a>
              <a className="button ghost-button" href="mailto:abhishekpoyyeri@email.com">
                Contact me
              </a>
            </div>
          </div>

          <div className="hero-visual" onPointerMove={handlePointerMove} data-reveal>
            <div className="visual-image">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
                alt="Electronics board with illuminated circuits"
              />
            </div>
            <div className="build-card">
              <span className="build-label">Now building</span>
              <strong>AI tools + product interfaces</strong>
              <p>Vision models, student platforms, finance dashboards, and low-level experiments.</p>
            </div>
            <div className="signal-list" aria-label="Core strengths">
              <span>Computer vision</span>
              <span>React interfaces</span>
              <span>Systems fundamentals</span>
            </div>
          </div>

          <div className="hero-meta" aria-label="Portfolio highlights" data-reveal>
            {stats.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-band">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">What I bring</p>
            <h2>Technical range with product taste.</h2>
          </div>

          <div className="focus-grid">
            {focusAreas.map((area, index) => (
              <article
                className="focus-card"
                key={area.title}
                onPointerMove={handlePointerMove}
                data-reveal
              >
                <span className="focus-index">0{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band compact-section" id="skills">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Stack</p>
            <h2>Tools I use to turn rough ideas into working products.</h2>
          </div>

          <div className="skills-cloud" data-reveal>
            {skills.map((skill) => (
              <span className="skill-pill" key={skill.name}>
                <strong>{skill.name}</strong>
                <small>{skill.type}</small>
              </span>
            ))}
          </div>
        </section>

        <section className="section-band" id="projects">
          <div className="section-heading split-heading" data-reveal>
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Projects across AI, web, and systems.</h2>
            </div>

            <div className="filter-tabs" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  className={selectedFilter === filter ? 'is-active' : ''}
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article
                className={`project-card accent-${project.accent}`}
                key={project.title}
                onPointerMove={handlePointerMove}
                data-reveal
              >
                <div className="project-preview" aria-hidden="true">
                  <span>{project.category}</span>
                  <div />
                </div>
                <div className="project-content">
                  <div className="project-title-row">
                    <h3>{project.title}</h3>
                    <span>{project.category}</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.action}
                    <span aria-hidden="true">+</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-content" data-reveal>
            <p className="eyebrow">Contact</p>
            <h2>Have an idea worth building?</h2>
            <p>
              I am open to internships, collaborations, hackathon work, and
              ambitious projects that need both engineering and design thinking.
            </p>
            <div className="hero-actions">
              <a className="button primary-button" href="mailto:abhishekpoyyeri@email.com">
                Send email
              </a>
              <a
                className="button ghost-button"
                href="https://github.com/abhishekpoyyeri"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Abhishek Poyyeri</span>
        <span>Built with React. Refined for 2026.</span>
      </footer>
    </div>
  )
}

export default Portfolio

import { useEffect, useRef, useState } from 'react'
import { Col, Container, Form, Nav, Navbar, Row } from 'react-bootstrap'
import './App.css'

const PROFILE = {
  name: 'Smit Prajapati',
  location: 'Surat, Gujarat',
  email: 'smitprajapati078@gmail.com',
  phoneRaw: '8799399546',
  phoneDisplay: '+91 87993 99546',
  instagramUrl: 'https://instagram.com/your_username', // Replace with your Instagram link
  githubUrl: 'https://github.com/your_username', // Replace with your GitHub link
  heroImage:
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1400&q=85',
  studioImage:
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=85',
}

const STACK_STRIP = [
  'React',
  'JavaScript',
  'UI Design',
  'Bootstrap 5',
  'Responsive Web',
  'CSS Motion',
  'Vite',
  'Frontend Craft',
]

const PROJECTS = [
  {
    year: '2026',
    tag: 'Web App',
    title: 'Expense Ledger',
    caption: 'Monthly budget tracker with category breakdowns and instant filtering.',
    stack: 'React · Bootstrap',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    liveUrl: '#work',
    codeUrl: PROFILE.githubUrl,
  },
  {
    year: '2025',
    tag: 'E-Commerce',
    title: 'Atelier Storefront',
    caption: 'Editorial product catalog with smooth drawer cart and size filters.',
    stack: 'React · Custom CSS',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    liveUrl: '#work',
    codeUrl: PROFILE.githubUrl,
  },
  {
    year: '2025',
    tag: 'Interface',
    title: 'Aura Visual Studio',
    caption: 'Interactive brand showcase built with fluid grids and motion transitions.',
    stack: 'Vite · JavaScript',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    liveUrl: '#work',
    codeUrl: PROFILE.githubUrl,
  },
  {
    year: '2024',
    tag: 'Portfolio',
    title: 'Kora Workspace',
    caption: 'Minimal desk and task manager designed for distraction-free daily planning.',
    stack: 'HTML · CSS · JS',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80',
    liveUrl: '#work',
    codeUrl: PROFILE.githubUrl,
  },
]

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.14 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function App() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello Smit — from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div id="top">
      {/* Navigation */}
      <Navbar expand="md" sticky="top" className="site-navbar">
        <Container className="page-container">
          <Navbar.Brand href="#top" className="brand-title">
            {PROFILE.name}
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navigation" />
          <Navbar.Collapse id="main-navigation">
            <Nav className="ms-auto align-items-md-center gap-md-2">
              <Nav.Link href="#work">Work</Nav.Link>
              <Nav.Link href="#about">Profile</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
              <a href="#contact" className="pill-btn ms-md-2 mt-2 mt-md-0">
                Let&apos;s Talk
              </a>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>
        {/* Hero */}
        <section className="hero-section">
          <Container className="page-container">
            <div className="hero-top-meta stagger-1">
              <span>
                <span className="live-dot" />
                {PROFILE.location}
              </span>
            </div>

            {/* Strictly 2-Line Aesthetic Display Headline */}
            <h1 className="hero-headline stagger-2">
              Crafting digital <em>experiences</em>
              <br />
              with modern web design.
            </h1>

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5 stagger-3">
              <div className="d-flex flex-wrap gap-3">
                <a href="#work" className="pill-btn">
                  View Projects
                </a>
                <a href={`mailto:${PROFILE.email}`} className="pill-btn pill-btn-outline">
                  {PROFILE.email}
                </a>
              </div>
              <span style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Web Developer · Based in {PROFILE.location}
              </span>
            </div>

            <div className="hero-visual-frame stagger-4">
              <img src={PROFILE.heroImage} alt="Minimal workspace preview" />
              <span className="visual-caption">{PROFILE.name} — Portfolio &apos;26</span>
            </div>
          </Container>
        </section>

        {/* Smooth Scrolling Marquee */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[...STACK_STRIP, ...STACK_STRIP].map((item, idx) => (
              <span className="marquee-item" key={`${item}-${idx}`}>
                {item}
                <span className="marquee-sep" />
              </span>
            ))}
          </div>
        </div>

        {/* Selected Work */}
        <section className="section-pad" id="work">
          <Container className="page-container">
            <Reveal className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-5">
              <div>
                <div className="section-tag">Selected Work</div>
                <h2 className="section-heading">Featured Projects</h2>
              </div>
              <span style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                01 — 04 / Web &amp; UI
              </span>
            </Reveal>

            <Row className="g-4">
              {PROJECTS.map((project, index) => (
                <Col md={6} key={project.title}>
                  <Reveal delay={index * 90} className="h-100">
                    <article className="work-card">
                      <div className="work-img-wrap">
                        <img src={project.image} alt={project.title} loading="lazy" />
                      </div>

                      <div className="px-2 pb-1 d-flex flex-column flex-grow-1">
                        <div className="work-meta">
                          <span>{project.tag}</span>
                          <span>{project.year}</span>
                        </div>
                        <h3 className="work-name">{project.title}</h3>
                        <p className="work-caption">{project.caption}</p>

                        <div className="work-footer">
                          <span className="stack-badge">{project.stack}</span>
                          <div className="d-flex gap-3">
                            <a href={project.liveUrl} className="animated-link">
                              Preview
                            </a>
                            <a
                              href={project.codeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="animated-link"
                              style={{ color: 'var(--muted)' }}
                            >
                              GitHub
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        {/* Profile Section */}
        <section className="section-pad studio-section" id="about">
          <Container className="page-container">
            <Row className="g-5 align-items-center">
              <Col lg={5}>
                <Reveal>
                  <div className="studio-img-frame">
                    <img src={PROFILE.studioImage} alt="Development desk aesthetic" loading="lazy" />
                  </div>
                </Reveal>
              </Col>

              <Col lg={7}>
                <Reveal delay={120}>
                  <div className="section-tag">Profile</div>
                  <h2 className="section-heading mb-4">
                    Digital craft from{' '}
                    <em className="font-serif" style={{ color: 'var(--accent)' }}>
                      {PROFILE.location}.
                    </em>
                  </h2>
                  <p style={{ color: 'var(--muted)', fontSize: '1.04rem', maxWidth: '540px' }} className="mb-4">
                    Building interactive websites, custom dashboards, and responsive React
                    applications with attention to typography, pacing, and visual detail.
                  </p>

                  <div className="mt-4">
                    <div className="detail-row">
                      <span className="detail-key">Name</span>
                      <span className="detail-val">{PROFILE.name}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-key">Location</span>
                      <span className="detail-val">{PROFILE.location}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-key">Core Stack</span>
                      <span className="detail-val">React, JavaScript, CSS3, Bootstrap</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-key">Direct Contact</span>
                      <a href={`tel:${PROFILE.phoneRaw}`} className="detail-val animated-link">
                        {PROFILE.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </Reveal>
              </Col>
            </Row>
          </Container>
        </section>
      </main>

      {/* Contact & Footer */}
      <section className="contact-band" id="contact">
        <Container className="page-container">
          <Row className="g-5 align-items-start">
            <Col lg={6}>
              <Reveal>
                <div className="section-tag" style={{ color: '#9e9b93' }}>
                  Contact
                </div>
                <h2 className="contact-heading">
                  Let&apos;s create something <em>memorable.</em>
                </h2>
                <p className="contact-muted mb-4" style={{ maxWidth: '420px' }}>
                  Have an idea, website build, or role in mind? Drop a note or reach out directly.
                </p>

                <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                  <a href={`mailto:${PROFILE.email}`} className="email-highlight">
                    {PROFILE.email}
                  </a>
                  <button type="button" onClick={handleCopyEmail} className="copy-pill">
                    {copied ? 'Copied' : 'Copy Email'}
                  </button>
                </div>

                <div>
                  <div className="section-tag mb-1" style={{ color: '#9e9b93' }}>
                    Phone / {PROFILE.location}
                  </div>
                  <a href={`tel:${PROFILE.phoneRaw}`} className="animated-link text-white">
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
              </Reveal>
            </Col>

            <Col lg={6}>
              <Reveal delay={120}>
                <div className="contact-card-dark">
                  <Form onSubmit={handleSubmit}>
                    <Row className="g-3">
                      <Col sm={6}>
                        <Form.Group controlId="senderName">
                          <Form.Label className="small contact-muted">Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            required
                            placeholder="Your name"
                            value={form.name}
                            onChange={handleChange}
                            className="dark-input"
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="senderEmail">
                          <Form.Label className="small contact-muted">Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            required
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            className="dark-input"
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group controlId="senderMessage">
                          <Form.Label className="small contact-muted">Message</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={4}
                            name="message"
                            required
                            placeholder="Tell me about your project..."
                            value={form.message}
                            onChange={handleChange}
                            className="dark-input"
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12} className="pt-2">
                        <button type="submit" className="btn-cream">
                          Send Message
                        </button>
                      </Col>
                    </Row>
                  </Form>
                </div>
              </Reveal>
            </Col>
          </Row>

          {/* Footer */}
          <footer className="site-footer d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              &copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.location}
            </div>

            <div className="footer-social">
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="animated-link"
              >
                Instagram
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="animated-link"
              >
                GitHub
              </a>
              <a href={`tel:${PROFILE.phoneRaw}`} className="animated-link">
                {PROFILE.phoneRaw}
              </a>
            </div>
          </footer>
        </Container>
      </section>
    </div>
  )
}
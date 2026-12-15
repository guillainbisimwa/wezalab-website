import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, animate } from 'framer-motion'
import { COMPANY, PROJECTS, SERVICES, CERTIFICATIONS, STATS, STACK, PROCESS, SECTORS, PILLARS, IMPACT, ARTICLES, MEDIUM_PROFILE } from './data.js'

const Hero3D = lazy(() => import('./components/Hero3D.jsx'))
const Showcase3D = lazy(() => import('./components/Showcase3D.jsx'))

/* ───────── helpers ───────── */
function Reveal({ children, delay = 0, y = 32, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Counter({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{val}{suffix}</span>
}

function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateZ(0)`
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }
  const onLeave = () => { ref.current.style.transform = '' }
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  )
}

function CanvasFallback() {
  return <div className="canvas-fallback" aria-hidden />
}

function useWebGL() {
  const [ok, setOk] = useState(true)
  useEffect(() => {
    try {
      const c = document.createElement('canvas')
      setOk(!!(c.getContext('webgl2') || c.getContext('webgl')))
    } catch { setOk(false) }
  }, [])
  return ok
}

/* ───────── sections ───────── */
function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    ['about', 'About'], ['services', 'Services'], ['work', 'Work'], ['impact', 'Impact'], ['blog', 'Blog'], ['contact', 'Contact'],
  ]
  return (
    <header className="nav">
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <img src="/logo-light.png" alt="WezaLab" />
      </a>
      <nav className={open ? 'open' : ''}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="btn btn-sm" href="#contact" onClick={() => setOpen(false)}>Start a project</a>
      </nav>
      <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
        <span /><span />
      </button>
    </header>
  )
}

function Hero({ webgl }) {
  return (
    <section id="top" className="hero">
      <div className="hero-canvas">
        {webgl ? <Suspense fallback={<CanvasFallback />}><Hero3D /></Suspense> : <CanvasFallback />}
      </div>
      <div className="hero-vignette" />
      <div className="container hero-inner">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <span className="dot" /> {COMPANY.city} · {COMPANY.legal}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          We build <span className="grad">digital products</span><br />for a connected Africa.
        </motion.h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
          {COMPANY.name} is a software laboratory crafting web, mobile, AI and blockchain
          platforms in education, health, finance and agri-food.
        </motion.p>
        <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          <a className="btn" href="#work">Explore our work <span>→</span></a>
          <a className="btn btn-ghost" href="#contact">Talk to us</a>
        </motion.div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down"><span /></a>
    </section>
  )
}

// Near-black brand colours would vanish on the dark background: show those in white.
function logoColor(hex) {
  const n = parseInt(hex, 16)
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)
  return lum < 90 ? '#ffffff' : `#${hex}`
}

function Marquee() {
  const items = [...STACK, ...STACK]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {items.map((s, i) => (
          <span key={i} className="tech">
            {s.icon ? (
              <svg viewBox="0 0 24 24" style={{ color: logoColor(s.icon.hex) }}><path d={s.icon.path} fill="currentColor" /></svg>
            ) : (
              <b className="tech-generic">✦</b>
            )}
            {s.name}
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <p className="kicker">About us</p>
          <h2>A laboratory where local insight meets world-class engineering.</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text">
            Based in {COMPANY.city}, {COMPANY.name} {COMPANY.legal} provides bespoke software solutions tailored to
            distinctive community needs, addressing critical societal challenges: low bandwidth, mobile-first,
            multilingual and made to scale.
          </p>
          <p className="text">
            We believe in collaboration and inclusivity. Our multidisciplinary team is passionate about creating
            social impact through technology. Choosing WezaLab means choosing a partner committed to positive change,
            innovation, inclusivity and sustainability.
          </p>
          <div className="sectors">{SECTORS.map((x) => <span key={x}>{x}</span>)}</div>
        </Reveal>
      </div>
      <div className="container">
        <Reveal>
          <div className="mission">
            <span className="kicker">Our mission</span>
            <p>{COMPANY.mission}</p>
          </div>
        </Reveal>
        <div className="grid pillars">
          {PILLARS.map((x, i) => (
            <Reveal key={x.title} delay={i * 0.08}>
              <div className="pillar">
                <span className="pillar-n">0{i + 1}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="container stats">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="stat">
              <strong><Counter to={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">What we do</p>
          <h2>Full-cycle product engineering.</h2>
        </Reveal>
        <div className="grid services">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <Tilt className="card service">
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="certs">
          <Reveal>
            <p className="kicker">Certified expertise</p>
          </Reveal>
          <div className="certs-grid">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="cert">
                  <div className="cert-badge" aria-hidden="true">ISO<br />27001</div>
                  <div>
                    <span className="cert-tag">Certified · {c.issuer}</span>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Work({ webgl }) {
  const [sel, setSel] = useState(0)
  const [paused, setPaused] = useState(false)
  const p = PROJECTS[sel]

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setSel((s) => (s + 1) % PROJECTS.length), 7000)
    return () => clearInterval(id)
  }, [paused])

  const go = (d) => setSel((s) => (s + d + PROJECTS.length) % PROJECTS.length)

  return (
    <section id="work" className="section work">
      <div className="container">
        <Reveal>
          <p className="kicker">Selected work</p>
          <h2>Platforms live in the wild.</h2>
          <p className="text narrow">Drag the carousel, pick a project, or hit the arrows. Every project below is a real, running product.</p>
        </Reveal>
      </div>

      <div className="work-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {webgl ? (
          <Suspense fallback={<CanvasFallback />}><Showcase3D selected={sel} onSelect={setSel} /></Suspense>
        ) : (
          <div className="flat-shot"><img src={p.img} alt={p.name} /></div>
        )}
        <button className="arrow left" onClick={() => go(-1)} aria-label="Previous project">←</button>
        <button className="arrow right" onClick={() => go(1)} aria-label="Next project">→</button>
      </div>

      <div className="container">
        <div className="chips">
          {PROJECTS.map((pr, i) => (
            <button key={pr.id} className={`chip ${i === sel ? 'on' : ''}`} style={{ '--c': pr.color }} onClick={() => setSel(i)}>
              {pr.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            className="detail"
            style={{ '--c': p.color }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <div>
              <p className="cat">{p.category}</p>
              <h3>{p.name}</h3>
              <p className="text">{p.desc}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
            <a className="btn" href={p.url} target="_blank" rel="noreferrer">
              Visit {p.url.replace('https://', '')} <span>↗</span>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function Impact() {
  return (
    <section id="impact" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">Research & impact</p>
          <h2>Technology for sustainable development.</h2>
          <p className="text narrow">Beyond client work, we lead initiatives that tackle regional challenges head-on.</p>
        </Reveal>
        <div className="grid impact">
          {IMPACT.map((x, i) => (
            <Reveal key={x.title} delay={i * 0.08}>
              <article className="impact-card">
                <div className="impact-img"><img src={x.img} alt={x.title} loading="lazy" /></div>
                <div className="impact-body">
                  <p className="cat">{x.category}</p>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">Blog</p>
          <h2>Notes from the lab.</h2>
          <p className="text narrow">Articles on AI, security engineering and software craft, published on Medium.</p>
        </Reveal>
        <div className="grid blog">
          {ARTICLES.map((a, i) => (
            <Reveal key={a.url} delay={(i % 3) * 0.08} className={i === 0 ? 'blog-featured' : ''}>
              <a className="impact-card post" href={a.url} target="_blank" rel="noreferrer">
                <div className="impact-img"><img src={a.img} alt="" loading="lazy" /></div>
                <div className="impact-body">
                  <p className="cat">{fmtDate(a.date)} · {a.tags.join(' · ')}</p>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <span className="read">Read on Medium ↗</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="blog-more">
          <a className="btn btn-ghost" href={MEDIUM_PROFILE} target="_blank" rel="noreferrer">All articles on Medium <span>↗</span></a>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">How we work</p>
          <h2>From first call to production.</h2>
        </Reveal>
        <div className="grid process">
          {PROCESS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="step">
                <span className="num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
  }
  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <Reveal>
          <p className="kicker">Contact</p>
          <h2>Have an idea? Let’s build it.</h2>
          <p className="text">Tell us about your project and we’ll get back to you within two working days.</p>
          <ul className="contact-list">
            <li><span>Studio</span>{COMPANY.city}</li>
            <li><span>Email</span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><span>Social</span>
              <span className="socials">
                {COMPANY.socials.map((x) => <a key={x.label} href={x.url} target="_blank" rel="noreferrer">{x.label}</a>)}
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <form className="form" onSubmit={submit}>
            <label>Name<input required value={form.name} onChange={set('name')} placeholder="Your name" /></label>
            <label>Email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" /></label>
            <label>Project<textarea required rows="5" value={form.message} onChange={set('message')} placeholder="What would you like to build?" /></label>
            <button className="btn" type="submit">Send message <span>→</span></button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container foot">
        <span>© {new Date().getFullYear()} {COMPANY.name} {COMPANY.legal}. All rights reserved.</span>
        <span className="foot-tag">{COMPANY.tagline}</span>
        <span>Made in {COMPANY.city}</span>
      </div>
    </footer>
  )
}

/* ───────── app ───────── */
export default function App() {
  const webgl = useWebGL()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  useEffect(() => {
    const move = (e) => { mx.set(e.clientX); my.set(e.clientY) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [mx, my])

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <motion.div className="glow" style={{ x: mx, y: my }} />
      <Nav />
      <main>
        <Hero webgl={webgl} />
        <Marquee />
        <About />
        <Services />
        <Work webgl={webgl} />
        <Impact />
        <Blog />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

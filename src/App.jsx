import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, animate } from 'framer-motion'
import { useLang } from './i18n.jsx'
import { COMPANY, PROJECTS, SERVICES, CERTIFICATIONS, STATS, STACK, PROCESS, SECTORS, PILLARS, IMPACT, ARTICLES, MEDIUM_PROFILE, OPEN_SOURCE } from './data.js'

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
function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.nav.lang}>
      {['en', 'fr'].map((l) => (
        <button key={l} className={lang === l ? 'on' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}

function Nav() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const links = ['about', 'services', 'work', 'impact', 'blog', 'contact']
  return (
    <header className="nav">
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <img src="/logo-light.png" alt="WezaLab" />
      </a>
      <nav className={open ? 'open' : ''}>
        {links.map((id) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</a>
        ))}
        <a className="btn btn-sm" href="#contact" onClick={() => setOpen(false)}>{t.nav.cta}</a>
      </nav>
      <LangSwitch />
      <button className="burger" aria-label={t.nav.menu} onClick={() => setOpen((o) => !o)}>
        <span /><span />
      </button>
    </header>
  )
}

function Hero({ webgl }) {
  const { t, tr } = useLang()
  return (
    <section id="top" className="hero">
      <div className="hero-canvas">
        {webgl ? <Suspense fallback={<CanvasFallback />}><Hero3D /></Suspense> : <CanvasFallback />}
      </div>
      <div className="hero-vignette" />
      <div className="container hero-inner">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <span className="dot" /> {tr(COMPANY.city)} · {COMPANY.legal}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          {t.hero.h1a} <span className="grad">{t.hero.h1b}</span><br />{t.hero.h1c}
        </motion.h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
          {COMPANY.name} {t.hero.lead}
        </motion.p>
        <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          <a className="btn" href="#work">{t.hero.explore} <span>→</span></a>
          <a className="btn btn-ghost" href="#contact">{t.hero.talk}</a>
        </motion.div>
      </div>
      <a href="#about" className="scroll-hint" aria-label={t.hero.scroll}><span /></a>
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
  const { t, tr } = useLang()
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <p className="kicker">{t.about.kicker}</p>
          <h2>{t.about.h2}</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text">{t.about.p1({ ...COMPANY, city: tr(COMPANY.city) })}</p>
          <p className="text">{t.about.p2}</p>
          <div className="sectors">{SECTORS.map((x) => <span key={x.en}>{tr(x)}</span>)}</div>
        </Reveal>
      </div>
      <div className="container">
        <Reveal>
          <div className="mission">
            <span className="kicker">{t.about.mission}</span>
            <p>{tr(COMPANY.mission)}</p>
          </div>
        </Reveal>
        <div className="grid pillars">
          {PILLARS.map((x, i) => (
            <Reveal key={x.title.en} delay={i * 0.08}>
              <div className="pillar">
                <span className="pillar-n">0{i + 1}</span>
                <h3>{tr(x.title)}</h3>
                <p>{tr(x.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="container stats">
        {STATS.map((s, i) => (
          <Reveal key={s.label.en} delay={i * 0.08}>
            <div className="stat">
              <strong><Counter to={s.value} suffix={s.suffix} /></strong>
              <span>{tr(s.label)}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Services() {
  const { t, tr } = useLang()
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.services.kicker}</p>
          <h2>{t.services.h2}</h2>
        </Reveal>
        <div className="grid services">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title.en} delay={i * 0.07}>
              <Tilt className="card service">
                <div className="icon">{s.icon}</div>
                <h3>{tr(s.title)}</h3>
                <p>{tr(s.text)}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="certs">
          <Reveal>
            <p className="kicker">{t.services.certs}</p>
          </Reveal>
          <div className="certs-grid">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="cert">
                  <div className="cert-badge" aria-hidden="true">ISO<br />27001</div>
                  <div>
                    <span className="cert-tag">{t.services.certified} · {c.issuer}</span>
                    <h3>{c.title}</h3>
                    <p>{tr(c.text)}</p>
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
  const { t, tr } = useLang()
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
          <p className="kicker">{t.work.kicker}</p>
          <h2>{t.work.h2}</h2>
          <p className="text narrow">{t.work.text}</p>
        </Reveal>
      </div>

      <div className="work-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {webgl ? (
          <Suspense fallback={<CanvasFallback />}><Showcase3D selected={sel} onSelect={setSel} /></Suspense>
        ) : (
          <div className="flat-shot"><img src={p.img} alt={p.name} /></div>
        )}
        <button className="arrow left" onClick={() => go(-1)} aria-label={t.work.prev}>←</button>
        <button className="arrow right" onClick={() => go(1)} aria-label={t.work.next}>→</button>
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
              <p className="cat">{tr(p.category)}</p>
              <h3>{p.name}</h3>
              <p className="text">{tr(p.desc)}</p>
              <div className="tags">{p.tags.map((x, i) => <span key={i}>{tr(x)}</span>)}</div>
            </div>
            <a className="btn" href={p.url} target="_blank" rel="noreferrer">
              {t.work.visit} {p.url.replace('https://', '')} <span>↗</span>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function Impact() {
  const { t, tr } = useLang()
  return (
    <section id="impact" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.impact.kicker}</p>
          <h2>{t.impact.h2}</h2>
          <p className="text narrow">{t.impact.text}</p>
        </Reveal>
        <div className="grid impact">
          {IMPACT.map((x, i) => (
            <Reveal key={x.img} delay={i * 0.08}>
              <article className="impact-card">
                <div className="impact-img"><img src={x.img} alt={tr(x.title)} loading="lazy" /></div>
                <div className="impact-body">
                  <p className="cat">{tr(x.category)}</p>
                  <h3>{tr(x.title)}</h3>
                  <p>{tr(x.text)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function OpenSource() {
  const { t, tr } = useLang()
  return (
    <section id="code" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.code.kicker}</p>
          <h2>{t.code.h2}</h2>
          <p className="text narrow">{t.code.text}</p>
        </Reveal>
        <div className="grid impact">
          {OPEN_SOURCE.map((x, i) => (
            <Reveal key={x.repo} delay={i * 0.08}>
              <article className="impact-card post">
                <a className="impact-img" href={x.demo || x.repo} target="_blank" rel="noreferrer">
                  <img src={x.img} alt={x.name} loading="lazy" />
                </a>
                <div className="impact-body">
                  <p className="cat">{tr(x.category)}</p>
                  <h3>{x.name}</h3>
                  <p>{tr(x.desc)}</p>
                  <div className="tags">{x.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="code-links">
                    <a href={x.repo} target="_blank" rel="noreferrer">{t.code.repo} ↗</a>
                    {x.demo && <a href={x.demo} target="_blank" rel="noreferrer">{t.code.demo} ↗</a>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const fmtDate = (d, lang) =>
  new Date(d).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function Blog() {
  const { lang, t, tr } = useLang()
  return (
    <section id="blog" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.blog.kicker}</p>
          <h2>{t.blog.h2}</h2>
          <p className="text narrow">{t.blog.text}</p>
        </Reveal>
        <div className="grid blog">
          {ARTICLES.map((a, i) => (
            <Reveal key={a.url} delay={(i % 3) * 0.08} className={i === 0 ? 'blog-featured' : ''}>
              <a className="impact-card post" href={a.url} target="_blank" rel="noreferrer">
                <div className="impact-img"><img src={a.img} alt="" loading="lazy" /></div>
                <div className="impact-body">
                  <p className="cat">{fmtDate(a.date, lang)} · {a.tags.map(tr).join(' · ')}</p>
                  <h3 lang="en">{a.title}</h3>
                  <p>{tr(a.excerpt)}</p>
                  <span className="read">{t.blog.read}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="blog-more">
          <a className="btn btn-ghost" href={MEDIUM_PROFILE} target="_blank" rel="noreferrer">{t.blog.all} <span>↗</span></a>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t, tr } = useLang()
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal>
          <p className="kicker">{t.process.kicker}</p>
          <h2>{t.process.h2}</h2>
        </Reveal>
        <div className="grid process">
          {PROCESS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="step">
                <span className="num">{s.n}</span>
                <h3>{tr(s.title)}</h3>
                <p>{tr(s.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const { t, tr } = useLang()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(t.contact.subject(form.name))
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
  }
  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <Reveal>
          <p className="kicker">{t.contact.kicker}</p>
          <h2>{t.contact.h2}</h2>
          <p className="text">{t.contact.text}</p>
          <ul className="contact-list">
            <li><span>{t.contact.studio}</span>{tr(COMPANY.city)}</li>
            <li><span>{t.contact.email}</span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><span>{t.contact.social}</span>
              <span className="socials">
                {COMPANY.socials.map((x) => <a key={x.label} href={x.url} target="_blank" rel="noreferrer">{x.label}</a>)}
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <form className="form" onSubmit={submit}>
            <label>{t.contact.name}<input required value={form.name} onChange={set('name')} placeholder={t.contact.namePh} /></label>
            <label>{t.contact.email}<input required type="email" value={form.email} onChange={set('email')} placeholder={t.contact.emailPh} /></label>
            <label>{t.contact.project}<textarea required rows="5" value={form.message} onChange={set('message')} placeholder={t.contact.projectPh} /></label>
            <button className="btn" type="submit">{t.contact.send} <span>→</span></button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  const { t, tr } = useLang()
  return (
    <footer className="footer">
      <div className="container foot">
        <span>© {new Date().getFullYear()} {COMPANY.name} {COMPANY.legal}. {t.footer.rights}</span>
        <span className="foot-tag">{tr(COMPANY.tagline)}</span>
        <span>{t.footer.made} {tr(COMPANY.city)}</span>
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
        <OpenSource />
        <Blog />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

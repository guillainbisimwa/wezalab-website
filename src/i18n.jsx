import { createContext, useContext, useEffect, useState } from 'react'

// ───────────── Interface text (EN / FR) ─────────────
export const UI = {
  en: {
    meta: {
      title: 'Weza ICT Laboratory SARLU — Digital products from the heart of Africa',
      description: 'Weza ICT Laboratory SARLU (WezaLab), DRC. We design and build web, mobile, AI and blockchain products: e-learning, digital health, fintech and agri-food platforms.',
    },
    nav: { about: 'About', services: 'Services', work: 'Work', impact: 'Impact', blog: 'Blog', contact: 'Contact', cta: 'Start a project', menu: 'Menu', lang: 'Language' },
    hero: {
      h1a: 'We build', h1b: 'digital products', h1c: 'for a connected Africa.',
      lead: 'is a software laboratory crafting web, mobile, AI and blockchain platforms in education, health, finance and agri-food.',
      explore: 'Explore our work', talk: 'Talk to us', scroll: 'Scroll down',
    },
    about: {
      kicker: 'About us',
      h2: 'A laboratory where local insight meets world-class engineering.',
      p1: (c) => `Based in ${c.city}, ${c.name} ${c.legal} provides bespoke software solutions tailored to distinctive community needs, addressing critical societal challenges: low bandwidth, mobile-first, multilingual and made to scale.`,
      p2: 'We believe in collaboration and inclusivity. Our multidisciplinary team is passionate about creating social impact through technology. Choosing WezaLab means choosing a partner committed to positive change, innovation, inclusivity and sustainability.',
      mission: 'Our mission',
    },
    services: { kicker: 'What we do', h2: 'Full-cycle product engineering.', certs: 'Certified expertise', certified: 'Certified' },
    work: {
      kicker: 'Selected work', h2: 'Platforms live in the wild.',
      text: 'Drag the carousel, pick a project, or hit the arrows. Every project below is a real, running product.',
      prev: 'Previous project', next: 'Next project', visit: 'Visit',
    },
    impact: {
      kicker: 'Research & impact', h2: 'Technology for sustainable development.',
      text: 'Beyond client work, we lead initiatives that tackle regional challenges head-on.',
    },
    code: {
      kicker: 'Open source', h2: 'Built in the open.',
      text: 'Games, AI agents and data science: side projects and experiments we publish on GitHub.',
      repo: 'View code', demo: 'Live demo',
    },
    blog: {
      kicker: 'Blog', h2: 'Notes from the lab.',
      text: 'Articles on AI, security engineering and software craft, published on Medium.',
      read: 'Read on Medium ↗', all: 'All articles on Medium',
    },
    process: { kicker: 'How we work', h2: 'From first call to production.' },
    contact: {
      kicker: 'Contact', h2: 'Have an idea? Let’s build it.',
      text: 'Tell us about your project and we’ll get back to you within two working days.',
      studio: 'Studio', email: 'Email', social: 'Social',
      name: 'Name', namePh: 'Your name', emailPh: 'you@company.com',
      project: 'Project', projectPh: 'What would you like to build?', send: 'Send message',
      subject: (n) => `Project enquiry from ${n}`,
    },
    footer: { rights: 'All rights reserved.', made: 'Made in' },
  },
  fr: {
    meta: {
      title: 'Weza ICT Laboratory SARLU — Des produits numériques au cœur de l’Afrique',
      description: 'Weza ICT Laboratory SARLU (WezaLab), RDC. Nous concevons et développons des produits web, mobiles, IA et blockchain : e-learning, santé numérique, fintech et agroalimentaire.',
    },
    nav: { about: 'À propos', services: 'Services', work: 'Réalisations', impact: 'Impact', blog: 'Blog', contact: 'Contact', cta: 'Démarrer un projet', menu: 'Menu', lang: 'Langue' },
    hero: {
      h1a: 'Nous créons des', h1b: 'produits numériques', h1c: 'pour une Afrique connectée.',
      lead: 'est un laboratoire logiciel qui conçoit des plateformes web, mobiles, IA et blockchain dans l’éducation, la santé, la finance et l’agroalimentaire.',
      explore: 'Voir nos réalisations', talk: 'Nous contacter', scroll: 'Défiler vers le bas',
    },
    about: {
      kicker: 'À propos',
      h2: 'Un laboratoire où l’expertise locale rencontre l’ingénierie de classe mondiale.',
      p1: (c) => `Basée en ${c.city}, ${c.name} ${c.legal} propose des solutions logicielles sur mesure, adaptées aux besoins spécifiques des communautés et aux grands défis de société : faible bande passante, mobile d’abord, multilingue et conçu pour passer à l’échelle.`,
      p2: 'Nous croyons à la collaboration et à l’inclusion. Notre équipe pluridisciplinaire est animée par la volonté de créer un impact social grâce à la technologie. Choisir WezaLab, c’est choisir un partenaire engagé pour le changement positif, l’innovation, l’inclusion et la durabilité.',
      mission: 'Notre mission',
    },
    services: { kicker: 'Nos services', h2: 'L’ingénierie produit de bout en bout.', certs: 'Expertise certifiée', certified: 'Certifié' },
    work: {
      kicker: 'Nos réalisations', h2: 'Des plateformes en production.',
      text: 'Faites glisser le carrousel, choisissez un projet ou utilisez les flèches. Chaque projet ci-dessous est un produit réel, en ligne.',
      prev: 'Projet précédent', next: 'Projet suivant', visit: 'Visiter',
    },
    impact: {
      kicker: 'Recherche & impact', h2: 'La technologie au service du développement durable.',
      text: 'Au-delà de nos projets clients, nous menons des initiatives qui s’attaquent directement aux défis de la région.',
    },
    code: {
      kicker: 'Open source', h2: 'Construit en open source.',
      text: 'Jeux, agents IA et data science : des projets et expérimentations que nous publions sur GitHub.',
      repo: 'Voir le code', demo: 'Démo en ligne',
    },
    blog: {
      kicker: 'Blog', h2: 'Carnets du labo.',
      text: 'Des articles sur l’IA, l’ingénierie de la sécurité et le métier du logiciel, publiés sur Medium (en anglais).',
      read: 'Lire sur Medium ↗', all: 'Tous les articles sur Medium',
    },
    process: { kicker: 'Notre méthode', h2: 'Du premier échange à la mise en production.' },
    contact: {
      kicker: 'Contact', h2: 'Une idée ? Construisons-la ensemble.',
      text: 'Parlez-nous de votre projet : nous vous répondons sous deux jours ouvrés.',
      studio: 'Studio', email: 'E-mail', social: 'Réseaux',
      name: 'Nom', namePh: 'Votre nom', emailPh: 'vous@entreprise.com',
      project: 'Projet', projectPh: 'Que souhaitez-vous construire ?', send: 'Envoyer le message',
      subject: (n) => `Demande de projet de ${n}`,
    },
    footer: { rights: 'Tous droits réservés.', made: 'Fait en' },
  },
}

const LangContext = createContext(null)
const STORAGE_KEY = 'wezalab-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch { /* storage unavailable */ }
  return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
    const m = UI[lang].meta
    document.documentElement.lang = lang
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
  }, [lang])

  // tr: picks the right language from a { en, fr } value; plain strings pass through.
  const tr = (v) => (v && typeof v === 'object' && 'en' in v ? v[lang] ?? v.en : v)

  return <LangContext.Provider value={{ lang, setLang, t: UI[lang], tr }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

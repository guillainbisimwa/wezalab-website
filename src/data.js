import {
  siReact, siNextdotjs, siTypescript, siNodedotjs, siExpo, siLaravel, siPostgresql, siRedis,
  siDocker, siSolidity, siN8n, siThreedotjs, siTailwindcss,
} from 'simple-icons'

// ───────────── Edit this file to update the site content ─────────────
// Bilingual text is written as { en: '…', fr: '…' }. Plain strings are shown as-is in both languages.

export const COMPANY = {
  name: 'Weza ICT Laboratory',
  legal: 'SARLU',
  short: 'WezaLab',
  city: { en: 'DRC', fr: 'RDC' },
  github: 'https://github.com/Wezalab',
  // TODO: replace with the real company contact details
  email: 'contact@wezalab.com',
  mission: {
    en: 'Advance the frontiers of technology and drive innovation in Africa.',
    fr: 'Repousser les frontières de la technologie et stimuler l’innovation en Afrique.',
  },
  tagline: {
    en: 'Together, we can unlock the full potential of technology and drive positive change in our society.',
    fr: 'Ensemble, libérons tout le potentiel de la technologie et faisons évoluer positivement notre société.',
  },
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/wezalab/' },
    { label: 'Facebook', url: 'https://www.facebook.com/wezalab' },
    { label: 'X / Twitter', url: 'https://twitter.com/wezalab' },
    { label: 'GitHub', url: 'https://github.com/Wezalab' },
    { label: 'Medium', url: 'https://medium.com/@guillainbisimwa' },
  ],
}

export const SECTORS = [
  { en: 'Health', fr: 'Santé' },
  { en: 'Agriculture', fr: 'Agriculture' },
  { en: 'Climate action', fr: 'Action climatique' },
  { en: 'Connectivity', fr: 'Connectivité' },
  { en: 'Education', fr: 'Éducation' },
  { en: 'Finance', fr: 'Finance' },
  { en: 'Open source', fr: 'Open source' },
]

export const PILLARS = [
  {
    title: { en: 'Addressing local challenges', fr: 'Répondre aux défis locaux' },
    text: {
      en: 'We use technology and AI to solve problems close to home, in healthcare, agriculture, finance and education.',
      fr: 'Nous utilisons la technologie et l’IA pour résoudre des problèmes concrets de notre région : santé, agriculture, finance et éducation.',
    },
  },
  {
    title: { en: 'Research & innovation', fr: 'Recherche & innovation' },
    text: {
      en: 'We run applied research and foster a culture of innovation, empowering local talent through interdisciplinary projects.',
      fr: 'Nous menons de la recherche appliquée et cultivons l’innovation, en valorisant les talents locaux à travers des projets interdisciplinaires.',
    },
  },
  {
    title: { en: 'Social impact', fr: 'Impact social' },
    text: {
      en: 'Every initiative is measured by the positive change it brings, with inclusivity and sustainability at its core.',
      fr: 'Chaque initiative se mesure au changement positif qu’elle apporte, avec l’inclusion et la durabilité au cœur de notre démarche.',
    },
  },
]

// Research & community initiatives (from the original weza-lab site)
export const IMPACT = [
  {
    title: { en: 'Perinatal Care Revolution', fr: 'Révolution des soins périnataux' },
    category: { en: 'Maternal health', fr: 'Santé maternelle' },
    img: '/impact/perinatal.jpg',
    text: {
      en: 'Digital tools that support mothers and health workers through pregnancy and early newborn care.',
      fr: 'Des outils numériques qui accompagnent les mères et les agents de santé pendant la grossesse et les premiers soins du nouveau-né.',
    },
  },
  {
    title: { en: 'Connecting Rural Areas with TVWS', fr: 'Connecter les zones rurales grâce au TVWS' },
    category: { en: 'Connectivity', fr: 'Connectivité' },
    img: '/impact/tvws.jpg',
    text: {
      en: 'Using TV White Space (TVWS) technology to bring affordable internet access to rural communities.',
      fr: 'La technologie TV White Space (TVWS) au service d’un accès Internet abordable pour les communautés rurales.',
    },
  },
  {
    title: { en: 'Young Climate Activists Network', fr: 'Réseau de jeunes activistes du climat' },
    category: { en: 'Climate action', fr: 'Action climatique' },
    img: '/impact/climate.jpg',
    text: {
      en: 'A peer-to-peer network connecting young climate activists to share knowledge and act together.',
      fr: 'Un réseau pair-à-pair qui relie de jeunes activistes du climat pour partager leurs connaissances et agir ensemble.',
    },
  },
]

// Open-source projects on GitHub (screenshots saved in public/code/)
export const OPEN_SOURCE = [
  {
    name: 'VibeCode: Legends of Elyndor',
    category: { en: 'AI multi-agent game', fr: 'Jeu IA multi-agents' },
    img: '/code/elyndor.jpg',
    repo: 'https://github.com/guillainbisimwa/vibecode-elyndor-game',
    demo: null,
    desc: {
      en: 'A dark-fantasy RPG played in the browser in real-time 3D. Six collaborating AI agents (Google ADK) design the world, write the lore, balance combat and keep the story consistent, with a custom MCP server and an evaluation pipeline.',
      fr: 'Un RPG de dark fantasy jouable dans le navigateur, en 3D temps réel. Six agents IA collaboratifs (Google ADK) conçoivent le monde, écrivent l’histoire, équilibrent les combats et assurent la cohérence du récit, avec un serveur MCP sur mesure et un pipeline d’évaluation.',
    },
    tags: ['Google ADK', 'MCP', 'Three.js', 'FastAPI'],
  },
  {
    name: 'Adventures of Marius',
    category: { en: '2D platform game', fr: 'Jeu de plateforme 2D' },
    img: '/code/game-adventure.jpg',
    repo: 'https://github.com/guillainbisimwa/Game-adventure',
    demo: 'https://guillainbisimwa.github.io/Game-adventure/dist/',
    desc: {
      en: 'A side-scrolling platformer built with Phaser 3: run and jump through the level, collect gifts, dodge monsters and post your score to an online leaderboard.',
      fr: 'Un jeu de plateforme à défilement horizontal créé avec Phaser 3 : courez, sautez, ramassez des cadeaux, évitez les monstres et publiez votre score dans un classement en ligne.',
    },
    tags: ['Phaser 3', 'JavaScript', 'Webpack', 'Jest'],
  },
  {
    name: 'DRC Ebola Evolution',
    category: { en: 'Data science · Public health', fr: 'Data science · Santé publique' },
    img: '/code/ebola.jpg',
    repo: 'https://github.com/guillainbisimwa/DRC-ebola-evolution',
    demo: null,
    desc: {
      en: 'An interactive dashboard tracking the Ebola outbreak in North Kivu and Ituri (DRC) since 2018: confirmed cases and deaths by health zone, monthly trends by province and fatality ratios, from Ministry of Health open data.',
      fr: 'Un tableau de bord interactif qui suit l’épidémie d’Ebola au Nord-Kivu et en Ituri (RDC) depuis 2018 : cas et décès confirmés par zone de santé, évolution mensuelle par province et taux de létalité, à partir des données ouvertes du ministère de la Santé.',
    },
    tags: ['Python', 'Flask', 'Dash', 'PostgreSQL'],
  },
]

export const PROJECTS = [
  {
    id: 'ona',
    name: 'ONA',
    category: { en: 'Digital health', fr: 'Santé numérique' },
    url: 'https://ona-afrika.com',
    img: '/shots/ona.jpg',
    color: '#22d3ee',
    desc: {
      en: 'An offline mobile eye-health screening platform that helps community health workers detect vision problems early and refer patients to care across the DR Congo.',
      fr: 'Une plateforme mobile hors ligne de dépistage de la santé oculaire qui aide les agents de santé communautaires à détecter tôt les troubles de la vision et à orienter les patients vers les soins à travers la RD Congo.',
    },
    tags: ['React Native', { en: 'Offline-first', fr: 'Hors ligne' }, { en: 'Health data', fr: 'Données de santé' }],
  },
  {
    id: 'bomoko',
    name: 'Bomoko Fund',
    category: { en: 'Fintech · Crowdfunding', fr: 'Fintech · Financement participatif' },
    url: 'https://bomoko.fund',
    img: '/shots/bomoko.jpg',
    color: '#60a5fa',
    desc: {
      en: 'A participatory funding platform connecting African entrepreneurs with investors and impact-driven supporters. Over 100 projects funded.',
      fr: 'Une plateforme de financement participatif qui met en relation des entrepreneurs africains avec des investisseurs et des soutiens engagés. Plus de 100 projets financés.',
    },
    tags: ['React', 'TypeScript', { en: 'Payments', fr: 'Paiements' }],
  },
  {
    id: 'edupedia',
    name: 'Edu-Pedia',
    category: { en: 'E-learning', fr: 'E-learning' },
    url: 'https://edu-pedia.com',
    img: '/shots/edupedia.jpg',
    color: '#818cf8',
    desc: {
      en: 'An online learning platform for inclusive education: flexible courses, expert tracks, micro-certifications and a companion mobile app.',
      fr: 'Une plateforme d’apprentissage en ligne pour une éducation inclusive : cours flexibles, parcours d’experts, micro-certifications et application mobile.',
    },
    tags: ['LMS', { en: 'Mobile app', fr: 'App mobile' }, 'Web'],
  },
  {
    id: 'cirezi',
    name: 'Cirezi Food',
    category: { en: 'Agri-food · E-commerce', fr: 'Agroalimentaire · E-commerce' },
    url: 'https://cirezi-food.com',
    img: '/shots/cirezi.jpg',
    color: '#4ade80',
    desc: {
      en: 'Brand and shop for a Congolese agri-food company turning local cereals and legumes into nutritious flours for children and families.',
      fr: 'Image de marque et boutique en ligne d’une entreprise agroalimentaire congolaise qui transforme céréales et légumineuses locales en farines nutritives pour les enfants et les familles.',
    },
    tags: ['E-commerce', { en: 'Branding', fr: 'Image de marque' }, 'Web'],
  },
  {
    id: 'alphanew',
    name: 'ALPHA-NEW SARL',
    category: { en: 'Business consulting', fr: 'Conseil aux entreprises' },
    url: 'https://alphanewgroup.com',
    img: '/shots/alphanew.jpg',
    color: '#f59e0b',
    desc: {
      en: 'Corporate website for a business consulting firm offering training and coaching, legal and tax advisory, and market linkages.',
      fr: 'Site institutionnel d’un cabinet de conseil proposant formation et coaching, conseil juridique et fiscal, et mise en relation avec les marchés.',
    },
    tags: [{ en: 'Corporate site', fr: 'Site institutionnel' }, 'CMS', 'SEO'],
  },
  {
    id: 'elc',
    name: 'Effective Life Church',
    category: { en: 'Community · Non-profit', fr: 'Communauté · Associatif' },
    url: 'https://effectivelife.church',
    img: '/shots/effectivelife.jpg',
    color: '#fbbf24',
    desc: {
      en: 'A modern church platform in Kampala with sermons, events, cell groups, online giving and a member portal.',
      fr: 'Une plateforme moderne pour une église de Kampala : prédications, événements, groupes de maison, dons en ligne et espace membres.',
    },
    tags: [{ en: 'Portal', fr: 'Portail' }, { en: 'Giving', fr: 'Dons' }, { en: 'Media', fr: 'Médias' }],
  },
]

export const SERVICES = [
  {
    icon: '◈',
    title: { en: 'Web platforms', fr: 'Plateformes web' },
    text: {
      en: 'Fast, accessible web apps and corporate sites built with React, Next.js and Node.js, ready for real traffic.',
      fr: 'Applications web et sites institutionnels rapides et accessibles, conçus avec React, Next.js et Node.js, prêts pour un trafic réel.',
    },
  },
  {
    icon: '▣',
    title: { en: 'Mobile & offline-first apps', fr: 'Applications mobiles hors ligne' },
    text: {
      en: 'Android and iOS apps designed for low connectivity: sync when online, keep working when not.',
      fr: 'Applications Android et iOS pensées pour une faible connectivité : synchronisation en ligne, fonctionnement continu hors ligne.',
    },
  },
  {
    icon: '✦',
    title: { en: 'AI & automation', fr: 'IA & automatisation' },
    text: {
      en: 'Custom agents and workflows, from WhatsApp support bots to document pipelines and decision tools.',
      fr: 'Agents et workflows sur mesure : bots de support WhatsApp, traitement de documents et outils d’aide à la décision.',
    },
  },
  {
    icon: '⬡',
    title: { en: 'Blockchain & fintech', fr: 'Blockchain & fintech' },
    text: {
      en: 'EVM smart-contract integrations, token presales and funding platforms with transparent flows.',
      fr: 'Intégration de smart contracts EVM, préventes de tokens et plateformes de financement aux flux transparents.',
    },
  },
  {
    icon: '❖',
    title: { en: 'Digital health & impact', fr: 'Santé numérique & impact' },
    text: {
      en: 'Data collection, screening and reporting tools for NGOs, clinics and development programs.',
      fr: 'Outils de collecte de données, de dépistage et de reporting pour les ONG, les cliniques et les programmes de développement.',
    },
  },
  {
    icon: '◎',
    title: { en: 'ICT consulting & training', fr: 'Conseil & formation TIC' },
    text: {
      en: 'Architecture reviews, security readiness (ISO 27001) and hands-on developer training.',
      fr: 'Audits d’architecture, préparation à la sécurité (ISO 27001) et formations pratiques pour développeurs.',
    },
  },
]

export const CERTIFICATIONS = [
  {
    title: 'ISO/IEC 27001 Lead Implementer',
    issuer: 'PECB',
    text: {
      en: 'Certified to plan, implement and run an Information Security Management System (ISMS) aligned with ISO/IEC 27001.',
      fr: 'Certifié pour planifier, mettre en œuvre et piloter un Système de Management de la Sécurité de l’Information (SMSI) conforme à l’ISO/IEC 27001.',
    },
  },
  {
    title: 'ISO/IEC 27001 Lead Auditor',
    issuer: 'PECB',
    text: {
      en: 'Certified to lead ISMS audits, from audit planning and evidence gathering to findings and certification readiness.',
      fr: 'Certifié pour conduire des audits de SMSI, de la planification et la collecte de preuves jusqu’aux constats et à la préparation à la certification.',
    },
  },
]

export const STATS = [
  { value: 6, suffix: '', label: { en: 'Flagship platforms live', fr: 'Plateformes phares en ligne' } },
  { value: 69, suffix: '', label: { en: 'Public repositories', fr: 'Dépôts publics' } },
  { value: 600, suffix: '+', label: { en: 'Developers in our community', fr: 'Développeurs dans notre communauté' } },
  { value: 9, suffix: '+', label: { en: 'Years of engineering', fr: 'Années d’ingénierie' } },
]

// Logos: simple-icons (official brand SVGs). `icon: null` shows a generic mark.
export const STACK = [
  { name: 'React', icon: siReact },
  { name: 'Next.js', icon: siNextdotjs },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'React Native', icon: siReact },
  { name: 'Expo', icon: siExpo },
  { name: 'Laravel', icon: siLaravel },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'Redis', icon: siRedis },
  { name: 'WebSockets', icon: null },
  { name: 'Docker', icon: siDocker },
  { name: 'Solidity / EVM', icon: siSolidity },
  { name: 'n8n', icon: siN8n },
  { name: 'OpenAI', icon: null },
  { name: 'Three.js', icon: siThreedotjs },
  { name: 'Tailwind', icon: siTailwindcss },
]

export const PROCESS = [
  {
    n: '01',
    title: { en: 'Discover', fr: 'Découvrir' },
    text: {
      en: 'We listen, map the real-world constraints and define what success looks like.',
      fr: 'Nous écoutons, identifions les contraintes du terrain et définissons ensemble les critères de réussite.',
    },
  },
  {
    n: '02',
    title: { en: 'Design', fr: 'Concevoir' },
    text: {
      en: 'Rapid prototypes and clear user flows, tested with the people who will use them.',
      fr: 'Prototypes rapides et parcours utilisateurs clairs, testés avec les personnes qui les utiliseront.',
    },
  },
  {
    n: '03',
    title: { en: 'Build', fr: 'Développer' },
    text: {
      en: 'Clean, tested code shipped in short iterations you can see and react to.',
      fr: 'Un code propre et testé, livré par courtes itérations que vous pouvez suivre et commenter.',
    },
  },
  {
    n: '04',
    title: { en: 'Scale', fr: 'Faire grandir' },
    text: {
      en: 'Monitoring, training and support so your platform keeps growing with you.',
      fr: 'Supervision, formation et accompagnement pour que votre plateforme grandisse avec vous.',
    },
  },
]

// Articles from https://medium.com/@guillainbisimwa (cover images saved in public/blog/)
// Titles stay in their original language (the articles are written in English).
export const MEDIUM_PROFILE = 'https://medium.com/@guillainbisimwa'
export const ARTICLES = [
  {
    title: 'When AI becomes an artist: Teaching a Neural Network to repaint your photos',
    url: 'https://guillainbisimwa.medium.com/when-ai-becomes-an-artist-teaching-a-neural-network-to-repaint-your-photos-ea8fd83c3696',
    img: '/blog/ai-artist.jpg',
    date: '2026-11-01',
    tags: [{ en: 'AI', fr: 'IA' }, 'PyTorch', 'CNN'],
    excerpt: {
      en: 'A network trained to recognise cats and cars can also paint. A hands-on walkthrough of neural style transfer, rebuilt in a Colab notebook.',
      fr: 'Un réseau entraîné à reconnaître des chats et des voitures peut aussi peindre. Un guide pratique du transfert de style neuronal, recréé dans un notebook Colab.',
    },
  },
  {
    title: 'I Applied for a Job. They Opened a Shell on My Mac.',
    url: 'https://guillainbisimwa.medium.com/i-applied-for-a-job-they-opened-a-shell-on-my-mac-2e60e668fa44',
    img: '/blog/job-shell-attack.jpg',
    date: '2026-10-30',
    tags: [{ en: 'Cybersecurity', fr: 'Cybersécurité' }, 'Shell', { en: 'Cyberattack', fr: 'Cyberattaque' }],
    excerpt: {
      en: 'Six weeks of polite messages, a role overview, an application form, and a 182-byte file that gave a stranger a terminal on my laptop.',
      fr: 'Six semaines de messages courtois, une fiche de poste, un formulaire de candidature, et un fichier de 182 octets qui a donné à un inconnu un terminal sur mon ordinateur.',
    },
  },
  {
    title: 'We built end-to-end encryption that even we can’t break: Here’s how',
    url: 'https://guillainbisimwa.medium.com/we-built-end-to-end-encryption-that-even-we-cant-break-here-s-how-c38e536a1d73',
    img: '/blog/e2e-encryption.jpg',
    date: '2025-10-12',
    tags: ['Android', 'Kotlin', { en: 'Cryptography', fr: 'Cryptographie' }],
    excerpt: {
      en: 'The technical journey from “just encrypt it” to military-grade security in an Android messaging app.',
      fr: 'Le parcours technique, du simple « il suffit de chiffrer » à une sécurité de niveau militaire dans une application de messagerie Android.',
    },
  },
  {
    title: 'Big O notation 1/2',
    url: 'https://guillainbisimwa.medium.com/big-o-notation-1-2-a816906a03d2',
    img: '/blog/big-o-notation.jpg',
    date: '2021-03-08',
    tags: [{ en: 'Algorithms', fr: 'Algorithmes' }, 'Big O', { en: 'Complexity', fr: 'Complexité' }],
    excerpt: {
      en: 'Big O describes the performance and complexity of an algorithm. A first introduction to measuring time and space complexity.',
      fr: 'La notation Big O décrit la performance et la complexité d’un algorithme. Une première introduction à la complexité en temps et en espace.',
    },
  },
  {
    title: 'Behavioral questions.',
    url: 'https://guillainbisimwa.medium.com/behavioral-questions-fffd64fa5b8c',
    img: '/blog/behavioral-questions.jpg',
    date: '2021-02-22',
    tags: [{ en: 'Interview', fr: 'Entretien' }, { en: 'Preparation', fr: 'Préparation' }],
    excerpt: {
      en: 'Asked questions to test your personality? Stay focused and logical: they are not going to bite you, it’s just questions.',
      fr: 'Des questions pour tester votre personnalité ? Restez concentré et logique : elles ne vont pas vous mordre, ce ne sont que des questions.',
    },
  },
]

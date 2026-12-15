// ───────────── Edit this file to update the site content ─────────────
export const COMPANY = {
  name: 'Weza ICT Laboratory',
  legal: 'SARLU',
  short: 'WezaLab',
  city: 'DRC',
  github: 'https://github.com/Wezalab',
  // TODO: replace with the real company contact details
  email: 'contact@wezalab.com',
  mission: 'Advance the frontiers of technology and drive innovation in Africa.',
  tagline: 'Together, we can unlock the full potential of technology and drive positive change in our society.',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/wezalab/' },
    { label: 'Facebook', url: 'https://www.facebook.com/wezalab' },
    { label: 'X / Twitter', url: 'https://twitter.com/wezalab' },
    { label: 'GitHub', url: 'https://github.com/Wezalab' },
  ],
}

export const SECTORS = ['Health', 'Agriculture', 'Climate action', 'Connectivity', 'Education', 'Finance', 'Open source']

export const PILLARS = [
  {
    title: 'Addressing local challenges',
    text: 'We use technology and AI to solve problems close to home, in healthcare, agriculture, finance and education.',
  },
  {
    title: 'Research & innovation',
    text: 'We run applied research and foster a culture of innovation, empowering local talent through interdisciplinary projects.',
  },
  {
    title: 'Social impact',
    text: 'Every initiative is measured by the positive change it brings, with inclusivity and sustainability at its core.',
  },
]

// Research & community initiatives (from the original weza-lab site)
export const IMPACT = [
  {
    title: 'Perinatal Care Revolution',
    category: 'Maternal health',
    img: '/impact/perinatal.jpg',
    text: 'Digital tools that support mothers and health workers through pregnancy and early newborn care.',
  },
  {
    title: 'Connecting Rural Areas with TVWS',
    category: 'Connectivity',
    img: '/impact/tvws.jpg',
    text: 'Using TV White Space (TVWS) technology to bring affordable internet access to rural communities.',
  },
  {
    title: 'Young Climate Activists Network',
    category: 'Climate action',
    img: '/impact/climate.jpg',
    text: 'A peer-to-peer network connecting young climate activists to share knowledge and act together.',
  },
]

export const PROJECTS = [
  {
    id: 'ona',
    name: 'ONA',
    category: 'Digital health',
    url: 'https://ona-afrika.com',
    img: '/shots/ona.jpg',
    color: '#22d3ee',
    desc: 'An offline mobile eye-health screening platform that helps community health workers detect vision problems early and refer patients to care across the DR Congo.',
    tags: ['React Native', 'Offline-first', 'Health data'],
  },
  {
    id: 'bomoko',
    name: 'Bomoko Fund',
    category: 'Fintech · Crowdfunding',
    url: 'https://bomoko.fund',
    img: '/shots/bomoko.jpg',
    color: '#60a5fa',
    desc: 'A participatory funding platform connecting African entrepreneurs with investors and impact-driven supporters. Over 100 projects funded.',
    tags: ['React', 'TypeScript', 'Payments'],
  },
  {
    id: 'edupedia',
    name: 'Edu-Pedia',
    category: 'E-learning',
    url: 'https://edu-pedia.com',
    img: '/shots/edupedia.jpg',
    color: '#818cf8',
    desc: 'An online learning platform for inclusive education: flexible courses, expert tracks, micro-certifications and a companion mobile app.',
    tags: ['LMS', 'Mobile app', 'Web'],
  },
  {
    id: 'cirezi',
    name: 'Cirezi Food',
    category: 'Agri-food · E-commerce',
    url: 'https://cirezi-food.com',
    img: '/shots/cirezi.jpg',
    color: '#4ade80',
    desc: 'Brand and shop for a Congolese agri-food company turning local cereals and legumes into nutritious flours for children and families.',
    tags: ['E-commerce', 'Branding', 'Web'],
  },
  {
    id: 'alphanew',
    name: 'ALPHA-NEW SARL',
    category: 'Business consulting',
    url: 'https://alphanewgroup.com',
    img: '/shots/alphanew.jpg',
    color: '#f59e0b',
    desc: 'Corporate website for a business consulting firm offering training and coaching, legal and tax advisory, and market linkages.',
    tags: ['Corporate site', 'CMS', 'SEO'],
  },
  {
    id: 'elc',
    name: 'Effective Life Church',
    category: 'Community · Non-profit',
    url: 'https://effectivelife.church',
    img: '/shots/effectivelife.jpg',
    color: '#fbbf24',
    desc: 'A modern church platform in Kampala with sermons, events, cell groups, online giving and a member portal.',
    tags: ['Portal', 'Giving', 'Media'],
  },
]

export const SERVICES = [
  {
    icon: '◈',
    title: 'Web platforms',
    text: 'Fast, accessible web apps and corporate sites built with React, Next.js and Node.js, ready for real traffic.',
  },
  {
    icon: '▣',
    title: 'Mobile & offline-first apps',
    text: 'Android and iOS apps designed for low connectivity: sync when online, keep working when not.',
  },
  {
    icon: '✦',
    title: 'AI & automation',
    text: 'Custom agents and workflows, from WhatsApp support bots to document pipelines and decision tools.',
  },
  {
    icon: '⬡',
    title: 'Blockchain & fintech',
    text: 'EVM smart-contract integrations, token presales and funding platforms with transparent flows.',
  },
  {
    icon: '❖',
    title: 'Digital health & impact',
    text: 'Data collection, screening and reporting tools for NGOs, clinics and development programs.',
  },
  {
    icon: '◎',
    title: 'ICT consulting & training',
    text: 'Architecture reviews, security readiness (ISO 27001) and hands-on developer training.',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'ISO/IEC 27001 Lead Implementer',
    issuer: 'PECB',
    text: 'Certified to plan, implement and run an Information Security Management System (ISMS) aligned with ISO/IEC 27001.',
  },
  {
    title: 'ISO/IEC 27001 Lead Auditor',
    issuer: 'PECB',
    text: 'Certified to lead ISMS audits, from audit planning and evidence gathering to findings and certification readiness.',
  },
]

export const STATS = [
  { value: 6, suffix: '', label: 'Flagship platforms live' },
  { value: 69, suffix: '', label: 'Public repositories' },
  { value: 600, suffix: '+', label: 'Developers in our community' },
  { value: 9, suffix: '+', label: 'Years of engineering' },
]

export const STACK = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'React Native', 'Expo', 'Laravel',
  'PostgreSQL', 'Redis', 'WebSockets', 'Docker', 'Solidity / EVM', 'n8n', 'OpenAI',
  'Three.js', 'Tailwind',
]

export const PROCESS = [
  { n: '01', title: 'Discover', text: 'We listen, map the real-world constraints and define what success looks like.' },
  { n: '02', title: 'Design', text: 'Rapid prototypes and clear user flows, tested with the people who will use them.' },
  { n: '03', title: 'Build', text: 'Clean, tested code shipped in short iterations you can see and react to.' },
  { n: '04', title: 'Scale', text: 'Monitoring, training and support so your platform keeps growing with you.' },
]

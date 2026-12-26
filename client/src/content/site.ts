export const SITE_CONFIG = {
  name: 'Preksha Samik Patel',
  shortName: 'Preksha Patel',
  role: 'Computer Engineering Student · PDEU',
  location: 'Ahmedabad, Gujarat, India',
  email: 'preksha.samik.patel@gmail.com',
  github: 'https://github.com/Preksha-Patel1',
  linkedin: 'https://www.linkedin.com/in/preksha-patel-82666431b/',
  x: 'https://x.com/Prekshapatel_7',
  resumeUrl: null as string | null, // Place PDF at client/public/Preksha-Patel-Resume.pdf
  portraitPath: '/images/preksha-patel.jpg',
  portraitAlt: 'Portrait of Preksha Samik Patel',
} as const;

export const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about', isRoute: false },
  { id: 'experience', label: 'Experience', href: '#experience', isRoute: false },
  { id: 'skills', label: 'Skills', href: '#skills', isRoute: false },
  { id: 'projects', label: 'Projects', href: '#projects', isRoute: false },
  { id: 'achievements', label: 'Coding', href: '#achievements', isRoute: false },
  { id: 'leadership', label: 'Leadership', href: '#leadership', isRoute: false },
  { id: 'education', label: 'Education', href: '#education', isRoute: false },
  { id: 'gallery', label: 'Gallery', href: '/gallery', isRoute: true },
  { id: 'contact', label: 'Contact', href: '#contact', isRoute: false },
] as const;

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/images/Internship.jpg',
    alt: 'Preksha Patel at TATA Power Mundra Thermal Power Station during her IT internship',
    caption: 'Internship at TATA Power',
    objectPosition: '50% 35%',
  },
  {
    src: '/images/SequenceWebsite.jpg',
    alt: 'Preksha Patel and her co-developer meeting the Director of PDEU regarding the SEQUENCE 2026 website',
    caption: 'Presenting SEQUENCE 2026 to the Director of PDEU',
    objectPosition: '50% 38%',
  },
  {
    src: '/images/workshop1.jpg',
    alt: 'Preksha Patel mentoring students in full-stack development during an Encode workshop at PDEU',
    caption: 'Mentoring students in full-stack development',
    objectPosition: '50% 62%',
  },
  {
    src: '/images/workshop2.jpg',
    alt: 'Collaborating with peers and mentoring backend development during a hands-on Encode session at PDEU',
    caption: 'Collaborating with the team & mentoring backend development',
    objectPosition: '50% 55%',
  },
];

export const HERO_ROLES = [
  'Computer Engineering Student',
  'Full Stack Developer',
  'Backend Developer',
  'Software Engineer in the Making',
] as const;

export const ABOUT_CODE_LINES = [
  { tokens: [{ t: 'const ', c: 'kw' }, { t: 'preksha', c: 'var' }, { t: ' = {', c: 'p' }] },
  { tokens: [{ t: '  location', c: 'key' }, { t: ': ', c: 'p' }, { t: '"Ahmedabad, Gujarat, India"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '  university', c: 'key' }, { t: ': ', c: 'p' }, { t: '"PDEU"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '  degree', c: 'key' }, { t: ': ', c: 'p' }, { t: '"B.Tech Computer Engineering"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '  graduation', c: 'key' }, { t: ': ', c: 'p' }, { t: '2028', c: 'num' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '  cgpa', c: 'key' }, { t: ': ', c: 'p' }, { t: '"9.33"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '  interests', c: 'key' }, { t: ': [', c: 'p' }] },
  { tokens: [{ t: '    "Full Stack Development"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '    "AI / ML"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '    "Backend Engineering"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '    "Problem Solving"', c: 'str' }, { t: ',', c: 'p' }] },
  { tokens: [{ t: '    "Adaptive Learning"', c: 'str' }] },
  { tokens: [{ t: '  ]', c: 'p' }] },
  { tokens: [{ t: '};', c: 'p' }] },
] as const;

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, web, and problem solving.',
    items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web',
    subtitle: 'Responsive UIs, RESTful APIs, and component architecture.',
    items: ['React.js', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'systems',
    title: 'Databases & Real-Time Systems',
    subtitle: 'Persistence, caching, event streams, and live messaging.',
    items: [
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'Redis',
      'Apache Kafka',
      'Socket.IO',
      'Event-Driven Architecture',
      'Geospatial Indexing',
    ],
  },
  {
    id: 'genai',
    title: 'GenAI & RAG',
    subtitle: 'Embeddings, vector search, and grounded LLM pipelines.',
    items: ['RAG', 'LangChain', 'FAISS', 'Google Gemini API', 'Gemini Embeddings', 'FastAPI'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, testing, containerization, and deployment.',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Render'],
  },
  {
    id: 'fundamentals',
    title: 'Core CS Fundamentals',
    subtitle: 'Foundations behind scalable, maintainable software.',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks', 'System Design'],
  },
] as const;

export interface FeaturedProject {
  id: 'ridesync' | 'smartcare' | 'videoquery' | 'sequence';
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  linkUrl: string | null;
  linkType: 'github' | 'linkedin';
  liveUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'ridesync',
    title: 'RideSync — Real-Time Ride-Hailing Platform',
    shortTitle: 'RideSync',
    description:
      'A scalable ride-hailing platform simulating a production-grade ride-booking system, covering the complete ride lifecycle from request to payment.',
    highlights: [
      'Server-enforced ride lifecycle with atomic ride acceptance',
      'Geospatial driver matching with MongoDB & Redis GEO cache',
      'Kafka event pipeline & JWT-authenticated Socket.IO updates',
      'Idempotent payment settlement & graceful Redis/Kafka fallback',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Apache Kafka', 'Socket.IO', 'JWT'],
    linkUrl: 'https://github.com/Preksha-Patel1/RideSync',
    linkType: 'github',
  },
  {
    id: 'videoquery',
    title: 'VideoQuery — YouTube Video Q&A with RAG',
    shortTitle: 'VideoQuery',
    description:
      'A three-tier Retrieval-Augmented Generation app that extracts YouTube transcripts, embeds chunks with Gemini, searches FAISS, and generates grounded answers.',
    highlights: [
      'Three-tier React, TypeScript, Express & Python FastAPI architecture',
      'RAG pipeline with transcript chunking, Gemini embeddings & FAISS search',
      'Zod request validation with rate-limit and timeout error handling',
    ],
    stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'FastAPI', 'LangChain', 'FAISS', 'Google Gemini'],
    linkUrl: 'https://github.com/Preksha-Patel1/VideoQuery',
    linkType: 'github',
  },
  {
    id: 'sequence',
    title: 'SEQUENCE 2026 — Summit of the Future',
    shortTitle: 'SEQUENCE 2026',
    description:
      'Official web platform for an international summit at PDEU uniting speakers and institutions across Semiconductors, Quantum Technologies, Energy, Climate Action, and Environment.',
    highlights: [
      'Designed, developed, and delivered the digital hub featuring speakers, sponsors, and live YouTube stream',
      'Collaborated in a team on real-world requirements, version control, and production deployment',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://sequence-phi-gules.vercel.app/',
    linkUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7498678779200835584/',
    linkType: 'linkedin',
  },
  {
    id: 'smartcare',
    title: 'SmartCare — Healthcare Management Platform',
    shortTitle: 'SmartCare',
    description:
      'A full-stack healthcare management platform enabling patients to discover specialists and book appointments with centralized admin management.',
    highlights: [
      'Specialist discovery & appointment booking with JWT authentication and RBAC',
      'Admin dashboard to manage doctor profiles, specialties, experience, and fees',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    linkUrl: 'https://github.com/Preksha-Patel1/SmartCare',
    linkType: 'github',
  },
];

export const CP_PROFILES = [
  {
    id: 'codeforces',
    platform: 'Codeforces',
    username: 'Preksha_Patel',
    badge: 'CF',
    url: 'https://codeforces.com/profile/Preksha_Patel',
  },
  {
    id: 'codechef',
    platform: 'CodeChef',
    username: 'prekshapatel_7',
    badge: 'CC',
    url: 'https://www.codechef.com/users/prekshapatel_7',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    username: 'patel_preksha',
    badge: 'LC',
    url: 'https://leetcode.com/u/patel_preksha/',
  },
] as const;


export interface LeadershipItem {
  id: 'encode' | 'ca' | 'book';
  role: string;
  organization: string;
  bullets: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'encode',
    role: 'Web Development Head',
    organization: 'Encode, Computer Science Club, PDEU',
    bullets: [
      'Leading web development initiatives.',
      'Mentoring members in full-stack development.',
      'Developed and delivered the official website for SEQUENCE 2026, an international event hosted at PDEU.',
    ],
  },
  {
    id: 'ca',
    role: 'Campus Ambassador',
    organization: 'IIT Gandhinagar',
    bullets: ['Represented IIT Gandhinagar on campus.'],
  },
  {
    id: 'book',
    role: 'Published Author',
    organization: 'Soul of South — Reflections from a Journey Within · 2025',
    bullets: ['Authored and published the book on Pothi.com.'],
    linkUrl:
      'https://store.pothi.com/book/ebook-preksha-samik-patel-soul-south-reflections-journey-within/',
    linkLabel: 'View Book on Pothi.com',
  },
];

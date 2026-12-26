export type ProjectId = 'ridesync' | 'smartcare' | 'videoquery';

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Systems, backend, web, and competitive programming.',
    items: ['C', 'C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    subtitle: 'Responsive interfaces, component systems, and clean UX.',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    subtitle: 'RESTful APIs, authentication, middleware, and live sockets.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases & Caching',
    subtitle: 'Relational & document stores paired with low-latency caches.',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'realtime',
    index: '05',
    title: 'Messaging & Real-Time Systems',
    subtitle: 'Event streams, async consumers, and location queries.',
    items: ['Apache Kafka', 'Socket.IO', 'Event-Driven Architecture', 'Geospatial Indexing'],
  },
  {
    id: 'genai',
    index: '06',
    title: 'GenAI & RAG',
    subtitle: 'Retrieval pipelines, embeddings, vector search, and FastAPI.',
    items: [
      'Retrieval-Augmented Generation',
      'LangChain',
      'FAISS',
      'Google Gemini API',
      'Gemini Embeddings',
      'FastAPI',
    ],
  },
  {
    id: 'tools',
    index: '07',
    title: 'Developer Tools',
    subtitle: 'Version control, API verification, containers, and hosting.',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Render'],
  },
  {
    id: 'concepts',
    index: '08',
    title: 'Core Concepts',
    subtitle: 'Computer science fundamentals behind reliable engineering.',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks', 'System Design'],
  },
];

export const SKILLS_COPY = {
  id: 'skills',
  index: '03',
  eyebrow: 'Technical Skills',
  heading: 'Tools & engineering foundations.',
  intro: 'Grouped by layer rather than arbitrary percentages—reflecting the technologies I build and reason with.',
} as const;

import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'dsa',
    label: 'Java & DSA',
    blurb: 'Algorithmic problem solving, data structures, and complexity optimization.',
    isPrimary: true,
    icon: 'code',
    skills: [
      'Java 17',
      'Data Structures',
      'Algorithms',
      'Big-O Analysis',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    blurb: 'Responsive interfaces engineered for speed, clarity, and accessibility.',
    isPrimary: true,
    icon: 'layout',
    skills: [
      'React.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    blurb: 'Scalable Node.js services, REST architectures, and JWT authentication.',
    isPrimary: true,
    icon: 'server',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Auth',
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Cloud',
    blurb: 'Relational and document data modeling built for integrity and scale.',
    isPrimary: false,
    icon: 'database',
    skills: [
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Supabase',
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    blurb: 'Version control, API verification, and production deployment workflows.',
    isPrimary: false,
    icon: 'wrench',
    skills: [
      'Git & GitHub',
      'Vercel',
      'Render',
      'Postman',
    ],
  },
  {
    id: 'core',
    label: 'CS Fundamentals',
    blurb: 'Core computer science principles behind reliable software systems.',
    isPrimary: false,
    icon: 'cpu',
    skills: [
      'OOP',
      'DBMS & SQL',
      'Operating Systems',
      'Computer Networks',
    ],
  },
]

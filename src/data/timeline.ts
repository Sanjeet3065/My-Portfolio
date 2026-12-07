import type { Milestone } from '../types'

export const timeline: Milestone[] = [
  {
    phase: 'Phase 01',
    era: '2024 · Foundations',
    title: 'Choosing the path',
    status: 'Completed',
    accent: 'signal',
    icon: 'education',
    description:
      'Started B.Tech in Computer Science & Engineering at Shri Ramswaroop Memorial University — less a career decision than a curiosity about how software actually works.',
    outcome: 'B.Tech CSE · SRMU (8.40 CGPA)',
    tags: ['Computer Science', 'Foundations'],
    action: { label: 'Read Background', sectionId: 'about' },
  },
  {
    phase: 'Phase 02',
    era: 'Web Basics · UI Craft',
    title: 'First lines of code',
    status: 'Completed',
    accent: 'ember',
    icon: 'code',
    description:
      'Learned HTML, CSS and JavaScript, then kept rebuilding the same pages until the gap between what I imagined and what rendered started to close.',
    outcome: 'Certified in HTML5 & Core JavaScript',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    action: { label: 'View Credentials', sectionId: 'moments' },
  },
  {
    phase: 'Phase 03',
    era: 'Core CS · DSA',
    title: 'Thinking in algorithms',
    status: 'Completed',
    accent: 'accent',
    icon: 'algorithms',
    description:
      'Moved into Java and data structures. Practising problems changed how I break down code — from making something work to understanding why it works.',
    outcome: '1st Place Algo Arena · 2nd in Group CodeX · {leetcode} LeetCode',
    tags: ['Java 17', 'Data Structures', 'DSA'],
    action: { label: 'See Coding Awards', sectionId: 'moments' },
  },
  {
    phase: 'Phase 04',
    era: 'Architecture · APIs',
    title: 'Becoming full stack',
    status: 'Completed',
    accent: 'signal',
    icon: 'fullstack',
    description:
      'Started connecting interfaces to APIs, databases and authentication. The interesting problems stopped being visual and started being systemic.',
    outcome: 'MERN Stack · REST APIs & Auth Systems',
    tags: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    action: { label: 'Explore Tech Stack', sectionId: 'skills' },
  },
  {
    phase: 'Phase 05',
    era: '2025 – 2026 · Shipped',
    title: 'Building complete products',
    status: 'Completed',
    accent: 'ember',
    icon: 'products',
    description:
      'From 3D digital twins and WebRTC video collaboration to AI crop surveillance and clean-route intelligence, each build pushed a different part of the stack — and my judgement.',
    outcome: 'POLARIS, CONNECTLY, Krishi Suraksha & More Live',
    tags: ['Full Stack', 'Real-Time', 'Product Engineering'],
    action: { label: 'Explore Live Work', sectionId: 'projects' },
  },
  {
    phase: 'Phase 06',
    era: '2026 & Beyond',
    title: 'The next chapter',
    status: 'Active Focus',
    accent: 'ember',
    icon: 'next',
    description:
      'Looking for software engineering opportunities where I can contribute to products with real users, keep learning from strong engineers and raise the standard of my own work.',
    outcome: 'Open to Software Engineering & Full-Stack Roles',
    tags: ['Opportunities', 'Growth', 'Engineering Teams'],
    action: { label: "Let's Talk", sectionId: 'contact' },
  },
]

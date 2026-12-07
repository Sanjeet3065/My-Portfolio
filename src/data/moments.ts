import type { Moment } from '../types'

/**
 * Moments & Milestones Data
 * - `image`: Primary cover photo shown on the main #moments 3D carousel card.
 * - `photos` (optional, up to 4 items): Custom gallery photos shown inside the
 *   interactive Frosted Folder Lookbook when a visitor clicks on that moment.
 *   Add any photo under `public/images/moments/...` and reference it here.
 */
export const moments: Moment[] = [
  {
    id: 'algo-arena',
    title: 'Algo Arena',
    event: 'Competitive Coding',
    rank: '1st Place',
    category: 'Award',
    issuer: 'Sunstone · SRMU · Algo Arena',
    description: 'First place in university algorithmic coding and problem-solving under strict time limits.',
    image: '/images/moments/algo-arena.webp',
    alt: 'Sunstone Certificate of Achievement — Sanjeet Chauhan, Algo Arena 1st Position',
    certificate: '/certificates/Algo_Arena_1st_Place_Certificate.pdf',
    photos: [
      {
        src: '/images/moments/algo-arena-ceremony.webp',
        title: 'Award Ceremony',
        subtitle: 'SRMU · Felicitation',
        tag: 'STAGE 01',
        alt: 'Sanjeet Chauhan receiving Algo Arena 1st Place certificate and prize on stage at SRMU',
      },
      {
        src: '/images/moments/algo-arena.webp',
        title: 'Certificate of Achievement',
        subtitle: 'Sunstone · 1st Position',
        tag: 'CERT 02',
        alt: 'Sunstone Certificate of Achievement — Sanjeet Chauhan, Algo Arena 1st Position',
      },
      {
        src: '/images/moments/algo-arena-prize.webp',
        title: 'Winner Prize · H590',
        subtitle: 'Ant Esports 7.1 Headset',
        tag: 'PRIZE 03',
        alt: 'Ant Esports H590 7.1 Pro Gaming Headset awarded for 1st Place at Algo Arena',
      },
    ],
  },
  {
    id: 'codex',
    title: 'CodeX Problem Solving',
    event: 'Technical Coding',
    rank: '2nd Place',
    category: 'Award',
    issuer: 'CodeX',
    description: 'Second place in technical coding across data structures and edge-case implementation.',
    image: '/images/moments/codex.webp',
    alt: 'Sanjeet Chauhan receiving CodeX Problem Solving 2nd Place award, medal, and certificate on stage',
  },
  {
    id: 'viveka-5',
    title: 'VIVEKA 5.0',
    event: 'Find the Language',
    rank: '3rd Place',
    category: 'Award',
    issuer: 'VIVEKA 5.0',
    description: 'Secured third position among 150+ participants in technical debugging and language challenges.',
    image: '/images/moments/viveka-5.webp',
    alt: 'VIVEKA 5.0 3rd Place winning moment card',
  },
  {
    id: 'html-certification',
    title: 'HTML Certification',
    event: 'Web Foundations',
    rank: 'Certified',
    category: 'Certification',
    issuer: 'KnowledgeGate',
    description: 'Verified certification covering semantic HTML5 and accessible web document architecture.',
    image: '/images/moments/html-cert.webp',
    alt: 'HTML Certification credential card',
  },
  {
    id: 'javascript-certification',
    title: 'JavaScript Certification',
    event: 'Core JavaScript',
    rank: 'Certified',
    category: 'Certification',
    issuer: 'KnowledgeGate',
    description: 'Verified certification in ES6+ fundamentals, DOM manipulation, and asynchronous JS.',
    image: '/images/moments/js-cert.webp',
    alt: 'JavaScript Certification credential card',
  },
  {
    id: 'nspc-2025',
    title: 'NSPC 2025',
    event: 'Programming Contest',
    rank: 'Contestant',
    category: 'Contest',
    issuer: 'NSPC 2025',
    date: '2025',
    description: 'Competitive programming participation solving algorithmic challenges at NSPC 2025.',
    image: '/images/moments/nspc-2025.webp',
    alt: 'NSPC 2025 programming contest card',
  },
  {
    id: 'blockchain-certificate',
    title: 'Blockchain Event',
    event: 'Technical Workshop',
    rank: 'Participant',
    category: 'Contest',
    issuer: 'Technical Event',
    description: 'Participation credential in a blockchain-focused engineering workshop and session.',
    image: '/images/moments/blockchain-cert.webp',
    alt: 'Blockchain technical event participation card',
  },
]

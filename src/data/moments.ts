import type { Moment } from '../types'

/**
 * Moments & Milestones Data
 * - `image`: Primary cover photo shown on the main #moments 3D carousel card.
 * - `photos` (optional, up to 8 items): Custom gallery photos shown inside the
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
    id: 'viveka-5',
    title: 'VIVEKA 5.0',
    event: 'Find the Language',
    rank: '3rd Place',
    category: 'Award',
    issuer: 'VIVEKA 5.0',
    description: 'Secured third position among 150+ participants in technical debugging and language challenges.',
    image: '/images/moments/codex.webp',
    alt: 'Sanjeet Chauhan receiving VIVEKA 5.0 Find the Language 3rd Place award, medal, and certificate on stage at SRMU',
    photos: [
      {
        src: '/images/moments/codex.webp',
        title: 'Stage Felicitation',
        subtitle: 'With SRMU Faculty',
        tag: 'STAGE 01',
        alt: 'Sanjeet Chauhan receiving award, medal, and certificate with faculty at SRMU',
      },
      {
        src: '/images/moments/codex-certificate.webp',
        title: 'Certificate of Achievement',
        subtitle: 'SRMU · VIVEKA 5.0',
        tag: 'CERT 02',
        alt: 'SRMU Certificate of Achievement for 3rd position in Find the Language at VIVEKA 5.0',
      },
      {
        src: '/images/moments/codex-medal-ceremony.webp',
        title: 'Medal Ceremony',
        subtitle: 'On-Stage Presentation',
        tag: 'MOMENT 03',
        alt: 'Faculty presenting the gold medal to Sanjeet Chauhan on stage',
      },
      {
        src: '/images/moments/codex-cert-medal.webp',
        title: 'Cert & Gold Medal',
        subtitle: 'Signed Credential',
        tag: 'AWARD 04',
        alt: 'Signed Certificate of Achievement with the gold SRMU VIVEKA medal',
      },
      {
        src: '/images/moments/codex-medal.webp',
        title: 'SRMU Gold Medal',
        subtitle: 'VIVEKA Podium Medal',
        tag: 'MEDAL 05',
        alt: 'Close-up of the gold SRMU VIVEKA medal',
      },
      {
        src: '/images/moments/codex-laptop-prizes.webp',
        title: 'Vivobook & Prize Kit',
        subtitle: 'Gear & Gift Boxes',
        tag: 'PRIZE 06',
        alt: 'ASUS Vivobook with Code Quest and Google Student Ambassador stickers alongside prize gift boxes',
      },
      {
        src: '/images/moments/codex-award-kit.webp',
        title: 'Full Award Kit',
        subtitle: 'Cert, Medal & Hampers',
        tag: 'KIT 07',
        alt: 'Complete award collection with Certificate of Achievement, gold medal, and gift hampers',
      },
    ],
  },
  {
    id: 'codex',
    title: 'CodeX Problem Solving',
    event: 'Selected · VIVEKA 5.0',
    rank: '2nd in Group',
    category: 'Award',
    issuer: 'Tech Fusion Club · SRMU',
    date: 'Feb 2026',
    description:
      'Selected for the CodeX coding competition at VIVEKA: The Intelligence 5.0 (SRMU Techfest 2k26), finishing 2nd in my competing group.',
    image: '/images/moments/codex-viveka-cert.webp',
    alt: 'Sanjeet Chauhan Certificate of Participation in CodeX at VIVEKA 5.0 SRMU Techfest 2k26',
    certificate: '/certificates/CodeX_VIVEKA_5_0_Certificate.pdf',
    photos: [
      {
        src: '/images/moments/codex-viveka-cert.webp',
        title: 'CodeX Certificate',
        subtitle: 'Selected · 2nd in Group',
        tag: 'CERT 01',
        alt: 'Sanjeet Chauhan CodeX at VIVEKA 5.0 Certificate of Participation',
      },
    ],
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026',
    event: 'Team Llama_1.0 · SIH26131',
    rank: 'Participant',
    category: 'Contest',
    issuer: 'SRMU · MoE Innovation Cell',
    date: 'Sep 2026',
    description:
      'Participated in Smart India Hackathon 2026 at SRMU with Team Llama_1.0, pitching an AI crop disease & pest detection solution for problem statement SIH26131.',
    image: '/images/moments/sih-2026-pitch.webp',
    alt: 'Sanjeet Chauhan pitching with Team Llama_1.0 during Smart India Hackathon 2026 at SRMU',
    photos: [
      {
        src: '/images/moments/sih-2026-pitch.webp',
        title: 'Stage Pitch',
        subtitle: 'Team Llama_1.0',
        tag: 'PITCH 01',
        alt: 'Sanjeet Chauhan presenting with mic on stage for Team Llama_1.0 at SIH 2026',
      },
      {
        src: '/images/moments/sih-2026-team.webp',
        title: 'Team Llama_1.0',
        subtitle: '6-Member Squad',
        tag: 'TEAM 02',
        alt: 'Full 6-member Team Llama_1.0 lineup on stage at SRMU auditorium',
      },
      {
        src: '/images/moments/sih-2026-ps.webp',
        title: 'Problem SIH26131',
        subtitle: 'Crop Disease & Pest AI',
        tag: 'PS 03',
        alt: 'Smart India Hackathon 2026 Problem Statement ID SIH26131 overview for Team Llama_1.0',
      },
      {
        src: '/images/moments/sih-2026-banner.webp',
        title: 'Internal Hackathon',
        subtitle: 'SRMU · Sep 2026',
        tag: 'EVENT 04',
        alt: 'SRMU Internal Hackathon banner for Smart India Hackathon 2026',
      },
      {
        src: '/images/moments/sih-2026-logo.webp',
        title: 'Llama_1.0 Badge',
        subtitle: 'Team Identity',
        tag: 'LOGO 05',
        alt: 'Team Llama_1.0 official badge logo for Smart India Hackathon 2026',
      },
    ],
  },
  {
    id: 'coding-blocks-certificate',
    title: 'Full Stack Development',
    event: 'Coding Blocks × Sunstone',
    rank: 'Certified',
    category: 'Certification',
    issuer: 'Coding Blocks · Sunstone',
    date: '2026',
    description:
      'Completed the Full Stack Development Summer Training Program at SRMU, conducted by Sunstone in collaboration with Coding Blocks.',
    image: '/images/moments/coding-blocks-cert.webp',
    alt: 'Sunstone and Coding Blocks Certificate of Appreciation presented to Sanjeet Chauhan for Full Stack Development',
    certificate: '/certificates/Coding_Blocks_Full_Stack_Certificate.pdf',
    photos: [
      {
        src: '/images/moments/coding-blocks-cert.webp',
        title: 'Certificate of Appreciation',
        subtitle: 'Coding Blocks × Sunstone',
        tag: 'CERT 01',
        alt: 'Sunstone and Coding Blocks Full Stack Development Summer Training Certificate',
      },
    ],
  },
]

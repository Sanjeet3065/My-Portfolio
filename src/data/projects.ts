import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'polaris',
    number: '01',
    title: 'POLARIS',
    category: 'Digital Twin & Smart Automation',
    year: '2025',
    status: 'Completed',
    tagline: 'Remote management and 3D digital twin for Antarctic research stations.',
    summary:
      'A full-stack digital twin and operational intelligence platform for India’s Antarctic research stations (Bharati & Maitri), combining 3D WebGL visualization, real-time telemetry streaming, and AI predictive maintenance.',
    tech: [
      'React 18',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'Node.js',
      'Express',
      'PostgreSQL 16',
      'Prisma ORM',
      'Socket.IO',
      'Python 3.11',
      'FastAPI',
      'Docker',
    ],
    accent: 'ember',
    artwork: 'grid',
    image: '/images/projects/polaris-hero.jpg',
    imageAlt:
      'POLARIS Antarctic Research Station Digital Twin operations command center interface displaying real-time telemetry, 3D station wireframe, and polar logistics map',
    github: 'https://github.com/Sanjeet3065/Polaris',
    live: 'https://polaris-twin.vercel.app/',
  },
  {
    slug: 'connectly',
    number: '02',
    title: 'CONNECTLY',
    category: 'Real-Time Video & Collaboration',
    year: '2026',
    status: 'Completed',
    tagline: 'Crystal-clear video meetings, screen sharing, and real-time team collaboration.',
    summary:
      'A modern real-time video conferencing workspace built for seamless virtual meetings and team collaboration. Supports instant rooms, join-by-code access, HD audio/video for up to 60 participants via LiveKit WebRTC, screen sharing, encrypted chat, collaborative whiteboards, and meeting scheduling.',
    tech: [
      'React 18',
      'TypeScript',
      'Node.js',
      'Express',
      'Socket.IO',
      'LiveKit WebRTC',
      'MongoDB',
      'Redis',
      'Tailwind CSS',
      'Cloudflare Workers',
    ],
    accent: 'ember',
    artwork: 'network',
    image: '/images/projects/connectly-hero.jpg',
    imageAlt:
      'CONNECTLY real-time video conferencing platform showcase displaying dashboard, instant meeting rooms, and key collaboration features',
    github: 'https://github.com/Sanjeet3065/Real-Time-Communication-App',
    live: 'https://connectly-meet.vercel.app',
  },
  {
    slug: 'weather-application',
    number: '03',
    title: 'Weather Application',
    category: 'Front-End Engineering & API Integration',
    year: '2025',
    status: 'Completed',
    tagline: 'Hyper-accurate live weather forecasts, solar tracking, and atmospheric sky visuals.',
    summary:
      'A modern, framework-free atmospheric weather application built purely with Vanilla HTML5, CSS3, and ES6+ JavaScript. Delivers real-time meteorological telemetry, dynamic sky gradients, 24-hour hourly outlooks, solar cycle arc tracking, and interactive Bento Grid metrics powered by OpenWeatherMap and the browser Geolocation API.',
    tech: [
      'HTML5',
      'Vanilla CSS3',
      'JavaScript (ES6+)',
      'OpenWeatherMap API',
      'Geolocation API',
      'Vector SVG',
      'Glassmorphism',
      'LocalStorage',
      'Vercel',
    ],
    accent: 'cyan',
    artwork: 'weather',
    image: '/images/projects/weather-application-hero.jpg',
    imageAlt:
      'AuraSky Weather Application interface showcasing live weather telemetry, solar tracking curve, 24-hour forecast, and Bento Grid metrics',
    github: 'https://github.com/Sanjeet3065/Weather-Application',
    live: 'https://weather-application-aura-sky.vercel.app/',
  },
  {
    slug: 'krishi-suraksha',
    number: '04',
    title: 'Krishi Suraksha',
    category: 'AgriTech & AI Surveillance',
    year: '2026',
    status: 'Completed',
    tagline: 'AI-driven crop pathology, microclimate risk modeling, and pest surveillance.',
    summary:
      'An enterprise-grade, mobile-first agricultural decision support system developed for Smart India Hackathon 2026. Combines multimodal vision AI crop pathology, Open-Meteo microclimate synchronization, ICAR-aligned expert validation, and GIS surveillance heatmaps across 13 Indian languages.',
    tech: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Google Gemini Vision AI',
      'Open-Meteo API',
      'Leaflet GIS',
    ],
    accent: 'cyan',
    artwork: 'network',
    image: '/images/projects/krishi-suraksha-hero.jpg',
    imageAlt:
      'Krishi Suraksha agricultural intelligence dashboard and field crop health monitoring platform in Maharashtra farmland',
    github: 'https://github.com/gopal-maddheshiya/krishi-suraksha-sih2026',
    live: 'https://krishi-suraksha-sih2026.vercel.app/',
  },
  {
    slug: 'the-healthy-path',
    number: '05',
    title: 'The Healthy Path',
    category: 'Public Health & Clean Air Tech',
    year: '2025',
    status: 'Completed',
    tagline: 'Real-Time Clean Route Intelligence Across Uttar Pradesh.',
    summary:
      'A real-time clean route navigation platform across 75 districts of Uttar Pradesh that compares travel corridors by cumulative particulate inhalation, live Copernicus CAMS air quality, and atmospheric smog dispersal rather than just speed.',
    tech: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Radix UI',
      'Lucide Icons',
      'React Router',
      'TanStack Query',
    ],
    accent: 'cyan',
    artwork: 'waves',
    image: '/images/projects/the-healthy-path-hero.jpg',
    imageAlt:
      'The Healthy Path - Real-Time Clean Route Intelligence Across Uttar Pradesh banner preview',
    github: 'https://github.com/Sanjeet3065/The-Healthy-Path',
    live: 'https://the-healthy-path.vercel.app/',
  },
  {
    slug: 'collab',
    number: '06',
    title: 'Collab',
    category: 'SaaS Platform',
    year: '2025',
    status: 'In Development',
    tagline: 'Collaboration infrastructure for teams that build.',
    summary:
      'An AI-assisted developer collaboration and project management platform, designed around less coordination overhead and more shipped work.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    accent: 'violet',
    artwork: 'network',
  },
  {
    slug: 'weather-forecast',
    number: '07',
    title: 'Weather Forecast',
    category: 'Web Application',
    year: '2025',
    status: 'Completed',
    tagline: 'The weather, without the noise.',
    summary:
      'A responsive weather application with location-based conditions, city search, forecasts and clear handling for invalid or unavailable locations.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Weather API', 'Geolocation API'],
    accent: 'cyan',
    artwork: 'weather',
  },
]

export interface ProjectMediaPresentation {
  isShowcaseBanner: boolean
  aspectClass: string
  bgClass: string
  fitClass: string
  scrollStartDesktop: number
  scrollStartMobile: number
  overlayOpacityClass: string
}

const DEFAULT_MEDIA_PRESENTATION: ProjectMediaPresentation = {
  isShowcaseBanner: false,
  aspectClass: 'aspect-[16/10]',
  bgClass: 'bg-surface',
  fitClass: 'object-cover',
  scrollStartDesktop: 1.12,
  scrollStartMobile: 1.05,
  overlayOpacityClass: 'opacity-60',
}

const SHOWCASE_MEDIA_PRESENTATIONS: Record<string, ProjectMediaPresentation> = {
  'weather-application': {
    isShowcaseBanner: true,
    aspectClass: 'aspect-[16/9]',
    bgClass: 'bg-[#061626]',
    fitClass: 'object-contain',
    scrollStartDesktop: 1.12,
    scrollStartMobile: 1.05,
    overlayOpacityClass: 'opacity-60',
  },
  connectly: {
    isShowcaseBanner: true,
    aspectClass: 'aspect-[16/9]',
    bgClass: 'bg-[#01090c]',
    fitClass: 'object-contain',
    scrollStartDesktop: 1.08,
    scrollStartMobile: 1.04,
    overlayOpacityClass: 'opacity-25',
  },
}

/** Returns layout, backdrop, and zoom settings so full-bleed showcase graphics fit without cropping. */
export function getProjectMediaPresentation(slug: string): ProjectMediaPresentation {
  return SHOWCASE_MEDIA_PRESENTATIONS[slug] ?? DEFAULT_MEDIA_PRESENTATION
}

export type ProjectStatus = 'Completed' | 'In Development' | 'Concept'

export type ArtworkVariant = 'network' | 'waves' | 'capsules' | 'grid' | 'weather'

export interface Project {
  slug: string
  number: string
  title: string
  category: string
  year: string
  status: ProjectStatus
  tagline: string
  summary: string
  tech: string[]
  accent: 'violet' | 'cyan' | 'ember'
  artwork: ArtworkVariant
  image?: string
  imageAlt?: string
  github?: string
  live?: string
}

export type MomentCategory = 'Award' | 'Certification' | 'Contest'

export interface MomentPhoto {
  src: string
  title: string
  subtitle?: string
  tag?: string
  alt?: string
}

export interface Moment {
  id: string
  title: string
  event: string
  rank: string
  category: MomentCategory
  issuer?: string
  description: string
  date?: string
  location?: string
  image: string
  alt: string
  certificate?: string
  verifyUrl?: string
  photos?: MomentPhoto[]
}

export type MilestoneIconKey =
  | 'education'
  | 'code'
  | 'algorithms'
  | 'fullstack'
  | 'products'
  | 'next'

export interface MilestoneAction {
  label: string
  sectionId: 'about' | 'skills' | 'projects' | 'moments' | 'contact'
}

export interface Milestone {
  phase: string
  era: string
  title: string
  status: 'Completed' | 'Active Focus'
  accent: 'ember' | 'signal' | 'accent'
  icon: MilestoneIconKey
  description: string
  outcome: string
  tags: string[]
  action?: MilestoneAction
}

export interface SkillCategory {
  id: string
  label: string
  blurb?: string
  skills: string[]
  isPrimary?: boolean
  proficiency?: string
  icon?: string
}

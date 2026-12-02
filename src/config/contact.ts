export const ALLOWED_CATEGORIES = [
  'Internship / Hiring',
  'Freelance Project',
  'Full-Stack Development',
  'Collaboration',
  'General Inquiry',
] as const

export type InquiryCategory = (typeof ALLOWED_CATEGORIES)[number]

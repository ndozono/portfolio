/** Domain types shared across features. Kept explicit and small on purpose. */

export interface Experience {
  id: string
  company: string
  companyJa: string
  role: string
  start: string
  end: string | 'present'
  summary: string
  context: string
  responsibilities: string[]
  technologies: string[]
  engineeringFocus: string[]
  learnings: string[]
  current: boolean
}

/** The narrative spine every case study follows. */
export type CaseStudyPhase =
  | 'Problem'
  | 'Investigation'
  | 'Decision'
  | 'Implementation'
  | 'Validation'
  | 'Improvement'

export interface CaseStudySection {
  phase: CaseStudyPhase
  heading: string
  body: string[]
}

export interface CaseStudy {
  slug: string
  title: string
  subtitle: string
  role: string
  period: string
  stack: string[]
  summary: string
  sections: CaseStudySection[]
  disclosure: string
}

export interface Decision {
  id: string
  question: string
  problem: string
  decision: string
  alternatives: { name: string; why: string }[]
  tradeoffs: string[]
  result: string
}

export interface ArchNode {
  id: string
  label: string
  layer: string
  responsibility: string
  why: string
  tradeoffs: string
  alternatives: string
  testing: string
  children?: ArchNode[]
}

export interface TechItem {
  id: string
  name: string
  role: string
  where: string
  why: string
  solves: string
}

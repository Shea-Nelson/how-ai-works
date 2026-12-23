export type Criticality = 'Foundational' | 'Core' | 'Enabling' | 'Frontier'

export type GlossaryTerm = {
  id: string
  name: string
  category: string
  chapter: string
  chapterPath: string
  year: string
  creators: string
  intuition: string
  technical: string
  why: string
  integral: string
  without: string
  criticality: Criticality
}

export type Pioneer = {
  id: string
  name: string
  monogram: string
  era: string
  years: string
  role: string
  bio: string
  papers: string[]
  terms: string[]
}

export type ChapterMeta = {
  id: string
  path: string
  number: string
  title: string
  years: string
  difficulty: string
  minutes: number
  summary: string
}

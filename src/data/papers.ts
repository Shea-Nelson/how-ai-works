import type { PioneerLink } from './types'

export const ATTENTION_PAPER = {
  title: 'Attention Is All You Need',
  year: '2017',
  venue: 'NeurIPS (then NIPS) 2017',
  arxivId: '1706.03762',
  abstractUrl: 'https://arxiv.org/abs/1706.03762',
  pdfUrl: 'https://arxiv.org/pdf/1706.03762',
} as const

export const attentionPaperLinks: PioneerLink[] = [
  { label: 'arXiv abstract', href: ATTENTION_PAPER.abstractUrl },
  { label: 'PDF', href: ATTENTION_PAPER.pdfUrl },
]

export const lovelaceNotesLinks: PioneerLink[] = [
  {
    label: 'Lovelace’s 1843 Notes (public transcription)',
    href: 'http://www.cs.yale.edu/homes/tap/Files/ada-lovelace-notes.html',
  },
]

export const turingPaperLinks: PioneerLink[] = [
  {
    label: 'Computing Machinery and Intelligence (1950)',
    href: 'https://academic.oup.com/mind/article/LIX/236/433/986238',
  },
]

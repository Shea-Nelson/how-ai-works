import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { glossaryById } from '../data/glossary'
import type { GlossaryTerm } from '../data/types'

type TermContextValue = {
  openId: string | null
  openTerm: (id: string) => void
  closeTerm: () => void
  term: GlossaryTerm | null
}

const TermContext = createContext<TermContextValue | null>(null)

export function TermProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const value = useMemo<TermContextValue>(
    () => ({
      openId,
      openTerm: (id: string) => setOpenId(id),
      closeTerm: () => setOpenId(null),
      term: openId ? glossaryById[openId] ?? null : null,
    }),
    [openId],
  )
  return <TermContext.Provider value={value}>{children}</TermContext.Provider>
}

export function useTerms() {
  const ctx = useContext(TermContext)
  if (!ctx) throw new Error('useTerms must be used within TermProvider')
  return ctx
}

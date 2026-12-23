import { glossaryById } from '../data/glossary'
import { useTerms } from '../context/TermContext'

export function TermPill({ id }: { id: string }) {
  const { openTerm } = useTerms()
  const term = glossaryById[id]
  if (!term) return <span>{id}</span>
  return (
    <button type="button" className="term-pill" onClick={() => openTerm(id)}>
      {term.name}
    </button>
  )
}

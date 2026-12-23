import { glossaryById } from '../data/glossary'
import { attentionPaperLinks } from '../data/papers'
import { PaperLinks } from './PaperLinks'

function citesTransformerPaper(creators: string) {
  return creators.includes('Polosukhin') || creators.includes('Vaswani')
}

export function TermBlock({ id }: { id: string }) {
  const term = glossaryById[id]
  if (!term) return null
  return (
    <section className="term-block" id={term.id}>
      <h3>{term.name}</h3>
      <div className="term-meta">
        <span>{term.year}</span>
        <span>{term.creators}</span>
        <span>{term.criticality}</span>
      </div>
      <p>
        <strong>What it is. </strong>
        {term.intuition} {term.technical}
      </p>
      <p>
        <strong>Why it matters. </strong>
        {term.why}
      </p>
      <p>
        <strong>How integral it is to AI. </strong>
        {term.integral} {term.without}
      </p>
      {citesTransformerPaper(term.creators) ? (
        <p>
          <strong>Original paper. </strong>
          Attention Is All You Need (2017), eight equal authors.
          <PaperLinks links={attentionPaperLinks} />
        </p>
      ) : null}
    </section>
  )
}

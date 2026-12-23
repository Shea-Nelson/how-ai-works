import { Link } from 'react-router-dom'
import { attentionPaperLinks } from '../data/papers'
import { useTerms } from '../context/TermContext'
import { PaperLinks } from './PaperLinks'

export function TermDrawer() {
  const { term, closeTerm } = useTerms()
  if (!term) return null

  return (
    <>
      <button className="drawer-backdrop" aria-label="Close term definition" onClick={closeTerm} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="term-drawer-title">
        <p className="kicker">{term.category}</p>
        <h2 id="term-drawer-title">{term.name}</h2>
        <p className="term-meta">
          <span>{term.year}</span>
          <span>{term.creators}</span>
          <span>{term.criticality}</span>
        </p>
        <p>{term.intuition}</p>
        <h3>Deep technical explanation</h3>
        <p>{term.technical}</p>
        <h3>Why it matters</h3>
        <p>{term.why}</p>
        <h3>How integral it is</h3>
        <p>{term.integral}</p>
        <div className="callout">
          <strong>What breaks without it. </strong>
          {term.without}
        </div>
        {term.creators.includes('Polosukhin') || term.creators.includes('Vaswani') ? (
          <p>
            <strong>Original paper. </strong>
            Attention Is All You Need (2017).
            <PaperLinks links={attentionPaperLinks} />
          </p>
        ) : null}
        <p>
          <Link
            to={term.chapterPath}
            onClick={() => {
              closeTerm()
              window.setTimeout(() => {
                document.getElementById(term.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }, 50)
            }}
          >
            Open in {term.chapter}
          </Link>
          {' · '}
          <Link
            to="/glossary"
            onClick={() => {
              closeTerm()
              window.setTimeout(() => {
                document.getElementById(term.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }, 50)
            }}
          >
            Glossary entry
          </Link>
        </p>
        <button type="button" className="btn" onClick={closeTerm}>
          Close
        </button>
      </aside>
    </>
  )
}

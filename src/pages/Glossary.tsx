import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PaperLinks } from '../components/PaperLinks'
import { glossary, glossaryCategories } from '../data/glossary'
import { attentionPaperLinks } from '../data/papers'
import { useTerms } from '../context/TermContext'

export function Glossary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const { openTerm } = useTerms()

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossary.filter((term) => {
      const catOk = category === 'All' || term.category === category
      const text = `${term.name} ${term.intuition} ${term.creators} ${term.technical}`.toLowerCase()
      return catOk && (!q || text.includes(q))
    })
  }, [query, category])

  return (
    <div className="page section">
      <p className="kicker">Reference · {glossary.length} terms</p>
      <h1>Master Glossary</h1>
      <p className="lead">
        Search the encyclopedia. Each entry has intuition, mechanics, origin, criticality, and what breaks if the idea is
        removed.
      </p>
      <div className="control">
        <label htmlFor="glossary-search">Search terms</label>
        <input
          id="glossary-search"
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try attention, ReLU, or RLHF"
        />
      </div>
      <div className="filter-row" style={{ margin: '12px 0 24px' }}>
        {['All', ...glossaryCategories].map((item) => (
          <button key={item} type="button" className="chip" aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="stat">{rows.length} matching terms</p>
      <div className="glossary-list">
        {rows.map((term) => (
          <article key={term.id} className="glossary-item" id={term.id}>
            <h2>{term.name}</h2>
            <p className="term-meta">
              <span>{term.category}</span>
              <span>{term.year}</span>
              <span>{term.creators}</span>
              <span>{term.criticality}</span>
            </p>
            <p>
              <strong>Plain-English intuition. </strong>
              {term.intuition}
            </p>
            <p>
              <strong>Deep technical explanation. </strong>
              {term.technical}
            </p>
            <p>
              <strong>Why it matters. </strong>
              {term.why}
            </p>
            <p>
              <strong>How integral it is. </strong>
              {term.integral}
            </p>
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
              <button type="button" className="btn" onClick={() => openTerm(term.id)}>
                Quick definition
              </button>{' '}
              <Link to={`${term.chapterPath}#${term.id}`}>Open chapter</Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

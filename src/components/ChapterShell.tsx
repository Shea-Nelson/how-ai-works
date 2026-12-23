import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../data/chapters'
import { fadeIn } from '../lib/motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

type TocItem = { id: string; label: string }

export function ChapterShell({
  kicker,
  title,
  lead,
  badges,
  toc,
  prev,
  next,
  children,
}: {
  kicker: string
  title: string
  lead: string
  badges: string[]
  toc: TocItem[]
  prev?: { to: string; label: string }
  next?: { to: string; label: string }
  children: ReactNode
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) fadeIn(ref.current.querySelectorAll('.reveal'), reduced)
  }, [reduced, title])

  return (
    <div className="page chapter-layout" ref={ref}>
      <nav className="toc" aria-label="Chapter sections">
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(event) => {
              event.preventDefault()
              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <article>
        <header className="chapter-hero reveal">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="meta-row">
            {badges.map((badge) => (
              <span key={badge} className="badge badge-gold">
                {badge}
              </span>
            ))}
          </div>
        </header>
        {children}
        <div className="chapter-next">
          {prev ? <Link to={prev.to}>← {prev.label}</Link> : <Link to="/">← Roadmap</Link>}
          {next ? <Link to={next.to}>{next.label} →</Link> : <Link to="/glossary">Glossary →</Link>}
        </div>
      </article>
    </div>
  )
}

export function chapterNav(id: string) {
  const index = chapters.findIndex((chapter) => chapter.id === id)
  const prev = index > 0 ? chapters[index - 1] : undefined
  const next = index < chapters.length - 1 ? chapters[index + 1] : undefined
  return {
    prev: prev ? { to: prev.path, label: prev.title } : undefined,
    next: next ? { to: next.path, label: next.title } : undefined,
  }
}

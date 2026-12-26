import { lazy, useRef } from 'react'
import { Link } from 'react-router-dom'
import { LazyLab } from '../components/LazyLab'
import { chapters } from '../data/chapters'
import { glossary } from '../data/glossary'
import { pioneers } from '../data/pioneers'
import { useReveal } from '../hooks/useReveal'

const HeroConstellation = lazy(() =>
  import('../labs/HeroConstellation').then((mod) => ({ default: mod.HeroConstellation })),
)

export function Home() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)

  return (
    <div className="page" ref={ref}>
      <section className="hero">
        <div className="hero-copy reveal">
          <p className="kicker">Hall 00 · A living exhibit</p>
          <h1>How AI began, and how it actually works.</h1>
          <p className="lead">
            Start with a single artificial neuron. Leave knowing why a transformer can read a sentence, why scale changed
            the field, and which people made each leap. This is a history museum and a technical textbook in one path.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/chapter/1-origins">
              Enter Chapter 1
            </Link>
            <Link className="btn" to="/glossary">
              Open the glossary
            </Link>
            <Link className="btn" to="/pioneers">
              Meet the pioneers
            </Link>
          </div>
        </div>
        <div className="reveal">
          <LazyLab framed={false} label="Loading the constellation…">
            <HeroConstellation />
          </LazyLab>
        </div>
      </section>

      <section className="section reveal">
        <p className="kicker">Progressive path</p>
        <h2>Five halls, from intuition to frontier systems.</h2>
        <p className="lead">
          Each chapter moves from a simple picture, to the people who built it, to the terms that still run modern
          systems, to a lab you can touch.
        </p>
        <div className="path">
          {chapters.map((chapter) => (
            <Link key={chapter.id} className="path-item" to={chapter.path}>
              <span className="path-index">{chapter.number}</span>
              <span>
                <h3>{chapter.title}</h3>
                <p>{chapter.summary}</p>
              </span>
              <span>
                <span className="badge">{chapter.difficulty}</span>
                <span className="badge">{chapter.minutes} min</span>
                <span className="badge">{chapter.years}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <p className="kicker">Reference rooms</p>
        <h2>Look up a term or a life without losing the thread.</h2>
        <p>
          The glossary holds {glossary.length} terms with intuition, mechanics, creators, and a criticality rating.
          The pioneers directory holds {pioneers.length} profiles, from Ada Lovelace and Alan Turing to the eight equal
          authors of Attention Is All You Need and later alignment researchers.
        </p>
      </section>
    </div>
  )
}

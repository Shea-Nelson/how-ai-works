import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { glossaryById } from '../data/glossary'
import { pioneers } from '../data/pioneers'

const ERAS = ['All', 'Origins', 'Learning', 'Deep Learning', 'Transformers', 'Modern']

export function Pioneers() {
  const [era, setEra] = useState('All')
  const rows = useMemo(() => pioneers.filter((person) => era === 'All' || person.era === era), [era])

  return (
    <div className="page section">
      <p className="kicker">Directory · {pioneers.length} profiles</p>
      <h1>Pioneers</h1>
      <p className="lead">
        Filter by era. Each profile is a short biography, the papers that moved the field, and the terms that person
        helped create.
      </p>
      <div className="filter-row" style={{ margin: '16px 0 8px' }}>
        {ERAS.map((item) => (
          <button key={item} type="button" className="chip" aria-pressed={era === item} onClick={() => setEra(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="pioneer-grid">
        {rows.map((person) => (
          <article key={person.id} className="pioneer" id={person.id}>
            <div className="bio">
              <div className="monogram" aria-hidden="true">
                {person.monogram}
              </div>
              <div>
                <h2>{person.name}</h2>
                <p className="pioneer-meta">
                  <span>{person.era}</span>
                  <span>{person.years}</span>
                  <span>{person.role}</span>
                </p>
                <p>{person.bio}</p>
                <p>
                  <strong>Key papers. </strong>
                  {person.papers.join(' · ')}
                </p>
                <p>
                  {person.terms.map((id) => (
                    <Link key={id} to={`/glossary#${id}`} style={{ marginRight: 10 }}>
                      {glossaryById[id]?.name ?? id}
                    </Link>
                  ))}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

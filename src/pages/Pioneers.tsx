import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AttentionPaperCallout } from '../components/PaperCallout'
import { PaperLinks } from '../components/PaperLinks'
import { glossaryById } from '../data/glossary'
import { attentionPaperLinks, lovelaceNotesLinks, turingPaperLinks } from '../data/papers'
import { pioneers } from '../data/pioneers'

const ERAS = ['All', 'Origins', 'Learning', 'Deep Learning', 'Transformers', 'Modern']

const TRANSFORMER_AUTHOR_IDS = [
  'vaswani',
  'shazeer',
  'parmar',
  'uszkoreit',
  'llion-jones',
  'gomez',
  'kaiser',
  'polosukhin',
] as const

export function Pioneers() {
  const [era, setEra] = useState('All')
  const rows = useMemo(() => pioneers.filter((person) => era === 'All' || person.era === era), [era])
  const transformerAuthors = TRANSFORMER_AUTHOR_IDS.map((id) => pioneers.find((person) => person.id === id)).filter(
    (person) => person !== undefined,
  )

  return (
    <div className="page section">
      <p className="kicker">Directory · {pioneers.length} profiles</p>
      <h1>Pioneers</h1>
      <p className="lead">
        Filter by era. Each profile is a biography, the papers that moved the field, and the terms that person helped
        create. The path starts with Ada Lovelace in 1843 and runs through Turing, Dartmouth, deep learning, and the
        eight equal authors of the Transformer paper.
      </p>
      <div className="filter-row" style={{ margin: '16px 0 8px' }}>
        {ERAS.map((item) => (
          <button key={item} type="button" className="chip" aria-pressed={era === item} onClick={() => setEra(item)}>
            {item}
          </button>
        ))}
      </div>
      {(era === 'All' || era === 'Transformers') && (
        <section className="section" id="attention-authors" aria-labelledby="attention-authors-heading">
          <h2 id="attention-authors-heading">Attention Is All You Need: eight equal authors</h2>
          <p className="prose">
            The 2017 paper lists Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez,
            Łukasz Kaiser, and Illia Polosukhin. A footnote marks all eight as equal contributors and says the listing
            order is random. The work was done at Google Brain and Google Research.
          </p>
          <AttentionPaperCallout />
          <ul className="author-spotlight">
            {transformerAuthors.map((person) => (
              <li key={person.id}>
                <strong>{person.name}. </strong>
                {person.role}. {person.years}.
              </li>
            ))}
          </ul>
        </section>
      )}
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
                {person.links ? <PaperLinks links={person.links} /> : null}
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
      <section className="section" id="references" aria-labelledby="references-heading">
        <h2 id="references-heading">References</h2>
        <p className="prose">
          Primary sources cited on this page. External links open in a new tab.
        </p>
        <div className="callout">
          <strong>Attention Is All You Need (2017). </strong>
          Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, and Polosukhin. Equal contribution; listing order
          random. arXiv:1706.03762.
          <PaperLinks links={attentionPaperLinks} primary />
        </div>
        <div className="callout">
          <strong>Ada Lovelace, Notes on the Analytical Engine (1843). </strong>
          Translation of Menabrea’s sketch, with Notes A–G, including the Bernoulli-number algorithm and the sentence
          Turing later named Lady Lovelace’s Objection.
          <PaperLinks links={lovelaceNotesLinks} />
        </div>
        <div className="callout">
          <strong>Alan Turing, Computing Machinery and Intelligence (1950). </strong>
          Mind 59:433–460. Introduces the imitation game and answers Lady Lovelace’s Objection.
          <PaperLinks links={turingPaperLinks} />
        </div>
      </section>
    </div>
  )
}

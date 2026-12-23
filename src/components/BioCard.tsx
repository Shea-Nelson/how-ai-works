import { pioneers } from '../data/pioneers'
import { PaperLinks } from './PaperLinks'

export function BioCard({ id }: { id: string }) {
  const person = pioneers.find((item) => item.id === id)
  if (!person) return null
  return (
    <article className="bio" id={person.id}>
      <div className="monogram" aria-hidden="true">
        {person.monogram}
      </div>
      <div>
        <h3>{person.name}</h3>
        <p className="pioneer-meta">
          <span>{person.years}</span>
          <span>{person.role}</span>
        </p>
        <p>{person.bio}</p>
        <p>
          <strong>Key papers. </strong>
          {person.papers.join(' · ')}
        </p>
        {person.links ? <PaperLinks links={person.links} /> : null}
      </div>
    </article>
  )
}

import { pioneers } from '../data/pioneers'

export function BioCard({ id }: { id: string }) {
  const person = pioneers.find((item) => item.id === id)
  if (!person) return null
  return (
    <article className="bio">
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
      </div>
    </article>
  )
}

import type { PioneerLink } from '../data/types'

export function PaperLinks({
  links,
  primary = false,
}: {
  links: PioneerLink[]
  primary?: boolean
}) {
  if (links.length === 0) return null
  return (
    <div className="hero-actions paper-links">
      {links.map((link, index) => (
        <a
          key={link.href}
          className={primary && index === 0 ? 'btn btn-primary' : 'btn'}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (opens in a new tab)`}
        >
          {link.label}
        </a>
      ))}
    </div>
  )
}

import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="page section">
      <p className="kicker">Missing hall</p>
      <h1>This exhibit is not on the map.</h1>
      <p className="lead">
        The address does not match a chapter, the glossary, or the pioneers directory. Return to the roadmap and pick a
        hall from there.
      </p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to="/">
          Return to the roadmap
        </Link>
        <Link className="btn" to="/glossary">
          Open the glossary
        </Link>
      </div>
    </div>
  )
}

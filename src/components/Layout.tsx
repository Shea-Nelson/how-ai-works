import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import { TermDrawer } from './TermDrawer'

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const value = max > 0 ? (window.scrollY / max) * 100 : 0
      const bar = document.getElementById('read-progress')
      if (bar) bar.style.width = `${value}%`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <div className="progress" id="read-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="brand">
            <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="32" cy="18" r="3.2" fill="currentColor" />
              <circle cx="18" cy="38" r="3.2" fill="currentColor" />
              <circle cx="46" cy="38" r="3.2" fill="currentColor" />
              <circle cx="32" cy="32" r="3.6" fill="currentColor" />
            </svg>
            How AI Works
          </NavLink>
          <button type="button" className="theme-toggle" onClick={toggle}>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
          <nav id="site-nav" className={`nav${open ? ' open' : ''}`} aria-label="Primary">
            <NavLink to="/">Roadmap</NavLink>
            <NavLink to="/chapter/1-origins">Origins</NavLink>
            <NavLink to="/chapter/4-transformer">Transformer</NavLink>
            <NavLink to="/glossary">Glossary</NavLink>
            <NavLink to="/pioneers">Pioneers</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" className="site-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>A living museum of AI history and mechanics, from Lovelace’s 1843 notes to 2026 agents.</p>
          <p>Illustrative labs teach the ideas. They are not production models.</p>
        </div>
      </footer>
      <TermDrawer />
    </>
  )
}

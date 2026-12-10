import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ name, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const firstName = name.split(' ')[0]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand/20 bg-white/85 backdrop-blur-md dark:bg-ink/85">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main navigation">
        <a href="#home" className="text-2xl font-extrabold text-brand">
          {firstName}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="font-medium text-slate-700 transition hover:text-brand dark:text-slate-200"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand text-brand-dark md:hidden dark:text-brand-light"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile links */}
      {menuOpen && (
        <ul className="border-t border-brand/20 bg-white px-4 py-3 md:hidden dark:bg-ink">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 font-medium text-slate-700 hover:bg-brand/10 dark:text-slate-200"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

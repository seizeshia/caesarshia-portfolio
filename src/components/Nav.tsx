import { useState } from 'react'
import { nav, profile } from '../data'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className={open ? 'nav open' : 'nav'}>
      <a className="nav__brand" href="#top">
        {profile.monogram}
      </a>
      <ul className="nav__links">
        {nav.map((item) => (
          <li key={item.href}>
            <a href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav__end">
        <a href={profile.linkedIn} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <button
        className="nav__toggle"
        type="button"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}

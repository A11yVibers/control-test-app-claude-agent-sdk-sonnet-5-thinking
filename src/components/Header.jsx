import { useId, useState } from 'react'
import { NAV_SECTIONS } from '../siteData'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = NAV_SECTIONS.map((section) => section.id)

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navId = useId()
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <p className="site-header__brand">
          <a href="#home">Dr. Maya Ortiz</a>
        </p>
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
      </div>
      <nav
        id={navId}
        aria-label="Primary"
        className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
      >
        <ul>
          {NAV_SECTIONS.map((section) => {
            const isActive = section.id === activeId
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {section.label}
                  {isActive ? (
                    <span className="visually-hidden"> (current section)</span>
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

export default Header

import { NAV_SECTIONS } from '../siteData'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section__inner footer__inner">
        <nav aria-label="Footer">
          <ul>
            {NAV_SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p>&copy; 2026 Maya Ortiz. This is a demonstration portfolio built with sample content.</p>
        <p className="footer__credit">Home page photo via Unsplash, used under the Unsplash License.</p>
      </div>
    </footer>
  )
}

export default Footer

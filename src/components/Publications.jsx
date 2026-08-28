import { publications } from '../data/siteData.js'

export default function Publications() {
  return (
    <section id="publications" className="section">
      <h2 className="section__heading">Publications</h2>
      <p className="section__note">
        A selection of recent publications. Sample citations shown below; see Google Scholar for
        the full list.
      </p>
      <ol className="publications__list">
        {publications.map((pub) => (
          <li key={pub.id} className="publications__item">
            <p>{pub.citation}</p>
            <div className="publications__links">
              {pub.links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

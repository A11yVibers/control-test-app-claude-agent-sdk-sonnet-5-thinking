import { profile } from '../data/siteData.js'

const SOCIAL_LINKS = [
  { key: 'googleScholar', label: 'Google Scholar' },
  { key: 'orcid', label: 'ORCID' },
  { key: 'github', label: 'GitHub' },
  { key: 'linkedin', label: 'LinkedIn' },
]

export default function Contact() {
  return (
    <section id="contact" className="section section--muted">
      <h2 className="section__heading">Contact</h2>
      <p className="contact__intro">
        I welcome inquiries about collaboration, speaking engagements, and prospective students.
      </p>
      <a className="contact__email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="contact__social">
        {SOCIAL_LINKS.map(({ key, label }) => (
          <a
            key={key}
            href={profile.links[key]}
            target="_blank"
            rel="noreferrer"
            className="contact__social-link"
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  )
}

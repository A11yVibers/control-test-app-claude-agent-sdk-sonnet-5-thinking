import { about } from '../data/siteData.js'

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section__heading">About Me</h2>
      <div className="about__layout">
        <div className="about__bio">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="about__education">
          <h3>Education</h3>
          <ul>
            {about.education.map((entry) => (
              <li key={entry.degree}>
                <span className="about__degree">{entry.degree}</span>
                <span className="about__institution">{entry.institution}</span>
                <span className="about__year">{entry.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

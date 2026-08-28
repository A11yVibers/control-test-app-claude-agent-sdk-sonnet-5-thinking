import { research } from '../data/siteData.js'

export default function Research() {
  return (
    <section id="research" className="section section--muted">
      <h2 className="section__heading">Research</h2>

      <h3 className="section__subheading">Key Interests</h3>
      <ul className="research__interests">
        {research.interests.map((interest) => (
          <li key={interest}>{interest}</li>
        ))}
      </ul>

      <h3 className="section__subheading">Current Projects</h3>
      <div className="research__projects">
        {research.projects.map((project) => (
          <article className="card" key={project.title}>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

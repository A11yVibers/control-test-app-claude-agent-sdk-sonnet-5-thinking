function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section section--alt">
      <div className="section__inner">
        <h2 id="contact-heading">Contact</h2>
        <p>
          The fastest way to reach me is by email. My profiles on Google Scholar, ORCID (Open
          Researcher and Contributor ID), GitHub, and LinkedIn are listed below. These are
          illustrative placeholder links for this sample portfolio.
        </p>
        <p className="contact-email">
          <a href="mailto:m.ortiz@example.edu">Email m.ortiz@example.edu</a>
        </p>
        <ul className="contact-list">
          <li>
            <a href="https://scholar.google.com/citations?user=sample-mortiz">
              Dr. Maya Ortiz on Google Scholar
            </a>
          </li>
          <li>
            <a href="https://orcid.org/0000-0000-0000-0001">
              Dr. Maya Ortiz on <abbr title="Open Researcher and Contributor ID">ORCID</abbr>
            </a>
          </li>
          <li>
            <a href="https://github.com/mortiz-research">Dr. Maya Ortiz on GitHub</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/maya-ortiz-example/">
              Dr. Maya Ortiz on LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Contact

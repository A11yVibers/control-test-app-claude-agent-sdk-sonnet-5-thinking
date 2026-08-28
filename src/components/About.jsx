function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section section--alt">
      <div className="section__inner">
        <h2 id="about-heading">About</h2>
        <p>
          I lead the Computational Genomics Lab at Lindholm University, where our group builds
          statistical and machine-learning tools for understanding gene regulation. I care as much
          about whether a model can be trusted and understood as I do about raw predictive
          accuracy, so a lot of our work focuses on making complex models explainable to the
          domain experts who ultimately have to act on their output.
        </p>
        <p>
          Before joining Lindholm, I completed postdoctoral research in systems biology and
          trained as a{' '}
          <abbr title="Doctor of Philosophy">Ph.D.</abbr> student in computer science. Outside the
          lab, I teach courses on machine learning and responsible AI, and I mentor graduate and
          undergraduate researchers from a range of scientific backgrounds.
        </p>

        <h3>Education &amp; appointments</h3>
        <dl className="timeline">
          <div className="timeline__item">
            <dt>2021 – present</dt>
            <dd>Associate Professor of Computer Science, Lindholm University</dd>
          </div>
          <div className="timeline__item">
            <dt>2015 – 2021</dt>
            <dd>Assistant Professor of Computer Science, Lindholm University</dd>
          </div>
          <div className="timeline__item">
            <dt>2013 – 2015</dt>
            <dd>Postdoctoral Researcher, Systems Biology, Ashcombe Institute of Technology</dd>
          </div>
          <div className="timeline__item">
            <dt>2013</dt>
            <dd>
              <abbr title="Doctor of Philosophy">Ph.D.</abbr> in Computer Science, Ashcombe
              Institute of Technology
            </dd>
          </div>
          <div className="timeline__item">
            <dt>2008</dt>
            <dd>
              <abbr title="Bachelor of Science">B.S.</abbr> in Computer Science and Biology,
              Rhinefield College
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default About

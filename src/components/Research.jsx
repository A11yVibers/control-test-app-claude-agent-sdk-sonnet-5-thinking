function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="section">
      <div className="section__inner">
        <h2 id="research-heading">Research</h2>

        <h3>Research interests</h3>
        <ul>
          <li>Interpretable machine learning for high-dimensional biological data</li>
          <li>Regulatory genomics and gene-expression modeling</li>
          <li>Uncertainty quantification in clinical decision-support models</li>
          <li>Fairness and robustness of predictive models in healthcare settings</li>
        </ul>

        <h3>Current projects</h3>

        <article aria-labelledby="project-heading-1" className="project-card">
          <h4 id="project-heading-1">Explainable models for gene-regulatory networks</h4>
          <p>
            Developing attention-based models that expose which regulatory elements drive a
            prediction, so that collaborating biologists can validate and build on the model's
            reasoning rather than treating it as a black box.
          </p>
        </article>

        <article aria-labelledby="project-heading-2" className="project-card">
          <h4 id="project-heading-2">Uncertainty-aware diagnostics</h4>
          <p>
            Building calibrated uncertainty estimates for machine-learning-assisted diagnostic
            tools, so clinicians can see when a model is confident versus when a case should be
            escalated for expert review.
          </p>
        </article>

        <article aria-labelledby="project-heading-3" className="project-card">
          <h4 id="project-heading-3">Equity in predictive healthcare models</h4>
          <p>
            Auditing predictive models used in clinical settings for performance gaps across
            patient subgroups, and designing training procedures that reduce those gaps without
            sacrificing overall accuracy.
          </p>
        </article>
      </div>
    </section>
  )
}

export default Research

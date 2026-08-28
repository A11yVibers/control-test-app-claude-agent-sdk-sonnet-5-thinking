const PUBLICATIONS = [
  {
    id: 'pub-1',
    title: 'Interpretable attention mechanisms for regulatory genomics',
    citation:
      'Ortiz, M., Feld, T., & Whitcombe, R. (2024). Interpretable attention mechanisms for regulatory genomics. Journal of Computational Biology, 31(4), 512–528.',
    href: 'https://doi.org/10.1000/sample-jcb-2024-512',
  },
  {
    id: 'pub-2',
    title: 'Calibrated uncertainty estimates for clinical decision support',
    citation:
      'Ortiz, M., & Nakamura, S. (2023). Calibrated uncertainty estimates for clinical decision support. Proceedings of the Conference on Health, Inference, and Learning, 88–101.',
    href: 'https://doi.org/10.1000/sample-chil-2023-088',
  },
  {
    id: 'pub-3',
    title: 'Subgroup performance gaps in predictive models of hospital readmission',
    citation:
      'Ortiz, M., Dahl, E., & Whitcombe, R. (2022). Subgroup performance gaps in predictive models of hospital readmission. Journal of Biomedical Informatics, 128, 104–119.',
    href: 'https://doi.org/10.1000/sample-jbi-2022-104',
  },
]

function Publications() {
  return (
    <section id="publications" aria-labelledby="publications-heading" className="section section--alt">
      <div className="section__inner">
        <h2 id="publications-heading">Publications</h2>
        <p>
          A selection of sample publications, provided here for illustration. Each entry links to
          a placeholder record.
        </p>
        <ol className="publication-list">
          {PUBLICATIONS.map((pub) => (
            <li key={pub.id} className="publication-list__item">
              <p>{pub.citation}</p>
              <p>
                <a href={pub.href}>Read &ldquo;{pub.title}&rdquo;</a>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Publications

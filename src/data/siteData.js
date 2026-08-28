// Central place for editable site content.
// Replace the placeholder values below with real information.

export const profile = {
  name: 'Dr. Jane Doe',
  title: 'Associate Professor of Computer Science, University of Somewhere',
  shortBio:
    'I am a researcher working at the intersection of machine learning and human-computer interaction, focused on building systems that are transparent, trustworthy, and useful in the real world.',
  // Deterministic, hotlinked avatar generated on the fly by the free
  // ui-avatars.com API (no image files are generated or stored in this
  // repository). Replace with a direct link to your own photo when ready.
  photoUrl:
    'https://ui-avatars.com/api/?name=Jane+Doe&size=480&background=1d3557&color=f1faee&bold=true&font-size=0.38',
  photoAlt: 'Portrait placeholder for Dr. Jane Doe',
  email: 'jane.doe@university.edu',
  links: {
    googleScholar: 'https://scholar.google.com/citations?user=EXAMPLE1234',
    orcid: 'https://orcid.org/0000-0000-0000-0000',
    github: 'https://github.com/janedoe',
    linkedin: 'https://www.linkedin.com/in/janedoe',
  },
}

export const about = {
  paragraphs: [
    'I am an Associate Professor in the Department of Computer Science at the University of Somewhere, where I lead the Human-Centered AI Lab. My work sits at the intersection of machine learning, human-computer interaction, and responsible AI.',
    'Before joining the University of Somewhere, I completed a Ph.D. in Computer Science at a research university, followed by a postdoctoral fellowship focused on interpretable machine learning. My research has been supported by national science funding agencies and industry research grants.',
    'I teach graduate and undergraduate courses on machine learning, data visualization, and the societal impacts of AI, and I regularly serve as a reviewer and program committee member for leading conferences and journals in my field.',
  ],
  education: [
    { degree: 'Ph.D. in Computer Science', institution: 'Research University', year: '2016' },
    { degree: 'M.S. in Computer Science', institution: 'Research University', year: '2012' },
    { degree: 'B.S. in Computer Science', institution: 'State University', year: '2010' },
  ],
}

export const research = {
  interests: [
    'Interpretable and explainable machine learning',
    'Human-computer interaction for data-intensive systems',
    'Trustworthy and responsible AI',
    'Applied natural language processing',
  ],
  projects: [
    {
      title: 'Explainable Models for Clinical Decision Support',
      description:
        'Developing interpretable machine learning models that help clinicians understand and trust automated risk predictions, in collaboration with regional health partners.',
    },
    {
      title: 'Visual Analytics for Large-Scale Text Corpora',
      description:
        'Designing interactive visualization tools that let researchers explore themes and trends across millions of documents without needing to write code.',
    },
    {
      title: 'Fairness Auditing Toolkit',
      description:
        'Building an open-source toolkit that helps practitioners measure and mitigate bias in machine learning pipelines before deployment.',
    },
  ],
}

export const publications = [
  {
    id: 'doe2024explainable',
    citation:
      'Doe, J., Smith, A., & Lee, K. (2024). Explainable risk models for clinical decision support: A user study. Journal of Biomedical Informatics, 138, 104-118.',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1016/j.example.2024.104118' },
      { label: 'PDF', href: 'https://scholar.google.com/citations?user=EXAMPLE1234' },
    ],
  },
  {
    id: 'doe2023visual',
    citation:
      'Doe, J., & Chen, M. (2023). Interactive visual analytics for exploring large text corpora. Proceedings of the ACM Conference on Human Factors in Computing Systems (CHI), 1-14.',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1145/example.2023.chi001' },
      { label: 'Code', href: 'https://github.com/janedoe' },
    ],
  },
  {
    id: 'doe2022fairness',
    citation:
      'Doe, J., Patel, R., & Nguyen, T. (2022). Auditing fairness in production machine learning pipelines. IEEE Transactions on Knowledge and Data Engineering, 34(9), 4210-4223.',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/example.2022.tkde009' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2201.00000' },
    ],
  },
  {
    id: 'doe2021nlp',
    citation:
      'Doe, J. (2021). Towards trustworthy natural language interfaces for non-experts. Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP), 220-233.',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.18653/example.2021.emnlp020' },
      { label: 'PDF', href: 'https://scholar.google.com/citations?user=EXAMPLE1234' },
    ],
  },
]

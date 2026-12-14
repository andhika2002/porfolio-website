export const profile = {
  name: 'Hakeem Andhika',
  shortName: 'HA',
  discipline: 'Business Analytics',
  focus: 'Data science and marketing analytics',
  email: 'hakeem_andhika@u.nus.edu',
  linkedin: 'https://www.linkedin.com/in/hakeem-andhika',
  github: 'https://github.com/andhika2002',
  positioning:
    'A meticulous Business Analytics student who brings analytical thinking, attention to detail, and a creative point of view to data science and marketing analytics.',
  resumePath: '/documents/Hakeem-Andhika-Resume-Sep-2026.pdf',
}
export const creativeWorks = [
  {
    id: 'hollow-reverie-run',
    index: '01',
    title: 'Hollow Reverie / Run',
    description: 'A running-event poster built around red signal type, movement, and a sharp editorial rhythm.',
    details: 'A fictional campaign image exploring how one visual system can move between music culture, streetwear, and running.',
    image: '/images/posters/hollow-reverie-run.png',
    alt: 'Hollow Reverie running event poster with red and bone typography',
    width: 907,
    height: 1280,
  },
  {
    id: 'hollow-reverie-cover',
    index: '02',
    title: 'Hollow Reverie / Cover',
    description: 'A darker identity study where condensed type and red accents hold the composition together.',
    details: 'The cover version reduces the system to a quieter, more nocturnal frame while keeping the identity legible.',
    image: '/images/posters/hollow-reverie-cover.png',
    alt: 'Dark Hollow Reverie identity poster with red typography',
    width: 1920,
    height: 2560,
  },
  {
    id: 'hollow-reverie-vol-001',
    index: '03',
    title: 'Hollow Reverie / Vol. 001',
    description: 'A typographic volume marker that treats the poster as an index rather than an illustration.',
    details: 'This variation pushes the identity toward a collectible editorial object with a stronger sense of sequence.',
    image: '/images/posters/hollow-reverie-vol-001.png',
    alt: 'Hollow Reverie volume one poster with red and bone typography',
    width: 1920,
    height: 2560,
  },
]
export const experience = [
  {
    role: 'AI Solutions Intern',
    company: 'Seagate',
    location: 'Singapore',
    dates: 'Jan 2026 - Jun 2026',
    bullets: [
      'Engineered a GenAI-powered Python and SQL data pipeline that transformed reliability logs into management insights and supported anomaly detection across 100+ parameters.',
      'Built Streamlit dashboards and automated reporting workflows for operational-risk monitoring, reducing manual testing time by 40%.',
    ],
  },
  {
    role: 'Data Scientist Intern',
    company: 'Knorex',
    location: 'Ho Chi Minh / NOC Vietnam',
    dates: 'Jul 2025 - Dec 2025',
    bullets: [
      'Developed customer lifetime value forecasting models with ensemble regression, achieving under 15% MAPE for business planning and campaign optimisation.',
      'Built Python, SQL, and BigQuery workflows and Looker Studio dashboards for customer, KPI, and campaign analysis; contributed to 31% higher engagement and 17% higher revenue.',
    ],
  },
]
export const technicalProjects = [
  {
    slug: 'cell2cell-churn-retention-strategy',
    title: 'Cell2Cell Churn and Retention Strategy',
    label: 'Marketing analytics / churn modelling / customer value',
    dates: 'Aug 2026 - Nov 2026',
    outcome: 'Prioritised high-value at-risk customers under a fixed outreach budget.',
    bullets: [
      'Developed a data-driven retention strategy for a US mobile carrier by combining churn prediction with customer lifetime value to decide whom to contact and which offers to make.',
      'Compared an interpretable logistic regression model with LightGBM, ranked customers by expected value at risk, and assessed profit-based targeting under a fixed campaign budget.',
      'Explored churn threshold selection and campaign trade-offs using recall and F2, then applied a contact-capacity limit to focus outreach on the highest-priority customers.',
    ],
  },
  {
    slug: 'singapore-schools-neighbourhood-access',
    title: 'Singapore Schools and Neighbourhood Access',
    label: 'Geospatial analytics / spatial statistics / R',
    dates: 'Aug 2026 - Nov 2026',
    outcome: 'Mapped amenity access, school vacancies, and spatial clusters across Singapore.',
    bullets: [
      'Used spatial analysis to examine how schools, child-focused amenities, and primary-school vacancies vary across Singapore, including facility and child-resident concentration mapping.',
      'Worked on nearest-amenity distance analysis, primary-school vacancy preparation and matching, and assigning schools to planning areas.',
      'Conducted Global and Local Moran\'s I analysis with permutation tests and LISA maps, and explored KDE patterns for amenities and young-child populations.',
    ],
  },
  {
    slug: 'fight-camp-assistant',
    title: 'Agentic LLM-Powered Fight-Camp Assistant',
    label: 'CrewAI / Python / LLM engineering',
    dates: 'May 2026 - Jul 2026',
    outcome: 'Automated personalised training-plan generation, scheduling, and performance tracking.',
    bullets: [
      'Built a Python-based AI agent using CrewAI and LLMs to automate personalised training-plan generation, scheduling, and performance tracking.',
      'Engineered Pydantic-validated decision workflows to produce machine-verifiable recommendations and improve output consistency.',
      'Automated agent testing and CI/CD workflows to validate behaviour, dependencies, and reproducibility.',
    ],
  },
  {
    slug: 'sentiment-aware-recommender',
    title: 'Recommender System with Sentiment-Aware Neural Collaborative Filtering',
    label: 'NLP / recommender systems / model evaluation',
    dates: 'Jan 2025 - May 2025',
    outcome: 'Benchmarked four model families and integrated sentiment embeddings for sparse interactions.',
    bullets: [
      'Implemented and benchmarked User/Item CF, TF-IDF, GMF, and MLP models using MAP@K and NDCG.',
      'Integrated DistilBERT sentiment embeddings to improve recommendations under sparse interaction conditions.',
      'Built reproducible evaluation pipelines to compare model architectures across defined performance metrics.',
    ],
  },
]
export const skills = [
  ['Programming', 'Python, SQL, Java, Pandas, NumPy'],
  ['AI / ML', 'LLMs, Generative AI, AI Agents, NLP, Regression, Feature Engineering, Anomaly Detection'],
  ['Data engineering', 'Data Pipelines, ETL / Data Transformation, BigQuery, SQL'],
  ['Visualisation', 'Streamlit, Power BI, Tableau, Looker Studio'],
  ['Development', 'CrewAI, Prompt Engineering, Structured LLM Outputs, CI/CD, Git'],
]
export const extracurriculars = [
  'Project Director, NUS HealthX',
  'Fight Team, NUS Muay Thai',
]

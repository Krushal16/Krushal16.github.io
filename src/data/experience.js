// Timeline, newest first ("Let's go back in time").
export const timeline = [
  {
    id: 'next',
    year: '2027',
    range: 'Available now',
    kind: 'Next',
    title: 'A full-time role in AI/ML, data science or Python development',
    org: 'Your team?',
    body: [
      "I'm looking for an entry-level, full-time position. I'm based in Ottawa and open to on-site, hybrid or remote roles across Canada.",
    ],
    cta: true,
  },
  {
    id: 'lambton',
    year: '2025',
    range: 'September 2025 to May 2027',
    kind: 'Education',
    title: 'Post Graduation Diploma, Artificial Intelligence & Machine Learning',
    org: 'Lambton College, Ontario',
    body: [
      'Completed course and capstone projects across LLMs and AI agents, NLP, neural networks and deep learning, machine learning, MLOps, cloud computing, databases and BI.',
      'Led the NLP work (sentiment and aspect-level analysis) on LocalPulse, a team social-listening dashboard for Ottawa businesses. Coursework also covered social media analytics, software tools and emerging technologies, and ethical practice in AI.',
    ],
    projects: ['sentinel', 'jobshield', 'localpulse', 'makemore', 'airbnb-mlflow', 'maplefreight', 'covid-rag', 'news-classifier', 'uber-lyft', 'retail-powerbi', 'airport-db'],
  },
  {
    id: 'exosoft',
    year: '2024',
    range: 'June 2024 to June 2025',
    kind: 'Experience',
    title: 'AI/ML Intern',
    org: 'Exosoft IT Solutions, Surat, India',
    body: [],
    bullets: [
      'Collected, cleaned and validated data from Excel, CSV and database sources with Python, pandas and NumPy',
      'Helped build and test regression and classification models, and reported their performance',
      'Visualized trends and model results with Matplotlib',
      'Documented experiments so the team could reproduce and compare them',
    ],
  },
  {
    id: 'bca',
    year: '2021',
    range: 'August 2021 to April 2024',
    kind: 'Education',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Bhagwan Mahavir University, Surat, India',
    body: ['Undergraduate degree in computer applications.'],
  },
]

// The short "road so far" strip above the contact section.
export const journey = [
  { years: '2021–2024', title: 'Bachelor of Computer Applications', place: 'Bhagwan Mahavir University' },
  { years: '2024–2025', title: 'AI/ML internship', place: 'Exosoft IT Solutions' },
  { years: '2025–2027', title: 'AI/ML postgraduate studies', place: 'Lambton College' },
  { years: 'Now', title: 'Full-time AI/ML role', place: 'Your team?', open: true },
]

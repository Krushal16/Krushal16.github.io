// Each skill lists where it was used: project ids (open the project) and/or plain-text context.
export const skillGroups = [
  {
    name: 'Programming',
    skills: [
      {
        name: 'Python',
        projects: ['sentinel', 'jobshield', 'makemore', 'airbnb-mlflow', 'maplefreight', 'covid-rag', 'news-classifier', 'uber-lyft'],
        context: ['AI/ML internship at Exosoft'],
      },
      { name: 'SQL', projects: ['airport-db', 'sentinel'], context: ['Parameterised history queries for the Sentinel agent'] },
      { name: 'JavaScript', projects: ['airport-db'], context: ['MongoDB queries and CRUD written in mongosh'] },
    ],
  },
  {
    name: 'Machine learning',
    skills: [
      { name: 'scikit-learn', projects: ['jobshield', 'airbnb-mlflow', 'maplefreight', 'news-classifier', 'uber-lyft'] },
      { name: 'XGBoost', projects: ['sentinel', 'jobshield'], context: ['48-hour flood model in Sentinel Canada'] },
      { name: 'PyTorch', projects: ['makemore'] },
      { name: 'Regression', projects: ['airbnb-mlflow', 'uber-lyft'], context: ['AI/ML internship at Exosoft'] },
      { name: 'Classification', projects: ['jobshield', 'maplefreight', 'news-classifier', 'sentinel'], context: ['AI/ML internship at Exosoft'] },
      {
        name: 'Model evaluation',
        projects: ['jobshield', 'maplefreight', 'sentinel', 'news-classifier', 'uber-lyft', 'airbnb-mlflow'],
        context: ['PR-AUC, cross-validation, cost-based thresholds, drift testing and error analysis'],
      },
    ],
  },
  {
    name: 'LLMs & NLP',
    skills: [
      { name: 'AI agents', projects: ['sentinel'], context: ['Tool-using Commander agent with 10 tools and human approval'] },
      { name: 'LangGraph', projects: ['sentinel'] },
      { name: 'Claude API', projects: ['sentinel'] },
      { name: 'RAG', projects: ['sentinel', 'covid-rag'] },
      { name: 'Prompt engineering', projects: ['sentinel'], context: ['Prompts v1 to v3, each scored on the same 18 test questions'] },
      { name: 'LangChain', projects: ['covid-rag', 'sentinel'] },
      { name: 'Vector search', projects: ['sentinel', 'covid-rag'], context: ['pgvector with Voyage AI embeddings; FAISS with Sentence Transformers'] },
      { name: 'NLP', projects: ['jobshield', 'localpulse', 'news-classifier', 'covid-rag'], context: ['NLP and sentiment lead on LocalPulse'] },
      { name: 'Explainable AI', projects: ['jobshield'], context: ['SHAP reasons shown in the JobShield app'] },
    ],
  },
  {
    name: 'MLOps & cloud',
    skills: [
      { name: 'MLflow', projects: ['makemore', 'airbnb-mlflow', 'covid-rag'], context: ['Experiment tracking and the MLflow Model Registry'] },
      { name: 'AWS S3', projects: ['airbnb-mlflow'], context: ['Raw data loaded from S3 with boto3'] },
      { name: 'Databricks', projects: ['covid-rag'] },
      { name: 'Streamlit', projects: ['jobshield', 'news-classifier', 'localpulse'], context: ['JobShield and the news classifier are deployed and public'] },
      { name: 'Slack webhooks', projects: ['maplefreight'] },
      { name: 'pytest', projects: ['jobshield', 'sentinel'] },
    ],
  },
  {
    name: 'Data analytics',
    skills: [
      { name: 'pandas', projects: ['airbnb-mlflow', 'maplefreight', 'uber-lyft', 'covid-rag'], context: ['AI/ML internship at Exosoft'] },
      { name: 'NumPy', context: ['AI/ML internship at Exosoft'] },
      { name: 'Matplotlib', projects: ['airbnb-mlflow', 'makemore'], context: ['AI/ML internship at Exosoft'] },
      { name: 'Power BI', projects: ['retail-powerbi'] },
      { name: 'DAX', projects: ['retail-powerbi'] },
      { name: 'MongoDB', projects: ['airport-db'] },
    ],
  },
  {
    name: 'Workflow',
    skills: [
      { name: 'Git', context: ['Branch-per-task workflow with reviewed pull requests on team projects'] },
      { name: 'GitHub', context: ['Every project on this page is public on GitHub'] },
      { name: 'Jupyter', projects: ['makemore', 'maplefreight', 'uber-lyft'] },
    ],
  },
]

export const allSkills = skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.name })))

// Every fact and number below comes from the project's README or results files on GitHub.
// To add a project: add an entry to `projects`, then list its id in a room.
// `repo` is the repository name under github.com/Krushal16 (used for live GitHub details);
// `codeUrl` overrides the "View code" link (another owner's repo, or a subfolder).

const GH = 'https://github.com/Krushal16'
const RAW = 'https://raw.githubusercontent.com/Krushal16'
const SENTINEL = 'https://github.com/gouthamrp576-stack/sentinel_canada'
const SENTINEL_RAW = 'https://raw.githubusercontent.com/gouthamrp576-stack/sentinel_canada/main'
const STE = `${GH}/Software-Tools-and-Emerging/tree/main`
const STE_RAW = `${RAW}/Software-Tools-and-Emerging/main`

export const rooms = [
  {
    id: 'llms',
    plate: 'LLMs & agents',
    title: 'LLMs, agents & retrieval',
    blurb: 'Giving language models tools and documents to work from, and knowing when they should not answer.',
    color: 'indigo',
    projects: ['sentinel', 'covid-rag'],
  },
  {
    id: 'nlp',
    plate: 'NLP & deep learning',
    title: 'NLP & deep learning',
    blurb: 'Turning text into decisions, and building language models from scratch to understand how they learn.',
    color: 'plum',
    projects: ['jobshield', 'localpulse', 'news-classifier', 'makemore'],
  },
  {
    id: 'ml',
    plate: 'Machine learning',
    title: 'Machine learning & MLOps',
    blurb: 'Cleaning, feature engineering, tuning and validation, then tracking, registering and acting on the results.',
    color: 'teal',
    projects: ['airbnb-mlflow', 'maplefreight', 'uber-lyft'],
  },
  {
    id: 'data',
    plate: 'Data & BI',
    title: 'Data modelling & analytics',
    blurb: 'Schemas that hold up under real requirements, and reports managers can act on.',
    color: 'rust',
    projects: ['retail-powerbi', 'airport-db'],
  },
]

export const projects = [
  {
    id: 'sentinel',
    room: 'llms',
    title: 'Sentinel Canada',
    subtitle: 'AI early warning for wildfires and floods',
    date: 'December 2026',
    team: 'Team of 5, course capstone',
    summary:
      'Decision support for fire duty officers and emergency managers. It predicts which new wildfires will grow past 200 ha and which rivers may flood within 48 hours, then an AI agent drafts an action plan from official guides, and a person approves it before any alert goes out.',
    highlights: [
      'Commander agent: a LangGraph loop on Claude with 10 tools, including the wildfire and flood models, live hotspots, river levels, weather warnings, communities at risk, guide search and alert drafting',
      'RAG over 9 Government of Canada and PreparedBC emergency guides (106 passages) with Voyage AI embeddings in pgvector; when nothing relevant is found, the agent says so instead of guessing',
      'Three prompt versions scored on the same 18 test questions: 14, then 16, then 18 of 18 correct, with the expected tool called every time',
      '48-hour flood model (XGBoost) on 6 Water Survey of Canada stations: recall 0.818 and PR-AUC 0.389 on 2021–2024, against 0.135 for a "close to flood level" baseline',
      'Drafted alerts are saved as pending; nothing reaches Slack or email until a person approves it',
    ],
    metrics: [
      { value: '18/18', label: 'agent test questions (prompt v3)' },
      { value: '10', label: 'tools the agent can call' },
      { value: '0.818', label: 'flood-model recall, 48 h ahead' },
    ],
    myPart:
      'The Commander agent and its 10 tools, prompts v1 to v3 and their evaluation, RAG over the official guides, the 48-hour flood model and the agent tests.',
    keyMetric: '18/18 agent eval',
    stack: ['Python', 'LangGraph', 'Claude API', 'RAG', 'Voyage AI', 'pgvector', 'XGBoost', 'FastAPI', 'React'],
    repo: 'sentinel_canada',
    codeUrl: SENTINEL,
    links: [],
    shots: [
      { src: `${SENTINEL_RAW}/docs/screenshot.png`, alt: 'Ask Sentinel: the agent answers with its confidence, the tools it called and why' },
      { src: `${SENTINEL_RAW}/docs/live-map.png`, alt: 'Live map with real Environment Canada weather warnings, coloured by risk' },
    ],
    visual: 'agent',
  },
  {
    id: 'covid-rag',
    room: 'llms',
    title: 'COVID-19 Research Assistant',
    subtitle: 'Agentic RAG on Databricks',
    date: 'April 2026',
    team: 'Individual project',
    summary:
      "A retrieval-augmented assistant that answers COVID-19 questions from PDF documents, cites the source file and page, and falls back to Wikipedia when the documents don't hold a good answer.",
    highlights: [
      'Ingests PDFs page by page into Delta tables in Unity Catalog, then embeds 800-character chunks (150 overlap) with all-MiniLM-L6-v2 into a FAISS index',
      'Routes every question three ways: a greeting reply, an answer from the PDFs by Llama 3.3 70B with page-level citations, or a Wikipedia fallback',
      'A context-quality gate (chunk count, context length, L2 distance, keyword overlap) stops confident answers built on loosely related chunks',
      'Keeps six turns of chat memory and is evaluated on 12 test questions, with route accuracy and latency logged to MLflow',
    ],
    metrics: [
      { value: '3', label: 'answer routes, chosen per question' },
      { value: 'Top 4', label: 'chunks retrieved from FAISS' },
      { value: '12', label: 'evaluation questions in MLflow' },
    ],
    keyMetric: 'Page-level citations',
    stack: ['Databricks', 'LangChain', 'FAISS', 'Sentence Transformers', 'Llama 3.3 70B', 'MLflow', 'Unity Catalog'],
    repo: 'covid19-rag-assistant',
    links: [{ kind: 'report', label: 'Read the report', href: `${GH}/covid19-rag-assistant/blob/main/docs/covid_rag_report.pdf` }],
    shots: [],
    visual: 'rag',
  },
  {
    id: 'jobshield',
    room: 'nlp',
    title: 'JobShield',
    subtitle: 'Explainable fake job posting detection',
    date: 'September to December 2026',
    team: 'Team of 4, AI/ML capstone',
    summary:
      'Reads a job posting, predicts whether it is real or fraudulent, gives a risk score and shows the warning signs behind the decision. Trained on EMSCAD, then tested on 28 recent postings the team labelled, to measure how far scams have changed since the data was collected.',
    highlights: [
      'Compared TF-IDF + Logistic Regression, XGBoost with engineered red-flag features, and a fine-tuned DistilBERT; models and thresholds were chosen on validation and scored once on the test set',
      'The deployed model (red flags + XGBoost) catches 91 of 107 test scams (recall 0.85, F1 0.816, PR-AUC 0.890) with 25 false alarms among 2,272 real postings',
      'On recent 2025–2026 scams it held up best: 7 of 10 caught, against 5 for DistilBERT and 1 for Logistic Regression',
      'Live Streamlit app with three pages: Check a Posting (risk score with SHAP reasons), a Live Feed that scores new r/forhire posts, and Model Insights',
    ],
    metrics: [
      { value: '0.85', label: 'recall on test-set scams' },
      { value: '0.890', label: 'PR-AUC, deployed model' },
      { value: '7 of 10', label: 'recent 2026 scams caught' },
    ],
    myPart: 'Coordination, repository setup, the live-data pipeline, the Streamlit app and deployment.',
    keyMetric: 'Recall 0.85',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'DistilBERT', 'SHAP', 'LIME', 'Streamlit', 'pytest'],
    repo: 'JobShield',
    demo: 'https://jobshield-le49gzqwc393qo6yl6l6sn.streamlit.app/',
    links: [],
    shots: [],
    visual: 'pipeline',
  },
  {
    id: 'localpulse',
    room: 'nlp',
    title: 'LocalPulse',
    subtitle: 'Social media reputation intelligence for local businesses',
    date: 'September to December 2026',
    team: 'Team of 4, Social Media Analytics course',
    summary:
      'Turns public online feedback into signals a business owner can act on. It collects YouTube comments and Google Places ratings for three Ottawa businesses, then measures sentiment, ranks customer issues, maps discussion topics and flags unusual activity in a Streamlit dashboard.',
    highlights: [
      '1,176 YouTube comments collected through the YouTube Data API, plus Google Places rating snapshots; an on-topic filter kept 391 comments about the businesses, and usernames are hashed at collection',
      'VADER compared with a TF-IDF + Logistic Regression model trained on Yelp reviews, on 50 hand-labelled comments: the Yelp model fell from 0.80 macro-F1 on Yelp to 0.58 on YouTube, VADER reached 0.63, so VADER was used',
      'Aspect-level sentiment (price, food, service, cleanliness, facilities) and engagement-weighted issue ranking: price makes up 77.6% of the complaint attention for the gym',
      'Robust z-score anomaly detection found 6 comment spikes, each driven by a single video; a Louvain keyword network grouped the conversation into 7 topics',
    ],
    metrics: [
      { value: '1,176', label: 'YouTube comments collected' },
      { value: '0.63', label: 'macro-F1, VADER on hand-labelled comments' },
      { value: '6', label: 'comment spikes found, each from one video' },
    ],
    myPart:
      'The NLP and sentiment work: the VADER baseline and its validation on hand-labelled comments, the comparison with a Yelp-trained model, and aspect-level sentiment.',
    keyMetric: '1,176 comments analysed',
    stack: ['Python', 'NLTK', 'VADER', 'scikit-learn', 'NetworkX', 'Streamlit', 'YouTube Data API', 'Google Places API'],
    repo: '',
    privateRepo: true,
    links: [],
    shots: [],
    visual: 'pulse',
  },
  {
    id: 'news-classifier',
    room: 'nlp',
    title: 'Intelligent News Classifier',
    subtitle: 'Text classification with a live demo',
    date: 'January to April 2026',
    team: 'Team of 4, course project',
    summary:
      'Sorts news articles into World, Sports, Business and Sci/Tech. TF-IDF features with a tuned LinearSVC, trained on 120,000 AG News articles and served in a Streamlit app anyone can try.',
    highlights: [
      'TF-IDF with unigrams and bigrams (5,000 features); Logistic Regression and LinearSVC tuned over C on a stratified validation split',
      'Final LinearSVC (C = 0.5) retrained on all 120,000 training articles: 90.17% accuracy and 0.90 macro-F1 on 7,600 held-out articles',
      'Error analysis: Business and Sci/Tech confusions make up 43% of test errors, mostly earnings and acquisition stories about tech companies',
    ],
    metrics: [
      { value: '90.17%', label: 'test accuracy' },
      { value: '0.90', label: 'macro-F1 on 7,600 articles' },
      { value: '120K', label: 'training articles' },
    ],
    myPart:
      'Repository setup, consistent label handling across the pipeline, refactoring onto src/ modules, TF-IDF and tuning experiments, final evaluation and the Codespaces dev container.',
    keyMetric: '90.17% accuracy',
    stack: ['Python', 'scikit-learn', 'TF-IDF', 'LinearSVC', 'Streamlit'],
    repo: 'Intelligent-News-Classifier',
    demo: 'https://intelligent-news-classifier-dhecwgfu4rg3utdnrc5xn9.streamlit.app/',
    links: [],
    shots: [
      { src: `${RAW}/Intelligent-News-Classifier/main/docs/images/confusion_matrix.png`, alt: 'Confusion matrix of the final model on the 7,600-article test set' },
    ],
    visual: 'f1',
  },
  {
    id: 'makemore',
    room: 'nlp',
    title: 'Language Models from Scratch',
    subtitle: "Karpathy's makemore, re-built in PyTorch",
    date: 'November to December 2026',
    team: 'Team of 4, course project',
    summary:
      "Re-builds the first three parts of Andrej Karpathy's makemore series in PyTorch: a bigram model, an MLP with character embeddings, then a deeper MLP with Kaiming initialisation and BatchNorm. Trained on 32,033 names, with every run tracked in MLflow.",
    highlights: [
      'Bigram model built two ways: by counting, and as a one-layer neural network trained with gradient descent (dev loss 2.453)',
      'MLP with embeddings, a learning-rate search and a hyperparameter sweep brought dev loss to 2.253; fixing the initialisation alone took it to 2.135',
      'Longer context (3, 5 and 8 characters) gave the best model: dev loss 2.091 and test loss 2.089',
      '14 MLflow runs with parameters, loss curves and samples; every model saved as weights (.pt) plus a readable JSON model card',
    ],
    metrics: [
      { value: '2.089', label: 'test loss, best model' },
      { value: '15%', label: 'lower dev loss than the bigram' },
      { value: '14', label: 'MLflow runs tracked' },
    ],
    myPart: 'Repository setup, the shared helper module (data splits, MLflow setup, saving weights, sampling) and Part 1, the bigram model.',
    keyMetric: 'Test loss 2.089',
    stack: ['Python', 'PyTorch', 'MLflow', 'Jupyter'],
    repo: 'makemore-reimplementation',
    links: [{ kind: 'report', label: 'Read the report', href: `${GH}/makemore-reimplementation/blob/main/docs/makemore_Project_Report.pdf` }],
    shots: [
      { src: `${RAW}/makemore-reimplementation/main/results/04_context_length.png`, alt: 'Training curves and dev loss for context lengths 3, 5 and 8' },
      { src: `${RAW}/makemore-reimplementation/main/results/02_mlp_loss.png`, alt: 'Training loss of the Part 2 MLP' },
      { src: `${RAW}/makemore-reimplementation/main/results/01_bigram_counts.png`, alt: 'Bigram count matrix of the 27 characters' },
    ],
    visual: 'loss',
  },
  {
    id: 'airbnb-mlflow',
    room: 'ml',
    title: 'Airbnb Price Prediction',
    subtitle: 'MLflow tracking and registry, data on AWS S3',
    date: 'November 2026',
    team: 'Individual project',
    summary:
      'Predicts the nightly price of Toronto Airbnb listings. The raw data is loaded from AWS S3 with boto3 and prepared in a scikit-learn pipeline; five regression models are compared, every run is tracked in MLflow, and the best model is registered in the MLflow Model Registry.',
    highlights: [
      'Cleaned 22,050 raw listings with 90 columns: prices stored as text, 24% of rows with no price, empty host columns dropped automatically, and outlier bounds taken from the training set only',
      'One scikit-learn Pipeline (imputation, scaling, one-hot encoding and the model) trained on log(price) for Linear, Ridge, Random Forest, Gradient Boosting and Extra Trees',
      'Gradient Boosting was best: RMSE $109.69, MAE $53.55 and R² 0.705, about 15% lower RMSE than Ridge, with the smallest train–test gap',
      'Registered as AirbnbPriceModel with the @champion alias; parameters, metrics, plots and the model are logged for every run',
    ],
    metrics: [
      { value: '0.705', label: 'R² on the test set' },
      { value: '$53.55', label: 'mean absolute error' },
      { value: '5', label: 'models compared in MLflow' },
    ],
    keyMetric: 'R² 0.705',
    stack: ['Python', 'scikit-learn', 'MLflow', 'AWS S3', 'boto3', 'pandas'],
    repo: 'Software-Tools-and-Emerging',
    codeUrl: `${STE}/airbnb-price-prediction-mlflow-aws`,
    links: [],
    shots: [
      { src: `${STE_RAW}/airbnb-price-prediction-mlflow-aws/outputs/figures/12_model_comparison.png`, alt: 'Five regression models compared by MAE, RMSE and R²' },
      { src: `${STE_RAW}/airbnb-price-prediction-mlflow-aws/screenshots/04_mlflow_compare_runs.png`, alt: 'MLflow comparing the experiment runs' },
      { src: `${STE_RAW}/airbnb-price-prediction-mlflow-aws/screenshots/08_mlflow_model_registry.png`, alt: 'AirbnbPriceModel in the MLflow Model Registry' },
    ],
    visual: 'mlflow',
  },
  {
    id: 'maplefreight',
    room: 'ml',
    title: 'Delivery Delay Prediction',
    subtitle: 'Classification with automatic Slack alerts',
    date: 'October 2026',
    team: 'Individual project',
    summary:
      'Flags shipments that are likely to miss their delivery window, using only what is known when the truck leaves, and posts the riskiest ones to a Slack channel so dispatch can re-route or warn the customer in time.',
    highlights: [
      'Fixed a raw export of 6,035 shipments: inconsistent labels, 35 duplicates, weights recorded in grams, missing values, and a column that leaked the answer',
      'Balanced logistic regression on selected features beat random forest and gradient boosting in 5-fold cross-validation (ROC-AUC 0.817, PR-AUC 0.571)',
      'Alert threshold of 0.55 chosen from out-of-fold predictions with a cost model and a precision floor; on the test set it catches 174 of 247 late shipments, twice the baseline',
      'Posts the alert through a Slack incoming webhook: the top shipments to check, the reason for each, and a critical flag for scores of 0.85 or more',
    ],
    metrics: [
      { value: '2×', label: 'late shipments caught vs. baseline' },
      { value: '174', label: 'of 247 late test shipments caught' },
      { value: '0.838', label: 'ROC-AUC on the test set' },
    ],
    keyMetric: '2× more caught',
    stack: ['Python', 'scikit-learn', 'pandas', 'Slack webhooks', 'Jupyter'],
    repo: 'Software-Tools-and-Emerging',
    codeUrl: `${STE}/maplefreight-delay-prediction`,
    links: [],
    shots: [
      { src: `${STE_RAW}/maplefreight-delay-prediction/screenshots/slack_alert.png`, alt: 'The late-delivery alert as it appeared in the #dispatch-alerts Slack channel' },
    ],
    visual: 'alerts',
  },
  {
    id: 'uber-lyft',
    room: 'ml',
    title: 'Uber & Lyft Ride Price Prediction',
    subtitle: 'Regression on 693K Boston rides',
    date: 'March 2026',
    team: 'Team of 2, course project',
    summary:
      'Predicts the price of an Uber or Lyft ride in Boston from 693,071 ride records. After cleaning, EDA and feature engineering, four models were compared and the two ensembles tuned.',
    highlights: [
      'Removed duplicates and invalid rides, filled nulls and dropped price and distance outliers with the IQR rule (625,229 rows kept)',
      'Engineered time, rush-hour and night flags plus a surge × distance interaction, which became a top-five predictor',
      'Tuned Gradient Boosting reached R² 0.970 and RMSE $1.52 on the test set; 5-fold cross-validation confirmed it (R² 0.969 ± 0.0002)',
      'Tree ensembles beat linear regression by a wide margin (R² 0.97 against 0.50) because ride pricing is non-linear',
    ],
    metrics: [
      { value: '0.970', label: 'R² on the test set' },
      { value: '$1.52', label: 'RMSE' },
      { value: '693K', label: 'ride records' },
    ],
    myPart:
      'Data loading and inspection, data cleaning (missing values, datetime fixing, outlier removal), baseline models, and Random Forest modelling and hyperparameter tuning.',
    keyMetric: 'R² 0.97',
    stack: ['Python', 'pandas', 'scikit-learn', 'Gradient Boosting', 'Random Forest'],
    repo: 'uber-lyft-price-prediction',
    links: [{ kind: 'report', label: 'Read the report', href: `${GH}/uber-lyft-price-prediction/blob/main/docs/project_report.pdf` }],
    shots: [
      { src: `${RAW}/uber-lyft-price-prediction/main/images/predicted_vs_actual.png`, alt: 'Predicted against actual ride price for the tuned Gradient Boosting model' },
      { src: `${RAW}/uber-lyft-price-prediction/main/images/feature_importance.png`, alt: 'Feature importance of the tuned model' },
      { src: `${RAW}/uber-lyft-price-prediction/main/images/model_comparison.png`, alt: 'Model comparison by RMSE, MAE and R²' },
    ],
    visual: 'r2',
  },
  {
    id: 'retail-powerbi',
    room: 'data',
    title: 'Retail Sales Analytics Dashboard',
    subtitle: 'Power BI, DAX and a star schema',
    date: 'April 2026',
    team: 'Individual project',
    summary:
      'A four-page Power BI report analysing $17.33M in net sales across 55K orders (2021–2023) for a multi-channel retailer, built on a star-schema model with 14 DAX measures.',
    highlights: [
      'Star schema with Fact_Sales at the centre and four dimensions; DimDate is marked as the date table so prior-year and YoY measures work',
      '14 DAX measures in a dedicated measures table, covering margin, discount and refund rates, average order value and YoY growth',
      "Found that Delivery's refund rate (~4%) is about double In-Store's (~2%), and recommended an audit of the delivery channel",
      'Customers with no loyalty tier generate the most sales, so the report recommends a loyalty enrolment campaign at checkout',
    ],
    metrics: [
      { value: '$17.33M', label: 'net sales analysed' },
      { value: '40%', label: 'profit margin' },
      { value: '14', label: 'DAX measures' },
    ],
    keyMetric: '$17.3M analysed',
    stack: ['Power BI', 'DAX', 'Data modelling'],
    repo: 'retail-sales-powerbi-dashboard',
    links: [],
    shots: [
      { src: `${RAW}/retail-sales-powerbi-dashboard/main/images/01_executive_summary.png`, alt: 'Executive summary page: KPIs, sales trend and channel split' },
      { src: `${RAW}/retail-sales-powerbi-dashboard/main/images/02_customer_channel_insight.png`, alt: 'Customer and channel insight page' },
      { src: `${RAW}/retail-sales-powerbi-dashboard/main/images/03_star_schema_model.png`, alt: 'Star schema data model' },
    ],
    visual: 'kpis',
  },
  {
    id: 'airport-db',
    room: 'data',
    title: 'Airport & Food-Delivery Database Design',
    subtitle: 'SQL and NoSQL data modelling',
    date: 'Winter 2026',
    team: 'Team of 4, course project',
    summary:
      'Two designs: a relational schema for an airport management system, and FoodFleet, a document database for a food-delivery platform, implemented in MongoDB Atlas.',
    highlights: [
      'ER diagram and data dictionary for 17 tables, with composite keys such as Flight (flight_no, airline_code) and Gate (gate_no, terminal_id)',
      'Compared document and graph models for FoodFleet and chose MongoDB Atlas, keeping a graph database as a later option for recommendations',
      'Six collections with hybrid embedding and referencing: data read together is embedded, fast-growing delivery logs get their own collection',
      'Ten queries plus CRUD operations in mongosh, using filters, projections, sorting and a $group aggregation',
    ],
    metrics: [
      { value: '17', label: 'relational tables' },
      { value: '6', label: 'MongoDB collections' },
      { value: '10', label: 'queries plus CRUD' },
    ],
    keyMetric: '17 tables, 6 collections',
    stack: ['SQL', 'ER modelling', 'MongoDB Atlas', 'JSON'],
    repo: 'airport-food-delivery-database-design',
    links: [
      { kind: 'report', label: 'Airport design (PDF)', href: `${GH}/airport-food-delivery-database-design/blob/main/assignment1_airport_management_system.pdf` },
      { kind: 'report', label: 'FoodFleet design (PDF)', href: `${GH}/airport-food-delivery-database-design/blob/main/assignment2_foodfleet_nosql_design.pdf` },
    ],
    shots: [
      { src: `${RAW}/airport-food-delivery-database-design/main/airport_er_diagram.jpg`, alt: 'ER diagram of the airport management system' },
    ],
    visual: 'schema',
  },
]

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p]))
export const roomById = Object.fromEntries(rooms.map((r) => [r.id, r]))
export const repoUrl = (repo) => `${GH}/${repo}`
export const codeUrl = (p) => p.codeUrl ?? repoUrl(p.repo)

// Live GitHub details only apply to repositories owned by Krushal16.
export const liveRepo = (p, repos) =>
  p.privateRepo || !p.repo || p.codeUrl?.startsWith(SENTINEL) ? undefined : repos.byName[p.repo.toLowerCase()]

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
export const countWord = (n) => WORDS[n] ?? String(n)

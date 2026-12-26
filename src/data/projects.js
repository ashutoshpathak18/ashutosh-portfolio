/**
 * ============================================================================
 * PROJECTS (src/data/projects.js)
 * ============================================================================
 * HOW TO ADD OR UPDATE A PROJECT:
 * 1. Save your screenshot/preview image in: public/images/projects/my-project.jpg
 * 2. Edit or copy any project object inside the `projects` array below.
 * 3. Add `githubUrl` / `demoUrl` once public — leaving them "" gracefully shows
 *    "Repo Soon" / "Demo Soon" instead of broken links.
 */

export const projectCategories = [
  'All',
  'Machine Learning',
  'Generative AI',
  'Backend & Web',
];

export const projects = [
  {
    id: 'real-estate-price-prediction',
    title: 'Real Estate Price Predictor',
    category: 'Machine Learning',
    status: 'Completed',
    featured: true,
    image: '/images/projects/real-estate-prediction.jpg',
    imageAlt: 'Concept visual illustrating architectural contours and a regression curve',
    problemStatement:
      'Estimating house prices accurately from property features and historical housing data requires handling complex nonlinear relationships, scaling, and categorical attributes.',
    description:
      'A machine learning regression project that predicts house prices from property attributes and historical housing data, deployed through an interactive Streamlit web application.',
    highlights: [
      'Applied data preprocessing, feature engineering, encoding, scaling, and polynomial regression techniques',
      'Evaluated regression performance using R² Score and RMSE',
      'Deployed as a Streamlit-based web application for interactive price estimation',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    githubUrl: '', // TODO: Paste exact repository URL on github.com/ashutoshpathak18
    demoUrl: '', // TODO: Paste live Streamlit app URL if deployed publicly
    isPlaceholderLinks: true,
    timeline: 'Completed',
  },
  {
    id: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning',
    status: 'Completed',
    featured: true,
    image: '/images/projects/customer-churn.jpg',
    imageAlt: 'Concept visual illustrating classification decision curves for customer churn prediction',
    problemStatement:
      'Businesses need to identify customers likely to discontinue services based on demographic, subscription, payment, and usage patterns before attrition occurs.',
    description:
      'A supervised machine learning classification workflow that explores customer behavior data, compares classification algorithms, and evaluates predictive performance thoroughly.',
    highlights: [
      'Performed data preprocessing, exploratory data analysis (EDA), feature encoding, feature selection, and train-test splitting',
      'Implemented and compared Logistic Regression and Random Forest classifiers',
      'Evaluated models using Accuracy, Precision, Recall, F1-Score, Confusion Matrix, and ROC-AUC',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    githubUrl: '', // TODO: Paste exact repository URL on github.com/ashutoshpathak18
    demoUrl: '', // TODO: Paste live demo URL if deployed publicly
    isPlaceholderLinks: true,
    timeline: 'Completed',
  },
  {
    id: 'predictive-maintenance-rul',
    title: 'Predictive Maintenance & Remaining Useful Life Prediction',
    category: 'Machine Learning',
    status: 'In Development',
    featured: true,
    image: '/images/projects/predictive-maintenance.jpg',
    imageAlt: 'Concept visual illustrating sensor waveform analysis for predictive maintenance',
    problemStatement:
      'Unplanned equipment failures cause costly downtime and inefficient maintenance schedules when components are serviced too late or replaced too early.',
    description:
      'An end-to-end machine learning project focused on analyzing multivariate sensor signals to estimate the Remaining Useful Life (RUL) of industrial machinery before failure occurs.',
    highlights: [
      'Exploratory data analysis of sensor degradation trends using Pandas, NumPy, and Matplotlib',
      'Feature engineering and baseline regression modeling planned with Scikit-learn',
      'Metrics and final model benchmarks will be published once evaluation is complete',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
    githubUrl: '',
    demoUrl: '',
    isPlaceholderLinks: true,
    timeline: 'In Development',
  },
  {
    id: 'ai-rag-document-chatbot',
    title: 'AI-Powered RAG Document Chatbot',
    category: 'Generative AI',
    status: 'In Development',
    featured: true,
    image: '/images/projects/rag-chatbot.jpg',
    imageAlt: 'Concept visual illustrating document chunks flowing through a retrieval prism',
    problemStatement:
      'General-purpose language models can miss document-specific details or produce unsupported answers when queried about private notes, manuals, or academic PDFs.',
    description:
      'A Retrieval-Augmented Generation (RAG) assistant designed to ingest user documents, retrieve the most relevant passages, and generate grounded question-answer responses via a Python backend.',
    highlights: [
      'Document ingestion and chunking workflow structured around a Python API layer',
      'Designed to serve retrieval and chat endpoints through FastAPI',
      'Stack, embedding provider, and demo link will be updated as implementation matures',
    ],
    technologies: ['Python', 'FastAPI', 'Data Analysis', 'HTML'],
    githubUrl: '',
    demoUrl: '',
    isPlaceholderLinks: true,
    timeline: 'In Development',
  },
  {
    id: 'co-po-management-portal',
    title: 'CO-PO Management Portal',
    category: 'Backend & Web',
    status: 'In Development',
    featured: true,
    image: '/images/projects/co-po-portal.jpg',
    imageAlt: 'Concept visual illustrating structured Course Outcome and Program Outcome mapping matrix',
    problemStatement:
      'Tracking Course Outcomes (CO) and mapping them to Program Outcomes (PO) manually across spreadsheets is error-prone and time-consuming for academic departments.',
    description:
      'A web-based academic portal concept to organize course outcomes, manage structured CO–PO mapping records in a relational database, and streamline attainment reporting.',
    highlights: [
      'Relational schema design for courses, outcomes, and mapping matrices in MySQL / PostgreSQL',
      'RESTful backend architecture planned using Python (Flask / FastAPI) and SQL',
      'Role workflows and reporting views will be documented upon repository release',
    ],
    technologies: ['Python', 'Flask', 'SQL', 'MySQL', 'HTML', 'Git'],
    githubUrl: '',
    demoUrl: '',
    isPlaceholderLinks: true,
    timeline: 'In Development',
  },
];

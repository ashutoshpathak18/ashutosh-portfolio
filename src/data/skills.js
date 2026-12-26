/**
 * ============================================================================
 * TECHNICAL SKILLS (src/data/skills.js)
 * ============================================================================
 * HOW TO UPDATE:
 * - Verified skills sourced from your profile and uploaded resume.
 * - No fake percentage bars are used anywhere in the UI.
 * - Add or remove items inside any category's `items` array.
 */

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem-solving, querying, and scripting',
    icon: 'code',
    items: ['Python', 'C', 'C++', 'SQL', 'HTML'],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis & Libraries',
    subtitle: 'Data preprocessing, EDA, and visual exploration',
    icon: 'chart',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Data Analysis'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'End-to-end modeling, optimization, and evaluation',
    icon: 'brain',
    items: [
      'Data Preprocessing',
      'EDA',
      'Feature Engineering',
      'Supervised & Unsupervised Learning',
      'Ensemble Learning',
      'Cross-Validation',
      'Hyperparameter Tuning',
      'Model Training & Evaluation',
    ],
  },
  {
    id: 'backend',
    title: 'Frameworks & Deployment',
    subtitle: 'Python web APIs and interactive ML applications',
    icon: 'server',
    items: ['Streamlit', 'Flask', 'FastAPI'],
  },
  {
    id: 'databases-tools',
    title: 'Databases & Tools',
    subtitle: 'Relational storage, notebooks, and version control',
    icon: 'database',
    items: ['MySQL', 'PostgreSQL', 'Jupyter Notebook', 'Google Colab', 'VS Code', 'Git', 'GitHub'],
  },
];

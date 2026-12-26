/**
 * ============================================================================
 * PROFILE CONFIGURATION (src/data/profile.js)
 * ============================================================================
 * HOW TO UPDATE:
 * - Edit the text values below to update your name, title, bio, resume path,
 *   profile picture, location, email, phone, and contact form endpoint.
 * - No React component edits are needed!
 */

export const profile = {
  // Core Identity
  name: 'Ashutosh Pathak',
  shortName: 'AP',
  role: 'Aspiring AI/ML Engineer',
  tagline: 'Aspiring AI/ML Engineer | Python Developer',
  greeting: "Hi, I'm",
  location: 'Indore, Madhya Pradesh, India',
  availability: 'Open to AI/ML & Python Internships',

  // Hero concise introduction
  heroBio:
    'Computer Science undergraduate (2023–2027) at CDGI, RGPV University with hands-on experience in Python, SQL, and Machine Learning — focused on data preprocessing, EDA, feature engineering, model evaluation, and practical AI/ML applications.',

  // Profile image settings (stored in public/images/profile/ashutosh.jpg)
  avatar: {
    src: '/images/profile/ashutosh.jpg',
    alt: 'Portrait of Ashutosh Pathak',
    initials: 'AP',
    placeholderHint: 'Add your photo to public/images/profile/',
  },

  // Resume download settings (real PDF stored at public/resume.pdf)
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Ashutosh_Pathak_Resume.pdf',

  // About section content
  about: {
    lead:
      'I am a B.Tech Computer Science and Engineering undergraduate (2023–2027) at Chameli Devi Group of Institutions, Indore, building practical solutions with Python, SQL, and Machine Learning.',
    paragraphs: [
      'I have hands-on experience with data preprocessing, exploratory data analysis (EDA), feature engineering, model training, and evaluation using Scikit-learn, Pandas, and NumPy across both regression and classification workflows.',
      'Alongside my coursework and foundational understanding of Data Structures & Algorithms, I serve as Secretary of the IEEE Student Chapter at CDGI and led a 6-member team as Event Head for Citronics 2K25.',
    ],
    interests: [
      'Machine Learning',
      'Artificial Intelligence',
      'Data Science',
      'Data Analysis',
      'Deep Learning',
      'Generative AI',
      'Exploring Datasets',
      'Backend Development',
    ],
    languages: ['English', 'Hindi'],
    approach: [
      {
        title: 'Understand the Data First',
        description:
          'Begin with careful preprocessing, exploratory data analysis (EDA), feature encoding, and scaling before selecting a model.',
      },
      {
        title: 'Evaluate Rigorously',
        description:
          'Compare algorithms systematically using appropriate metrics — R² and RMSE for regression, Accuracy, Precision, Recall, F1, Confusion Matrix, and ROC-AUC for classification.',
      },
      {
        title: 'Build Usable Solutions',
        description:
          'Turn trained models and notebooks into interactive applications using Streamlit, Flask, or FastAPI backed by clean SQL data workflows.',
      },
    ],
  },

  // Contact configuration
  contact: {
    email: 'pathakashutosh679@gmail.com',
    secondaryEmail: 'ashutosh.pathak@cdgi.edu.in',
    phone: '+91 78050 72288',
    phoneHref: 'tel:+917805072288',
    isEmailPlaceholder: false,
    heading: "Let's connect and build something meaningful.",
    description:
      'Whether you want to discuss AI/ML projects, Data Science work, internship opportunities, or technical collaborations, feel free to reach out.',
    // Optional: paste your Formspree / Web3Forms endpoint URL to enable live sending
    formEndpoint: '',
  },

  // Metadata for dynamic hero quick-facts strip
  quickFacts: [
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Institution', value: 'CDGI, RGPV' },
    { label: 'Timeline', value: '2023 – 2027' },
    { label: 'Leadership', value: 'IEEE Secretary' },
  ],
};

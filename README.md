# Ashutosh Pathak — AI/ML Engineer Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

Designed with a **centralized content architecture** so you can update your profile, projects, skills, resume, photo, experience, education, leadership, certifications, and social links **without editing React components**.

---

## Project Folder Structure

```text
ashutosh-portfolio/
├── public/
│   ├── resume.pdf                       # Replace with your real PDF resume anytime
│   ├── favicon.svg                      # Site icon ("AP" monogram)
│   └── images/
│       ├── profile/                     # Drop your portrait photo here
│       └── projects/                    # Project thumbnail images & screenshots
│           ├── predictive-maintenance.jpg
│           ├── rag-chatbot.jpg
│           ├── real-estate-prediction.jpg
│           └── co-po-portal.jpg
├── src/
│   ├── assets/                          # Optional local asset folders
│   │   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   ├── components/                      # Reusable UI sections & components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Leadership.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── SectionHeader.jsx
│   ├── data/                            # ← EDIT THESE FILES TO UPDATE CONTENT
│   │   ├── profile.js
│   │   ├── socialLinks.js
│   │   ├── skills.js
│   │   ├── projects.js
│   │   ├── experience.js
│   │   ├── education.js
│   │   ├── leadership.js
│   │   └── certifications.js
│   ├── styles/
│   │   └── globals.css                  # Design tokens & dark theme styles
│   ├── App.jsx
│   └── main.jsx
├── index.html                           # SEO title, metadata, and fonts
├── package.json
├── vite.config.js                   # Configured with base: '/ashutosh-portfolio/'
└── .github/
    └── workflows/
        └── deploy.yml               # GitHub Actions workflow for GitHub Pages
```

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## How to Update Your Portfolio (Beginner-Friendly Guide)

You only need to edit files inside `src/data/` and `public/`.

### 1. Update Personal Details & Bio
Edit `src/data/profile.js`:
- Name, role, tagline, location, availability badge
- Hero introduction & About paragraphs
- Interests & engineering approach cards
- Email address (set `isEmailPlaceholder: false` after updating!)
- Optional `contact.formEndpoint` (see Contact Form Setup below)

### 2. Change Your Profile Picture
1. Save your photo inside `public/images/profile/`, e.g. `public/images/profile/ashutosh.jpg`.
2. Open `src/data/profile.js` and set:
   ```js
   avatar: {
     src: '/images/profile/ashutosh.jpg',
     alt: 'Portrait of Ashutosh Pathak',
     initials: 'AP',
     placeholderHint: 'Add your photo to public/images/profile/',
   },
   ```
3. Leave `src: ''` to show the minimalist **AP** monogram placeholder frame.

### 3. Replace Your Resume
1. Save your latest resume PDF as `public/resume.pdf` (overwrite the placeholder file).
2. All **Download Resume** buttons across the Navbar and Hero automatically serve the new PDF.

### 4. Add or Update a Project
1. Save your project screenshot (16:9 recommended) in `public/images/projects/my-project.jpg`.
2. Open `src/data/projects.js` and add a new object inside the `projects` array:
   ```js
   {
     id: 'my-new-project',
     title: 'My New Project Title',
     category: 'Machine Learning', // Must match one of projectCategories (or add a new one)
     status: 'Completed', // "In Development" | "Completed" | "Prototype"
     featured: true,
     image: '/images/projects/my-project.jpg',
     imageAlt: 'Screenshot of My New Project',
     problemStatement: 'Clear description of the problem solved.',
     description: 'Concise overview of how the project works.',
     highlights: [
       'Verified implementation detail #1',
       'Verified evaluation metric or outcome #2',
     ],
     technologies: ['Python', 'Scikit-learn', 'FastAPI'],
     githubUrl: 'https://github.com/your-username/my-new-project',
     demoUrl: 'https://your-demo-url.com', // Leave "" if no live demo exists
     isPlaceholderLinks: false,
     timeline: 'Jan 2027 – Mar 2027',
   }
   ```
3. Leave `githubUrl` or `demoUrl` empty (`""`) for unfinished projects — the card automatically displays **Repo Soon** / **Demo Soon** instead of broken links.

### 5. Update Social Links
Edit `src/data/socialLinks.js`:
- Replace GitHub, LinkedIn, and Email URLs with your real links.
- Update the `handle` text shown on the Contact card.
- Set `isPlaceholder: false`.

### 6. Modify Skills
Edit `src/data/skills.js`:
- Add or remove skills inside each category's `items` array.
- Only include skills you genuinely know — the portfolio intentionally avoids fake percentage bars.

### 7. Add Verified Experience
Edit `src/data/experience.js`:
- Uncomment and copy the template object into the `experiences` array.
- As soon as at least one verified entry is added, the placeholder card is replaced automatically by your experience timeline.

### 8. Update Education, Leadership & Certifications
- **Education:** `src/data/education.js` (optional verified CGPA field included)
- **Leadership & Achievements:** `src/data/leadership.js` (update IEEE Secretary tenure dates & add verified honors)
- **Certifications:** `src/data/certifications.js` (add earned certificates with issuer, date, and public verification link)

### 9. Enable Live Contact Form Submissions (Optional)
By default, the contact form validates user input locally and clearly explains that no backend service is configured (offering a pre-filled `mailto:` draft button instead of falsely claiming an email was sent).

To make it submit live without building a backend:
1. Create a free form on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
2. Copy your form endpoint URL.
3. Paste it into `contact.formEndpoint` inside `src/data/profile.js`.

---

## Deploying to GitHub Pages (GitHub Actions)

This repository is pre-configured for **GitHub Pages only** using **GitHub Actions** (`base: '/ashutosh-portfolio/'` in `vite.config.js`).

### 1. Push your code to GitHub
Create a new public repository named **`ashutosh-portfolio`** under your GitHub account (`ashutoshpathak18`), then run inside this project folder:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/ashutoshpathak18/ashutosh-portfolio.git
git push -u origin main
```

### 2. Enable GitHub Pages
1. Open your repository on GitHub: `https://github.com/ashutoshpathak18/ashutosh-portfolio`
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (NOT "Deploy from a branch").
4. If the workflow did not trigger before enabling Pages, open the **Actions** tab → select **Deploy Portfolio to GitHub Pages** → click **Run workflow**.

Once the workflow finishes with a green checkmark, your site will be available at:
`https://ashutoshpathak18.github.io/ashutosh-portfolio/`

### 3. Publishing Future Updates
Every time you update `src/data/*`, `public/resume.pdf`, or images in `public/images/`:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Actions automatically rebuilds `dist/` and deploys the updated site to GitHub Pages.

> **Important:** If you name your GitHub repository something other than `ashutosh-portfolio`, update `base: '/<your-repo-name>/'` in `vite.config.js` to match. All static assets inside `public/` are resolved dynamically through `src/utils/assetPath.js` (`withBasePath`).

---

## Data Integrity Note

This portfolio intentionally contains **no fabricated internships, project metrics, dates, awards, or certifications**. Placeholder items are clearly labeled until you replace them with verified details.

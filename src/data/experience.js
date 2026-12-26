/**
 * ============================================================================
 * EXPERIENCE (src/data/experience.js)
 * ============================================================================
 * HOW TO UPDATE:
 * - Add ONLY verified internships, freelance work, or professional experience.
 * - Do NOT invent dates, company names, metrics, or responsibilities.
 * - When you add your first verified entry below, the UI automatically replaces
 *   the editable placeholder card with your real experience timeline.
 *
 * EXAMPLE ENTRY TEMPLATE (copy into `experiences` array when ready):
 * {
 *   id: 'company-role-year',
 *   role: 'AI/ML Intern',
 *   organization: 'Company Name',
 *   location: 'City / Remote',
 *   duration: 'Month YYYY – Month YYYY',
 *   type: 'Internship',
 *   responsibilities: [
 *     'Verified responsibility #1 describing what you built or analyzed.',
 *     'Verified responsibility #2 with real context.',
 *   ],
 *   technologies: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI'],
 * }
 */

export const experiences = [
  // Add verified internships or professional roles here.
];

// Displayed cleanly when `experiences` is empty so nothing is fabricated.
export const experiencePlaceholder = {
  title: 'Verified Experience Coming Soon',
  subtitle: 'Currently seeking AI/ML Engineering & Python Developer internships',
  description:
    'This section is intentionally kept free of fabricated roles or dates. Once verified internships, research assistantships, or industry projects are completed, they can be added directly in src/data/experience.js.',
  lookingFor: [
    'AI / ML Internships',
    'Data Science Roles',
    'Python Backend Internships (Flask / FastAPI)',
  ],
};

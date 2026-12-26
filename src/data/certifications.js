/**
 * ============================================================================
 * CERTIFICATIONS (src/data/certifications.js)
 * ============================================================================
 * HOW TO UPDATE:
 * - Add ONLY verified certifications with real provider, date, and credential link.
 * - Leave `credentialUrl` as "" if a certificate does not have a public URL.
 *
 * EXAMPLE ENTRY TEMPLATE (copy into `certifications` array when ready):
 * {
 *   id: 'cert-ml-specialization',
 *   title: 'Certificate Title',
 *   provider: 'Coursera / NPTEL / AWS / DeepLearning.AI',
 *   date: 'Month YYYY',
 *   credentialId: '', // Optional
 *   credentialUrl: 'https://...', // Optional public verification link
 * }
 */

export const certifications = [
  // Add verified certifications here.
];

export const certificationsPlaceholder = {
  title: 'Verified Certifications',
  description:
    'No certifications are pre-filled so everything on this site stays accurate. Add your earned certificates (provider, title, date, and verification link) in src/data/certifications.js.',
};

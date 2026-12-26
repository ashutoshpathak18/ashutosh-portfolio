/**
 * ============================================================================
 * LEADERSHIP & ACHIEVEMENTS (src/data/leadership.js)
 * ============================================================================
 * HOW TO UPDATE:
 * - Verified roles sourced directly from your uploaded resume.
 * - Add additional verified awards, hackathons, or publications as earned.
 */

export const leadershipRoles = [
  {
    id: 'ieee-secretary-cdgi',
    role: 'Secretary',
    organization: 'IEEE Student Chapter, CDGI',
    location: 'Indore, Madhya Pradesh',
    duration: 'Chameli Devi Group of Institutions',
    isDurationPlaceholder: false,
    summary:
      'Executive committee role supporting chapter governance, student engagement, and technical activities.',
    responsibilities: [
      'Coordinated student chapter activities, managing documentation, team communication, event planning, and execution.',
      'Collaborated with faculty and student teams to organize technical and professional development activities.',
    ],
    visible: true,
  },
  {
    id: 'citronics-2k25-event-head',
    role: 'Event Head',
    organization: 'Citronics 2K25',
    location: 'Indore, Madhya Pradesh',
    duration: '2025',
    isDurationPlaceholder: false,
    summary:
      'Led end-to-end planning and on-ground execution for an on-spot technical event.',
    responsibilities: [
      'Led a 6-member team in planning and executing an on-spot technical event.',
      'Managed event operations, participant coordination, and on-ground execution to ensure smooth event delivery.',
    ],
    visible: true,
  },
];

// Add ONLY verified honors, hackathon wins, or publications below.
export const achievements = [];

export const achievementsPlaceholder = {
  title: 'Additional Verified Achievements',
  description:
    'Honors, hackathon results, and publications can be added anytime inside src/data/leadership.js without editing any components.',
};

/**
 * Course Catalog (Illustrative Demo Data)
 * -----------------------------------------------------------------------------
 * Replace durations, batch schedules, and curriculum bullets with the client's
 * active academic programs.
 */

export const courseCategories = [
  { id: 'all', label: 'All Programs' },
  { id: 'entrance', label: 'JEE & NEET' },
  { id: 'boards', label: 'Boards & Foundation' },
  { id: 'competitive', label: 'Competitive Exams' },
];

export const coursesData = [
  {
    id: 'jee-preparation',
    title: 'JEE Preparation',
    category: 'entrance',
    iconName: 'Atom',
    targetAudience: 'Class 11, Class 12 & Repeaters',
    duration: '12 or 24 Months (Illustrative)',
    description:
      'Intensive Physics, Chemistry, and Mathematics mentoring crafted for JEE Main and JEE Advanced problem-solving depth.',
    highlights: [
      'Multi-concept numerical drills & NTA pattern mock tests',
      'Synchronized Class 11–12 board syllabus alignment',
      'Dedicated error-log analysis after every test series',
    ],
  },
  {
    id: 'neet-preparation',
    title: 'NEET Preparation',
    category: 'entrance',
    iconName: 'Stethoscope',
    targetAudience: 'Class 11, Class 12 & Drop-Year',
    duration: '12 or 24 Months (Illustrative)',
    description:
      'Line-by-line NCERT mastery for Biology paired with concept clarity and speed training in Physics and Chemistry.',
    highlights: [
      'High-yield NCERT diagram & assertion-reason modules',
      'Timed 200-minute OMR simulation assessments',
      'Weekly Biology retention & revision clinics',
    ],
  },
  {
    id: 'foundation-courses',
    title: 'Foundation Courses',
    category: 'boards',
    iconName: 'Compass',
    targetAudience: 'Classes 8, 9 & 10',
    duration: '1 Academic Year (Illustrative)',
    description:
      'Early analytical thinking in Mathematics and Science that strengthens school performance while building Olympiad readiness.',
    highlights: [
      'Curiosity-driven concept building without rote burden',
      'Logical reasoning & quantitative aptitude worksheets',
      'Smooth transition preparation for senior secondary streams',
    ],
  },
  {
    id: 'class-10-boards',
    title: 'Class 10 Board Preparation',
    category: 'boards',
    iconName: 'BookOpenCheck',
    targetAudience: 'CBSE, ICSE & State Board Class 10',
    duration: '10 Months (Illustrative)',
    description:
      'Focused Mathematics, Science, and Social Studies preparation engineered for structured answer presentation and full syllabus revision.',
    highlights: [
      'Step-marking rubric guidance & sample paper evaluation',
      'Chapter-end subjective + MCQ practice sheets',
      'Pre-board test cycles with personalised paper review',
    ],
  },
  {
    id: 'class-12-boards',
    title: 'Class 12 Board Preparation',
    category: 'boards',
    iconName: 'GraduationCap',
    targetAudience: 'Science & Commerce Class 12',
    duration: '10–12 Months (Illustrative)',
    description:
      'Comprehensive board exam preparation balancing derivations, case-study questions, practicals guidance, and revision schedules.',
    highlights: [
      'Board-pattern descriptive writing & presentation clinics',
      'Full syllabus mock exams modeled on latest blueprints',
      'Targeted score-improvement plans for key subjects',
    ],
  },
  {
    id: 'competitive-exams',
    title: 'Competitive Exam Preparation',
    category: 'competitive',
    iconName: 'Target',
    targetAudience: 'CUET, MHT-CET, NDA & Olympiads',
    duration: '4 to 9 Months (Illustrative)',
    description:
      'Targeted speed, accuracy, and domain-subject coaching for university entrance tests, state CETs, and scholarship examinations.',
    highlights: [
      'Domain-specific MCQ speed and elimination strategies',
      'Computer-based test (CBT) practice environment',
      'General aptitude, reasoning, and current affairs capsules',
    ],
  },
];

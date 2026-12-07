export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  status: string;
  highlights: string[];
  coursework: string[];
  achievements?: string[];
}

export const EDUCATION_JOURNEY: EducationEntry[] = [
  {
    id: 'mba-business-analytics',
    degree: 'MBA — Business Analytics',
    institution: 'Lovely Professional University',
    location: 'Jalandhar, Punjab, India',
    duration: '2026 – 2028',
    status: 'Current Graduate Program',
    highlights: [
      'Pursuing graduate specialization in quantitative decision-making, predictive analytics, and business intelligence.',
      'Applying statistical modeling, SQL, Python, and visualization workflows to real-world commercial case studies.',
    ],
    coursework: [
      'Business Analytics',
      'Statistics',
      'Business Intelligence',
      'Marketing Analytics',
      'Financial Analytics',
      'Operations Analytics',
    ],
  },
  {
    id: 'bba-degree',
    degree: 'Bachelor of Business Administration (BBA)',
    institution: 'JK College of Jammu',
    location: 'Jammu & Kashmir, India',
    duration: '2022 – 2025',
    status: 'Completed Undergraduate Degree',
    highlights: [
      'Built strong foundations in business administration, management principles, finance, and marketing strategy.',
      'Developed structured analytical problem-solving and data-driven presentation skills prior to pursuing an MBA.',
    ],
    coursework: [
      'Business Management',
      'Managerial Economics',
      'Financial & Cost Accounting',
      'Marketing Management',
      'Quantitative Techniques',
    ],
  },
  {
    id: 'class-12th',
    degree: 'Senior Secondary (Class XII) — PCM',
    institution: 'Billawar Public School',
    location: 'Billawar, Kathua, Jammu & Kashmir, India',
    duration: '2021 – 2022',
    status: '81% Aggregate',
    highlights: [
      'Completed Senior Secondary education with 81% aggregate in the Science (PCM) stream.',
      'Core subjects: Physics, Chemistry, Mathematics (PCM), English, and Physical Education.',
    ],
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Physical Education'],
  },
  {
    id: 'class-10th',
    degree: 'Secondary School (Class X)',
    institution: 'Billawar Public School',
    location: 'Billawar, Kathua, Jammu & Kashmir, India',
    duration: '2019 – 2020',
    status: '80% Aggregate',
    highlights: [
      'Completed Secondary School certification with 80% overall aggregate.',
    ],
    coursework: ['Mathematics', 'Science', 'Social Science', 'English'],
  },
];

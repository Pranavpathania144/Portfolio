export interface SkillGroup {
  id: string;
  title: string;
  highlight: string;
  description: string;
  iconName: 'bar-chart' | 'layout-dashboard' | 'briefcase' | 'wrench';
  levelLabel: string;
  skills: string[];
}

export interface LearningSkillItem {
  skill: string;
  focusArea: string;
  application: string;
}

export const SKILL_CATEGORIES: SkillGroup[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    highlight: 'Analytics',
    description: 'Turning raw operational records into validated statistical findings.',
    iconName: 'bar-chart',
    levelLabel: 'Core Focus',
    skills: ['Excel', 'Data Cleaning', 'Statistical Analysis'],
  },
  {
    id: 'bi-visualization',
    title: 'Business Intelligence & Visualization',
    highlight: 'Visualization',
    description: 'Designing executive dashboards and clear KPI reporting frameworks.',
    iconName: 'layout-dashboard',
    levelLabel: 'Applied Daily',
    skills: [
      'Power BI',
      'Tableau',
      'Data Visualization',
      'Dashboard Development',
      'KPI Reporting',
    ],
  },
  {
    id: 'business-strategy',
    title: 'Business & Strategy',
    highlight: 'Strategy',
    description: 'Connecting quantitative outputs to commercial growth and profitability.',
    iconName: 'briefcase',
    levelLabel: 'MBA Specialization',
    skills: [
      'Business Analysis',
      'Strategic Thinking',
      'Market Research',
      'Business Intelligence',
      'Decision Making',
      'Problem Solving',
    ],
  },
  {
    id: 'technical-tools',
    title: 'Technical & Tools',
    highlight: 'Tools',
    description: 'Reproducible modeling workflows, quantitative libraries, and version control.',
    iconName: 'wrench',
    levelLabel: 'Workflow Stack',
    skills: ['NumPy', 'Scikit-learn', 'Git', 'Google Sheets'],
  },
];

export const CURRENTLY_LEARNING: LearningSkillItem[] = [
  {
    skill: 'Python',
    focusArea: 'Analytical Programming',
    application: 'Automating data preparation and quantitative workflows',
  },
  {
    skill: 'SQL',
    focusArea: 'Database Querying',
    application: 'Extracting, filtering, and aggregating relational datasets',
  },
  {
    skill: 'Exploratory Data Analysis',
    focusArea: 'Statistical Discovery',
    application: 'Uncovering trends, outliers, and variable relationships',
  },
  {
    skill: 'Jupyter Notebook',
    focusArea: 'Interactive Notebooks',
    application: 'Documenting reproducible code, charts, and findings',
  },
  {
    skill: 'Pandas',
    focusArea: 'Data Manipulation',
    application: 'Cleaning, reshaping, and summarizing structured DataFrames',
  },
];

export type CertificateCategory =
  | 'All'
  | 'Data Analytics'
  | 'Power BI & Tableau'
  | 'Python & SQL'
  | 'AI & Data Science';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  duration?: string;
  category: Exclude<CertificateCategory, 'All'>;
  skills: string[];
  credentialId: string;
  image: string;
  summary: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    id: 'advanced-tableau-desktop',
    title: 'Advanced Tableau Desktop',
    issuer: 'LinkedIn Learning',
    date: 'Dec 04, 2026',
    duration: '10 hours 58 minutes',
    category: 'Power BI & Tableau',
    skills: ['Tableau', 'Data Visualization', 'Dashboard Creation'],
    credentialId: 'fd1521bb6833d4d0649d99ddb1631156fe710886f27e354e5fafa9529ad583c9',
    image: '/assets/aistudio/certificate_5d34f9c2.png',
    summary:
      'Advanced Tableau Desktop coursework covering interactive executive dashboards, calculated fields, level-of-detail expressions, and enterprise business analytics.',
  },
  {
    id: 'complete-guide-power-bi-microsoft-press',
    title: 'Complete Guide to Power BI for Data Analysts by Microsoft Press',
    issuer: 'LinkedIn Learning · Microsoft Press',
    date: 'Nov 29, 2026',
    duration: '8 hours 33 minutes',
    category: 'Power BI & Tableau',
    skills: ['Data Analysis', 'Microsoft Power BI'],
    credentialId: 'c4fab18e50a12d4de9b5d0821529cb835a70e896f8aba1b911b15e5299f595e8',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.25.00_PM_3f87a2ad.jpeg',
    summary:
      'In-depth training on preparing, modeling, analyzing, and visualizing business datasets using Power BI for data analysts.',
  },
  {
    id: 'generative-ai-data-analysis-science',
    title: 'Complete Guide to Generative AI for Data Analysis and Data Science',
    issuer: 'LinkedIn Learning',
    date: 'Nov 26, 2026',
    duration: '10 hours 21 minutes',
    category: 'AI & Data Science',
    skills: ['AI for Data Scientists', 'Artificial Intelligence (AI)', 'Generative AI'],
    credentialId: '4b890bef9ff0b6d9503459d9eec78440d7b5638eb815294388be54dbaca656e3',
    image: '/assets/aistudio/one_d8c94676.jpeg',
    summary:
      'Applied workflows integrating Generative AI into exploratory data analysis, automated insight generation, and modern data science pipelines.',
  },
  {
    id: 'data-analysis-python-pandas',
    title: 'Data Analysis with Python and Pandas',
    issuer: 'LinkedIn Learning',
    date: 'Nov 25, 2026',
    duration: '13 hours 32 minutes',
    category: 'Python & SQL',
    skills: ['Data Analysis', 'Pandas (Software)', 'Python (Programming Language)'],
    credentialId: '13d18ee018a5ffb1426853203bdb4714521bc955e6cde4db3ab0f57b40af0df1',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.27.12_PM_59a5215e.jpeg',
    summary:
      'Comprehensive hands-on coursework covering DataFrames, data cleaning, aggregation, reshaping, and exploratory analysis in Python and Pandas.',
  },
  {
    id: 'mastering-bi-dax-power-bi-excel',
    title: 'Mastering Business Intelligence with DAX, Power BI, and Excel by Microsoft Press',
    issuer: 'LinkedIn Learning · Microsoft Press',
    date: 'Oct 12, 2026',
    duration: '10 hours 2 minutes',
    category: 'Power BI & Tableau',
    skills: ['Business Intelligence (BI)', 'Microsoft Power BI', 'Microsoft Excel'],
    credentialId: 'c91e7ab15a3ca115275e0a7d434488f504e196a23f04e4f0c1f5ad9dc8fa9c10',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.25.00_PM__2__3380c003.jpeg',
    summary:
      'Advanced business intelligence modeling combining DAX formulas, Power BI semantic models, and Excel analytics.',
  },
  {
    id: 'learning-data-analytics-nasba-cpe',
    title: 'Learning Data Analytics: 1 Foundations (NASBA CPE Accredited)',
    issuer: 'LinkedIn Learning · NASBA QAS',
    date: 'Oct 12, 2026',
    duration: '6.40 CPE Credits',
    category: 'Data Analytics',
    skills: ['Data Analytics', 'Statistics'],
    credentialId: 'd50c4b7a91903999bca9c1a5a033a6263103380bc778bd9468eb9f5ae3b01d23',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.25.00_PM__1__7fa7e8e8.jpeg',
    summary:
      'Continuing Professional Education (CPE) accredited certificate under NASBA Registry ID #140940 in the Field of Study: Statistics.',
  },
  {
    id: 'learning-data-analytics-foundations',
    title: 'Learning Data Analytics: 1 Foundations',
    issuer: 'LinkedIn Learning',
    date: 'Oct 12, 2026',
    duration: '3 hours 29 minutes',
    category: 'Data Analytics',
    skills: ['Data Analytics'],
    credentialId: '25f17a88a8b752d292ad5ce8d12c693c8cd19ad40cd071d41c4d8fcfcd8ed702',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.27.06_PM_ce5bcc82.jpeg',
    summary:
      'Core foundations in analytical thinking, data literacy, business question framing, and structured decision workflows.',
  },
  {
    id: 'mysql-for-data-analytics',
    title: 'MySQL for Data Analytics',
    issuer: 'LinkedIn Learning',
    date: 'Sep 30, 2026',
    duration: '9 hours 36 minutes',
    category: 'Python & SQL',
    skills: ['Databases', 'Data Analytics', 'MySQL'],
    credentialId: 'd66aee06dbfbe3998f01228a628d503b3b705827effc77c418336cc4a1cbe2ff',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.25.01_PM_ac357aae.jpeg',
    summary:
      'Relational database querying, joins, aggregations, subqueries, and analytical reporting using MySQL.',
  },
  {
    id: 'power-bi-essential-training',
    title: 'Power BI Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'Sep 26, 2026',
    duration: '3 hours 34 minutes',
    category: 'Power BI & Tableau',
    skills: ['Business Intelligence (BI)', 'Microsoft Power BI'],
    credentialId: 'e707dc5da61c28ba159a4c76620c3aff9ecd04d2be474b2e255a48c2c07b9d7b',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_10.25.00_PM__3__08a29e57.jpeg',
    summary:
      'End-to-end Power BI report creation from connecting raw sources and shaping queries to publishing interactive dashboards.',
  },
];

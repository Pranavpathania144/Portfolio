export type ProjectCategory = 'All' | 'Business Intelligence';

export interface ProjectImage {
  src: string;
  title: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  outcome: string;
  metricValue: string;
  metricLabel: string;
  visualType: 'dashboard';
  image: string;
  images: ProjectImage[];
  githubUrl?: string;
  demoUrl?: string;
  problemStatement: string;
  methodology: string[];
  keyInsights: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'global-superstore-tableau',
    title: 'Global SuperStore - Sales and Business Performance Analysis',
    category: 'Business Intelligence',
    description:
      'Built an interactive multi-view Tableau workbook and executive dashboard on the Global SuperStore dataset to evaluate market-wise sales, category profitability, top-performing products, customer rankings, and order processing efficiency across five global regions.',
    technologies: [
      'Tableau',
      'Data Visualization',
      'Dashboard Creation',
      'Calculated Fields',
      'KPI Analysis',
    ],
    outcome:
      'Analyzed $12.64M in total sales and $1.47M in total profit across 5 global markets, pinpointing Europe as the highest-margin region and Technology as the leading profit driver.',
    metricValue: '$12.64M Sales',
    metricLabel: '$1.47M Total Profit',
    visualType: 'dashboard',
    image: '/assets/aistudio/2ND_PIC_d516c6ce.jpeg',
    images: [
      {
        src: '/assets/aistudio/2ND_PIC_d516c6ce.jpeg',
        title: 'Sales & Profit Executive Dashboard',
        caption:
          'Unified Tableau dashboard bringing together Top 5 Products by Profit & Sales, Market-wise Sales, Category-wise Sales, and Category-wise Profit.',
      },
      {
        src: '/assets/aistudio/1_PIC_9307db47.jpeg',
        title: 'Market-wise Sales Breakdown',
        caption:
          'Regional sales comparison across Asia Pacific ($4.04M), Europe ($3.29M), USCA ($2.36M), LATAM ($2.16M), and Africa ($784K).',
      },
      {
        src: '/assets/aistudio/3RD_PIC_674188ad.jpeg',
        title: 'Sales vs. Profit Comparison',
        caption:
          'Cross-market profitability view contrasting total profit ($1.47M) against revenue volume to surface margin efficiency.',
      },
    ],
    githubUrl: 'https://github.com/Pranavpathania144',
    problemStatement:
      'Retail leadership needed unified visibility into regional sales concentration, product-level profitability, and category margin performance across global markets to prioritize inventory, pricing, and regional expansion.',
    methodology: [
      'Connected and structured the Global SuperStore Orders dataset in Tableau across geographic hierarchies (Country, State, City), product categories, and customer segments.',
      'Created dedicated analytical worksheets covering Market-wise Sales, Sales vs. Profit, Category-wise Sales & Profit, Top 5 Products & Customers, Bottom 5 Countries, and Order Processing Time.',
      'Designed an executive Sales and Profit Tableau dashboard integrating interactive visual comparisons, color-encoded profit scales, and synchronized category drill-downs.',
    ],
    keyInsights: [
      'Asia Pacific led global revenue at $4,042,658, while Europe achieved the highest total profit ($449,552) with a stronger profit-to-sales margin.',
      'Technology generated the largest share of both sales ($4,744,557) and profit ($663,779), whereas Furniture lagged in profitability ($285,083) despite $4.11M in sales.',
      'Flagship smartphones (Apple, Cisco, Motorola, Nokia) drove top product revenue, while Canon copiers delivered the highest single-product profit ($25,200).',
    ],
  },
];

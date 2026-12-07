import { motion, useReducedMotion } from 'motion/react';
import { BarChart3, CheckCircle2, Compass, Lightbulb, LineChart } from 'lucide-react';

const ABOUT_POINTS = [
  {
    lead: 'MBA in Business Analytics Candidate',
    detail:
      'Currently pursuing my MBA in Business Analytics at Lovely Professional University (2026–2028) after completing my BBA from JK College of Jammu.',
  },
  {
    lead: 'Data-to-Decision Focus',
    detail:
      'Passionate about bridging raw operational datasets and executive strategy through data analysis, business intelligence, and predictive analytics.',
  },
  {
    lead: 'Hands-On Analytical Toolkit',
    detail:
      'Building strong practical fluency as an MBA fresher in Python, Pandas, MySQL, Microsoft Power BI, Tableau, DAX, and Excel—focused on data cleaning, exploratory analysis, and interactive dashboard creation using Tableau and Power BI.',
  },
  {
    lead: 'Commercial Problem Solving',
    detail:
      'Focused on diagnosing customer churn, forecasting demand, and framing measurable insights that help teams drive revenue growth and operational clarity.',
  },
];

const HIGHLIGHTS = [
  {
    title: 'Data-Driven Decision Making',
    description:
      'Anchoring commercial recommendations in empirical hypothesis testing and clean evidence.',
    icon: BarChart3,
  },
  {
    title: 'Business Intelligence',
    description:
      'Translating fragmented tables into crisp executive KPIs and interactive dashboards using Tableau and Power BI.',
    icon: LineChart,
  },
  {
    title: 'Analytical Problem Solving',
    description:
      'Decomposing ambiguous operational bottlenecks into measurable variables and drivers.',
    icon: Lightbulb,
  },
  {
    title: 'Strategic Thinking',
    description:
      'Connecting statistical models directly to revenue growth, margin, and customer retention.',
    icon: Compass,
  },
];

export default function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white dark:bg-[#131D2E] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        <div className="space-y-10">
          {/* Expanded About Me Heading */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3 max-w-[780px]"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#0B2545] dark:text-[#F8FAFC]">
              About <span className="text-[#0EA5A4] dark:text-[#5EEAD4]">Me</span>
            </h2>
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#0EA5A4] dark:text-[#5EEAD4] leading-snug">
              Curious Mind. Analytical Approach. Business Impact.
            </p>
          </motion.div>

          {/* Structured Bullet Points */}
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_POINTS.map((point, idx) => (
              <motion.li
                key={point.lead}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex items-start gap-3.5 p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] text-base leading-relaxed text-[#64748B] dark:text-[#94A3B8]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0EA5A4] dark:text-[#5EEAD4] shrink-0 mt-1" />
                <span>
                  <strong className="font-semibold text-[#102A43] dark:text-[#F8FAFC]">
                    {point.lead}:{' '}
                  </strong>
                  {point.detail}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* 4 Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="p-6 rounded-xl bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#A7F3D0]/45 dark:bg-[#14B8A6]/15 text-[#0B2545] dark:text-[#5EEAD4] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#102A43] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

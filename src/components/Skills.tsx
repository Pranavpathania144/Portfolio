import { motion, useReducedMotion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { CURRENTLY_LEARNING, SKILL_CATEGORIES } from '../data/skills';
import SectionHeading from './SectionHeading';
import SkillCategory from './SkillCategory';

export default function Skills() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="Analytical & Business Toolkit"
          highlight="Business Toolkit"
          subtitle="Structured capabilities across quantitative analysis, business intelligence, commercial strategy, and reproducible tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => (
            <SkillCategory key={group.id} group={group} index={idx} />
          ))}
        </div>

        {/* Currently Learning Table */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="rounded-2xl bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] overflow-hidden"
        >
          <div className="p-6 border-b border-[#E2E8F0] dark:border-[#25354A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#A7F3D0]/45 dark:bg-[#14B8A6]/15 text-[#0B2545] dark:text-[#5EEAD4] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                  Currently <span className="text-[#0EA5A4] dark:text-[#5EEAD4]">Learning</span>
                </h3>
                <p className="mt-0.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                  Core programming, querying, and exploratory tools currently in active hands-on study.
                </p>
              </div>
            </div>

            <span className="text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4] shrink-0">
              Active Focus
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-[#1B293B] border-b border-[#E2E8F0] dark:border-[#25354A] text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  <th scope="col" className="py-3.5 px-6">
                    Skill / Tool
                  </th>
                  <th scope="col" className="py-3.5 px-6">
                    Focus Area
                  </th>
                  <th scope="col" className="py-3.5 px-6 hidden sm:table-cell">
                    Practical Application
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#25354A] text-sm">
                {CURRENTLY_LEARNING.map((item) => (
                  <tr
                    key={item.skill}
                    className="hover:bg-[#F8FAFC]/80 dark:hover:bg-[#1B293B]/60 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-semibold text-[#0B2545] dark:text-[#F8FAFC] whitespace-nowrap">
                      {item.skill}
                    </td>
                    <td className="py-3.5 px-6 font-medium text-[#0EA5A4] dark:text-[#5EEAD4]">
                      {item.focusArea}
                    </td>
                    <td className="py-3.5 px-6 text-[#64748B] dark:text-[#94A3B8] hidden sm:table-cell">
                      {item.application}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/experience';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const prefersReduced = useReducedMotion();

  if (EXPERIENCE_DATA.length === 0) {
    return null;
  }

  return (
    <section
      id="experience"
      className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          eyebrow="Work & Internships"
          title="Professional Experience"
          subtitle="Applying analytical methods, BI reporting, and structured problem-solving in real organizational settings."
        />

        <div className="space-y-6">
          {EXPERIENCE_DATA.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-2xl bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] p-6 sm:p-7 space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
                    <Briefcase className="w-4 h-4" />
                    <span>{item.company}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                    {item.role}
                  </h3>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 text-xs text-[#64748B] dark:text-[#94A3B8] shrink-0">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#0EA5A4] dark:text-[#5EEAD4]" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0EA5A4] dark:text-[#5EEAD4]" />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-[#102A43] dark:text-[#F8FAFC] mb-2">
                    Responsibilities
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                    {item.responsibilities.map((r, i) => (
                      <li key={i}>• {r}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-[#102A43] dark:text-[#F8FAFC] mb-2">
                    Key Contributions
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                    {item.contributions.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#25354A] text-xs text-[#64748B] dark:text-[#94A3B8]">
                Tools &amp; Stack:{' '}
                <span className="font-medium text-[#102A43] dark:text-[#F8FAFC]">
                  {item.tools.join(' · ')}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

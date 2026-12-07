import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { EDUCATION_JOURNEY } from '../data/education';
import SectionHeading from './SectionHeading';

export default function Education() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="py-16 md:py-24 bg-white dark:bg-[#131D2E] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <SectionHeading
          eyebrow="Academic Background"
          title="My Education Journey"
          highlight="Education Journey"
          subtitle="Chronological academic foundation bridging undergraduate analytical training with graduate business analytics."
        />

        {/* Responsive Timeline */}
        <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-[#E2E8F0] dark:before:bg-[#25354A]">
          {EDUCATION_JOURNEY.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[28px] top-6 w-5 h-5 rounded-full bg-white dark:bg-[#131D2E] border-2 border-[#0EA5A4] dark:border-[#14B8A6] flex items-center justify-center"
              >
                <span className="w-2 h-2 rounded-full bg-[#0EA5A4] dark:bg-[#5EEAD4]" />
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] p-6 sm:p-7 space-y-4">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
                      <GraduationCap className="w-4 h-4" />
                      <span>{entry.status}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                      {entry.degree}
                    </h3>
                    <p className="text-sm font-semibold text-[#13315C] dark:text-[#CBD5E1]">
                      {entry.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 text-xs text-[#64748B] dark:text-[#94A3B8] shrink-0">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#0EA5A4] dark:text-[#5EEAD4]" />
                      {entry.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0EA5A4] dark:text-[#5EEAD4]" />
                      {entry.location}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                  {entry.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>

                {/* Relevant Coursework */}
                <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#25354A] space-y-2">
                  <div className="text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC]">
                    Relevant Coursework &amp; Focus Areas
                  </div>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
                    {entry.coursework.join(' · ')}
                  </p>

                  {entry.achievements && entry.achievements.length > 0 && (
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8] pt-1">
                      Achievements: {entry.achievements.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

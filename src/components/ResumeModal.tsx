import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { EDUCATION_JOURNEY } from '../data/education';
import { EXPERIENCE_DATA } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#131D2E] rounded-2xl border border-[#E2E8F0] dark:border-[#25354A] shadow-2xl text-[#102A43] dark:text-[#F8FAFC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#131D2E]/95 backdrop-blur-xs border-b border-[#E2E8F0] dark:border-[#25354A]">
          <span className="text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
            Resume Preview · Pranav Pathania
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0B2545] dark:bg-[#14B8A6] text-white dark:text-[#0B1220] hover:bg-[#13315C] dark:hover:bg-[#5EEAD4] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              aria-label="Close resume preview"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document */}
        <div id="printable-resume" className="p-6 sm:p-10 space-y-7">
          <div className="border-b border-[#E2E8F0] dark:border-[#25354A] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 id="resume-modal-title" className="font-display text-3xl font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC]">
                Pranav Pathania
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-1">
                MBA — Business Analytics · Data Analysis, BI Dashboards &amp; Predictive Modeling
              </p>
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] sm:text-right space-y-0.5">
              <div>pranavpathania144@gmail.com</div>
              <div>linkedin.com/in/pranav-pathania-97a40025a</div>
              <div>github.com/Pranavpathania144</div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4] dark:text-[#5EEAD4] mb-3">
              Education
            </h3>
            <div className="space-y-3">
              {EDUCATION_JOURNEY.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <div>
                    <div className="font-semibold text-sm">{edu.degree}</div>
                    <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">{edu.institution}</div>
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#94A3B8] sm:text-right tabular-nums">
                    {edu.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          {EXPERIENCE_DATA.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4] dark:text-[#5EEAD4] mb-3">
                Experience
              </h3>
              <div className="space-y-3">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="font-semibold text-sm">
                        {exp.role} — {exp.company}
                      </span>
                      <span className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                      {exp.contributions[0] ?? exp.responsibilities[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4] dark:text-[#5EEAD4] mb-3">
              Featured Analytics Projects
            </h3>
            <div className="space-y-3">
              {PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold text-sm">{p.title}</span>
                    <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {p.technologies.slice(0, 3).join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">{p.outcome}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4] dark:text-[#5EEAD4] mb-3">
              Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {SKILL_CATEGORIES.map((group) => (
                <div key={group.id} className="border-t border-[#E2E8F0] dark:border-[#25354A] pt-2">
                  <span className="font-semibold">{group.title}: </span>
                  <span className="text-[#64748B] dark:text-[#94A3B8]">{group.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

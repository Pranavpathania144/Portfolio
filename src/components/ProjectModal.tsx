import { useEffect, useState } from 'react';
import { Github, X, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const gallery =
    project.images.length > 0
      ? project.images
      : [{ src: project.image, title: project.title, caption: '' }];
  const activeImage = gallery[activeIdx] ?? gallery[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#131D2E]/95 backdrop-blur-xs border-b border-[#E2E8F0] dark:border-[#25354A]">
          <span className="text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
            {project.category} · {project.metricValue} ({project.metricLabel})
          </span>
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2
              id="project-modal-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545] dark:text-[#F8FAFC]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Interactive Screenshot Gallery */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#25354A] bg-[#F8FAFC] dark:bg-[#0B1220] p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC]">
                {activeImage.title}
              </span>
              {gallery.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project screenshot"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                    {activeIdx + 1} / {gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project screenshot"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E]">
              <img
                src={activeImage.src}
                alt={`${project.title} — ${activeImage.title}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            {activeImage.caption && (
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {activeImage.caption}
              </p>
            )}

            {gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {gallery.map((item, i) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`rounded-md overflow-hidden border transition-all cursor-pointer ${
                      i === activeIdx
                        ? 'border-[#0EA5A4] dark:border-[#5EEAD4] ring-2 ring-[#0EA5A4]/25'
                        : 'border-[#E2E8F0] dark:border-[#25354A] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[16/9] object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Outcome Highlight */}
          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A]">
            <div className="text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4] mb-1">
              Business Outcome
            </div>
            <p className="text-sm font-medium text-[#102A43] dark:text-[#F8FAFC]">
              {project.outcome}
            </p>
          </div>

          {/* Problem & Methodology */}
          <div className="space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B2545] dark:text-[#F8FAFC] mb-1.5">
                Business Challenge
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#0B2545] dark:text-[#F8FAFC] mb-2">
                Analytical Methodology
              </h3>
              <ul className="space-y-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                {project.methodology.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#0EA5A4] dark:text-[#5EEAD4] tabular-nums">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#0B2545] dark:text-[#F8FAFC] mb-2">
                Key Insights
              </h3>
              <ul className="space-y-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                {project.keyInsights.map((insight, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0EA5A4] dark:text-[#5EEAD4] shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies */}
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#25354A] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Stack:{' '}
              <span className="font-medium text-[#102A43] dark:text-[#F8FAFC]">
                {project.technologies.join(' · ')}
              </span>
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Profile</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

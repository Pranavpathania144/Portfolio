import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, BarChart3, CheckCircle2, Github, Images } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  onViewProject: (project: Project) => void;
}

export default function ProjectCard({ project, index, onViewProject }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const gallery = project.images.length > 0 ? project.images : [{ src: project.image, title: project.title, caption: '' }];
  const currentImage = gallery[activeImageIdx] ?? gallery[0];

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] rounded-2xl overflow-hidden shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left/Top: Interactive Tableau Screenshot Showcase */}
        <div className="lg:col-span-7 p-4 sm:p-6 bg-[#F8FAFC] dark:bg-[#0B1220] border-b lg:border-b-0 lg:border-r border-[#E2E8F0] dark:border-[#25354A] flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
                <Images className="w-4 h-4" />
                <span>{currentImage.title}</span>
              </span>
              <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                {activeImageIdx + 1} / {gallery.length}
              </span>
            </div>

            {/* Active Screenshot */}
            <button
              type="button"
              onClick={() => onViewProject(project)}
              aria-label={`Open full view for ${currentImage.title}`}
              className="group relative block w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
            >
              {!failedImages[activeImageIdx] ? (
                <img
                  src={currentImage.src}
                  alt={`${project.title} — ${currentImage.title}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeImageIdx]: true }))
                  }
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <BarChart3 className="w-8 h-8 text-[#0EA5A4] mb-2" />
                  <p className="font-display text-sm font-semibold text-[#0B2545] dark:text-[#F8FAFC]">
                    {currentImage.title}
                  </p>
                </div>
              )}
            </button>

            {currentImage.caption && (
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                {currentImage.caption}
              </p>
            )}
          </div>

          {/* Thumbnail Switcher for All 3 Uploaded Project Pics */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {gallery.map((item, idx) => {
              const isActive = idx === activeImageIdx;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`Preview ${item.title}`}
                  aria-pressed={isActive}
                  className={`group rounded-lg overflow-hidden border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] ${
                    isActive
                      ? 'border-[#0EA5A4] dark:border-[#5EEAD4] ring-2 ring-[#0EA5A4]/25 dark:ring-[#5EEAD4]/25'
                      : 'border-[#E2E8F0] dark:border-[#25354A] opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[16/9] w-full bg-white dark:bg-[#131D2E] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="px-2 py-1.5 bg-white dark:bg-[#131D2E] border-t border-[#E2E8F0] dark:border-[#25354A]">
                    <p className="text-[11px] font-medium text-[#102A43] dark:text-[#F8FAFC] truncate">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right/Bottom: Project Details & Insights */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4] dark:text-[#5EEAD4]">
                {project.category} · Tableau
              </span>
              <span className="text-xs font-semibold text-[#0B2545] dark:text-[#F8FAFC] tabular-nums">
                {project.metricValue} · {project.metricLabel}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight leading-snug text-[#0B2545] dark:text-[#F8FAFC]">
              {project.title}
            </h3>

            <p className="text-sm sm:text-[15px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              {project.description}
            </p>

            {/* Key Findings Preview */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#102A43] dark:text-[#CBD5E1]">
                Key Findings
              </div>
              <ul className="space-y-2">
                {project.keyInsights.map((insight, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0EA5A4] dark:text-[#5EEAD4] shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Tools:{' '}
              <span className="font-medium text-[#102A43] dark:text-[#F8FAFC]">
                {project.technologies.join(' · ')}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-5 border-t border-[#E2E8F0] dark:border-[#25354A] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onViewProject(project)}
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#0B2545] hover:bg-[#13315C] dark:bg-[#14B8A6] dark:hover:bg-[#5EEAD4] text-white dark:text-[#0B1220] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
            >
              <span>View Full Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="View Pranav Pathania on GitHub"
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] dark:hover:border-[#5EEAD4] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

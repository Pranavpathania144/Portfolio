import { motion, useReducedMotion } from 'motion/react';
import { BarChart3, Briefcase, LayoutDashboard, Wrench } from 'lucide-react';
import { SkillGroup } from '../data/skills';
import { renderHighlightedText } from './SectionHeading';

interface SkillCategoryProps {
  group: SkillGroup;
  index: number;
}

const ICONS = {
  'bar-chart': BarChart3,
  'layout-dashboard': LayoutDashboard,
  briefcase: Briefcase,
  wrench: Wrench,
};

export default function SkillCategory({ group, index }: SkillCategoryProps) {
  const prefersReduced = useReducedMotion();
  const Icon = ICONS[group.iconName];

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="p-6 rounded-2xl bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#A7F3D0]/45 dark:bg-[#14B8A6]/15 text-[#0B2545] dark:text-[#5EEAD4] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
            {group.levelLabel}
          </span>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-[#0B2545] dark:text-[#F8FAFC]">
            {renderHighlightedText(group.title, group.highlight)}
          </h3>
          <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
            {group.description}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#E2E8F0] dark:border-[#25354A]">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="text-sm font-medium text-[#102A43] dark:text-[#F8FAFC] py-1 px-2.5 rounded-md bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] truncate"
          >
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

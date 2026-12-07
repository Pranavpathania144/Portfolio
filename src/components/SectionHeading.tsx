import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function renderHighlightedText(text: string, highlight?: string) {
  if (!highlight) return text;
  const idx = text.indexOf(highlight);
  if (idx === -1) return text;

  const before = text.slice(0, idx);
  const after = text.slice(idx + highlight.length);

  return (
    <>
      {before}
      <span className="text-[#0EA5A4] dark:text-[#5EEAD4]">{highlight}</span>
      {after}
    </>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}
    >
      {eyebrow && (
        <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0EA5A4] dark:text-[#5EEAD4] mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43] dark:text-[#F8FAFC]">
        {renderHighlightedText(title, highlight)}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

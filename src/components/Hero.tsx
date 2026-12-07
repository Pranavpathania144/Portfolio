import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="pt-10 pb-16 md:pt-16 md:pb-24 border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Side: Name, Animated Colored Tags, Description, CTAs, Social Links */}
          <div className="lg:col-span-7 space-y-6">
            {/* Name with distinct first name & surname styling */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08]">
              <span className="text-[#0B2545] dark:text-[#F8FAFC]">Pranav </span>
              <span className="relative inline-block font-semibold italic text-[#0EA5A4] dark:text-[#5EEAD4]">
                Pathania
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-full rounded-full bg-[#0EA5A4]/70 dark:bg-[#5EEAD4]/70 mt-1"
                />
              </span>
            </h1>

            {/* Colored Tags appearing one by one with a 2s span */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-display text-xs sm:text-sm font-bold tracking-[0.14em] uppercase">
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-[#0EA5A4] dark:text-[#5EEAD4]"
              >
                MBA STUDENT
              </motion.span>

              <motion.span
                aria-hidden="true"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 1.85, ease: 'easeOut' }}
                className="text-[#94A3B8] dark:text-[#475569] font-normal select-none"
              >
                |
              </motion.span>

              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2, ease: [0.16, 1, 0.3, 1] }}
                className="text-[#0284C7] dark:text-[#38BDF8]"
              >
                BUSINESS ANALYST
              </motion.span>
            </div>

            {/* Short Description */}
            <p className="text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-[#94A3B8] max-w-[60ch]">
              I am Pranav Pathania, a MBA Student, currently pursuing my MBA in Business Analyst from Lovely Professional University. I transform data into actionable insights that help businesses make smarter decisions, optimize performance, and uncover growth opportunities.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#certificates"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-[#0B2545] hover:bg-[#13315C] dark:bg-[#14B8A6] dark:hover:bg-[#5EEAD4] text-white dark:text-[#0B1220] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
              >
                <Award className="w-4 h-4 shrink-0" />
                <span>View Certificates</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] dark:hover:border-[#5EEAD4] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
              >
                <span>Contact me</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Social Media Links: LinkedIn, GitHub, Email */}
            <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
              <a
                href="https://www.linkedin.com/in/pranav-pathania-97a40025a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 py-1 hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-sm"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/Pranavpathania144"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 py-1 hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-sm"
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
              </a>

              <a
                href="mailto:pranavpathania144@gmail.com"
                aria-label="Send email to pranavpathania144@gmail.com"
                className="inline-flex items-center gap-2 py-1 hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-sm"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Side: Portrait Picture */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[400px] lg:max-w-[420px] rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E] p-2.5 shadow-sm">
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#F8FAFC] dark:bg-[#0B1220]">
                {!imgError ? (
                  <img
                    src="/assets/aistudio/pranav_04903702.jpeg"
                    alt="Pranav Pathania — MBA Business Analytics Student"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="block w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-between p-8">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4] dark:text-[#5EEAD4]">
                      MBA Business Analytics
                    </span>
                    <div>
                      <p className="font-display text-2xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                        Pranav Pathania
                      </p>
                      <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-1">
                        Lovely Professional University
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

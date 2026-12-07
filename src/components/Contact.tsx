import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import ContactForm from './ContactForm';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'pranavpathania144@gmail.com';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-white dark:bg-[#131D2E] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's Turn Ideas into Insights."
            highlight="Insights."
            subtitle="I'm always open to opportunities, collaborations, internships, and conversations around analytics, business strategy, and data-driven innovation."
          />

          <div className="space-y-4 pt-6 border-t border-[#E2E8F0] dark:border-[#25354A]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#102A43] dark:text-[#F8FAFC] hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0EA5A4] dark:text-[#5EEAD4]" />
                <span>{emailAddress}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#0EA5A4]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="https://www.linkedin.com/in/pranav-pathania-97a40025a"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/Pranavpathania144"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

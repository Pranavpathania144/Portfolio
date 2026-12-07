import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F8FAFC] dark:bg-[#0B1220] py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E2E8F0] dark:border-[#25354A]">
          <div>
            <div className="font-display text-lg font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              Pranav Pathania
            </div>
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-1">
              Turning insights into impact.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
            <a href="#home" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              Projects
            </a>
            <a href="#certificates" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              Certificates
            </a>
            <a href="#skills" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              Skills
            </a>
            <a href="#education" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              Education
            </a>
            <a href="#contact" className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <div>
            © {new Date().getFullYear()} Pranav Pathania · MBA Business Analytics
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.linkedin.com/in/pranav-pathania-97a40025a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/Pranavpathania144"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="mailto:pranavpathania144@gmail.com"
              aria-label="Email"
              className="hover:text-[#0EA5A4] dark:hover:text-[#5EEAD4] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1 font-semibold text-[#0B2545] dark:text-[#5EEAD4] hover:text-[#0EA5A4] transition-colors ml-2"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

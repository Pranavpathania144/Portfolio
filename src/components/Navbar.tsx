import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#25354A] shadow-xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-sm"
        >
          Pranav Pathania
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-sm ${
                  isActive
                    ? 'text-[#0EA5A4] dark:text-[#5EEAD4] font-semibold underline decoration-2'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0B2545] dark:hover:text-[#F8FAFC] hover:underline decoration-[#0EA5A4]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions: Theme Toggle + Resume Download */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0B2545] hover:bg-[#13315C] dark:bg-[#14B8A6] dark:hover:bg-[#5EEAD4] text-white dark:text-[#0B1220] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#0B1220] px-6 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-sm font-medium border-b border-[#E2E8F0] dark:border-[#25354A] last:border-b-0 ${
                    isActive
                      ? 'text-[#0EA5A4] dark:text-[#5EEAD4] font-semibold'
                      : 'text-[#102A43] dark:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#0B2545] dark:bg-[#14B8A6] text-white dark:text-[#0B1220] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>View &amp; Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

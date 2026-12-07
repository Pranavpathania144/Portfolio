import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#131D2E] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] dark:hover:border-[#5EEAD4] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#5EEAD4]" />
      ) : (
        <Moon className="w-4 h-4 text-[#0B2545]" />
      )}
    </button>
  );
}

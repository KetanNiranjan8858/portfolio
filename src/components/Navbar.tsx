import { Command, Compass, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  charcoalMode: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'skills', label: 'Atlas & GATE', href: '#skills' },
  { id: 'about', label: 'Field Notes', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({
  onOpenCommandPalette,
  charcoalMode,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('work');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(progress);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur-md dark:border-paper/15 dark:bg-charcoal/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-bold tracking-[0.14em] text-ink dark:text-paper"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-ink bg-crimson font-mono text-xs font-semibold text-paper transition-transform group-hover:-translate-y-0.5 dark:border-paper/30">
            <Compass className="h-4 w-4" />
          </span>
          <span>{PROFILE.shortName}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'border-b-2 border-crimson font-semibold text-crimson'
                    : 'text-ink-muted hover:text-ink dark:text-paper/70 dark:hover:text-paper'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 border border-ink/20 bg-paper-card px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink dark:border-paper/20 dark:bg-charcoal-card dark:text-paper dark:hover:border-paper"
            aria-label="Toggle Graph Paper Light or Charcoal theme"
            title={charcoalMode ? 'Switch to Graph Paper Light' : 'Switch to Graph Paper Charcoal'}
          >
            {charcoalMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-ochre" />
                <span className="hidden sm:inline">Paper</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-crimson" />
                <span className="hidden sm:inline">Charcoal</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 border border-ink/20 bg-paper-card px-2.5 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-crimson dark:border-paper/20 dark:bg-charcoal-card dark:text-paper"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-crimson" />
            <span className="hidden sm:inline">Index</span>
            <kbd className="border border-ink/15 bg-paper px-1 text-[10px] text-ink-muted dark:border-paper/15 dark:bg-charcoal dark:text-paper/70">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-ink/20 bg-paper-card p-2 text-ink md:hidden dark:border-paper/20 dark:bg-charcoal-card dark:text-paper"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="h-[2px] w-full bg-ink/10 dark:bg-paper/10">
        <div
          className="h-full bg-crimson transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {mobileOpen && (
        <div className="border-t border-ink/15 bg-paper px-4 py-4 md:hidden dark:border-paper/15 dark:bg-charcoal">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 font-mono text-xs uppercase tracking-wider ${
                  activeSection === link.id
                    ? 'border-l-2 border-crimson bg-paper-card font-semibold text-crimson dark:bg-charcoal-card'
                    : 'text-ink-muted hover:text-ink dark:text-paper/75 dark:hover:text-paper'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

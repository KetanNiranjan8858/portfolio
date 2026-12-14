import { ArrowUpRight, Check, Copy, FolderGit2, Layers, Mail, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS, Project } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onInspectProject: (project: Project) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
  icon: 'nav' | 'project' | 'link' | 'copy';
}

export function CommandPalette({ open, onClose, onInspectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const items: CommandItem[] = useMemo(
    () => [
      ...PROJECTS.map((project) => ({
        id: `inspect-${project.id}`,
        group: 'Dispatches & Case Studies',
        label: `Inspect ${project.name} Architecture`,
        hint: project.index,
        icon: 'project' as const,
        action: () => {
          onClose();
          onInspectProject(project);
        },
      })),
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Jump to Featured Work',
        hint: '#work',
        icon: 'nav',
        action: () => {
          onClose();
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Jump to Technical Atlas & GATE',
        hint: '#skills',
        icon: 'nav',
        action: () => {
          onClose();
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Jump to Field Notes & Mindset',
        hint: '#about',
        icon: 'nav',
        action: () => {
          onClose();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'copy-email',
        group: 'Connect',
        label: copied ? 'Email Copied to Clipboard' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'open-github',
        group: 'External Links',
        label: `GitHub (@${PROFILE.githubHandle})`,
        hint: 'github.com',
        icon: 'link',
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'External Links',
        label: 'LinkedIn Profile',
        hint: 'linkedin.com',
        icon: 'link',
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-leetcode',
        group: 'External Links',
        label: `LeetCode (@${PROFILE.leetcodeHandle})`,
        hint: 'leetcode.com',
        icon: 'link',
        action: () => {
          window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copied, onClose, onInspectProject],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-charcoal/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation index"
    >
      <div
        className="w-full max-w-xl overflow-hidden border border-ink bg-paper-card shadow-2xl dark:border-paper/25 dark:bg-charcoal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-ink/15 px-4 py-3 dark:border-paper/15">
          <Search className="h-4 w-4 text-crimson" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dispatches, sections, or actions..."
            className="w-full bg-transparent font-mono text-sm text-ink placeholder-ink-muted outline-none dark:text-paper dark:placeholder-paper/45"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-ink-muted hover:text-ink dark:text-paper/60 dark:hover:text-paper"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-ink-muted dark:text-paper/55">
              No matching index entries.
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors hover:bg-paper dark:hover:bg-charcoal"
                  >
                    <span className="flex items-center gap-3">
                      {item.icon === 'project' && <Layers className="h-4 w-4 text-crimson" />}
                      {item.icon === 'nav' && <FolderGit2 className="h-4 w-4 text-ochre" />}
                      {item.icon === 'copy' &&
                        (copied ? (
                          <Check className="h-4 w-4 text-sage" />
                        ) : (
                          <Copy className="h-4 w-4 text-ink-muted dark:text-paper/60" />
                        ))}
                      {item.icon === 'link' && (
                        <Mail className="h-4 w-4 text-ink-muted dark:text-paper/60" />
                      )}
                      <span>
                        <span className="block text-sm font-medium text-ink dark:text-paper">
                          {item.label}
                        </span>
                        <span className="block font-mono text-[11px] text-ink-muted dark:text-paper/55">
                          {item.group}
                        </span>
                      </span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-ink-muted dark:text-paper/55">
                      {item.hint}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

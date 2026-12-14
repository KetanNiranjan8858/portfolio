import { Compass } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SKILL_GROUPS, SkillGroup, SkillItem } from '../data/portfolio';

const DOMAIN_TABS: { id: 'all' | SkillGroup['id']; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'languages', label: 'Languages & DSA' },
  { id: 'ml', label: 'ML & Libraries' },
  { id: 'fullstack', label: 'Full-Stack & Tools' },
  { id: 'gate', label: 'GATE 2026 Core' },
];

export function SkillsSection() {
  const [activeDomain, setActiveDomain] = useState<'all' | SkillGroup['id']>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILL_GROUPS[0].items[0]);

  const visibleGroups = useMemo(() => {
    if (activeDomain === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === activeDomain);
  }, [activeDomain]);

  return (
    <section id="skills" className="border-b border-ink/15 py-20 sm:py-24 dark:border-paper/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
              02 / Technical Atlas &amp; GATE Core
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-paper">
              Tools paired with{' '}
              <span className="font-serif italic font-normal text-crimson">
                theoretical depth.
              </span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1 border border-ink/20 bg-paper-card p-1 dark:border-paper/20 dark:bg-charcoal-card"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {DOMAIN_TABS.map((tab) => {
              const isActive = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveDomain(tab.id);
                    const nextGroup =
                      tab.id === 'all'
                        ? SKILL_GROUPS[0]
                        : SKILL_GROUPS.find((g) => g.id === tab.id);
                    if (nextGroup?.items[0]) setSelectedSkill(nextGroup.items[0]);
                  }}
                  className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-ink text-paper dark:bg-crimson dark:text-paper'
                      : 'text-ink-muted hover:text-ink dark:text-paper/65 dark:hover:text-paper'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-3 border-l-4 border-crimson bg-paper-card p-4 shadow-sm sm:flex-row sm:items-center dark:bg-charcoal-card">
          <div className="flex items-start gap-3">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-crimson">
                {selectedSkill.name}
              </span>
              <span className="text-xs text-ink-muted dark:text-paper/50">—</span>
              <span className="text-xs font-medium text-ink dark:text-paper/90">
                {selectedSkill.detail}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            {selectedSkill.usedIn.map((tag) => (
              <span
                key={tag}
                className="border border-ink/20 bg-paper px-2 py-0.5 font-mono text-[10px] font-medium text-ink dark:border-paper/20 dark:bg-charcoal dark:text-paper/85"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-6 ${visibleGroups.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'}`}
        >
          {visibleGroups.map((group) => (
            <div
              key={group.index}
              className="border border-ink/20 bg-paper-card p-6 dark:border-paper/20 dark:bg-charcoal-card"
            >
              <div className="flex items-baseline justify-between border-b border-ink/15 pb-4 dark:border-paper/15">
                <div>
                  <span className="font-mono text-xs font-semibold text-crimson">
                    SEC. {group.index}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-ink dark:text-paper">
                    {group.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-muted dark:text-paper/60">
                    {group.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted dark:text-paper/50">
                  Click tile
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {group.items.map((skill) => {
                  const isSelected = selectedSkill.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`border p-3.5 text-left transition-all ${
                        isSelected
                          ? 'border-crimson bg-crimson/10 dark:bg-crimson/15'
                          : 'border-ink/15 bg-paper hover:border-ink/40 dark:border-paper/15 dark:bg-charcoal dark:hover:border-paper/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-xs font-bold text-ink dark:text-paper">
                          {skill.name}
                        </p>
                        {isSelected && <span className="h-2 w-2 rounded-full bg-crimson" />}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted dark:text-paper/70">
                        {skill.context}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

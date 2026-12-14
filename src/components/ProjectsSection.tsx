import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  PlusCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROFILE, PROJECTS, Project } from '../data/portfolio';

interface ProjectsSectionProps {
  onInspectProject: (project: Project) => void;
}

const FILTERS = [
  { id: 'all', label: 'All Dispatches' },
  { id: 'ml', label: 'ML & Python' },
  { id: 'ai', label: 'AI & Gemini' },
  { id: 'commerce', label: 'E-Commerce' },
  { id: 'backend', label: 'Node & MySQL' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [selectedLayers, setSelectedLayers] = useState<Record<string, number>>({
    'edumind-ai': 0,
    'smart-ai-hub': 0,
    'ammu-foods': 0,
  });

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    if (activeFilter === 'ml') {
      return PROJECTS.filter((p) =>
        p.stack.some((s) => {
          const lower = s.toLowerCase();
          return lower.includes('python') || lower.includes('streamlit');
        }),
      );
    }
    if (activeFilter === 'ai') {
      return PROJECTS.filter((p) =>
        p.stack.some((s) => s.toLowerCase().includes('gemini')),
      );
    }
    if (activeFilter === 'commerce') {
      return PROJECTS.filter((p) => p.category.toLowerCase().includes('e-commerce'));
    }
    return PROJECTS.filter((p) =>
      p.stack.some((s) => {
        const lower = s.toLowerCase();
        return lower.includes('node') || lower.includes('mysql') || lower.includes('express');
      }),
    );
  }, [activeFilter]);

  return (
    <section id="work" className="border-b border-ink/15 py-20 sm:py-24 dark:border-paper/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
              01 / Featured Dispatches
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-paper">
              Systems built for{' '}
              <span className="font-serif italic font-normal text-crimson">
                real-world constraints.
              </span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1 border border-ink/20 bg-paper-card p-1 dark:border-paper/20 dark:bg-charcoal-card"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-ink text-paper dark:bg-crimson dark:text-paper'
                      : 'text-ink-muted hover:text-ink dark:text-paper/65 dark:hover:text-paper'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-10">
          {filteredProjects.map((project) => {
            const activeLayerIdx = selectedLayers[project.id] ?? 0;
            const activeLayer = project.architecture[activeLayerIdx] ?? project.architecture[0];

            return (
              <article
                key={project.id}
                className="group relative border border-ink bg-paper-card shadow-[6px_6px_0px_0px_rgba(23,23,21,0.9)] transition-transform hover:-translate-y-0.5 dark:border-paper/25 dark:bg-charcoal-card dark:shadow-[6px_6px_0px_0px_rgba(200,75,49,0.45)]"
              >
                <div className="flex items-center justify-between border-b border-ink/15 bg-paper px-6 py-2.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted dark:border-paper/15 dark:bg-charcoal dark:text-paper/65">
                  <span className="font-semibold text-crimson">{project.index}</span>
                  <span>{project.category}</span>
                </div>

                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <h3 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-paper">
                        {project.name}
                      </h3>
                      <p className="mt-2 font-serif text-xl italic text-ink/85 dark:text-paper/85">
                        {project.tagline}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-paper/75">
                        {project.summary}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[11px] text-ink dark:border-paper/20 dark:bg-charcoal dark:text-paper/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-5 dark:border-paper/15">
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="inline-flex items-center gap-2 border border-crimson bg-crimson px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-ink hover:border-ink dark:hover:bg-paper dark:hover:text-charcoal"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Inspect Architecture</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-emerald-500 dark:border-paper/25 dark:bg-charcoal dark:text-paper dark:hover:border-emerald-400"
                        >
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                          </span>
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-ink/20 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink-muted transition-colors hover:border-ink hover:text-ink dark:border-paper/20 dark:text-paper/70 dark:hover:border-paper dark:hover:text-paper"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border border-ink/20 bg-paper p-5 lg:col-span-5 dark:border-paper/20 dark:bg-charcoal">
                    <div>
                      <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-paper/65">
                        <span className="flex items-center gap-1.5 font-semibold text-ink dark:text-paper">
                          <Cpu className="h-3.5 w-3.5 text-crimson" />
                          System Blueprint
                        </span>
                        <span className="text-[10px]">Select layer</span>
                      </div>

                      <div className="space-y-2">
                        {project.architecture.map((node, idx) => {
                          const isSelected = idx === activeLayerIdx;
                          return (
                            <button
                              key={node.layer}
                              type="button"
                              onClick={() =>
                                setSelectedLayers((prev) => ({ ...prev, [project.id]: idx }))
                              }
                              className={`w-full border px-3.5 py-2.5 text-left transition-all ${
                                isSelected
                                  ? 'border-crimson bg-crimson/10 dark:bg-crimson/15'
                                  : 'border-ink/15 bg-paper-card hover:border-ink/40 dark:border-paper/15 dark:bg-charcoal-card dark:hover:border-paper/35'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] font-semibold text-crimson">
                                  {node.layer}
                                </span>
                                {isSelected && (
                                  <span className="h-2 w-2 rounded-full bg-crimson" />
                                )}
                              </div>
                              <p className="mt-0.5 text-xs font-semibold text-ink dark:text-paper">
                                {node.title}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {activeLayer && (
                        <div className="mt-3 border-l-2 border-crimson bg-paper-card p-3 dark:bg-charcoal-card">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-crimson">
                            Layer Annotation
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-muted dark:text-paper/80">
                            {activeLayer.detail}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2 border-t border-ink/15 pt-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 dark:border-paper/15">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="border border-ink/10 bg-paper-card px-2.5 py-2 dark:border-paper/10 dark:bg-charcoal-card"
                        >
                          <span className="block font-mono text-[10px] uppercase tracking-wide text-ink-muted dark:text-paper/55">
                            {metric.label}
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px] font-semibold text-ink dark:text-paper">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="flex flex-col items-start justify-between gap-4 border border-dashed border-ink/35 bg-paper-card/70 p-6 sm:flex-row sm:items-center dark:border-paper/30 dark:bg-charcoal-card/70">
            <div className="flex items-start gap-3.5">
              <PlusCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink dark:text-paper">
                  Upcoming ML &amp; Systems Dispatches
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted dark:text-paper/75">
                  Additional Machine Learning notebooks and academic experiments live on GitHub and
                  are being curated into this dossier.
                </p>
              </div>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 border border-ink bg-paper px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:bg-crimson hover:border-crimson hover:text-paper dark:border-paper/30 dark:bg-charcoal dark:text-paper dark:hover:bg-crimson dark:hover:border-crimson"
            >
              <span>Explore @{PROFILE.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

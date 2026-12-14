import { CheckCircle2, ExternalLink, Github, Layers, Play, Square, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Project } from '../data/portfolio';

interface ArchitectureModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  const [activeLayer, setActiveLayer] = useState(0);
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    setActiveLayer(0);
    setSimulating(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  useEffect(() => {
    if (!simulating || !project) return;
    const timer = window.setInterval(() => {
      setActiveLayer((prev) => {
        const next = prev + 1;
        if (next >= project.architecture.length) {
          setSimulating(false);
          return 0;
        }
        return next;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [simulating, project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} architecture details`}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-ink bg-paper-card shadow-[8px_8px_0px_0px_rgba(23,23,21,0.95)] dark:border-paper/30 dark:bg-charcoal-card dark:shadow-[8px_8px_0px_0px_rgba(200,75,49,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/15 bg-paper px-6 py-4 dark:border-paper/15 dark:bg-charcoal">
          <div className="flex items-center gap-3">
            <Layers className="h-4 w-4 text-crimson" />
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted dark:text-paper/70">
              {project.index} · Architecture Blueprint
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-ink-muted transition-colors hover:text-crimson dark:text-paper/70 dark:hover:text-paper"
            aria-label="Close architecture modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div>
            <h3 className="text-3xl font-bold tracking-tight text-ink dark:text-paper">
              {project.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-paper/75">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-crimson bg-crimson px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-ink hover:border-ink dark:hover:bg-paper dark:hover:text-charcoal"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>Open Live Deployment</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-ink/25 bg-paper px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-ink hover:border-ink dark:border-paper/25 dark:bg-charcoal dark:text-paper"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View GitHub Repo</span>
                </a>
              )}
            </div>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-crimson">
                System Architecture Layers
              </h4>
              <button
                type="button"
                onClick={() => {
                  if (simulating) {
                    setSimulating(false);
                  } else {
                    setActiveLayer(0);
                    setSimulating(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 border border-ink/25 bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-crimson hover:text-crimson dark:border-paper/25 dark:bg-charcoal dark:text-paper"
              >
                {simulating ? (
                  <>
                    <Square className="h-3 w-3 text-ochre" />
                    <span>Stop Trace</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-crimson" />
                    <span>Simulate Request Flow</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {project.architecture.map((node, idx) => {
                const isActive = idx === activeLayer;
                return (
                  <button
                    key={node.layer}
                    type="button"
                    onClick={() => {
                      setSimulating(false);
                      setActiveLayer(idx);
                    }}
                    className={`border p-4 text-left transition-all ${
                      isActive
                        ? 'border-crimson bg-crimson/10 dark:bg-crimson/15'
                        : 'border-ink/15 bg-paper hover:border-ink/40 dark:border-paper/15 dark:bg-charcoal dark:hover:border-paper/35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-crimson">
                        {node.layer}
                      </span>
                      {isActive && (
                        <span className="bg-crimson px-1.5 py-0.5 font-mono text-[10px] font-semibold text-paper">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <h5 className="mt-1 text-sm font-bold text-ink dark:text-paper">
                      {node.title}
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted dark:text-paper/75">
                      {node.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-sage dark:text-emerald-400">
              Engineering Decisions &amp; Field Notes
            </h4>
            <div className="space-y-3">
              {project.highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 border border-ink/15 bg-paper p-4 dark:border-paper/15 dark:bg-charcoal"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <div>
                    <h5 className="text-sm font-semibold text-ink dark:text-paper">{item.title}</h5>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted dark:text-paper/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

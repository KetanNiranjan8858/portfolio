import {
  ArrowDownRight,
  Award,
  Check,
  Code2,
  Compass,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ACHIEVEMENTS, PROFILE, PROJECTS, PUBLICATION } from '../data/portfolio';

interface TerminalEntry {
  cmd: string;
  output: string[];
}

const QUICK_COMMANDS = ['whoami', 'projects', 'gate', 'paper', 'clear'];

function evaluateCommand(raw: string): string[] | 'CLEAR' {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === 'clear') return 'CLEAR';
  if (cmd === 'help') {
    return [
      'Available field commands:',
      '  whoami    -> bio, campus, CGPA & coordinates',
      '  projects  -> published engineering dispatches',
      '  gate      -> GATE 2026 & LeetCode credentials',
      '  paper     -> ML/NLP research publication details',
      '  awards    -> hackathons & achievements',
      '  contact   -> phone, email, GitHub & LinkedIn',
      '  clear     -> reset shell log',
    ];
  }
  if (cmd === 'whoami') {
    return [
      `${PROFILE.name} (@${PROFILE.githubHandle})`,
      `Education:   ${PROFILE.degree}`,
      `Campus:      ${PROFILE.college}`,
      `Coordinates: ${PROFILE.coordinates} (${PROFILE.location})`,
    ];
  }
  if (cmd === 'projects') {
    return PROJECTS.map((p) => `[${p.index}] ${p.name} — ${p.category}`);
  }
  if (cmd === 'gate') {
    return [
      `Status:   ${PROFILE.gateStatus}`,
      `LeetCode: ${PROFILE.leetcodeStats}`,
      'Core CS:  DSA · OOP · OS · DBMS · Computer Networks',
    ];
  }
  if (cmd === 'paper') {
    return [
      `Title:    ${PUBLICATION.title}`,
      `Model:    ${PUBLICATION.model} (${PUBLICATION.accuracy})`,
      `Status:   ${PUBLICATION.status}`,
    ];
  }
  if (cmd === 'awards') {
    return ACHIEVEMENTS.map((a) => `[${a.index}] ${a.title} (${a.tag})`);
  }
  if (cmd === 'contact') {
    return [
      `Phone:    ${PROFILE.phone}`,
      `Email:    ${PROFILE.email}`,
      `GitHub:   ${PROFILE.github}`,
      `LinkedIn: ${PROFILE.linkedin}`,
    ];
  }
  return [`command not found: "${raw.trim()}" — type "help" for commands.`];
}

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'dossier' | 'terminal'>('dossier');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: 'whoami',
      output: [
        `${PROFILE.name} — ${PROFILE.degree}`,
        `${PROFILE.gateStatus} · ${PROFILE.leetcodeStats}`,
      ],
    },
  ]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runCommand = (commandText: string) => {
    const result = evaluateCommand(commandText);
    if (result === 'CLEAR') {
      setHistory([]);
      return;
    }
    if (result.length === 0) return;
    setHistory((prev) => [...prev.slice(-4), { cmd: commandText.trim(), output: result }]);
  };

  const handleTerminalSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-ink/15 dark:border-paper/15"
    >
      <div className="pointer-events-none absolute -top-32 left-1/3 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-crimson/[0.08] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4 font-mono text-[11px] uppercase tracking-widest text-ink-muted dark:border-paper/15 dark:text-paper/65">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse-subtle rounded-full bg-crimson" />
            <span>{PROFILE.statusLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="h-3.5 w-3.5 text-ochre" />
            <span>{PROFILE.coordinates}</span>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Distinctive Name & Heading Masthead Card */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-ink/25 bg-paper-card p-6 shadow-[6px_6px_0px_0px_rgba(23,23,21,0.9)] sm:p-8 dark:border-paper/25 dark:bg-[#141512] dark:shadow-[8px_8px_0px_0px_rgba(184,125,40,0.45)]">
              {/* Architectural corner registration marks */}
              <span className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l-2 border-t-2 border-crimson" />
              <span className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r-2 border-t-2 border-crimson" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-ochre" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-ochre" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4 dark:border-paper/15">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-crimson font-mono text-xs font-bold text-paper">
                      {PROFILE.monogram}
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted dark:text-paper/55">
                        Engineer Identity Card
                      </span>
                      <span className="block font-mono text-xs font-semibold tracking-wider text-ink dark:text-paper">
                        @{PROFILE.githubHandle}
                      </span>
                    </div>
                  </div>
                  <span className="border border-ochre/40 bg-ochre/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-ochre">
                    Edition 2026
                  </span>
                </div>

                <div className="mt-6 border-l-4 border-crimson pl-4 sm:pl-5">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-ochre">
                    {PROFILE.name}
                  </p>
                  <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.05] dark:text-paper">
                    {PROFILE.headlinePrefix}{' '}
                    <span className="block font-serif italic font-normal text-crimson sm:mt-1">
                      {PROFILE.headlineEmphasis}
                    </span>
                  </h1>
                </div>

                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base dark:text-paper/75">
                  {PROFILE.bio}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 border border-crimson/50 bg-crimson/15 px-3 py-1 font-mono text-xs font-semibold text-crimson dark:text-[#FF7A63]">
                    <Award className="h-3.5 w-3.5" />
                    {PROFILE.gateStatus}
                  </span>
                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-ink/20 bg-paper px-3 py-1 font-mono text-xs font-medium text-ink transition-colors hover:border-ochre hover:text-ochre dark:border-paper/20 dark:bg-charcoal-card dark:text-paper dark:hover:border-ochre dark:hover:text-ochre"
                  >
                    <Code2 className="h-3.5 w-3.5 text-ochre" />
                    <span>{PROFILE.leetcodeStats}</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-5 dark:border-paper/15">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:border-crimson hover:bg-crimson dark:border-crimson dark:bg-crimson dark:text-paper dark:hover:border-paper dark:hover:bg-paper dark:hover:text-charcoal"
                >
                  <span>View Dispatches</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink transition-colors hover:border-ink dark:border-paper/25 dark:bg-charcoal-card dark:text-paper dark:hover:border-paper"
                >
                  <Github className="h-4 w-4 text-crimson" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink transition-colors hover:border-ink dark:border-paper/25 dark:bg-charcoal-card dark:text-paper dark:hover:border-paper"
                >
                  <Linkedin className="h-4 w-4 text-ochre" />
                  <span>LinkedIn</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-dashed border-ink/30 px-3.5 py-2.5 font-mono text-xs text-ink-muted transition-colors hover:border-crimson hover:text-crimson dark:border-paper/30 dark:text-paper/70 dark:hover:border-crimson dark:hover:text-paper"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage dark:text-emerald-400" />
                      <span className="text-sage dark:text-emerald-400">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Field Dossier / Shell Card */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between border border-ink bg-paper-card shadow-[6px_6px_0px_0px_rgba(23,23,21,0.9)] dark:border-paper/30 dark:bg-charcoal-card dark:shadow-[6px_6px_0px_0px_rgba(200,75,49,0.55)]">
              <div className="flex items-center justify-between border-b border-ink/15 bg-paper px-3 py-2.5 dark:border-paper/15 dark:bg-charcoal">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setTab('dossier')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      tab === 'dossier'
                        ? 'bg-ink text-paper dark:bg-crimson dark:text-paper'
                        : 'text-ink-muted hover:text-ink dark:text-paper/65 dark:hover:text-paper'
                    }`}
                  >
                    <FileText className="h-3 w-3" />
                    <span>field.dossier</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('terminal')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      tab === 'terminal'
                        ? 'bg-crimson text-paper'
                        : 'text-ink-muted hover:text-ink dark:text-paper/65 dark:hover:text-paper'
                    }`}
                  >
                    <Terminal className="h-3 w-3" />
                    <span>shell</span>
                  </button>
                </div>

                <span className="flex items-center gap-1 font-mono text-[11px] text-ink-muted dark:text-paper/65">
                  <MapPin className="h-3 w-3 text-crimson" />
                  {PROFILE.location}
                </span>
              </div>

              {tab === 'dossier' ? (
                <div className="flex flex-1 flex-col justify-between space-y-3 p-5 font-mono text-xs leading-relaxed">
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 dark:border-paper/10">
                    <span className="text-ink-muted dark:text-paper/55">INSTITUTION</span>
                    <span className="text-right font-medium text-ink dark:text-paper">
                      {PROFILE.college}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 dark:border-paper/10">
                    <span className="text-ink-muted dark:text-paper/55">DEGREE</span>
                    <span className="text-right font-medium text-ink dark:text-paper">
                      B.Tech CSE (AI &amp; ML) · 7.5 CGPA
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 dark:border-paper/10">
                    <span className="text-ink-muted dark:text-paper/55">CREDENTIAL</span>
                    <span className="text-right font-semibold text-crimson dark:text-[#FF7A63]">
                      {PROFILE.gateStatus}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 dark:border-paper/10">
                    <span className="text-ink-muted dark:text-paper/55">DSA / LEETCODE</span>
                    <a
                      href={PROFILE.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-right font-medium text-ink underline decoration-ochre/60 underline-offset-4 hover:text-ochre dark:text-paper"
                    >
                      {PROFILE.leetcodeStats}
                    </a>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 dark:border-paper/10">
                    <span className="text-ink-muted dark:text-paper/55">RESEARCH</span>
                    <span className="text-right font-medium text-ochre">
                      ML/NLP Paper (~92.6% Acc.)
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-ink-muted dark:text-paper/55">FLAGSHIP</span>
                    <a
                      href="https://edu-mind-ai-pearl.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-right font-semibold text-sage underline decoration-sage/50 underline-offset-4 hover:text-crimson dark:text-emerald-400"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      <span>EduMind AI (Live)</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[290px] flex-1 flex-col justify-between bg-[#121310] p-4 font-mono text-xs text-paper">
                  <div className="space-y-2.5 overflow-y-auto pr-1">
                    {history.length === 0 && (
                      <p className="text-paper/55">
                        Buffer cleared. Click a command below or type &quot;help&quot;.
                      </p>
                    )}
                    {history.map((entry, idx) => (
                      <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                        <div className="flex items-center gap-1.5 text-crimson">
                          <span>$</span>
                          <span className="text-paper">{entry.cmd}</span>
                        </div>
                        {entry.output.map((line, lineIdx) => (
                          <p
                            key={lineIdx}
                            className="whitespace-pre-wrap pl-3 text-[11px] text-paper/75"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 space-y-2 border-t border-paper/15 pt-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_COMMANDS.map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => runCommand(cmd)}
                          className="border border-paper/20 bg-charcoal-card px-2 py-0.5 text-[10px] text-paper/80 transition-colors hover:border-crimson hover:text-paper"
                        >
                          {cmd}
                        </button>
                      ))}
                    </div>

                    <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2">
                      <span className="text-crimson">$</span>
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type command (help, gate, paper)..."
                        className="w-full bg-transparent text-xs text-paper placeholder-paper/45 outline-none"
                      />
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

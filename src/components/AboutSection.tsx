import {
  Award,
  BookOpen,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import { ACHIEVEMENTS, PRINCIPLES, PROFILE, PUBLICATION } from '../data/portfolio';

export function AboutSection() {
  const [openPrinciple, setOpenPrinciple] = useState<string>(PRINCIPLES[0].index);
  const [activeTrack, setActiveTrack] = useState<'edu' | 'gate' | 'paper'>('edu');

  return (
    <section
      id="about"
      className="bg-graph-paper-charcoal border-b border-paper/15 py-20 text-paper sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
              03 / Field Notes &amp; Credentials
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-paper sm:text-4xl">
              Research, GATE rigor, and{' '}
              <span className="font-serif italic font-normal text-ochre">shipped code.</span>
            </h2>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => setActiveTrack('edu')}
                className={`w-full border p-5 text-left transition-all ${
                  activeTrack === 'edu'
                    ? 'border-crimson bg-charcoal-card'
                    : 'border-paper/15 bg-charcoal-card/50 hover:border-paper/35'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-paper/55">
                      Education · 4th Year
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-paper">{PROFILE.degree}</h3>
                    <p className="mt-0.5 text-xs text-paper/70">{PROFILE.college}</p>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTrack('gate')}
                className={`w-full border p-5 text-left transition-all ${
                  activeTrack === 'gate'
                    ? 'border-ochre bg-charcoal-card'
                    : 'border-paper/15 bg-charcoal-card/50 hover:border-paper/35'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-paper/55">
                      Competitive Benchmark
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-paper">
                      {PROFILE.gateStatus} · {PROFILE.leetcodeStats}
                    </h3>
                    {activeTrack === 'gate' ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-paper/80">
                        Qualified GATE 2026 alongside 200+ LeetCode problems solved in C++,
                        grounding practical engineering in DSA, OOP, OS, and Computer Networks.
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs text-paper/55">
                        Click to expand GATE &amp; DSA details
                      </p>
                    )}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTrack('paper')}
                className={`w-full border p-5 text-left transition-all ${
                  activeTrack === 'paper'
                    ? 'border-crimson bg-charcoal-card'
                    : 'border-paper/15 bg-charcoal-card/50 hover:border-paper/35'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-paper/55">
                      Publication · {PUBLICATION.status}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-paper">{PUBLICATION.title}</h3>
                    {activeTrack === 'paper' ? (
                      <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-paper/80">
                        <p className="font-mono text-[11px] text-ochre">
                          {PUBLICATION.model} · {PUBLICATION.accuracy}
                        </p>
                        {PUBLICATION.highlights.map((line, i) => (
                          <p key={i}>• {line}</p>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-0.5 text-xs text-paper/55">
                        {PUBLICATION.model} ({PUBLICATION.accuracy}) — Click to expand
                      </p>
                    )}
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-paper/65">
                  <Trophy className="h-3.5 w-3.5 text-ochre" />
                  <span>Achievements &amp; Hackathons</span>
                </div>
                <span className="font-mono text-[11px] text-paper/55">Verified Resume</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ACHIEVEMENTS.map((item) => {
                  const isLeetCode = item.title.toLowerCase().includes('leetcode');
                  const cardContent = (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-crimson">
                          {item.index}
                        </span>
                        <span className="border border-paper/15 bg-charcoal px-2 py-0.5 font-mono text-[10px] text-ochre">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-paper">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-paper/70">{item.detail}</p>
                    </>
                  );

                  return isLeetCode ? (
                    <a
                      key={item.index}
                      href={PROFILE.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-paper/15 bg-charcoal-card/75 p-4 transition-colors hover:border-ochre"
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <div
                      key={item.index}
                      className="border border-paper/15 bg-charcoal-card/75 p-4 transition-colors hover:border-crimson/60"
                    >
                      {cardContent}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-paper/65">
                  <Sparkles className="h-3.5 w-3.5 text-ochre" />
                  <span>Engineering Principles</span>
                </div>
                <span className="font-mono text-[11px] text-paper/55">
                  Click to see in practice
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {PRINCIPLES.map((principle) => {
                  const isOpen = openPrinciple === principle.index;
                  return (
                    <div
                      key={principle.index}
                      className={`overflow-hidden border transition-colors ${
                        isOpen
                          ? 'border-crimson bg-charcoal-card'
                          : 'border-paper/15 bg-charcoal-card/55 hover:border-paper/35'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenPrinciple((prev) =>
                            prev === principle.index ? '' : principle.index,
                          )
                        }
                        className="flex w-full items-center justify-between gap-4 p-5 text-left"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-crimson">
                            {principle.index}
                          </span>
                          <h3 className="text-base font-semibold text-paper">{principle.title}</h3>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-paper/60 transition-transform ${
                            isOpen ? 'rotate-180 text-crimson' : ''
                          }`}
                        />
                      </button>

                      <div className="px-5 pb-5 pt-0">
                        <p className="text-xs leading-relaxed text-paper/75 sm:text-sm">
                          {principle.description}
                        </p>

                        {isOpen && (
                          <div className="mt-3.5 border-l-2 border-ochre bg-charcoal p-3.5">
                            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ochre">
                              <BookOpen className="h-3 w-3" />
                              Applied in Production
                            </span>
                            <p className="mt-1 text-xs leading-relaxed text-paper/90">
                              {principle.example}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Check, Code2, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CONTACT_PRESETS, PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(PROFILE.phoneRaw);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyDraft = () => {
    const fullText = `Subject: ${subject || 'Hello Ketan'}\n\n${message}`.trim();
    navigator.clipboard?.writeText(fullText);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || 'Hello Ketan — Portfolio Inquiry');
    const mailBody = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border border-ink bg-paper-card p-6 shadow-[6px_6px_0px_0px_rgba(23,23,21,0.9)] sm:p-10 lg:grid-cols-12 dark:border-paper/25 dark:bg-charcoal-card dark:shadow-[6px_6px_0px_0px_rgba(200,75,49,0.5)]">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
                04 / Send a Dispatch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-paper">
                Let&apos;s talk systems,{' '}
                <span className="font-serif italic font-normal text-crimson">
                  ML, or ideas.
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted dark:text-paper/75">
                Whether it&apos;s collaborating on a full-stack AI project, discussing Machine
                Learning and GATE CS, or exploring engineering roles—drop a note anytime.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-4 py-2.5 font-mono text-xs text-ink transition-colors hover:border-crimson hover:text-crimson dark:border-paper/25 dark:bg-charcoal dark:text-paper"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage" />
                      <span className="text-sage dark:text-emerald-400">
                        Copied {PROFILE.email}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-crimson" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:border-crimson hover:bg-crimson dark:border-paper/30 dark:bg-paper dark:text-charcoal dark:hover:bg-crimson dark:hover:text-paper"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-crimson hover:text-crimson dark:border-paper/25 dark:bg-charcoal dark:text-paper"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage" />
                      <span className="text-sage dark:text-emerald-400">Copied {PROFILE.phone}</span>
                    </>
                  ) : (
                    <>
                      <Phone className="h-3.5 w-3.5 text-crimson" />
                      <span>{PROFILE.phone}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-ink-muted dark:text-paper/70">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-crimson"
                >
                  <Github className="h-4 w-4" />
                  <span>github.com/{PROFILE.githubHandle}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-crimson"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-crimson"
                >
                  <Code2 className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-crimson" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 border border-ink/20 bg-paper p-5 sm:p-6 lg:col-span-6 dark:border-paper/20 dark:bg-charcoal"
          >
            <div className="flex items-center justify-between border-b border-ink/15 pb-3 dark:border-paper/15">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-paper">
                Quick Note
              </span>
              <span className="font-mono text-[11px] text-ink-muted dark:text-paper/55">
                Select topic or write custom
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CONTACT_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSubject(preset.subject);
                    setMessage(preset.template);
                  }}
                  className="border border-ink/20 bg-paper-card px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-crimson hover:text-crimson dark:border-paper/20 dark:bg-charcoal-card dark:text-paper/85"
                >
                  + {preset.label}
                </button>
              ))}
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-muted dark:text-paper/65"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration / Internship / Hello"
                className="w-full border border-ink/20 bg-paper-card px-3.5 py-2.5 text-sm text-ink placeholder-ink-muted/60 outline-none transition-colors focus:border-crimson dark:border-paper/20 dark:bg-charcoal-card dark:text-paper dark:placeholder-paper/40"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between font-mono text-xs text-ink-muted dark:text-paper/65">
                <label htmlFor="message" className="uppercase tracking-wider">
                  Message
                </label>
                <span className="text-[11px]">{message.length} chars</span>
              </div>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick note about what you're building or looking for..."
                className="w-full resize-none border border-ink/20 bg-paper-card px-3.5 py-2.5 text-sm text-ink placeholder-ink-muted/60 outline-none transition-colors focus:border-crimson dark:border-paper/20 dark:bg-charcoal-card dark:text-paper dark:placeholder-paper/40"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 border border-crimson bg-crimson px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:border-ink hover:bg-ink dark:hover:border-paper dark:hover:bg-paper dark:hover:text-charcoal"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email</span>
              </button>

              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex items-center justify-center gap-2 border border-ink/25 bg-paper-card px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink dark:border-paper/25 dark:bg-charcoal-card dark:text-paper"
              >
                {copiedDraft ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sage" />
                    <span className="text-sage dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Draft</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-6 font-mono text-xs text-ink-muted sm:flex-row dark:border-paper/15 dark:text-paper/60">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>
            {PROFILE.coordinates} · {PROFILE.college}
          </span>
        </footer>
      </div>
    </section>
  );
}

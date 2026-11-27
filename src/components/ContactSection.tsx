import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedSubject?: string;
}

const SCOPE_OPTIONS = [
  'Cross-Platform Mobile App',
  'Full-Stack Web Platform',
  'Backend & Payment API',
  'Architecture & UI Audit',
];

const TIMELINE_OPTIONS = ['2 — 4 Weeks', '1 — 3 Months', 'Ongoing Retainer'];

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const [selectedScope, setSelectedScope] = useState(SCOPE_OPTIONS[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (preselectedSubject) {
      setMessage(
        `Hi Musa, I would like to discuss building a system similar to ${preselectedSubject}.`
      );
      setSubmitted(false);
    }
  }, [preselectedSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email address, and a short project summary.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                Start a Conversation
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Let’s engineer your next launch.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Available for select product builds, technical leadership engagements, and
                full-stack architecture consulting.
              </p>

              <div className="mt-8 p-5 rounded-2xl bg-[#F8F7F4] dark:bg-[#111114] border border-stone-200 dark:border-zinc-800 space-y-3">
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  Direct Email
                </span>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-display text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200 dark:border-zinc-800 space-y-3">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{CONTACT_INFO.location}</p>
              <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONTACT_INFO.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span>X ({CONTACT_INFO.twitterHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F8F7F4] dark:bg-[#111114] border border-stone-200 dark:border-zinc-800 p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                    Project brief prepared
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your scope ({selectedScope} · {selectedTimeline}) is ready.
                    Launch your mail client below or write directly to{' '}
                    <span className="font-mono">{CONTACT_INFO.email}</span>.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${selectedScope} (${selectedTimeline})`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\nScope: ${selectedScope}\nTimeline: ${selectedTimeline}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-stone-300 dark:border-zinc-700 rounded-lg hover:border-zinc-500 transition-colors cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2.5">
                      Primary Engagement Scope
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SCOPE_OPTIONS.map((scope) => {
                        const isSelected = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`px-3.5 py-2.5 text-xs font-semibold text-left rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                              isSelected
                                ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-950 dark:border-zinc-100'
                                : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:border-zinc-400'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2.5">
                      Target Timeline
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {TIMELINE_OPTIONS.map((timeline) => {
                        const isSelected = selectedTimeline === timeline;
                        return (
                          <button
                            key={timeline}
                            type="button"
                            onClick={() => setSelectedTimeline(timeline)}
                            className={`px-3.5 py-2 text-xs font-mono rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:border-zinc-400'
                            }`}
                          >
                            {timeline}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adaeze Okafor"
                        className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-lg text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="adaeze@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-lg text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Project Overview &amp; Goals
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share what you are building, key technical integrations, and your target launch window..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-lg text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      Typically responds within 24 hours.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span>Send Inquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

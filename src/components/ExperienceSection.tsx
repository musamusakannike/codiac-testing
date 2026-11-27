import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE_TIMELINE, TESTIMONIALS } from '../data/portfolioData';

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_TIMELINE[0].id);

  const toggleRole = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-t border-stone-200 dark:border-zinc-800"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
              Engineering Track Record
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Shipping production software for fast-moving teams.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Over four years building consumer mobile apps, B2B portals, and payment infrastructure
              across Nigeria, Saudi Arabia, and distributed remote teams.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-200 dark:divide-zinc-800 border-y border-stone-200 dark:border-zinc-800">
            {EXPERIENCE_TIMELINE.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <div key={item.id} className="py-6">
                  <button
                    type="button"
                    onClick={() => toggleRole(item.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.company}
                        </h3>
                        <span aria-hidden="true" className="text-zinc-400">
                          ·
                        </span>
                        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                          {item.role}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-mono tabular-nums">{item.period}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{item.location}</span>
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-zinc-100 shrink-0">
                      <span>{isExpanded ? 'Hide Details' : 'View Impact'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-stone-200/70 dark:border-zinc-800/70 space-y-3">
                      <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {item.context}
                      </p>
                      <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                        {item.highlights.map((bullet) => (
                          <li key={bullet} className="leading-relaxed">
                            — {bullet}
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {item.stack.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Adjacent Client Proof & Outcomes */}
        <div className="mt-16 pt-14 border-t border-stone-200 dark:border-zinc-800">
          <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-6">
            Verified Outcomes &amp; Leadership Feedback
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="p-7 rounded-2xl bg-white dark:bg-[#111114] border border-stone-200 dark:border-zinc-800 flex flex-col justify-between gap-6"
              >
                <p className="text-sm sm:text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <footer className="pt-4 border-t border-stone-100 dark:border-zinc-800/80 space-y-1">
                  <div className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {t.author}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{t.role}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{t.organization}</span>
                  </div>
                  <div className="pt-1 text-xs font-mono text-blue-600 dark:text-blue-400 tabular-nums">
                    {t.outcome}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { HERO_MEDIA, PROOF_METRICS } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface HeroProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onStartProject: () => void;
}

export function Hero({ isDark, onToggleTheme, onStartProject }: HeroProps) {
  return (
    <section id="top" className="pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Sub-header editorial bar with clean surface theme switch (outside header) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-stone-200 dark:border-zinc-800">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            <span>Musa Musa Kannike</span>
            <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
              ·
            </span>
            <span>Full-Stack Web &amp; Mobile Engineer</span>
            <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
              ·
            </span>
            <span>Nigeria &amp; Remote Worldwide</span>
          </p>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-lg hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{isDark ? 'Light Surface' : 'Dark Surface'}</span>
          </button>
        </div>

        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-zinc-950 dark:text-zinc-50 text-balance max-w-2xl">
                Turning complex product concepts into scalable software.
              </h1>

              <p className="mt-6 text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-xl">
                I architect production-grade web applications, cross-platform React Native mobile apps,
                and resilient payment pipelines engineered to stay fast across real-world network conditions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#work"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-stone-300 dark:border-zinc-700 hover:border-zinc-500 dark:hover:border-zinc-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Explore Case Studies
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span>Next.js</span>
              <span aria-hidden="true">/</span>
              <span>React Native (Expo)</span>
              <span aria-hidden="true">/</span>
              <span>TypeScript</span>
              <span aria-hidden="true">/</span>
              <span>Node.js &amp; PostgreSQL</span>
              <span aria-hidden="true">/</span>
              <span>Paystack &amp; Flutterwave</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-stone-200 dark:border-zinc-800 bg-zinc-900">
              <MediaFrame
                src={HERO_MEDIA.image}
                alt={HERO_MEDIA.alt}
                fallbackTitle="Codiac Engineering Studio"
                className="lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                <p className="font-display text-sm font-semibold tracking-tight">
                  Codiac Engineering Studio
                </p>
                <p className="mt-1 text-xs text-zinc-200">
                  <span>Full-Cycle Web &amp; Mobile</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>Africa, MENA &amp; Global Teams</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip below hero split */}
        <div className="mt-12 pt-8 border-t border-stone-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <div className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                {item.value}
              </div>
              <p className="text-sm leading-snug text-zinc-600 dark:text-zinc-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Check } from 'lucide-react';
import { ENGINEERING_SERVICES, STACK_LAYERS } from '../data/portfolioData';

export function ServicesSection() {
  const [activeLayerId, setActiveLayerId] = useState(STACK_LAYERS[0].id);

  const activeLayer = STACK_LAYERS.find((layer) => layer.id === activeLayerId) ?? STACK_LAYERS[0];

  return (
    <section
      id="services"
      className="py-20 md:py-28 border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
            Capabilities &amp; Architecture
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            End-to-end engineering from database schema to native store release.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Whether launching a zero-to-one MVP or hardening an active marketplace, every layer is
            built for maintainability, transaction safety, and low-latency responsiveness.
          </p>
        </div>

        {/* 4 Editorial Numbered Services with hairline boundaries */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
          {ENGINEERING_SERVICES.map((service) => (
            <div
              key={service.index}
              className="p-7 sm:p-9 border-r border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#111114] flex flex-col justify-between gap-6"
            >
              <div>
                <span className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400 tabular-nums">
                  {service.index}
                </span>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {service.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-stone-100 dark:border-zinc-800/80">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <Check
                      className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive Production Stack Explorer */}
        <div className="mt-16 pt-14 border-t border-stone-200 dark:border-zinc-800">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Production Stack Explorer
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Inspect the specific runtime tools and engineering standards behind each system layer.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Inspect technology stack layers"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl self-start"
            >
              {STACK_LAYERS.map((layer) => {
                const isActive = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-[#F8F7F4] dark:bg-[#111114] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <h4 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {activeLayer.headline}
                </h4>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {activeLayer.description}
                </p>
                <p className="pt-2 text-xs font-mono text-blue-600 dark:text-blue-400 tabular-nums">
                  {activeLayer.targetMetric}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeLayer.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800"
                  >
                    <div className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {tool.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {tool.usage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

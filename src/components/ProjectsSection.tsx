import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCaseStudy, ProjectCategory, PROJECTS } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FILTER_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Mobile Apps',
  'Web Platforms',
  'EdTech & AI',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All Work');

  const filteredProjects =
    activeFilter === 'All Work'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400">Selected Works</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance max-w-xl">
              Production systems shipped across commerce, logistics, and education.
            </h2>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl self-start md:self-auto"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isFeaturedTile = activeFilter === 'All Work' && idx === 0;

            return (
              <article
                key={project.id}
                className={`group rounded-2xl bg-white dark:bg-[#111114] border border-stone-200 dark:border-zinc-800 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${
                  isFeaturedTile ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 cursor-pointer"
                >
                  <div
                    className={`w-full overflow-hidden bg-zinc-900 ${
                      isFeaturedTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      {/* Unboxed static metadata with typographic separators */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.region}</span>
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-5 h-5 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                        {project.stack.slice(0, 4).join(' · ')}
                      </span>
                      <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0">
                        Read Case Study
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onInquireProject: (projectTitle: string) => void;
}

export function CaseStudyModal({ project, onClose, onInquireProject }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-8 rounded-2xl bg-white dark:bg-zinc-950 border border-stone-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-stone-200 dark:border-zinc-800">
          <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono truncate">
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{project.region}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-stone-100 dark:hover:bg-zinc-900 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto">
          <div className="aspect-[16/9] w-full bg-zinc-900 overflow-hidden">
            <MediaFrame
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
            />
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{project.role}</p>
              <h2
                id="case-study-title"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* Outcomes row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-stone-200 dark:border-zinc-800">
              {project.outcomes.map((outcome) => (
                <div key={outcome.metric}>
                  <div className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {outcome.metric}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {outcome.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Engineering Challenge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  System Architecture
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.architecture}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200 dark:border-zinc-800">
              <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {project.stack.join(' · ')}
              </div>

              <div className="flex items-center gap-3 shrink-0 pt-2 sm:pt-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 border border-stone-300 dark:border-zinc-700 hover:border-zinc-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Visit Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInquireProject(project.title);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Build Similar System</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

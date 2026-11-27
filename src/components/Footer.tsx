import { CONTACT_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 dark:border-zinc-800 py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
            Codiac
          </span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} Musa Musa Kannike. Engineered in Nigeria.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a href="#work" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Work
          </a>
          <a href="#services" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Services
          </a>
          <a href="#experience" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Experience
          </a>
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

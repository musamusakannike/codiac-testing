const MARQUEE_ITEMS = [
  'Selected Works',
  'Cross-Platform Mobile',
  'Full-Stack Architecture',
  'Payment Systems',
  'Low-Bandwidth Optimization',
  'Interactive Interfaces',
];

export function MarqueeDivider() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="border-y border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden py-3.5 select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="text-xs font-mono tracking-wide text-zinc-600 dark:text-zinc-400 px-5 whitespace-nowrap">
              {item}
            </span>
            <span className="text-blue-600 dark:text-blue-400 text-xs">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

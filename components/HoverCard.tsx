/**
 * Shared row treatment for Experience and Projects: on large screens the
 * hovered row gets a raised card, and its siblings (inside a `group/list`) dim.
 */
export default function HoverCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative grid pb-1 transition-all duration-[var(--duration-base)] sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-[var(--radius-md)] border border-transparent transition-all duration-[var(--duration-base)] motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:border-border lg:group-hover:bg-bg-elevated lg:group-hover:shadow-[var(--shadow-card)]" />
      {children}
    </div>
  );
}

/** Title link whose hit area covers the whole card on large screens. */
export function CardLink({
  href,
  label,
  children,
}: {
  href?: string;
  label: string;
  children: React.ReactNode;
}) {
  if (!href) {
    return <span className="font-medium leading-snug text-text-primary">{children}</span>;
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="group/link inline-flex items-baseline font-medium leading-tight text-text-primary hover:text-accent focus-visible:text-accent lg:group-hover:text-accent"
    >
      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
      <span>
        {children}
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
          className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform duration-[var(--duration-fast)] group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
        >
          <path
            fillRule="evenodd"
            d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </a>
  );
}

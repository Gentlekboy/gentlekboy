"use client";

import { useEffect, useState } from "react";

export interface NavItem {
  id: string;
  label: string;
}

/** In-page nav whose indicator line grows for the section currently on screen. */
export default function SectionNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band ~40% down the viewport decides which section is "current".
      { rootMargin: "-40% 0px -59% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-16 w-max">
        {items.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center py-3"
              >
                <span
                  className={`mr-4 h-px transition-all duration-[var(--duration-fast)] group-hover:w-16 group-hover:bg-text-primary group-focus-visible:w-16 group-focus-visible:bg-text-primary motion-reduce:transition-none ${
                    isActive ? "w-16 bg-text-primary" : "w-8 bg-text-muted"
                  }`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-widest transition-colors duration-[var(--duration-fast)] group-hover:text-text-primary group-focus-visible:text-text-primary ${
                    isActive ? "text-text-primary" : "text-text-muted"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

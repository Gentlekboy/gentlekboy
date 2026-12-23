import { ArrowUpRight } from "lucide-react";
import { experience } from "@/content/experience";
import { site } from "@/lib/site";
import HoverCard, { CardLink } from "./HoverCard";
import { TagList } from "./Tag";

// Only the latest roles show here; the rest live on LinkedIn to keep the page light.
const SHOWN = 2;

export default function ExperienceList() {
  return (
    <div>
      <ol className="group/list">
        {experience.slice(0, SHOWN).map((job) => (
          <li key={`${job.company}-${job.start}`} className="mb-12">
            <HoverCard>
              <header
                className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-text-muted sm:col-span-2"
                aria-label={`${job.start} to ${job.end}`}
              >
                {job.start} &mdash; {job.end}
              </header>
              <div className="z-10 sm:col-span-6">
                <h3 className="leading-snug">
                  <CardLink href={job.url} label={`${job.role} at ${job.company} (opens in a new tab)`}>
                    {job.role} · {job.company}
                  </CardLink>
                </h3>
                <p className="mt-2 text-sm leading-normal">{job.summary}</p>
                <TagList tags={job.tags} label="Technologies used" />
              </div>
            </HoverCard>
          </li>
        ))}
      </ol>
      <a
        href={site.profiles.linkedin}
        target="_blank"
        rel="noreferrer noopener"
        className="group inline-flex items-baseline font-semibold leading-tight text-text-primary hover:text-accent focus-visible:text-accent"
      >
        View full experience on LinkedIn
        <ArrowUpRight
          aria-hidden
          className="ml-1 h-4 w-4 translate-y-px transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </a>
    </div>
  );
}

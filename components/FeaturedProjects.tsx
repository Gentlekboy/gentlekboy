import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects, primaryLink, gallery } from "@/content/projects";
import HoverCard, { CardLink } from "./HoverCard";
import ProjectImage from "./ProjectImage";
import { TagList } from "./Tag";

export default function FeaturedProjects() {
  return (
    <div>
      <ul className="group/list">
        {featuredProjects.map((project) => (
          <li key={project.slug} className="mb-12">
            <HoverCard>
              <div className="z-10 sm:order-2 sm:col-span-6">
                <h3>
                  <CardLink
                    href={primaryLink(project)}
                    label={`${project.title} (opens in a new tab)`}
                  >
                    {project.title}
                  </CardLink>
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-text-muted">
                  {project.role}
                </p>
                <p className="mt-2 text-sm leading-normal">{project.blurb}</p>
                <TagList tags={project.tags} label="Technologies used" />
              </div>
              {/* z-20 keeps the screenshot button above the card-wide title link */}
              <div className="relative z-20 mt-4 aspect-video w-full max-w-[200px] overflow-hidden rounded border-2 border-border transition-colors duration-[var(--duration-fast)] group-hover:border-border-strong sm:order-1 sm:col-span-2 sm:mt-1 sm:translate-y-1">
                <ProjectImage image={project.image} images={gallery(project)} alt={project.title} />
              </div>
            </HoverCard>
          </li>
        ))}
      </ul>
      <Link
        href="/projects"
        className="group inline-flex items-baseline font-semibold leading-tight text-text-primary hover:text-accent focus-visible:text-accent"
      >
        View full project archive
        <ArrowRight
          aria-hidden
          className="ml-1 h-4 w-4 translate-y-px transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1 motion-reduce:transition-none"
        />
      </Link>
    </div>
  );
}

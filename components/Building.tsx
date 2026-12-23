import { ongoingProjects } from "@/content/projects";
import HoverCard from "./HoverCard";
import { TagList } from "./Tag";

export default function Building() {
  return (
    <ul className="group/list">
      {ongoingProjects.map((project) => (
        <li key={project.slug} className="mb-12">
          <HoverCard>
            <p className="z-10 mb-2 mt-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-text-muted sm:col-span-2">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-status-wip" />
              {project.stage}
            </p>
            <div className="z-10 sm:col-span-6">
              <h3 className="font-medium leading-snug text-text-primary">{project.title}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-text-muted">
                {project.role}
              </p>
              <p className="mt-2 text-sm leading-normal">{project.blurb}</p>
              <TagList tags={project.tags} label="Technologies used" />
            </div>
          </HoverCard>
        </li>
      ))}
    </ul>
  );
}

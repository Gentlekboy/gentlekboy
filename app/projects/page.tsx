import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, projectLinks, gallery } from "@/content/projects";
import ScreenshotsButton from "@/components/ScreenshotsButton";
import Tag from "@/components/Tag";

const description =
  "Every app and site Kufre Udoh has shipped or is building: React Native mobile apps, Next.js and Angular web apps, with store links and screenshots.";

export const metadata: Metadata = {
  title: "Project archive",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Project archive | Kufre Udoh", description, url: "/projects" },
  twitter: { title: "Project archive | Kufre Udoh", description },
};

function LinkList({ project, className = "" }: { project: (typeof projects)[number]; className?: string }) {
  const links = projectLinks(project);
  if (links.length === 0) return null;
  return (
    <ul className={`flex flex-col gap-2 ${className}`}>
      {links.map(({ href, label }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${project.title} on ${label} (opens in a new tab)`}
            className="group/link inline-flex items-baseline text-sm font-medium leading-tight text-text-secondary hover:text-accent focus-visible:text-accent"
          >
            {label}
            <ArrowUpRight
              aria-hidden
              className="ml-1 h-3.5 w-3.5 shrink-0 translate-y-px transition-transform duration-[var(--duration-fast)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ArchivePage() {
  return (
    <div id="content" className="lg:py-24">
      <Link
        href="/"
        className="group mb-2 inline-flex items-center font-semibold leading-tight text-accent hover:text-accent-hover"
      >
        <ArrowLeft
          aria-hidden
          className="mr-1 h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-x-1 motion-reduce:transition-none"
        />
        Kufre Udoh
      </Link>
      <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
        All Projects
      </h1>

      <table className="mt-12 w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-border-strong bg-bg/75 px-6 py-5 backdrop-blur">
          <tr>
            <th className="w-48 py-4 pr-8 text-sm font-semibold text-text-primary">Project</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-text-primary md:table-cell">Description</th>
            <th className="hidden w-56 py-4 pr-8 text-sm font-semibold text-text-primary lg:table-cell">Built with</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-text-primary sm:table-cell">Link</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => {
            return (
              <tr key={project.slug} className="border-b border-border last:border-none">
                <td className="py-4 pr-4 align-top font-semibold leading-snug text-text-primary">
                  <div className="flex items-center gap-2">
                    {project.title}
                    {gallery(project).length > 0 && (
                      <ScreenshotsButton images={gallery(project)} alt={project.title} />
                    )}
                  </div>
                  <span className="mt-1 block text-xs font-medium text-text-muted">{project.role}</span>
                  {project.status === "ongoing" && (
                    <span className="mt-1 flex items-center gap-1.5 text-xs font-medium text-text-muted">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-status-wip" />
                      {project.stage}
                    </span>
                  )}
                  {/* Mobile: the Description column is hidden, so show it here */}
                  <p className="mt-2 text-sm font-normal leading-normal text-text-secondary md:hidden">
                    {project.blurb}
                  </p>
                  <LinkList project={project} className="mt-3 sm:hidden" />
                </td>
                <td className="hidden py-4 pr-8 align-top text-sm leading-normal md:table-cell">
                  {project.blurb}
                </td>
                <td className="hidden py-4 pr-4 align-top lg:table-cell">
                  <ul className="flex -translate-y-1.5 flex-wrap">
                    {project.tags.map((tag) => (
                      <li key={tag} className="my-1 mr-1.5">
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="hidden py-4 align-top sm:table-cell">
                  <LinkList project={project} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

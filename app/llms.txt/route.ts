import { site } from "@/lib/site";
import { experience } from "@/content/experience";
import { projects, projectLinks } from "@/content/projects";

// A plain-text summary for AI tools (https://llmstxt.org), generated from the
// same content as the site so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const roles = experience
    .map((j) => `- ${j.role}, ${j.company} (${j.start} to ${j.end}): ${j.summary}`)
    .join("\n");

  const work = projects
    .map((p) => {
      const links = projectLinks(p).map((l) => `[${l.label}](${l.href})`).join(", ");
      const status = p.status === "ongoing" ? ` (in progress: ${p.stage})` : "";
      return `- ${p.title}${status}. ${p.role}. ${p.blurb} Built with ${p.tags.join(", ")}.${links ? ` Links: ${links}` : ""}`;
    })
    .join("\n");

  const body = `# ${site.name}

> ${site.description}

Also known as ${site.alternateNames.join(" and ")}. Based in ${site.location.locality}, Nigeria. Studied at the ${site.education}.

## Contact

- Email: ${site.email}
- GitHub: ${site.profiles.github}
- LinkedIn: ${site.profiles.linkedin}

## Experience

${roles}

## Projects

${work}

## Pages

- [Home](${site.url}): about, experience, featured projects
- [Project archive](${site.url}/projects): every project with links and screenshots
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

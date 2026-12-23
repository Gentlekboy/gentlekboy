import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import SectionNav, { type NavItem } from "./SectionNav";
import Wordmark from "./Wordmark";

const socials = [
  { href: "https://github.com/Gentlekboy", label: "GitHub", Icon: GithubIcon },
  { href: "https://www.linkedin.com/in/gentlekboy/", label: "LinkedIn", Icon: LinkedinIcon },
  { href: "mailto:udoh.kufre.m@gmail.com", label: "Email", Icon: Mail },
];

export default function Header({ nav }: { nav: NavItem[] }) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          <Link href="/"><Wordmark /></Link>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-text-primary sm:text-xl">
          Software Engineer, Mobile &amp; Web
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          I build calm, dependable apps people trust with big things.
        </p>
        <SectionNav items={nav} />
      </div>

      <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
        {socials.map(({ href, label, Icon }) => {
          const external = href.startsWith("http");
          return (
          <li key={label} className="mr-5 shrink-0 text-xs">
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer noopener" : undefined}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              title={label}
              className="block text-text-muted transition-colors duration-[var(--duration-fast)] hover:text-text-primary"
            >
              <Icon className="h-6 w-6" strokeWidth={1.75} />
            </a>
          </li>
          );
        })}
      </ul>
    </header>
  );
}

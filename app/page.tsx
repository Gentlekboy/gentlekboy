import Header from "@/components/Header";
import Section from "@/components/Section";
import ExperienceList from "@/components/ExperienceList";
import FeaturedProjects from "@/components/FeaturedProjects";
import Building from "@/components/Building";
import SiteFooter from "@/components/SiteFooter";

const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "building", label: "Building" },
];

const emphasis = "font-medium text-text-primary";

export default function Home() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Header nav={nav} />

      <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
        <Section id="about" title="About">
          <div className="flex flex-col gap-4">
            <p>
              Hi, I&rsquo;m Kufre. I studied Biochemistry, but I shipped my
              first React Native app in 2019 and haven&rsquo;t looked back.
            </p>
            <p>
              Since then, I&rsquo;ve had the privilege of helping{" "}
              <span className={emphasis}>digitize Nigeria&rsquo;s electoral process</span>, building for{" "}
              <span className={emphasis}>Africa&rsquo;s largest bank</span>, and now for{" "}
              <span className={emphasis}>one of Nigeria&rsquo;s top fintechs</span>, which helps over 6 million
              people save and invest.
            </p>
            <p>
              Outside work, I&rsquo;m the IT lead at my church, where I&rsquo;m building the platform our
              community runs on and have spent plenty of time behind the sound desk. Off the clock, you&rsquo;ll
              find me in a Call of Duty: Mobile lobby or rewatching Naruto.
            </p>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ExperienceList />
        </Section>

        <Section id="projects" title="Projects">
          <FeaturedProjects />
        </Section>

        <Section id="building" title="Building">
          <p className="mb-10 text-sm">
            Ongoing work: early, unpolished, and genuinely in progress.
          </p>
          <Building />
        </Section>

        <SiteFooter />
      </main>
    </div>
  );
}

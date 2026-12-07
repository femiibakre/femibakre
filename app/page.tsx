import { content } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { ProjectCard } from "@/components/ProjectCard";
import { Chip } from "@/components/Chip";

export default function Home() {
  const [chipOne, chipTwo] = content.hero.building;

  return (
    <main>
      {/* Hero */}
      <section id="home" className="scroll-reveal-top scroll-mt-24 pb-0 pt-10 sm:pt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <div className="enter-stage shrink-0 [--enter-delay:40ms] sm:pt-0.5">
            <Avatar />
          </div>
          <div className="space-y-4 text-[14.5px] leading-[1.65] tracking-[-0.006em] text-ink sm:space-y-5 sm:text-[14px] sm:leading-[1.6]">
            <h1 className="enter-stage font-medium [--enter-delay:70ms]">
              {content.name}, {content.roleHeadline}
            </h1>
            <p className="enter-stage [--enter-delay:130ms]">
              {content.hero.intro}
            </p>
            <p className="enter-stage [--enter-delay:190ms]">
              I&apos;m currently designing and building <Chip {...chipOne} /> and{" "}
              <Chip {...chipTwo} />
              {content.hero.closing}
            </p>
          </div>
        </div>
      </section>

      {/* My work */}
      <section id="work" className="scroll-mt-24 pt-14 sm:pt-[76px]">
        <div className="scroll-reveal mb-5 sm:mb-6">
          <h2 className="text-[14px] font-semibold leading-[21px] text-ink">
            My work
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 sm:gap-y-8">
          {content.work.map((project, i) => (
            <ProjectCard
              key={project.slug}
              href={project.comingSoon ? undefined : `/work/${project.slug}`}
              title={project.title}
              description={project.description}
              gradient={project.gradient}
              image={project.image}
              comingSoon={project.comingSoon}
              enterDelay={220 + i * 60}
            />
          ))}
        </div>
      </section>

      {/* Side projects */}
      <section id="side" className="scroll-mt-24 pt-14 sm:pt-[76px]">
        <div className="scroll-reveal mb-5 sm:mb-6">
          <h2 className="text-[14px] font-semibold leading-[21px] text-ink">
            Side projects
          </h2>
          <p className="mt-2 max-w-[540px] text-[13.5px] leading-[1.6] text-ink">
            {content.sideIntro}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 sm:gap-y-8">
          {content.side.map((project, i) => (
            <ProjectCard
              key={`${project.title}-${i}`}
              href={project.comingSoon ? undefined : project.href}
              title={project.title}
              description={project.description}
              gradient={project.gradient}
              image={project.image}
              comingSoon={project.comingSoon}
              enterDelay={220 + i * 60}
            />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-reveal scroll-mt-24 pt-14 sm:pt-[76px]">
        <div className="max-w-[430px]">
          <h2 className="text-[15px] font-medium leading-[1.4] text-ink">
            {content.contact.heading}
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ink-soft)] sm:text-[13px]">
            {content.contact.body}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] sm:text-[13px]">
            <a
              href={`mailto:${content.email}`}
              className="group inline-flex items-center gap-2 py-1 font-medium text-ink active:scale-[0.98]"
            >
              <span className="dotted-sweep">Send an email</span>
              <span
                aria-hidden
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

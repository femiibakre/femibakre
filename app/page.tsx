import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { AppDock } from "@/components/AppDock";
import { ProjectCard } from "@/components/ProjectCard";
import { Chip } from "@/components/Chip";

function renderRichText(text: string) {
  return text.split(/(_[^_]+_)/g).map((part, i) =>
    part.startsWith("_") && part.endsWith("_") ? (
      <em
        key={i}
        className="italic underline decoration-[var(--ink-faint)] underline-offset-[3px]"
      >
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    )
  );
}

export default function Home() {
  const [chipOne, chipTwo] = content.hero.building;

  return (
    <main>
      {/* Hero */}
      <section id="home" className="scroll-reveal-top scroll-mt-24 pb-0 pt-10 sm:pt-16">
        <div className="flex flex-col items-center">
          <div className="enter-stage shrink-0 [--enter-delay:40ms]">
            <Avatar size="portrait" />
          </div>
          <div className="enter-stage mt-4 text-center [--enter-delay:100ms]">
            <h1 className="text-[16px] font-semibold leading-tight tracking-[-0.02em] text-ink">
              {content.name}
            </h1>
            <p className="mt-1 text-[12.5px] leading-snug text-[var(--ink-faint)]">
              <span className="italic">{content.pronunciation}</span>
              <span aria-hidden className="mx-1.5 text-[var(--line)]">
                ·
              </span>
              <span>{content.pronouns}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-[14.5px] leading-[1.85] tracking-[-0.006em] text-ink sm:mt-10 sm:space-y-5 sm:text-[14px] sm:leading-[1.85]">
          {content.hero.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="enter-stage"
              style={{ "--enter-delay": `${165 + i * 35}ms` } as CSSProperties}
            >
              {renderRichText(paragraph)}
            </p>
          ))}
          <p className="enter-stage [--enter-delay:235ms]">
            I&apos;m currently designing and building <Chip {...chipOne} /> and{" "}
            <Chip {...chipTwo} />
            {content.hero.closing}
          </p>
        </div>
      </section>

      {/* Tools & apps dock */}
      <AppDock />

      {/* Trusted by brands — hidden for now. To restore, re-add:
          import { TrustedBrands } from "@/components/TrustedBrands";
          <TrustedBrands {...content.trustedBrands} /> */}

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
          <div className="mt-4 flex flex-col items-start gap-2 text-[13.5px] sm:text-[13px]">
            <a
              href={content.gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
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
            <a
              href={content.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 py-1 font-medium text-ink active:scale-[0.98]"
            >
              <span className="dotted-sweep">Chat on WhatsApp</span>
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

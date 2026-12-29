import type { CSSProperties } from "react";
import { Mail, MessageText } from "pixelarticons/react";
import { content } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { GitHubSkyline } from "@/components/GitHubSkyline";
import { ProjectCard } from "@/components/ProjectCard";
import { Chip } from "@/components/Chip";
import { BioToken } from "@/components/BioIcons";
import type { BioIconName } from "@/components/BioIcons";

const BIO_ICONS = new Set<BioIconName>([
  "pencil",
  "smiley",
  "hammer",
  "figma",
  "code",
  "hourglass",
  "grad",
]);

function renderRichText(text: string) {
  return text.split(/(\[[a-z]+:[^\]]+\]|_[^_]+_)/g).map((part, i) => {
    if (part.startsWith("[") && part.endsWith("]")) {
      const colon = part.indexOf(":");
      const icon = part.slice(1, colon) as BioIconName;
      const word = part.slice(colon + 1, -1);
      if (BIO_ICONS.has(icon)) {
        return (
          <BioToken key={i} icon={icon}>
            {word}
          </BioToken>
        );
      }
    }
    if (part.startsWith("_") && part.endsWith("_")) {
      return (
        <em
          key={i}
          className="italic underline decoration-[var(--ink-faint)] underline-offset-[3px]"
        >
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export default function Home() {
  const [chipOne, chipTwo] = content.hero.building;
  // Use a full-width lead card whenever there's an odd number of projects
  // so the 2-column grid always stays visually balanced.
  const hasLead = content.work.length % 2 === 1;

  return (
    <main>
      {/* Hero */}
      <section
        id="home"
        className="scroll-reveal-top scroll-mt-24 pb-10 pt-10 min-[701px]:pb-14 min-[701px]:pt-16"
      >
        {/* Identity row: pixel-stepped portrait beside large Geist H1 */}
        <div className="flex items-center gap-5 min-[701px]:gap-6">
          <div className="enter-stage shrink-0 [--enter-delay:40ms]">
            <Avatar size="portrait" />
          </div>
          <div className="enter-stage min-w-0 [--enter-delay:90ms]">
            <h1 className="text-[clamp(28px,5.2vw,44px)] font-medium leading-[1.1] tracking-[-0.045em] text-ink">
              {content.name}
            </h1>
            <p className="mt-2 text-[16px] leading-[1.3] tracking-[-0.015em] text-[var(--ink-faint)] min-[701px]:text-[19px]">
              {content.title}
            </p>
          </div>
        </div>

        {/* Editorial bio paragraphs */}
        <div className="mt-9 max-w-[39em] space-y-4 text-[16.5px] leading-[1.75] tracking-[-0.008em] text-[var(--body)] min-[701px]:mt-11 min-[701px]:text-[18px]">
          {content.hero.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="enter-stage"
              style={{ "--enter-delay": `${145 + i * 35}ms` } as CSSProperties}
            >
              {renderRichText(paragraph)}
            </p>
          ))}
          <p className="enter-stage [--enter-delay:185ms]">
            {content.hero.buildingLead} <Chip {...chipOne} /> and{" "}
            <Chip {...chipTwo} />
            {content.hero.closing}
          </p>
          <p className="enter-stage [--enter-delay:220ms]">
            {renderRichText(content.hero.education)}
          </p>
        </div>

        {/* Hero CTA row */}
        <div className="enter-stage mt-8 flex flex-wrap items-center gap-2.5 [--enter-delay:250ms]">
          <a
            href={content.gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-press group/bio inline-flex h-10 items-center gap-2 rounded-[10px] bg-ink px-4 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-[#242629]"
          >
            <Mail
              width={18}
              height={18}
              aria-hidden="true"
              className="pixel-hop text-[var(--signal)]"
            />
            <span>Email me</span>
          </a>
          <a
            href={content.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-press group/bio inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-[var(--line-soft)]"
          >
            <MessageText
              width={18}
              height={18}
              aria-hidden="true"
              className="pixel-hop text-[var(--signal-strong)]"
            />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* AppDock — hidden for now. To restore, re-add:
          import { AppDock } from "@/components/AppDock";
          <AppDock /> */}

      {/* GitHub contribution skyline */}
      <GitHubSkyline username={content.githubUsername} />

      {/* Trusted by brands — hidden for now. To restore, re-add:
          import { TrustedBrands } from "@/components/TrustedBrands";
          <TrustedBrands {...content.trustedBrands} /> */}

      {/* Selected work */}
      <section
        id="work"
        className="scroll-mt-24 pt-[88px] min-[701px]:pt-[128px]"
      >
        <div className="scroll-reveal mb-7 flex items-baseline justify-between gap-4 min-[701px]:mb-9">
          <h2 className="text-[22px] font-medium leading-[1.3] tracking-[-0.03em] text-ink min-[701px]:text-[24px]">
            Selected work
          </h2>
          <span className="text-[14px] tabular-nums text-[var(--ink-faint)]">
            {String(content.work.length).padStart(2, "0")} projects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 min-[701px]:grid-cols-2 min-[701px]:gap-y-16">
          {content.work.map((project, i) => (
            <ProjectCard
              key={project.slug}
              href={project.comingSoon ? undefined : `/work/${project.slug}`}
              title={project.title}
              description={project.description}
              category={project.category}
              gradient={project.gradient}
              image={project.image}
              video={project.video}
              comingSoon={project.comingSoon}
              lead={hasLead && i === 0}
              enterDelay={180 + i * 60}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

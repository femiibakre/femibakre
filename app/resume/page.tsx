import type { Metadata } from "next";
import { content } from "@/lib/content";
import type { ResumeExperience } from "@/lib/content";
import { Avatar } from "@/components/Avatar";

export const metadata: Metadata = {
  title: `Resume — ${content.name}`,
  description: content.resume.summary,
};

function ExperiencePixelIcon({ icon }: { icon: ResumeExperience["icon"] }) {
  switch (icon) {
    case "car":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="mt-0.5 shrink-0"
        >
          <rect x="4" y="4" width="8" height="4" fill="#4f5358" />
          <rect x="5" y="5" width="6" height="2" fill="#e6f4ea" />
          <rect x="2" y="7" width="12" height="4" fill="#101112" />
          <rect x="3" y="8" width="2" height="1" fill="#83df9a" />
          <rect x="11" y="8" width="2" height="1" fill="#83df9a" />
          <rect x="3" y="11" width="3" height="2" fill="#4f5358" />
          <rect x="10" y="11" width="3" height="2" fill="#4f5358" />
        </svg>
      );
    case "agency":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="mt-0.5 shrink-0"
        >
          <rect x="2" y="9" width="5" height="5" fill="#101112" />
          <rect x="9" y="9" width="5" height="5" fill="#42b465" />
          <rect x="5" y="3" width="6" height="5" fill="#83df9a" />
          <rect x="7" y="5" width="2" height="1" fill="#0c1f13" />
        </svg>
      );
    case "freelance":
    default:
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="mt-0.5 shrink-0"
        >
          <rect x="3" y="6" width="8" height="7" fill="#101112" />
          <rect x="11" y="8" width="2" height="3" fill="#4f5358" />
          <rect x="4" y="7" width="6" height="1" fill="#83df9a" />
          <rect x="5" y="3" width="1" height="2" fill="#73787f" />
          <rect x="8" y="2" width="1" height="3" fill="#73787f" />
        </svg>
      );
  }
}

function GraduationPixelIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="mt-0.5 shrink-0"
    >
      <rect x="4" y="4" width="8" height="2" fill="#101112" />
      <rect x="2" y="5" width="12" height="2" fill="#101112" />
      <rect x="4" y="7" width="8" height="4" fill="#4f5358" />
      <rect x="6" y="8" width="4" height="2" fill="#83df9a" />
      <rect x="13" y="7" width="1" height="5" fill="#42b465" />
    </svg>
  );
}

export default function ResumePage() {
  const { resume } = content;

  return (
    <main className="cv-page pb-8 pt-9 min-[701px]:pt-14 print:pt-0">
      {/* CV Opening / Identity */}
      <header className="cv-top">
        <div className="flex items-center gap-[18px] min-[701px]:gap-6">
          <div className="enter-stage shrink-0 [--enter-delay:40ms]">
            <Avatar size="portrait" />
          </div>
          <div className="enter-stage min-w-0 [--enter-delay:90ms]">
            <h1 className="text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.12] tracking-[-0.045em] text-ink">
              {content.name}
            </h1>
            <p className="mt-1.5 text-[16px] leading-[1.4] tracking-[-0.01em] text-[var(--ink-faint)] min-[701px]:text-[18px]">
              {resume.headline}
            </p>
          </div>
        </div>

        {/* Summary */}
        <p className="cv-summary enter-stage mt-8 max-w-[37em] text-[17px] leading-[1.65] tracking-[-0.012em] text-[var(--body)] [--enter-delay:140ms] min-[701px]:mt-10 min-[701px]:text-[19px]">
          {resume.summary}
        </p>

        {/* Action buttons */}
        <div className="cv-actions enter-stage mt-8 flex flex-wrap items-center gap-2.5 [--enter-delay:185ms] print:hidden">
          <a
            href={content.resumePdf}
            download={content.resumeDownloadName}
            className="interactive-press group inline-flex h-10 items-center gap-2 rounded-[10px] bg-ink px-4 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-[#242629]"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              shapeRendering="crispEdges"
              className="text-[var(--signal)] transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <rect x="7" y="2" width="2" height="7" fill="currentColor" />
              <rect x="5" y="7" width="2" height="2" fill="currentColor" />
              <rect x="9" y="7" width="2" height="2" fill="currentColor" />
              <rect x="7" y="9" width="2" height="2" fill="currentColor" />
              <rect x="2" y="12" width="12" height="2" fill="currentColor" />
            </svg>
            <span>Download PDF</span>
          </a>

          <a
            href={content.gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-press group inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-[var(--line-soft)]"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              shapeRendering="crispEdges"
              className="text-[var(--signal-strong)] transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <path
                fill="currentColor"
                d="M1 3h14v10H1V3Zm2 2v1h2v1h2v1h2V7h2V6h2V5H3Zm0 2v4h10V7h-2v1H9v1H7V8H5V7H3Z"
              />
            </svg>
            <span>Email me</span>
          </a>

          <a
            href={content.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-press inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-[var(--line-soft)]"
          >
            <span>WhatsApp</span>
            <span aria-hidden="true" className="text-[var(--ink-faint)]">
              ↗
            </span>
          </a>
        </div>

        {/* Contact metadata row */}
        <div className="enter-stage mt-8 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[15px] text-[var(--ink-faint)] [--enter-delay:220ms]">
          <span>{resume.locationLabel}</span>
          <a
            href={content.gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-ink hover:decoration-[var(--signal-strong)]"
          >
            {content.email}
          </a>
          <a
            href={content.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tabular-nums underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-ink hover:decoration-[var(--signal-strong)]"
          >
            {resume.phone}
          </a>
          <a
            href={resume.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-ink hover:decoration-[var(--signal-strong)]"
          >
            {resume.linkedinLabel}
          </a>
        </div>
      </header>

      {/* Experience */}
      <section className="cv-section mt-16 grid grid-cols-1 gap-x-6 border-t border-[var(--line)] pt-8 min-[701px]:mt-[88px] min-[701px]:grid-cols-[200px_minmax(0,1fr)]">
        <h2 className="mb-8 text-[24px] font-medium leading-[1.3] tracking-[-0.03em] text-ink min-[701px]:sticky min-[701px]:top-8 min-[701px]:mb-0 min-[701px]:self-start min-[701px]:text-[19px] min-[701px]:tracking-[-0.025em]">
          Experience
        </h2>

        <ol className="cv-list grid gap-11 min-[701px]:gap-[52px]">
          {resume.experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="cv-entry grid grid-cols-[24px_minmax(0,1fr)] gap-[14px] min-[701px]:gap-[18px]"
            >
              <ExperiencePixelIcon icon={job.icon} />

              <div className="min-w-0">
                <div className="flex flex-col gap-1 min-[701px]:flex-row min-[701px]:items-baseline min-[701px]:justify-between min-[701px]:gap-5">
                  <h3 className="text-[19px] font-medium leading-[1.3] tracking-[-0.025em] text-ink">
                    {job.company}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-2 text-[15px] tabular-nums text-[var(--ink-faint)]">
                    {job.current && (
                      <span
                        aria-hidden="true"
                        className="h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
                      />
                    )}
                    <span>{job.period}</span>
                  </span>
                </div>

                <p className="mt-0.5 text-[16px] leading-[1.55] text-[var(--ink-faint)]">
                  {job.role}
                </p>

                <ul className="mt-4 grid gap-2.5">
                  {job.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="relative pl-[18px] text-[16px] leading-[1.6] text-[var(--body)] before:absolute before:left-0 before:top-[0.68em] before:h-[5px] before:w-[5px] before:bg-[var(--ink-faint)] before:content-['']"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* My own products */}
      <section className="cv-section mt-16 grid grid-cols-1 gap-x-6 border-t border-[var(--line)] pt-8 min-[701px]:mt-[88px] min-[701px]:grid-cols-[200px_minmax(0,1fr)]">
        <h2 className="mb-8 text-[24px] font-medium leading-[1.3] tracking-[-0.03em] text-ink min-[701px]:sticky min-[701px]:top-8 min-[701px]:mb-0 min-[701px]:self-start min-[701px]:text-[19px] min-[701px]:tracking-[-0.025em]">
          Building
        </h2>

        <ol className="cv-list grid gap-11 min-[701px]:gap-[52px]">
          {resume.products.map((product) => (
            <li
              key={product.name}
              className="cv-entry grid grid-cols-[24px_minmax(0,1fr)] gap-[14px] min-[701px]:gap-[18px]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 h-6 w-6 shrink-0 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                style={{ background: product.color }}
              />

              <div className="min-w-0">
                <div className="flex flex-col gap-1 min-[701px]:flex-row min-[701px]:items-baseline min-[701px]:justify-between min-[701px]:gap-5">
                  <h3 className="text-[19px] font-medium leading-[1.3] tracking-[-0.025em] text-ink">
                    {product.name}
                  </h3>
                  {product.href ? (
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] text-[var(--ink-faint)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-ink hover:decoration-[var(--signal-strong)]"
                    >
                      {product.href.replace(/^https?:\/\//, "")}
                    </a>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-2 text-[15px] text-[var(--ink-faint)]">
                      <span
                        aria-hidden="true"
                        className="h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
                      />
                      <span>{product.status}</span>
                    </span>
                  )}
                </div>

                <p className="mt-2 text-[16px] leading-[1.6] text-[var(--body)]">
                  {product.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Education */}
      <section className="cv-section mt-16 grid grid-cols-1 gap-x-6 border-t border-[var(--line)] pt-8 min-[701px]:mt-[88px] min-[701px]:grid-cols-[200px_minmax(0,1fr)]">
        <h2 className="mb-8 text-[24px] font-medium leading-[1.3] tracking-[-0.03em] text-ink min-[701px]:sticky min-[701px]:top-8 min-[701px]:mb-0 min-[701px]:self-start min-[701px]:text-[19px] min-[701px]:tracking-[-0.025em]">
          Education
        </h2>

        <ol className="cv-list grid gap-11 min-[701px]:gap-[52px]">
          {resume.education.map((edu) => (
            <li
              key={edu.degree}
              className="cv-entry grid grid-cols-[24px_minmax(0,1fr)] gap-[14px] min-[701px]:gap-[18px]"
            >
              <GraduationPixelIcon />

              <div className="min-w-0">
                <div className="flex flex-col gap-1 min-[701px]:flex-row min-[701px]:items-baseline min-[701px]:justify-between min-[701px]:gap-5">
                  <h3 className="text-[19px] font-medium leading-[1.3] tracking-[-0.025em] text-ink">
                    {edu.degree}
                  </h3>
                  <span className="shrink-0 text-[15px] tabular-nums text-[var(--ink-faint)]">
                    {edu.period}
                  </span>
                </div>

                <p className="mt-0.5 text-[16px] leading-[1.55] text-[var(--ink-faint)]">
                  {edu.institution}
                </p>

                {edu.details && (
                  <p className="mt-2.5 text-[16px] leading-[1.6] text-[var(--body)]">
                    {edu.details}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills & Tools */}
      <section className="cv-section mt-16 grid grid-cols-1 gap-x-6 border-t border-[var(--line)] pt-8 min-[701px]:mt-[88px] min-[701px]:grid-cols-[200px_minmax(0,1fr)]">
        <h2 className="mb-8 text-[24px] font-medium leading-[1.3] tracking-[-0.03em] text-ink min-[701px]:sticky min-[701px]:top-8 min-[701px]:mb-0 min-[701px]:self-start min-[701px]:text-[19px] min-[701px]:tracking-[-0.025em]">
          Skills &amp; Tools
        </h2>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-[16px] leading-[1.6] text-[var(--body)] min-[701px]:grid-cols-2 min-[701px]:gap-y-3">
          {resume.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

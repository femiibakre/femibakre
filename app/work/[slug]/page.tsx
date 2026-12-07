import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { ProtectedGallery } from "@/components/ProtectedMedia";

type Params = { params: Promise<{ slug: string }> };

// Pre-render a page for each available project in content.work.
export function generateStaticParams() {
  return content.work
    .filter((p) => !p.comingSoon)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = content.work.find((p) => p.slug === slug);
  if (!project || project.comingSoon) return {};
  return {
    title: `${project.title} — ${content.name}`,
    description: project.description,
  };
}

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const project = content.work.find((p) => p.slug === slug);
  if (!project || project.comingSoon) notFound();

  return (
    <main className="scroll-mt-24 pt-10 sm:pt-20">
      {/* Back link */}
      <Link
        href="/#work"
        className="group inline-flex items-center gap-2 py-1 text-[13.5px] font-medium text-[var(--ink-soft)] transition-colors hover:text-ink sm:py-0 sm:text-[13px]"
      >
        <span
          aria-hidden
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5"
        >
          ←
        </span>
        Work
      </Link>

      {/* Title */}
      <header className="enter-stage mt-5 [--enter-delay:70ms] sm:mt-6">
        <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
          {project.category}
        </span>
        <h1 className="mt-2 text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.01em] text-ink sm:text-[1.75rem]">
          {project.title}
        </h1>
        <p className="mt-3 max-w-[520px] text-[14px] leading-[1.6] text-[var(--ink-soft)]">
          {project.description}
        </p>
      </header>

      {/* Protected image or video showcase */}
      <ProtectedGallery
        items={project.gallery}
        mediaType={project.mediaType}
        gradient={project.gradient}
        defaultAspect={project.aspectRatio ?? "16/9"}
      />

      <div className="mt-12 border-t border-[var(--line)] pt-6 text-[13px]">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 font-medium text-ink"
        >
          <span
            aria-hidden
            className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5"
          >
            ←
          </span>
          <span className="link-grow pb-0.5">Back to all work</span>
        </Link>
      </div>
    </main>
  );
}

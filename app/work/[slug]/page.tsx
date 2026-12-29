import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { ProtectedGallery } from "@/components/ProtectedMedia";
import { ReadDock } from "@/components/ReadDock";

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

  const dockItems = project.gallery.map((item, idx) => ({
    id: `piece-${idx}`,
    title: item.title,
  }));

  return (
    <main className="scroll-mt-24 pt-10 min-[701px]:pt-14">
      {/* Case study / showcase header */}
      <header className="enter-stage max-w-[640px] [--enter-delay:70ms]">
        <div className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-faint)]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
          />
          <span>{project.category}</span>
          <span aria-hidden="true" className="text-[var(--line)]">
            ·
          </span>
          <span className="tabular-nums">
            {project.gallery.length}{" "}
            {project.gallery.length === 1 ? "piece" : "pieces"}
          </span>
        </div>

        <h1 className="mt-3 text-[clamp(32px,5.2vw,48px)] font-medium leading-[1.1] tracking-[-0.045em] text-ink">
          {project.title}
        </h1>

        <p className="mt-4 text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--body)] min-[701px]:text-[18px]">
          {project.description}
        </p>
      </header>

      {/* Protected image or video showcase */}
      <ProtectedGallery
        items={project.gallery}
        mediaType={project.mediaType}
        gradient={project.gradient}
        defaultAspect={project.aspectRatio ?? "16/9"}
        columns={project.galleryColumns}
      />

      {/* Next / back navigation */}
      <div className="mt-20 border-t border-[var(--line)] pt-8 text-[15px] min-[701px]:mt-28">
        <Link
          href="/"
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

      {/* Floating scroll progress + jump dock */}
      <ReadDock projectTitle={project.title} items={dockItems} />
    </main>
  );
}

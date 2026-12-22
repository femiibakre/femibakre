import Link from "next/link";
import type { BrandItem } from "@/lib/content";

type Props = {
  heading: string;
  description: string;
  brands: BrandItem[];
};

function BrandMark({ brand }: { brand: BrandItem }) {
  if (brand.logo) {
    return (
      <img
        src={brand.logo}
        alt={brand.name}
        className="max-h-8 w-auto max-w-full object-contain opacity-80 transition-opacity duration-200 group-hover:opacity-100"
      />
    );
  }

  switch (brand.id) {
    case "iao-pharma":
      return (
        <div className="flex items-center gap-2 text-ink">
          <svg
            width="30"
            height="17"
            viewBox="0 0 64 36"
            fill="currentColor"
            aria-hidden
            className="shrink-0"
          >
            <rect x="0" y="6" width="8" height="24" rx="1.5" />
            <path d="M12 6h9l7 24h-9L12 6Z" />
            <circle cx="43" cy="18" r="12" />
          </svg>
          <span className="text-[8.5px] font-medium leading-[1.15] tracking-[-0.01em]">
            IAO Pharma
            <br />
            Consulting Services
          </span>
        </div>
      );

    case "carlos-pharma":
      return (
        <div className="text-center text-ink">
          <div className="text-[18px] font-bold leading-none tracking-[-0.04em]">
            Carl<span className="inline-block scale-x-105">o</span>s
          </div>
          <div className="mt-1 text-[5.5px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
            Pharmaceuticals Ltd
          </div>
        </div>
      );

    case "kryptfo":
      return (
        <div className="flex items-center gap-2 text-ink">
          <svg
            width="22"
            height="22"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden
            className="shrink-0"
          >
            <path d="M4 5.5 29 3v30L4 30.5V5.5Z" fill="currentColor" />
            <circle cx="11" cy="18" r="3.5" fill="var(--bg)" />
            <path d="M14 18 24 8v20L14 18Z" fill="var(--bg)" />
          </svg>
          <span className="text-[13px] font-medium italic tracking-[-0.02em]">
            kryptfo
          </span>
        </div>
      );

    case "triple-c":
      return (
        <svg
          width="34"
          height="20"
          viewBox="0 0 56 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="butt"
          aria-hidden
          className="text-ink"
        >
          <path d="M8 29a20 20 0 0 1 40 0" />
          <path d="M16 29a12 12 0 0 1 24 0" />
          <path d="M22 10 19 3M28 8V1M34 10l3-7" strokeWidth="3.2" />
        </svg>
      );

    case "joes-spanish-wines":
      return (
        <svg
          width="38"
          height="38"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden
          className="text-ink"
        >
          <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="1.5" />
          <circle
            cx="40"
            cy="40"
            r="26"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 2.5"
          />
          <path
            d="M32 49c3 3 9 3 13-1l7-8-9-9-8 7c-4 4-4 8-3 11Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M44 33l4-4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="40" cy="14" r="1.4" fill="currentColor" />
          <circle cx="40" cy="66" r="1.4" fill="currentColor" />
          <circle cx="14" cy="40" r="1.4" fill="currentColor" />
          <circle cx="66" cy="40" r="1.4" fill="currentColor" />
        </svg>
      );

    case "design-altitude":
      return (
        <div className="flex items-center gap-1.5 text-ink">
          <svg
            width="22"
            height="22"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden
            className="shrink-0"
          >
            <path d="M2 3h20c4.5 0 8 3.5 8 8v18H2V3Z" opacity="0.14" />
            <path d="M2 27 16 13l14 14H2Z" />
            <path d="M2 5h10c3.5 0 6 2.5 6 6v4L2 29V5Z" opacity="0.9" />
          </svg>
          <span className="text-[10.5px] font-bold leading-[1.02] tracking-[-0.03em]">
            Design<span className="ml-0.5 text-[var(--ink-soft)]">•</span>
            <br />
            Altitude
          </span>
        </div>
      );

    case "data-sphere":
      return (
        <div className="flex items-center gap-1.5 text-ink">
          <svg
            width="22"
            height="22"
            viewBox="0 0 36 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            aria-hidden
            className="shrink-0"
          >
            <circle cx="18" cy="18" r="14" />
            <ellipse cx="18" cy="21" rx="10" ry="9" />
            <ellipse cx="18" cy="24" rx="6" ry="5" />
          </svg>
          <div className="leading-none">
            <div className="text-[11px] font-bold tracking-[0.04em]">DATA</div>
            <div className="mt-0.5 text-[6px] font-medium tracking-[0.22em] text-[var(--ink-soft)]">
              SPHERE
            </div>
          </div>
        </div>
      );

    case "curve":
      return (
        <div className="flex items-center gap-1.5 text-ink">
          <svg
            width="18"
            height="16"
            viewBox="0 0 28 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            aria-hidden
            className="shrink-0"
          >
            <path d="M5 17C5 10.5 10 5 17 5" />
            <path d="M4 21h14" strokeWidth="3.2" />
          </svg>
          <span className="text-[15px] font-bold tracking-[-0.03em]">curve</span>
        </div>
      );

    default:
      return (
        <span className="text-[13px] font-medium text-ink">{brand.name}</span>
      );
  }
}

export function TrustedBrands({ heading, description, brands }: Props) {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="scroll-reveal scroll-mt-24 pt-14 sm:pt-[76px]"
    >
      <div className="mb-6 sm:mb-7">
        <h2
          id="brands-heading"
          className="text-[14px] font-semibold leading-[21px] text-ink"
        >
          {heading}
        </h2>
        <p className="mt-2 max-w-[540px] text-[13.5px] leading-[1.6] text-ink">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
        {brands.map((brand) => {
          const external = brand.href ? /^https?:/.test(brand.href) : false;
          const itemClass =
            "group inline-flex items-center opacity-75 transition-opacity duration-200 hover:opacity-100";

          if (!brand.href) {
            return (
              <div
                key={brand.id}
                title={brand.name}
                aria-label={brand.name}
                className="inline-flex items-center opacity-80 transition-opacity duration-200 hover:opacity-100"
              >
                <BrandMark brand={brand} />
              </div>
            );
          }

          if (external) {
            return (
              <a
                key={brand.id}
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                title={brand.name}
                aria-label={brand.name}
                className={itemClass}
              >
                <BrandMark brand={brand} />
              </a>
            );
          }

          return (
            <Link
              key={brand.id}
              href={brand.href}
              title={brand.name}
              aria-label={brand.name}
              className={itemClass}
            >
              <BrandMark brand={brand} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

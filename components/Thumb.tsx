import Image from "next/image";

/**
 * Project thumbnail. If an `image` path is supplied it renders that photo
 * (with the same hover-zoom as the reference). Otherwise it draws a tasteful
 * gradient placeholder with the title set in the serif display face — so the
 * grid looks intentional before you add real screenshots.
 */
export function Thumb({
  title,
  gradient,
  image,
  sizes = "(max-width: 700px) 100vw, 460px",
}: {
  title: string;
  gradient: string;
  image?: string;
  sizes?: string;
}) {
  if (image) {
    return (
      <div data-protected-media className="relative h-full w-full">
        <Image
          src={image}
          alt={title}
          fill
          draggable={false}
          sizes={sizes}
          className="pointer-events-none select-none object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <div aria-hidden="true" className="absolute inset-0 z-10" />
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 flex items-end p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      style={{ background: gradient }}
    >
      <span className="font-serif text-[1.75rem] italic leading-none text-ink/25">
        {title}
      </span>
    </div>
  );
}

import Image from "next/image";

/**
 * Project thumbnail. Renders a muted looping preview video when `video` is
 * provided (with `image` as poster), otherwise renders the static `image`
 * or a clean gradient fallback.
 */
export function Thumb({
  title,
  gradient,
  image,
  video,
  sizes = "(max-width: 700px) 100vw, 460px",
}: {
  title: string;
  gradient: string;
  image?: string;
  video?: string;
  sizes?: string;
}) {
  if (video) {
    return (
      <div data-protected-media className="relative h-full w-full bg-black">
        <video
          src={video}
          poster={image}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          className="pointer-events-none h-full w-full select-none object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <div aria-hidden="true" className="absolute inset-0 z-10" />
      </div>
    );
  }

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

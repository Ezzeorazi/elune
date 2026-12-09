import Image from "next/image";

// Shows the whole product photo (never cropped) inside a fixed-ratio frame.
// The empty space around photos with a different aspect ratio is filled with
// a blurred, enlarged copy of the same photo, so cards stay uniform.
export default function ProductImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes="64px"
        className="object-cover scale-125 blur-2xl opacity-70"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-contain ${className}`}
      />
    </>
  );
}

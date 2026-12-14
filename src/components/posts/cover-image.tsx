import Image from "next/image";
import { LensMark } from "@/components/brand/lens-mark";
import { isOptimizableImage } from "@/lib/storage/media-host";

type CoverImageProps = {
  src: string | null;
  alt: string | null;
  /** Rendered width hint for responsive images. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** 16:9 cover. Falls back to a branded tile when a post has no image. */
export function CoverImage({ src, alt, sizes, priority = false, className = "" }: CoverImageProps) {
  return (
    <div className={`relative aspect-video overflow-hidden bg-surface ${className}`}>
      {!src ? (
        <div className="flex size-full items-center justify-center">
          <LensMark frame="var(--color-line)" lens="var(--color-line)" glint={false} className="h-1/2 w-auto" />
        </div>
      ) : isOptimizableImage(src) ? (
        <Image src={src} alt={alt ?? ""} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        // External image host: shown without the optimiser.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? ""}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </div>
  );
}

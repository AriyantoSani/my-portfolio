import type { EnglishGalleryContent } from "@/data/english";
import type { ProjectGalleryImage } from "@/data/types";
import { LocalizedImage } from "./LocalizedImage";
import { LocalizedText } from "./LocalizedText";

export function ProjectGallery({ images, englishImages = [] }: { images: ProjectGalleryImage[]; englishImages?: EnglishGalleryContent[] }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {images.map((image, index) => (
        <figure key={image.src} data-reveal className="mb-4 break-inside-avoid">
          <LocalizedImage
            src={image.src}
            enAlt={englishImages[index]?.alt ?? image.alt}
            idAlt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="h-auto w-full rounded-xl border border-border bg-surface"
          />
          <figcaption className="mt-2 text-sm font-semibold text-text-secondary">
            <LocalizedText en={englishImages[index]?.title ?? image.title} id={image.title} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

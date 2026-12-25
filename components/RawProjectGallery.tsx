import type { EnglishGalleryContent } from "@/data/english";
import type { ProjectGalleryImage } from "@/data/types";
import { LocalizedImage } from "./LocalizedImage";
import { LocalizedText } from "./LocalizedText";

export function RawProjectGallery({ images, englishImages = [] }: { images: ProjectGalleryImage[]; englishImages?: EnglishGalleryContent[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {images.map((image, index) => (
        <figure key={image.src} data-reveal className="min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface sm:aspect-[16/10]">
            <LocalizedImage
              src={image.src}
              enAlt={englishImages[index]?.alt ?? image.alt}
              idAlt={image.alt}
              fill
              sizes="(max-width: 639px) 100vw, 50vw"
              className="object-contain p-3 sm:p-5"
            />
          </div>
          <figcaption className="mt-2 text-sm font-semibold text-text-secondary">
            <LocalizedText en={englishImages[index]?.title ?? image.title} id={image.title} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

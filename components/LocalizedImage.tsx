"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/site";
import { useLocale } from "./LocaleProvider";

type LocalizedImageProps = Omit<ImageProps, "alt"> & {
  enAlt: string;
  idAlt: string;
};

export function LocalizedImage({
  enAlt,
  idAlt,
  className,
  fill,
  onLoad,
  onError,
  src,
  ...props
}: LocalizedImageProps) {
  const { locale } = useLocale();
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    const image = imageRef.current;
    if (image?.complete) setLoaded(true);
  }, [src]);

  return (
    <span className={`${fill ? "absolute inset-0 block" : "relative block"} overflow-hidden ${loaded ? "" : "image-shimmer"}`}>
      <Image
        {...props}
        ref={imageRef}
        src={typeof src === "string" ? withBasePath(src) : src}
        fill={fill}
        alt={locale === "id" ? idAlt : enAlt}
        className={`${className ?? ""} ${loaded ? "image-loaded" : ""}`}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoaded(true);
          onError?.(event);
        }}
      />
    </span>
  );
}

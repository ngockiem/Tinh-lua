"use client";

import { useEffect, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";

interface SilkImageProps extends Omit<ImageProps, "onLoad" | "className"> {
  /** Classes applied directly to the <Image> element (e.g. object-cover, hover zoom). */
  imgClassName?: string;
  /** Classes applied to the guaranteed-relative container when using `fill`, or wrapper. */
  containerClassName?: string;
  /** Optional priority override for above-the-fold hero images. */
  priority?: boolean;
}

export function SilkImage({
  src,
  alt,
  fill = true,
  priority = false,
  sizes,
  imgClassName = "object-cover",
  containerClassName = "",
  ...rest
}: SilkImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  if (fill) {
    return (
      <div className={`relative overflow-hidden bg-warm-sand/25 ${containerClassName}`}>
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          onLoad={() => setLoaded(true)}
          className={`transition-opacity duration-500 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
          {...rest}
        />
      </div>
    );
  }

  return (
    <Image
      ref={imgRef}
      src={src}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-500 ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      } ${imgClassName}`}
      {...rest}
    />
  );
}

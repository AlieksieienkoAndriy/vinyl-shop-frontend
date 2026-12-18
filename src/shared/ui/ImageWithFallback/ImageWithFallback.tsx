import { useState, type ComponentPropsWithoutRef } from "react";
import { classNames } from "@/shared/lib";
import styles from "./ImageWithFallback.module.css";

interface ImageWithFallbackProps extends Omit<
  ComponentPropsWithoutRef<"img">,
  "src"
> {
  src: string | null;
  fallbackText: string;
}

export function ImageWithFallback({
  src,
  fallbackText,
  className,
  alt,
  ...rest
}: ImageWithFallbackProps) {
  const [hasImageError, setHasImageError] = useState(false);

  if (src === null || hasImageError) {
    return (
      <div className={classNames(styles.placeholder, className)}>
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      {...rest}
      className={className}
      src={src}
      alt={alt}
      onError={() => setHasImageError(true)}
    />
  );
}

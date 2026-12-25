const RESPONSIVE_WIDTHS = [320, 480, 640, 960, 1280] as const;

export function buildResponsiveSrcSet(src: string, intrinsicWidth: number): string {
  if (!src.endsWith(".webp")) return "";
  const candidates = [
    ...RESPONSIVE_WIDTHS.filter((w) => w < intrinsicWidth).map((w) => ({
      src: src.replace(/\.webp$/, `-${w}.webp`),
      width: w,
    })),
    { src, width: intrinsicWidth },
  ];
  return candidates.map((c) => `${c.src} ${c.width}w`).join(", ");
}

export interface ResponsiveImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  eager?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  sizes = "100vw",
  className,
  eager = false,
}: ResponsiveImageProps) {
  const srcSet = buildResponsiveSrcSet(src, width);
  return (
    <img
      src={src}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

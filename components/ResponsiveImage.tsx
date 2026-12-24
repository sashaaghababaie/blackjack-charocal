import images from "@/images.config.json";

type Props = {
  image: keyof typeof images;
  alt: string;
  /** Rendered width per breakpoint, so the browser picks the right file. */
  sizes: string;
  className?: string;
  /** Set for above-the-fold images. */
  priority?: boolean;
};

export default function ResponsiveImage({ image, alt, sizes, className, priority }: Props) {
  const { name, width, height, widths } = images[image];
  const url = (w: number) => `${process.env.NEXT_PUBLIC_BASE_PATH}/images/${name}-${w}.webp`;

  return (
    // next/image cannot optimise in a static export, so srcset is written by hand.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(widths[widths.length - 1])}
      srcSet={widths.map((w) => `${url(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

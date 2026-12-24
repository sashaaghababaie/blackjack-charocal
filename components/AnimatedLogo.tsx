import Link from "next/link";
import { siteConfig } from "@/site.config";
import ResponsiveImage from "./ResponsiveImage";

/** Large at the top of the page, shrinks into the navbar once scrolled (see globals.css). */
export default function AnimatedLogo() {
  return (
    <Link href="/#top" dir="ltr" aria-label={siteConfig.name} className="logo">
      <ResponsiveImage
        image="logo"
        alt=""
        sizes="(min-width: 1367px) 224px, (min-width: 768px) 200px, 140px"
        priority
        className="logo-image"
      />
      <span className="logo-tagline">{siteConfig.tagline}</span>
    </Link>
  );
}

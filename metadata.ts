import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

// Next merges metadata shallowly, so each page needs the whole openGraph object.
export function pageMetadata(title: string, path: string): Metadata {
  const { name, description } = siteConfig;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: name,
      title,
      description,
      url: path,
      images: [{ url: "/og.jpg", width: 1600, height: 630, alt: title }],
    },
  };
}

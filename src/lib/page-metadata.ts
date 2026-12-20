import type { Metadata } from "next";
import { site } from "./site";

// Share the site's 1200 × 630 brand card. Articles keep their own covers.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const image = {
    url: new URL("/opengraph-image.png", site.domain).href,
    width: 1200,
    height: 630,
    alt: "Oillinko — Oil & Gas Equipment Sourcing & Procurement",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title,
      description,
      url: new URL(path, site.domain).href,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function getSiteUrl(): string {
  return siteConfig.siteUrl.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string | undefined {
  const base = getSiteUrl();
  if (!base) {
    return undefined;
  }
  if (path === "/") {
    return base;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.shortName} – Thông cống và hút hầm cầu tại Biên Hòa`,
} as const;

export type OgImageInput = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: string;
  openGraphType?: "website" | "article";
  images?: OgImageInput[];
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  openGraphType = "website",
  images,
}: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  const ogTitle = absoluteTitle ?? title;
  const ogImages = images && images.length > 0 ? images : [defaultOgImage];

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: ogTitle,
      description,
      locale: "vi_VN",
      type: openGraphType,
      url: canonical,
      siteName: siteConfig.name,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ogImages.map((image) => image.url),
    },
  };
}

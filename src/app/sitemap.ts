import type { MetadataRoute } from "next";
import { navItems, privacyHref } from "@/config/site";
import { postPath, posts, postsHref } from "@/content/blog";
import { absoluteUrl, getSiteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

const paths = [
  "/",
  ...navItems.map((item) => item.href),
  privacyHref,
  postsHref,
  ...posts.map((post) => postPath(post.slug)),
].filter((path, index, list) => list.indexOf(path) === index);

const defaultLastModified = new Date("2026-12-16");

export default function sitemap(): MetadataRoute.Sitemap {
  if (!getSiteUrl()) {
    return [];
  }

  const postDates = new Map(
    posts.map((post) => [
      postPath(post.slug),
      new Date(post.dateModified ?? post.datePublished),
    ]),
  );

  return paths.map((path) => ({
    url: absoluteUrl(path) ?? path,
    lastModified: postDates.get(path) ?? defaultLastModified,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path.startsWith("/blog/") ? 0.6 : 0.7,
  }));
}

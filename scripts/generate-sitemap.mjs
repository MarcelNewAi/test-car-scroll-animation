import { writeFile } from "node:fs/promises";

import { loadEnv } from "vite";

import { locales } from "../src/i18n/config.ts";

const fallbackSiteUrl = "http://localhost:5173";

// Add every app-relative page here once; locale variants are generated below.
export const routes = [""];

function firstValue(...values) {
  return values.find(
    (value) => typeof value === "string" && value.trim() !== "",
  );
}

function localizedPath(locale, route) {
  const normalizedRoute = route.replace(/^\/+|\/+$/g, "");
  return normalizedRoute === ""
    ? `/${locale}`
    : `/${locale}/${normalizedRoute}`;
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const fileEnvironment = loadEnv("production", process.cwd(), [
  "SITE_URL",
  "VITE_SITE_URL",
]);
const configuredSiteUrl = firstValue(
  process.env.SITE_URL,
  process.env.VITE_SITE_URL,
  fileEnvironment.SITE_URL,
  fileEnvironment.VITE_SITE_URL,
);

if (configuredSiteUrl === undefined) {
  console.log(
    `[sitemap] WARNING: SITE_URL and VITE_SITE_URL are unset; generating localhost URLs from ${fallbackSiteUrl}.`,
  );
}

const siteUrl = new URL(configuredSiteUrl ?? fallbackSiteUrl);
const entries = routes.flatMap((route) =>
  locales.map((locale) => {
    const pageUrl = new URL(localizedPath(locale, route), siteUrl).toString();
    const alternates = locales
      .map((alternateLocale) => {
        const alternateUrl = new URL(
          localizedPath(alternateLocale, route),
          siteUrl,
        ).toString();
        return `    <xhtml:link rel="alternate" hreflang="${alternateLocale}" href="${escapeXml(alternateUrl)}" />`;
      })
      .join("\n");

    return [
      "  <url>",
      `    <loc>${escapeXml(pageUrl)}</loc>`,
      alternates,
      "  </url>",
    ].join("\n");
  }),
);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries,
  "</urlset>",
  "",
].join("\n");

await writeFile(new URL("../public/sitemap.xml", import.meta.url), sitemap);

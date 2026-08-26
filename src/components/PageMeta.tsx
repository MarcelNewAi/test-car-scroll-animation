import { useLocation } from "react-router";

import { locales } from "../i18n/config";
import { useLocale } from "../i18n/DictionaryProvider";

const fallbackSiteUrl = "http://localhost:5173";

type PageMetaProps = {
  description: string;
  title: string;
};

function localizedPath(pathname: string, locale: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const routeSegments = segments.length === 0 ? [] : segments.slice(1);
  const route = routeSegments.join("/");
  return route === "" ? `/${locale}` : `/${locale}/${route}`;
}

export default function PageMeta({ description, title }: PageMetaProps) {
  const locale = useLocale();
  const { pathname } = useLocation();
  const siteUrl = new URL(import.meta.env.VITE_SITE_URL || fallbackSiteUrl);
  const canonicalUrl = new URL(
    localizedPath(pathname, locale),
    siteUrl,
  ).toString();
  const imageUrl = new URL("/og-image.png", siteUrl).toString();

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {locales.map((alternateLocale) => (
        <link
          key={alternateLocale}
          rel="alternate"
          hrefLang={alternateLocale}
          href={new URL(
            localizedPath(pathname, alternateLocale),
            siteUrl,
          ).toString()}
        />
      ))}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
}

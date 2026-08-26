import { useCallback } from "react";
import { useParams } from "react-router";

import { defaultLocale, isLocale } from "./config";

const absoluteUrlPattern = /^(?:https?:\/\/|mailto:|tel:)/i;

export function useLocalePath(): (path: string) => string {
  const { lang } = useParams<{ lang: string }>();
  const locale = lang !== undefined && isLocale(lang) ? lang : defaultLocale;

  return useCallback(
    (path: string) => {
      if (absoluteUrlPattern.test(path)) {
        return path;
      }

      const normalizedPath = path.replace(/^\/+/, "");
      return normalizedPath === ""
        ? `/${locale}`
        : `/${locale}/${normalizedPath}`;
    },
    [locale],
  );
}

import { createBrowserRouter, redirect } from "react-router";

import {
  defaultLocale,
  isLocale,
  localeStorageKey,
  type Locale,
} from "./i18n/config";
import HomePage from "./routes/HomePage";
import LocaleLayout, { localeLoader } from "./routes/LocaleLayout";
import NotFoundPage from "./routes/NotFoundPage";

function getStoredLocale(): Locale | null {
  try {
    const storedLocale = window.localStorage.getItem(localeStorageKey);
    return storedLocale !== null && isLocale(storedLocale)
      ? storedLocale
      : null;
  } catch {
    return null;
  }
}

function getBrowserLocale(): Locale | null {
  const browserLanguages = [
    ...(navigator.languages ?? []),
    navigator.language,
  ];

  for (const language of browserLanguages) {
    const primaryLanguage = language.toLowerCase().split("-")[0];

    if (isLocale(primaryLanguage)) {
      return primaryLanguage;
    }
  }

  return null;
}

export function resolveLang(): Locale {
  return getStoredLocale() ?? getBrowserLocale() ?? defaultLocale;
}

function redirectToResolvedLocale(request: Request) {
  const url = new URL(request.url);
  const suffix = url.pathname === "/" ? "" : url.pathname;
  return redirect(`/${resolveLang()}${suffix}${url.search}`);
}

export const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect(`/${resolveLang()}`),
  },
  {
    path: "/:lang",
    loader: localeLoader,
    Component: LocaleLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "*",
        Component: NotFoundPage,
      },
    ],
  },
  {
    path: "*",
    loader: ({ request }) => redirectToResolvedLocale(request),
  },
]);

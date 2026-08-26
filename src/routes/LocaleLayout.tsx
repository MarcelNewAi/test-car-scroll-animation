import { useEffect } from "react";
import {
  Outlet,
  useLoaderData,
  type LoaderFunctionArgs,
} from "react-router";

import { DictionaryProvider } from "../i18n/DictionaryProvider";
import { defaultLocale, isLocale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import NotFoundPage from "./NotFoundPage";

export async function localeLoader({ params }: LoaderFunctionArgs) {
  const lang = params.lang;
  const isValid = lang !== undefined && isLocale(lang);
  const locale = isValid ? lang : defaultLocale;

  return {
    dictionary: await getDictionary(locale),
    isValid,
    locale,
  };
}

export default function LocaleLayout() {
  const { dictionary, isValid, locale } =
    useLoaderData<typeof localeLoader>();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <DictionaryProvider dictionary={dictionary} locale={locale}>
      {isValid ? <Outlet /> : <NotFoundPage />}
    </DictionaryProvider>
  );
}

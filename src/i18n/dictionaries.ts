import type englishDictionary from "./locales/en.json";

import type { Locale } from "./config";

export type Dictionary = typeof englishDictionary;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./locales/en.json").then((module) => module.default),
  sl: () =>
    import("./locales/sl.json").then(
      (module) => module.default satisfies Dictionary,
    ),
};

export async function getDictionary(lang: Locale): Promise<Dictionary> {
  return dictionaries[lang]();
}

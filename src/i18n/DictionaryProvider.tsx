import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries";

type DictionaryContextValue = {
  dictionary: Dictionary;
  locale: Locale;
};

const DictionaryContext = createContext<DictionaryContextValue | null>(null);

type DictionaryProviderProps = {
  children: ReactNode;
  dictionary: Dictionary;
  locale: Locale;
};

export function DictionaryProvider({
  children,
  dictionary,
  locale,
}: DictionaryProviderProps) {
  return (
    <DictionaryContext.Provider value={{ dictionary, locale }}>
      {children}
    </DictionaryContext.Provider>
  );
}

function useDictionaryContext(): DictionaryContextValue {
  const context = useContext(DictionaryContext);

  if (context === null) {
    throw new Error("Dictionary hooks must be used within a DictionaryProvider.");
  }

  return context;
}

export function useDictionary(): Dictionary {
  return useDictionaryContext().dictionary;
}

export function useLocale(): Locale {
  return useDictionaryContext().locale;
}

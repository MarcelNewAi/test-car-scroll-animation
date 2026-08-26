import { Link } from "react-router";

import PageMeta from "../components/PageMeta";
import { useDictionary } from "../i18n/DictionaryProvider";

export default function HomePage() {
  const dictionary = useDictionary();

  return (
    <>
      <PageMeta
        title={dictionary.meta.title}
        description={dictionary.meta.description}
      />
      <main className="flex min-h-screen items-center justify-center bg-brand-bg px-6 text-brand-text">
        <div className="w-full max-w-xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight">
            {dictionary.home.title}
          </h1>
          <p className="mt-4 text-brand-muted">{dictionary.home.intro}</p>
          <nav
            aria-label={dictionary.common.languageLabel}
            className="mt-8 flex justify-center gap-3"
          >
            <Link
              className="rounded-md border border-brand-border bg-brand-surface px-4 py-2 text-brand-text"
              to="/en"
            >
              {dictionary.languages.en}
            </Link>
            <Link
              className="rounded-md border border-brand-border bg-brand-surface px-4 py-2 text-brand-text"
              to="/sl"
            >
              {dictionary.languages.sl}
            </Link>
          </nav>
        </div>
      </main>
    </>
  );
}

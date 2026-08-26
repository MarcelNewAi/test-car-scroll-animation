import { Link } from "react-router";

import PageMeta from "../components/PageMeta";
import { useDictionary } from "../i18n/DictionaryProvider";
import { useLocalePath } from "../i18n/useLocalePath";

export default function NotFoundPage() {
  const dictionary = useDictionary();
  const lp = useLocalePath();

  return (
    <>
      <PageMeta
        title={dictionary.notFound.title}
        description={dictionary.meta.description}
      />
      <main className="flex min-h-screen items-center justify-center bg-brand-bg px-6 text-brand-text">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight">
            {dictionary.notFound.title}
          </h1>
          <Link
            className="mt-6 inline-block rounded-md bg-brand-accent px-4 py-2 text-brand-bg"
            to={lp("/")}
          >
            {dictionary.notFound.backHome}
          </Link>
        </div>
      </main>
    </>
  );
}

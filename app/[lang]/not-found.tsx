import Link from "next/link";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";

export default async function NotFound() {
  const locale = await getLocale();
  const m = getMessages(locale);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
        404
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        {m.notFound.title}
      </h1>
      <p className="mt-4 text-lg text-slate-600">{m.notFound.body}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href={localePath(locale, "/")}
          className="focus-ring inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-red-700"
        >
          {m.common.backToHome}
        </Link>
        <Link
          href={localePath(locale, "/reviews")}
          className="focus-ring inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400"
        >
          {m.common.browseReviews}
        </Link>
      </div>
    </div>
  );
}

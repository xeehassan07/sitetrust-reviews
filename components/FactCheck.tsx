import { Check, X } from "@/components/icons";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

/**
 * Editorial fact-check: what we could confirm about a platform versus the
 * claims we could not verify. Counters marketing social proof with the same
 * flat two-column treatment as ProsCons.
 */
export default async function FactCheck({
  verified,
  unverified,
}: {
  verified: string[];
  unverified: string[];
}) {
  const locale = await getLocale();
  const m = getMessages(locale);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h3 className="flex items-center gap-2 border-b border-slate-200 pb-3 text-base font-bold text-slate-900">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white">
            <Check className="h-3.5 w-3.5" />
          </span>
          {m.review.verifiedLabel}
        </h3>
        <ul className="mt-4 space-y-3">
          {verified.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-700"
            >
              <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="flex items-center gap-2 border-b border-slate-200 pb-3 text-base font-bold text-slate-900">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-red-500 text-white">
            <X className="h-3.5 w-3.5" />
          </span>
          {m.review.unverifiedLabel}
        </h3>
        <ul className="mt-4 space-y-3">
          {unverified.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-700"
            >
              <X className="mt-1 h-4 w-4 shrink-0 text-red-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

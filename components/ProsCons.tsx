import { Check, X } from "@/components/icons";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

export default async function ProsCons({
  pros,
  cons,
}: {
  pros: string[];
  cons: string[];
}) {
  const locale = await getLocale();
  const m = getMessages(locale);

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="flex items-center gap-2 border-b border-slate-200 pb-3 text-base font-bold text-slate-900">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white">
            <Check className="h-3.5 w-3.5" />
          </span>
          {m.common.pros}
        </h3>
        <ul className="mt-4 space-y-3">
          {pros.map((pro) => (
            <li key={pro} className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-700">
              <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="flex items-center gap-2 border-b border-slate-200 pb-3 text-base font-bold text-slate-900">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-red-500 text-white">
            <X className="h-3.5 w-3.5" />
          </span>
          {m.common.cons}
        </h3>
        <ul className="mt-4 space-y-3">
          {cons.map((con) => (
            <li key={con} className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-700">
              <X className="mt-1 h-4 w-4 shrink-0 text-red-500" />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

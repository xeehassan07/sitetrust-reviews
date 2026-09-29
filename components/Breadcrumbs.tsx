import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ChevronRight } from "@/components/icons";
import { jsonLdBreadcrumbs } from "@/lib/seo";

export type Crumb = { name: string; path: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <JsonLd data={jsonLdBreadcrumbs(items)} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                )}
                {isLast ? (
                  <span className="font-medium text-slate-700">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="focus-ring rounded hover:text-brand-700"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

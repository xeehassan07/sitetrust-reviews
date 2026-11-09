export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  wide = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  wide?: boolean;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`${wide ? "max-w-4xl" : "max-w-2xl"} ${alignCls}`}>
      {eyebrow && (
        <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg text-slate-600${
            wide ? " lg:whitespace-nowrap" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

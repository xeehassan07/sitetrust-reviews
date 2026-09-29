/** Placeholder brand mark — replace with a real logo image when available. */
export default function PlatformLogo({
  monogram,
  accent,
  size = "md",
}: {
  monogram: string;
  accent: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-10 w-10 rounded-lg text-sm",
    md: "h-14 w-14 rounded-xl text-lg",
    lg: "h-20 w-20 rounded-2xl text-2xl",
  } as const;

  return (
    <span
      className={`grid shrink-0 place-items-center font-bold text-white ${sizes[size]}`}
      style={{ backgroundColor: accent }}
      aria-hidden="true"
    >
      {monogram}
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import CtaButton from "@/components/CtaButton";

/**
 * Persistent desktop conversion button. Appears bottom-right once the reader
 * scrolls past the fold, complementing the sticky mobile bar (lg:hidden).
 */
export default function FloatingCta({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 hidden transition-all duration-300 lg:block ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <CtaButton href={href} label={label} className="shadow-lg shadow-red-600/30" />
    </div>
  );
}

import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Microsoft Clarity. Session recording and heatmaps. The snippet is
 * self-initializing and loads the Clarity tag asynchronously, so placing it
 * in <head> (beforeInteractive) adds no render-blocking cost or Core Web
 * Vitals penalty.
 */
export default function Clarity() {
  const id = site.analytics.clarity;
  return (
    <Script id="clarity-init" strategy="beforeInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${id}");`}
    </Script>
  );
}

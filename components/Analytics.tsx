import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google Analytics 4. Loads the gtag.js loader and configures the measurement
 * ID on every page. `beforeInteractive` places the snippet in <head> so it
 * fires as early as possible (Google's recommended placement). gtag.js is
 * async, so it does not block rendering or harm Core Web Vitals.
 */
export default function Analytics() {
  const id = site.analytics.google;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="beforeInteractive"
      />
      <Script id="gtag-init" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}

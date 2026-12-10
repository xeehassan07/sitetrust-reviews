import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google Tag Manager. Loads the gtm.js container and initialises the dataLayer
 * on every page. `beforeInteractive` places the snippet in <head> so it fires
 * as early as possible; gtm.js is async, so it does not block rendering or
 * harm Core Web Vitals.
 */
export default function Analytics() {
  const id = site.analytics.google;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
        strategy="beforeInteractive"
      />
      <Script id="gtm-init" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}

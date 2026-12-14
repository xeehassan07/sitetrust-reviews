"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  getLeadFormStrings,
  type LeadFormStrings,
} from "@/lib/i18n/lead-form";
import type { Locale } from "@/lib/i18n/config";

/**
 * MarketScope lead-capture card, shown once per review page directly under
 * the verdict section. The markup is supplied as a self-contained snippet:
 * we keep the field names and ids verbatim (the snippet requires it) and only
 * recolor the accents to the site brand.
 *
 * All visible strings, the country select and the phone presets come from
 * `lib/i18n/lead-form.ts`, so every language edition gets a fully translated
 * form (English source of truth here; German added 2026-12).
 *
 * The script is injected with a manual <script> node rather than next/script
 * so it re-runs on client-side navigation between review pages. It posts to
 * the Meridian endpoint and shows a green success message or the JSON error
 * message in red.
 */

const ENDPOINT = "https://meridianc-au.com/webactive-gb.php";

/** Escape user-facing strings interpolated into the HTML snippet. */
function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildHtml(slug: string, t: LeadFormStrings): string {
  const options = t.countries
    .map(
      (c) =>
        `<option value="${c.code}"${
          c.code === t.countries[0].code ? " selected" : ""
        }>${esc(c.label)}</option>`,
    )
    .join("");

  return String.raw`<div id="ms-lead" data-variant="" data-slug="${slug}">
<style>
#ms-lead{--msl-brand:#4f46e5;--msl-brand-d:#4338ca;--msl-ink:#12203a;--msl-muted:#6b7c93;--msl-line:#e2e9f1;--msl-bg:#f6f9fc;--msl-dark:#0b1220;max-width:560px;margin:24px auto;font-family:inherit}
#ms-lead *{box-sizing:border-box}
#ms-lead .msl-hp{position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden}
#ms-lead .msl-msg{margin:0;font-size:14px;font-weight:600}
#ms-lead .msl-msg.err{color:#c43c3c}#ms-lead .msl-msg.ok{color:#16a34a}
#ms-lead [data-form]{display:none}
#ms-lead[data-variant="a"] [data-form="a"],#ms-lead[data-variant="b"] [data-form="b"]{display:block}
/* A: plain, takes the site's own styles */
#ms-lead [data-form="a"] form{display:grid;gap:10px;max-width:420px}
#ms-lead [data-form="a"] p{font-size:13px;margin:0}
/* B: designed card */
#ms-lead .msl-card{background:#fff;border:1px solid var(--msl-line);border-radius:20px;box-shadow:0 12px 32px rgba(6,19,43,.12);overflow:hidden;color:var(--msl-ink)}
#ms-lead .msl-top{background:linear-gradient(135deg,var(--msl-dark),#16233f);color:#fff;padding:20px 22px 18px}
#ms-lead .msl-pill{display:inline-block;font-size:12px;font-weight:700;color:var(--msl-brand);background:rgba(79,70,229,.14);border:1px solid rgba(79,70,229,.35);border-radius:99px;padding:4px 10px;margin-bottom:10px}
#ms-lead .msl-top h3{margin:0 0 6px;font-size:22px;line-height:1.2;color:#fff}
#ms-lead .msl-top p{margin:0;font-size:14.5px;color:#c9d5e8;line-height:1.45}
#ms-lead .msl-ticks{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13.5px;color:#dfe8f6}
#ms-lead .msl-ticks li:before{content:"\2713";color:var(--msl-brand);font-weight:800;margin-right:6px}
#ms-lead .msl-body{padding:20px 22px 18px;display:grid;gap:12px}
#ms-lead .msl-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#ms-lead .msl-row.ph{grid-template-columns:.9fr 1.4fr}
#ms-lead label.msl-f{display:grid;gap:5px;font-size:13px;font-weight:600;color:#3b4a5f}
#ms-lead .msl-f input,#ms-lead .msl-f select{font:inherit;font-size:16px;font-weight:400;color:var(--msl-ink);background:var(--msl-bg);border:1.5px solid var(--msl-line);border-radius:12px;padding:12px 13px;width:100%;min-height:48px}
#ms-lead .msl-f input:focus,#ms-lead .msl-f select:focus{outline:none;border-color:var(--msl-brand);background:#fff;box-shadow:0 0 0 4px rgba(79,70,229,.2)}
#ms-lead .msl-f input[aria-invalid=true]{border-color:#c43c3c;background:#fff6f6}
#ms-lead .msl-btn{font-weight:700;font-size:17px;line-height:1;font-family:inherit;width:100%;border:0;border-radius:12px;padding:17px 20px;background:var(--msl-brand);color:#ffffff;cursor:pointer;box-shadow:0 10px 24px -10px rgba(79,70,229,.8)}
#ms-lead .msl-btn:hover{background:var(--msl-brand-d)}#ms-lead .msl-btn:disabled{opacity:.6;cursor:wait}
#ms-lead .msl-fine{font-size:12px;color:var(--msl-muted);margin:0;line-height:1.45}
#ms-lead .msl-risk{font-size:12px;color:#8a5a00;margin:0;line-height:1.45}
#ms-lead .msl-trust{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;font-size:12.5px;color:var(--msl-muted);margin:0}
@media(max-width:480px){#ms-lead .msl-top h3{font-size:20px}#ms-lead .msl-top,#ms-lead .msl-body{padding-left:16px;padding-right:16px}#ms-lead .msl-row{gap:10px}}
@media(max-width:340px){#ms-lead .msl-row,#ms-lead .msl-row.ph{grid-template-columns:1fr}}
</style>

<div data-form="a">
  <form novalidate>
    <input name="first_name" placeholder="${esc(t.firstNameLabel)}" autocomplete="given-name" maxlength="80" required>
    <input name="last_name" placeholder="${esc(t.lastNameLabel)}" autocomplete="family-name" maxlength="80" required>
    <input name="email" type="email" placeholder="${esc(t.emailLabel)}" autocomplete="email" maxlength="254" required>
    <input name="phone" type="tel" placeholder="${esc(t.phoneA)}" autocomplete="tel" maxlength="32" required>
    <div class="msl-hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
    <button type="submit">${esc(t.submitA)}</button>
    <p>${esc(t.fine)}</p>
    <p class="msl-msg" role="status"></p>
  </form>
</div>

<div data-form="b">
  <div class="msl-card">
    <div class="msl-top">
      <span class="msl-pill">${esc(t.pill)}</span>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.subtitle)}</p>
      <ul class="msl-ticks"><li>${esc(t.ticks[0])}</li><li>${esc(t.ticks[1])}</li><li>${esc(t.ticks[2])}</li></ul>
    </div>
    <form class="msl-body" novalidate>
      <div class="msl-row">
        <label class="msl-f">${esc(t.firstNameLabel)}<input name="first_name" autocomplete="given-name" maxlength="80" required placeholder="${esc(t.firstNamePlaceholder)}"></label>
        <label class="msl-f">${esc(t.lastNameLabel)}<input name="last_name" autocomplete="family-name" maxlength="80" required placeholder="${esc(t.lastNamePlaceholder)}"></label>
      </div>
      <label class="msl-f">${esc(t.emailLabel)}<input name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required placeholder="${esc(t.emailPlaceholder)}"></label>
      <div class="msl-row ph">
        <label class="msl-f">${esc(t.countryLabel)}<select name="cc" autocomplete="country">${options}</select></label>
        <label class="msl-f">${esc(t.phoneLabel)}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="32" required placeholder="${esc(t.phonePlaceholder)}"></label>
      </div>
      <div class="msl-hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
      <button class="msl-btn" type="submit">${esc(t.submit)}</button>
      <p class="msl-msg" role="status" aria-live="polite"></p>
      <p class="msl-trust"><span>${esc(t.trust[0])}</span><span>${esc(t.trust[1])}</span><span>${esc(t.trust[2])}</span></p>
      <p class="msl-fine">${esc(t.fine)}</p>
      <p class="msl-risk"><strong>${esc(t.riskTitle)}</strong> ${esc(t.riskBody)}</p>
    </form>
  </div>
</div>
</div>`;
}

function buildScript(
  slug: string,
  locale: Locale,
  t: LeadFormStrings,
): string {
  const offerName = `${slug}-ST${locale === "en" ? "" : `-${locale}`}`;
  const codes = Object.fromEntries(
    t.countries.filter((c) => c.code).map((c) => [c.code, c.dial]),
  );
  const hints = Object.fromEntries(t.countries.map((c) => [c.code, c.hint]));
  const T = {
    sending: t.sending,
    success: t.success,
    errorFallback: t.errorFallback,
    validationPrefix: t.validationPrefix,
    fieldNames: t.fieldNames,
  };

  return String.raw`(function () {
  var ENDPOINT = ${JSON.stringify(ENDPOINT)};
  var COUNTRY = ${JSON.stringify(t.countries[0].code)};
  var box = document.getElementById('ms-lead');
  var SLUG = box.getAttribute('data-slug') || '';
  var CODES = ${JSON.stringify(codes)};
  var HINT = ${JSON.stringify(hints)};
  var T = ${JSON.stringify(T)};
  var EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  /* Form version: the designed card (b) for everyone. */
  var v = (/[?&]msv=([ab])\b/i.exec(location.search) || [])[1];
  var stored = null;
  try { stored = localStorage.getItem('ms_lead_variant'); } catch (e) {}
  if (!v) v = 'b';  /* everyone sees the designed card; ?msv=a shows the plain form for checking */
  v = v.toLowerCase();
  try { localStorage.setItem('ms_lead_variant', v); } catch (e) {}
  box.setAttribute('data-variant', v);

  /* Events go to GA4 / Clarity when the site has them. Never a typed value. */
  function track(name, extra) {
    var p = { form_variant: v, form: 'review_snippet' };
    for (var k in (extra || {})) p[k] = extra[k];
    window.dataLayer = window.dataLayer || [];
    var o = { event: name }; for (var j in p) o[j] = p[j]; window.dataLayer.push(o);
    if (typeof window.gtag === 'function') window.gtag('event', name, p);
    if (typeof window.clarity === 'function') { try { window.clarity('set', 'form_variant', v); window.clarity('event', name); } catch (e) {} }
  }

  var f = box.querySelector('[data-form="' + v + '"] form');
  var msg = f.querySelector('.msl-msg');
  var sel = f.querySelector('select[name=cc]'), tel = f.querySelector('input[name=phone]');
  if (sel) {
    sel.value = COUNTRY in CODES ? COUNTRY : '';
    tel.placeholder = HINT[sel.value];
    sel.addEventListener('change', function () { tel.placeholder = HINT[sel.value] || HINT['']; });
  }
  var viewed = false, started = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, ob) { es.forEach(function (e) { if (e.isIntersecting && !viewed) { viewed = true; track('form_view'); ob.disconnect(); } }); }, { threshold: 0.4 }).observe(f);
  } else { track('form_view'); }
  f.addEventListener('focusin', function () { if (!started) { started = true; track('form_start'); } });

  function say(t, kind) { msg.textContent = t; msg.className = 'msl-msg' + (kind ? ' ' + kind : ''); }
  function mark(names) {
    names.forEach(function (n) { var el = f.querySelector('[name=' + n + ']'); if (el) el.setAttribute('aria-invalid', 'true'); });
    var first = f.querySelector('[aria-invalid=true]'); if (first) first.focus();
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    Array.prototype.forEach.call(f.querySelectorAll('[aria-invalid]'), function (el) { el.removeAttribute('aria-invalid'); });
    var bad = [];
    ['first_name', 'last_name'].forEach(function (n) { if (!f.elements[n].value.trim()) bad.push(n); });
    if (!EMAIL.test(f.elements.email.value.trim())) bad.push('email');
    if (tel.value.replace(/\D/g, '').length < 6) bad.push('phone');
    if (bad.length) {
      mark(bad);
      say(T.validationPrefix + bad.map(function (n) { return T.fieldNames[n] || n; }).join(', ') + '.', 'err');
      return;
    }

    /* Phone: country code + local digits, no separators (e.g. 447700900123). */
    var digits = tel.value.replace(/\D/g, '');
    var c = sel ? sel.value : '';
    if (c && CODES[c]) {
      var codeDigits = CODES[c].replace(/\D/g, '');
      if (digits.charAt(0) === '0') digits = digits.slice(1);
      if (digits.indexOf(codeDigits) !== 0) digits = codeDigits + digits;
    }

    var data = {
      email: f.elements.email.value.trim(),
      firstName: f.elements.first_name.value.trim(),
      lastName: f.elements.last_name.value.trim(),
      phone: digits,
      offerName: ${JSON.stringify(offerName)},
      custom1: location.hostname,
      custom2: location.href,
      custom3: 'b'
    };

    var btn = f.querySelector('button[type=submit]'); btn.disabled = true; say(T.sending);
    track('submit_attempt');
    fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (r) {
        if (r.j && (r.j.status === 'success' || r.j.success === true)) {
          track('submit_ok'); f.reset(); if (sel) sel.value = c;
          say(T.success, 'ok');
          return;
        }
        var errText = (r.j && (r.j.message || r.j.error || r.j.msg)) || T.errorFallback;
        track('submit_error', { code: r.s });
        say(errText, 'err');
      })
      .catch(function () { track('submit_error', { code: 'network' }); say(T.errorFallback, 'err'); })
      .then(function () { btn.disabled = false; });
  });
})();`;
}

export default function ReviewLeadForm({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const t = getLeadFormStrings(locale);
  const html = useMemo(() => (t ? buildHtml(slug, t) : ""), [slug, t]);
  const script = useMemo(
    () => (t ? buildScript(slug, locale, t) : ""),
    [slug, locale, t],
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !script) return;
    const el = document.createElement("script");
    el.textContent = script;
    root.appendChild(el);
    return () => {
      el.remove();
    };
  }, [script]);

  if (!t) return null;
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}

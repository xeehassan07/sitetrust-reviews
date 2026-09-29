"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { PhoneInput } from "react-international-phone";
import { site } from "@/lib/site";
import { Check, X } from "@/components/icons";
import type { Messages } from "@/lib/i18n/messages-en";

import "react-international-phone/style.css";

const STORAGE_KEY = "st-lead-dismissed";
const EXIT_KEY = "st-exit-shown";

/**
 * First-visit lead-capture popup. Shows once per browser (dismissal is stored
 * in localStorage), after a short delay. On submit it posts to a configured
 * form endpoint when one is set, otherwise it opens the visitor's email client
 * pre-filled, matching the contact form's zero-backend pattern.
 */
export default function LeadCaptureModal({
  labels,
}: {
  labels: Messages["leadForm"];
}) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [detectedCountry, setDetectedCountry] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let dismissed = false;
    try {
      dismissed = Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      dismissed = false;
    }
    if (dismissed) return;
    const timer = window.setTimeout(() => setOpen(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  // Mirror `open` so the exit-intent listener (registered once) sees current state.
  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onExit = (e: MouseEvent) => {
      // Desktop exit-intent: the pointer leaves via the top edge of the viewport.
      if (e.relatedTarget || e.clientY > 0) return;
      if (openRef.current) return;
      let shown = false;
      try {
        shown = Boolean(window.localStorage.getItem(EXIT_KEY));
      } catch {
        shown = false;
      }
      if (shown) return;
      try {
        window.localStorage.setItem(EXIT_KEY, "1");
      } catch {
        /* ignore */
      }
      setOpen(true);
    };
    document.addEventListener("mouseout", onExit);
    return () => document.removeEventListener("mouseout", onExit);
  }, []);

  useEffect(() => {
    // Pre-select the country code from the visitor's IP so the flag dropdown
    // defaults to their country. Falls back to Australia on failure.
    fetch("https://ipwho.is/")
      .then((res) => res.json())
      .then((data) => {
        setDetectedCountry(
          data && data.success && typeof data.country_code === "string"
            ? data.country_code.toLowerCase()
            : "au",
        );
      })
      .catch(() => setDetectedCountry("au"));
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const { firstName, lastName, email, phone } = form;

    if (site.leadForm.endpoint) {
      setBusy(true);
      setError("");
      // PhoneInput already returns E.164 ("+61412345678"); keep only the
      // leading "+" and digits.
      const phoneE164 = phone.replace(/[^\d+]/g, "");
      try {
        const res = await fetch(site.leadForm.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            [site.leadForm.fields.firstName]: firstName,
            [site.leadForm.fields.lastName]: lastName,
            [site.leadForm.fields.email]: email,
            [site.leadForm.fields.phone]: phoneE164,
            offerName: site.leadForm.offerName,
          }),
        });
        const data = await res.json().catch(() => null);
        if (data && data.status === "success") {
          setSubmitted(true);
          try {
            window.localStorage.setItem(STORAGE_KEY, "1");
          } catch {
            /* ignore */
          }
        } else {
          setError(labels.submitError);
        }
      } catch {
        setError(labels.submitError);
      } finally {
        setBusy(false);
      }
      return;
    }

    const subject = encodeURIComponent(labels.title);
    const body = encodeURIComponent(
      `${labels.firstNameLabel}: ${firstName}\n${labels.lastNameLabel}: ${lastName}\n${labels.emailLabel}: ${email}\n${labels.phoneLabel}: ${phone}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
    >
      <div
        className="absolute inset-0 bg-ink-900/50 backdrop-blur-sm"
        onClick={close}
      />
      <div className="relative w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-lg">
        <button
          type="button"
          onClick={close}
          aria-label={labels.closeLabel}
          className="focus-ring absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="px-8 py-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700">
              <Check className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              {labels.successTitle}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {labels.successBody}
            </p>
            <button
              type="button"
              onClick={close}
              className="focus-ring mt-6 inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              {labels.closeLabel}
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-slate-100 px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
                {site.name}
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                {labels.title}
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {labels.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-700">
                    {labels.firstNameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    className="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500"
                    placeholder={labels.firstNamePlaceholder}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-700">
                    {labels.lastNameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    className="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500"
                    placeholder={labels.lastNamePlaceholder}
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-700">
                  {labels.emailLabel}
                </span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500"
                  placeholder={labels.emailPlaceholder}
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-700">
                  {labels.phoneLabel}
                </span>
                <div className="st-phone">
                  <PhoneInput
                    key={detectedCountry ?? "au"}
                    defaultCountry={detectedCountry ?? "au"}
                    value={form.phone}
                    onChange={(phone) => update("phone", phone)}
                    placeholder={labels.phonePlaceholder}
                    required
                  />
                </div>
              </label>

              {error ? (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={busy}
                className="focus-ring inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? labels.sending : labels.submit}
              </button>

              <p className="text-xs leading-5 text-slate-400">
                {labels.privacyNote}
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

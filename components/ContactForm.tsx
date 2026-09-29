"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import type { Messages } from "@/lib/i18n/messages-en";

/**
 * Lightweight contact form. No backend required — on submit it opens the
 * visitor's email client with the message pre-filled. Swap this for a server
 * action or form provider (e.g. Formspree) when you want server-side handling.
 */
export default function ContactForm({ labels }: { labels: Messages["contact"] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${site.name}] ${message ? message.slice(0, 60) : labels.messageLabel}`);
    const body = encodeURIComponent(
      `${labels.nameLabel}: ${name}\n${labels.emailLabel}: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">
            {labels.nameLabel}
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500"
            placeholder={labels.namePlaceholder}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">
            {labels.emailLabel}
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500"
            placeholder={labels.emailPlaceholder}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">
          {labels.messageLabel}
        </span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="focus-ring w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500"
          placeholder={labels.messagePlaceholder}
        />
      </label>
      <button
        type="submit"
        className="focus-ring inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
      >
        {labels.send}
      </button>
      <p className="text-xs text-slate-400">
        {labels.formNoteA}{" "}
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-slate-500 hover:text-brand-700"
        >
          {site.email}
        </a>
        {labels.formNoteB ? ` ${labels.formNoteB}` : "."}
      </p>
    </form>
  );
}

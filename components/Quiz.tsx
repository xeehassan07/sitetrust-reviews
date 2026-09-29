"use client";

import { useState } from "react";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages-en";
import RatingStars from "@/components/RatingStars";
import CtaButton from "@/components/CtaButton";

/** Slim, locale-independent platform data used only for scoring + the result. */
export type QuizPlatform = {
  slug: string;
  name: string;
  rating: number;
  url: string;
  bestFor: string[];
};

// Keyword lists per answer. Scoring matches these (as substrings) against each
// platform's English `bestFor` so the result is deterministic and identical
// across locales.
const BUDGET: string[][] = [
  ["low-cost", "budget"],
  ["all-round", "intermediate", "serious"],
  ["high-volume", "serious", "active"],
];

const EXPERIENCE: string[][] = [
  ["beginner", "first-tim", "newcomer", "demo-first", "risk-averse"],
  ["intermediate", "signal-based", "copy", "all-round", "minimalist"],
  ["experienced", "active", "scalpers", "speed", "high-volume", "hybrid"],
];

const STYLE: string[][] = [
  ["automation", "hands-off", "robo-advisor", "passive"],
  ["manual", "signal-based", "scalpers", "active", "speed"],
  ["hybrid", "all-round", "copy", "mobile-first", "demo-first"],
];

function recommend(data: QuizPlatform[], answers: number[]): QuizPlatform | null {
  if (data.length === 0) return null;
  const keywords = [
    ...BUDGET[answers[0]],
    ...EXPERIENCE[answers[1]],
    ...STYLE[answers[2]],
  ];

  let best: QuizPlatform | null = null;
  let bestScore = -Infinity;
  for (const p of data) {
    const matched = new Set<string>();
    for (const bf of p.bestFor) {
      const lower = bf.toLowerCase();
      for (const kw of keywords) {
        if (lower.includes(kw)) matched.add(kw);
      }
    }
    const score = matched.size * 2 + p.rating;
    if (
      score > bestScore ||
      (score === bestScore && best !== null && p.rating > best.rating)
    ) {
      best = p;
      bestScore = score;
    }
  }
  return best;
}

export default function Quiz({
  data,
  quiz,
  locale,
}: {
  data: QuizPlatform[];
  quiz: Messages["quiz"];
  locale: Locale;
}) {
  const [answers, setAnswers] = useState<number[]>([]);

  const questions = [quiz.q1, quiz.q2, quiz.q3];
  const done = answers.length === questions.length;
  const result = done ? recommend(data, answers) : null;

  function choose(i: number) {
    setAnswers((a) => (a.length >= questions.length ? a : [...a, i]));
  }

  function restart() {
    setAnswers([]);
  }

  if (done && result) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
          {quiz.resultEyebrow}
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {quiz.resultTitle.replace("{name}", result.name)}
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {quiz.resultWhy.replace("{name}", result.name)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="text-3xl font-bold text-slate-900">
              {result.rating.toFixed(1)}
            </span>
            <RatingStars rating={result.rating} className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <CtaButton
            href={result.url}
            label={quiz.resultVisit.replace("{name}", result.name)}
          />
          <Link
            href={localePath(locale, `/reviews/${result.slug}`)}
            className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            {quiz.resultReadReview}
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            onClick={restart}
            className="focus-ring rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700"
          >
            {quiz.resultRestart}
          </button>
        </div>
      </section>
    );
  }

  const step = answers.length;
  const q = questions[step];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          {quiz.title}
        </h3>
        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
          {step + 1} / {questions.length}
        </span>
      </div>
      {step === 0 ? (
        <p className="mt-1 text-sm leading-6 text-slate-600">{quiz.subtitle}</p>
      ) : null}
      <p className="mt-5 text-base font-semibold text-slate-900">{q.title}</p>
      <div className="mt-3 grid gap-2.5">
        {q.options.map((opt, i) => (
          <button
            key={opt}
            type="button"
            onClick={() => choose(i)}
            className="focus-ring rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700"
          >
            {opt}
          </button>
        ))}
      </div>
    </section>
  );
}

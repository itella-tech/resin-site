import { answerSummary, facts } from "@/data/site";
import { SectionHeading } from "./Section";

/** 答えを先に：何の店か・料金・時間・定員を一覧で（AI検索の引用向け） */
export function Overview({ intro }: { intro?: string }) {
  return (
    <section id="overview" className="bg-shell py-16 md:py-24" aria-labelledby="overview-heading">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading id="overview-heading" en="Overview" title="体験の概要" />
        <p className="mx-auto max-w-3xl rounded-3xl bg-sea-pale/70 px-6 py-5 leading-loose text-ink md:px-8">
          {intro ?? answerSummary}
        </p>
        <dl className="mt-8 overflow-hidden rounded-3xl border border-sand/70 bg-white">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`grid gap-1 px-5 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4 sm:px-8 ${i % 2 ? "bg-linen/40" : ""}`}
            >
              <dt className="text-sm font-bold tracking-wide text-sea-deep">{f.label}</dt>
              <dd className="leading-relaxed text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

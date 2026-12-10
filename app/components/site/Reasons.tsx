import { reasons } from "@/data/site";
import { SectionHeading } from "./Section";

export function Reasons({ title = "れじこら工房が選ばれる理由" }: { title?: string }) {
  return (
    <section className="bg-shell py-16 md:py-24" aria-labelledby="reasons-heading">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="reasons-heading" en="Why us" title={title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div key={r.title} className="rounded-[1.75rem] bg-blush/50 p-6">
              <p className="font-en text-3xl italic text-rose/80">0{i + 1}</p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-ink">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

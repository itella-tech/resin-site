import { reviews } from "@/data/site";
import { SectionHeading } from "./Section";

export function Voices() {
  return (
    <section className="bg-sea-pale/60 py-16 md:py-24" aria-labelledby="voices-heading">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="voices-heading" en="Voices" title="体験した方の声" lead="お客様からいただいた口コミより" />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={i} className="flex flex-col rounded-[1.75rem] bg-white p-7 shadow-sm">
              <p className="text-amber-400" aria-label="5つ星">★★★★★</p>
              <blockquote className="mt-3 flex-1 text-sm leading-loose text-ink">{r.text}</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

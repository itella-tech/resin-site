import { Plus } from "lucide-react";
import { faqItems } from "@/data/site";
import { JsonLd } from "./JsonLd";
import { faqLd } from "./structured-data";
import { SectionHeading } from "./Section";

/** 回答はHTMLに常に含める（details/summary）。閉じていても検索・AIが読める */
export function Faq() {
  return (
    <section id="faq" className="bg-shell py-16 md:py-24" aria-labelledby="faq-heading">
      <JsonLd data={faqLd()} />
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading id="faq-heading" en="Q&A" title="よくある質問" />
        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <details key={item.id} className="group rounded-2xl border border-sand/70 bg-white px-5 open:shadow-sm md:px-7" open={i < 2}>
              <summary className="flex cursor-pointer list-none items-start gap-3 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span className="font-en text-xl italic leading-none text-rose">Q.</span>
                <h3 className="flex-1">{item.question}</h3>
                <Plus className="mt-0.5 h-5 w-5 shrink-0 text-sea transition group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-5 pl-8 leading-loose text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

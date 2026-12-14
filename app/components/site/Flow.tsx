import { sanshin } from "@/data/sanshin";
import Link from "next/link";
import Image from "next/image";
import { flowSteps, workshop } from "@/data/site";
import { SectionHeading } from "./Section";

export function Flow() {
  return (
    <section id="flow" className="bg-linen py-16 md:py-24" aria-labelledby="flow-heading">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          id="flow-heading"
          en="How it works"
          title="体験の流れ"
          lead="シンプルは約1時間30分、フォトは約2時間。受付をしてエプロンをつけたら、さっそくスタートです。"
        />
        <ol className="relative space-y-6 before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-px before:bg-sea/30 md:before:left-1/2">
          {flowSteps.map((s, i) => (
            <li key={s.title} className="relative grid items-center gap-4 pl-14 md:grid-cols-2 md:gap-12 md:pl-0">
              <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-sea font-en text-lg italic text-white md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                {i + 1}
              </span>
              <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 768px) 100vw, 460px" className="object-cover" />
              </div>
              <div className={i % 2 ? "md:order-1 md:text-right" : ""}>
                <p className="font-en italic text-rose">Step {i + 1}</p>
                <h3 className="font-serif text-xl font-semibold text-ink md:text-2xl">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside className="mt-10 rounded-2xl bg-sea-pale px-6 py-5 leading-loose">
          <h3 className="font-serif text-xl font-semibold">波をつくる前に、三線をひと弾き</h3>
          <p>制作の途中で、{sanshin.wait}三線を弾いたり、三線おじぃの歌う八重山民謡を聴いたりして過ごせます。</p>
          <Link href={sanshin.path} className="text-sea-deep underline underline-offset-4">{sanshin.title}</Link>
        </aside>
        <p className="mt-10 rounded-2xl bg-white px-6 py-4 text-center text-sm leading-relaxed text-ink-soft">
          {workshop.pickup}{workshop.shipping}
        </p>
      </div>
    </section>
  );
}

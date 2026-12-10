import Image from "next/image";
import { gallery } from "@/data/site";

export function Gallery() {
  return (
    <section className="bg-ink py-16 text-white md:py-24" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 text-center md:mb-14">
          <p className="font-en text-lg italic text-blush">Gallery</p>
          <h2 id="gallery-heading" className="mt-1 font-serif text-[1.7rem] font-semibold md:text-4xl">
            作品ギャラリー
          </h2>
          <p className="mt-4 text-white/70">白い波、透きとおる浅瀬、さらさらの砂浜。ひとつとして同じ海はありません。</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {gallery.map((g, i) => (
            <figure
              key={g.src}
              className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/3]"}`}
            >
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

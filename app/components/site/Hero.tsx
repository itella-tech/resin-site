import { PlanComparisonLink } from "./PlanComparisonLink";
import Image from "next/image";
import { CalendarHeart, Phone } from "lucide-react";
import { AvailabilityBadge } from "@/components/lp/AvailabilityBadge";
import { PhoneLink } from "./PhoneLink";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  image: { src: string; alt: string };
  tags?: string[];
  /** arch: 縦長アーチ型（作品写真向け）／wide: 横長（人物写真向け） */
  shape?: "arch" | "wide";
};

export function Hero({ eyebrow, title, lead, image, tags = [], shape = "arch" }: Props) {
  return (
    <section className="relative overflow-hidden bg-linen">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 pt-8 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-24 md:pt-16">
        <div className="order-2 md:order-1">
          <p className="font-en text-lg italic text-rose">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-[1.8rem] font-semibold leading-[1.4] text-ink sm:text-[2.2rem] md:text-[3.2rem]">
            {title}
          </h1>
          <p className="mt-5 leading-loose text-ink-soft md:text-lg">{lead}</p>
          <PlanComparisonLink />
          {tags.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t} className="rounded-full border border-sea/30 bg-white/70 px-3 py-1 text-sm text-sea-deep">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rose px-7 py-4 font-semibold text-white shadow-lg shadow-rose/25 transition hover:bg-rose-deep"
            >
              <CalendarHeart className="h-5 w-5" aria-hidden />
              空きを見て予約する
            </a>
            <PhoneLink location="hero" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-white px-7 py-4 font-semibold text-ink transition hover:border-ink/40">
              <Phone className="h-5 w-5" aria-hidden />
              電話で予約
            </PhoneLink>
          </div>
          <div className="mt-4 min-h-[2rem]">
            <AvailabilityBadge />
          </div>
        </div>
        <div className="relative order-1 md:order-2">
          <div
            className={`relative overflow-hidden shadow-2xl shadow-ink/10 ${
              shape === "arch" ? "aspect-[4/5] rounded-b-[2rem] rounded-t-[999px]" : "aspect-[3/2] rounded-[2rem]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
            />
          </div>
          <div className={`absolute -bottom-5 rounded-2xl bg-white px-4 py-3 shadow-xl ${shape === "arch" ? "-left-3 md:-left-8" : "-right-2 md:-right-6"}`}>
            <p className="font-en text-sm italic text-rose">from</p>
            <p className="font-serif text-2xl font-semibold text-ink">
              5,000<span className="text-base">円</span>
            </p>
            <p className="text-xs text-ink-soft">1作品・税込</p>
          </div>
        </div>
      </div>
    </section>
  );
}

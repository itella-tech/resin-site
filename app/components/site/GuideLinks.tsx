import { craftGuide } from "@/data/crafts";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/data/guides";

export function GuideLinks() {
  return (
    <nav aria-label="石垣島の体験ガイド" className="mx-auto mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
      {Object.values(guides).map((guide) => (
        <Link key={guide.path} href={guide.path} className="flex items-center justify-between gap-2 rounded-2xl border border-sand bg-white px-5 py-4 text-left hover:border-sea">
          <span>
            <span className="block font-semibold text-sea-deep">{guide.label}</span>
            <span className="mt-1 block text-sm text-ink-soft">
              {guide.teaser}
            </span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-sea-deep" aria-hidden />
        </Link>
      ))}
      <Link href={craftGuide.path} className="flex items-center justify-between gap-2 rounded-2xl border border-sand bg-white px-5 py-4 text-left hover:border-sea sm:col-span-2">
        <span>
          <span className="block font-semibold text-sea-deep">石垣島のものづくり体験5選</span>
          <span className="mt-1 block text-sm text-ink-soft">シーサーやミンサー織りなど、雨の日に作れる島のお土産を比較</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 text-sea-deep" aria-hidden />
      </Link>
    </nav>
  );
}

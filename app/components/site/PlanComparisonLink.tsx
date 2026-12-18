"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackPlanComparison } from "@/lib/gtag";

export function PlanComparisonLink() {
  return (
    <Link
      href="/plans"
      onClick={trackPlanComparison}
      className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sea-deep underline underline-offset-4 hover:no-underline sm:text-base"
    >
      2つのプランの作品例・料金・時間を比べる
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </Link>
  );
}

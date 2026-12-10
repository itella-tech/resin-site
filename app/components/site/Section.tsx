import { cn } from "@/lib/utils";

type HeadingProps = {
  en: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "center" | "left";
  id?: string;
  className?: string;
};

/** 英字の小見出し＋明朝の見出し＋リード文 */
export function SectionHeading({ en, title, lead, align = "center", id, className }: HeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-14", align === "center" ? "text-center" : "text-left", className)}>
      <p className="font-en text-lg italic tracking-wide text-rose">{en}</p>
      <h2 id={id} className="mt-1 font-serif text-[1.7rem] font-semibold leading-snug text-ink md:text-4xl">
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4 leading-loose text-ink-soft", align === "center" && "mx-auto max-w-2xl")}>{lead}</p>
      )}
    </div>
  );
}

export function Wave({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn("block h-6 w-full md:h-10", flip && "rotate-180", className)}
    >
      <path
        d="M0 30 C 180 60 360 0 540 26 C 720 52 900 6 1080 28 C 1260 50 1350 20 1440 30 L1440 60 L0 60 Z"
        fill="currentColor"
      />
    </svg>
  );
}

import Link from "next/link";
import { Menu } from "lucide-react";

type Props = {
  /** ページ内にセクションがあるなら ""、ないならトップへ飛ばす "/" */
  base?: "" | "/";
  /** ページ内に #booking がある */
  hasBooking?: boolean;
};

const nav = [
  { href: "plans", label: "プラン" },
  { href: "flow", label: "体験の流れ" },
  { href: "faq", label: "よくある質問" },
  { href: "access", label: "アクセス" },
];

export function SiteHeader({ base = "/", hasBooking = base === "" }: Props) {
  const to = (id: string) => `${base}#${id}`;
  const bookingHref = hasBooking ? "#booking" : "/#booking";
  return (
    <header className="sticky top-0 z-40 border-b border-sand/60 bg-shell/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-wider text-ink">れじこら工房</span>
          <span className="hidden font-en text-sm italic text-ink-soft sm:inline">Ishigaki Resin Art</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-ink-soft md:flex" aria-label="メイン">
          {nav.map((n) => (
            <a key={n.href} href={to(n.href)} className="transition hover:text-ink">
              {n.label}
            </a>
          ))}
          <Link href="/reports" className="transition hover:text-ink">
            体験レポート
          </Link>
          <a
            href={bookingHref}
            className="rounded-full bg-rose px-5 py-2 font-semibold text-white shadow-sm transition hover:bg-rose-deep"
          >
            空きを見て予約
          </a>
        </nav>
        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-1 rounded-full border border-sand px-3 py-1.5 text-sm text-ink [&::-webkit-details-marker]:hidden">
            <Menu className="h-4 w-4" aria-hidden />
            メニュー
          </summary>
          <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-sand/70 bg-shell shadow-xl">
            {nav.map((n) => (
              <a key={n.href} href={to(n.href)} className="block px-5 py-3 text-ink hover:bg-linen">
                {n.label}
              </a>
            ))}
            <Link href="/reports" className="block px-5 py-3 text-ink hover:bg-linen">
              体験レポート
            </Link>
            <a href={bookingHref} className="block bg-rose px-5 py-3 font-semibold text-white">
              空きを見て予約
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}

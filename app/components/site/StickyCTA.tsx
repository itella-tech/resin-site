"use client";

import { useEffect, useState } from "react";
import { CalendarHeart, Phone } from "lucide-react";
import { PhoneLink } from "./PhoneLink";

/** スマホ下部の固定ボタン。予約セクションが見えている間は隠す */
export function StickyCTA({ bookingHref = "#booking" }: { bookingHref?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const booking = document.getElementById("booking");
    let bookingVisible = false;
    const update = () => setShow(window.scrollY > 480 && !bookingVisible);
    const io = booking
      ? new IntersectionObserver(([e]) => {
          bookingVisible = e.isIntersecting;
          update();
        })
      : null;
    if (booking && io) io.observe(booking);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand/60 bg-shell/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2">
        <PhoneLink location="sticky_cta" className="flex items-center justify-center gap-1 rounded-full border border-ink/20 bg-white px-4 py-3 text-sm font-semibold text-ink">
          <Phone className="h-4 w-4" aria-hidden />
          電話
        </PhoneLink>
        <a
          href={bookingHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-rose py-3 font-semibold text-white shadow-lg shadow-rose/30"
        >
          <CalendarHeart className="h-5 w-5" aria-hidden />
          空きを見て予約する
        </a>
      </div>
    </div>
  );
}

import { BookingContainer } from "@/components/lp/Booking/BookingContainer";
import { storeInfo, workshop } from "@/data/site";
import { SectionHeading } from "./Section";
import { PhoneLink } from "./PhoneLink";

export function BookingSection({ defaultMenuId }: { defaultMenuId?: string } = {}) {
  return (
    <section id="booking" className="bg-shell py-16 md:py-24" aria-labelledby="booking-heading">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading
          id="booking-heading"
          en="Reservation"
          title="空き状況・ご予約"
          lead="プラン・日にち・時間を選び、お客様情報を入力して送信すると予約が確定します。各枠1組貸切です。"
        />
        <p className="mb-5 rounded-2xl bg-linen px-5 py-4 text-sm leading-loose">
          {workshop.sameDay}{" "}
          <PhoneLink location="same_day" className="whitespace-nowrap font-bold text-sea-deep underline underline-offset-4">{storeInfo.tel}</PhoneLink>
        </p>
        <div className="rounded-[2rem] bg-white p-2 shadow-sm ring-1 ring-sand/60 sm:p-4">
          <BookingContainer defaultMenuId={defaultMenuId} />
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          お電話（<PhoneLink location="booking_section" className="text-sea-deep underline underline-offset-4">{storeInfo.tel}</PhoneLink>）や
          <a href={storeInfo.instagram} target="_blank" rel="noopener noreferrer" className="text-sea-deep underline underline-offset-4">
            Instagram
          </a>
          のDMでもご予約いただけます。
        </p>
      </div>
    </section>
  );
}

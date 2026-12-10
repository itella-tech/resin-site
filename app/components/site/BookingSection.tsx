import { BookingContainer } from "@/components/lp/Booking/BookingContainer";
import { storeInfo } from "@/data/site";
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
          lead="プラン・日にち・時間をタップするだけ。空いている枠はその場で予約が確定します（各枠1組貸切）。"
        />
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

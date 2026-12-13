import Image from "next/image";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";
import { storeInfo, workshop } from "@/data/site";
import { SectionHeading } from "./Section";
import { PhoneLink } from "./PhoneLink";

export function Access() {
  return (
    <section id="access" className="bg-linen py-16 md:py-24" aria-labelledby="access-heading">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="access-heading" en="Access" title="店舗・アクセス" lead="石垣島・平得の「OK商店」の中にある小さな工房です。平得東バス停から徒歩3分。" />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src={storeInfo.images.interior.src} alt={storeInfo.images.interior.alt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={storeInfo.images.exterior.src} alt={storeInfo.images.exterior.alt} fill sizes="(max-width: 768px) 50vw, 280px" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <iframe
                src={storeInfo.mapUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="れじこら工房の地図"
              />
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-7 md:p-9">
            <h3 className="font-serif text-2xl font-semibold text-ink">れじこら工房</h3>
            <dl className="mt-6 space-y-5 text-ink">
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-sea" aria-hidden />
                <div>
                  <dt className="sr-only">住所</dt>
                  <dd>
                    {storeInfo.address.postal}
                    <br />
                    {storeInfo.address.full}
                    <br />
                    <span className="text-sm text-ink-soft">{storeInfo.address.access}</span>
                    <p className="mt-2 text-sm leading-relaxed">{workshop.parking}{workshop.drive}</p>
                    <a href={storeInfo.mapLink} target="_blank" rel="noopener noreferrer" className="text-sm text-sea-deep underline underline-offset-4">
                      Googleマップで開く
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-sea" aria-hidden />
                <div>
                  <dt className="sr-only">営業時間</dt>
                  <dd>
                    営業時間 {storeInfo.hours}
                    <br />
                    <span className="text-sm text-ink-soft">体験の開始は 10:00／13:00／15:00</span>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-sea" aria-hidden />
                <div>
                  <dt className="sr-only">電話</dt>
                  <dd>
                    <PhoneLink location="access" className="underline-offset-4 hover:underline">{storeInfo.tel}</PhoneLink>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Instagram className="mt-1 h-5 w-5 shrink-0 text-sea" aria-hidden />
                <div>
                  <dt className="sr-only">Instagram</dt>
                  <dd>
                    <a href={storeInfo.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {storeInfo.instagramId}
                    </a>
                    <span className="text-sm text-ink-soft">（DMでも予約できます）</span>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

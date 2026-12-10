import Link from "next/link";
import MobileSwipeRow from "@/components/ui/MobileSwipeRow";

const blocks = [
  {
    tag: "Website",
    title: "Gevonden worden in Google",
    body: "Een snelle, mobiele site die toont wat je doet, waar je zit en hoe klanten je bereiken. Gebouwd om te converteren.",
    href: "/diensten#website",
  },
  {
    tag: "Webshop",
    title: "Online verkopen, ook als je zaak dicht is",
    body: "Bestellingen online aannemen, admin en betalingen, zodat klanten bestellen wanneer het hen past.",
    href: "/webshop-laten-maken",
  },
  {
    tag: "Automations",
    title: "Minder administratie",
    body: "Aanvragen in je CRM, nieuwsbrief, reservaties en opvolging. Minder manueel werk achter de toog of op kantoor.",
    href: "/diensten#automatisatie",
  },
];

export default function WhatWeDo() {
  return (
    <section className="bg-[#F5F5F5]">
      <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
        <div className="mb-12 max-w-[560px]">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
            Wat we doen
          </div>
          <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1]">
            Drie dingen. Duidelijk.
          </h2>
        </div>

        <MobileSwipeRow desktopCols="md:grid-cols-3" itemWidth="w-[min(85vw,340px)]">
          {blocks.map(({ tag, title, body, href }) => (
            <Link
              key={tag}
              href={href}
              className="group block h-full rounded-[16px] border border-[#E5E7EB] bg-white p-7 hover:border-[#0A0A0A] transition-colors"
            >
              <span className="inline-block text-[10px] font-semibold tracking-[0.1em] uppercase text-[#2563EB] bg-[rgba(37,99,235,.08)] px-[9px] py-[4px] rounded-full mb-5">
                {tag}
              </span>
              <h3 className="font-semibold text-[18px] tracking-[-0.01em] leading-[1.25] mb-3">
                {title}
              </h3>
              <p className="text-[14px] text-[#6B7280] leading-[1.65]">{body}</p>
            </Link>
          ))}
        </MobileSwipeRow>
      </div>
    </section>
  );
}

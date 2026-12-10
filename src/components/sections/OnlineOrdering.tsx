import Button from "@/components/ui/Button";
import { euro, PRICES } from "@/lib/pricing";

const points = [
  "Bestellingen 24/7, ook als je zaak dicht is",
  "Klanten kiezen zelf hun afhaalmoment",
  "Eindejaar, taarten, catering: alles netjes binnen, minder telefoontjes",
];

export default function OnlineOrdering() {
  return (
    <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
      <div className="max-w-[720px]">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
          Webshop
        </div>
        <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1] mb-6">
          Online bestellen voor je zaak
        </h2>
        <ul className="space-y-3 mb-8">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <svg
                className="w-[15px] h-[15px] mt-[3px] shrink-0 text-[#2563EB]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-[15px] text-[#374151] leading-[1.55]">{p}</span>
            </li>
          ))}
        </ul>
        <p className="text-[15px] font-medium text-[#0A0A0A] mb-5">
          Website + webshop vanaf {euro(PRICES.websitePlusWebshopFrom)} excl. btw
        </p>
        <Button href="/contact" variant="primary" size="md">
          Vraag een offerte
        </Button>
      </div>
    </section>
  );
}

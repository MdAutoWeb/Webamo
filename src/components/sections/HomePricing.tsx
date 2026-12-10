import Link from "next/link";
import Button from "@/components/ui/Button";
import { webshopAddon, websitePlans } from "@/lib/data";

export default function HomePricing() {
  return (
    <section className="bg-[#F5F5F5]">
      <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
        <div className="text-center mb-12">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
            Prijzen
          </div>
          <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1] mb-4">
            Duidelijke pakketten. Geen verrassingen.
          </h2>
          <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[520px] mx-auto">
            Domein, hosting en onderhoud inbegrepen. Alles excl. btw.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {websitePlans.map((plan) => {
            const bullets = plan.homeFeatures ?? plan.features.slice(0, 4);
            const featured = plan.featured;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-[20px] p-7 border ${
                  featured
                    ? "bg-[#0A0A0A] border-white/10 text-white"
                    : "bg-white border-[#E5E7EB] text-[#0A0A0A]"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-[13px] left-7 text-[11px] font-semibold tracking-[0.1em] uppercase bg-[#2563EB] text-white px-3 py-[5px] rounded-full">
                    {plan.badge}
                  </span>
                )}
                <div
                  className={`text-[11px] font-semibold tracking-[0.14em] uppercase mb-2 ${
                    featured ? "text-white/50" : "text-[#6B7280]"
                  }`}
                >
                  {plan.name}
                </div>
                {plan.tagline && (
                  <p
                    className={`text-[13px] mb-4 ${
                      featured ? "text-white/55" : "text-[#6B7280]"
                    }`}
                  >
                    {plan.tagline}
                  </p>
                )}
                <div className="mb-1">
                  <span className="text-[36px] font-bold tracking-[-0.03em] leading-none">
                    {plan.price}
                  </span>
                </div>
                <div
                  className={`text-[13px] mb-6 ${
                    featured ? "text-white/50" : "text-[#9CA3AF]"
                  }`}
                >
                  + €{plan.monthlyAmount}/m onderhoud
                </div>
                <ul className="space-y-[10px] flex-1 mb-7">
                  {bullets.map((f) => (
                    <li key={f} className="flex items-start gap-[9px]">
                      <svg
                        className="w-[15px] h-[15px] mt-[1px] shrink-0 text-[#2563EB]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span
                        className={`text-[13px] leading-[1.5] ${
                          featured ? "text-white/80" : "text-[#374151]"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  href={plan.ctaHref}
                  variant={featured ? "primary" : "outline"}
                  size="md"
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>

        <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-semibold text-[17px] mb-1">{webshopAddon.title}</h3>
              <p className="text-[14px] text-[#6B7280]">
                {webshopAddon.setupLabel} · {webshopAddon.monthlyLabel}
              </p>
            </div>
            <Button href={webshopAddon.ctaHref} variant="outline" size="md">
              {webshopAddon.cta}
            </Button>
          </div>
        </div>

        <p className="text-center text-[14px] text-[#6B7280]">
          <Link href="/tarieven" className="font-medium text-[#2563EB] hover:underline">
            Alle details en extra&apos;s → /tarieven
          </Link>
        </p>
      </div>
    </section>
  );
}

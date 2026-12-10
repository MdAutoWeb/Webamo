import Image from "next/image";
import Button from "@/components/ui/Button";
import { images } from "@/lib/images";

const tags = [
  "Website",
  "Webshop",
  "Afhaalmomenten",
  "Kortingscodes",
  "Qguard",
  "CRM",
  "Dish",
  "Reservaties",
  "Menukaarten",
];

const shots: { label: string; src: string; href: string; urlLabel: string }[] = [
  {
    label: "Webshop",
    src: images.cases.smartIjsShop,
    href: "https://smart-ijs.be/webshop",
    urlLabel: "smart-ijs.be/webshop",
  },
  {
    label: "Website",
    src: images.cases.smartIjs,
    href: "https://smart-ijs.be",
    urlLabel: "smart-ijs.be",
  },
];

export default function SmartIjsFeature() {
  return (
    <section id="smart-ijs" className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/35 mb-3">
              Uitblinker
            </div>
            <h2 className="font-bold text-[28px] md:text-[36px] tracking-[-0.025em] leading-[1.15] mb-4">
              Smart-ijs in Wingene: online bestellen, zonder extra werk
            </h2>
            <p className="text-[15px] text-white/55 leading-[1.65] mb-6 max-w-[520px]">
              IJssalon, bistro, catering én webshop: afhaalmomenten, CRM,
              kassakoppeling met Qguard, Dish voor bistroreservaties,
              formulieren op maat en menukaarten die ze zelf aanpassen. Eén
              totaalproject voor de hele zaak.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-semibold tracking-[0.08em] uppercase px-[9px] py-[4px] rounded-full bg-white/10 text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="/cases/smart-ijs" variant="primary" size="md">
                Bekijk de volledige case
              </Button>
              <Button href="/contact" variant="outline-dark" size="md">
                Zoiets voor mijn zaak
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {shots.map(({ label, src, href, urlLabel }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[16/10] lg:aspect-[21/9] rounded-[14px] overflow-hidden border border-white/10 bg-white/[0.04] block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Image
                  src={src}
                  alt={`${label} Smart-ijs`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 90vw, 480px"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent px-3 py-2.5 flex items-end justify-between gap-2">
                  <span className="text-[12px] font-medium text-white/90">
                    {label}
                  </span>
                  <span className="text-[11px] text-white/55 group-hover:text-white/90 transition-colors">
                    {urlLabel} ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

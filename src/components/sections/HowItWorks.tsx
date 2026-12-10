import MobileSwipeRow from "@/components/ui/MobileSwipeRow";

const steps = [
  {
    num: "01",
    title: "Gratis gesprek",
    body: "We leren je zaak kennen: wat je verkoopt, wie je klanten zijn, en wat er online ontbreekt. Geen verplichtingen.",
  },
  {
    num: "02",
    title: "Bouwen en lanceren",
    body: "We bouwen je website of webshop, testen op mobiel en zetten alles live. Jij keurt goed, wij leveren.",
  },
  {
    num: "03",
    title: "Klanten binnenhalen",
    body: "Je bent vindbaar, bestellingen of aanvragen komen binnen, en jij focust op je zaak.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0A0A0A]">
      <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
        <div className="text-center mb-12">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/30 mb-3">
            Werkwijze
          </div>
          <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1] text-white">
            Van gesprek tot klanten
            <br />
            in 3 stappen
          </h2>
        </div>

        <MobileSwipeRow
          desktopCols="md:grid-cols-3"
          hintClassName="text-white/35"
        >
          {steps.map(({ num, title, body }) => (
            <div
              key={num}
              className="border border-white/10 rounded-[16px] p-7 h-full"
            >
              <div className="font-bold text-[40px] tracking-[-0.04em] text-[#2563EB] mb-5 leading-none">
                {num}
              </div>
              <h3 className="font-semibold text-[18px] text-white tracking-[-0.01em] mb-2">
                {title}
              </h3>
              <p className="text-[14px] text-white/50 leading-[1.6]">{body}</p>
            </div>
          ))}
        </MobileSwipeRow>
      </div>
    </section>
  );
}

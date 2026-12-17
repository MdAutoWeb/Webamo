import Link from "next/link";

const columns = [
  {
    title: "Horeca & food",
    items: [
      "Ijssalons",
      "Bakkers",
      "Traiteurs",
      "Slagers",
      "Brasseries",
      "Tearooms",
    ],
    href: "/website-voor-horeca",
    linkLabel: "Meer over horeca & food →",
  },
  {
    title: "Winkels",
    items: [
      "Bloemisten",
      "Wijnhandels",
      "Hoevewinkels",
      "Kledingwinkels",
      "Fietsenwinkels",
    ],
  },
  {
    title: "Vakmannen",
    items: ["Schilders", "Dakwerkers", "Schrijnwerkers"],
    href: "/website-voor-vakmannen",
    linkLabel: "Meer voor vakmannen →",
  },
];

export default function ForWho() {
  return (
    <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
      <div className="mb-10 max-w-[640px]">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
          Voor wie
        </div>
        <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1] mb-5">
          Voor lokale zaken die willen groeien
        </h2>
        <p className="text-[15px] text-[#6B7280] leading-[1.65]">
          Of je nu eten, producten of diensten verkoopt: wij zorgen dat klanten
          je vinden en makkelijk bij je bestellen of boeken.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[#0A0A0A] mb-3">
              {col.title}
            </h3>
            <ul className="flex flex-wrap gap-2 mb-4">
              {col.items.map((label) => (
                <li
                  key={label}
                  className="text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] px-3 py-2"
                >
                  {label}
                </li>
              ))}
            </ul>
            {col.href && col.linkLabel && (
              <Link
                href={col.href}
                className="inline-flex items-center gap-[6px] text-[14px] font-medium text-[#2563EB] hover:gap-[10px] transition-all"
              >
                {col.linkLabel}
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        ))}
      </div>

      <p className="mt-10 text-[14px] text-[#6B7280] leading-[1.65] max-w-[640px]">
        Op zoek naar een{" "}
        <Link
          href="/webdesign-brugge"
          className="font-medium text-[#2563EB] hover:underline"
        >
          website laten maken in Brugge
        </Link>
        ? Bekijk wat we voor zaken in Brugge en de regio doen.
      </p>
    </section>
  );
}

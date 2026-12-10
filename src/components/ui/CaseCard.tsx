import Image from "next/image";
import Link from "next/link";
import type { SiteCase } from "@/lib/data";

function isPlaceholder(src: string) {
  return src.includes("placeholder");
}

function isDraftCopy(text: string) {
  return /\[(CIJFER|QUOTE|BEELD|VUL IN)\]/i.test(text);
}

export default function CaseCard({
  c,
  featured = false,
}: {
  c: SiteCase;
  featured?: boolean;
}) {
  const dark = c.variant === "dark";
  const placeholder = isPlaceholder(c.image);

  return (
    <div
      className={`group flex h-full flex-col rounded-[20px] overflow-hidden border transition-shadow hover:shadow-[0_20px_48px_-12px_rgba(10,10,10,.18)] ${
        dark ? "bg-[#0A0A0A] border-white/10" : "bg-[#FAF7F4] border-[#E5E7EB]"
      } ${featured ? "md:col-span-2" : ""}`}
    >
      <Link href={`/cases/${c.slug}`} tabIndex={-1} aria-hidden className="shrink-0">
        <div
          className={`w-full h-[220px] ${dark ? "bg-[#1a1a1a]" : "bg-[#EDE9E3]"} relative overflow-hidden`}
        >
          {placeholder ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#E5E7EB] text-[#6B7280]">
              <span className="text-[15px] font-semibold tracking-wide">[BEELD]</span>
              <span className="text-[12px] text-[#9CA3AF]">{c.name}</span>
            </div>
          ) : (
            <Image
              src={c.image}
              alt={`Screenshot ${c.name}`}
              fill
              className="object-cover object-left-top"
              sizes="(max-width: 768px) 85vw, 380px"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 flex gap-2 flex-wrap px-6 pb-5">
            {c.tags.map((t) => (
              <span
                key={t}
                className={`text-[10px] px-[8px] py-[4px] rounded-[5px] font-medium tracking-[0.06em] ${
                  dark
                    ? "bg-white/10 text-white/60"
                    : "bg-black/8 text-[#6B7280]"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-6 py-5">
        <a
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-[11px] mb-1 hover:underline block ${dark ? "text-white/40 hover:text-white/60" : "text-[#9CA3AF] hover:text-[#6B7280]"}`}
        >
          {c.url}
        </a>
        <Link href={`/cases/${c.slug}`}>
          <div
            className={`font-bold text-[20px] tracking-[-0.02em] leading-[1.2] mb-2 hover:text-[#2563EB] transition-colors ${dark ? "text-white" : "text-[#0A0A0A]"}`}
          >
            {isDraftCopy(c.quote) ? c.name : (
              <>&ldquo;{c.quote}&rdquo;</>
            )}
          </div>
        </Link>
        <p
          className={`text-[13px] leading-[1.6] mb-4 ${dark ? "text-white/60" : "text-[#6B7280]"}`}
        >
          {c.description}
        </p>

        {c.results.filter((r) => !isDraftCopy(r)).length > 0 && (
          <ul className="space-y-[6px]">
            {c.results
              .filter((r) => !isDraftCopy(r))
              .slice(0, 3)
              .map((r) => (
                <li key={r} className="flex items-start gap-[8px]">
                  <svg
                    className="w-[14px] h-[14px] mt-[2px] shrink-0 text-[#2563EB]"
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
                    className={`text-[12px] leading-[1.5] ${dark ? "text-white/70" : "text-[#374151]"}`}
                  >
                    {r}
                  </span>
                </li>
              ))}
          </ul>
        )}

        <Link
          href={`/cases/${c.slug}`}
          className="mt-auto pt-5 inline-flex items-center gap-[6px] text-[13px] font-medium text-[#2563EB] hover:gap-[10px] transition-all"
        >
          Bekijk case
          <svg
            className="w-[14px] h-[14px]"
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
      </div>
    </div>
  );
}

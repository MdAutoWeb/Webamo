import Image from "next/image";
import { images } from "@/lib/images";

const DESKTOP = images.cases.smartIjsHomeDesktop;
const MOBILE = images.cases.smartIjsHomeMobile;

export default function SmartIjsHeroMockup() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto md:mx-0 aspect-[5/4]">
      {/* Laptop */}
      <div className="absolute left-0 top-[4%] right-[12%] bottom-[18%]">
        <div className="h-full flex flex-col rounded-[12px] border border-[#D1D5DB] bg-[#1a1a1a] shadow-[0_24px_48px_-16px_rgba(10,10,10,.2)] overflow-hidden">
          <div className="flex items-center justify-center gap-1.5 py-2 bg-[#111] border-b border-white/10 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          </div>
          <div className="relative flex-1 bg-[#E5E7EB] min-h-0">
            <Image
              src={DESKTOP}
              alt="Website van Smart-ijs op laptop en gsm"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 90vw, 480px"
              priority
            />
          </div>
          <div className="h-3 bg-[#111] shrink-0" />
        </div>
        <div className="mx-auto w-[28%] h-2 rounded-b-md bg-[#2a2a2a]" />
      </div>

      {/* Phone */}
      <div className="absolute right-0 bottom-0 w-[34%] aspect-[9/19] z-10">
        <div className="h-full rounded-[18px] border-[3px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_16px_32px_-8px_rgba(10,10,10,.35)] overflow-hidden flex flex-col">
          <div className="h-4 bg-[#1a1a1a] flex items-center justify-center shrink-0">
            <span className="w-8 h-1 rounded-full bg-white/15" />
          </div>
          <div className="relative flex-1 bg-[#E5E7EB] min-h-0">
            <Image
              src={MOBILE}
              alt=""
              fill
              className="object-cover object-top"
              sizes="160px"
              priority
              aria-hidden
            />
          </div>
          <div className="h-3 bg-[#1a1a1a] flex items-center justify-center shrink-0">
            <span className="w-6 h-1 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

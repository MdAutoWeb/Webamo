"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import { EMAIL, PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL } from "@/lib/site";

export default function CTASection({
  title = (
    <>
      Klaar om meer klanten
      <br />
      online binnen te halen?
    </>
  ),
  body = "Plan een gratis gesprek. Of bel / WhatsApp. We antwoorden snel.",
  primaryLabel = "Gratis gesprek plannen",
  primaryHref = "/contact",
}: {
  title?: React.ReactNode;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <section className="bg-[#0A0A0A]">
      <div className="max-w-[720px] mx-auto px-5 py-16 md:py-24 text-center">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/30 mb-4">
          Contact
        </div>
        <h2 className="font-bold text-[32px] md:text-[42px] tracking-[-0.025em] leading-[1.1] text-white mb-5">
          {title}
        </h2>
        <p className="text-[15px] text-white/50 leading-[1.65] mb-8 max-w-[460px] mx-auto">
          {body}
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <motion.div
            animate={reduced ? undefined : { scale: [1, 1.025, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Button href={primaryHref} variant="primary" size="lg">
              {primaryLabel}
            </Button>
          </motion.div>
          <Button href={`tel:${PHONE_E164}`} variant="outline-dark" size="lg">
            Bel {PHONE_DISPLAY}
          </Button>
          <Button href={WHATSAPP_URL} variant="outline-dark" size="lg">
            WhatsApp
          </Button>
        </div>
        <a
          href={`mailto:${EMAIL}`}
          className="text-[13px] text-white/40 hover:text-white/70 transition-colors"
        >
          {EMAIL}
        </a>
      </div>
    </section>
  );
}

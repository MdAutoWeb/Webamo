import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { EMAIL } from "@/lib/site";
import type { LeadProcessInput } from "@/lib/lead-scoring";

export type MailBrand = "webamo" | "dakralux";

const BRAND: Record<
  MailBrand,
  { from: string; replyTo: string; signature: string; notifySubject: string }
> = {
  webamo: {
    from: process.env.FROM_EMAIL ?? `Webamo <${EMAIL}>`,
    replyTo: EMAIL,
    signature: "Met vriendelijke groet,\nWebamo, Websites & more",
    notifySubject: "Nieuwe lead via webamo.be",
  },
  dakralux: {
    from: process.env.DAKRALUX_FROM_EMAIL ?? "Dakralux <info@dakralux.be>",
    replyTo: "info@dakralux.be",
    signature: "Met vriendelijke groet,\nDakralux",
    notifySubject: "Nieuwe lead via Dakralux",
  },
};

/** Gewone SMTP (jouw provider). Geen Resend. */
function createSmtpTransport(): Transporter | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const secure =
    process.env.SMTP_SECURE?.trim() === "true" || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export function buildLeadNotifyText(
  input: LeadProcessInput,
  meta: { score: number; priority: string; nextAction: string; notities: string }
): string {
  const lines = [
    "Nieuwe lead via websiteformulier",
    "",
    `Naam: ${input.naam.trim()}`,
    `E-mail: ${input.email.trim()}`,
  ];

  if (input.telefoon?.trim()) lines.push(`Telefoon: ${input.telefoon.trim()}`);
  if (input.bedrijfsnaam?.trim()) lines.push(`Bedrijf: ${input.bedrijfsnaam.trim()}`);
  if (input.website?.trim()) lines.push(`Website: ${input.website.trim()}`);
  if (input.dienst?.length) lines.push(`Dienst: ${input.dienst.join(", ")}`);
  if (input.voorkeurmoment?.trim()) {
    lines.push(`Voorkeurmoment: ${input.voorkeurmoment.trim()}`);
  }
  if (input.situatie?.trim()) {
    lines.push("", "Bericht:", input.situatie.trim());
  }

  lines.push(
    "",
    `Score: ${meta.score}/100`,
    `Prioriteit: ${meta.priority}`,
    `Volgende actie: ${meta.nextAction}`,
    "",
    "Notities:",
    meta.notities
  );

  return lines.join("\n");
}

/** Mail via SMTP naar jou + bevestiging naar de lead. */
export async function sendLeadEmails(opts: {
  input: LeadProcessInput;
  score: number;
  priority: string;
  nextAction: string;
  notities: string;
  brand?: MailBrand;
}): Promise<{ notifyId: string | null; confirmId: string | null }> {
  const transport = createSmtpTransport();
  if (!transport) {
    throw new Error("MAIL_NOT_CONFIGURED");
  }

  const brandKey = opts.brand ?? "webamo";
  const brand = BRAND[brandKey];
  const notifyTo = process.env.LEAD_NOTIFY_EMAIL?.trim() || EMAIL;

  const notifyText = buildLeadNotifyText(opts.input, {
    score: opts.score,
    priority: opts.priority,
    nextAction: opts.nextAction,
    notities: opts.notities,
  });

  const confirmText = [
    `Dag ${opts.input.naam.trim()},`,
    "",
    "Bedankt voor je aanvraag. We hebben alles goed ontvangen.",
    "We bekijken je bericht en reageren normaal binnen 1 werkdag.",
    "",
    brand.signature,
  ].join("\n");

  try {
    // 1) Mail naar jou
    const notify = await transport.sendMail({
      from: brand.from,
      to: notifyTo,
      replyTo: opts.input.email.trim(),
      subject: brand.notifySubject,
      text: notifyText,
    });

    // 2) Bevestiging naar de bezoeker
    const confirm = await transport.sendMail({
      from: brand.from,
      to: opts.input.email.trim(),
      replyTo: brand.replyTo,
      subject: "We hebben je aanvraag goed ontvangen",
      text: confirmText,
    });

    return {
      notifyId: typeof notify.messageId === "string" ? notify.messageId : null,
      confirmId: typeof confirm.messageId === "string" ? confirm.messageId : null,
    };
  } catch (err) {
    console.error("Lead SMTP mail failed:", err);
    throw new Error("MAIL_SEND_FAILED");
  }
}

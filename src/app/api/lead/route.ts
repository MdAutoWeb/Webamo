import { NextResponse } from "next/server";
import { processLead } from "@/lib/lead-process";
import type { MailBrand } from "@/lib/lead-mail";

export const runtime = "nodejs";

type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  website?: string;
  phone?: string;
  helpTypes?: string[];
  situation?: string;
  preferredMoment?: string;
  websiteTrap?: string;
  brand?: MailBrand;
  /** Nederlands formaat (zelfde als /api/leads/process) */
  naam?: string;
  bedrijfsnaam?: string;
  dienst?: string[];
  situatie?: string;
  voorkeurmoment?: string;
  telefoon?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LeadPayload;

    if (body.websiteTrap?.trim()) {
      return NextResponse.json({ ok: true });
    }

    const naam = (body.naam ?? body.name)?.trim();
    const email = body.email?.trim();

    if (!naam || !email) {
      return NextResponse.json(
        { error: "Naam en e-mail zijn verplicht." },
        { status: 400 }
      );
    }

    const brand: MailBrand =
      body.brand === "dakralux" ? "dakralux" : "webamo";

    const result = await processLead(
      {
        naam,
        email,
        bedrijfsnaam: body.bedrijfsnaam ?? body.company,
        website: body.website,
        dienst: body.dienst ?? body.helpTypes,
        situatie: body.situatie ?? body.situation,
        voorkeurmoment: body.voorkeurmoment ?? body.preferredMoment,
        telefoon: body.telefoon ?? body.phone,
      },
      { brand }
    );

    return NextResponse.json({ ok: true, mailId: result.mailId });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";

    if (message === "MAIL_NOT_CONFIGURED" || message === "MAIL_SEND_FAILED") {
      return NextResponse.json(
        {
          error:
            "Je bericht kon niet worden verstuurd. Probeer opnieuw of mail naar info@webamo.be.",
        },
        { status: 500 }
      );
    }

    console.error("Lead API:", err);
    return NextResponse.json(
      { error: "Onverwachte serverfout. Probeer later opnieuw." },
      { status: 500 }
    );
  }
}

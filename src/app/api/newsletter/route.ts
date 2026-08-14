import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission." },
      { status: 400 },
    );
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  // Swap this for a real integration (Mailchimp, Klaviyo, ESP of choice) when going live.
  console.log("New newsletter signup:", parsed.data.email);

  return NextResponse.json({ ok: true });
}

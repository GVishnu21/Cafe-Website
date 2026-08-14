import { NextResponse } from "next/server";
import { reservationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission." },
      { status: 400 },
    );
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  // Swap this for a real integration (email, CRM, booking system) when going live.
  console.log("New reservation request:", {
    ...parsed.data,
    honeypot: undefined,
  });

  return NextResponse.json({ ok: true });
}

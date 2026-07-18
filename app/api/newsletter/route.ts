import { NextResponse } from "next/server";

// Confirms a newsletter signup. Wire this into a real mailing list
// provider (e.g. Mailchimp, Resend audiences) before going live.
export async function POST(request: Request) {
  const { email } = (await request.json()) ?? {};

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  console.log("Newsletter signup:", email);

  return NextResponse.json({ ok: true });
}

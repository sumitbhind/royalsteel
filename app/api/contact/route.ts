import { NextResponse } from "next/server";

// Accepts the contact form submission and confirms receipt.
// Actual delivery (email/CRM) needs an email provider (e.g. Resend, SMTP)
// wired in here with real credentials before this goes to production.
export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, message } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  console.log("New contact form submission:", body);

  return NextResponse.json({ ok: true });
}

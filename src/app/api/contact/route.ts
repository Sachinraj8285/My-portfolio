import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const firstError =
      parsed.error.issues[0]?.message ?? "Please check your inputs.";
    return NextResponse.json({ error: firstError }, { status: 400 });
  }

  // TODO: Wire up Resend (or your preferred email provider) using RESEND_API_KEY
  // and CONTACT_TO_EMAIL from .env.local to deliver real emails in production.
  console.log("[contact]", {
    name: parsed.data.name,
    email: parsed.data.email,
    length: parsed.data.message.length,
  });

  return NextResponse.json({
    ok: true,
    message: "Thanks for reaching out! Your message has been received.",
  });
}

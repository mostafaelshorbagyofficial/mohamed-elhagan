import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipLog = new Map<string, number[]>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitize(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.trim().replace(/[<>]/g, "").slice(0, maxLen);
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    const now = Date.now();
    const recent = (ipLog.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }
    recent.push(now);
    ipLog.set(ip, recent);

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, status: "sent" });
    }

    const name = sanitize(body.name, 120);
    const email = sanitize(body.email, 160);
    const company = sanitize(body.company, 140);
    const inquiryType = sanitize(body.inquiryType, 100);
    const message = sanitize(body.message, 2500);

    if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid name, email address, and message (min 10 chars)." },
        { status: 400 }
      );
    }

    const recipient = process.env.CONTACT_TO_EMAIL || "me@elhagan.com";
    const resendKey = process.env.RESEND_API_KEY;

    // Only dispatch real email if a genuine email provider API key is configured
    if (resendKey) {
      const fromEmail = process.env.CONTACT_FROM_EMAIL || "Mohamed Elhagan Website <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: email,
          subject: `[Elhagan Official] ${inquiryType || "Collaboration Inquiry"} — ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            company ? `Company: ${company}` : null,
            `Inquiry Type: ${inquiryType || "General"}`,
            "",
            "Message:",
            message,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Email delivery provider returned an error. Please email me@elhagan.com directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, status: "sent" });
    }

    // Never pretend an email was delivered when no backend provider is configured
    const subject = encodeURIComponent(`[Website Inquiry] ${inquiryType || "Collaboration"} — ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}${company ? `\nCompany: ${company}` : ""}\nInquiry Type: ${inquiryType}\n\n${message}`
    );

    return NextResponse.json({
      ok: true,
      status: "unconfigured",
      mailtoUrl: `mailto:${recipient}?subject=${subject}&body=${mailBody}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}

import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function safeSheetCell(value: string, maxLen: number): string {
  const cleaned = value.trim().slice(0, maxLen);
  // Prevent CSV/spreadsheet formula injection if a value starts with =, +, -, @, tab, or CR
  if (/^[=+\-@\t\r]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX) return true;
  return false;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check: bots fill hidden field; silently accept without saving
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again in a few minutes or message us on WhatsApp." },
      { status: 429 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const city = typeof body.city === "string" ? body.city.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter a valid name." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return NextResponse.json(
      { error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }
  if (!subject || subject.length > 120) {
    return NextResponse.json(
      { error: "Please select a service." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        error:
          "Contact form sheet integration is not configured yet. Please reach us directly on WhatsApp or call +91 82875 93102.",
      },
      { status: 503 }
    );
  }

  const payload = {
    secret: process.env.GOOGLE_SHEETS_SECRET || "",
    submittedAt: new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    }),
    name: safeSheetCell(name, 120),
    email: safeSheetCell(email, 160),
    phone: safeSheetCell(phoneDigits, 20),
    service: safeSheetCell(subject, 120),
    city: safeSheetCell(city, 160),
    message: safeSheetCell(message, 2000),
    source: "buildswebs.com/contact",
  };

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
      redirect: "follow",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            "We could not save your enquiry right now. Please try again or message us on WhatsApp.",
        },
        { status: 502 }
      );
    }

    const text = await upstream.text();
    try {
      const json = JSON.parse(text) as { ok?: boolean; error?: string };
      if (json.ok === false) {
        return NextResponse.json(
          { error: "We could not save your enquiry right now. Please try again." },
          { status: 502 }
        );
      }
    } catch {
      // Apps Script sometimes returns plain text on success; HTTP 2xx is accepted
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Google Sheets webhook error:", err);
    return NextResponse.json(
      {
        error:
          "Connection timed out while submitting your enquiry. Please try again or message us on WhatsApp.",
      },
      { status: 502 }
    );
  }
}

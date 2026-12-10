import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: pretend success without sending email
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const subject = `New enquiry: ${data.name} (${data.service}) — ${data.city}`;
  const textBody = [
    `Name: ${data.name}`,
    `Phone: +91 ${data.phone}`,
    `City: ${data.city}`,
    `Service: ${data.service}`,
    data.propertyType ? `Property type: ${data.propertyType}` : null,
    data.budgetRange ? `Budget range: ${data.budgetRange}` : null,
    data.message ? `Details:\n${data.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const toEmail = process.env.CONTACT_TO_EMAIL || "studio@example.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "website@example.com";
  const resendApiKey = process.env.RESEND_API_KEY;
  const smtpHost = process.env.SMTP_HOST;

  try {
    if (resendApiKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendApiKey);
      const result = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        subject,
        text: textBody,
      });
      if (result.error) {
        throw new Error(result.error.message);
      }
      return NextResponse.json({ ok: true, provider: "resend" });
    }

    if (smtpHost) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth:
          process.env.SMTP_USER && process.env.SMTP_PASS
            ? {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
              }
            : undefined,
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        subject,
        text: textBody,
      });
      return NextResponse.json({ ok: true, provider: "smtp" });
    }

    if (process.env.SITE_ENV === "production") {
      return NextResponse.json(
        { error: "Contact delivery is not configured on the server." },
        { status: 500 }
      );
    }

    console.info("[DEV contact submission]\n" + textBody);
    return NextResponse.json({ ok: true, provider: "dev-console" });
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return NextResponse.json(
      {
        error:
          "Could not send your enquiry right now. Please message us on WhatsApp or call directly.",
      },
      { status: 500 }
    );
  }
}

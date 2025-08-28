import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

async function verifyCaptcha(token: string | undefined, ip: string) {
  const hcaptchaSecret = process.env.HCAPTCHA_SECRET_KEY;
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
  if (!token) return { ok: false, error: "missing-captcha-token" };

  try {
    if (hcaptchaSecret) {
      const resp = await fetch("https://hcaptcha.com/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: hcaptchaSecret, response: token, remoteip: ip })
      });
      const json: any = await resp.json();
      return { ok: !!json.success, error: json["error-codes"]?.[0] };
    } else if (recaptchaSecret) {
      const resp = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: recaptchaSecret, response: token, remoteip: ip })
      });
      const json: any = await resp.json();
      return { ok: !!json.success, error: json["error-codes"]?.[0] };
    } else {
      // No captcha configured; allow in dev
      return { ok: true };
    }
  } catch (e) {
    return { ok: false, error: "captcha-verify-failed" };
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(ip, 5, 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "rate-limit" }, { status: 429 });
  }

  const data = await req.json().catch(() => null);
  const parse = contactSchema.safeParse(data);
  if (!parse.success) {
    return NextResponse.json({ ok: false, error: "invalid-payload", details: parse.error.format() }, { status: 400 });
  }

  const { name, email, message, captchaToken } = parse.data as any;

  const captcha = await verifyCaptcha(captchaToken, ip);
  if (!captcha.ok) {
    return NextResponse.json({ ok: false, error: "captcha", details: captcha.error }, { status: 400 });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const TO = process.env.CONTACT_TO_EMAIL || process.env.SITE_OWNER_EMAIL || "matar2822@gmail.com";
  const FROM = process.env.CONTACT_FROM_EMAIL || "no-reply@matar.dev";

  try {
    if (RESEND_API_KEY) {
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: FROM,
          to: [TO],
          subject: `Nouveau message portfolio — ${name}`,
          text: `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        })
      });

      if (!resp.ok) {
        const body = await resp.text();
        console.warn("Resend error:", resp.status, body);
      }
    } else {
      console.log("Email (simulé):", { name, email, message, ip });
    }
  } catch (e) {
    console.warn("Email send failed:", e);
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter.").max(100),
  email: z.string().trim().email("Format email tidak valid.").max(150),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter.").max(2000),
  website: z.string().optional().default(""),
});

const ONE_HOUR_MS = 60 * 60 * 1000;
const MAX_REQUESTS_PER_HOUR = 3;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Payload JSON tidak valid." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Input tidak valid.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  // Honeypot anti-spam: balas 200 diam-diam tanpa mengirim email.
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp, MAX_REQUESTS_PER_HOUR, ONE_HOUR_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak permintaan dari IP ini. Silakan coba lagi beberapa saat lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey || !toEmail) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact-dev] Pesan diterima (simulasi lokal):", {
        name: parsed.data.name,
        email: parsed.data.email,
        length: parsed.data.message.length,
      });
      return NextResponse.json({ ok: true, simulated: true });
    }

    return NextResponse.json(
      { error: "Layanan email belum dikonfigurasi di server." },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: parsed.data.email,
      subject: `[Portofolio] Pesan baru dari ${parsed.data.name}`,
      text: `Nama: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\nPesan:\n${parsed.data.message}`,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        { error: "Gagal mengirim email. Silakan coba lagi nanti." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan internal saat mengirim pesan." },
      { status: 500 }
    );
  }
}

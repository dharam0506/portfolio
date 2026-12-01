import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact/validation";
import {
  checkContactRateLimit,
  deliverContactMessage,
} from "@/lib/contact/store";

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = request.headers.get("host");
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) return true;
    if (configuredSiteUrl && new URL(configuredSiteUrl).host === originHost) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Forbidden origin." },
      { status: 403 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid form input.",
      },
      { status: 400 }
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "local";
  const limit = checkContactRateLimit(`${ip}:${parsed.data.email}`);

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  try {
    await deliverContactMessage(parsed.data);
    return NextResponse.json({
      ok: true,
      message: "Message sent. Thank you for reaching out.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to deliver message right now. Please email directly." },
      { status: 500 }
    );
  }
}

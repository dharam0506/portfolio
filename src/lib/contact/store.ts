import type { ContactPayload } from "./validation";
import {
  ensurePortfolioTables,
  getSql,
  isDatabaseConfigured,
} from "@/lib/db/neon";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map<string, number[]>();

export function checkContactRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const recent = (requestLog.get(clientKey) ?? []).filter(
    (ts) => now - ts < WINDOW_MS
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000)
    );
    requestLog.set(clientKey, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  requestLog.set(clientKey, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function deliverContactMessage(
  payload: ContactPayload
): Promise<{ deliveredVia: "resend" | "neon" | "log"; storedInDb: boolean }> {
  let storedInDb = false;

  if (isDatabaseConfigured()) {
    try {
      await ensurePortfolioTables();
      const sql = getSql();
      await sql`
        INSERT INTO contact_messages (name, email, subject, message)
        VALUES (${payload.name}, ${payload.email}, ${payload.subject}, ${payload.message})
      `;
      storedInDb = true;
    } catch (err) {
      console.error("[portfolio:contact] Failed to store in Neon Postgres", err);
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail =
    process.env.RESEND_TO_EMAIL?.trim() ||
    process.env.PORTFOLIO_ADMIN_EMAIL ||
    "dharampatel8171@gmail.com";

  if (resendApiKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [recipientEmail],
        reply_to: payload.email,
        subject: `[Portfolio] ${payload.subject}`,
        text: `From: ${payload.name} <${payload.email}>\n\n${payload.message}`,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error(
        `[portfolio:contact] Resend API error (${response.status}):`,
        errText
      );
      if (storedInDb) {
        return { deliveredVia: "neon", storedInDb: true };
      }
      throw new Error(`Resend API error (${response.status})`);
    }

    return { deliveredVia: "resend", storedInDb };
  }

  if (storedInDb) {
    return { deliveredVia: "neon", storedInDb: true };
  }

  console.info("[portfolio:contact] Message received (local/log mode)", {
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    receivedAt: new Date().toISOString(),
  });

  return { deliveredVia: "log", storedInDb: false };
}

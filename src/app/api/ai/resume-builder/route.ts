import { NextResponse } from "next/server";
import { verifyLoginOrigin } from "@/lib/auth/csrf";
import { getPortfolioSession } from "@/lib/auth/guard";
import { AiRateLimitError, isAiConfigured } from "@/lib/ai/client";
import { runResumeBuilderTurn } from "@/lib/ai/resume-agent";
import { resumeBuilderRequestSchema } from "@/lib/ai/schema";
import { saveUserResumeDraft } from "@/lib/ai/store";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_AI_REQUESTS = 20;
const aiRequestLog = new Map<string, number[]>();

function checkAiRateLimit(userKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const recent = (aiRequestLog.get(userKey) ?? []).filter(
    (ts) => now - ts < WINDOW_MS
  );

  if (recent.length >= MAX_AI_REQUESTS) {
    const oldest = recent[0] ?? now;
    aiRequestLog.set(userKey, recent);
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  recent.push(now);
  aiRequestLog.set(userKey, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function POST(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const session = await getPortfolioSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rate = checkAiRateLimit(session.sub.toLowerCase());
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `AI rate limit reached. Please wait ${rate.retryAfterSeconds}s before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  if (!isAiConfigured()) {
    return NextResponse.json(
      { error: "AI provider key is not configured on the server." },
      { status: 503 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = resumeBuilderRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 }
    );
  }

  const hasUserMessages = parsed.data.messages.some((m) => m.role === "user");
  if (
    parsed.data.mode === "generate" &&
    !hasUserMessages &&
    !parsed.data.existingResumeText.trim()
  ) {
    return NextResponse.json(
      {
        error:
          "Please share at least your target role, skills, or experience before finalizing your resume.",
      },
      { status: 400 }
    );
  }

  try {
    const turn = await runResumeBuilderTurn(parsed.data, {
      email: session.sub,
      name: session.name,
    });

    await saveUserResumeDraft({
      userEmail: session.sub,
      userName: session.name,
      targetRole: parsed.data.targetRole,
      mode: parsed.data.mode,
      resume: turn.resume,
      atsReport: turn.atsReport,
    }).catch((err) => {
      console.error("[portfolio:ai] Failed to save user resume in Firestore:", err);
    });

    return NextResponse.json(
      { ok: true, ...turn },
      { headers: { "Cache-Control": "no-store, private" } }
    );
  } catch (err) {
    console.error("[portfolio:ai] Resume builder error:", err);
    if (err instanceof AiRateLimitError) {
      return NextResponse.json({ error: err.message }, { status: 429 });
    }
    return NextResponse.json(
      {
        error:
          "AI resume assistant is temporarily unavailable. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}

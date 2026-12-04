import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getPortfolioSession } from "@/lib/auth/guard";
import { verifyLoginOrigin } from "@/lib/auth/csrf";
import { isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { portfolioContentSchema } from "@/lib/content/schema";
import {
  getPortfolioContent,
  resetPortfolioContent,
  savePortfolioContent,
} from "@/lib/content/store";

function revalidateAllPortfolioRoutes(slugs: string[]) {
  revalidatePath("/");
  revalidatePath("/resume");
  for (const slug of slugs) {
    revalidatePath(`/projects/${slug}`);
  }
}

export async function GET() {
  const session = await getPortfolioSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { content, source } = await getPortfolioContent();
  return NextResponse.json(
    {
      content,
      source,
      databaseConfigured: isFirebaseAdminConfigured(),
    },
    { headers: { "Cache-Control": "no-store, private" } }
  );
}

export async function PUT(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const session = await getPortfolioSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Firebase Admin credentials are not configured in .env.local or Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = portfolioContentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ??
          "Invalid portfolio content structure.",
      },
      { status: 400 }
    );
  }

  const saved = await savePortfolioContent(parsed.data);
  revalidateAllPortfolioRoutes(saved.projects.map((p) => p.slug));

  return NextResponse.json(
    { ok: true, content: saved, source: "firestore" },
    { headers: { "Cache-Control": "no-store, private" } }
  );
}

export async function DELETE(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const session = await getPortfolioSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { error: "Firebase Admin SDK is not configured." },
      { status: 503 }
    );
  }

  const content = await resetPortfolioContent();
  revalidateAllPortfolioRoutes(content.projects.map((p) => p.slug));

  return NextResponse.json(
    { ok: true, content, source: "default" },
    { headers: { "Cache-Control": "no-store, private" } }
  );
}

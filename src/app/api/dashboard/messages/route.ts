import { NextResponse } from "next/server";
import { getPortfolioSession } from "@/lib/auth/guard";
import { isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { listContactMessages } from "@/lib/content/store";

export async function GET() {
  const session = await getPortfolioSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { messages: [], databaseConfigured: false },
      { headers: { "Cache-Control": "no-store, private" } }
    );
  }

  try {
    const messages = await listContactMessages();
    return NextResponse.json(
      { messages, databaseConfigured: true },
      { headers: { "Cache-Control": "no-store, private" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to load contact messages." },
      { status: 500 }
    );
  }
}

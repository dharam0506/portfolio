import { NextResponse } from "next/server";
import { verifyLoginOrigin } from "@/lib/auth/csrf";
import { getPortfolioSession } from "@/lib/auth/guard";

const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_TEXT_CHARS = 15000;

export async function POST(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const session = await getPortfolioSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload payload." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing resume file." }, { status: 400 });
  }

  if (file.size === 0 || file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: "File must be between 1 byte and 2 MB." },
      { status: 400 }
    );
  }

  const fileName = file.name.toLowerCase();
  const isPdf = file.type === "application/pdf" || fileName.endsWith(".pdf");
  const isTxt = file.type === "text/plain" || fileName.endsWith(".txt");

  if (!isPdf && !isTxt) {
    return NextResponse.json(
      { error: "Only .pdf or .txt files are supported." },
      { status: 400 }
    );
  }

  try {
    let extracted = "";
    if (isTxt) {
      extracted = await file.text();
    } else {
      const { extractText } = await import("unpdf");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const result = await extractText(bytes, { mergePages: true });
      extracted = Array.isArray(result.text)
        ? result.text.join("\n")
        : String(result.text ?? "");
    }

    const cleaned = extracted.replace(/\0/g, "").trim().slice(0, MAX_TEXT_CHARS);
    if (!cleaned) {
      return NextResponse.json(
        {
          error:
            "Could not extract readable text from this file. Try pasting your resume text directly.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      { ok: true, text: cleaned },
      { headers: { "Cache-Control": "no-store, private" } }
    );
  } catch (err) {
    console.error("[portfolio:ai] Resume file parse error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to read this PDF. Please paste your resume text directly instead.",
      },
      { status: 422 }
    );
  }
}

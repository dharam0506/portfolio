import type { z } from "zod";

export type AiProvider = "openai" | "gemini";

export class AiRateLimitError extends Error {
  constructor(message = "AI rate limit reached. Please wait 15 seconds and try again.") {
    super(message);
    this.name = "AiRateLimitError";
  }
}

function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function getConfiguredAiProvider(): AiProvider | null {
  const preferred = process.env.AI_PROVIDER?.trim().toLowerCase();
  const hasOpenAi = Boolean(stripQuotes(process.env.OPENAI_API_KEY ?? ""));
  const hasGemini = Boolean(stripQuotes(process.env.GEMINI_API_KEY ?? ""));

  if (preferred === "gemini" && hasGemini) return "gemini";
  if (preferred === "openai" && hasOpenAi) return "openai";
  if (hasOpenAi) return "openai";
  if (hasGemini) return "gemini";
  return null;
}

export function isAiConfigured(): boolean {
  return getConfiguredAiProvider() !== null;
}

interface CallAiJsonOptions<T> {
  systemPrompt: string;
  userPrompt: string;
  schema: z.ZodType<T, z.ZodTypeDef, unknown>;
  maxTokens?: number;
}

function extractJsonObject(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1]!.trim() : trimmed;
  return JSON.parse(candidate);
}

export async function callAiJson<T>({
  systemPrompt,
  userPrompt,
  schema,
  maxTokens = 2600,
}: CallAiJsonOptions<T>): Promise<T> {
  const provider = getConfiguredAiProvider();
  if (!provider) {
    throw new Error(
      "AI provider is not configured. Add OPENAI_API_KEY or GEMINI_API_KEY."
    );
  }

  let rawContent = "";

  if (provider === "openai") {
    const apiKey = stripQuotes(process.env.OPENAI_API_KEY ?? "");
    const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: maxTokens,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new AiRateLimitError();
      }
      const errText = await response.text().catch(() => "");
      throw new Error(
        `OpenAI API error (${response.status}): ${errText.slice(0, 200)}`
      );
    }

    const payload = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    rawContent = payload.choices?.[0]?.message?.content ?? "";
  } else {
    const apiKey = stripQuotes(process.env.GEMINI_API_KEY ?? "");
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: maxTokens,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        throw new AiRateLimitError();
      }
      const errText = await response.text().catch(() => "");
      throw new Error(
        `Gemini API error (${response.status}): ${errText.slice(0, 200)}`
      );
    }

    const payload = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    rawContent = payload.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  }

  const parsedJson = extractJsonObject(rawContent);
  return schema.parse(parsedJson);
}

import { getOpenAI } from "@/lib/openai";

const DEFAULT_MODEL = "gpt-4o-mini";

function getModel(): string {
  return process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
}

/**
 * Generates a short plain-text summary for a note using the Responses API.
 * Returns null if no API key, or if the request fails (failure is logged).
 */
export async function generateNoteAiSummary(
  title: string,
  content: string
): Promise<string | null> {
  const openai = getOpenAI();
  if (!openai) return null;

  const input = [
    "You help users organize their notes.",
    "Given a note title and body, write a concise summary in 2–4 sentences.",
    "Use plain text only (no markdown, no bullet list unless the note is a list).",
    "If the body is empty, infer briefly from the title only.",
    "",
    `Title: ${title}`,
    "",
    "Body:",
    content.trim() || "(empty)",
  ].join("\n");

  try {
    const response = await openai.responses.create({
      model: getModel(),
      input,
    });

    const text = (
      response as { output_text?: string }
    ).output_text?.trim();

    if (!text) return null;
    return text.length > 8000 ? text.slice(0, 8000) : text;
  } catch (err) {
    console.error("[ai-note-summary]", err);
    return null;
  }
}

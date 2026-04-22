import { NextResponse } from "next/server";
import { generateNoteAiSummary } from "@/lib/ai-note-summary";
import { getOrCreateAppUser } from "@/lib/auth-user";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getOrCreateAppUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const notes = await prisma.note.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(notes);
}

export async function POST(req: Request) {
  const user = await getOrCreateAppUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { title: rawTitle, content: rawContent, skipAi: rawSkipAi } = body as {
    title?: unknown;
    content?: unknown;
    skipAi?: unknown;
  };

  const title =
    typeof rawTitle === "string" ? rawTitle.trim() : "";
  const content =
    typeof rawContent === "string" ? rawContent : "";

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const skipAi = rawSkipAi === true;

  const note = await prisma.note.create({
    data: {
      title: title.slice(0, 500),
      content: content.slice(0, 100_000),
      userId: user.id,
    },
  });

  let aiSummary: string | null = null;
  if (!skipAi) {
    aiSummary = await generateNoteAiSummary(note.title, note.content);
  }

  const updated =
    aiSummary != null
      ? await prisma.note.update({
          where: { id: note.id },
          data: { aiSummary },
        })
      : note;

  return NextResponse.json(updated, { status: 201 });
}

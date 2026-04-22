import { NextResponse } from "next/server";
import { generateNoteAiSummary } from "@/lib/ai-note-summary";
import { getOrCreateAppUser } from "@/lib/auth-user";
import { prisma } from "@/lib/prisma";

type RouteParams = { params: Promise<{ id: string }> };

function getOwnedNote(noteId: string, appUserId: string) {
  return prisma.note.findFirst({
    where: { id: noteId, userId: appUserId },
  });
}

export async function GET(_req: Request, { params }: RouteParams) {
  const user = await getOrCreateAppUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const note = await getOwnedNote(id, user.id);
  if (!note) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(note);
}

export async function PATCH(req: Request, { params }: RouteParams) {
  const user = await getOrCreateAppUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await getOwnedNote(id, user.id);
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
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
    typeof rawTitle === "string" ? rawTitle.trim() : existing.title;
  const content =
    typeof rawContent === "string" ? rawContent : existing.content;

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const skipAi = rawSkipAi === true;

  const data: {
    title: string;
    content: string;
    aiSummary?: string | null;
  } = {
    title: title.slice(0, 500),
    content: content.slice(0, 100_000),
  };

  if (!skipAi) {
    const summary = await generateNoteAiSummary(data.title, data.content);
    if (summary !== null) {
      data.aiSummary = summary;
    }
  }

  const note = await prisma.note.update({
    where: { id },
    data,
  });

  return NextResponse.json(note);
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  const user = await getOrCreateAppUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await getOwnedNote(id, user.id);
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.note.delete({ where: { id } });
  return new NextResponse(null, { status: 204 });
}

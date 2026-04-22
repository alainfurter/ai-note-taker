"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { NoteCard } from "@/components/notes/note-card";
import { NoteDialog } from "@/components/notes/note-dialog";
import type { NoteDto } from "@/components/notes/types";

async function parseError(res: Response): Promise<string> {
  try {
    const data = (await res.json()) as { error?: string };
    return data.error ?? res.statusText;
  } catch {
    return res.statusText;
  }
}

export function NotesDashboard() {
  const [notes, setNotes] = useState<NoteDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [activeNote, setActiveNote] = useState<NoteDto | null>(null);

  const fetchNotes = useCallback(async () => {
    setLoadError(null);
    const res = await fetch("/api/notes");
    if (!res.ok) {
      setLoadError(await parseError(res));
      setNotes([]);
      return;
    }
    const data = (await res.json()) as NoteDto[];
    setNotes(data);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchNotes().finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [fetchNotes]);

  function openCreate() {
    setDialogMode("create");
    setActiveNote(null);
    setDialogOpen(true);
  }

  function openEdit(note: NoteDto) {
    setDialogMode("edit");
    setActiveNote(note);
    setDialogOpen(true);
  }

  async function handleSave(values: { title: string; content: string }) {
    if (dialogMode === "create") {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(await parseError(res));
      await fetchNotes();
      return;
    }

    if (!activeNote) return;

    const res = await fetch(`/api/notes/${activeNote.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) throw new Error(await parseError(res));
    await fetchNotes();
  }

  async function handleDelete(note: NoteDto) {
    if (!confirm(`Delete “${note.title}”?`)) return;
    const res = await fetch(`/api/notes/${note.id}`, { method: "DELETE" });
    if (!res.ok) {
      alert(await parseError(res));
      return;
    }
    await fetchNotes();
  }

  return (
    <div className="app-shell min-h-screen font-sans">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65">
        <div className="mx-auto flex h-[4.25rem] w-full max-w-4xl items-center justify-between px-6">
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              ← Home
            </Link>
            <div>
              <h1 className="font-display text-lg font-medium tracking-tight text-foreground">
                Notes
              </h1>
              <p className="text-xs text-muted-foreground">Newest first</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" variant="accent" onClick={openCreate}>
              New note
            </Button>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: "h-9 w-9 ring-2 ring-border",
                },
              }}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-6 py-12">
        {loading && (
          <p className="text-sm text-muted-foreground">Loading notes…</p>
        )}
        {!loading && loadError && (
          <p className="text-sm text-red-700 dark:text-red-400">{loadError}</p>
        )}
        {!loading && !loadError && notes.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 px-8 py-14 text-center shadow-inner">
            <p className="font-display text-lg font-medium text-foreground">
              Your desk is clear
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Add a note when something worth keeping crosses your mind.
            </p>
            <Button className="mt-6" variant="accent" onClick={openCreate}>
              Add note
            </Button>
          </div>
        )}
        {!loading && !loadError && notes.length > 0 && (
          <ul className="flex flex-col gap-6">
            {notes.map((note) => (
              <li key={note.id}>
                <NoteCard
                  note={note}
                  onEdit={() => openEdit(note)}
                  onDelete={() => handleDelete(note)}
                />
              </li>
            ))}
          </ul>
        )}
      </main>

      <NoteDialog
        open={dialogOpen}
        mode={dialogMode}
        note={activeNote}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

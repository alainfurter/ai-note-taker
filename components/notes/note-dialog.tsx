"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { NoteDto } from "@/components/notes/types";
import { cn } from "@/lib/utils";

type NoteDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  note: NoteDto | null;
  onClose: () => void;
  onSave: (values: { title: string; content: string }) => Promise<void>;
};

const inputClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 dark:bg-card";

export function NoteDialog({
  open,
  mode,
  note,
  onClose,
  onSave,
}: NoteDialogProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (mode === "edit" && note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [open, mode, note]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const t = title.trim();
    if (!t) {
      setError("Title is required");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave({ title: t, content });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-stone-950/40 backdrop-blur-[2px] dark:bg-black/55"
        aria-label="Close dialog"
        onClick={() => !saving && onClose()}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-dialog-title"
        className={cn(
          "relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card p-7 shadow-2xl shadow-stone-900/10 dark:shadow-black/40"
        )}
      >
        <h2
          id="note-dialog-title"
          className="font-display text-xl font-medium tracking-tight text-foreground"
        >
          {mode === "create" ? "New note" : "Edit note"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "create"
            ? "Give it a title—content can stay rough."
            : "Update the title or body; dates adjust on save."}
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor="note-title" className="text-sm font-medium text-foreground">
              Title
            </label>
            <input
              id="note-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
              placeholder="Note title"
              maxLength={500}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="note-content" className="text-sm font-medium text-foreground">
              Content
            </label>
            <textarea
              id="note-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={9}
              className={cn(inputClass, "min-h-[11rem] resize-y leading-relaxed")}
              placeholder="Write something…"
            />
          </div>
          {error && (
            <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => !saving && onClose()}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button type="submit" variant="accent" disabled={saving}>
              {saving ? "Saving & summarizing…" : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

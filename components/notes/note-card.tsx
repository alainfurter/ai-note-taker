"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { NoteDto } from "@/components/notes/types";

const dateFmt = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatDate(iso: string) {
  try {
    return dateFmt.format(new Date(iso));
  } catch {
    return iso;
  }
}

type NoteCardProps = {
  note: NoteDto;
  onEdit: () => void;
  onDelete: () => void;
};

export function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const preview =
    note.content.trim().length > 260
      ? `${note.content.trim().slice(0, 260)}…`
      : note.content.trim();

  return (
    <Card className="flex flex-col border-l-[3px] border-l-accent">
      <CardHeader className="space-y-2">
        <CardTitle className="line-clamp-2 text-xl">{note.title}</CardTitle>
        <CardDescription className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-foreground">
          Created {formatDate(note.createdAt)}
          {note.updatedAt !== note.createdAt && (
            <> · Updated {formatDate(note.updatedAt)}</>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        {note.aiSummary && (
          <div className="rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 dark:bg-accent/10">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent">
              AI summary
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {note.aiSummary}
            </p>
          </div>
        )}
        <div>
          <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Note
          </p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
            {preview || (
              <span className="italic text-muted-foreground/70">Empty note</span>
            )}
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 border-t border-border pt-5">
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          Edit
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:bg-red-500/10 hover:text-red-700 dark:hover:text-red-400"
          onClick={onDelete}
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}

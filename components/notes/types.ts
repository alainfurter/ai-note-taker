export type NoteDto = {
  id: string;
  title: string;
  content: string;
  /** Present when the server generated a summary (may be null or omitted). */
  aiSummary?: string | null;
  createdAt: string;
  updatedAt: string;
};

import type { Metadata } from "next";
import { NotesDashboard } from "@/components/notes/notes-dashboard";

export const metadata: Metadata = {
  title: "Dashboard · AI Notes",
};

export default function DashboardPage() {
  return <NotesDashboard />;
}

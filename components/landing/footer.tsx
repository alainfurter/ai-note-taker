import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function LandingFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-12 pt-8">
      <Separator />
      <div className="mt-8 flex flex-col gap-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-foreground">
          © {new Date().getFullYear()} AI Notes
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="#"
            className="transition-colors hover:text-foreground"
          >
            Privacy
          </Link>
          <Link
            href="#"
            className="transition-colors hover:text-foreground"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

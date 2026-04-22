import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LandingHero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-24 pt-20 sm:pt-28">
      <div className="mx-auto max-w-3xl text-center">
        <Badge className="border-border bg-muted/80 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          New · AI summaries
        </Badge>
        <h1 className="font-display mt-8 text-balance text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl sm:leading-[1.02]">
          Capture ideas fast. Turn notes into action.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          A calm place to write, revisit, and compress what matters—without the noise of
          another generic productivity app.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" variant="accent">
            Start taking notes
          </Button>
          <Button size="lg" variant="outline">
            Watch demo
          </Button>
        </div>
      </div>
    </section>
  );
}

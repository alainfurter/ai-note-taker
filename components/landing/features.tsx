import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Instant capture",
    description:
      "A focused surface for quick thoughts—no chrome, no clutter, just the page.",
  },
  {
    title: "Summaries that respect your voice",
    description:
      "Tight overviews when you need them, without flattening the nuance of your notes.",
  },
  {
    title: "Structure when you want it",
    description:
      "Light organization that stays out of the way until you are ready to sort.",
  },
];

export function LandingFeatures() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="mb-14 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Product
        </p>
        <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Built for thinking, not ticking boxes
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Everything here is tuned for clarity: readable type, quiet surfaces, and room to
          breathe.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {features.map((feature, index) => (
          <Card
            key={feature.title}
            className="group border-border/80 bg-card/80 backdrop-blur-sm"
          >
            <CardHeader>
              <span className="font-mono text-xs text-muted-foreground/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <CardTitle className="mt-2">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

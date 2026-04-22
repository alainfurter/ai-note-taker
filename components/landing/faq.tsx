import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is this meant for studying?",
    answer:
      "Yes—lecture notes, reading logs, and messy drafts all belong here. The point is to keep momentum, not perfect folders.",
  },
  {
    question: "Will my notes sync?",
    answer:
      "The stack is cloud-ready. Start where you are; sync and exports can grow with the product.",
  },
  {
    question: "Can I export?",
    answer:
      "Plain text and Markdown-friendly workflows are the baseline—so you are never locked in.",
  },
];

export function LandingFaq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          FAQ
        </p>
        <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Straight answers
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The boring details, handled without the corporate brochure tone.
        </p>
      </div>
      <Accordion className="max-w-3xl space-y-3">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

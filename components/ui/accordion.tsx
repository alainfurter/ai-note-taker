import * as React from "react";
import { cn } from "@/lib/utils";

function Accordion({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("w-full", className)} {...props} />;
}

function AccordionItem({
  className,
  ...props
}: React.HTMLAttributes<HTMLDetailsElement>) {
  return (
    <details
      className={cn(
        "group rounded-2xl border border-border bg-card px-5 py-4 shadow-sm transition-colors open:border-stone-400/40 open:shadow-md dark:open:border-stone-600/50",
        className
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <summary
      className={cn(
        "cursor-pointer list-none text-left font-display text-base font-medium tracking-tight text-foreground marker:content-none [&::-webkit-details-marker]:hidden",
        className
      )}
      {...props}
    />
  );
}

function AccordionContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

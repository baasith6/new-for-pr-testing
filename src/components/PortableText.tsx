import { PortableText as PT } from "@portabletext/react";

export function PortableText({ value }: { value: unknown }) {
  return (
    <div
      className={[
        "prose prose-invert max-w-none",
        "prose-headings:scroll-mt-24 prose-headings:tracking-tight",
        "prose-h2:mt-10 prose-h2:mb-3 prose-h3:mt-8 prose-h3:mb-2",
        "prose-p:leading-7 prose-p:text-muted-foreground",
        "prose-strong:text-foreground",
        "prose-a:text-foreground prose-a:underline prose-a:decoration-border prose-a:underline-offset-4",
        "prose-li:text-muted-foreground prose-ul:my-4 prose-ol:my-4",
        "prose-blockquote:border-border prose-blockquote:text-muted-foreground",
        "prose-hr:border-border",
        "prose-code:text-foreground prose-pre:bg-muted prose-pre:border prose-pre:border-border/70",
      ].join(" ")}
    >
      <PT value={value as any} />
    </div>
  );
}



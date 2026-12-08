import { CtaLink } from "@/components/site/cta-link";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Not found — A Breakthrough Historical Journey",
    description: "This chapter is not part of the journey.",
  });

  return (
    <section className="relative flex min-h-svh items-center px-5 pt-24 md:px-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <span className="eyebrow">404</span>
        <h1 className="font-display text-5xl font-semibold leading-none tracking-tight md:text-7xl">This page is not on the map.</h1>
        <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
          The chapter you asked for is not part of this journey. Head back and keep exploring Earth from orbit.
        </p>
        <div>
          <CtaLink href="/">Back home</CtaLink>
        </div>
      </div>
    </section>
  );
}

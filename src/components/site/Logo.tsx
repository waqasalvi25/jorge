import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(ref.current, { autoAlpha: 0, y: 18, scale: 0.96, duration: 1.05, ease: "power3.out" });
    },
    { scope: ref },
  );

  return (
    <Link ref={ref} to="/" aria-label="Author Dr. Jorge Vazquez Cuervo" className="inline-flex shrink-0">
      <img src="/images/logo.png?v=white" alt="" className={cn("h-auto w-auto", className)} />
    </Link>
  );
}

import { useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

function PageTransition() {
  const { pathname } = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.1,
          ease: "power2.out",
          onComplete: () => ScrollTrigger.refresh(),
        },
      );
    },
    { dependencies: [pathname] },
  );

  return (
    <div ref={ref}>
      <Outlet />
    </div>
  );
}

export function SiteLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <SiteNav />
      <main id="main">
        <PageTransition />
      </main>
      <SiteFooter />
      {import.meta.env.PROD && <Analytics />}
    </>
  );
}

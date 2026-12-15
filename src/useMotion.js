import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useMotion(main, entranceEnabled) {
  useLayoutEffect(() => {
    const scope = main.current;
    const media = gsap.matchMedia(scope);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      for (const element of scope.querySelectorAll("[data-reveal]")) {
        gsap.from(element, {
          opacity: .38, y: 23, duration: .75, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      }
      for (const image of scope.querySelectorAll("[data-parallax]")) {
        gsap.fromTo(image, { scale: 1.12, yPercent: -4 }, {
          scale: 1.12, yPercent: 4, ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: .8 },
        });
      }
    });
    let active = true;
    document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    return () => {
      active = false;
      media.revert();
    };
  }, [main, entranceEnabled]);
}

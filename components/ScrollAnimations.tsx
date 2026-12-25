"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const revealSelector = "[data-reveal]";

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canObserve = "IntersectionObserver" in window;
    const observed = new WeakSet<Element>();
    let observer: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const scan = () => {
      document.querySelectorAll(revealSelector).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);

        if (!canObserve || motionPreference.matches) {
          element.classList.add("is-visible");
          return;
        }

        observer?.observe(element);
      });
    };

    if (canObserve && !motionPreference.matches) {
      root.classList.add("motion-ready");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
      );
    } else {
      root.classList.remove("motion-ready");
    }

    scan();

    if ("MutationObserver" in window) {
      mutationObserver = new MutationObserver(scan);
      const main = document.querySelector("main");
      if (main) mutationObserver.observe(main, { childList: true, subtree: true });
    }

    const handleMotionChange = () => {
      if (!motionPreference.matches) return;
      root.classList.remove("motion-ready");
      document.querySelectorAll(revealSelector).forEach((element) => element.classList.add("is-visible"));
      observer?.disconnect();
    };

    motionPreference.addEventListener("change", handleMotionChange);

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, [pathname]);

  return null;
}

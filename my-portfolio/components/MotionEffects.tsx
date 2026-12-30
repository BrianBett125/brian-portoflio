"use client";

import { useEffect } from "react";

const surfaceSelector = [
  ".hero-portrait",
  ".story-practice",
  ".experience-card",
  ".skill-card",
  ".platform-card",
  ".capability-card",
  ".project-card",
  ".education-panel",
  ".certification-panel",
  ".education-item",
  ".certification-item",
  ".writing-card",
  ".contact-inner",
  ".work-with-me-inner",
  ".current-system-card",
  "main article.group.relative.flex",
  "main article > header[class*='rounded-2xl']",
  "main article section[class*='rounded-2xl']",
  "main article > div[class*='grid'] > aside > div[class*='rounded-2xl']",
  "main section > div[class*='grid'] > div[class*='rounded-2xl']",
  "main section article[class*='rounded-2xl']",
  "main [class*='rounded-2xl'][class*='bg-ui-surface']",
  "main [class*='rounded-lg'][class*='bg-card']",
].join(",");

const revealSelector = [
  "main > section",
  "main > article",
  ".reveal-section",
  surfaceSelector,
].join(",");

/** Applies one reduced-motion-aware reveal and pointer-depth system across routes. */
export default function MotionEffects() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const revealObserver = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).dataset.motionState = "visible";
            revealObserver?.unobserve(entry.target);
          });
        }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });

    const observeTargets = (scope: ParentNode) => {
      const matches = (scope instanceof HTMLElement && scope.matches(revealSelector) ? [scope] : []);
      const targets = [...matches, ...scope.querySelectorAll<HTMLElement>(revealSelector)];
      targets.forEach((target) => {
        if (target.dataset.motionState) return;
        target.dataset.motionState = revealObserver ? "waiting" : "visible";
        if (target.matches(surfaceSelector)) target.dataset.motionSurface = "true";
        revealObserver?.observe(target);
      });
    };

    document.body.classList.add("motion-enhanced");
    observeTargets(document);

    const subtreeObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observeTargets(node);
        });
      });
    });
    subtreeObserver.observe(document.body, { childList: true, subtree: true });

    const clearTilt = (surface: HTMLElement) => {
      surface.style.removeProperty("--motion-tilt-x");
      surface.style.removeProperty("--motion-tilt-y");
      surface.style.removeProperty("--motion-light-x");
      surface.style.removeProperty("--motion-light-y");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const surface = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-motion-surface]");
      if (!surface) return;
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      surface.style.setProperty("--motion-tilt-x", `${((0.5 - y) * 5).toFixed(2)}deg`);
      surface.style.setProperty("--motion-tilt-y", `${((x - 0.5) * 5).toFixed(2)}deg`);
      surface.style.setProperty("--motion-light-x", `${(x * 100).toFixed(1)}%`);
      surface.style.setProperty("--motion-light-y", `${(y * 100).toFixed(1)}%`);
    };

    const handlePointerOut = (event: PointerEvent) => {
      const surface = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-motion-surface]");
      if (surface && (!(event.relatedTarget instanceof Node) || !surface.contains(event.relatedTarget))) clearTilt(surface);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });

    return () => {
      document.body.classList.remove("motion-enhanced");
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      subtreeObserver.disconnect();
      revealObserver?.disconnect();
    };
  }, []);

  return null;
}

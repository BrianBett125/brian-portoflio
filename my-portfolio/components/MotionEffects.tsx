"use client";

import { useEffect } from "react";

const motionTargets = [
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
].join(",");

/** Adds one shared, reduced-motion-aware 3D interaction layer to site surfaces. */
export default function MotionEffects() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    const revealObserver = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).dataset.revealed = "true";
            revealObserver?.unobserve(entry.target);
          });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const observeSurfaces = (scope: ParentNode) => {
      const surfaces = [
        ...(scope instanceof HTMLElement && scope.matches(motionTargets) ? [scope] : []),
        ...scope.querySelectorAll<HTMLElement>(motionTargets),
      ];
      surfaces.forEach((surface) => {
        if (surface.dataset.motionCard) return;
        surface.dataset.motionCard = "true";
        surface.dataset.revealed = revealObserver ? "false" : "true";
        revealObserver?.observe(surface);
      });
    };

    document.body.classList.add("motion-enhanced");
    observeSurfaces(document);

    const subtreeObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observeSurfaces(node);
        });
      });
    });
    subtreeObserver.observe(document.body, { childList: true, subtree: true });

    const clearTilt = (surface: HTMLElement) => {
      surface.style.removeProperty("--tilt-x");
      surface.style.removeProperty("--tilt-y");
      surface.style.removeProperty("--glow-x");
      surface.style.removeProperty("--glow-y");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const surface = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-motion-card]");
      if (!surface) return;

      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      surface.style.setProperty("--tilt-x", `${((0.5 - y) * 7).toFixed(2)}deg`);
      surface.style.setProperty("--tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
      surface.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
      surface.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
    };

    const handlePointerOut = (event: PointerEvent) => {
      const surface = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-motion-card]");
      const next = event.relatedTarget;
      if (surface && (!(next instanceof Node) || !surface.contains(next))) clearTilt(surface);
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

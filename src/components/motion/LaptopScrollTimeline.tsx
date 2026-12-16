"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

interface LaptopScrollTimelineProps {
  containerRef: RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
  onSceneChange: (sceneIndex: number) => void;
}

export function LaptopScrollTimeline({
  containerRef,
  reducedMotion,
  onSceneChange,
}: LaptopScrollTimelineProps) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sceneEls = Array.from(
      container.querySelectorAll<HTMLElement>("[data-story-scene]"),
    );

    if (reducedMotion) {
      // Lightweight IntersectionObserver only (no continuous scroll animations)
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.getAttribute("data-scene-index") ?? 0);
              onSceneChange(idx);
            }
          });
        },
        { threshold: 0.45 },
      );
      sceneEls.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    let lenis: Lenis | null = null;

    if (isFinePointer) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
    }

    const tick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Immediate deduplicated viewport check ensures programmatic jumps / anchors
    // always sync cleanly alongside GSAP ScrollTrigger without queueing behind heavy frames.
    let lastSyncedIdx = -1;
    const notifyScene = (idx: number) => {
      if (idx === lastSyncedIdx) return;
      lastSyncedIdx = idx;
      onSceneChange(idx);
    };

    const syncActiveFromViewport = () => {
      const focusY = window.innerHeight * 0.45;
      let bestIdx = -1;
      let bestDist = Infinity;
      for (const el of sceneEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusY && rect.bottom >= focusY) {
          bestIdx = Number(el.getAttribute("data-scene-index") ?? 0);
          break;
        }
        const center = (rect.top + rect.bottom) * 0.5;
        const dist = Math.abs(center - focusY);
        if (rect.bottom > 0 && rect.top < window.innerHeight && dist < bestDist) {
          bestDist = dist;
          bestIdx = Number(el.getAttribute("data-scene-index") ?? 0);
        }
      }
      if (bestIdx >= 0) {
        notifyScene(bestIdx);
      }
    };

    const ctx = gsap.context(() => {
      sceneEls.forEach((el) => {
        const idx = Number(el.getAttribute("data-scene-index") ?? 0);
        ScrollTrigger.create({
          trigger: el,
          start: "top 68%",
          end: "bottom 32%",
          onEnter: () => notifyScene(idx),
          onEnterBack: () => notifyScene(idx),
          onToggle: (self) => {
            if (self.isActive) notifyScene(idx);
          },
          onRefresh: (self) => {
            if (self.isActive) notifyScene(idx);
          },
        });
      });

      // Subtle non-blocking chapter card settle animations (high base opacity keeps contrast WCAG-compliant before scroll)
      gsap.utils.toArray<HTMLElement>("[data-story-reveal]").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.92, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    }, container);

    const refresh = () => {
      ScrollTrigger.refresh();
      syncActiveFromViewport();
    };
    const rafId = window.requestAnimationFrame(refresh);
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(refresh) : null;
    resizeObserver?.observe(container);
    void document.fonts?.ready?.then(refresh);
    window.addEventListener("scroll", syncActiveFromViewport, { passive: true });

    return () => {
      window.removeEventListener("scroll", syncActiveFromViewport);
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [containerRef, reducedMotion, onSceneChange]);

  return null;
}

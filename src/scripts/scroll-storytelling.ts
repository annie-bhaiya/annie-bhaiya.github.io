// src/scripts/scroll-storytelling.ts
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let cleanupFn: (() => void) | null = null;

export function initScrollStorytelling() {
  if (cleanupFn) {
    cleanupFn();
    cleanupFn = null;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reading progress indicator on case studies and post-mortems
  const articleContainer = document.querySelector(".article-container");
  const progressBar = document.getElementById("reading-progress-bar");

  if (prefersReducedMotion) {
    if (articleContainer && progressBar) {
      const onScroll = () => {
        const rect = articleContainer.getBoundingClientRect();
        const total = Math.max(rect.height - window.innerHeight, 1);
        const current = -rect.top;
        const progress = Math.min(Math.max(current / total, 0), 1);
        progressBar.style.width = `${(progress * 100).toFixed(1)}%`;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanupFn = () => window.removeEventListener("scroll", onScroll);
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {
    // Single authored focal entrance for the homepage intro from an already-visible default
    const intro = document.querySelector(".intro");
    if (intro) {
      const introCopy = intro.querySelector(".intro-copy");
      const introPortrait = intro.querySelector(".intro-portrait");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (introCopy) {
        tl.from(introCopy.children, {
          y: 10,
          duration: 0.42,
          stagger: 0.05,
          clearProps: "transform",
        });
      }
      if (introPortrait) {
        tl.from(
          introPortrait,
          {
            y: 12,
            duration: 0.48,
            clearProps: "transform",
          },
          "<0.08"
        );
      }
    }

    if (articleContainer && progressBar) {
      ScrollTrigger.create({
        trigger: articleContainer,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progressBar.style.width = `${(self.progress * 100).toFixed(1)}%`;
        },
      });
    }

    ScrollTrigger.refresh();
  });

  cleanupFn = () => {
    ctx.revert();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}

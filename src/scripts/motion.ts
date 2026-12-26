import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
const media = gsap.matchMedia();
const motion = "(prefers-reduced-motion: no-preference)";
const all = gsap.utils.toArray<HTMLElement>;

function openPoster() {
  const split = SplitText.create(".nameplate h1 > span", { type: "chars", tag: "span" });
  const opening = gsap.timeline({ defaults: { ease: "power4.out" } });
  opening
    .from(split.chars, {
      yPercent: 118, rotation: 14, scaleX: .65, transformOrigin: "left bottom",
      duration: .67, stagger: .032, onComplete: () => split.revert()
    })
    .fromTo(".wash", {
      clipPath: "polygon(150% -30%,150% -30%,115% 130%,115% 130%)"
    }, {
      clipPath: "polygon(-10% -30%,150% -30%,115% 130%,-45% 130%)",
      duration: .6, ease: "power3.inOut", clearProps: "clipPath"
    }, .04)
    .from(".portrait", { yPercent: 26, scale: .72, rotation: -8, opacity: 0,
      transformOrigin: "50% 100%", duration: .86, ease: "back.out(1.25)" }, .13)
    .from(".intro p, .actions > *, .actions nav a", {
      y: 24, opacity: 0, stagger: .045, duration: .48
    }, .37)
    .from(".rays path, .spark", { scale: 0, rotation: -100, transformOrigin: "center",
      stagger: .1, ease: "back.out(2.5)", duration: .52 }, .59);
}

function scrollScenes() {
  gsap.fromTo(".reading-rule", { scaleX: 0 }, { scaleX: 1, ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: true } });

  if (document.querySelector(".cover")) {
    gsap.timeline({ scrollTrigger: { trigger: ".cover", start: "top top", end: "bottom top", scrub: .45 },
      defaults: { ease: "none" } })
      .to(".relief", { yPercent: 13 }, 0)
      .to(".spark", { rotation: 155, transformOrigin: "center" }, 0)
      .to(".nameplate", { xPercent: -9, rotation: -3 }, 0);
  }

  // Draw the rules ahead of the text as each experience enters the viewport.
  for (const row of all(".index .item")) {
    gsap.fromTo(row, { "--rule": 0 }, { "--rule": 1, ease: "none",
      scrollTrigger: { trigger: row, start: "top bottom", end: "top 74%", scrub: true } });
    gsap.from(row, { y: 12, opacity: 0, ease: "power2.out", duration: .28,
      clearProps: "transform,opacity", scrollTrigger: { trigger: row, start: "top 99%", once: true } });
  }

  const study = document.querySelector(".study .drawing");
  if (study) {
    gsap.to(study, { rotation: study.matches(".experience") ? 62 : -12, svgOrigin: "190 137",
      ease: "none", scrollTrigger: { trigger: ".page-head", start: "top top", end: "bottom top", scrub: true } });
  }

  gsap.fromTo("footer .contours svg", { yPercent: 12, scale: 1.3 }, { yPercent: 0, scale: 1, ease: "none",
    scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: true } });
  gsap.from("footer .address, footer nav a", { y: 18, opacity: 0, stagger: .035, duration: .36,
    ease: "power3.out", scrollTrigger: { trigger: "footer .address", start: "top 98%", once: true } });

  // Each section plays once as it crosses the bottom of the viewport.
  for (const block of all(".chapter-title, .contact h2, .notes h2, .portfolios a, .field")) {
    if (block.matches(".archive h1")) continue;
    const tl = gsap.timeline({ scrollTrigger: { trigger: block, start: "top 98%", once: true },
      defaults: { ease: "power3.out", duration: .65 } });
    if (block.matches(".portfolios a")) {
      const column = Array.from(block.parentElement!.children).indexOf(block);
      // Transform the card once, keeping the SVG and its authored rotations intact.
      tl.from(block, { y: 26, opacity: 0, duration: .38, delay: innerWidth > 760 ? column * .045 : 0,
        clearProps: "transform,opacity" });
    } else if (block.matches(".field")) {
      tl.from(block, { rotation: 6, y: 32, opacity: 0, ease: "back.out(1.3)" });
      gsap.fromTo(block.querySelector("img"), { yPercent: -6, scale: 1.16 }, {
        yPercent: 6, ease: "none", scrollTrigger: { trigger: block, start: "top bottom", end: "bottom top", scrub: true }
      });
    } else {
      tl.from(block, { y: 35, skewX: -12, opacity: 0 });
      const word = block.querySelector("em");
      if (word) tl.from(word, { x: 42, rotation: 14, ease: "back.out(2)" }, .1);
    }
  }
}

media.add(motion, () => {
  if (scrollY < 10 && !location.hash) {
    if (document.querySelector(".cover")) openPoster();
    else {
      gsap.from(".archive h1", { xPercent: -12, skewX: -18, opacity: 0, duration: .85, ease: "power4.out" });
      if (document.querySelector(".study")) {
        gsap.from(".study .disc", { scale: 0, transformOrigin: "center", duration: .7, ease: "back.out(2)" });
        gsap.from(".study .drawing", { opacity: 0, duration: .36, delay: .08 });
        gsap.from(".page-head p", { y: 22, opacity: 0, delay: .25, duration: .5 });
      }
    }
  }
  scrollScenes();
});

media.add(motion + " and (hover: hover) and (pointer: fine)", () => {
  const events = new AbortController();
  const cleanups: (() => void)[] = [];

  // Keep hit areas stationary. Coalesce high-frequency input into one transform per frame.
  function track(selector: string, child: string, travelX: number, travelY: number, turn = 0, scale = 1) {
    for (const area of all(selector)) {
      const target = area.querySelector<HTMLElement | SVGElement>(child);
      if (!target) continue;
      let frame = 0, x = 0, y = 0;
      const paint = () => {
        frame = 0;
        const rect = area.getBoundingClientRect();
        const dx = (x - rect.left) / rect.width - .5;
        const dy = (y - rect.top) / rect.height - .5;
        target.style.transform = `translate3d(${dx * travelX}px,${dy * travelY}px,0) rotate(${dx * turn}deg) scale(${scale})`;
      };
      const reset = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        target.style.removeProperty("transform");
      };
      area.addEventListener("pointermove", event => {
        if (event.pointerType === "touch") return;
        x = event.clientX;
        y = event.clientY;
        if (!frame) frame = requestAnimationFrame(paint);
      }, events);
      area.addEventListener("pointerleave", reset, events);
      area.addEventListener("pointercancel", reset, events);
      cleanups.push(reset);
    }
  }

  track(".portfolios a", ".art-track", 30, 20, 12, 1.045);
  track(".index .item", ".mark", 16, 10, 14, 1.06);
  track(".page-head", ".study", 18, 12, 10);
  track(".cover", ".art", 20, 0);
  track(".mast nav a", "span", 7, 5, 5);
  track(".field .frame", ".brackets", 190, 190);
  return () => {
    events.abort();
    cleanups.forEach(reset => reset());
  };
});

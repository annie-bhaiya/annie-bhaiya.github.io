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

  // Each section plays once as it crosses the bottom of the viewport.
  for (const block of all(".chapter-title, .contact h2, .notes h2, .index .item, .portfolios a, .field")) {
    if (block.matches(".archive h1")) continue;
    const tl = gsap.timeline({ scrollTrigger: { trigger: block, start: "top 98%", once: true },
      defaults: { ease: "power3.out", duration: .65 } });
    if (block.matches(".portfolios a")) {
      const column = Array.from(block.parentElement!.children).indexOf(block);
      tl.from(block, { y: 65, opacity: 0, delay: innerWidth > 760 ? column * .09 : 0 })
        .from(block.querySelectorAll(".portfolio-art > g"), {
          scale: .25, rotation: column === 1 ? 22 : -22, transformOrigin: "center",
          ease: "back.out(1.65)", stagger: .08
        }, "<.05");
    } else if (block.matches(".item")) {
      tl.from(block.children, { x: -32, opacity: 0, duration: .48, stagger: .055, clearProps: "transform,opacity" });
    } else if (block.matches(".field")) {
      tl.from(block, { rotation: 9, y: 50, opacity: 0, ease: "back.out(1.3)" })
        .from(block.querySelector("img"), { scale: 1.32, duration: 1.05 }, 0);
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
        gsap.from(".study ellipse", { strokeDasharray: 700, strokeDashoffset: 700, opacity: 0,
          stagger: .022, duration: .75, ease: "power2.out", clearProps: "strokeDasharray,strokeDashoffset" });
        gsap.from(".page-head p", { y: 22, opacity: 0, delay: .25, duration: .5 });
      }
    }
  }
  scrollScenes();
});

media.add(motion + " and (hover: hover) and (pointer: fine)", () => {
  const events = new AbortController();
  for (const card of all(".portfolios a")) {
    const art = card.querySelector(".portfolio-art")!;
    const move = (key: string) => gsap.quickTo(art, key, { duration: .48, ease: "power3.out" });
    const x = move("x"), y = move("y"), spin = move("rotation"), zoomX = move("scaleX"), zoomY = move("scaleY");
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const dx = (event.clientX - rect.left) / rect.width - .5;
      const dy = (event.clientY - rect.top) / rect.height - .5;
      x(dx * 38); y(dy * 26); spin(dx * 16); zoomX(1.07); zoomY(1.07);
    }, events);
    card.addEventListener("pointerleave", () => {
      x(0); y(0); spin(0); zoomX(1); zoomY(1);
    }, events);
  }
  return () => events.abort();
});

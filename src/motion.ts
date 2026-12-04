import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Slow, quiet motion: the hero sun rises and its rays draw in, text and images ease in as they reach
 * the screen, the hero photo drifts with the scroll. Nothing moves for visitors who ask for reduced motion.
 */
export function useMotion(root: RefObject<HTMLDivElement | null>, lang: string) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page links scroll smoothly too.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#" ? null : el.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: id === "#inicio" ? 0 : -72 });
    };
    el.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      // Hero: the disc rises, then the rays draw from the sun outwards.
      gsap.set(".hero-sun .sun-rays line", { strokeDasharray: 1, strokeDashoffset: 1 });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-sun .sun-disc", { y: 120, opacity: 0, duration: 1.6 })
        .to(".hero-sun .sun-rays line", { strokeDashoffset: 0, duration: 1.1, stagger: { each: 0.05, from: "center" } }, "-=0.7")
        .from(".hero-rise", { y: 28, opacity: 0, duration: 1.1, stagger: 0.12, clearProps: "transform,opacity" }, "-=0.9")
        .from(".hero-img", { scale: 1.12, duration: 2.6, ease: "power2.out" }, 0);

      // The hero photo follows the scroll: it drifts down and closes into a rounded window
      // while the text lifts away, handing over to the manifesto below.
      const out = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.fromTo(
        ".hero-media",
        { clipPath: "inset(0% 0% 0% 0% round 0px)" },
        { clipPath: "inset(10% 5% 6% 5% round 28px)", yPercent: 18, ease: "none", scrollTrigger: out },
      );
      gsap.to(".hero-img", { scale: 1.08, ease: "none", scrollTrigger: out });
      gsap.to(".hero-in", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { ...out, end: "60% top" } });

      // Text and cards ease in once, as they reach the screen.
      gsap.utils.toArray<HTMLElement>(".rise").forEach((n) => {
        gsap.from(n, {
          y: 32,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: n, start: "top 88%", once: true },
        });
      });

      // Photos open like a curtain.
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((n) => {
        gsap.from(n, {
          clipPath: "inset(12% 8% 12% 8% round 4px)",
          opacity: 0.2,
          duration: 1.4,
          ease: "power3.out",
          clearProps: "clipPath,opacity",
          scrollTrigger: { trigger: n, start: "top 85%", once: true },
        });
      });

      // Chapter photographs move a little slower than the page, for depth.
      gsap.utils.toArray<HTMLElement>(".chapter").forEach((c) => {
        const im = c.querySelector(".ch-media img");
        if (!im) return;
        gsap.fromTo(im, { yPercent: -12 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // The sun on the investment panel turns slowly with the scroll.
      gsap.to(".invest-sun", {
        rotate: 18,
        ease: "none",
        scrollTrigger: { trigger: ".invest", start: "top bottom", end: "bottom top", scrub: true },
      });
    }, el);

    return () => {
      el.removeEventListener("click", onClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [root, lang]);
}

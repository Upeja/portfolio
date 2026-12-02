"use client";

import { useEffect } from "react";

export function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const progressBar = document.querySelector<HTMLElement>(".scroll-progress-bar");
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section, .timeline > li, .feature, .project-row, .skills > div, .entries li"
      )
    );

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      for (const el of revealTargets) {
        el.classList.add("is-visible");
      }
    } else {
      root.classList.add("motion-ready");
    }

    const updateScrollProgress = () => {
      if (!progressBar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (!reducedMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
      );

      for (const el of revealTargets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      }
    }

    // Active nav link highlight based on visible section
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a[href^='#']"));
    const sectionIds = navLinks
      .map((a) => a.getAttribute("href")?.slice(1))
      .filter((id): id is string => Boolean(id));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            for (const link of navLinks) {
              const active = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", active);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    for (const sec of sections) {
      navObserver.observe(sec);
    }

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      observer?.disconnect();
      navObserver.disconnect();
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" />
    </div>
  );
}

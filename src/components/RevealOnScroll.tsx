"use client";

import { useEffect } from "react";

/** Fades in every `.rv` element as it enters the viewport. Styles live in globals.css. */
export function RevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll(".rv:not(.in)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));

    // Same safety net as the original template: nothing stays hidden for long.
    const timer = setTimeout(() => elements.forEach((el) => el.classList.add("in")), 1400);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return null;
}

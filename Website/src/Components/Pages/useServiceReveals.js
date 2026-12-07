import { useEffect, useRef } from "react";

export default function useServiceReveals() {
  const pageRef = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const animations = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches) continue;
        const animation = entry.target.animate?.(
          [{ opacity: 0.18, transform: "translateY(56px)" }, { opacity: 1, transform: "none" }],
          { duration: 850, delay: Number(entry.target.dataset.delay ?? entry.target.dataset.reveal) || 0, easing: "ease-out", fill: "backwards" },
        );
        if (animation) {
          animations.add(animation);
          animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
        }
      }
    }, { threshold: 0.08 });

    pageRef.current?.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return pageRef;
}

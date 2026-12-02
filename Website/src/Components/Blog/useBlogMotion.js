import { useEffect, useRef } from "react";

const cardReveal = {
  keyframes: [
    { opacity: 0, filter: "blur(8px)" },
    { opacity: 1, filter: "blur(0px)" },
  ],
  duration: 900,
  stagger: 75,
  easing: "ease-in-out",
};

const sectionReveal = {
  keyframes: [
    { opacity: 0.35, transform: "translateY(12px)" },
    { opacity: 1, transform: "translateY(0)" },
  ],
  duration: 420,
  stagger: 45,
  easing: "cubic-bezier(.2, .7, .3, 1)",
};

export default function useBlogMotion(contentKey, { rootMargin = "0px 0px 20px" } = {}) {
  const containerRef = useRef(null);
  const revealed = useRef(new WeakSet());

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !window.IntersectionObserver || !Element.prototype.animate) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const seen = revealed.current;
    const animations = new Set();
    const observer = new IntersectionObserver((entries) => {
      let index = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reducedMotion.matches || seen.has(target)) continue;

        seen.add(target);
        const { keyframes, duration, stagger, easing } = target.dataset.blogReveal === "card" ? cardReveal : sectionReveal;
        const animation = target.animate(keyframes, {
          duration,
          delay: Math.min(index++, 3) * stagger,
          easing,
          fill: "backwards",
        });
        animations.add(animation);
        animation.onfinish = animation.oncancel = () => animations.delete(animation);
      }
    }, { rootMargin });

    for (const element of container.querySelectorAll("[data-blog-reveal]")) {
      if (!seen.has(element)) observer.observe(element);
    }

    function cancelAnimations() {
      for (const animation of animations) animation.cancel();
    }

    function handlePreferenceChange() {
      if (reducedMotion.matches) cancelAnimations();
    }

    reducedMotion.addEventListener("change", handlePreferenceChange);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", handlePreferenceChange);
      cancelAnimations();
    };
  }, [contentKey, rootMargin]);

  return containerRef;
}

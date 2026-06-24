import { useEffect, useRef } from "react";

/**
 * Adds .in-view class once the element scrolls into view.
 * Pair with .reveal in CSS for fade+slide-up.
 */
export function useReveal(options = {}) {
    const ref = useRef(null);
    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        if (options.once !== false) obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "-60px 0px", ...options }
        );
        obs.observe(node);
        return () => obs.disconnect();
    }, [options]);
    return ref;
}

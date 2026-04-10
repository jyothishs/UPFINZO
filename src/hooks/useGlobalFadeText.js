import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGlobalFadeText() {
  useLayoutEffect(() => {
    const elements = gsap.utils.toArray(".fade-text");

    elements.forEach((el) => {
      gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,   // 👈 each element triggers itself
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);
}
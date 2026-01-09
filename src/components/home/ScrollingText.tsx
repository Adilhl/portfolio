"use client";

const items = [
  "Branding",
  "UI/UX Design",
  "App Design",
  "Landing Page",
  "Wireframing",
];
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollingText() {
  useEffect(() => {
    /* =====================
       Lenis Smooth Scroll
    ====================== */
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    /* =====================
       Cleanup
    ====================== */
    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);

  return (
    <section className="scroling-text-one">
      <div className="scroling-text-one__wrap">
        <ul className="scroling-text-one__list marquee_mode">
          {items.map((item, index) => (
            <li key={index}>
              <div className="scroling-text-one__inner">
                <img
                  src="/assets/images/icon/star1.png"
                  alt="Icon"
                />
                <h2>{item}</h2>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


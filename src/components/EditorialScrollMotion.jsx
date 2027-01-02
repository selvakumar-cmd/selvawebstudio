import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

/**
 * Calm, editorial scroll choreography (Apple / Stripe Press / agency restraint).
 * - Uses transform & opacity only (60fps compositor-safe on low-end phones).
 * - Starts elements at subtle visible opacity (never stuck invisible at 0).
 * - Respects prefers-reduced-motion cleanly.
 */
export default function EditorialScrollMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isDesktop = window.innerWidth >= 960;
    let ctx;
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        // 1. Subtle weighted drift on the Hero browser showcase (desktop only)
        const heroShowcase = document.querySelector(".atelier-showcase");
        const heroSection = document.querySelector(".atelier-hero");
        if (isDesktop && heroShowcase && heroSection) {
          gsap.to(heroShowcase, {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "bottom top",
              scrub: 0.6
            }
          });
        }

        // 2. Crisp ledger cascade (48 Hrs · Fast · 5.0 / 5.0 · 5 Builds)
        const ledgerCells = document.querySelectorAll(".ledger-cell");
        if (ledgerCells.length) {
          gsap.fromTo(
            ledgerCells,
            { y: 14, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: ".atelier-ledger",
                start: "top 92%",
                once: true
              }
            }
          );
        }

        // 3. Tactile folder dock entrance — slides gently like physical folders
        document.querySelectorAll(".folder-dock").forEach((dock) => {
          const items = dock.querySelectorAll(".folder-item");
          if (!items.length) return;
          gsap.fromTo(
            items,
            { y: 24, opacity: 0.28 },
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              stagger: 0.055,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: dock,
                start: "top 92%",
                once: true
              }
            }
          );
        });

        // 4. Calm editorial lift for cards, rows, review strip & CTA banner
        const targets = document.querySelectorAll(
          ".proof-review-bar, .cta-banner, .team-card, .principle-card, .atelier-service-row, .package-card, .adv-card, .case-card, .calc-glass-panel"
        );
        targets.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0.22 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 94%",
                once: true
              }
            }
          );
        });

        // 5. Weighted Obsidian footer wordmark settle
        const wordmark = document.querySelector(".footer-wordmark");
        const footer = document.querySelector(".site-footer");
        if (wordmark && footer) {
          gsap.fromTo(
            wordmark,
            { y: 26, opacity: 0.65 },
            {
              y: 0,
              opacity: 0.96,
              ease: "none",
              scrollTrigger: {
                trigger: footer,
                start: "top 98%",
                end: "bottom bottom",
                scrub: 0.7
              }
            }
          );
        }

        ScrollTrigger.refresh();
      });
    }, 60);

    return () => {
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}

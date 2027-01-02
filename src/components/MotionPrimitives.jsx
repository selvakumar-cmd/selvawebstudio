import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

function useReducedMotionOrTouch() {
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none) and (pointer: coarse)");

    const update = () => setDisabled(motionQuery.matches || touchQuery.matches);
    update();

    motionQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);
    return () => {
      motionQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  return disabled;
}

export function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!barRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}

export function CustomCursor() {
  const disabled = useReducedMotionOrTouch();
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (disabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      dot.style.opacity = "1";
      ring.style.opacity = "1";

      const target = e.target;
      const interactive = target && target.closest("a, button, input, textarea, [role='tab']");
      ring.classList.toggle("is-hovering", Boolean(interactive));
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

export function MagneticButton({ children, className = "" }) {
  const disabled = useReducedMotionOrTouch();
  const ref = useRef(null);

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </span>
  );
}

export function TiltCard({ children, className = "" }) {
  const disabled = useReducedMotionOrTouch();
  const ref = useRef(null);

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * 5).toFixed(2);
    const ry = (px * 5).toFixed(2);
    ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

export function Reveal({ children, delay = 0, y = 22, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function HeroAuroraCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + (i % 3) * 0.7,
      vx: (Math.random() - 0.5) * 0.00022,
      vy: -0.00012 - Math.random() * 0.0002,
      alpha: 0.16 + Math.random() * 0.35
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Existing champagne-gold (#c91f28) & emerald (#10b981) ambient aurora
      const gx = width * (0.28 + Math.sin(t) * 0.06 + (mouseX - 0.5) * 0.08);
      const gy = height * (0.35 + Math.cos(t * 0.8) * 0.05 + (mouseY - 0.5) * 0.06);
      const grad1 = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.48);
      grad1.addColorStop(0, "rgba(201, 31, 40, 0.13)");
      grad1.addColorStop(1, "rgba(201, 31, 40, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const ex = width * (0.78 + Math.cos(t * 0.7) * 0.05);
      const ey = height * (0.55 + Math.sin(t * 0.9) * 0.05);
      const grad2 = ctx.createRadialGradient(ex, ey, 0, ex, ey, Math.max(width, height) * 0.38);
      grad2.addColorStop(0, "rgba(16, 185, 129, 0.07)");
      grad2.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 31, 40, ${p.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-aurora-canvas" aria-hidden="true" />;
}

/**
 * Kinetic word-by-word masked reveal (eurouplift.com style).
 * Splits plain text into masked word spans and animates them upward on scroll.
 */
export function KineticText({ text, className = "", as: Tag = "span" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll(".kinetic-word-inner");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 960;
      gsap.fromTo(
        words,
        isDesktop
          ? { yPercent: 48, opacity: 0.14, filter: "blur(4px)" }
          : { yPercent: 42, opacity: 0.18 },
        {
          yPercent: 0,
          opacity: 1,
          ...(isDesktop ? { filter: "blur(0px)" } : {}),
          duration: 0.56,
          stagger: 0.032,
          ease: "power3.out",
          clearProps: "filter,transform",
          scrollTrigger: {
            trigger: el,
            start: "top 93%",
            once: true
          }
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = String(text).split(" ");
  return (
    <Tag ref={containerRef} className={`kinetic-text ${className}`.trim()}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="kinetic-word">
          <span className="kinetic-word-inner">{word}</span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Dynamic number count-up for metric values (e.g., "48 Hrs", "1 Week", "5.0 ★").
 */
export function CountUpMetric({ value, className = "" }) {
  const spanRef = useRef(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const match = String(value).match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const state = { val: 0 };

    const ctx = gsap.context(() => {
      gsap.to(state, {
        val: target,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true
        },
        onUpdate: () => {
          el.textContent = `${prefix}${state.val.toFixed(decimals)}${suffix}`;
        }
      });
    }, el);

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={spanRef} className={className}>
      {value}
    </span>
  );
}

/**
 * Rotating circular studio stamp (eurouplift.com style) in Champagne Gold.
 */
export function RotatingStamp({
  label = "48-HR DRAFT • FAST DELIVERY • 5.0 ★ RATED • ",
  className = ""
}) {
  return (
    <div className={`rotating-stamp ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="rotating-stamp-svg">
        <defs>
          <path
            id="selva-stamp-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="rotating-stamp-text">
          <textPath href="#selva-stamp-circle" startOffset="0%">
            {label}
          </textPath>
        </text>
      </svg>
      <span className="rotating-stamp-core">HS</span>
    </div>
  );
}

/**
 * Scroll-scrubbed 3D Orbit section (eurouplift.com #results style).
 * Desktop: 4 cards orbit smoothly in 3D space as the user scrolls, with depth blur & scale.
 * Mobile / reduced-motion: falls back cleanly to a 2-column grid.
 */
export function OrbitMetricsSection({ items = [] }) {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !items.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateOrbit = (progress) => {
      const count = items.length;
      const isMobile = window.innerWidth < 768;
      const rx = isMobile ? 112 : 400;
      const ry = isMobile ? 162 : 185;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const baseAngle = (i / count) * Math.PI * 2;
        const angle = baseAngle + progress * Math.PI * 2;
        const x = Math.cos(angle) * rx;
        const y = Math.sin(angle) * ry;
        const depth = (Math.sin(angle) + 1) / 2; // 0 (back) -> 1 (front)

        const scale = 0.72 + depth * 0.34;
        const opacity = 0.42 + depth * 0.58;
        const zIndex = Math.round(10 + depth * 20);

        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = isMobile || (1 - depth) * 2.2 <= 0.2 ? "none" : `blur(${((1 - depth) * 2.2).toFixed(2)}px)`;
        card.style.zIndex = String(zIndex);
      });
    };

    if (reduced) {
      updateOrbit(0.15);
      return;
    }

    let rafId = 0;
    let autoAngle = 0;
    const tick = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0;
      const clamped = Math.max(0, Math.min(1, raw));
      autoAngle += 0.0012;
      updateOrbit(0.15 + clamped * 0.85 + autoAngle);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items]);

  return (
    <section ref={sectionRef} className="orbit-section" aria-label="Studio Performance Orbit">
      <div className="container">
        <div className="orbit-stage">
          <div className="orbit-glow" aria-hidden="true" />
          <svg
            className="orbit-rings"
            viewBox="0 0 1000 440"
            fill="none"
            aria-hidden="true"
          >
            <ellipse cx="500" cy="220" rx="430" ry="155" stroke="rgba(201, 31, 40, 0.22)" strokeWidth="1" />
            <ellipse cx="500" cy="220" rx="330" ry="118" transform="rotate(-8 500 220)" stroke="rgba(201, 31, 40, 0.14)" strokeWidth="1" />
            <ellipse cx="500" cy="220" rx="220" ry="78" transform="rotate(6 500 220)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
          </svg>

          <div className="orbit-center-hub">
            <h2 className="orbit-hub-title">
              Let the <span className="orbit-hub-pill">results</span> speak.
            </h2>
            <p className="orbit-hub-sub">
              48-hour first visual drafts, fast production delivery, and direct-founder execution.
            </p>
            <a href="/contact" className="btn btn--primary orbit-hub-cta">
              Get Started
            </a>
          </div>

          <div className="orbit-cards">
            {items.map((item, idx) => (
              <div
                key={item.label}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="orbit-node"
              >
                <div className="orbit-node-circle" aria-hidden="true">
                  <img src="/logo.png" alt="" className="orbit-node-logo" />
                </div>
                <span className="orbit-card-value">{item.value}</span>
                <span className="orbit-card-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Floating 3D glossy orbs + giant editorial typography ("SHOWCASE" overlay).
 * Pure Canvas + CSS 3D lighting (zero heavy video files).
 */
export function ShowcaseOrbsSection() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;

    const orbs = [
      { bx: 0.42, by: 0.62, r: 0.24, sx: 0.35, sy: 0.28, px: 0.0, py: 1.2 },
      { bx: 0.72, by: 0.24, r: 0.20, sx: 0.28, sy: 0.32, px: 2.1, py: 0.5 },
      { bx: 0.85, by: 0.76, r: 0.17, sx: 0.32, sy: 0.24, px: 4.0, py: 2.3 },
      { bx: 0.16, by: 0.32, r: 0.13, sx: 0.24, sy: 0.30, px: 1.4, py: 3.1 }
    ];

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      if (!reduced) t += 0.008;
      ctx.clearRect(0, 0, width, height);
      const baseDim = Math.min(width, height);

      for (const orb of orbs) {
        const cx = width * (orb.bx + Math.sin(t * orb.sx + orb.px) * 0.055);
        const cy = height * (orb.by + Math.cos(t * orb.sy + orb.py) * 0.065);
        const r = baseDim * orb.r;

        // Outer ambient gold halo
        const halo = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r * 1.28);
        halo.addColorStop(0, "rgba(201, 31, 40, 0.14)");
        halo.addColorStop(1, "rgba(201, 31, 40, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.28, 0, Math.PI * 2);
        ctx.fill();

        // 3D glossy obsidian + champagne gold sphere
        const sphere = ctx.createRadialGradient(
          cx - r * 0.32,
          cy - r * 0.32,
          r * 0.08,
          cx,
          cy,
          r
        );
        sphere.addColorStop(0, "rgba(201, 31, 40, 0.55)");
        sphere.addColorStop(0.32, "rgba(42, 34, 20, 0.88)");
        sphere.addColorStop(0.75, "rgba(10, 10, 14, 0.96)");
        sphere.addColorStop(1, "rgba(201, 31, 40, 0.25)");

        ctx.fillStyle = sphere;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp specular rim highlight
        ctx.strokeStyle = "rgba(201, 31, 40, 0.28)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="showcase-orbs-section" aria-label="Studio Showcase">
      <div className="showcase-orbs-bg-text" aria-hidden="true">
        <span className="showcase-bg-sans">Technology driven</span>
        <span className="showcase-bg-serif">Design Studio</span>
      </div>

      <canvas ref={canvasRef} className="showcase-orbs-canvas" aria-hidden="true" />

      <div className="showcase-orbs-foreground">
        <h2 className="showcase-orbs-title">SHOWCASE</h2>
        <a href="/work" className="btn btn--secondary showcase-orbs-cta">
          Explore Client Launches
        </a>
      </div>
    </section>
  );
}

/**
 * Pure CSS receding 3D perspective grid floor (Hawkins / luxury synthwave feel).
 */
export function Hero3DGridFloor() {
  return (
    <div className="hero-3d-floor" aria-hidden="true">
      <div className="hero-3d-floor-plane" />
    </div>
  );
}

/**
 * Real-time 3D projected rotating icosahedron + orbital ring on HTML5 Canvas.
 * Zero Three.js bloat — runs at 60fps on desktop and skips loop on low-end mobile.
 */
export function Hero3DWireframeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    // Golden-ratio icosahedron vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Outer orbital ring points
    const ringPts = Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      return [Math.cos(a) * 1.48, Math.sin(a) * 0.28, Math.sin(a) * 1.48];
    });

    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let angle = 0;
    const project = ([x, y, z], ax, ay, cx, cy, scale) => {
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const fov = 3.6;
      const p = fov / (fov + z2);
      return [cx + x1 * scale * p, cy + y2 * scale * p, z2, p];
    };

    const draw = () => {
      if (!reduced) angle += 0.0045;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.72;
      const cy = height * 0.46;
      const scale = Math.min(width, height) * 0.34;
      const ax = 0.38 + mouseY * 0.45 + Math.sin(angle * 0.7) * 0.14;
      const ay = angle + mouseX * 0.7;

      // Soft crimson glow core
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.45);
      glow.addColorStop(0, "rgba(201, 31, 40, 0.2)");
      glow.addColorStop(0.55, "rgba(201, 31, 40, 0.06)");
      glow.addColorStop(1, "rgba(201, 31, 40, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Orbital ring
      ctx.beginPath();
      ringPts.forEach((pt, idx) => {
        const [px, py] = project(pt, ax + 0.25, -ay * 0.65, cx, cy, scale);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(230, 57, 70, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Icosahedron edges
      const projected = verts.map((v) => project(v, ax, ay, cx, cy, scale));
      edges.forEach(([i, j]) => {
        const [x1, y1, z1] = projected[i];
        const [x2, y2, z2] = projected[j];
        const depthAlpha = Math.max(0.1, Math.min(0.6, 0.38 - (z1 + z2) * 0.14));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(230, 57, 70, ${depthAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });

      // Glowing vertices
      projected.forEach(([px, py, z, p]) => {
        const alpha = Math.max(0.2, Math.min(0.9, 0.55 - z * 0.25));
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1.4, 2.8 * p), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 242, 231, ${alpha.toFixed(3)})`;
        ctx.fill();
      });

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-3d-wireframe"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}

/**
 * Interactive 3D perspective card with live crimson specular sheen sweep.
 */
export function Emblem3DCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const disabled = useReducedMotionOrTouch();

  const onMove = (e) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 14;
    const rotX = (0.5 - y) * 12;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(8px)`;
    cardRef.current.style.setProperty("--sheen-x", `${(x * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty("--sheen-y", `${(y * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  };

  return (
    <div
      ref={cardRef}
      className={`emblem-3d-card ${className}`.trim()}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="emblem-3d-sheen" aria-hidden="true" />
      {children}
    </div>
  );
}

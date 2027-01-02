import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";

const FOLDER_META = {
  "new-look-designer-studio": { short: "New Look", color: "#2A211B" },
  chikaratech: { short: "ChikaraTech", color: "#162038" },
  "sol-and-root": { short: "Sol & Root", color: "#3A493A" },
  "kestrel-architecture": { short: "Kestrel", color: "#27272A" },
  "aura-heights": { short: "Aura Heights", color: "#8C1D24" }
};

export default function FolderShowcase({ variant = "home", onSelectSimilar }) {
  const { clientProjects } = STUDIO_DATA;
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const dockRef = useRef(null);
  const btnRefs = useRef([]);
  const rafRef = useRef(0);

  const count = clientProjects.length;
  const active = clientProjects[activeIdx] || clientProjects[0];
  const isLiveClient = active ? /client launch/i.test(active.badge) : false;

  const setFolderProx = (el, val) => {
    if (!el) return;
    el.style.setProperty("--prox", val.toFixed(3));
  };

  const resetProximity = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    btnRefs.current.forEach((el) => setFolderProx(el, 0));
    setHoveredIdx(-1);
  };

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 960) return;
    const clientX = e.clientX;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      let closestIdx = -1;
      let bestProx = 0;

      btnRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(clientX - center);
        // Smooth bell curve proximity across ~1.6x folder width so neighbors wave softly
        const spread = Math.max(rect.width * 1.15, 210);
        const prox = Math.exp(-(dist * dist) / (2 * (spread * 0.52) ** 2));
        setFolderProx(el, prox);
        if (prox > bestProx) {
          bestProx = prox;
          closestIdx = idx;
        }
      });

      if (closestIdx >= 0 && bestProx > 0.18) {
        setHoveredIdx(closestIdx);
        setActiveIdx(closestIdx);
      }
    });
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    resetProximity();
  };

  const goTo = (idx) => {
    const next = (idx + count) % count;
    setActiveIdx(next);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const track = dockRef.current;
    const btn = btnRefs.current[activeIdx];
    if (!track || !btn) return;
    if (window.innerWidth < 960) {
      const targetLeft = btn.offsetLeft - (track.clientWidth - btn.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeIdx]);

  if (!active) return null;

  const progressPct = ((activeIdx + 1) / count) * 100;
  const indicatorLeftPct = (activeIdx / count) * 100;
  const segmentWidthPct = 100 / count;

  return (
    <div className={`folder-showcase ${hoveredIdx >= 0 ? "is-hovering" : ""}`}>
      <div
        ref={dockRef}
        className="folder-dock"
        role="tablist"
        aria-label="Selected project folders"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {clientProjects.map((project, idx) => {
          const meta = FOLDER_META[project.id] || {
            short: project.title,
            color: "#18181b"
          };
          const isHovered = idx === hoveredIdx;
          const isActive = idx === activeIdx;

          return (
            <button
              key={project.id}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Preview ${project.title}`}
              className={`folder-item ${isActive ? "is-active" : ""} ${isHovered ? "is-hovered" : ""}`}
              style={{ "--folder-c": meta.color, "--prox": 0 }}
              onClick={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
            >
              <span className="folder-back" aria-hidden="true">
                <span className="folder-tab" />
              </span>

              <span className="folder-paper" aria-hidden="true">
                <img
                  src={project.previewImage}
                  alt=""
                  className="folder-paper-img"
                  loading="lazy"
                  decoding="async"
                />
              </span>

              <span className="folder-pocket">
                <span className="folder-num">0{idx + 1}</span>
                <span className="folder-title">{meta.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Tactile Swiss progress hairline sliding across active project */}
      <div className="folder-rail" aria-hidden="true">
        <span
          className="folder-rail-thumb"
          style={{
            width: `${segmentWidthPct}%`,
            transform: `translate3d(${(indicatorLeftPct / segmentWidthPct) * 100}%, 0, 0)`
          }}
        />
      </div>

      <div className="folder-detail" role="tabpanel" aria-live="polite">
        <div key={active.id} className="folder-detail-copy folder-detail-enter">
          <div className="folder-detail-meta">
            <span className="folder-detail-eyebrow">
              0{activeIdx + 1} / 0{count} · {isLiveClient ? "LIVE CLIENT" : "SHOWCASE"} ·{" "}
              {active.metrics[0]?.value} · {active.metrics[1]?.value}
            </span>
            <span className="folder-detail-hint">
              {progressPct === 100 ? "End of archive" : "Hover folders to preview"}
            </span>
          </div>
          <h3 className="folder-detail-title">{active.title}</h3>
          <p className="folder-detail-desc">{active.summary}</p>
        </div>

        <div className="folder-detail-actions">
          <div className="folder-nav-btns" role="group" aria-label="Switch projects">
            <button
              type="button"
              className="folder-nav-btn"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Previous project"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="folder-nav-btn"
              onClick={() => goTo(activeIdx + 1)}
              aria-label="Next project"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          <a
            href={active.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            Visit Live <ArrowUpRight size={15} />
          </a>

          {variant === "home" ? (
            <Link to="/work" className="btn btn--secondary btn--sm">
              All Case Studies
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onSelectSimilar?.(active.title)}
            >
              Build Similar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

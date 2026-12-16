import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { sponsors } from "../data/sponsors";
import "../styles/sponsorSlider.css";

export default function SponsorScroller() {
  const viewport = useRef(null);
  const near = useInView(viewport, { once: true, margin: "300px" });
  const visible = useInView(viewport);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const moving = !reduced && !paused;

  return (
    <div ref={viewport} className="ss-container">
      <div className={moving ? "ss-viewport ss-moving" : "ss-viewport"}>
        <div className="ss-track" data-offscreen={visible ? undefined : ""}>
          {(moving ? [false, true] : [false]).map((copy) => (
            <div key={String(copy)} className="ss-group" aria-hidden={copy || undefined}>
              {sponsors.map(({ name, url, logo }) => (
                <a
                  key={name}
                  className="ss-tile"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copy ? -1 : undefined}
                  aria-label={copy ? undefined : name}
                >
                  {near && <img src={logo} alt="" decoding="async" />}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      {!reduced && (
        <button
          type="button"
          className="ss-toggle"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play sponsor logos" : "Pause sponsor logos"}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M6 3v18l15-9z" : "M5 4h5v16H5zM14 4h5v16h-5z"} />
          </svg>
        </button>
      )}
    </div>
  );
}

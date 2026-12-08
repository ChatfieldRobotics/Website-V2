// Logos are imported (not in /public) so each build gives them a content-hashed
// filename: a replaced logo can't get stuck in a browser or Cloudflare cache.
import yeaLogo from "../assets/sponsors/yea.webp";
import geneHaasLogo from "../assets/sponsors/gene-haas.webp";
import frcTeesLogo from "../assets/sponsors/FRCTees.webp";
import fabworksLogo from "../assets/sponsors/fabworks.webp";
import medtronicLogo from "../assets/sponsors/medtronic.webp";
import rmfgLogo from "../assets/sponsors/rmfg.webp";

export const sponsors = [
  { name: "YEA", logo: yeaLogo, url: "https://youngengineers.us/" },
  {
    name: "Gene Haas",
    logo: geneHaasLogo,
    url: "https://www.ghaasfoundation.org/",
  },
  { name: "FRCTees", logo: frcTeesLogo, url: "https://frctees.com/" },
  {
    name: "Fabworks",
    logo: fabworksLogo,
    url: "https://www.fabworks.com/",
  },
  {
    name: "Medtronic",
    logo: medtronicLogo,
    url: "https://www.medtronic.com/",
  },
  {
    name: "RMFG",
    logo: rmfgLogo,
    url: "https://www.rmfg.com/",
  },
];

const COPIES = 6;
const SECONDS_PER_SPONSOR = 4.5;
const allSponsors = Array(COPIES).fill(sponsors).flat();

const CSS = `
.ss-viewport {
  width: 100%;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

.ss-track {
  display: flex;
  width: max-content;
  animation: ss-scroll linear infinite;
}

.ss-track:hover,
.ss-track:focus-within {
  animation-play-state: paused;
}

@keyframes ss-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% / ${COPIES})); }
}

.ss-tile {
  flex: none;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
  box-sizing: border-box;
  width: 200px;
  height: 100px;
  margin-right: 1.25rem;
  padding: 1.1rem 1.5rem;
  background: #141414;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  transition: border-color 0.2s;
}

a.ss-tile:hover {
  border-color: #B5121B;
}

a.ss-tile:focus-visible {
  outline: 2px solid #F5F5F5;
  outline-offset: 3px;
}

.ss-logo {
  display: block;
  /* Fill the tile's content box; contain centers the artwork in it */
  width: 100%;
  height: 100%;
  min-width: 0;
  object-fit: contain;
  object-position: center;
  opacity: 0.9;
  filter: brightness(0) invert(1);
}

@media (max-width: 600px) {
  .ss-tile {
    width: 160px;
    height: 80px;
    margin-right: 1rem;
    padding: 0.9rem 1.1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  /* Keep it moving (the logos would otherwise sit off-screen), just slower */
  .ss-track {
    animation-duration: calc(var(--ss-duration) * 3) !important;
  }
}
`;

export default function SponsorScroller() {
  return (
    <>
      <style>{CSS}</style>

      <div className="ss-viewport">
        <div
          className="ss-track"
          style={{
            animationDuration: `${sponsors.length * SECONDS_PER_SPONSOR}s`,
            "--ss-duration": `${sponsors.length * SECONDS_PER_SPONSOR}s`,
          }}
        >
          {allSponsors.map((sponsor, index) => {
            const dup = index >= sponsors.length;
            const className = `ss-tile${dup ? " ss-dup" : ""}`;
            const key = `${sponsor.name}-${index}`;
            const logo = (
              <img
                className="ss-logo"
                src={sponsor.logo}
                alt={dup ? "" : sponsor.name}
                draggable={false}
              />
            );

            return sponsor.url ? (
              <a
                key={key}
                className={className}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={dup || undefined}
                tabIndex={dup ? -1 : undefined}
              >
                {logo}
              </a>
            ) : (
              <div
                key={key}
                className={className}
                aria-hidden={dup || undefined}
              >
                {logo}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

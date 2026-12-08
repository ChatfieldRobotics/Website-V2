const sponsors = [
  { name: "YEA", logo: "/images/logos/yea.webp" },
  { name: "Gene Haas", logo: "/images/logos/gene-haas.webp" },
  { name: "FRCTees", logo: "/images/logos/FRCTees.webp" },
  {
    name: "Fabworks",
    logo: "/images/logos/fabworks.webp",
    url: "https://www.fabworks.com/",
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
  display: grid;
  place-items: center;
  box-sizing: border-box;
  width: 200px;
  height: 100px;
  margin-right: 1.25rem;
  padding: 1.1rem 1.5rem;
  background: #F5F5F5;
  border-radius: 0.5rem;
  transition: box-shadow 0.2s;
}

a.ss-tile:hover {
  box-shadow: 0 0 0 3px #B5121B;
}

a.ss-tile:focus-visible {
  outline: 2px solid #F5F5F5;
  outline-offset: 3px;
}

.ss-logo {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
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
  .ss-viewport {
    overflow-x: auto;
  }
  .ss-track {
    animation: none;
  }
  .ss-dup {
    display: none;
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
                loading="lazy"
                decoding="async"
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

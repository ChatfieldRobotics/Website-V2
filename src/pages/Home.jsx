import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import SponsorScroller from "../components/sponsorSlider";
import PhotoSection from "../components/PhotoSection";
import { Rise } from "../components/motion";
import "../styles/Home.css";

const HERO_BG = "/images/backgrounds/hero-9068.webp";
const HERO_BG_SM = "/images/backgrounds/hero-9068-sm.webp"; // phones/tablets
const LOGO = "/images/logos/resonance-number.webp";

const ABOUT_TEXT = [
  "Chatfield Robotics was founded in 2018 to participate in the FIRST Tech Challenge (FTC), and now competes in FIRST Robotics Competition (FRC) as Team 9068 Resonance.",
  "The team is student-run and operates out of Chatfield Senior High School, striving to prepare students for excellence in STEM through the development of industry-level skills in engineering, programming, marketing, and leadership fields.",
  "Chatfield Robotics also seeks to inspire a passion for STEM in the community via numerous community outreach programs, including cooperation with local organizations and STEM summer camps for middle school students.",
];

const STATS = [
  { value: 2, suffix: "nd", label: "Ranked in CO" },
  { value: 2, suffix: "×", label: "World Championship attendee" },
  { value: 1, suffix: "×", label: "Tournament winner, and counting" },
  { value: 7, suffix: "×", label: "Tournament competitor" },
];

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref}>
      {reduceMotion ? value : n}
      {suffix}
    </span>
  );
}

export default function Home() {
  const about = useRef(null);
  const showPhoto = useInView(about, { once: true, margin: "100px" });

  return (
    <div className="full-bleed">
      <PhotoSection priority className="hm-hero" image={HERO_BG} imageSm={HERO_BG_SM} dim={0.55}>
        <div className="hm-hero-inner">
          <Rise delay={0.1}>
            <h1 className="hm-title">
              <img
                className="hm-logo"
                src={LOGO}
                alt="Team Resonance 9068, Chatfield Robotics"
                width="560"
                height="560"
                fetchPriority="high"
              />
            </h1>
          </Rise>
          <Rise delay={0.2}>
            <div className="hm-bar" />
          </Rise>
          <Rise delay={0.3}>
            <p className="hm-tagline">
              A student-run FIRST Robotics Competition team from Chatfield Senior High School.
            </p>
          </Rise>
          <Rise delay={0.4} className="hm-actions">
            <Link className="site-btn site-btn--solid" to="/sponsorUs">
              Sponsor us
            </Link>
            <Link className="site-btn site-btn--line" to="#about">
              About the team
            </Link>
          </Rise>
        </div>
      </PhotoSection>

      <section className="hm-stats">
        <div className="hm-stats-grid">
          {STATS.map((s) => (
            <div key={s.label} className="hm-stat">
              <div className="hm-stat-num">
                <CountUp value={s.value} suffix={s.suffix} />
              </div>
              <div className="hm-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" tabIndex={-1} className="hm-about">
        <div className="hm-about-inner">
          <div>
            <h2 className="hm-h2">About Us</h2>
            <div className="hm-bar" />
            <div className="hm-about-text">
              {ABOUT_TEXT.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div ref={about} className="aspect-[4/3] rounded-xl overflow-hidden bg-[#141414]">
            {showPhoto && (
              <img
                width="1200"
                height="900"
                className="w-full"
                src="/images/backgrounds/kcmt-2026.webp"
                alt="Team 9068 with their robot"
                decoding="async"
              />
            )}
          </div>
        </div>
      </section>

      <section id="sponsors" tabIndex={-1} className="hm-sponsors">
        <h2>Proudly Supported By</h2>
        <SponsorScroller />
      </section>
    </div>
  );
}

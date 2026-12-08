import "../Main.css";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import SponsorScroller from "../components/sponsorSlider";



// Swap these for your own photos. Set one to null to turn that image off.
const HERO_IMAGE = "/images/backgrounds/kcmt-2026.jpg";
const CTA_BG = "/images/backgrounds/robot-shooting.webp";

const CONTACT_EMAIL = "chatfieldrobotics@gmail.com";
const MAIL_LINK = `mailto:${CONTACT_EMAIL}?subject=Sponsoring%20Chatfield%20Robotics`;
const PACKET_URL =
  "https://drive.google.com/uc?export=download&id=1vi9BiKUBHrFVeGXdn7kzMv4PDqfVfnyz";
const DONATE_URL = "https://buy.stripe.com/14AdR95mUbQp9ir1Vh3cc00";

const REASONS = [
  {
    title: "Real skills for students",
    text: "Our members build industry-level skills in engineering, programming, marketing, and leadership while designing, building, and competing with a robot.",
  },
  {
    title: "Student-run",
    text: "Chatfield Robotics operates out of Chatfield Senior High School and is run by its students, from the robot to the business side of the team.",
  },
  {
    title: "Community impact",
    text: "We work with local organizations and run STEM summer camps for middle school students to inspire the next generation.",
  },
];


// From the 2026-27 Sponsor Packet. Each tier includes the benefits of the tiers below it.
const TIERS = [
  {
    name: "Titanium",
    amount: "$25,000+",
    perks: ["All benefits of lower tiers", "Extra-large brand name/logo on the robot", "Special recognition on our website"],
  },
  {
    name: "Platinum",
    amount: "$10,000+",
    perks: ["All benefits of lower tiers", "Large logo print-out in our shop", "Branding at robotics school events"],
  },
  {
    name: "Gold",
    amount: "$2,500+",
    perks: [
      "Framed and signed team photo",
      "Logo on our robot, shirts, banners, and website",
      "Announced as a top sponsor at competitions",
      "Thank-you basket",
      "Robot demos at your organization's events",
      "Social media shout-out",
    ],
    featured: true,
  },
  {
    name: "Silver",
    amount: "$1,000+",
    perks: ["Framed and signed team photo", "Logo on our robot, shirts, banners, and website", "Thank-you basket", "Social media shout-out"],
  },
  {
    name: "Copper",
    amount: "$500+",
    perks: ["Framed and signed team photo", "Thank-you card signed by team leadership", "Logo on our shirts, banners, and website", "Social media shout-out"],
  },
  {
    name: "Bronze",
    amount: "$250+",
    perks: ["Thank-you card signed by team leadership", "Your name on our website", "Social media shout-out"],
  },
];

const FUND_USES = [
  { title: "Competitions", amount: "$15,550", text: "Registration for two regionals, Championships, and off-season events." },
  { title: "Robot", amount: "$8,000", text: "Mechanical stock material, electronics, and prototyping." },
  { title: "Travel scholarships", amount: "$10,000", text: "Need-based scholarships so every student can attend overnight competitions." },
  { title: "Tools, travel & outreach", amount: "$8,100", text: "Shop tools, shipping the robot to events, and media and outreach." },
];
const EIN = "45-4876549";
const SEASON_TOTAL = "$41,650";

const IN_KIND = [
  "Volunteer as a mentor, at any level of involvement",
  "Provide manufacturing services for parts we can't make",
  "Donate or discount materials for the robot",
  "Donate meals for events and long shop days",
  "Provide promotional merchandise (shirts, buttons, stickers)",
  "Donate a trailer to haul the robot to competitions",
  "Spread the word on social media or in your professional network",
];

const STEPS = [
  { n: "01", title: "Reach out", text: "Email us and tell us a little about your organization." },
  { n: "02", title: "Pick a level", text: "Choose a tier, or work with us on a custom or in-kind partnership." },
  { n: "03", title: "Join the team", text: "We add your logo and keep you updated all season long." },
];

const CSS = `

.su {
  --black: #080808;
  --red: #B5121B;
  --deep: #6E0B12;
  --silver: #BFC3C7;
  --white: #F5F5F5;
  --line: rgba(191, 195, 199, 0.16);
  --display: "Barlow Condensed", "Arial Narrow", Impact, sans-serif;
  --gutter: clamp(1.25rem, 6vw, 6rem);
  background: var(--black);
  color: var(--white);
  overflow-x: clip;
}

.su-par {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

.su-par-bg,
.su-par-dim {
  position: absolute;
  left: 0;
  right: 0;
  z-index: -1;
}

.su-par-bg {
  top: -20%;
  bottom: -20%;
  background-color: var(--black);
  background-image: var(--img);
  background-size: cover;
  background-position: center;
  will-change: transform;
}

.su-par-dim {
  top: 0;
  bottom: 0;
  background: rgba(8, 8, 8, var(--dim));
}

.su-bar {
  width: 7rem;
  height: 6px;
  background: var(--red);
  border-radius: 3px;
}

.su-h2 {
  margin: 0;
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(2.5rem, 7vw, 5rem);
  line-height: 0.95;
  text-transform: uppercase;
}

.su-btn {
  display: inline-block;
  padding: 0.85rem 1.6rem;
  border: 2px solid var(--red);
  border-radius: 0.5rem;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  transition: background 0.2s, border-color 0.2s;
}

.su-btn--solid {
  background: var(--red);
  color: var(--white);
}

.su-btn--solid:hover {
  background: var(--deep);
  border-color: var(--deep);
}

.su-btn--line {
  border-color: var(--silver);
  color: var(--white);
}

.su-btn--line:hover {
  border-color: var(--white);
  background: rgba(245, 245, 245, 0.1);
}

.su-btn:focus-visible {
  outline: 2px solid var(--white);
  outline-offset: 3px;
}

.su-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 2rem;
}

.su-top {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  max-width: 76rem;
  margin: 0 auto;
  padding: calc(var(--topbar) + 1rem) var(--gutter) clamp(4rem, 10vw, 7rem);
}

.su-kicker {
  margin: 0 0 1rem;
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  color: var(--silver);
}

.su-title {
  margin: 0;
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(3.5rem, 9.5vw, 8rem);
  line-height: 0.9;
  text-transform: uppercase;
}

.su-top .su-bar {
  margin: 1.5rem 0;
}

.su-lead {
  margin: 0;
  max-width: 34rem;
  font-size: clamp(1.1rem, 1.6vw, 1.3rem);
  line-height: 1.6;
}

.su-frame {
  aspect-ratio: 4 / 5;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
}

.su-why {
  padding: clamp(4rem, 10vw, 7rem) 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 100px;
}

.su-why-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 6vw, 5rem);
  max-width: 76rem;
  margin: 0 auto;
  padding: 0 var(--gutter);
}

.su-why-head {
  position: sticky;
  top: calc(var(--topbar) + 1rem);
  align-self: start;
}

.su-why-head .su-bar {
  margin: 1.5rem 0;
}

.su-why-head p {
  margin: 0;
  max-width: 24rem;
  color: var(--silver);
  font-size: 1.1rem;
  line-height: 1.6;
}

.su-row {
  padding: 2rem 0;
  border-top: 1px solid var(--line);
}

.su-row:first-child {
  padding-top: 0;
  border-top: 0;
}

.su-row h3 {
  margin: 0 0 0.75rem;
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(1.9rem, 3vw, 2.5rem);
  line-height: 1;
  text-transform: uppercase;
}

.su-row p {
  margin: 0;
  max-width: 38rem;
  color: var(--silver);
  font-size: 1.1rem;
  line-height: 1.7;
}

.su-cta {
  padding: clamp(5rem, 14vw, 10rem) var(--gutter);
  text-align: center;
}

.su-cta-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 46rem;
  margin: 0 auto;
}

.su-cta .su-bar {
  margin: 1.5rem 0;
}

.su-cta p {
  margin: 0;
  font-size: clamp(1.05rem, 1.5vw, 1.25rem);
  line-height: 1.65;
}

.su-cta .su-actions {
  justify-content: center;
}

.su-sponsors {
  padding: clamp(4rem, 10vw, 7rem) 0;
  border-top: 1px solid var(--line);
  text-align: center;
}

.su-sponsors .su-h2 {
  font-size: clamp(2rem, 5vw, 3.5rem);
}

.su-sponsors .su-bar {
  margin: 1.25rem auto clamp(2rem, 5vw, 3rem);
}


.su-sec {
  padding: clamp(4rem, 10vw, 7rem) var(--gutter);
  border-top: 1px solid var(--line);
}

.su-sec-head {
  max-width: 76rem;
  margin: 0 auto clamp(2rem, 5vw, 3.5rem);
}

.su-sec-head .su-bar {
  margin: 1.5rem 0;
}

.su-sec-head p {
  margin: 0;
  max-width: 40rem;
  color: var(--silver);
  font-size: 1.1rem;
  line-height: 1.6;
}

.su-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1.25rem;
  max-width: 76rem;
  margin: 0 auto;
}

.su-card {
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  background: rgba(245, 245, 245, 0.03);
}

.su-card--featured {
  border-color: var(--red);
  background: rgba(181, 18, 27, 0.1);
}

.su-card h3 {
  margin: 0;
  font-family: var(--display);
  font-weight: 800;
  font-size: 2rem;
  text-transform: uppercase;
}

.su-amount {
  margin: 0.25rem 0 1.25rem;
  font-family: var(--display);
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--red);
}

.su-card ul {
  margin: 0;
  padding-left: 1.1rem;
  color: var(--silver);
  line-height: 1.8;
}

.su-card p {
  margin: 0.5rem 0 0;
  color: var(--silver);
  line-height: 1.6;
}

.su-step-n {
  font-family: var(--display);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--red);
}

.su-note {
  max-width: 76rem;
  margin: 2rem auto 0;
  color: var(--silver);
}

.su-sub {
  margin: 0 0 0.5rem;
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(1.9rem, 3vw, 2.5rem);
  text-transform: uppercase;
}

.su-note p {
  line-height: 1.6;
}

.su-list {
  columns: 2 18rem;
  margin: 1rem 0;
  padding-left: 1.1rem;
  line-height: 1.8;
}

.su-note a {
  color: var(--white);
}

@media (max-width: 820px) {
  .su-top,
  .su-why-grid {
    grid-template-columns: 1fr;
  }

  .su-frame {
    aspect-ratio: 16 / 10;
  }

  .su-why-head {
    position: static;
  }
}
`;

function ParallaxBox({
  as: Tag = "div",
  id,
  image,
  className = "",
  shift = 12,
  dim = 0,
  children,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}%`, `${shift}%`]);

  return (
    <Tag ref={ref} id={id} className={`su-par ${className}`}>
      {image && (
        <>
          <motion.div
            aria-hidden="true"
            className="su-par-bg"
            style={{ "--img": `url("${image}")`, y: reduceMotion ? 0 : y }}
          />
          {dim > 0 && (
            <div
              aria-hidden="true"
              className="su-par-dim"
              style={{ "--dim": dim }}
            />
          )}
        </>
      )}
      {children}
    </Tag>
  );
}

function Rise({ delay = 0, className, children }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function SponsorUs() {
  const rootRef = useRef(null);


  return (
    <div
      ref={rootRef}
      className="su full-bleed"
      style={{ "--topbar": "var(--header-h)" }}
    >
      <style>{CSS}</style>

      <section className="su-top">
        <div>
          <Rise>
            <p className="su-kicker">FRC Team 9068, Resonance</p>
          </Rise>
          <Rise delay={0.1}>
            <h1 className="su-title">Sponsor Us</h1>
          </Rise>
          <Rise delay={0.2}>
            <div className="su-bar" />
          </Rise>
          <Rise delay={0.3}>
            <p className="su-lead">
              Help Chatfield students design, build, and compete, and share STEM
              with our community.
            </p>
          </Rise>
          <Rise delay={0.4} className="su-actions">
            <a className="su-btn su-btn--solid" href={MAIL_LINK}>
              Become a sponsor
            </a>
            <a className="su-btn su-btn--line" href="#why">
              Why sponsor us
            </a>
            <a
              className="su-btn su-btn--line"
              href={PACKET_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download sponsorship packet
            </a>
          </Rise>
        </div>

        <Rise delay={0.25}>
          <ParallaxBox className="su-frame" image={HERO_IMAGE} dim={0.2} />
        </Rise>
      </section>

      <section id="why" className="su-why">
        <div className="su-why-grid">
          <div className="su-why-head">
            <h2 className="su-h2">Why sponsor us</h2>
            <div className="su-bar" />
            <p>What your support means for our students and our community.</p>
          </div>
          <div>
            {REASONS.map((r) => (
              <div key={r.title} className="su-row">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tiers" className="su-sec">
        <div className="su-sec-head">
          <h2 className="su-h2">Sponsorship levels</h2>
          <div className="su-bar" />
          <p>Every level makes a difference. Here is how we thank our partners.</p>
        </div>
        <div className="su-grid">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`su-card${t.featured ? " su-card--featured" : ""}`}
            >
              <h3>{t.name}</h3>
              <p className="su-amount">{t.amount}</p>
              <ul>
                {t.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="su-note">
          <h3 className="su-sub">More ways to help</h3>
          <p>It's not just money. You can also support us by:</p>
          <ul className="su-list">
            {IN_KIND.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p>
            Have another idea? <a href={MAIL_LINK}>Email us.</a> To donate, our
            EIN is {EIN} under the Young Engineers Association (Chatfield
            Robotics Club).
          </p>
        </div>
      </section>

      <section className="su-sec">
        <div className="su-sec-head">
          <h2 className="su-h2">Where your support goes</h2>
          <div className="su-bar" />
          <p>
            Our forecasted season budget is {SEASON_TOTAL}. Chatfield Robotics
            is a 501(c)(3) non-profit, so your donation may be tax-deductible.
          </p>
        </div>
        <div className="su-grid">
          {FUND_USES.map((f) => (
            <div key={f.title} className="su-card">
              <h3>{f.title}</h3>
              <p className="su-amount">{f.amount}</p>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="su-sec">
        <div className="su-sec-head">
          <h2 className="su-h2">How it works</h2>
          <div className="su-bar" />
        </div>
        <div className="su-grid">
          {STEPS.map((s) => (
            <div key={s.n} className="su-card">
              <span className="su-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ParallaxBox
        as="section"
        id="contact"
        className="su-cta"
        image={CTA_BG}
        dim={0.72}
      >
        <div className="su-cta-inner">
          <h2 className="su-h2">Ready to partner with us?</h2>
          <div className="su-bar" />
          <p>
            Reach out and we will talk about how your support can help. Prefer
            to give directly? A donation of any size helps keep the team on the
            field.
          </p>
          <div className="su-actions">
            <a className="su-btn su-btn--solid" href={MAIL_LINK}>
              Email us
            </a>
            <a
              className="su-btn su-btn--line"
              href={PACKET_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sponsorship packet
            </a>
            <a className="su-btn su-btn--line" href={DONATE_URL} target="_blank" rel="noopener noreferrer">
              Donate
            </a>
          </div>
        </div>
      </ParallaxBox>

      <section className="su-sponsors">
        <h2 className="su-h2">Our Sponsors</h2>
        <div className="su-bar" />
        <SponsorScroller />
      </section>
    </div>
  );
}

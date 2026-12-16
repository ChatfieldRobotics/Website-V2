import { Link } from "react-router-dom";
import PhotoSection from "../components/PhotoSection";
import SponsorScroller from "../components/sponsorSlider";
import { Rise } from "../components/motion";
import { EMAIL_LINK } from "../data/links";
import "../styles/SponsorUs.css";

const HERO_IMAGE = "/images/backgrounds/kcmt-2026.webp";
const CTA_BG = "/images/backgrounds/robot-shooting.webp";

const MAIL_LINK = `${EMAIL_LINK}?subject=Sponsoring%20Chatfield%20Robotics`;
const PACKET_URL =
  "https://drive.google.com/uc?export=download&id=1vi9BiKUBHrFVeGXdn7kzMv4PDqfVfnyz";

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
    perks: [
      "All benefits of lower tiers",
      "Extra-large brand name/logo on the robot",
      "Special recognition on our website",
    ],
  },
  {
    name: "Platinum",
    amount: "$10,000+",
    perks: [
      "All benefits of lower tiers",
      "Large logo print-out in our shop",
      "Branding at robotics school events",
    ],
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
    perks: [
      "Framed and signed team photo",
      "Logo on our robot, shirts, banners, and website",
      "Thank-you basket",
      "Social media shout-out",
    ],
  },
  {
    name: "Copper",
    amount: "$500+",
    perks: [
      "Framed and signed team photo",
      "Thank-you card signed by team leadership",
      "Logo on our shirts, banners, and website",
      "Social media shout-out",
    ],
  },
  {
    name: "Bronze",
    amount: "$250+",
    perks: [
      "Thank-you card signed by team leadership",
      "Your name on our website",
      "Social media shout-out",
    ],
  },
];

const FUND_USES = [
  {
    title: "Competitions",
    amount: "$15,550",
    text: "Registration for two regionals, Championships, and off-season events.",
  },
  {
    title: "Robot",
    amount: "$8,000",
    text: "Mechanical stock material, electronics, and prototyping.",
  },
  {
    title: "Travel scholarships",
    amount: "$10,000",
    text: "Need-based scholarships so every student can attend overnight competitions.",
  },
  {
    title: "Tools, travel & outreach",
    amount: "$8,100",
    text: "Shop tools, shipping the robot to events, and media and outreach.",
  },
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
  {
    n: "02",
    title: "Pick a level",
    text: "Choose a tier, or work with us on a custom or in-kind partnership.",
  },
  {
    n: "03",
    title: "Join the team",
    text: "We add your logo and keep you updated all season long.",
  },
];

export default function SponsorUs() {
  return (
    <div className="full-bleed">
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
              Help Chatfield students design, build, and compete, and share STEM with our community.
            </p>
          </Rise>
          <Rise delay={0.4} className="su-actions">
            <a className="site-btn site-btn--solid" href={MAIL_LINK}>
              Become a sponsor
            </a>
            <Link className="site-btn site-btn--line" to="#tiers">
              Sponsorship levels
            </Link>
            <a
              className="site-btn site-btn--line"
              href={PACKET_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download sponsorship packet
            </a>
          </Rise>
        </div>

        <Rise delay={0.25}>
          <PhotoSection as="div" priority className="su-frame" image={HERO_IMAGE} dim={0.2} />
        </Rise>
      </section>

      <section id="why" tabIndex={-1} className="su-why">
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

      <section id="tiers" tabIndex={-1} className="su-sec">
        <div className="su-sec-head">
          <h2 className="su-h2">Sponsorship levels</h2>
          <div className="su-bar" />
          <p>Every level makes a difference. Here is how we thank our partners.</p>
        </div>
        <div className="su-grid">
          {TIERS.map((t) => (
            <div key={t.name} className={`su-card${t.featured ? " su-card--featured" : ""}`}>
              <h3>{t.name}</h3>
              <p className="su-amount">{t.amount}</p>
              <ul>
                {t.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a
                className="su-tier-link"
                href={`${MAIL_LINK}%20-%20${t.name}`}
                aria-label={`Email us — ${t.name}`}
              >
                Email us
              </a>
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
            Have another idea? <a href={MAIL_LINK}>Email us.</a> To donate, our EIN is {EIN} under
            the Young Engineers Association (Chatfield Robotics Club).
          </p>
        </div>
      </section>

      <section className="su-sec">
        <div className="su-sec-head">
          <h2 className="su-h2">Where your support goes</h2>
          <div className="su-bar" />
          <p>
            Our forecasted season budget is {SEASON_TOTAL}. Chatfield Robotics is a 501(c)(3)
            non-profit, so your donation may be tax-deductible.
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

      <PhotoSection as="section" id="contact" className="su-cta" image={CTA_BG} dim={0.72}>
        <div className="su-cta-inner">
          <h2 className="su-h2">Ready to partner with us?</h2>
          <div className="su-bar" />
          <p>
            Reach out and we will talk about how your support can help. Prefer to give directly? A
            donation of any size helps keep the team on the field.
          </p>
          <div className="su-actions">
            <a className="site-btn site-btn--solid" href={MAIL_LINK}>
              Email us
            </a>
            <a
              className="site-btn site-btn--line"
              href={PACKET_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sponsorship packet
            </a>
            <Link className="site-btn site-btn--line" to="/donate">
              Donate
            </Link>
          </div>
        </div>
      </PhotoSection>

      <section className="su-sponsors">
        <h2 className="su-h2">Our Sponsors</h2>
        <div className="su-bar" />
        <SponsorScroller />
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Rise } from "../components/motion";
import { DONATE_URL } from "../data/links";

export default function Donate() {
  return (
    <section className="max-w-3xl mx-auto px-5 py-10 sm:px-6 sm:py-16 text-[#F5F5F5]">
      <Rise as="h1" className="page-title">
        Support Resonance
      </Rise>
      <Rise delay={0.1} className="w-28 h-1.5 bg-[#B5121B] rounded my-6" />
      <Rise as="p" delay={0.2} className="text-lg leading-relaxed text-[#BFC3C7]">
        Team 9068 is student-run and funded by our community. Every donation goes toward robot
        parts, competition registration, travel, and our STEM outreach programs.
      </Rise>
      <Rise delay={0.3} className="flex flex-wrap gap-4 mt-8">
        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="site-btn site-btn--solid"
        >
          Donate now
        </a>
        <Link to="/sponsorUs" className="site-btn site-btn--line">
          Become a sponsor
        </Link>
      </Rise>
    </section>
  );
}

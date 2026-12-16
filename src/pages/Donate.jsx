import { Link } from "react-router-dom";
import { Rise } from "../components/motion";

const DONATE_URL = "https://buy.stripe.com/14AdR95mUbQp9ir1Vh3cc00";

export default function Donate() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16 text-[#F5F5F5]">
      <Rise as="h1" className="text-5xl font-extrabold uppercase">
        Support Resonance
      </Rise>
      <Rise delay={0.1} className="w-28 h-1.5 bg-[#B5121B] rounded my-6" />
      <Rise as="p" delay={0.2} className="text-lg leading-relaxed text-[#BFC3C7]">
        Team 9068 is student-run and funded by our community. Every donation
        goes toward robot parts, competition registration, travel, and our STEM
        outreach programs.
      </Rise>
      <Rise delay={0.3} className="flex flex-wrap gap-4 mt-8">
        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-[#B5121B] hover:bg-[#6E0B12] font-bold"
        >
          Donate now
        </a>
        <Link
          to="/sponsorUs"
          className="px-6 py-3 rounded-full border-2 border-[#BFC3C7] hover:border-white font-bold"
        >
          Become a sponsor
        </Link>
      </Rise>
    </section>
  );
}

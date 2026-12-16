import { CAMP_URL, SCOUT_URL } from "../data/links";
import { Rise } from "../components/motion";

const PROGRAMS = [
  {
    title: "Summer Camp",
    text: "Hands-on STEM summer camps for middle school students, run by our team members.",
    href: CAMP_URL,
    cta: "Register",
  },
  {
    title: "Scouting",
    text: "Our scouting app for collecting and analyzing match data at competitions.",
    href: SCOUT_URL,
    cta: "Open scouting",
  },
];

export default function Programs() {
  return (
    <section className="max-w-5xl mx-auto px-5 py-10 sm:px-6 sm:py-16 text-[#F5F5F5]">
      <Rise as="h1" className="page-title">
        Programs
      </Rise>
      <Rise delay={0.1} className="w-28 h-1.5 bg-[#B5121B] rounded my-6" />
      <div className="grid gap-6 sm:grid-cols-2">
        {PROGRAMS.map((p, i) => (
          <Rise
            as="article"
            delay={0.2 + i * 0.1}
            key={p.title}
            className="bg-[#141414] border border-[#6E0B12] rounded-xl p-6 flex flex-col"
          >
            <h2 className="text-2xl font-bold">{p.title}</h2>
            <p className="text-[#BFC3C7] mt-3 flex-grow">{p.text}</p>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 self-start site-btn site-btn--solid"
            >
              {p.cta}
            </a>
          </Rise>
        ))}
      </div>
    </section>
  );
}

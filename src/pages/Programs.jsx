import { Rise } from "../components/motion";

const PROGRAMS = [
  {
    title: "Summer Camp",
    text: "Hands-on STEM summer camps for middle school students, run by our team members.",
    href: "https://book.stripe.com/4gM3cvg1yf2B1PZ9nJ3cc01",
    cta: "Register",
  },
  {
    title: "Scouting",
    text: "Our scouting app for collecting and analyzing match data at competitions.",
    href: "https://scout.bergsmaservers.win",
    cta: "Open scouting",
  },
];

export default function Programs() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 text-[#F5F5F5]">
      <Rise as="h1" className="text-5xl font-extrabold uppercase">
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
              className="mt-6 self-start px-5 py-2 rounded-full bg-[#B5121B] hover:bg-[#6E0B12] font-bold"
            >
              {p.cta}
            </a>
          </Rise>
        ))}
      </div>
    </section>
  );
}

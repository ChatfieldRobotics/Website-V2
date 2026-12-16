import { Link } from "react-router-dom";
import { sponsors } from "../data/sponsors";
import { Rise } from "../components/motion";

export default function Sponsors() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 text-[#F5F5F5]">
      <Rise as="h1" className="text-5xl font-extrabold uppercase">
        Current Sponsors
      </Rise>
      <Rise delay={0.1} className="w-28 h-1.5 bg-[#B5121B] rounded my-6" />
      <Rise as="p" delay={0.2} className="text-lg leading-relaxed text-[#BFC3C7]">
        Team 9068 wouldn&apos;t be on the field without the businesses and
        organizations that support us. Thank you!
      </Rise>

      <div className="grid gap-6 mt-10 grid-cols-2 md:grid-cols-3">
        {sponsors.map((s, i) => {
          const tile = (
            <div className="h-44 flex items-center justify-center p-8 rounded-xl bg-[#141414] border border-[#2a2a2a] transition-colors group-hover:border-[#B5121B]">
              <img
                src={s.logo}
                alt={s.name}
                loading="lazy"
                className="max-w-full max-h-24 w-auto object-contain opacity-90 [filter:brightness(0)_invert(1)]"
              />
            </div>
          );
          const delay = 0.3 + i * 0.06;
          return s.url ? (
            <Rise
              as="a"
              delay={delay}
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              {tile}
            </Rise>
          ) : (
            <Rise delay={delay} key={s.name} className="group">
              {tile}
            </Rise>
          );
        })}
      </div>

      <Rise delay={0.3 + sponsors.length * 0.06} className="flex flex-wrap gap-4 mt-12">
        <Link
          to="/sponsorUs"
          className="px-6 py-3 rounded-full bg-[#B5121B] hover:bg-[#6E0B12] font-bold"
        >
          Become a sponsor
        </Link>
      </Rise>
    </section>
  );
}

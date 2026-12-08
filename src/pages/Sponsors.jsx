import { Link } from "react-router-dom";
import { sponsors } from "../components/sponsorSlider";

export default function Sponsors() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 text-[#F5F5F5]">
      <h1 className="text-5xl font-extrabold uppercase">Current Sponsors</h1>
      <div className="w-28 h-1.5 bg-[#B5121B] rounded my-6" />
      <p className="text-lg leading-relaxed text-[#BFC3C7]">
        Team 9068 wouldn&apos;t be on the field without the businesses and
        organizations that support us. Thank you!
      </p>

      <div className="grid gap-6 mt-10 grid-cols-2 md:grid-cols-3">
        {sponsors.map((s) => {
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
          return s.url ? (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              {tile}
            </a>
          ) : (
            <div key={s.name} className="group">
              {tile}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-4 mt-12">
        <Link
          to="/sponsorUs"
          className="px-6 py-3 rounded-full bg-[#B5121B] hover:bg-[#6E0B12] font-bold"
        >
          Become a sponsor
        </Link>
      </div>
    </section>
  );
}

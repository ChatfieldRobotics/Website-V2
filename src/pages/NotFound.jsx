import { Link } from "react-router-dom";
import "../Main.css";
import { Rise } from "../components/motion";

export default function NotFound() {
  return (
    <section className="site-footer px-4 py-16">
      <Rise className="footer-panel text-center">
        <div className="footer-head">
          <div className="footer-rule"></div>
          <h1 className="footer-title">
            <span>PAGE</span>
            <span className="footer-accent">NOT FOUND</span>
          </h1>
          <div className="footer-rule"></div>
        </div>
        <p className="text-7xl font-extrabold tracking-widest text-[#F5F5F5]">
          4<span className="footer-accent">0</span>4
        </p>
        <p className="mt-4 text-[#BFC3C7]">
          That page doesn't exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="nav-pill nav-pill--filled">
            Back home
          </Link>
          <Link to="/sponsorUs" className="nav-pill">
            Sponsor Us
          </Link>
        </div>
      </Rise>
    </section>
  );
}

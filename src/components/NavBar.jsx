import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logos/Resonance.webp";
import { CAMP_URL, SCOUT_URL } from "../data/links";

const menus = {
  Programs: [
    ["All Programs", "/programs"],
    ["Summer Camp", CAMP_URL],
    ["Scouting", SCOUT_URL],
  ],
  Sponsors: [
    ["Current Sponsors", "/sponsors"],
    ["Sponsor Us", "/sponsorUs"],
  ],
  Media: [
    ["2026 Season", "/season2026"],
    ["2025 Season", "/season2025"],
  ],
};

function MenuLinks({ name, close }) {
  return menus[name].map(([label, url]) =>
    url.startsWith("/") ? (
      <NavLink key={url} to={url} className="nav-menu-link" onClick={close}>
        {label}
      </NavLink>
    ) : (
      <a
        key={url}
        href={url}
        className="nav-menu-link"
        onClick={close}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    ),
  );
}

export default function NavBar() {
  const [open, setOpen] = useState(null);
  const nav = useRef(null);
  const trigger = useRef(null);
  const location = useLocation();

  const close = () => setOpen(null);
  const toggle = (name, event) => {
    trigger.current = event.currentTarget;
    setOpen(open === name ? null : name);
  };

  useEffect(() => setOpen(null), [location.key]);

  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!nav.current.contains(event.target)) setOpen(null);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(null);
        trigger.current?.focus();
      }
    };
    const breakpoint = window.matchMedia("(max-width: 960px)");
    const reset = () => setOpen(null);
    breakpoint.addEventListener("change", reset);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      breakpoint.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const dropdown = (name) => (
    <div className="nav-dropdown">
      <button
        type="button"
        className="nav-pill"
        aria-expanded={open === name}
        onClick={(event) => toggle(name, event)}
      >
        {name}{" "}
        <span aria-hidden="true" className="nav-caret">
          ▾
        </span>
      </button>
      {open === name && (
        <div className="nav-menu">
          <div className="nav-menu-panel">
            <MenuLinks name={name} close={close} />
          </div>
        </div>
      )}
    </div>
  );

  const donate = (
    <NavLink to="/donate" className="nav-pill nav-pill--filled" onClick={close}>
      Donate
    </NavLink>
  );

  return (
    <header className="site-header">
      <nav ref={nav} aria-label="Main navigation">
        <div className="nav-row">
          <div className="nav-side">
            {dropdown("Programs")}
            {dropdown("Sponsors")}
          </div>
          <Link to="/" className="nav-brand-link" onClick={close}>
            <img
              src={logo}
              alt="Team Resonance 9068 home"
              className="nav-logo"
              width="795"
              height="200"
            />
          </Link>
          <div className="nav-side">
            {dropdown("Media")}
            {donate}
          </div>
          <button
            type="button"
            className="nav-burger"
            aria-label="Menu"
            aria-expanded={open === "mobile"}
            onClick={(event) => toggle("mobile", event)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        {open === "mobile" && (
          <div className="nav-mobile">
            <NavLink to="/" end onClick={close}>
              Home
            </NavLink>
            {Object.keys(menus).map((name) => (
              <div key={name}>
                <p className="nav-mobile-label">{name}</p>
                <MenuLinks name={name} close={close} />
              </div>
            ))}
            {donate}
          </div>
        )}
      </nav>
    </header>
  );
}

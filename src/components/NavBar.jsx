// src/components/NavBar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import logo from "../assets/logos/Resonance.webp";
import "../Main.css";

// Same spring as the homepage rows: stiff, slightly under-damped
const SPRING = { type: "spring", stiffness: 300, damping: 14, mass: 0.5 };

const CLOSED = "inset(0% 0% 100% 0% round 0.75rem)";
const OPEN = "inset(0% 0% 0% 0% round 0.75rem)";

const DROPDOWN = {
  hidden: { y: -12 },
  show: { y: 0, transition: SPRING },
  exit: { y: -12, transition: { duration: 0.18, ease: "easeIn" } },
};

const WIPE = {
  hidden: { clipPath: CLOSED },
  show: {
    clipPath: OPEN,
    transition: { ...SPRING, staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: { clipPath: CLOSED, transition: { duration: 0.18, ease: "easeIn" } },
};

const ITEM = {
  hidden: { x: 40, opacity: 0 },
  show: { x: 0, opacity: 1, transition: SPRING },
};

const CSS = `
header.site-header {
  padding-left: clamp(1rem, 4vw, 2.5rem);
  padding-right: clamp(1rem, 4vw, 2.5rem);
}

.site-header .nav-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  column-gap: clamp(1rem, 3vw, 2.5rem);
  width: 100%;
  max-width: 80rem;
  margin: 0 auto;
}

.site-header .nav-row .nav-brand {
  display: flex;
  justify-content: center;
  width: auto;
  margin: 0;
  padding: 0;
}

.site-header .nav-row .nav-side {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
}

/* Spread each side's buttons evenly across its half of the bar */
.site-header .nav-row .nav-side--left,
.site-header .nav-row .nav-side--right {
  justify-content: space-evenly;
}

/* Bar height: vertical padding + logo size, no extra space under the logo */
header.site-header {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.site-header .nav-row .nav-brand {
  margin-bottom: 0;
}

.site-header .nav-logo {
  height: 5rem;
}

.site-header .nav-pill {
  padding: 0.75rem 1.4rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  line-height: 1.2;
  white-space: nowrap;
}

.site-header .nav-menu-link {
  white-space: nowrap;
}

.site-header .nav-burger,
.site-header .nav-mobile {
  display: none;
}

@media (max-width: 820px) {
  .site-header .nav-row {
    display: flex;
    justify-content: space-between;
  }

  .site-header .nav-row .nav-side {
    display: none;
  }

  .site-header .nav-row .nav-brand {
    justify-content: flex-start;
  }

  .site-header .nav-logo {
    height: 2.75rem;
  }

  .site-header .nav-burger {
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0 0.6rem;
    background: transparent;
    border: 1px solid var(--red-dark);
    border-radius: 0.5rem;
    cursor: pointer;
  }

  .site-header .nav-burger span {
    display: block;
    height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: transform 0.2s, opacity 0.2s;
  }

  .site-header .nav-burger[aria-expanded="true"] span:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }
  .site-header .nav-burger[aria-expanded="true"] span:nth-child(2) {
    opacity: 0;
  }
  .site-header .nav-burger[aria-expanded="true"] span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  .site-header .nav-mobile {
    display: block;
    overflow-x: hidden;
    overflow-y: auto;
    /* Never taller than the screen: scroll inside the menu on short phones */
    max-height: calc(100svh - var(--header-h, 4.5rem) - 1rem);
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    max-width: 80rem;
    margin: 0 auto;
  }

  .site-header .nav-mobile ul {
    list-style: none;
    margin: 0;
    padding: 0.75rem 0 0.25rem;
  }

  .site-header .nav-mobile-label {
    padding: 0.75rem 0.25rem 0.25rem;
    color: var(--red);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .site-header .nav-mobile a {
    display: block;
    min-height: 2.75rem;
    padding: 0.65rem 0.25rem;
    color: var(--text);
    font-size: 1.1rem;
    font-weight: 600;
    text-decoration: none;
    border-bottom: 1px solid rgba(110, 11, 18, 0.35);
  }

  .site-header .nav-mobile a.active {
    color: var(--red);
  }

  .site-header .nav-mobile a.nav-pill--filled {
    margin-top: 1rem;
    border: 0;
    border-radius: 999px;
    text-align: center;
  }
}
`;

export default function NavBar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  // Close dropdowns clicking outside the navbar
  useEffect(() => {
    const handleDocClick = (e) => {
      const el = navRef.current;
      if (!el) return;
      if (!el.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleDocClick);
    return () => document.removeEventListener("mousedown", handleDocClick);
  }, []);

  // Publish the header's real height so pages can offset by exactly that much
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    // Leave the open mobile menu out: it overlays the page, so counting it
    // would push every page down (and feed back into the menu's max-height).
    const set = () => {
      const menu = el.querySelector(".nav-mobile");
      const h = el.offsetHeight - (menu ? menu.offsetHeight : 0);
      document.documentElement.style.setProperty("--header-h", `${h}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Close dropdowns on route change and on Escape
  const location = useLocation();
  useEffect(() => setOpenDropdown(null), [location.pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpenDropdown(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const programsOpen = openDropdown === "programs";
  const mobileOpen = openDropdown === "mobile";
  const mediaOpen = openDropdown === "media";
  const sponsorsOpen = openDropdown === "sponsors";
  const close = () => setOpenDropdown(null);

  return (
    <>
      <style>{CSS}</style>

      <header ref={navRef} className="site-header" aria-label="Main navigation">
        <MotionConfig reducedMotion="user">
          <nav className="nav-row">
            <div className="nav-side nav-side--left">
              {/* Programs Dropdown */}
              <div className="nav-dropdown">
                <button
                  type="button"
                  onClick={() => toggleDropdown("programs")}
                  className="nav-pill"
                  aria-expanded={programsOpen}
                  aria-haspopup="true"
                >
                  Programs{" "}
                  <motion.span
                    animate={{ rotate: programsOpen ? 180 : 0 }}
                    transition={SPRING}
                    className="nav-caret"
                  >
                    ▾
                  </motion.span>
                </button>

                <AnimatePresence>
                  {programsOpen && (
                    <motion.div
                      variants={DROPDOWN}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      style={{ x: "-50%" }}
                      className="nav-menu"
                    >
                      <motion.div variants={WIPE} className="nav-menu-panel">
                        <motion.div variants={ITEM} className="nav-menu-item">
                          <Link
                            to="/programs"
                            className="nav-menu-link"
                            onClick={close}
                          >
                            All Programs
                          </Link>
                        </motion.div>
                        <motion.div variants={ITEM} className="nav-menu-item">
                          <a
                            href="https://book.stripe.com/4gM3cvg1yf2B1PZ9nJ3cc01"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-menu-link"
                          >
                            Summer Camp
                          </a>
                        </motion.div>
                        <motion.div variants={ITEM} className="nav-menu-item">
                          <a
                            href="https://scout.chatfieldrobotics.org"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-menu-link"
                          >
                            Scouting
                          </a>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sponsors Dropdown */}
              <div className="nav-dropdown">
                <button
                  type="button"
                  onClick={() => toggleDropdown("sponsors")}
                  className="nav-pill"
                  aria-expanded={sponsorsOpen}
                  aria-haspopup="true"
                >
                  Sponsors{" "}
                  <motion.span
                    animate={{ rotate: sponsorsOpen ? 180 : 0 }}
                    transition={SPRING}
                    className="nav-caret"
                  >
                    ▾
                  </motion.span>
                </button>

                <AnimatePresence>
                  {sponsorsOpen && (
                    <motion.div
                      variants={DROPDOWN}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      style={{ x: "-50%" }}
                      className="nav-menu"
                    >
                      <motion.div variants={WIPE} className="nav-menu-panel">
                        <motion.div variants={ITEM} className="nav-menu-item">
                          <NavLink
                            to="/sponsors"
                            className="nav-menu-link"
                            onClick={close}
                          >
                            Current Sponsors
                          </NavLink>
                        </motion.div>
                        <motion.div variants={ITEM} className="nav-menu-item">
                          <NavLink
                            to="/sponsorUs"
                            className="nav-menu-link"
                            onClick={close}
                          >
                            Sponsor Us
                          </NavLink>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="nav-brand">
              <Link to="/" className="nav-brand-link">
                <img
                  src={logo}
                  alt="Team Resonance 9068 home"
                  className="nav-logo"
                  width="795"
                  height="200"
                />
              </Link>
            </div>

            <div className="nav-side nav-side--right">
              {/* Media Dropdown */}
              <div className="nav-dropdown">
                <button
                  type="button"
                  onClick={() => toggleDropdown("media")}
                  className="nav-pill"
                  aria-expanded={mediaOpen}
                  aria-haspopup="true"
                >
                  Media{" "}
                  <motion.span
                    animate={{ rotate: mediaOpen ? 180 : 0 }}
                    transition={SPRING}
                    className="nav-caret"
                  >
                    ▾
                  </motion.span>
                </button>

                <AnimatePresence>
                  {mediaOpen && (
                    <motion.div
                      variants={DROPDOWN}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      style={{ x: "-50%" }}
                      className="nav-menu"
                    >
                      <motion.div variants={WIPE} className="nav-menu-panel">
                        {["2026", "2025"].map((yr) => (
                          <motion.div
                            key={yr}
                            variants={ITEM}
                            className="nav-menu-item"
                          >
                            <NavLink
                              to={`/season${yr}`}
                              className="nav-menu-link"
                              onClick={close}
                            >
                              {yr} Season
                            </NavLink>
                          </motion.div>
                        ))}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Donate: filled so it reads as the main action */}
              <a
                href="https://buy.stripe.com/14AdR95mUbQp9ir1Vh3cc00"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-pill nav-pill--filled"
              >
                Donate
              </a>
            </div>
            <button
              type="button"
              className="nav-burger"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              aria-controls="nav-mobile"
              onClick={() => toggleDropdown("mobile")}
            >
              <span />
              <span />
              <span />
            </button>
          </nav>

          <AnimatePresence initial={false}>
            {mobileOpen && (
              <motion.div
                id="nav-mobile"
                className="nav-mobile"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <ul>
                  <li>
                    <NavLink to="/" end onClick={close}>
                      Home
                    </NavLink>
                  </li>
                  <li className="nav-mobile-label">Sponsors</li>
                  <li>
                    <NavLink to="/sponsors" onClick={close}>
                      Current Sponsors
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/sponsorUs" onClick={close}>
                      Sponsor Us
                    </NavLink>
                  </li>
                  <li className="nav-mobile-label">Programs</li>
                  <li>
                    <NavLink to="/programs" onClick={close}>
                      All Programs
                    </NavLink>
                  </li>
                  <li>
                    <a
                      href="https://book.stripe.com/4gM3cvg1yf2B1PZ9nJ3cc01"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Summer Camp
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://scout.bergsmaservers.win"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Scouting
                    </a>
                  </li>
                  <li className="nav-mobile-label">Media</li>
                  <li>
                    <NavLink to="/season2026" onClick={close}>
                      2026 Season
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/season2025" onClick={close}>
                      2025 Season
                    </NavLink>
                  </li>
                  <li>
                    <a
                      href="https://buy.stripe.com/14AdR95mUbQp9ir1Vh3cc00"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-pill nav-pill--filled"
                    >
                      Donate
                    </a>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </MotionConfig>
      </header>
    </>
  );
}

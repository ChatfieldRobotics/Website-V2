import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import NavBar from "/src/components/NavBar";
import Footer from "/src/components/Footer";
import PasswordGate from "./components/PasswordGate";
import { PageSkeleton } from "./components/motion";
import Home from "./pages/Home";
const Programs = lazy(() => import("./pages/Programs"));
const Donate = lazy(() => import("./pages/Donate"));
const SeasonImages = lazy(() => import("./pages/SeasonImages"));
const SponsorUs = lazy(() => import("./pages/SponsorUs"));
const Sponsors = lazy(() => import("./pages/Sponsors"));
const NotFound = lazy(() => import("./pages/NotFound"));

const SITE = "Team Resonance 9068 | Chatfield Robotics";
const TITLES = {
  "/": SITE,
  "/programs": "Programs",
  "/donate": "Donate",
  "/sponsorUs": "Sponsor Us",
  "/sponsors": "Current Sponsors",
  "/season2025": "2025 Season Photos",
  "/season2026": "2026 Season Photos",
};

// Mount inside Suspense so a direct link can find its target on a lazy page.
function PagePosition() {
  const { hash, key } = useLocation();

  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    const main = document.getElementById("main");
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      if (key !== "default" && !main.contains(document.activeElement))
        main.focus({ preventScroll: true });
    }
  }, [hash, key]);

  return null;
}

export default function App() {
  const location = useLocation();

  // Name each page in the browser tab / history / bookmarks
  useEffect(() => {
    const t = TITLES[location.pathname];
    document.title = t === SITE ? SITE : `${t ?? "Page Not Found"} | Team Resonance 9068`;
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100svh] flex flex-col">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <NavBar />
        <main id="main" tabIndex={-1} className="site-main flex-grow">
          <Suspense key={location.pathname} fallback={<PageSkeleton />}>
            <PagePosition />
            <Routes>
              <Route
                path="/season2025"
                element={
                  <PasswordGate>
                    <SeasonImages season="2025" />
                  </PasswordGate>
                }
              />
              <Route
                path="/season2026"
                element={
                  <PasswordGate>
                    <SeasonImages season="2026" />
                  </PasswordGate>
                }
              />
              <Route path="/" element={<Home />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/summerCamp" element={<Navigate to="/programs" replace />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/sponsorUs" element={<SponsorUs />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

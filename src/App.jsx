import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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

export default function App() {
  const location = useLocation();

  // Start each new page at the top (hash links handle their own scrolling)
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // Name each page in the browser tab / history / bookmarks
  useEffect(() => {
    const t = TITLES[location.pathname];
    document.title =
      t === SITE ? SITE : `${t ?? "Page Not Found"} | Team Resonance 9068`;
  }, [location.pathname]);

  return (
    <div className="min-h-[100svh] flex flex-col">
      <NavBar />
      <main className="site-main flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Suspense fallback={<PageSkeleton />}>
            <Routes location={location} key={location.pathname}>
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
              <Route
                path="/summerCamp"
                element={<Navigate to="/programs" replace />}
              />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/sponsorUs" element={<SponsorUs />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

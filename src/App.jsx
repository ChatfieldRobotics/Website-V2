import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import NavBar from "/src/components/NavBar";
import Footer from "/src/components/Footer";
import PasswordGate from "./components/PasswordGate";
import Home from "./pages/Home";
const Programs = lazy(() => import("./pages/Programs"));
const Donate = lazy(() => import("./pages/Donate"));
const SeasonImages = lazy(() => import("./pages/SeasonImages"));
const SponsorUs = lazy(() => import("./pages/SponsorUs"));
const Sponsors = lazy(() => import("./pages/Sponsors"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Test = lazy(() => import("./pages/test"));

export default function App() {
  const location = useLocation();

  // Start each new page at the top (hash links handle their own scrolling)
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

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
            <Suspense fallback={null}>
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
              <Route path="/test" element={<Test />} />
            </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import NavBar from "/src/components/NavBar";
import Footer from "/src/components/Footer";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Donate from "./pages/Donate";
import SeasonImages from "./pages/SeasonImages";
import SponsorUs from "./pages/SponsorUs";
import NotFound from "./pages/NotFound";
import Test from "./pages/test";

export default function App() {
  const location = useLocation();

  // Start each new page at the top (hash links handle their own scrolling)
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col">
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
            <Routes location={location} key={location.pathname}>
              <Route
                path="/season2025"
                element={<SeasonImages season="2025" />}
              />
              <Route
                path="/season2026"
                element={<SeasonImages season="2026" />}
              />
              <Route path="/" element={<Home />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/donate" element={<Donate />} />
              <Route
                path="/summerCamp"
                element={<Navigate to="/programs" replace />}
              />
              <Route path="/sponsorUs" element={<SponsorUs />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/test" element={<Test />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

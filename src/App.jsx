import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Footer, WhatsAppFloat } from "./components/FaqAndFooter.jsx";
import HarringtonAssistant from "./components/HarringtonAssistant.jsx";
import { ScrollProgressBar } from "./components/MotionPrimitives.jsx";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";

const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.jsx"));
const ServicesPage = lazy(() => import("./pages/ServicesPage.jsx"));
const WorkPage = lazy(() => import("./pages/WorkPage.jsx"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    const saved = window.localStorage.getItem("hs_theme_v4");
    return saved === "dark" ? "dark" : "light";
  });

  const [scope, setScope] = useState({
    projectType: "Business Website",
    packageName: "Business Growth Suite",
    timeline: "Standard (2–4 Weeks)"
  });

  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("hs_theme_v4", theme);
  }, [theme]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const notify = (msg) => {
    setToastMsg(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(""), 2600);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      notify(next === "light" ? "Switched to White & Teal Theme" : "Switched to Deep Teal Dark Theme");
      return next;
    });
  };

  const handleSelectPackage = (pkg) => {
    setScope((prev) => ({
      ...prev,
      packageName: pkg.name,
      projectType: pkg.projectType
    }));
    navigate("/contact");
    notify(`Selected: ${pkg.name}`);
  };

  const handleSelectSimilar = (projectTitle) => {
    setScope((prev) => ({
      ...prev,
      packageName: "Business Growth Suite",
      projectType: "E-Commerce / Booking Site"
    }));
    navigate("/contact");
    notify(
      projectTitle
        ? `Pre-selected Growth Suite (inspired by ${projectTitle})`
        : "Pre-selected Growth Suite in Scope Builder"
    );
  };

  return (
    <>
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="top">
        <Suspense fallback={null}>
          <Routes>
          <Route
            path="/"
            element={<HomePage onSelectPackage={handleSelectPackage} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/services"
            element={<ServicesPage onSelectPackage={handleSelectPackage} />}
          />
          <Route
            path="/work"
            element={<WorkPage onSelectSimilar={handleSelectSimilar} />}
          />
          <Route
            path="/contact"
            element={<ContactPage scope={scope} setScope={setScope} onNotify={notify} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
      <HarringtonAssistant />
      <div className={`toast ${toastMsg ? "is-visible" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}

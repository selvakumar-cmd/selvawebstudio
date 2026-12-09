import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Footer, WhatsAppFloat } from "./components/FaqAndFooter.jsx";
import Navbar from "./components/Navbar.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import WorkPage from "./pages/WorkPage.jsx";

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
    const saved = window.localStorage.getItem("sws_theme");
    return saved === "light" ? "light" : "dark";
  });

  const [currency, setCurrency] = useState(() => {
    const saved = window.localStorage.getItem("sws_currency");
    if (saved === "INR" || saved === "USD") return saved;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      return tz.includes("Kolkata") || tz.includes("Calcutta") ? "INR" : "USD";
    } catch {
      return "USD";
    }
  });

  const handleCurrencyChange = (nextCurrency) => {
    setCurrency(nextCurrency);
    window.localStorage.setItem("sws_currency", nextCurrency);
  };

  const [scope, setScope] = useState({
    projectType: "Business Website",
    packageName: "Business Growth Suite",
    timeline: "Standard (2–4 Weeks)"
  });

  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("sws_theme", theme);
  }, [theme]);

  const notify = (msg) => {
    setToastMsg(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(""), 2600);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      notify(next === "light" ? "Switched to Light Studio Theme" : "Switched to Obsidian Dark Theme");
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
      <ScrollToTop />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="top">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onSelectPackage={handleSelectPackage}
                currency={currency}
                onChangeCurrency={handleCurrencyChange}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/services"
            element={
              <ServicesPage
                onSelectPackage={handleSelectPackage}
                currency={currency}
                onChangeCurrency={handleCurrencyChange}
              />
            }
          />
          <Route
            path="/work"
            element={<WorkPage onSelectSimilar={handleSelectSimilar} />}
          />
          <Route
            path="/contact"
            element={
              <ContactPage
                scope={scope}
                setScope={setScope}
                onNotify={notify}
                currency={currency}
                onChangeCurrency={handleCurrencyChange}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <div className={`toast ${toastMsg ? "is-visible" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}

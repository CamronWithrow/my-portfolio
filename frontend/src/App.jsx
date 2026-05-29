import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import Publications from "@/pages/Publications";
import Resume from "@/pages/Resume";
import Contact from "@/pages/Contact";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

function Analytics() {
  const location = useLocation();
  useEffect(() => {
    fetch(`${API_URL}/analytics/pageview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: location.pathname, referrer: document.referrer || null }),
    }).catch(() => {});
  }, [location.pathname]);
  return null;
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Analytics />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Head } from "./components/Head";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ContactPage } from "./pages/ContactPage";
import { PhotoSeriesPage, PhotographyPage } from "./pages/PhotographyPage";
import { ServicesPage } from "./pages/ServicesPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import BrandBookPage from "./pages/BrandBookPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { hasPhotography } from "./data/photography";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppContent() {
  const { pathname } = useLocation();
  // The photography pages have their own black look: no glow, site header or footer.
  const isPhotography = hasPhotography && /^\/photography(\/|$)/.test(pathname);

  return (
    <div className="min-h-screen relative overflow-x-clip">
      {/* Ambient glow orbs - Solar Amber radial glows */}
      {!isPhotography && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/8 blur-[120px] motion-safe:animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] motion-safe:animate-pulse" style={{ animationDuration: '12s' }} />
          <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] rounded-full bg-secondary/4 blur-[140px] motion-safe:animate-pulse" style={{ animationDuration: '10s' }} />
        </div>
      )}

      <div className="relative z-10">
        <Head />
        {!isPhotography && <Header />}
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/photography" element={<PhotographyPage />} />
          <Route path="/photography/:slug" element={<PhotoSeriesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cv" element={<Navigate to="/about#cv" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/brand-book" element={<BrandBookPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Routes>
        {!isPhotography && <Footer />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

import { Home, Briefcase, Layers, Mail, Route as RouteIcon, Package } from 'lucide-react';
import { NavBar } from '@/components/ui/tubelight-navbar';
import { Footer } from '@/components/ui/footer-section';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Galaxy from '@/components/ui/galaxy';
import HomePage from '@/pages/Home';
import AboutPage from '@/pages/About';
import PrivacyPage from '@/pages/Privacy';
import TermsPage from '@/pages/Terms';
import FAQPage from '@/pages/FAQ';
import BlogPage from '@/pages/Blog';
import ReferencesPage from '@/pages/References';
import VacanciesPage from '@/pages/Vacancies';
import HelpPage from '@/pages/Help';
import './index.css';

const navItems = [
  { name: 'Home', url: '/#home', icon: Home },
  { name: 'Diensten', url: '/#diensten', icon: Layers },
  { name: 'Werkwijze', url: '/#werkwijze', icon: RouteIcon },
  { name: 'Pakketten', url: '/#pakketten', icon: Package },
  { name: 'Contact', url: '/#contact', icon: Mail }
];

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = '';
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="dark min-h-screen bg-neutral-950 text-foreground selection:bg-white/20 overflow-x-hidden relative">
        {/* Fixed particle background — covers the entire site */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Galaxy
            density={1.5}
            starSpeed={0.3}
            speed={0.6}
            glowIntensity={0.25}
            twinkleIntensity={0.4}
            saturation={0.6}
            hueShift={200}
            rotationSpeed={0.03}
            mouseRepulsion={false}
            mouseInteraction={true}
            transparent={true}
          />
        </div>
        <NavBar items={navItems} />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/referenties" element={<ReferencesPage />} />
          <Route path="/vacatures" element={<VacanciesPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Routes>

        <div className="z-10 relative mt-12">
           <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;

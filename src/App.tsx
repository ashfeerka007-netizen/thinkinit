import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { AIAssistantWidget } from './components/AIAssistantWidget';

import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Solutions } from './pages/Solutions';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Careers } from './pages/Careers';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/AdminDashboard';

// Scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoIndustry, setDemoIndustry] = useState('');

  const handleOpenDemo = (industry?: string) => {
    if (industry) setDemoIndustry(industry);
    setIsDemoOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-dark text-slate-100 flex flex-col font-sans selection:bg-brand-primary selection:text-white relative">
        {/* Sticky Navbar */}
        <Navbar onOpenDemo={() => handleOpenDemo()} />

        {/* Main Route Views */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenDemo={() => handleOpenDemo()} />} />
            <Route path="/products" element={<Products onOpenDemo={() => handleOpenDemo()} />} />
            <Route path="/solutions" element={<Solutions onOpenDemo={(ind) => handleOpenDemo(ind)} />} />
            <Route path="/services" element={<Services onOpenDemo={() => handleOpenDemo()} />} />
            <Route path="/about" element={<About onOpenDemo={() => handleOpenDemo()} />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* Enterprise Footer */}
        <Footer />

        {/* Interactive Lead Capture Demo Modal */}
        <DemoModal
          isOpen={isDemoOpen}
          onClose={() => setIsDemoOpen(false)}
          defaultIndustry={demoIndustry}
        />

        {/* Floating AI Chat Assistant Widget */}
        <AIAssistantWidget onBookDemo={() => handleOpenDemo('AI Platform')} />
      </div>
    </Router>
  );
};

export default App;

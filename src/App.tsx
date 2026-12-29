import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { AIAssistantWidget } from './components/AIAssistantWidget';

import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Training } from './pages/Training';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Careers } from './pages/Careers';
import { Blog } from './pages/Blog';
import { AdminDashboard } from './pages/AdminDashboard';
import { Solutions } from './pages/Solutions';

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
  const [demoTopic, setDemoTopic] = useState('');

  const handleOpenDemo = (topic?: string) => {
    if (topic) setDemoTopic(topic);
    setIsDemoOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#060919] text-slate-100 flex flex-col font-sans selection:bg-brand-primary selection:text-white relative">
        {/* Sticky Navbar */}
        <Navbar onOpenDemo={(topic) => handleOpenDemo(topic)} />

        {/* Main Route Views */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenDemo={(topic) => handleOpenDemo(topic)} />} />
            <Route path="/products" element={<Products onOpenDemo={(topic) => handleOpenDemo(topic)} />} />
            <Route path="/training" element={<Training onOpenDemo={(topic) => handleOpenDemo(topic)} />} />
            <Route path="/services" element={<Services onOpenDemo={(topic) => handleOpenDemo(topic)} />} />
            <Route path="/about" element={<About onOpenDemo={() => handleOpenDemo('General Inquiry')} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/solutions" element={<Solutions onOpenDemo={(ind) => handleOpenDemo(ind)} />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* Enterprise Footer */}
        <Footer />

        {/* Interactive Consultation / Demo Modal */}
        <DemoModal
          isOpen={isDemoOpen}
          onClose={() => setIsDemoOpen(false)}
          defaultIndustry={demoTopic}
        />

        {/* Floating AI Chat Assistant Widget */}
        <AIAssistantWidget onBookDemo={() => handleOpenDemo('General Platform Inquiry')} />
      </div>
    </Router>
  );
};

export default App;

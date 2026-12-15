import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Background3D from './components/Background3D';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import { ArrowUp, Sparkles } from 'lucide-react';

function App() {
  // Theme state: Default Dark Mode as requested
  const [darkMode, setDarkMode] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen transition-colors duration-500 relative font-sans bg-black text-cream">
      {/* 3D Animated WebGL / Three.js Background */}
      <Background3D darkMode={darkMode} />

      {/* Navigation Bar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-line/10 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent-gradient flex items-center justify-center shadow-glow-accent">
              <Sparkles className="w-4 h-4 text-accentContrast" />
            </div>
            <span className="font-bold tracking-wider text-sm uppercase">
              Youssef Wahed Khattab{' '}
              <span className="text-cream/45 font-normal normal-case">| Full Stack &amp; Graphic Design</span>
            </span>
          </div>

          <p className="text-xs text-cream/45 text-center sm:text-left">
            © {new Date().getFullYear()} Youssef Wahed Khattab. All rights reserved. Built with React &amp; Tailwind CSS.
          </p>

          {/* Back to Top Button */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-accent-gradient text-accentContrast shadow-glow-accent hover:scale-110 active:scale-95 transition-transform cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

export default App;

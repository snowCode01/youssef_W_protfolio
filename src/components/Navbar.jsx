import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import logo from '../Images/logo.webp';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ['home', 'about', 'skills', 'projects', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Resume', href: '#resume', id: 'resume' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav py-3 shadow-3d' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group cursor-pointer">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-1 ring-cream/20 shadow-glow-accent group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 preserve-3d">
              <img src={logo} alt="Logo" width="512" height="512" className="w-full h-full object-cover" />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-wider uppercase font-sans">
              Black
              <span className="text-gradient"> Snow</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-darkBrown/40 p-1.5 rounded-full border border-cream/10 backdrop-blur-lg shadow-3d">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                  activeSection === link.id
                    ? 'bg-accent-gradient text-accentContrast font-bold shadow-glow-accent scale-105'
                    : 'text-cream/70 hover:text-cream hover:bg-mediumBrown/50 hover:scale-105'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Side: Theme Toggle & Mobile Button */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              id="theme-toggle-btn"
              aria-label="Toggle Theme"
              className="relative p-2.5 rounded-xl bg-darkBrown/50 border border-cream/15 text-cream hover:border-accent/60 hover:shadow-glow-accent transition-all duration-300 group hover:scale-110 active:scale-95 shadow-lg"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-accent3 group-hover:rotate-90 transition-transform duration-500" />
              ) : (
                <Moon className="w-5 h-5 text-accent group-hover:-rotate-45 transition-transform duration-500" />
              )}
              <span className="sr-only">Toggle theme</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-darkBrown/50 border border-cream/15 text-cream hover:scale-105 active:scale-95 transition-all"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 p-4 rounded-2xl glass-card flex flex-col gap-2 shadow-3d">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-accent-gradient text-accentContrast font-bold shadow-md'
                    : 'text-cream/80 hover:bg-mediumBrown/40 hover:pl-6'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;

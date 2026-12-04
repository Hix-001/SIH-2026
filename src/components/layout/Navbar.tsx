import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Menu, X, Globe, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSelector from '../common/LanguageSelector';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Legal Triage', path: '/triage' },
    { name: 'Constitution & Laws', path: '/legal' },
    { name: 'Architecture & SIH', path: '/about' },
    { name: 'Privacy Guarantee', path: '/privacy' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-[74px] backdrop-blur-2xl bg-[#faf9f5]/88 border-b border-[#e6dfd8] shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition-colors">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          
          {/* 1. Left Edge: Brand Logo & Title */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0">
            <img
              src="/logo.png"
              alt="Nyaya Setu Emblem"
              className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 object-contain drop-shadow-[0_3px_10px_rgba(15,28,63,0.14)] group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-bold text-[#0f1c3f] tracking-tight font-serif leading-none">
                  Nyaya <span className="text-[#a6720a]">Setu</span>
                </span>
                <span className="inline-flex items-center font-mono text-[9px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-[#fdf6e4] text-[#8a5a00] border border-[#e6c97a] leading-normal">
                  SIH 2026
                </span>
              </div>
              <span className="hidden md:block text-[10px] sm:text-[11px] text-[#6c6a64] font-medium tracking-widest uppercase mt-0.5">
                Justice Bridge
              </span>
            </div>
          </Link>

          {/* 2. Middle: Desktop Navigation Links */}
          <nav className="hidden lg:flex flex-1 max-w-2xl xl:max-w-3xl mx-8 xl:mx-14 justify-center gap-2 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-[#0f1c3f] bg-[#efe9de] font-semibold border border-[#dcd2c4] shadow-sm'
                    : 'text-[#3d3d3a] hover:text-[#0f1c3f] hover:bg-[#f5f0e8]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* 3. Right Edge: Desktop Controls + Mobile Hamburger Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <LanguageSelector />
            </div>

            <Link
              to="/triage"
              className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-semibold text-white bg-[#0f1c3f] hover:bg-[#1a2c5e] shadow-sm hover:shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Scale className="w-4 h-4 text-[#f5d76e]" />
              <span>Launch Triage</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-11 w-11 flex items-center justify-center rounded-2xl border border-[#e6dfd8] bg-white text-[#0f1c3f] hover:bg-[#f5f0e8] active:scale-95 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0f1c3f]/20"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-[74px] z-40 bg-[#141413]/30 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="fixed top-[74px] inset-x-0 z-50 lg:hidden bg-[#faf9f5]/98 backdrop-blur-2xl border-b border-[#e6dfd8] shadow-[0_24px_48px_-12px_rgba(20,20,19,0.18)] max-h-[calc(100vh-74px)] overflow-y-auto"
            >
              <div className="px-5 py-6 space-y-4 max-w-lg mx-auto">
                <div className="space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-medium transition-all ${
                        isActive(link.path)
                          ? 'text-[#0f1c3f] font-semibold bg-[#efe9de] border border-[#d4cbc0]'
                          : 'text-[#252523] bg-white hover:bg-[#f5f0e8] border border-[#e6dfd8]'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive(link.path) && (
                        <span className="w-2 h-2 rounded-full bg-[#b88214]" />
                      )}
                    </Link>
                  ))}
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-[#e6dfd8] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3d3d3a] uppercase tracking-wider">
                    <Globe className="w-4 h-4 text-[#a6720a]" />
                    <span>Language</span>
                  </div>
                  <LanguageSelector />
                </div>

                <div className="pt-1">
                  <Link
                    to="/triage"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl text-base font-semibold text-white bg-[#0f1c3f] hover:bg-[#1a2c5e] shadow-md active:scale-[0.98] transition-all"
                  >
                    <Scale className="w-5 h-5 text-[#f5d76e]" />
                    <span>Start Legal Triage Now</span>
                  </Link>
                </div>

                <div className="pt-2 text-center">
                  <a
                    href="tel:1930"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800 transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>National Cyber Fraud SOS: Dial 1930</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Creations', href: '#creations' },
    { name: 'Occasions', href: '#occasions' },
    { name: 'The Artist', href: '#artist' },
    { name: 'Bespoke', href: '#bespoke' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Main Floating Navigation Bar */}
      <nav
        aria-label="Main Navigation"
        className={`transition-all duration-500 px-4 sm:px-8 py-4 ${
          isScrolled
            ? 'bg-atelier-bg/90 backdrop-blur-md shadow-[0_4px_24px_rgba(33,30,28,0.03)] border-b border-atelier-border/60 py-3.5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#opening"
            className="group flex items-center gap-2.5 text-left focus-visible:outline-none"
          >
            <div className="w-7 h-7 rounded-full border border-atelier-border flex items-center justify-center bg-white/80 group-hover:border-atelier-ribbon transition-colors">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="stroke-atelier-botanical-dark">
                <path
                  d="M7 16C5 12 7 8 11 8C16 8 8 16 13 16C17 16 19 12 17 9"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-tight text-atelier-text font-normal leading-none">
                Loving Loops
              </span>
              <span className="text-[9px] tracking-widest uppercase text-atelier-text-secondary/70 mt-0.5 font-sans">
                Atelier
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase text-atelier-text-secondary font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="py-1 transition-colors duration-200 hover:text-atelier-text"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#bespoke"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-atelier-border/80 bg-white/70 hover:bg-atelier-botanical-dark hover:text-white hover:border-atelier-botanical-dark text-atelier-text text-xs tracking-wider uppercase font-medium transition-all duration-300 shadow-sm"
            >
              <span>Consult</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded text-atelier-text hover:bg-atelier-bg-secondary border border-atelier-border/60 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-atelier-bg/95 backdrop-blur-xl z-40 border-t border-atelier-border/80 flex flex-col justify-between p-6 animate-in fade-in duration-200">
          <div className="flex flex-col gap-6 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-3xl text-atelier-text hover:text-atelier-botanical transition-colors flex items-center justify-between border-b border-atelier-border/40 pb-3"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-5 h-5 text-atelier-text-secondary opacity-60" />
              </a>
            ))}
          </div>

          <div className="border-t border-atelier-border/60 pt-6">
            <a
              href="#bespoke"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-full bg-atelier-botanical-dark text-white text-center text-xs tracking-widest uppercase font-medium flex items-center justify-center gap-2 shadow"
            >
              <span>Inquire With Studio</span>
            </a>
            <p className="text-[11px] text-center text-atelier-text-secondary/70 mt-3 font-light">
              Kasaragod, Kerala • Handcrafted by Nafiha
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

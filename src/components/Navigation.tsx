import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface NavigationProps {
  onOpenContact: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenContact }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PROJECTS', href: '#work' },
    { label: 'PRICING', href: '#pricing' },
    { label: 'CONTACT', href: '#booking' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'work', 'pricing', 'booking'];
      const scrollPosition = window.scrollY + 140;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    if (targetId === 'booking') {
      onOpenContact();
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="cursor-pointer whitespace-nowrap shrink-0"
          >
            <Logo size="md" />
          </a>

          {/* Zone 2: Minimal Single-Line Links (Matching Video Layout) */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-10">
            {navLinks.map((link) => {
              const linkId = link.href.replace('#', '');
              const isActive = activeSection === linkId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1 text-[14px] font-montserrat font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0eb0a4] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="https://calendly.com/solomonelijah05/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-montserrat font-bold tracking-[0.08em] uppercase text-white rounded-full bg-gradient-to-r from-[#034A46] to-[#0eb0a4] hover:brightness-110 shadow-[0_0_24px_rgba(14,176,164,0.35)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>BOOK A CALL</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0eb0a4] bg-[#0e1214] border border-white/10 rounded-xl cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#0eb0a4]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#07090b]/95 backdrop-blur-2xl border-b border-white/10 px-6 pt-5 pb-7 space-y-4 shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden relative"
          >
            <div className="flex flex-col space-y-2 relative z-10">
              {navLinks.map((link, idx) => {
                const linkId = link.href.replace('#', '');
                const isActive = activeSection === linkId;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-[14px] font-montserrat font-bold tracking-wider transition-all border ${
                      isActive
                        ? 'bg-[#034A46]/50 text-white border-[#0eb0a4]'
                        : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white border-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[12px] font-mono text-[#0eb0a4]">0{idx + 1}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 relative z-10">
              <a
                href="https://calendly.com/solomonelijah05/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center px-5 py-3.5 text-[14px] font-montserrat font-bold tracking-wider uppercase text-white rounded-full bg-gradient-to-r from-[#034A46] to-[#0eb0a4] shadow-lg transition-all cursor-pointer"
              >
                <span>BOOK A CALL</span>
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

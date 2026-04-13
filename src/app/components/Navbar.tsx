import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logo from '../../assets/roots-dentistree-logo.png';
import { ensureGsapPlugins, gsap } from '../lib/gsap';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    if (typeof window === 'undefined') return;

    ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gsap="brand"]',
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }
      );
      gsap.fromTo(
        '[data-gsap="navlink"]',
        { y: -8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.06, delay: 0.1 }
      );
      gsap.fromTo(
        '[data-gsap="cta"]',
        { y: -8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out', delay: 0.2 }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      ref={rootRef as unknown as React.RefObject<HTMLElement>}
      aria-label="Primary"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/70 py-3'
          : 'bg-white/70 backdrop-blur-md border-b border-slate-200/40 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3" data-gsap="brand">
            <div
              className={`shrink-0 overflow-hidden rounded-md bg-transparent ${
                isScrolled
                  ? 'h-12 w-40 sm:h-14 sm:w-56 md:w-64 lg:w-72'
                  : 'h-14 w-44 sm:h-16 sm:w-64 md:w-72 lg:w-80'
              }`}
            >
              <img
                src={logo}
                alt="Roots Dentistree"
                className="h-full w-full object-contain"
              />
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  data-gsap="navlink"
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-teal-700 hover:bg-teal-50/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              data-gsap="cta"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 text-white text-sm font-semibold rounded-full hover:bg-teal-700 transition-colors shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-xl p-2 text-slate-700 hover:text-teal-700 hover:bg-slate-100/70 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/60 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 rounded-xl text-base font-semibold text-slate-800 hover:text-teal-700 hover:bg-teal-50/70 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 w-full px-5 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors shadow-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

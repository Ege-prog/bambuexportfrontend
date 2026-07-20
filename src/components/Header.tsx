import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Menu, X } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  translations: any;
}

export default function Header({
  lang,
  setLang,
  activeSection,
  setActiveSection,
  translations,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: translations.nav_home[lang] },
    { id: 'sectors', label: translations.nav_sectors[lang] },
    { id: 'products', label: translations.nav_products[lang] },
    { id: 'about', label: translations.nav_about[lang] },
    { id: 'contact', label: translations.nav_contact[lang] }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-navy-950/90 backdrop-blur-md border-b border-white/10" id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Official Bambu Export Logo */}
          <div
            className="flex items-center cursor-pointer select-none"
            onClick={() => handleNavClick('home')}
            id="header-logo-container"
          >
            {/* Colorful Leaf Icon from the original Bambu Export logo */}
            <div className="w-10 h-10 flex items-center justify-center shrink-0 mr-2.5">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="bambu-orange-primary" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff5500" />
                    <stop offset="60%" stopColor="#f25a09" />
                    <stop offset="100%" stopColor="#cc3f00" />
                  </linearGradient>
                  <linearGradient id="bambu-accent-gold" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#fcd34d" />
                  </linearGradient>
                </defs>

                {/* Outer global ring */}
                <circle cx="50" cy="50" r="45" stroke="url(#bambu-orange-primary)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.25" />
                <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="0.5" className="text-white/10" opacity="0.3" />

                {/* Stem */}
                <path d="M 50,88 L 50,75" stroke="url(#bambu-orange-primary)" strokeWidth="3" strokeLinecap="round" />

                {/* Left Leaf */}
                <path d="M 46,72 C 28,62 26,42 42,28 C 38,42 40,58 46,72 Z" fill="url(#bambu-orange-primary)" />

                {/* Right Leaf */}
                <path d="M 54,72 C 72,62 74,42 58,28 C 62,42 60,58 54,72 Z" fill="url(#bambu-accent-gold)" />

                {/* Central Leaf */}
                <path d="M 50,80 C 40,60 43,35 50,16 C 57,35 60,60 50,80 Z" fill="url(#bambu-orange-primary)" />

                {/* Molecular nodes */}
                <circle cx="50" cy="16" r="3" fill="#ff5500" />
                <circle cx="42" cy="28" r="2.5" fill="#f59e0b" />
                <circle cx="58" cy="28" r="2.5" fill="#f59e0b" />

                {/* Bond links */}
                <line x1="42" y1="28" x2="50" y2="16" stroke="currentColor" strokeWidth="1" className="text-white/40" />
                <line x1="58" y1="28" x2="50" y2="16" stroke="currentColor" strokeWidth="1" className="text-white/40" />
                <line x1="42" y1="28" x2="50" y2="45" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" className="text-white/20" />
                <line x1="58" y1="28" x2="50" y2="45" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" className="text-white/20" />
                <circle cx="50" cy="45" r="1.5" fill="currentColor" className="text-white/60" />
              </svg>
            </div>

            {/* Wordmark */}
            <div className="flex flex-col text-left">
              <span className="font-display font-black text-xl tracking-tighter text-white leading-none uppercase">
                Bambu
              </span>
              <span className="text-[12px] font-sans font-bold tracking-[0.2em] text-emerald-primary lowercase leading-none mt-0.5 pl-0.5">
                export
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center self-stretch" id="desktop-nav" aria-label="Main">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={activeSection === item.id ? 'page' : undefined}
                className={`relative h-full px-3.5 lg:px-4 text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange ${
                  activeSection === item.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 lg:left-4 lg:right-4 h-0.5 bg-brand-orange" aria-hidden="true" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Actions (Language Switcher, Contact Button) */}
          <div className="hidden md:flex items-center space-x-5" id="header-action-container">
            {/* Language Switcher (TR | EN) */}
            <div className="flex items-center font-mono text-xs font-medium" id="language-switcher">
              <button
                id="lang-btn-tr"
                onClick={() => setLang('tr')}
                aria-pressed={lang === 'tr'}
                className={`cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm px-0.5 ${
                  lang === 'tr'
                    ? 'text-white font-bold'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                TR
              </button>
              <span className="mx-2 text-white/15 select-none" aria-hidden="true">|</span>
              <button
                id="lang-btn-en"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm px-0.5 ${
                  lang === 'en'
                    ? 'text-white font-bold'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Contact Us Button */}
            <button
              id="header-rfq-btn"
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white text-[13px] font-semibold rounded-md transition-colors duration-200 flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Contact Us' : 'Bize Ulaşın'}
              </span>
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex md:hidden items-center space-x-2" id="mobile-action-container">
            {/* Language toggle */}
            <button
              id="mobile-lang-switch-btn"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="px-2.5 py-1.5 border border-white/10 rounded-md font-mono text-xs font-bold text-slate-200 select-none flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              aria-label={lang === 'en' ? 'Türkçeye geç' : 'Switch to English'}
            >
              <motion.span
                key={lang}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="inline-block"
              >
                {lang.toUpperCase()}
              </motion.span>
            </button>

            {/* Hamburger button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white border border-white/10 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              aria-label={lang === 'en' ? 'Menu' : 'Menü'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-panel"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-navy-950 animate-in fade-in slide-in-from-top-2 duration-200 text-white" id="mobile-menu-panel">
          <nav className="px-4 pt-2 pb-6 space-y-1" aria-label="Main">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={activeSection === item.id ? 'page' : undefined}
                className={`w-full text-left px-4 py-3 text-base font-medium transition-colors ${
                  activeSection === item.id
                    ? 'text-white border-l-2 border-brand-orange bg-white/5 rounded-r-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 rounded-md'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 mt-3 border-t border-white/5">
              <button
                id="mobile-drawer-rfq-btn"
                onClick={() => {
                  handleNavClick('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-md text-center text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-200"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {lang === 'en' ? 'Contact Us' : 'Bize Ulaşın'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

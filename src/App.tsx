import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Sectors from './components/Sectors';
import BackToTop from './components/BackToTop';
import { products, translations } from './data';
import { Language, QuoteSubmission, Sector } from './types';
import { ShieldAlert, Globe, Home, LayoutGrid, Package, Mail } from 'lucide-react';
import { syncSiteUrlTags } from './lib/seo';

// Below-the-fold sections — code-split so the initial load only pays for
// Hero + Sectors; these mount (and their JS chunk fetches) once the visitor
// actually navigates to that section, instead of all rendering eagerly on
// every page load regardless of which section is visible.
const Products = lazy(() => import('./components/Products'));
const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));

function SectionFallback() {
  return (
    <div className="flex items-center justify-center py-32" role="status" aria-label="Loading">
      <div className="w-8 h-8 border-2 border-white/10 border-t-brand-orange rounded-full animate-spin" />
    </div>
  );
}

const getPageFromPath = (path: string): string => {
  const cleanPath = path.split('?')[0].split('#')[0].toLowerCase().trim();
  const segments = cleanPath.split('/').filter(Boolean);
  
  if (segments.length === 0 || segments[0] === 'index.html' || segments[0] === 'home') {
    return 'home';
  }
  if (cleanPath.includes('/sectors.html') || cleanPath.endsWith('/sectors')) {
    return 'products';
  }
  if (cleanPath.includes('/products.html') || cleanPath.endsWith('/products')) {
    return 'products';
  }
  if (cleanPath.includes('/about.html') || cleanPath.endsWith('/about')) {
    return 'about';
  }
  if (cleanPath.includes('/contact.html') || cleanPath.endsWith('/contact')) {
    return 'contact';
  }
  return '404';
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>(() => {
    return getPageFromPath(window.location.pathname);
  });
  const [selectedSectorId, setSelectedSectorId] = useState<string>('');
  const [selectedRfqProductId, setSelectedRfqProductId] = useState<string>('');

  // Sectors are fully DB-driven — fetched once on mount instead of a static
  // import, so admin-created/edited sectors appear on the public site
  // without a code change or redeploy.
  const [sectors, setSectors] = useState<Sector[] | null>(null);
  useEffect(() => {
    fetch('/api/public/sectors')
      .then(r => {
        if (!r.ok) { console.error(`[App] /api/public/sectors responded ${r.status}`); return null; }
        return r.json();
      })
      .then((data: Sector[] | null) => { if (data) setSectors(data); })
      .catch(err => console.error('[App] Failed to load sectors:', err));
  }, []);

  // Lazy sections mount once visited, then stay mounted (display:none toggle
  // preserves their local state, e.g. search filters / form inputs) — this
  // just defers the first chunk fetch until the visitor actually navigates
  // there, instead of eagerly loading Products/About/Contact on every visit.
  const [visitedSections, setVisitedSections] = useState<Set<string>>(
    () => new Set([activeSection === 'sectors' ? 'home' : activeSection])
  );
  useEffect(() => {
    const key = activeSection === 'sectors' ? 'home' : activeSection;
    setVisitedSections(prev => (prev.has(key) ? prev : new Set(prev).add(key)));
  }, [activeSection]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleNavigate = (pageId: string) => {
    if (pageId === 'sectors') {
      setActiveSection('sectors');
      window.history.pushState({}, '', '/index.html');

      // Wait for the DOM to flip display:block and actually lay out before
      // scrolling — a fixed setTimeout can fire before layout is ready on
      // slower devices, silently falling back to scrollTo(0).
      let attempts = 0;
      const tryScroll = () => {
        const element = document.getElementById('sectors-section');
        if (element && element.getBoundingClientRect().height > 0) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        attempts += 1;
        if (attempts < 20) {
          requestAnimationFrame(tryScroll);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };
      requestAnimationFrame(tryScroll);
      return;
    }

    let finalPageId = pageId;
    setActiveSection(finalPageId);
    
    let path = '/index.html';
    if (finalPageId === 'products') path = '/products.html';
    else if (finalPageId === 'about') path = '/about.html';
    else if (finalPageId === 'contact') path = '/contact.html';
    
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestQuote = (productId: string) => {
    setSelectedRfqProductId(productId);
    handleNavigate('contact');
  };

  const handleAddSubmission = (submission: QuoteSubmission) => {
    const saved = localStorage.getItem('bambu_rfq_submissions_v2');
    const currentList = saved ? JSON.parse(saved) : [];
    const updated = [submission, ...currentList];
    localStorage.setItem('bambu_rfq_submissions_v2', JSON.stringify(updated));
  };

  useEffect(() => {
    const handlePopState = () => {
      const page = getPageFromPath(window.location.pathname);
      setActiveSection(page);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const isHomeOrSectors = activeSection === 'home' || activeSection === 'sectors';
    if (!isHomeOrSectors) return;

    const handleScroll = () => {
      const element = document.getElementById('sectors-section');
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.45;
      
      if (rect.top <= triggerPoint && rect.bottom >= triggerPoint) {
        if (activeSection !== 'sectors') {
          setActiveSection('sectors');
        }
      } else if (rect.top > triggerPoint) {
        if (activeSection !== 'home') {
          setActiveSection('home');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to set the right state
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  // Keep <html lang> and the tab title in sync with the visible language/section.
  // Google renders the page's JS before indexing, so this also gives each
  // deep-linked path (/products.html, /about.html, ...) its own real title
  // instead of every URL sharing the static index.html title.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Domain-dependent SEO tags (canonical, og:url, og:image, twitter:image) —
  // resolved once on mount, see src/lib/seo.ts for the VITE_SITE_URL fallback.
  useEffect(() => {
    syncSiteUrlTags();
  }, []);

  useEffect(() => {
    const base = 'Bambu Export';
    const sectionKey = activeSection === 'sectors' ? 'home' : activeSection;
    const sectionTitle = {
      home: translations.nav_home[lang],
      products: translations.nav_products[lang],
      about: translations.nav_about[lang],
      contact: translations.nav_contact[lang],
    }[sectionKey];

    document.title = sectionTitle && sectionKey !== 'home'
      ? `${sectionTitle} | ${base}`
      : `${base} | Premium Industrial Chemical Supply & Global Logistics`;
  }, [activeSection, lang]);

  return (
    <div className="min-h-screen bg-navy-950 text-slate-200 flex flex-col justify-between overflow-x-clip" id="app-root-container">
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-emerald-primary origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Header / Navbar */}
      <Header
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
        setActiveSection={handleNavigate}
        translations={translations}
      />

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full" id="main-content-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={`all-sections-${lang}`}
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0 }}
          >
            <div id="dump-home" style={{ display: (activeSection === 'home' || activeSection === 'sectors') ? 'block' : 'none' }}>
              <Hero
                lang={lang}
                translations={translations}
                products={products}
                onRequestQuote={handleRequestQuote}
                setActiveSection={handleNavigate}
              />
              {sectors === null ? (
                <SectionFallback />
              ) : (
                <Sectors
                  lang={lang}
                  sectors={sectors}
                  translations={translations}
                  setSelectedSectorId={setSelectedSectorId}
                  setActiveSection={handleNavigate}
                />
              )}
            </div>

            <div id="dump-products" style={{ display: activeSection === 'products' ? 'block' : 'none' }}>
              {visitedSections.has('products') && (
                <Suspense fallback={<SectionFallback />}>
                  <Products
                    lang={lang}
                    products={products}
                    sectors={sectors ?? []}
                    translations={translations}
                    selectedSectorId={selectedSectorId}
                    setSelectedSectorId={setSelectedSectorId}
                    onRequestQuote={handleRequestQuote}
                  />
                </Suspense>
              )}
            </div>

            <div id="dump-about" style={{ display: activeSection === 'about' ? 'block' : 'none' }}>
              {visitedSections.has('about') && (
                <Suspense fallback={<SectionFallback />}>
                  <About
                    lang={lang}
                    translations={translations}
                  />
                </Suspense>
              )}
            </div>

            <div id="dump-contact" style={{ display: activeSection === 'contact' ? 'block' : 'none' }}>
              {visitedSections.has('contact') && (
                <Suspense fallback={<SectionFallback />}>
                  <Contact
                    lang={lang}
                    products={products}
                    selectedProductId={selectedRfqProductId}
                    setSelectedProductId={setSelectedRfqProductId}
                    onAddSubmission={handleAddSubmission}
                    translations={translations}
                    setActiveSection={handleNavigate}
                  />
                </Suspense>
              )}
            </div>

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern High-End B2B Footer */}
      <footer className="bg-navy-950 text-slate-400 border-t border-white/5 py-16" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left" id="footer-links-grid">
            
            {/* Left Col: Brand and stamp */}
            <div className="space-y-4 col-span-1 md:col-span-1" id="footer-col-brand">
              <div 
                className="flex items-center cursor-pointer group select-none inline-flex hover:opacity-95 transition-all duration-300"
                onClick={() => handleNavigate('home')}
              >
                {/* Sharp professional logo representation */}
                <div className="w-10 h-10 flex items-center justify-center shrink-0 mr-2">
                  <svg 
                    className="w-full h-full group-hover:scale-105 transition-all duration-500 ease-out" 
                    viewBox="0 0 100 100" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="bambu-orange-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ff5500" />
                        <stop offset="60%" stopColor="#f25a09" />
                        <stop offset="100%" stopColor="#cc3f00" />
                      </linearGradient>
                      <linearGradient id="bambu-accent-gold-footer" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="100%" stopColor="#fcd34d" />
                      </linearGradient>
                    </defs>
                    
                    {/* Modern outer global ring */}
                    <circle cx="50" cy="50" r="45" stroke="url(#bambu-orange-footer)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.25" />
                    <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="0.5" className="text-white/10" opacity="0.3" />

                    {/* Sleek stem / chemical bond stem */}
                    <path d="M 50,88 L 50,75" stroke="url(#bambu-orange-footer)" strokeWidth="3" strokeLinecap="round" />
                    
                    {/* Left Leaf */}
                    <path d="M 46,72 C 28,62 26,42 42,28 C 38,42 40,58 46,72 Z" fill="url(#bambu-orange-footer)" />
                    
                    {/* Right Leaf */}
                    <path d="M 54,72 C 72,62 74,42 58,28 C 62,42 60,58 54,72 Z" fill="url(#bambu-accent-gold-footer)" />
                    
                    {/* Central Leaf */}
                    <path d="M 50,80 C 40,60 43,35 50,16 C 57,35 60,60 50,80 Z" fill="url(#bambu-orange-footer)" />

                    {/* Refined Molecular nodes */}
                    <circle cx="50" cy="16" r="3" fill="#ff5500" />
                    <circle cx="42" cy="28" r="2.5" fill="#f59e0b" />
                    <circle cx="58" cy="28" r="2.5" fill="#f59e0b" />
                    
                    {/* Sleek connecting links for chemical style */}
                    <line x1="42" y1="28" x2="50" y2="16" stroke="currentColor" strokeWidth="1" className="text-white/40" />
                    <line x1="58" y1="28" x2="50" y2="16" stroke="currentColor" strokeWidth="1" className="text-white/40" />
                    <line x1="42" y1="28" x2="50" y2="45" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" className="text-white/20" />
                    <line x1="58" y1="28" x2="50" y2="45" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" className="text-white/20" />
                    <circle cx="50" cy="45" r="1.5" fill="currentColor" className="text-white/60" />
                  </svg>
                </div>
                <div className="flex flex-col select-none text-left">
                  <span className="font-display font-black text-base text-white leading-none uppercase tracking-tighter">
                    Bambu
                  </span>
                  <span className="text-[12px] font-sans font-bold tracking-[0.2em] text-emerald-primary lowercase leading-none mt-0.5 pl-0.5">
                    export
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                {lang === 'en' 
                  ? 'Premium global chemical importer & exporter founded in İzmir, Turkey, with operations in İzmir, İstanbul Tuzla, and İstanbul Hadımköy.'
                  : 'İzmir merkezli, İzmir, İstanbul Tuzla ve İstanbul Hadımköy operasyonlarıyla faaliyet gösteren öncü kimyasal ithalatçısı ve ihracatçısı.'}
              </p>
            </div>

            {/* Col 2: Sectors */}
            <div className="space-y-4" id="footer-col-sectors">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-2">
                {lang === 'en' ? 'Sectors' : 'Sektörler'}
              </h4>
              <ul className="space-y-2 text-xs">
                {(sectors ?? []).map((s) => (
                  <li key={s.id}>
                    <button
                      id={`footer-sector-link-${s.id}`}
                      onClick={() => {
                        setSelectedSectorId(s.id);
                        handleNavigate('products');
                      }}
                      className="hover:text-emerald-light transition-colors text-left"
                    >
                      {lang === 'en' ? s.name_en : s.name_tr}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Trade Compliance and Jurisdiction warnings */}
            <div className="space-y-4" id="footer-col-compliance">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-2">
                {lang === 'en' ? 'B2B Trade Desk' : 'Ticaret Masası'}
              </h4>
              <div className="space-y-3 text-[11px] font-light leading-relaxed text-slate-400">
                <div className="flex gap-2 text-amber-500/80">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>
                    {lang === 'en'
                      ? 'Pre-shipment batch audits from third-party surveyors (SGS / Bureau Veritas) required for all industrial bulk exports.'
                      : 'Tüm endüstriyel toplu ihracatlar için üçüncü taraf gözetim şirketlerinden (SGS / Bureau Veritas) sevkiyat öncesi analiz gereklidir.'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Globe className="w-4 h-4 text-emerald-primary shrink-0 mt-0.5" />
                  <p>
                    {lang === 'en'
                      ? 'Bambu Export is registered in the Istanbul Trade Registry. Disputes governed by Istanbul Court of Arbitration (ITOTAM).'
                      : 'Bambu Export İstanbul Ticaret Siciline kayıtlıdır. İhtilaflar İstanbul Tahkim Merkezi (ITOTAM) kurallarına tabidir.'}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Legal Bar */}
          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 gap-4" id="footer-legal-bar">
            <span>
              &copy; 2026 Bambu Export Ltd. All Rights Reserved.
            </span>
            <div className="flex items-center gap-4">
              <a href="#about" className="hover:text-emerald-light transition-all">REACH Compliance Dossier</a>
              <span>&middot;</span>
              <a href="#contact" className="hover:text-emerald-light transition-all font-bold text-emerald-primary">Sales GTC Terms</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Premium Floating Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-6 left-4 right-4 z-40 md:hidden bg-navy-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2.5 flex justify-around items-center animate-in fade-in slide-in-from-bottom-5 duration-300" id="mobile-floating-bottom-bar">
        <button
          id="mobile-bottom-home"
          onClick={() => handleNavigate('home')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeSection === 'home' ? 'text-emerald-primary scale-110 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">{translations.nav_home[lang]}</span>
        </button>

        <button
          id="mobile-bottom-sectors"
          onClick={() => handleNavigate('sectors')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeSection === 'sectors' ? 'text-emerald-primary scale-110 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">{translations.nav_sectors[lang]}</span>
        </button>

        <button
          id="mobile-bottom-products"
          onClick={() => handleNavigate('products')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeSection === 'products' ? 'text-emerald-primary scale-110 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Package className="w-5 h-5" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">{translations.nav_products[lang]}</span>
        </button>

        <button
          id="mobile-bottom-rfq"
          onClick={() => handleNavigate('contact')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeSection === 'contact' ? 'text-emerald-primary scale-110 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Mail className="w-5 h-5" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">{translations.nav_contact[lang]}</span>
        </button>
      </div>

      {/* Back to Top Floating Button */}
      <BackToTop lang={lang} />

    </div>
  );
}

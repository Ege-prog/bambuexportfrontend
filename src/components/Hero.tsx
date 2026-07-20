import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Search, ArrowRight } from 'lucide-react';
import { Language, Product } from '../types';
import heroBg from '../assets/images/bambu_hero_banner_1783032713606.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 90,
      damping: 18,
    }
  }
};

const itemVariantsStill = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } }
};

const statsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.5,
    }
  }
};

interface HeroProps {
  lang: Language;
  translations: any;
  products: Product[];
  onRequestQuote: (productId: string) => void;
  setActiveSection: (sec: string) => void;
}

export default function Hero({
  lang,
  translations,
  products,
  onRequestQuote,
  setActiveSection
}: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const reduceMotion = useReducedMotion();
  const item = reduceMotion ? itemVariantsStill : itemVariants;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length >= 2) {
      const filtered = products.filter((p) => {
        const pName = lang === 'en' ? p.name_en : p.name_tr;
        return (
          pName.toLowerCase().includes(query.toLowerCase()) ||
          p.casNumber.includes(query) ||
          p.formula.toLowerCase().includes(query.toLowerCase())
        );
      });
      setSearchResults(filtered.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  };

  const handleResultClick = (product: Product) => {
    setSearchQuery('');
    setSearchResults([]);
    onRequestQuote(product.id);
  };

  const quickQuoteTrigger = () => {
    onRequestQuote('');
  };

  const browseCatalogTrigger = () => {
    setActiveSection('products');
  };

  const stats: { value: string; title: string; desc: string }[] = [
    { value: '35+', title: translations.stat_countries_title[lang], desc: translations.stat_countries_desc[lang] },
    { value: '150+', title: translations.stat_products_title[lang], desc: translations.stat_products_desc[lang] },
    { value: '45,000+', title: translations.stat_volume_title[lang], desc: translations.stat_volume_desc[lang] },
    { value: '98%', title: translations.stat_satisfaction_title[lang], desc: translations.stat_satisfaction_desc[lang] },
  ];

  return (
    <div className="relative min-h-[85vh] flex items-center bg-navy-950 overflow-hidden" id="home">
      {/* Faint drafting grid */}
      <svg className="absolute inset-0 w-full h-full text-white/[0.03] pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="relative z-10 w-full py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Main Copy */}
          <motion.div
            className="lg:col-span-7 text-left"
            id="hero-main-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            {/* Eyebrow */}
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-400"
            >
              <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
              {translations.hero_title_accent[lang]}
            </motion.p>

            {/* Title */}
            <motion.h1
              variants={item}
              className="mt-5 sm:mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-7xl text-white tracking-tight leading-[1.03] [text-wrap:balance]"
              id="hero-main-title"
            >
              {translations.hero_title_main[lang]}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={item}
              className="mt-5 sm:mt-6 text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed"
              id="hero-main-subtitle"
            >
              {translations.hero_subtitle[lang]}
            </motion.p>

            {/* Product search with autocomplete */}
            <motion.div variants={item} className="relative max-w-md w-full mt-8 sm:mt-10" id="hero-search-wrapper">
              <div className="flex items-center bg-navy-900 border border-white/15 rounded-lg shadow-sm focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/25 transition-colors duration-200">
                <Search className="w-[18px] h-[18px] shrink-0 text-slate-500 ml-4" aria-hidden="true" />
                <input
                  id="hero-search-input"
                  type="text"
                  role="combobox"
                  aria-expanded={searchResults.length > 0}
                  aria-controls="hero-search-results-dropdown"
                  aria-label={translations.hero_search_placeholder[lang]}
                  placeholder={translations.hero_search_placeholder[lang]}
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={(e) => { if (e.key === 'Escape') setSearchResults([]); }}
                  className="w-full bg-transparent text-white placeholder-slate-500 text-sm py-3.5 px-3 focus:outline-none"
                />
              </div>

              {/* Autocomplete Dropdown */}
              {searchResults.length > 0 && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 mt-2 bg-navy-900 border border-white/15 rounded-lg shadow-xl z-30 overflow-hidden divide-y divide-white/5 animate-in fade-in slide-in-from-top-1 duration-200"
                  id="hero-search-results-dropdown"
                >
                  {searchResults.map((p) => {
                    const pName = lang === 'en' ? p.name_en : p.name_tr;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        role="option"
                        aria-selected="false"
                        className="w-full flex items-center justify-between gap-4 text-left px-4 py-3 hover:bg-white/5 focus-visible:bg-white/5 focus:outline-none transition-colors cursor-pointer group"
                        onClick={() => handleResultClick(p)}
                      >
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-medium text-white truncate">
                            {pName}
                          </span>
                          <span className="flex items-center gap-3 mt-1 font-mono text-[11px] text-slate-400">
                            <span>CAS {p.casNumber}</span>
                            <span>{p.formula}</span>
                          </span>
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0 text-slate-600 group-hover:text-brand-orange transition-colors" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={item} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-6 sm:mt-8" id="hero-actions">
              <button
                id="hero-btn-quote-wizard"
                onClick={quickQuoteTrigger}
                className="px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-semibold rounded-md transition-colors duration-200 flex items-center justify-center gap-2.5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                <span>{translations.hero_btn_quote[lang]}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <button
                id="hero-btn-catalog-browse"
                onClick={browseCatalogTrigger}
                className="px-7 py-3.5 bg-transparent text-slate-400 text-sm font-medium rounded-md border border-white/10 hover:border-white/30 hover:text-white transition-colors duration-200 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                {translations.hero_btn_catalog[lang]}
              </button>
            </motion.div>

          </motion.div>

          {/* Operations photo with trade figures set on it */}
          <motion.div
            className="lg:col-span-5 z-10"
            id="hero-stats-grid"
            variants={statsContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative rounded-md border border-white/10 border-t-2 border-t-brand-orange shadow-lg overflow-hidden">
              <img
                src={heroBg}
                alt="Bambu Export Port Logistics"
                className="absolute inset-0 w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
                id="hero-background-image"
                fetchPriority="high"
              />
              {/* Navy duotone overlay — photo stays legible, figures stay readable */}
              <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-navy-950/75 to-navy-950/90" aria-hidden="true" />

              <div className="relative grid grid-cols-2">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.title}
                    variants={item}
                    className={[
                      'p-5 sm:p-7 lg:p-8',
                      i % 2 === 1 ? 'border-l border-white/15' : '',
                      i >= 2 ? 'border-t border-white/15' : '',
                    ].join(' ')}
                  >
                    <span className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-none tracking-tight text-white tabular-nums block">
                      {s.value}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-slate-200 block mt-3">
                      {s.title}
                    </span>
                    <span className="text-xs text-slate-400 block mt-1.5 leading-normal">
                      {s.desc}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

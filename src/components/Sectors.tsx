import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Paintbrush, Droplet, Scissors, Waves, Apple, Cpu, Layers, Sprout, Shield, Building2 } from 'lucide-react';
import { Language, Sector } from '../types';

const sectorIconMap: { [key: string]: React.ComponentType<any> } = {
  Paintbrush,
  Droplet,
  Scissors,
  Waves,
  Apple,
  Cpu,
  Layers,
  Sprout,
  Shield,
  Building2
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 20
    }
  }
};

interface SectorsProps {
  lang: Language;
  sectors: Sector[];
  translations: any;
  setSelectedSectorId: (id: string) => void;
  setActiveSection: (sec: string) => void;
}

export default function Sectors({
  lang,
  sectors,
  translations,
  setSelectedSectorId,
  setActiveSection
}: SectorsProps) {
  
  const handleSectorClick = (sectorId: string) => {
    setSelectedSectorId(sectorId);
    setActiveSection('products');
  };

  return (
    <section className="py-16 sm:py-24 relative border-t border-white/10" id="sectors-section">
      <div className="relative z-10 w-full">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16" id="sectors-header">
          <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
            <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
            {lang === 'en' ? 'B2B Core Portfolios' : 'B2B Temel Portföyler'}
          </p>
          <h2 className="mt-5 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-[1.06]">
            {translations.sectors_title[lang]}
          </h2>
          <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-2xl">
            {translations.sectors_subtitle[lang]}
          </p>
        </div>

        {/* Sectors Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          id="sectors-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {sectors.map((sector) => {
            const IconComponent = sectorIconMap[sector.iconName] || Layers;

            const name = lang === 'en' ? sector.name_en : sector.name_tr;
            const desc = lang === 'en' ? sector.description_en : sector.description_tr;
            const keyProductsList = lang === 'en' ? sector.keyProducts_en : sector.keyProducts_tr;

            return (
              <motion.div
                key={sector.id}
                id={`sector-card-${sector.id}`}
                variants={cardVariants}
                role="button"
                tabIndex={0}
                aria-label={name}
                className="group bg-navy-900/60 rounded-md p-6 sm:p-7 border border-white/10 hover:border-white/25 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                onClick={() => handleSectorClick(sector.id)}
                onKeyDown={(e: React.KeyboardEvent) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSectorClick(sector.id);
                  }
                }}
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="p-3 rounded-md bg-white/5 border border-white/10 text-slate-200 group-hover:text-brand-orange transition-colors duration-200">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-semibold text-lg sm:text-xl text-white leading-tight">
                      {name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">
                    {desc}
                  </p>

                  {/* Highlights / Key Products */}
                  <div className="mb-7">
                    <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.18em] block mb-3">
                      {lang === 'en' ? 'Core Chemicals' : 'Öne Çıkan Kimyasallar'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {keyProductsList.map((prod, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-md text-slate-300 font-medium"
                        >
                          {prod}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call To Action */}
                <div className="pt-4 border-t border-white/5 flex items-center gap-1 text-[13px] font-medium text-brand-orange">
                  <span>{translations.sectors_view_all[lang]}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

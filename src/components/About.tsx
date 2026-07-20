import React, { useState } from 'react';
import { ShieldCheck, Award, Ship, Truck, ChevronDown, HeartHandshake, Zap, Infinity, Smile, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { certificates, faqs } from '../data';
import GlobalTradeNetwork from './GlobalTradeNetwork';
import chemicalsImg from '../assets/images/bambu_chemicals_1783032727103.jpg';

interface AboutProps {
  lang: Language;
  translations: any;
}

const bentoLeftVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 15
    }
  }
};

const bentoRightVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 70,
      damping: 15
    }
  }
};

const trustContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const trustCardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 90,
      damping: 18
    }
  }
};

const coreValuesContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const coreValueCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 15
    }
  }
};

export default function About({ lang, translations }: AboutProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const logisticsFeatures = [
    {
      title_en: 'Import & Export Expertise',
      title_tr: 'İthalat ve İhracat Uzmanlığı',
      desc_en: 'Complete regulatory compliance facilitating seamless movement of chemical raw materials across Turkey, Europe, and the Turkic Republics.',
      desc_tr: 'Türkiye, Avrupa ve Türki Cumhuriyetler genelinde kimyasal hammaddelerin sorunsuz geçişini sağlayan tam mevzuat uyumluluğu.',
      icon: ShieldCheck
    },
    {
      title_en: 'Custom Blending Services',
      title_tr: 'Özel Fason Karışım (Custom Blending)',
      desc_en: 'Tailored chemical formulation and custom blending services engineered to meet precise manufacturer specifications and technical industry standards.',
      desc_tr: 'Üreticilerin hassas teknik şartnamelerine ve endüstriyel standartlara uyacak şekilde tasarlanmış özel kimyasal formülasyon ve fason karışım hizmetleri.',
      icon: Award
    },
    {
      title_en: '3 Strategic Logistics Hubs',
      title_tr: '3 Stratejik Lojistik Merkezi',
      desc_en: 'Resilient bulk shipping and warehouse pipelines operating seamlessly from İzmir (Center & Warehouse), İstanbul Tuzla (Warehouse), and İstanbul Hadımköy (Warehouse).',
      desc_tr: 'İzmir (Merkez & Depo), İstanbul Tuzla (Depo) ve İstanbul Hadımköy (Depo) tesislerimizden kesintisiz olarak yürütülen esnek dökme sevkiyat ve depolama süreçleri.',
      icon: Ship
    }
  ];

  const coreValues = [
    {
      title_en: 'Trust',
      title_tr: 'Güven',
      desc_en: 'We establish transparent, long-term partnerships with uncompromised compliance and professional business ethics.',
      desc_tr: 'Tavizsiz mevzuat uyumluluğu ve mesleki iş etiği ile şeffaf, uzun vadeli ortaklıklar kuruyoruz.',
      icon: HeartHandshake
    },
    {
      title_en: 'Quality',
      title_tr: 'Kalite',
      desc_en: 'Our high-purity industrial chemical supply complies with rigorous global QA/QC certifications.',
      desc_tr: 'Yüksek saflıktaki endüstriyel kimyasal tedariğimiz, titiz küresel kalite kontrol sertifikasyonlarına tabidir.',
      icon: Award
    },
    {
      title_en: 'Efficiency',
      title_tr: 'Verimlilik',
      desc_en: 'We optimize intermodal routes and bulk customs pipelines to deliver cost-effective logistics.',
      desc_tr: 'Maliyet etkin lojistik sağlamak için intermodal rotaları ve dökme gümrük süreçlerini optimize ediyoruz.',
      icon: Zap
    },
    {
      title_en: 'Continuity',
      title_tr: 'Süreklilik',
      desc_en: 'Securing stable supply chains through deep industrial networks and resilient operation planning.',
      desc_tr: 'Derin endüstriyel ağlar ve esnek operasyon planlamasıyla kesintisiz tedarik zincirleri güvence altına alıyoruz.',
      icon: Infinity
    },
    {
      title_en: 'Customer Satisfaction',
      title_tr: 'Müşteri Memnuniyeti',
      desc_en: 'A dedicated B2B trade desk delivering rapid response, flexible logistics, and tailored customer support.',
      desc_tr: 'Hızlı geri dönüş, esnek lojistik ve özelleştirilmiş destek sunan uzman B2B ticaret masamız.',
      icon: Smile
    }
  ];

  return (
    <section className="py-16 sm:py-24" id="about">
      <div className="w-full">
        
        {/* About Main Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-hidden pb-8" id="about-main-container">
          
          {/* Text Column — photo leads on desktop, mirroring the Hero's composition */}
          <motion.div
            className="lg:col-span-7 lg:order-2 space-y-6 text-left"
            id="about-text-column"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            variants={bentoLeftVariants}
          >
            <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
              <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
              {lang === 'en' ? 'Bambu Export Overview' : 'Bambu Export Genel Bakış'}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight leading-[1.04]">
              {translations.about_title[lang]}
            </h2>

            <p className="border-l-2 border-brand-orange pl-5 font-display text-xl sm:text-2xl text-white font-medium leading-snug">
              {translations.about_tagline[lang]}
            </p>

            <div className="space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              <p>{translations.about_p1[lang]}</p>
              <p>{translations.about_p2[lang]}</p>
            </div>

            {/* Operational Facilities Grid — locations, not compliance certificates.
                Uses MapPin rather than a checkmark so it doesn't read as a cert badge. */}
            <div className="pt-6 border-t border-white/10 space-y-3" id="about-facilities-grid">
              <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                {lang === 'en' ? 'Operational Facilities' : 'Operasyonel Tesisler'}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {certificates.map((c) => (
                  <div key={c.id} className="flex items-start gap-2.5 p-3 rounded-md bg-navy-900 border border-white/10">
                    <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-xs font-semibold text-white block">{c.name}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {lang === 'en' ? c.authority_en : c.authority_tr}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
 
          {/* Media Column */}
          <motion.div
            className="lg:col-span-5 lg:order-1 relative"
            id="about-media-column"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            variants={bentoRightVariants}
          >
            {/* Visual Frame — navy duotone treatment matching the Hero */}
            <div className="relative rounded-md overflow-hidden shadow-lg border border-white/10 border-t-2 border-t-brand-orange">
              <img
                src={chemicalsImg}
                alt="Bambu Export Chemical Laboratory"
                className="w-full h-[420px] sm:h-[500px] object-cover"
                referrerPolicy="no-referrer"
                id="about-chemicals-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" aria-hidden="true" />

              {/* Operations caption */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex items-start gap-3.5 border-t border-white/15">
                <Truck className="w-6 h-6 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-sm font-semibold block">
                    {lang === 'en' ? 'İzmir HQ & İstanbul Operations' : 'İzmir Merkez & İstanbul Operasyonları'}
                  </span>
                  <span className="text-xs text-slate-300 block leading-relaxed mt-1">
                    {lang === 'en'
                      ? 'İzmir HQ/Warehouse, İstanbul Tuzla & İstanbul Hadımköy operations serving global trade.'
                      : 'İzmir Merkez/Depo, İstanbul Tuzla ve İstanbul Hadımköy operasyonlarıyla küresel ticaret.'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Corporate Trust Badges Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-y-10 md:gap-y-0 md:divide-x divide-white/10 pt-14 border-t border-white/10 mt-16 sm:mt-20"
          id="about-trust-features"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={trustContainerVariants}
        >
          {logisticsFeatures.map((feat, idx) => {
            const IconComp = feat.icon;
            const title = lang === 'en' ? feat.title_en : feat.title_tr;
            const desc = lang === 'en' ? feat.desc_en : feat.desc_tr;

            return (
              <motion.div
                key={idx}
                variants={trustCardVariants}
                className="md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <IconComp className="w-5 h-5 text-brand-orange mb-4" aria-hidden="true" />
                <h4 className="font-display font-semibold text-base text-white leading-tight mb-2.5">
                  {title}
                </h4>
                <p className="text-[13px] text-slate-400 leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Global Trade Network Interactive Map */}
        <div className="mt-24 pt-4" id="about-global-network">
          <GlobalTradeNetwork lang={lang} />
        </div>

        {/* Core Corporate Values Section */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-white/10" id="about-core-values">
          <motion.div
            className="max-w-3xl mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
              <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
              {lang === 'en' ? 'Core Corporate Values' : 'Kurumsal Değerlerimiz'}
            </p>
            <h3 className="mt-5 font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-[1.06]">
              {lang === 'en' ? 'The Principles We Live By' : 'Faaliyetlerimizi Yönlendiren İlkeler'}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'From our İzmir headquarters to our global supply network, we remain bound to high operational standards.'
                : 'İzmir genel merkezimizden küresel tedarik ağımıza kadar, her adımda yüksek operasyonel standartlara bağlıyız.'}
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 lg:gap-x-0 lg:divide-x divide-white/10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={coreValuesContainerVariants}
          >
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              const title = lang === 'en' ? val.title_en : val.title_tr;
              const desc = lang === 'en' ? val.desc_en : val.desc_tr;

              return (
                <motion.div
                  key={idx}
                  variants={coreValueCardVariants}
                  className="lg:px-6 lg:first:pl-0 lg:last:pr-0"
                  id={`value-card-${idx}`}
                >
                  <IconComp className="w-5 h-5 text-brand-orange mb-4" aria-hidden="true" />
                  <h4 className="font-display font-semibold text-base text-white tracking-tight mb-2.5">
                    {title}
                  </h4>
                  <p className="text-[13px] text-slate-400 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Expandable FAQs Accordion */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12" id="about-faqs">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
              <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
              {lang === 'en' ? 'B2B Procurement & Compliance Support' : 'B2B Tedarik ve Mevzuat Destekleri'}
            </p>
            <h3 className="mt-5 font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-[1.1]">
              {lang === 'en' ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}
            </h3>
          </motion.div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10 self-start" id="faqs-accordion">
            {faqs.map((faq, idx) => {
              const q = lang === 'en' ? faq.q_en : faq.q_tr;
              const a = lang === 'en' ? faq.a_en : faq.a_tr;
              const isOpen = openFaq === idx;

              return (
                <div key={idx} className="py-2" id={`faq-item-${idx}`}>
                  <button
                    id={`faq-toggle-btn-${idx}`}
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-content-${idx}`}
                    className="w-full flex items-center justify-between py-4 text-left text-white hover:text-brand-orange-light transition-colors gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
                  >
                    <span className="text-sm sm:text-base font-medium">
                      {q}
                    </span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transform transition-transform ${isOpen ? 'rotate-180 text-brand-orange' : 'text-slate-400'}`} aria-hidden="true" />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { opacity: 1, height: 'auto' },
                          collapsed: { opacity: 0, height: 0 }
                        }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                        id={`faq-content-${idx}`}
                      >
                        <div className="pr-8 pb-4 text-sm text-slate-400 leading-relaxed">
                          {a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

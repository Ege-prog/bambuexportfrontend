import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Compass, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface GlobalTradeNetworkProps {
  lang: Language;
}

type HubId = 'all' | 'europe' | 'turkey' | 'central_asia';

interface HubDetail {
  id: HubId;
  name: { en: string; tr: string };
  tagline: { en: string; tr: string };
  desc: { en: string; tr: string };
  features: {
    en: string[];
    tr: string[];
  };
  metrics: {
    label: { en: string; tr: string };
    value: string;
  }[];
}

export default function GlobalTradeNetwork({ lang }: GlobalTradeNetworkProps) {
  const [activeHub, setActiveHub] = useState<HubId>('all');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const hubs: HubDetail[] = [
    {
      id: 'all',
      name: { en: 'Global Operational Reach', tr: 'Küresel Operasyonel Erişim' },
      tagline: { en: 'A highly resilient, multi-warehouse chemical distribution pipeline.', tr: 'Yüksek dayanıklılığa sahip, çok depolu kimyasal dağıtım hattı.' },
      desc: {
        en: 'BAMBU coordinates premium chemical raw material imports, exports, and blending processes across critical trade corridors. By aligning European compliance, Turkish strategic logistics, and Central Asian distribution networks, we ensure uninterrupted supply continuity.',
        tr: 'BAMBU; kritik ticaret koridorlarında birinci sınıf kimyasal hammadde ithalatını, ihracatını ve karışım süreçlerini koordine eder. Avrupa uyumluluğu, Türkiye stratejik lojistiği ve Orta Asya dağıtım ağlarını birleştirerek kesintisiz tedarik sürekliliği sağlıyoruz.'
      },
      features: {
        en: [
          'End-to-end B2B chemical supply chain integration',
          'Fast customs clearance & transit gümrük operations',
          'Direct intermodal logistics coordination (Land, Sea, Rail)',
          'Strict compliance with international QA/QC standards'
        ],
        tr: [
          'Uçtan uca B2B kimyasal tedarik zinciri entegrasyonu',
          'Hızlı gümrükleme ve transit gümrük operasyonları',
          'Doğrudan intermodal lojistik koordinasyonu (Kara, Deniz, Demir Yolu)',
          'Uluslararası kalite kontrol standartlarına tam uyumluluk'
        ]
      },
      metrics: [
        { label: { en: 'Trade Corridors', tr: 'Ticaret Koridorları' }, value: '3 Major' },
        { label: { en: 'Supply Security', tr: 'Tedarik Güvenliği' }, value: '100%' },
        { label: { en: 'Active Warehouses', tr: 'Aktif Depolar' }, value: '3 Hubs' }
      ]
    },
    {
      id: 'europe',
      name: { en: 'Europe Distribution Corridor', tr: 'Avrupa Dağıtım Koridoru' },
      tagline: { en: 'Direct access to major European B2B industrial manufacturers.', tr: 'Büyük Avrupalı B2B endüstriyel üreticilerine doğrudan erişim.' },
      desc: {
        en: 'Our European trade routes connect key chemical manufacturers in countries like Germany, the Netherlands, and Italy. We facilitate prompt export processing, absolute regulatory compliance, and high-efficiency logistics from our strategic warehouses directly to manufacturing sites.',
        tr: 'Avrupa ticaret rotalarımız; Almanya, Hollanda ve İtalya gibi ülkelerdeki önemli kimyasal üreticilerini birbirine bağlar. Stratejik depolarımızdan doğrudan üretim tesislerine hızlı ihracat süreçleri, tam mevzuat uyumluluğu ve yüksek verimli lojistik sağlıyoruz.'
      },
      features: {
        en: [
          'Full compliance with REACH regulations & EU standards',
          'Streamlined import/export custom document coordination',
          'Continuous transit pipelines from İzmir & İstanbul depots',
          'High-integrity logistics for sensitive raw materials'
        ],
        tr: [
          'REACH yönetmeliklerine ve AB standartlarına tam uyum',
          'Kolaylaştırılmış ithalat/ihracat gümrük belgesi koordinasyonu',
          'İzmir ve İstanbul depolarından kesintisiz transit hatları',
          'Hassas hammaddeler için yüksek güvenilirlikte lojistik'
        ]
      },
      metrics: [
        { label: { en: 'Lanes', tr: 'Hat Sayısı' }, value: '12+' },
        { label: { en: 'Transit Speed', tr: 'Transit Hızı' }, value: '4-6 Days' },
        { label: { en: 'Compliance Rate', tr: 'Uyumluluk Oranı' }, value: '100%' }
      ]
    },
    {
      id: 'turkey',
      name: { en: 'Turkey Strategic Logistical Center', tr: 'Türkiye Stratejik Lojistik Merkezi' },
      tagline: { en: 'The operational heart: İzmir HQ, İstanbul Tuzla & Hadımköy Depots.', tr: 'Operasyonel merkez: İzmir Merkez, İstanbul Tuzla ve Hadımköy Depoları.' },
      desc: {
        en: 'Turkey serves as our critical operational and physical nexus. Managing multi-site warehouses at İzmir (Center), İstanbul Tuzla, and İstanbul Hadımköy, we orchestrate high-capacity bulk liquids decanting, packaging conversions, custom contract blending, and customs custody control.',
        tr: 'Türkiye, kritik operasyonel ve fiziksel bağlantı merkezimizdir. İzmir (Merkez), İstanbul Tuzla ve İstanbul Hadımköy\'deki çoklu depolarımızı yöneterek, yüksek kapasiteli dökme sıvı dolumu, ambalaj dönüştürme, fason özel karışım ve gümrük denetim süreçlerini yönetiyoruz.'
      },
      features: {
        en: [
          'İzmir Headquarters with integrated bulk chemical storage',
          'Hadımköy & Tuzla depots positioned near major industrial zones',
          'State-of-the-art packaging decanting and contract blending',
          'Direct port accessibility for bulk marine liquid logistics'
        ],
        tr: [
          'Entegre dökme kimyasal depolamalı İzmir Genel Merkezi',
          'Sanayi bölgelerine yakın stratejik Hadımköy ve Tuzla depoları',
          'Gelişmiş ambalaj dönüştürme ve fason karışım süreçleri',
          'Dökme sıvı deniz lojistiği için doğrudan liman entegrasyonu'
        ]
      },
      metrics: [
        { label: { en: 'Total Facilities', tr: 'Toplam Tesis' }, value: '3 Key Hubs' },
        { label: { en: 'Blending Capacity', tr: 'Karışım Kapasitesi' }, value: 'High-Vol' },
        { label: { en: 'Storage Area', tr: 'Depolama Alanı' }, value: 'Strategic' }
      ]
    },
    {
      id: 'central_asia',
      name: { en: 'Central Asia & Turkic Republics Network', tr: 'Türk Cumhuriyetleri & Orta Asya Ağı' },
      tagline: { en: 'Pioneering raw material trade in rapidly expanding regional markets.', tr: 'Hızla büyüyen bölgesel pazarlarda öncü hammadde ticareti.' },
      desc: {
        en: 'BAMBU maintains profound trading partnerships across Azerbaijan, Uzbekistan, Kazakhstan, and neighboring Turkic Republics. Leveraging intermodal rail pipelines and specialized road fleets, we bridge global chemical manufacturers directly with the region\'s fast-growing industrial sectors.',
        tr: 'BAMBU; Azerbaycan, Özbekistan, Kazakistan ve komşu Türk Cumhuriyetleri genelinde köklü ticaret ortaklıklarına sahiptir. İntermodal demir yolu hatları ve uzman kara yolu filolarından yararlanarak, küresel kimyasal üreticilerini bölgenin hızla büyüyen sanayi sektörlerine doğrudan bağlıyoruz.'
      },
      features: {
        en: [
          'Direct intermodal logistics bypassing congested corridors',
          'Strong regional distribution channels in Uzbekistan & Kazakhstan',
          'End-to-end customs support tailored for CIS trade regulations',
          'Secured high-purity raw materials continuity'
        ],
        tr: [
          'Sıkışık koridorları aşan doğrudan intermodal lojistik hatları',
          'Özbekistan ve Kazakistan\'da güçlü bölgesel dağıtım kanalları',
          'BDT ticaret mevzuatlarına özel uçtan uca gümrük desteği',
          'Güvenceye alınmış yüksek saflıkta hammadde sürekliliği'
        ]
      },
      metrics: [
        { label: { en: 'Partner Countries', tr: 'Ortak Ülkeler' }, value: '6+' },
        { label: { en: 'Logistics Modes', tr: 'Lojistik Türleri' }, value: 'Rail & Road' },
        { label: { en: 'Active Growth', tr: 'Yıllık Büyüme' }, value: 'Seamless' }
      ]
    }
  ];

  const currentHubData = hubs.find(h => h.id === activeHub) || hubs[0];

  return (
    <div className="bg-navy-900/40 rounded-md border border-white/10 border-t-2 border-t-brand-orange p-4 sm:p-8 space-y-8 overflow-hidden" id="global-trade-network-diagram">
      {/* Header Description */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
        <div className="space-y-2 text-left">
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
            {lang === 'en' ? 'Supply Chains & Corridors' : 'Tedarik Zincirleri ve Koridorlar'}
          </p>
          <h3 className="pt-2 font-display font-bold text-2xl text-white tracking-tight">
            {lang === 'en' ? 'Global Trade & Logistics Network' : 'Küresel Ticaret ve Lojistik Ağı'}
          </h3>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'Visualize the seamless intermodal pipelines orchestrating flow between Europe, Turkey, and Central Asian markets.'
              : 'Avrupa, Türkiye ve Orta Asya pazarları arasında kesintisiz intermodal sevkiyat akışını inceleyin.'}
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-2 self-start md:self-auto">
          {hubs.map((h) => (
            <button
              key={h.id}
              onClick={() => setActiveHub(h.id)}
              aria-pressed={activeHub === h.id}
              className={`px-3.5 py-2 text-[13px] font-medium rounded-md border transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                activeHub === h.id
                  ? 'bg-white/15 text-white border-white/25'
                  : 'bg-navy-900 border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
              }`}
            >
              {h.id === 'all' 
                ? (lang === 'en' ? 'All Network' : 'Tüm Ağ') 
                : h.id === 'europe' 
                  ? (lang === 'en' ? 'Europe' : 'Avrupa')
                  : h.id === 'turkey'
                    ? (lang === 'en' ? 'Turkey Hubs' : 'Türkiye')
                    : (lang === 'en' ? 'Central Asia' : 'Orta Asya')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Diagram & Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Highly Stylized Interactive SVG Map */}
        <div className="lg:col-span-7 bg-navy-950 rounded-md border border-white/10 p-3 sm:p-6 flex flex-col justify-between relative overflow-hidden min-h-[340px] sm:min-h-[400px]">
          {/* Subtle Grid overlay background */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '16px 16px' }} />

          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 select-none z-10">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
              {lang === 'en' ? 'Bambu Trade Map' : 'Bambu Ticaret Haritası'}
            </span>
            <span>{lang === 'en' ? 'Interactive Layout' : 'Etkileşimli Görünüm'}</span>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative flex-1 w-full flex items-center justify-center py-4">
            <svg 
              viewBox="0 0 800 400" 
              className="w-full h-full max-h-[360px] select-none"
              style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
            >
              <defs>
                {/* Glow filter */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-strong" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="12" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                {/* Route gradient — Bambu orange trade lanes */}
                <linearGradient id="route-flow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f25a09" />
                  <stop offset="100%" stopColor="#ff7e38" />
                </linearGradient>
              </defs>

              {/* Grid guide circles representing latitude/longitude grids */}
              <circle cx="400" cy="200" r="180" fill="none" stroke="currentColor" className="text-white/[0.02]" strokeWidth="1" strokeDasharray="5 5" />
              <circle cx="400" cy="200" r="320" fill="none" stroke="currentColor" className="text-white/[0.015]" strokeWidth="1" strokeDasharray="8 8" />
              <line x1="50" y1="200" x2="750" y2="200" stroke="currentColor" className="text-white/[0.02]" strokeWidth="1" strokeDasharray="10 10" />

              {/* Stylized Landmass Contours (Simplistic polygons representing Europe, Turkey, Central Asia backdrops) */}
              {/* Europe background contour */}
              <path d="M 80,80 L 190,70 L 260,110 L 220,180 L 130,190 L 80,140 Z" fill="currentColor" className="text-navy-900/20" stroke="none" />
              {/* Anatolia / Middle East background contour */}
              <path d="M 330,190 L 460,170 L 490,240 L 390,260 L 330,220 Z" fill="currentColor" className="text-navy-900/20" stroke="none" />
              {/* Central Asia background contour */}
              <path d="M 540,110 L 710,90 L 740,160 L 670,220 L 560,200 L 530,150 Z" fill="currentColor" className="text-navy-900/20" stroke="none" />

              {/* --- Trade Pathways (Connecting Lines) --- */}
              {/* Europe <-> İstanbul Route */}
              <path
                d="M 170,120 Q 280,110 400,180"
                fill="none"
                stroke={activeHub === 'all' || activeHub === 'europe' ? 'url(#route-flow)' : 'currentColor'}
                className={`${activeHub === 'all' || activeHub === 'europe' ? 'stroke-2' : 'stroke-1 text-white/10'}`}
                strokeDasharray={(activeHub === 'all' || activeHub === 'europe') ? 'none' : '4 4'}
              />

              {/* İzmir <-> İstanbul Route */}
              <path
                d="M 360,230 Q 380,200 400,180"
                fill="none"
                stroke={activeHub === 'all' || activeHub === 'turkey' ? 'url(#route-flow)' : 'currentColor'}
                className={`${activeHub === 'all' || activeHub === 'turkey' ? 'stroke-[2.5]' : 'stroke-1 text-white/10'}`}
                strokeDasharray={(activeHub === 'all' || activeHub === 'turkey') ? 'none' : '4 4'}
              />

              {/* İstanbul/İzmir <-> Central Asia Routes */}
              <path
                d="M 400,180 Q 520,130 640,140"
                fill="none"
                stroke={activeHub === 'all' || activeHub === 'central_asia' ? 'url(#route-flow)' : 'currentColor'}
                className={`${activeHub === 'all' || activeHub === 'central_asia' ? 'stroke-2' : 'stroke-1 text-white/10'}`}
                strokeDasharray={(activeHub === 'all' || activeHub === 'central_asia') ? 'none' : '4 4'}
              />

              {/* Alternative Pipeline Route: İzmir directly to Baku/Central Asia */}
              <path
                d="M 360,230 C 470,220 540,180 640,140"
                fill="none"
                stroke={activeHub === 'all' || activeHub === 'central_asia' ? 'url(#route-flow)' : 'currentColor'}
                className={`${activeHub === 'all' || activeHub === 'central_asia' ? 'stroke-1.5 opacity-80' : 'stroke-1 text-white/10'}`}
                strokeDasharray="6 6"
              />

              {/* --- Flow Animations (Pulsing flow particles moving along tracks) --- */}
              {(activeHub === 'all' || activeHub === 'europe') && (
                <circle r="4" fill="#f25a09" filter="url(#glow)">
                  <animateMotion
                    dur="5s"
                    repeatCount="indefinite"
                    path="M 170,120 Q 280,110 400,180"
                  />
                </circle>
              )}

              {(activeHub === 'all' || activeHub === 'turkey') && (
                <circle r="3.5" fill="#f25a09" filter="url(#glow)">
                  <animateMotion
                    dur="3s"
                    repeatCount="indefinite"
                    path="M 360,230 Q 380,200 400,180"
                  />
                </circle>
              )}

              {(activeHub === 'all' || activeHub === 'central_asia') && (
                <circle r="4" fill="#f25a09" filter="url(#glow)">
                  <animateMotion
                    dur="6s"
                    repeatCount="indefinite"
                    path="M 400,180 Q 520,130 640,140"
                  />
                </circle>
              )}


              {/* --- MAP NODES --- */}

              {/* Node 1: Europe */}
              <g 
                className="cursor-pointer group"
                onMouseEnter={() => { setHoveredNode('europe'); }}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setActiveHub('europe')}
              >
                {/* Outer ring */}
                <circle
                  cx="170"
                  cy="120"
                  r={(activeHub === 'europe' || hoveredNode === 'europe') ? '24' : '16'}
                  fill="none"
                  className="transition-all duration-300 opacity-30 pointer-events-none stroke-slate-500"
                  strokeWidth="1"
                />
                <circle
                  cx="170"
                  cy="120"
                  r={(activeHub === 'europe' || hoveredNode === 'europe') ? '13' : '10'}
                  className="transition-all duration-300 pointer-events-none fill-slate-400"
                />
                <circle cx="170" cy="120" r="4" fill="#ffffff" className="pointer-events-none" />

                <text
                  x="170"
                  y="94"
                  textAnchor="middle"
                  className="fill-white font-mono text-[11px] font-semibold tracking-wide select-none pointer-events-none"
                >
                  {lang === 'en' ? 'EUROPE HUB' : 'AVRUPA MERKEZİ'}
                </text>

                {/* Invisible larger bounding wrapper for smooth, uninterrupted hitbox tracking */}
                <circle cx="170" cy="120" r="35" fill="black" fillOpacity="0" className="cursor-pointer" />
              </g>


              {/* Node 2: İzmir HQ */}
              <g 
                className="cursor-pointer group"
                onMouseEnter={() => { setHoveredNode('turkey_izmir'); }}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setActiveHub('turkey')}
              >
                {/* High integrity anchor node (Corporate HQ) */}
                <circle
                  cx="360"
                  cy="230"
                  r={(activeHub === 'turkey' || hoveredNode === 'turkey_izmir') ? '26' : '18'}
                  fill="none"
                  stroke="#f25a09"
                  className="transition-all duration-300 opacity-30 pointer-events-none"
                  strokeWidth="2"
                />
                <circle
                  cx="360"
                  cy="230"
                  r={(activeHub === 'turkey' || hoveredNode === 'turkey_izmir') ? '15' : '12'}
                  fill="#f25a09"
                  className="transition-all duration-300 pointer-events-none"
                />
                {/* Double Ring to denote HQ status */}
                <circle cx="360" cy="230" r="7" fill="none" stroke="#ffffff" strokeWidth="2" className="pointer-events-none" />
                <circle cx="360" cy="230" r="2.5" fill="#ffffff" className="pointer-events-none" />

                <text
                  x="360"
                  y="262"
                  textAnchor="middle"
                  className="fill-white font-mono text-[11px] font-semibold select-none tracking-tight pointer-events-none"
                >
                  {lang === 'en' ? 'İZMİR (HQ & DEPO)' : 'İZMİR (MERKEZ & DEPO)'}
                </text>

                {/* Invisible larger bounding wrapper for smooth, uninterrupted hitbox tracking */}
                <circle cx="360" cy="230" r="35" fill="black" fillOpacity="0" className="cursor-pointer" />
              </g>


              {/* Node 3: İstanbul Operations */}
              <g 
                className="cursor-pointer group"
                onMouseEnter={() => { setHoveredNode('turkey_istanbul'); }}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setActiveHub('turkey')}
              >
                <circle
                  cx="400"
                  cy="180"
                  r={(activeHub === 'turkey' || hoveredNode === 'turkey_istanbul') ? '22' : '14'}
                  fill="none"
                  stroke="#d14600"
                  className="transition-all duration-300 opacity-20 pointer-events-none"
                  strokeWidth="1"
                />
                <circle
                  cx="400"
                  cy="180"
                  r={(activeHub === 'turkey' || hoveredNode === 'turkey_istanbul') ? '11.5' : '9'}
                  fill="#d14600"
                  className="transition-all duration-300 pointer-events-none"
                />
                <circle cx="400" cy="180" r="3" fill="#ffffff" className="pointer-events-none" />

                <text
                  x="455"
                  y="184"
                  textAnchor="start"
                  className="fill-slate-300 font-mono text-[10px] font-semibold select-none tracking-tight pointer-events-none"
                >
                  {lang === 'en' ? 'İSTANBUL WAREHOUSES' : 'İSTANBUL DEPOLARI'}
                </text>
                <text
                  x="455"
                  y="195"
                  textAnchor="start"
                  className="fill-slate-500 text-[9px] select-none pointer-events-none"
                >
                  (Tuzla & Hadımköy)
                </text>

                {/* Invisible larger bounding wrapper for smooth, uninterrupted hitbox tracking */}
                <circle cx="400" cy="180" r="35" fill="black" fillOpacity="0" className="cursor-pointer" />
              </g>


              {/* Node 4: Central Asia / Turkic Republics */}
              <g 
                className="cursor-pointer group"
                onMouseEnter={() => { setHoveredNode('central_asia'); }}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setActiveHub('central_asia')}
              >
                <circle
                  cx="640"
                  cy="140"
                  r={(activeHub === 'central_asia' || hoveredNode === 'central_asia') ? '24' : '16'}
                  fill="none"
                  className="transition-all duration-300 opacity-30 pointer-events-none stroke-slate-500"
                  strokeWidth="1"
                />
                <circle
                  cx="640"
                  cy="140"
                  r={(activeHub === 'central_asia' || hoveredNode === 'central_asia') ? '13' : '10'}
                  className="transition-all duration-300 pointer-events-none fill-slate-400"
                />
                <circle cx="640" cy="140" r="4" fill="#ffffff" className="pointer-events-none" />

                <text
                  x="640"
                  y="114"
                  textAnchor="middle"
                  className="fill-white font-mono text-[11px] font-semibold select-none tracking-tight pointer-events-none"
                >
                  {lang === 'en' ? 'CENTRAL ASIA' : 'TÜRK CUMHURİYETLERİ'}
                </text>
                <text
                  x="640"
                  y="124"
                  textAnchor="middle"
                  className="fill-slate-500 text-[9px] select-none pointer-events-none"
                >
                  {lang === 'en' ? '(AZ, UZ, KZ...)' : '(AZ, UZ, KZ...)'}
                </text>

                {/* Invisible larger bounding wrapper for smooth, uninterrupted hitbox tracking */}
                <circle cx="640" cy="140" r="35" fill="black" fillOpacity="0" className="cursor-pointer" />
              </g>

              {/* Dynamic centralized, flicker-free SVG tooltips */}
              {hoveredNode && (
                <g className="pointer-events-none">
                  {hoveredNode === 'europe' && (
                    <g transform="translate(170, 120)">
                      <g transform="translate(0, -45)">
                        <rect x="-95" y="-35" width="190" height="52" rx="8" fill="#0f172a" fillOpacity="0.95" stroke="#334155" strokeWidth="1" />
                        <polygon points="0,22 -6,17 6,17" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                        <line x1="-5" y1="17" x2="5" y2="17" stroke="#0f172a" strokeWidth="2" />
                        <text x="0" y="-18" textAnchor="middle" className="fill-white text-[11px] font-bold" dominantBaseline="middle">
                          {lang === 'en' ? 'EUROPE HUB' : 'AVRUPA MERKEZİ'}
                        </text>
                        <text x="0" y="2" textAnchor="middle" className="fill-slate-300 text-[9px] font-light" dominantBaseline="middle">
                          {lang === 'en' ? 'Direct B2B Industrial Lanes' : 'Doğrudan B2B Endüstriyel Hatlar'}
                        </text>
                      </g>
                    </g>
                  )}
                  {hoveredNode === 'turkey_izmir' && (
                    <g transform="translate(360, 230)">
                      <g transform="translate(0, -50)">
                        <rect x="-95" y="-35" width="190" height="52" rx="8" fill="#0f172a" fillOpacity="0.95" stroke="#334155" strokeWidth="1" />
                        <polygon points="0,22 -6,17 6,17" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                        <line x1="-5" y1="17" x2="5" y2="17" stroke="#0f172a" strokeWidth="2" />
                        <text x="0" y="-18" textAnchor="middle" className="fill-white text-[11px] font-bold" dominantBaseline="middle">
                          {lang === 'en' ? 'İZMİR (HQ & DEPOT)' : 'İZMİR (MERKEZ & DEPO)'}
                        </text>
                        <text x="0" y="2" textAnchor="middle" className="fill-slate-300 text-[9px] font-light" dominantBaseline="middle">
                          {lang === 'en' ? 'Corporate Headquarters & Storage' : 'Şirket Merkezi ve Depolama'}
                        </text>
                      </g>
                    </g>
                  )}
                  {hoveredNode === 'turkey_istanbul' && (
                    <g transform="translate(400, 180)">
                      <g transform="translate(0, -45)">
                        <rect x="-95" y="-35" width="190" height="52" rx="8" fill="#0f172a" fillOpacity="0.95" stroke="#334155" strokeWidth="1" />
                        <polygon points="0,22 -6,17 6,17" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                        <line x1="-5" y1="17" x2="5" y2="17" stroke="#0f172a" strokeWidth="2" />
                        <text x="0" y="-18" textAnchor="middle" className="fill-white text-[11px] font-bold" dominantBaseline="middle">
                          {lang === 'en' ? 'İSTANBUL OPERATIONS' : 'İSTANBUL OPERASYONLARI'}
                        </text>
                        <text x="0" y="2" textAnchor="middle" className="fill-slate-300 text-[9px] font-light" dominantBaseline="middle">
                          {lang === 'en' ? 'Hadımköy & Tuzla Warehouses' : 'Hadımköy ve Tuzla Depoları'}
                        </text>
                      </g>
                    </g>
                  )}
                  {hoveredNode === 'central_asia' && (
                    <g transform="translate(640, 140)">
                      <g transform="translate(0, -45)">
                        <rect x="-95" y="-35" width="190" height="52" rx="8" fill="#0f172a" fillOpacity="0.95" stroke="#334155" strokeWidth="1" />
                        <polygon points="0,22 -6,17 6,17" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                        <line x1="-5" y1="17" x2="5" y2="17" stroke="#0f172a" strokeWidth="2" />
                        <text x="0" y="-18" textAnchor="middle" className="fill-white text-[11px] font-bold" dominantBaseline="middle">
                          {lang === 'en' ? 'CENTRAL ASIA' : 'TÜRK CUMHURİYETLERİ'}
                        </text>
                        <text x="0" y="2" textAnchor="middle" className="fill-slate-300 text-[9px] font-light" dominantBaseline="middle">
                          {lang === 'en' ? 'Pioneering Trade AZ, UZ, KZ' : 'AZ, UZ, KZ Öncü B2B Ticareti'}
                        </text>
                      </g>
                    </g>
                  )}
                </g>
              )}
            </svg>
          </div>

          {/* Interactive Legend info */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-[11px] text-slate-400 select-none mt-auto">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-orange inline-block" aria-hidden="true" />
                {lang === 'en' ? 'Turkey (HQ & Warehouses)' : 'Türkiye (Merkez & Depolar)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" aria-hidden="true" />
                {lang === 'en' ? 'Europe (Markets)' : 'Avrupa (Pazarlar)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" aria-hidden="true" />
                {lang === 'en' ? 'Central Asia (Export/Trade)' : 'Türk Cumhuriyetleri (İhracat)'}
              </span>
            </div>

            <span className="font-medium flex items-center gap-1.5 text-slate-400">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              {lang === 'en' ? 'Hover Nodes for Details' : 'Ayrıntılar için Noktalara Geliniz'}
            </span>
          </div>

        </div>

        {/* Right: Dynamic Interactive Info Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHubData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="bg-navy-950 p-6 rounded-md border border-white/10 flex flex-col h-full justify-between space-y-6 text-left"
            >
              <div className="space-y-4">
                {/* Node Identity Tagline */}
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400 block">
                    {currentHubData.id === 'all'
                      ? (lang === 'en' ? 'Active Transit Corridors' : 'Aktif Transit Koridorlar')
                      : currentHubData.id === 'europe'
                        ? (lang === 'en' ? 'European Trade Region' : 'Avrupa Ticaret Bölgesi')
                        : currentHubData.id === 'turkey'
                          ? (lang === 'en' ? 'Anatolian Strategic Axis' : 'Anadolu Stratejik Ekseni')
                          : (lang === 'en' ? 'Turkic Republics Market' : 'Türk Cumhuriyetleri Pazarı')}
                  </span>

                  <h4 className="font-display font-semibold text-lg sm:text-xl text-white leading-tight">
                    {currentHubData.name[lang]}
                  </h4>

                  <p className="text-xs font-medium text-slate-200">
                    {currentHubData.tagline[lang]}
                  </p>
                </div>

                {/* Narrative description */}
                <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                  {currentHubData.desc[lang]}
                </p>

                {/* Key Features Bullet Points */}
                <div className="space-y-2.5 pt-3 border-t border-white/10">
                  <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.18em] block">
                    {lang === 'en' ? 'Operational Capabilities' : 'Operasyonel Yetkinlikler'}
                  </span>
                  <div className="space-y-2">
                    {currentHubData.features[lang].map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-normal">
                        <ChevronRight className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid of Key Metrics specific to this corridor */}
              <div className="grid grid-cols-3 gap-2 pt-5 border-t border-white/10 mt-auto">
                {currentHubData.metrics.map((m, idx) => (
                  <div key={idx} className="bg-navy-900/60 p-3 rounded-md border border-white/5 text-center space-y-1.5">
                    <span className="text-sm sm:text-base font-display font-semibold text-white block leading-none tabular-nums">
                      {m.value}
                    </span>
                    <span className="font-mono text-[9px] text-slate-400 uppercase tracking-[0.08em] block leading-tight">
                      {m.label[lang]}
                    </span>
                  </div>
                ))}
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}

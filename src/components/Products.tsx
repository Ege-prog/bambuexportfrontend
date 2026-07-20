import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, Mail, X, ChevronRight, Layers, Award, CheckCircle, Paintbrush, Droplet, Scissors, Waves, Apple, Cpu, LayoutGrid, Sprout, Shield, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Product, Sector } from '../types';
import { productDetails } from '../data/productDetails';
import heroBg from '../assets/images/bambu_hero_banner_1783032713606.jpg';

const sectorIconMap: { [key: string]: React.ComponentType<any> } = {
  Paintbrush,
  Droplet,
  Scissors,
  Waves,
  Apple,
  Cpu,
  Layers,
  LayoutGrid,
  Sprout,
  Shield,
  Building2
};

const categorySectorMap: Record<string, string[]> = {
  'c-alkoller': ['paint', 'packaging', 'agriculture'],
  'c-aminler': ['pesticides', 'paint', 'construction_structure'],
  'c-asitler': ['agriculture', 'pesticides', 'construction_structure'],
  'c-bitki-koklendirici': ['agriculture'],
  'c-boya-poliuretan': ['paint', 'plastics'],
  'c-deterjan-kozmetik': ['packaging'],
  'c-diger-kimyasallar': ['paint', 'packaging', 'pesticides', 'construction_structure', 'agriculture', 'plastics'],
  'c-emulgatorler': ['packaging', 'agriculture'],
  'c-epoksi-seyreltici': ['paint', 'plastics'],
  'c-epoksi-sertlestirici': ['paint', 'plastics'],
  'c-epoksi-recineler': ['paint', 'plastics'],
  'c-esterler': ['paint', 'pesticides'],
  'c-glikoller': ['paint', 'packaging', 'plastics', 'agriculture'],
  'c-fatty-asitler': ['plastics', 'packaging'],
  'c-formamitler': ['pesticides', 'paint'],
  'c-genel-kimyasallar': ['construction_structure', 'packaging', 'pesticides'],
  'c-gida-yem': ['agriculture'],
  'c-gubre-zirai': ['agriculture'],
  'c-hidrokarbonlar': ['paint', 'plastics'],
  'c-izosiyanatlar': ['plastics', 'paint'],
  'c-karisim-ajani': ['paint', 'packaging', 'agriculture'],
  'c-keklesme-onleyiciler': ['agriculture', 'packaging'],
  'c-ketonlar': ['paint'],
  'c-kivam-arttiricilar': ['packaging', 'paint'],
  'c-klorlu-solventler': ['paint', 'pesticides'],
  'c-kopuk-kesici': ['construction_structure', 'paint'],
  'c-koruyucular': ['packaging', 'agriculture'],
  'c-lignosulfonatlar': ['plastics', 'construction_structure'],
  'c-mdf-sektoru': ['plastics', 'paint'],
  'c-nmp': ['plastics', 'paint'],
  'c-pigmentler': ['paint', 'plastics'],
  'c-polyoller': ['plastics', 'paint'],
  'c-recine-sektoru': ['paint', 'plastics'],
  'c-seyreltme-ajani': ['paint', 'plastics'],
  'c-silikonlar': ['plastics', 'pesticides'],
  'c-silikon-yaglari': ['plastics', 'pesticides', 'packaging'],
  'c-sulfoksitler': ['agriculture'],
  'c-tasiyici-cozuculer': ['agriculture', 'paint'],
  'c-tuzlar': ['pesticides', 'construction_structure', 'packaging'],
  'c-waxlar': ['plastics', 'pesticides'],
  'c-yaglar': ['pesticides', 'packaging'],
};

interface ChemicalCategory {
  id: string;
  name_tr: string;
  name_en: string;
  desc_tr: string;
  desc_en: string;
  imageUrl: string;
  examples_tr: string[];
  examples_en: string[];
}

const categories: ChemicalCategory[] = [
  {
    id: 'c-alkoller',
    name_tr: 'Alkoller',
    name_en: 'Alcohols',
    desc_tr: 'Sentez süreçleri, matbaa mürekkepleri, endüstriyel solventler, kimyasal ara ürünler ve dezenfektan formülasyonları için yüksek saflıkta mono ve polihidrik alkoller. Üstün çözücü gücü ve optimize edilmiş buharlaşma hızları sunar.',
    desc_en: 'High-purity mono and polyhydric alcohols serving as critical raw materials for industrial solvent synthesis, flexographic print inks, chemical intermediates, and pharmaceutical-grade antiseptic solutions with optimized evaporation profiles.',
    imageUrl: 'https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['İzopropil Alkol (IPA)', 'Metanol', 'Etanol', 'Butil Glikol', 'İzobütanol'],
    examples_en: ['Isopropyl Alcohol (IPA)', 'Methanol', 'Ethanol', 'Butyl Glycol', 'Isobutanol']
  },
  {
    id: 'c-aminler',
    name_tr: 'Aminler',
    name_en: 'Amines',
    desc_tr: 'Gaz tatlandırma proseslerinde H2S/CO2 giderme, deterjan sentezleri, tarım kimyasalları, emülgatör üretimi ve koruyucu endüstriyel kaplamaların kürlenmesi için çok fonksiyonlu, yüksek saflıkta nötralize edici amin bileşikleri.',
    desc_en: 'Multifunctional neutralizing and process amines designed for refinery gas sweetening (H2S and CO2 absorption), laundry detergent synthesis, agricultural adjuvants, and performance curing agents in heavy-duty coatings.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-917b799d-d43e-4c82-b5b2-a27dae67d867.png',
    examples_tr: ['Monoetanolamin (MEA)', 'Dietanolamin (DEA)', 'Trietanolamin (TEA)', 'Morfolin'],
    examples_en: ['Monoethanolamine (MEA)', 'Diethanolamine (DEA)', 'Triethanolamine (TEA)', 'Morpholine']
  },
  {
    id: 'c-asitler',
    name_tr: 'Asitler',
    name_en: 'Acids',
    desc_tr: 'Gıda koruma, pH ayarlama, tekstil apreleme, metal dekapajı, deterjan formülasyonları ve hassas organik kimyasal sentez reaksiyonları için yüksek konsantrasyonlu teknik ve gıda sınıfı organik ve inorganik asit çözümleri.',
    desc_en: 'Premium technical and food-grade organic and inorganic acids essential for shelf-life extension, metal pickling, textile dye fixation, industrial pH adjustment, and high-precision synthetic chemical processes.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-13806b85-9398-4836-b640-5145f8eebff3.png',
    examples_tr: ['Asetik Asit %99', 'Formik Asit %85', 'Fosforik Asit %85', 'Sitrik Asit Monohidrat'],
    examples_en: ['Acetic Acid 99%', 'Formic Acid 85%', 'Phosphoric Acid 85%', 'Citric Acid Monohydrate']
  },
  {
    id: 'c-bitki-koklendirici',
    name_tr: 'Bitki Köklendirici',
    name_en: 'Plant Rooting Agents',
    desc_tr: 'Ziraat ve endüstriyel fidanlık uygulamalarında köklenme hızını, hücre bölünmesini, kılcal kök gelişimini ve sağlıklı sürgün oluşumunu en üst düzeye çıkaran biyolojik olarak aktif bitki büyüme düzenleyicileri ve yüksek saflıkta oksin bileşikleri.',
    desc_en: 'Highly potent and biologically active agrochemical growth regulators and auxins designed to trigger rapid cell division, capillary root initiation, and robust vascular development in commercial crops and nursery propagations.',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['İndol-3-Bütirik Asit (IBA)', 'Alfa-Naftalin Asetik Asit (NAA)', 'Gibberellik Asit (GA3)'],
    examples_en: ['Indole-3-Butyric Acid (IBA)', 'Alpha-Naphthaleneacetic Acid (NAA)', 'Glyberellic Acid (GA3)']
  },
  {
    id: 'c-boya-poliuretan',
    name_tr: 'Boya ve Poliüretan Sektörü',
    name_en: 'Paint & Polyurethane Sector',
    desc_tr: 'Endüstriyel kaplamalar, otomotiv astarları, yapı kimyasalları, elastomerik sistemler ve poliüretan köpük imalatı için üstün dayanıklılık, parlaklık ve yapışma sağlayan özel reçineler, polimer bağlayıcılar ve rutil titanyum dioksit.',
    desc_en: 'Advanced polymeric binders, aliphatic prepolymers, acrylic resins, leveling agents, and rutile-grade titanium dioxide engineered to deliver high UV stability, gloss retention, and exceptional adhesion in architectural and automotive systems.',
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Titanyum Dioksit Rutil', 'Akrilik Reçineler', 'Katalizörler', 'Yüzey Düzelticiler'],
    examples_en: ['Titanium Dioxide Rutile', 'Acrylic Resins', 'Catalysts', 'Surface Leveling Agents']
  },
  {
    id: 'c-deterjan-kozmetik',
    name_tr: 'Deterjan ve Kozmetik Sektörü',
    name_en: 'Detergent & Cosmetics Sector',
    desc_tr: 'Kişisel bakım formülleri, şampuanlar, sıvı sabunlar ve yüksek performanslı endüstriyel/evsel deterjanlar için mükemmel köpük stabilizasyonu, ıslatma ve temizleme gücü sunan ultra saf anyonik, noniyonik ve amfoterik sürfaktanlar.',
    desc_en: 'Ultra-pure anionic, cationic, and non-ionic surfactants, lather boosters, and premium emulsifiers designed to provide excellent wetting, viscosity response, and gentle skin compatibility in cosmetics and industrial detergents.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-d62d7460-5051-471a-ae35-f6aa2d19a4a7.png',
    examples_tr: ['SLES %70 (Sodyum Lauril Eter Sülfat)', 'LABSA %96', 'Kokamidopropil Betain (CAPB)', 'Gliserin USP'],
    examples_en: ['SLES 70%', 'LABSA 96%', 'Cocamidopropyl Betaine (CAPB)', 'Glycerin USP']
  },
  {
    id: 'c-diger-kimyasallar',
    name_tr: 'Diğer Kimyasallar',
    name_en: 'Other Chemicals',
    desc_tr: 'Farklı imalat kollarına, niş sanayi kollarına ve özel Ar-Ge projelerine yönelik yüksek saflıkta inorganik tuzlar, proses reaktifleri, özel katalizör yardımcıları ve teknik hammadde bileşenleri.',
    desc_en: 'High-purity specialty salts, process catalysts, auxiliary oxidizers, and niche chemicals custom-sourced to meet unique and complex industrial B2B manufacturing requirements and performance criteria.',
    imageUrl: 'https://images.unsplash.com/photo-1576319155264-99536e0be1ee?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Kalsiyum Klorür', 'Amonyum Persülfat', 'Sodyum Metabisülfit'],
    examples_en: ['Calcium Chloride', 'Ammonium Persulfate', 'Sodium Metabisulfite']
  },
  {
    id: 'c-emulgatorler',
    name_tr: 'Emülgatörler',
    name_en: 'Emulsifiers',
    desc_tr: 'Çok fazlı sıvı karışımlarda arayüzey gerilimini düşürerek faz ayrışmasını tamamen önleyen, kozmetik krem, gıda, tarım ilacı ve emülsiyon polimerizasyonu için uygun yüksek performanslı stabilizör ve yüzey aktif bileşikler.',
    desc_en: 'High-performance non-ionic and anionic surface-active agents designed to lower interfacial tension, stabilize oil-in-water (O/W) or water-in-oil (W/O) systems, and prevent phase separation in cosmetics, food, and agro-formulas.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-a7944408-bd13-45f9-a2c3-648ad8199974.png',
    examples_tr: ['Polisorbat 20 / 80', 'Gliseril Monostearat (GMS)', 'PEG-40 Hidrojenize Hint Yağı'],
    examples_en: ['Polysorbate 20 / 80', 'Glyceryl Monostearate (GMS)', 'PEG-40 Hydrogenated Castor Oil']
  },
  {
    id: 'c-epoksi-seyreltici',
    name_tr: 'Epoksi Reaktif Seyreltici',
    name_en: 'Epoxy Reactive Diluents',
    desc_tr: 'Epoksi reçine viskozitesini etkin şekilde düşürerek uygulayabilirliği artıran, solventsiz zemin kaplama ve laminasyon sistemlerinde pigment ıslatmasını, hava kabarcığı tahliyesini ve darbe direncini geliştiren glisidil eterler.',
    desc_en: 'Low-viscosity aliphatic glycidyl ethers acting as reactive viscosity reducers for epoxy resins, enhancing surface wetting, pigment loading, air release, and overall impact resistance in solvent-free industrial floor coatings.',
    imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['C12-C14 Alkil Glisidil Eter', 'Butil Glisidil Eter (BGE)', 'Neopentil Glikol Diglisidil Eter'],
    examples_en: ['C12-C14 Alkyl Glycidyl Ether', 'Butyl Glycidyl Ether (BGE)', 'Neopentyl Glycol Diglycidyl Ether']
  },
  {
    id: 'c-epoksi-sertlestirici',
    name_tr: 'Epoksi Sertleştirme Ajanı',
    name_en: 'Epoxy Curing Agents',
    desc_tr: 'Epoksi reçinelerin cross-link yoğunluğunu optimize ederek olağanüstü mekanik mukavemet, çizilme direnci, hızlı kuruma ve ağır kimyasallara karşı üstün dayanıklılık sağlayan poliamid ve modifiye amidoamin sertleştiriciler.',
    desc_en: 'High-performance modified cycloaliphatic amines, polyamides, and phenalkamines providing fast curing, low-temperature drying, excellent cross-linking density, mechanical strength, and superior chemical resistance.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Poliamid Sertleştiriciler', 'Sikloalifatik Aminler', 'Fenalkaminler'],
    examples_en: ['Polyamide Hardeners', 'Cycloaliphatic Amines', 'Phenalkamines']
  },
  {
    id: 'c-epoksi-recineler',
    name_tr: 'Epoxy Reçineler',
    name_en: 'Epoxy Resins',
    desc_tr: 'Ağır sanayi zemin kaplamaları, yapısal güçlendirmeler, rüzgar türbini kanatları, denizcilik kompozitleri ve korozyon önleyici endüstriyel boyalar için mükemmel yapışma ve kimyasal direnç sunan sıvı ve katı epoksi reçineler.',
    desc_en: 'Premium liquid and solid bisphenol-A and bisphenol-F epoxy resins designed for high-adhesion industrial flooring, heavy-duty marine composites, protective coatings, wind energy rotor blades, and electrical casting.',
    imageUrl: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Sıvı Epoksi Reçine (DGEBA)', 'Katı Epoksi Reçine', 'Bisfeol A/F Epoksi Reçine'],
    examples_en: ['Liquid Epoxy Resin (DGEBA)', 'Solid Epoxy Resin', 'Bisphenol F Epoxy Resin']
  },
  {
    id: 'c-esterler',
    name_tr: 'Esterler',
    name_en: 'Esters',
    desc_tr: 'Boya, koruyucu vernik, baskı mürekkepleri ve endüstriyel yapıştırıcı formülasyonlarında, reçine sistemleriyle mükemmel uyum gösteren, ideal buharlaşma dengesi ve yüksek çözücülük sunan saflaştırılmış organik ester solventler.',
    desc_en: 'High-performance organic ester solvents offering excellent evaporation rates, pleasant odor profiles, and high solvency for resins, acrylic lacquers, polyurethane coatings, and gravure/flexographic printing inks.',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Etil Asetat', 'Butil Asetat', 'Metil Asetat', 'İzobutil Asetat'],
    examples_en: ['Ethyl Acetate', 'Butyl Acetate', 'Methyl Acetate', 'Isobutyl Acetate']
  },
  {
    id: 'c-glikoller',
    name_tr: 'Etilen ve Propilen Glikoller',
    name_en: 'Ethylene & Propylene Glycols',
    desc_tr: 'Endüstriyel soğutma ve ısı transfer sistemleri, otomotiv antifrizleri, polyester hammadde sentezleri, kozmetik ve deterjan formülleri için nemlendirici, donma noktası düşürücü çözücü glikol bileşikleri.',
    desc_en: 'Industrial and USP-grade glycols acting as highly efficient heat-transfer fluids, cryoprotectants, humectants, and chemical intermediates across automotive antifreeze, HVAC systems, food-processing loops, and cosmetics.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-9e62143f-5f71-4870-8ff1-8efbd37ed62e.jpg',
    examples_tr: ['Monopropilen Glikol (MPG USP / Tech)', 'Monoetilen Glikol (MEG)', 'Dietilen Glikol (DEG)'],
    examples_en: ['Monopropylene Glycol (MPG USP / Tech)', 'Monoethylene Glycol (MEG)', 'Diethylene Glycol (DEG)']
  },
  {
    id: 'c-fatty-asitler',
    name_tr: 'Fatty Asitler',
    name_en: 'Fatty Acids',
    desc_tr: 'Sabun, lüks kozmetik kremler, plastikleştiriciler, endüstriyel madeni yağlar, mumlar ve kauçuk vulkanizasyon sertleştiricileri için bitkisel ve hayvansal kaynaklardan distile edilmiş yüksek kaliteli organik yağ asitleri.',
    desc_en: 'Premium distilled vegetable-based saturated and unsaturated fatty acids used as key process agents in rubber compounding, plasticizers, industrial lubricants, metal soaps, personal care creams, and wax compounding.',
    imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Stearik Asit (Triple Pressed)', 'Oleik Asit', 'Distile Palm Yağı Asidi'],
    examples_en: ['Stearik Acid (Triple Pressed)', 'Oleic Acid', 'Distilled Palm Fatty Acid']
  },
  {
    id: 'c-formamitler',
    name_tr: 'Formamitler',
    name_en: 'Formamides',
    desc_tr: 'Akrilik elyaf yaş eğirme teknolojilerinde, farmasötik sentez reaksiyonlarında, böcek öldürücü agrokimya formüllerinde ve poliüretan kaplamalarda kullanılan yüksek saflıkta dipolar aprotik endüstriyel solventler.',
    desc_en: 'Highly polar, high-boiling dipolar aprotic solvents ideal for industrial acrylic fiber wet spinning, organic compound reactions, active pharmaceutical ingredient synthesis, and specialty coatings.',
    imageUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Dimetilformamid (DMF)', 'Monometilformamid', 'Formamid'],
    examples_en: ['Dimethylformamide (DMF)', 'Monomethylformamide', 'Formamide']
  },
  {
    id: 'c-genel-kimyasallar',
    name_tr: 'Genel Kimyasallar',
    name_en: 'General Chemicals',
    desc_tr: 'Küresel ağır sanayinin temel taşlarını oluşturan alkali hidroksit payetleri, mineral karbonatlar, asit-baz nötralize ediciler, çöktürücüler ve evrensel endüstriyel dökme reaktif hammadde bileşenleri.',
    desc_en: 'Essential commodity raw materials, pH adjusters, industrial alkaline flakes, and mineral carbonates forming the fundamental chemical building blocks of global heavy processing industries, water treatment, and metal industries.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Sodyum Hidroksit (Payet/Boncuk)', 'Kalsiyum Karbonat', 'Potasyum Hidroksit'],
    examples_en: ['Sodium Hydroxide (Flakes/Pearls)', 'Calcium Carbonate', 'Potassium Hydroxide']
  },
  {
    id: 'c-gida-yem',
    name_tr: 'Gıda ve Yem Sektörü',
    name_en: 'Food & Feed Sector',
    desc_tr: 'Gıda koruma teknolojilerinde küf/bakteri önleyici sertifikalı koruyucular, asitlik düzenleyiciler, nem tutucular, tat profili sabitleyiciler ve besi yemi formülasyonları için yüksek biyoyararlanımlı besin katkı maddeleri.',
    desc_en: 'Certified food-grade preservatives, metabolic pH buffers, texture stabilizers, and high-bioavailability amino acids and minerals engineered to optimize livestock nutrition, feed conversion rates, and shelf-life of commercial foods.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Potasyum Sorbat USP', 'Sodyum Benzoat', 'Kalsiyum Propiyonat', 'L-Lizin'],
    examples_en: ['Potassium Sorbate USP', 'Sodium Benzoate', 'Calcium Propionate', 'L-Lysine']
  },
  {
    id: 'c-gubre-zirai',
    name_tr: 'Gübre ve Zirai İlaç Sektörü',
    name_en: 'Fertilizer & Agro Sector',
    desc_tr: 'Bitki besleme fizyolojisini optimize etmek, mikro besin eksikliklerini gidermek, zirai ilaçların hedefe nüfuz etmesini ve emilimini artırmak için tasarlanmış yüksek çözünürlüklü şelatlı mineral tuzlar ve yardımcı aktifler.',
    desc_en: 'High-performance trace element chelates, soil conditioners, micronutrient salts, and active carrier adjuvants designed to optimize plant physiology, correct mineral deficiencies, and maximize crop protection absorption rates.',
    imageUrl: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Magnezyum Sülfat Heptahidrat', 'Çinko Sülfat Monohidrat', 'Aminoasit Şelatları'],
    examples_en: ['Magnesium Sulfate Heptahydrate', 'Zinc Sulfate Monohydrate', 'Amino Acid Chelates']
  },
  {
    id: 'c-hidrokarbonlar',
    name_tr: 'Hidrokarbonlar',
    name_en: 'Hydrocarbons',
    desc_tr: 'Kauçuk vulkanizasyonu, boya ve tiner imalatı, ağır metal gres arındırma işlemleri ve endüstriyel vernikler için yüksek saflıkta, kontrollü kuruma profillerine sahip aromatik ve alifatik hidrokarbon solvent fraksiyonları.',
    desc_en: 'Premium aromatic and aliphatic petroleum-based hydrocarbon fractions offering versatile evaporation curves and exceptional solvency for rubbers, heavy grease stripping, industrial varnishes, and adhesive compounding.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-3fed7df9-74b1-434b-bc26-f71376166ed8.png',
    examples_tr: ['Toluen', 'Ksilen (Orto/Meta/Para)', 'White Spirit (Solvent 40)', 'Heksan'],
    examples_en: ['Toluene', 'Xylene (Ortho/Meta/Para)', 'White Spirit', 'Hexane']
  },
  {
    id: 'c-izosiyanatlar',
    name_tr: 'İzosiyanatlar',
    name_en: 'Isocyanates',
    desc_tr: 'Sandviç panel sert yalıtımları, otomotiv esnek koltuk süngerleri, ayakkabı taban sistemleri ve özel yapışkan bağlayıcılar sentezinde reaktif cross-linker vazifesi gören yüksek kaliteli aromatik izosiyanat izomerleri (MDI & TDI).',
    desc_en: 'High-reactivity aromatic isocyanate monomers and prepolymers (MDI & TDI isomers) essential for synthesizing rigid polyurethane insulation cores, flexible slabstock comfort foams, footwear elastomers, and adhesive binders.',
    imageUrl: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['MDI (Polimerik Metilen Difenil Diizosiyanat)', 'TDI (Toluen Diizosiyanat 80/20)'],
    examples_en: ['MDI (Polymeric Methylene Diphenyl Diisocyanate)', 'TDI (Toluene Diisocyanate 80/20)']
  },
  {
    id: 'c-karisim-ajani',
    name_tr: 'Karışım Ajanı',
    name_en: 'Blending Agents',
    desc_tr: 'Sıvı formülasyonların depolama ömrünü uzatan, homojenliği koruyan, partiküllerin askıda kalmasını sağlayarak dibe çökmeyi ve faz ayrışmasını tamamen bloke eden özel proses stabilizatörleri ve yüzey aktif dispersanlar.',
    desc_en: 'Highly specialized surface-active stabilizers, rheology aids, and multi-component dispersion agents designed to eliminate sediment formation, prevent phase splitting, and maintain perfectly uniform product integrity.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-243306d7-0e3c-4dce-aae5-b300e1435e69.png',
    examples_tr: ['Homojenlik Arttırıcılar', 'Emülsiyon Stabilizatörleri', 'Dispersiyon Ajanları'],
    examples_en: ['Homogeneity Enhancers', 'Emulsion Stabilizers', 'Dispersion Agents']
  },
  {
    id: 'c-keklesme-onleyiciler',
    name_tr: 'Kekleşme Önleyiciler',
    name_en: 'Anti-Caking Agents',
    desc_tr: 'Toz inorganik kimyasalların, tuz kristallerinin ve kompleks gübrelerin higroskopik nem çekimini engelleyen, uzun süreli depolama ve denizaşırı taşımada kekleşmeyi önleyerek serbest akışkanlığı muhafaza eden mikronize silika ajanları.',
    desc_en: 'Ultra-fine synthetic amorphous silicas and specialized ferrocyanide complex salts designed to coat hygroscopic particles, preventing solid bridging, moisture-clumping, and compaction during bulk transit and storage.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-00cd4591-61c6-4905-8e97-d6aa24385f0b.png',
    examples_tr: ['Sodyum Ferrosiyanür (Sarı Prusat)', 'Amorf Silika (Silikon Dioksit)'],
    examples_en: ['Sodium Ferrocyanide', 'Amorphous Silica (Silicon Dioxide)']
  },
  {
    id: 'c-ketonlar',
    name_tr: 'Ketonlar',
    name_en: 'Ketones',
    desc_tr: 'Olağanüstü yüksek çözme yeteneği, hızlı uçuculuk ve kalıntı bırakmama karakteristikleriyle akrilik lake boyalar, vinil klorür kopolimerleri, yapıştırıcılar ve temizlik formülasyonlarında aranan aktif keton grubu solventler.',
    desc_en: 'Fast-evaporating active organic solvents possessing unparalleled solvency power for cellulose nitrate, vinyl, acrylic, rubber, and epoxy resin systems, highly demanded in printing, industrial lacquers, and adhesives.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-415342ea-6907-43e6-be26-7be0db4ae917.png',
    examples_tr: ['Aseton %99.9', 'Metil Etil Keton (MEK)', 'Metil İzobutil Keton (MIBK)'],
    examples_en: ['Acetone 99.9%', 'Methyl Ethyl Ketone (MEK)', 'Methyl Isobutyl Ketone (MIBK)']
  },
  {
    id: 'c-kivam-arttiricilar',
    name_tr: 'Kıvam Arttırıcılar',
    name_en: 'Thickeners',
    desc_tr: 'Su bazlı kaplamalar, kozmetik jeller, saç şampuanları ve sıvı deterjanlarda hedeflenen reolojik akış profilini, viskoziteyi, dikey yüzey tutunmasını sağlayan selüloz eterleri ve çapraz bağlı akrilik polimerleri.',
    desc_en: 'Specialized cellulose ethers, xanthan gums, and cross-linked polyacrylic polymers (carbomers) engineered to modify rheology, control yield stress, and build stable structural viscosity in coatings and personal care.',
    imageUrl: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Karbomer 940', 'Hidroksietil Selüloz (HEC)', 'Kandilila / Ksantan Sakızı'],
    examples_en: ['Carbomer 940', 'Hydroxyethyl Cellulose (HEC)', 'Candelilla / Xanthan Gum']
  },
  {
    id: 'c-klorlu-solventler',
    name_tr: 'Klorlu Solventler',
    name_en: 'Chlorinated Solvents',
    desc_tr: 'Ağır sanayi metal parçalarının yağdan arındırılması, poliüretan köpük şişirme prosesleri, reaksiyon ekstraksiyonları ve tekstil kuru temizleme uygulamaları için yanmaz, kararlı ve yüksek çözme gücüne sahip klorlu organik sıvılar.',
    desc_en: 'Non-flammable, heavy-duty chlorinated compounds offering low surface tension, high liquid density, and excellent degreasing power tailored for aerospace manufacturing, metal fabrication, and precise reaction extraction.',
    imageUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Metilen Klorür (Methylene Chloride / MDC)', 'Perkloretilen (PCE)', 'Trikloroflorometan'],
    examples_en: ['Methylene Chloride (MDC)', 'Perchloroethylene (PCE)', 'Trichlorofluoromethane']
  },
  {
    id: 'c-kopuk-kesici',
    name_tr: 'Köpük Kesici',
    name_en: 'Defoamers',
    desc_tr: 'Endüstriyel atık su arıtma ünitelerinde, kağıt hamuru proseslerinde, boya mikserlerinde ve biyolojik fermentasyon tanklarında köpük oluşumunu anında bloke eden ve mikro kabarcıkları patlatan yüksek stabilitede köpük gidericiler.',
    desc_en: 'Highly stable silicone emulsions and mineral-oil-based formulations engineered to instantly collapse macro-foam and de-aerate micro-bubbles in municipal wastewater plants, paper mills, and industrial paint grinding.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-ebdf1c68-e202-4df4-a9b4-aa04b6eed6a7.png',
    examples_tr: ['Silikon Bazlı Köpük Kesici Emülsiyonlar', 'Mineral Yağ Esaslı Köpük Kesiciler'],
    examples_en: ['Silicone-based Antifoam Emulsions', 'Mineral Oil-based Defoamers']
  },
  {
    id: 'c-koruyucular',
    name_tr: 'Koruyucular',
    name_en: 'Preservatives',
    desc_tr: 'Su bazlı yapıştırıcıların, sıvı kişisel bakım ürünlerinin, deterjanların ve kozmetiklerin mikrobiyal üreme, küflenme ve bozulmaya karşı raf ömrünü, renk ve koku stabilitesini koruyarak güvenle uzatan geniş spektrumlu aktifler.',
    desc_en: 'Broad-spectrum industrial biocides, parabens, and organic salt preservatives designed to safeguard water-based paints, polymer emulsions, and cosmetics from bacterial, yeast, and fungal degradation for extended storage.',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Fenoksietanol', 'Metilparaben', 'Sodyum Benzoat Granalı'],
    examples_en: ['Phenoxyethanol', 'Methylparaben', 'Sodium Benzoate Granular']
  },
  {
    id: 'c-lignosulfonatlar',
    name_tr: 'Lignosülfonatlar',
    name_en: 'Lignosulfonates',
    desc_tr: 'Hazır beton kalitesini artıran su azaltıcı süperakışkanlaştırıcı katkılar, kömür briketleme bağlayıcıları, dökümhane kum dayanım arttırıcıları ve tarım ilaçlarında dispersiyon sağlayan sülfonatlı doğal odun polimerleri.',
    desc_en: 'Sulfonated natural wood polymers derived from lignin, acting as powerful concrete water-reducers (superplasticizers), heavy coal briket pellet binders, dye dispersants, and agrochemical suspension stabilizers.',
    imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Sodyum Lignosülfonat', 'Kalsiyum Lignosülfonat'],
    examples_en: ['Sodium Lignosulfonate', 'Calcium Lignosulfonate']
  },
  {
    id: 'c-mdf-sektoru',
    name_tr: 'Mdf Sektörü',
    name_en: 'MDF Sector',
    desc_tr: 'Sunta, MDF, OSB ve lif levha panel imalatında ahşap liflerini yüksek mekanik dirençle bağlayan formaldehit reçineleri ve levhalara üstün rutubet ve su şişme koruması kazandıran yüksek saflıkta parafin emülsiyonları.',
    desc_en: 'Industrial-grade urea and melamine-formaldehyde bonding resins paired with highly stable paraffin wax emulsions designed to provide optimal fiber bonding, tensile strength, and hydrophobic swelling resistance in wood composite panels.',
    imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Üre Formaldehit Tutkalı', 'Melamin Formaldehit Reçineleri', 'Parafin Emülsiyonu'],
    examples_en: ['Urea Formaldehyde Adhesive', 'Melamine Formaldehyde Resins', 'Paraffin Emulsion']
  },
  {
    id: 'c-nmp',
    name_tr: 'NMP - N Metil Prolidon',
    name_en: 'NMP - N-Methyl-2-Pyrrolidone',
    desc_tr: 'Lityum-iyon pil elektrot kaplama prosesleri, mikroelektronik yarı iletken fotorezist soyma uygulamaları, rafineri aromatik hidrokarbon ekstraksiyonu ve zorlu polimer sentezleri için %99.9 saflıkta dipolar aprotik solvent.',
    desc_en: 'High-purity electronic and pharmaceutical-grade dipolar aprotic solvent essential for lithium-ion battery cathode casting, microelectronic wafer stripping, industrial polymer synthesis (polyimides), and petroleum gas extraction.',
    imageUrl: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['N-Metil-2-Pirrolidon (NMP) %99.9 USP/Electronic'],
    examples_en: ['N-Methyl-2-Pyrrolidone (NMP) 99.9% USP/Electronic']
  },
  {
    id: 'c-pigmentler',
    name_tr: 'Pigmentler',
    name_en: 'Pigments',
    desc_tr: 'Plastik masterbatchler, endüstriyel boyalar, ambalaj mürekkepleri ve kaplamalar için olağanüstü UV dayanımı, mükemmel örtücülük gücü, yüksek renk şiddeti ve termal stabilite sunan organik ve inorganik toz pigment boyar bileşikleri.',
    desc_en: 'High-purity organic, inorganic, and phthalocyanine pigments engineered to deliver exceptional lightfastness, thermal stability, easy dispersibility, and vibrant opacity in plastics, compounding, and heavy protective coatings.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Ftalosiyanin Mavisi (Beta 15:3)', 'Karbon Siyahı', 'Demir Oksit Sarı', 'Titanyum Dioksit'],
    examples_en: ['Phthalocyanine Blue (Beta 15:3)', 'Carbon Black', 'Iron Oxide Yellow', 'Titanium Dioxide']
  },
  {
    id: 'c-polyoller',
    name_tr: 'Polyoller',
    name_en: 'Polyols',
    desc_tr: 'Sandviç paneller, soğuk hava depoları, akustik yalıtım süngerleri, esnek blok köpükler ve poliüretan elastomer formülasyonları için hedeflenen hidroksil reaktivitesine sahip üst seviye polieter ve polyester poliol hammaddeleri.',
    desc_en: 'Tailored polyether and polyester polyols engineered with highly precise hydroxyl values and molecular weights for synthesizing rigid insulation boards, flexible comfort foams, durable polyurethanes, and joint sealants.',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Polieter Poliol (Esnek/Sert Köpük)', 'Polyester Poliol Alifatik', 'Kopolimer Poliol'],
    examples_en: ['Polyether Polyol (Flexible/Rigid)', 'Polyester Polyol Aliphatic', 'Copolymer Polyol']
  },
  {
    id: 'c-recine-sektoru',
    name_tr: 'Reçine Sektörü',
    name_en: 'Resin Sector',
    desc_tr: 'Cam elyaf takviyeli kompozit dökümler, mermer yapıştırıcıları, dökümhane kalıp bağlayıcıları ve yüksek mukavemetli marin jelkot uygulamaları için özel olarak üretilen doymamış polyester reçineleri ve alkid polimer sistemleri.',
    desc_en: 'High-performance unsaturated polyester resins (orthophthalic and isophthalic grades) and alkyd binders engineered for glass-fiber composites, marble bonding, heavy casting molds, and weathering-resistant marine gelcoats.',
    imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Doymamış Ortoptalik Polyester Reçine', 'İzofitalik Reçine', 'Alkid Reçineleri'],
    examples_en: ['Unsaturated Orthophthalic Polyester Resin', 'Isophthalic Resin', 'Alkyd Resins']
  },
  {
    id: 'c-seyreltme-ajani',
    name_tr: 'Seyreltme Ajanı',
    name_en: 'Diluting Agents',
    desc_tr: 'Boya, koruyucu vernik ve epoksi reçine formülasyonlarının uygulama viskozitesini (akışkanlığını) polimer yapısını ve mekanik mukavemetini bozmadan ayarlayan, yayılımı ve hava kabarcığı tahliyesini kolaylaştıran özel solvent seyrelticiler.',
    desc_en: 'Low-viscosity organic diluents designed to optimize paint, varnish, and resin application viscosity, dramatically improving surface leveling and drying times without compromising film-forming structures.',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Epoksi Monofonksiyonel Seyrelticiler', 'Keton Bazlı Seyreltici Çözeltiler'],
    examples_en: ['Epoxy Monofunctional Diluents', 'Ketone-based Diluent Blends']
  },
  {
    id: 'c-silikonlar',
    name_tr: 'Silikonlar',
    name_en: 'Silicones',
    desc_tr: 'Aşırı yüksek/düşük sıcaklık direnci, mükemmel su iticilik, UV dayanımı ve esneklik gerektiren sızdırmazlık kimyasalları, endüstriyel kalıp ayırıcılar, tekstil yumuşatıcı makro/mikro emülsiyonları için silikon polimerleri.',
    desc_en: 'Premium organo-functional silicone polymers, active fluids, and emulsions delivering extreme temperature stability, outstanding weathering/UV resistance, and hydrophobic release properties to sealants and textiles.',
    imageUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Silikon Kauçuk Katalizörleri', 'Amino Silikon Emülsiyonları', 'Kalıp Ayırıcı Silikon'],
    examples_en: ['Silicone Rubber Catalysts', 'Amino Silicone Emulsions', 'Mold Release Silicone']
  },
  {
    id: 'c-silikon-yaglari',
    name_tr: 'Silikon Yağları',
    name_en: 'Silicone Oils',
    desc_tr: 'Yüksek sıcaklık banyoları, elektrik trafoları dielektrik yalıtımı, köpük sönümleme formülleri, tekstil iplik kaydırıcılığı ve kozmetikler için farklı viskozite ağırlıklarında doğrusal polidimetilsiloksan (PDMS) sıvıları.',
    desc_en: 'Linear polydimethylsiloxane (PDMS) fluids available in a wide spectrum of calibrated viscosity weights, providing low surface tension, excellent thermal shear stability, dielectric insulation, and slip performance.',
    imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Dimetikon (PDMS) 100 / 350 / 1000 Viskozite'],
    examples_en: ['Dimethicone (PDMS) 100 / 350 / 1000 Viscosity']
  },
  {
    id: 'c-sulfoksitler',
    name_tr: 'Sülfoksitler',
    name_en: 'Sulfoxides',
    desc_tr: 'Tarım koruma emülsiyonlarında aktiflerin bitki dokularına derinlemesine nüfuz etmesini kolaylaştıran taşıyıcı çözücüler ve ilaç aktif maddelerinin (API) sentez ve saflaştırma adımlarında kullanılan dipolar aprotik sülfoksit solventler.',
    desc_en: 'Highly pure dimethyl sulfoxide (DMSO) serving as an outstanding, safe aprotic solvent carrier engineered for crop protection agrochemicals and pharmaceutical-grade organic synthesis extractions.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    examples_tr: ['Dimetil Sülfoksit (DMSO) %99.9 Pharma/Industrial'],
    examples_en: ['Dimethyl Sulfoxide (DMSO) 99.9% Pharma/Industrial']
  },
  {
    id: 'c-tasiyici-cozuculer',
    name_tr: 'Taşıyıcı ve Çözücüler',
    name_en: 'Carriers & Solvents',
    desc_tr: 'Tarımsal aktif maddelerin, endüstriyel temizleyicilerin ve kaplama formüllerinin yapısını bozmadan çözen, homojen mikron düzeyinde dispersiyon ve stabil raf ömrü sunan yüksek performanslı taşıyıcı çözücüler.',
    desc_en: 'Advanced functional carrier solvents engineered to dissolve complex active ingredients in agricultural crop protection, industrial degreasing, and specialty coatings, ensuring prolonged product stability.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-14f31b69-96ce-42ee-b04c-020a7811234d.png',
    examples_tr: ['Heksilen Glikol', 'Metil Etil Keton', 'Siklohekzanon'],
    examples_en: ['Hexylene Glycol', 'Methyl Ethyl Ketone', 'Cyclohexanone']
  },
  {
    id: 'c-tuzlar',
    name_tr: 'Tuzlar',
    name_en: 'Salts',
    desc_tr: 'Tekstil reaktif boyama banyolarında sabitleyici elektrolitler, endüstriyel su arıtma reçine rejenerasyon sistemleri ve toz deterjan imalatı için optimize edilmiş tane boyutunda susuz inorganik tuz mineral bileşikleri.',
    desc_en: 'Premium industrial-grade inorganic sodium and ammonium salts acting as critical chemical electrolytes, color fixatives, and fillers for textile dyeing, detergent formulations, and water softener systems.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-19ef8b1d-256a-4a97-831b-586cff6b96f1.png',
    examples_tr: ['Rafine Sodyum Klorür (Sanayi Tuzu)', 'Sodyum Sülfat Susuz', 'Amonyum Klorür'],
    examples_en: ['Refined Sodium Chloride', 'Sodium Sulfate Anhydrous', 'Ammonium Chloride']
  },
  {
    id: 'c-waxlar',
    name_tr: 'Waxlar',
    name_en: 'Waxes',
    desc_tr: 'Kauçuk formülasyonlarında yüzey çatlamasını engelleyen migrasyon koruyucular, ambalaj kağıdı nem bariyer kaplamaları, endüstriyel cilalar ve kozmetikler için rafine parafin, polietilen ve doğal wax polimer katkıları.',
    desc_en: 'Refined polyethylene, paraffin, and microcrystalline waxes providing high moisture barriers, abrasion resistance, slip control, anti-cracking migration ozone barriers in rubber compounds, and texturizing in cosmetics.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-52c50c6a-cedd-4690-9571-0e81c4a6d427.png',
    examples_tr: ['Polietilen Wax (PE Wax)', 'Parafin Wax (58/60)', 'Karnuba Waxı / Arı Balmumu'],
    examples_en: ['Polyethylene Wax (PE Wax)', 'Paraffin Wax (58/60)', 'Carnauba Wax / Beeswax']
  },
  {
    id: 'c-yaglar',
    name_tr: 'Yağlar',
    name_en: 'Oils',
    desc_tr: 'Metal talaşlı imalat soğutma ve kesme emülsiyonları, tekstil elyaf yumuşatıcıları, döküm sanayisi kalıp ayırıcıları ve kozmetikler için yüksek viskozite kararlılığına sahip mineral, sentetik ve doğal yağlar.',
    desc_en: 'Highly stable refined mineral oils, synthetic esters, and natural vegetable oils engineered to provide extreme pressure lubrication in metal machining cooling, coning lubrication in textile fiber spinning, and cosmetic emolliency.',
    imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-40af8fc0-ff7f-4d3f-a59a-aa6fa4c7a9d2.png',
    examples_tr: ['Hafif Likit Parafin (Kozmetik/İlaç Sınıfı)', 'Castor Yağı (Hint Yağı)', 'Tekstil İplik Yağları'],
    examples_en: ['Light Liquid Paraffin (Cosmetic/Pharma Grade)', 'Castor Oil', 'Textile Coning Oils']
  }
];

interface ProductsProps {
  lang: Language;
  products: Product[];
  sectors: Sector[];
  translations: any;
  selectedSectorId: string;
  setSelectedSectorId: (id: string) => void;
  onRequestQuote: (productId: string) => void;
}

export default function Products({
  lang,
  products,
  sectors,
  translations,
  selectedSectorId,
  setSelectedSectorId,
  onRequestQuote
}: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ChemicalCategory | null>(null);
  const [liveCategories, setLiveCategories] = useState<ChemicalCategory[]>(categories);

  useEffect(() => {
    if (!selectedCategory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCategory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCategory]);

  useEffect(() => {
    fetch('/api/public/products-by-category')
      .then(r => {
        if (!r.ok) {
          console.error(`[Products] products-by-category responded ${r.status}, showing static fallback`);
          return null;
        }
        return r.json();
      })
      .then((map: Record<string, {
        en: string[]; tr: string[];
        nameEn: string; nameTr: string;
        descEn: string; descTr: string;
        imageUrl: string;
      }> | null) => {
        if (!map) return;
        setLiveCategories(prev =>
          prev.map(cat => {
            const live = map[cat.id];
            if (!live) return cat;
            return {
              ...cat,
              name_en:      live.nameEn  || cat.name_en,
              name_tr:      live.nameTr  || cat.name_tr,
              desc_en:      live.descEn  || cat.desc_en,
              desc_tr:      live.descTr  || cat.desc_tr,
              imageUrl:     live.imageUrl || cat.imageUrl,
              examples_en:  live.en,
              examples_tr:  live.tr,
            };
          })
        );
      })
      .catch((err) => {
        // Falls back to the static category list above — but log so a broken
        // live-data merge doesn't go unnoticed while showing stale content.
        console.error('[Products] Failed to load live category data, showing static fallback:', err);
      });
  }, []);

  const filteredCategories = liveCategories.filter((cat) => {
    const term = searchTerm.toLowerCase();
    const name = lang === 'en' ? cat.name_en : cat.name_tr;
    const desc = lang === 'en' ? cat.desc_en : cat.desc_tr;
    const examples = lang === 'en' ? cat.examples_en : cat.examples_tr;

    const matchesSearch = (
      name.toLowerCase().includes(term) ||
      desc.toLowerCase().includes(term) ||
      examples.some((ex) => ex.toLowerCase().includes(term))
    );

    const matchesSector = !selectedSectorId || selectedSectorId === 'all' || categorySectorMap[cat.id]?.includes(selectedSectorId);

    return matchesSearch && matchesSector;
  });

  return (
    <section className="pt-12 sm:pt-24 bg-navy-950 text-slate-200 border-t border-white/10" id="products">
      <div className="w-full" id="products-section">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
            <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
            {lang === 'en' ? 'Bambu Export Portfolio' : 'Bambu Export Portföyü'}
          </p>
          <h2 className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.04]">
            {lang === 'en' ? 'Our Chemical Products' : 'Kimyasal Ürünlerimiz'}
          </h2>
          <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {lang === 'en'
              ? 'Explore our premium raw material portfolio. Select a category to see examples, specifications, and request immediate custom pricing.'
              : 'Birinci sınıf kimyasal hammadde portföyümüzü keşfedin. Detayları incelemek, tipik ürünleri görmek ve hızlı fiyat teklifi almak için bir kategori seçin.'}
          </p>
        </motion.div>

        {/* Sector Tabs/Categories Filter */}
        <div className="mb-10" id="products-sectors-filter">
          <p className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-[0.18em] mb-3">
            {lang === 'en' ? 'Filter by Industrial Sector' : 'Endüstriyel Sektöre Göre Filtrele'}
          </p>
          <div className="flex flex-wrap gap-2">
            {/* All Sectors Tab */}
            <button
              onClick={() => setSelectedSectorId('all')}
              aria-pressed={!selectedSectorId || selectedSectorId === 'all'}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-[13px] font-medium border transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                !selectedSectorId || selectedSectorId === 'all'
                  ? 'bg-white/15 text-white border-white/25'
                  : 'bg-navy-900 border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'All Sectors' : 'Tüm Sektörler'}</span>
            </button>

            {/* Individual Sector Tabs */}
            {sectors.map((sector) => {
              const IconComponent = sectorIconMap[sector.iconName] || Cpu;
              const sectorName = lang === 'en' ? sector.name_en : sector.name_tr;
              const isActive = selectedSectorId === sector.id;

              return (
                <button
                  key={sector.id}
                  onClick={() => setSelectedSectorId(sector.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-[13px] font-medium border transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    isActive
                      ? 'bg-white/15 text-white border-white/25'
                      : 'bg-navy-900 border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <IconComponent className="w-4 h-4" aria-hidden="true" />
                  <span>{sectorName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mb-8" id="products-search-container">
          <div className="relative">
            <Search className="w-[18px] h-[18px] text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="catalog-search-input"
              type="text"
              aria-label={lang === 'en' ? 'Search chemical categories or products' : 'Kimyasal kategorilerinde veya ürünlerde arama yapın'}
              placeholder={lang === 'en' ? 'Search chemical categories or products...' : 'Kimyasal kategorilerinde veya ürünlerde arama yapın...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-navy-900 border border-white/15 rounded-lg py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 shadow-sm focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
            />
          </div>
          {searchTerm && (
            <div className="text-right mt-2">
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs font-medium text-slate-400 hover:text-white transition-colors underline underline-offset-2"
              >
                {lang === 'en' ? 'Clear Search' : 'Aramayı Temizle'}
              </button>
            </div>
          )}
        </div>

        {/* Product Count Indicator */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8 px-1" id="products-count-header">
          <span className="text-[11px] font-mono font-medium text-slate-400 uppercase tracking-[0.18em]">
            {lang === 'en'
              ? `Showing ${filteredCategories.length} of ${liveCategories.length} Categories`
              : `${liveCategories.length} Kategoriden ${filteredCategories.length} Tanesi Gösteriliyor`}
          </span>
          {selectedSectorId && selectedSectorId !== 'all' && (
            <button
              onClick={() => setSelectedSectorId('all')}
              className="text-[13px] font-medium text-brand-orange hover:text-brand-orange-hover hover:underline underline-offset-2 flex items-center gap-1.5 transition-colors"
            >
              <span>{lang === 'en' ? 'Reset Sector Filter' : 'Sektör Filtresini Sıfırla'}</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Featured Categories — larger photographic tier when browsing the full catalog */}
        {filteredCategories.length > 6 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6" id="products-featured-grid">
            {filteredCategories.slice(0, 2).map((cat) => {
              const name = lang === 'en' ? cat.name_en : cat.name_tr;
              const desc = lang === 'en' ? cat.desc_en : cat.desc_tr;
              const examples = lang === 'en' ? cat.examples_en : cat.examples_tr;

              return (
                <motion.div
                  key={cat.id}
                  id={`product-card-${cat.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-navy-900/60 border border-white/10 rounded-md overflow-hidden hover:border-white/25 hover:shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer"
                  onClick={() => setSelectedCategory(cat)}
                >
                  <div>
                    <div className="h-52 sm:h-64 w-full overflow-hidden relative">
                      <img
                        src={cat.imageUrl}
                        alt={name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 sm:p-6 space-y-3">
                      <h3 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-tight line-clamp-1">
                        {name}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
                        {desc}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {examples.slice(0, 3).map((ex, idx) => (
                          <span key={idx} className="font-mono text-[10px] text-slate-400 bg-white/5 border border-white/5 px-2 py-1 rounded-md">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 pt-0 mt-auto">
                    <div className="flex items-center gap-1 text-[13px] font-medium text-brand-orange">
                      <span>{lang === 'en' ? 'View Details' : 'Detayları Gör'}</span>
                      <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Dynamic Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6" id="products-grid">
          {(filteredCategories.length > 6 ? filteredCategories.slice(2) : filteredCategories).map((cat, index) => {
            const name = lang === 'en' ? cat.name_en : cat.name_tr;
            const desc = lang === 'en' ? cat.desc_en : cat.desc_tr;
            const examples = lang === 'en' ? cat.examples_en : cat.examples_tr;

            return (
              <motion.div
                key={cat.id}
                id={`product-card-${cat.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index * 0.03, 0.3) }}
                className="bg-navy-900/60 border border-white/10 rounded-md overflow-hidden hover:border-white/25 hover:shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer"
                onClick={() => setSelectedCategory(cat)}
              >
                <div>
                  {/* Category Image */}
                  <div className="h-36 sm:h-44 w-full overflow-hidden relative">
                    <img
                      src={cat.imageUrl}
                      alt={name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 space-y-2">
                    <h3 className="font-display font-semibold text-base sm:text-lg text-white line-clamp-1">
                      {name}
                    </h3>
                    <p className="text-[13px] text-slate-400 leading-relaxed line-clamp-3">
                      {desc}
                    </p>
                    {examples.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {examples.slice(0, 2).map((ex, idx) => (
                          <span key={idx} className="font-mono text-[10px] text-slate-400 bg-white/5 border border-white/5 px-2 py-1 rounded-md truncate max-w-full">
                            {ex}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-4 sm:p-5 pt-0 mt-auto">
                  <div className="flex items-center gap-1 text-[13px] font-medium text-brand-orange mt-2">
                    <span>{lang === 'en' ? 'View Details' : 'Detayları Gör'}</span>
                    <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-20 bg-navy-900/40 border border-white/10 rounded-md" id="products-empty-state">
            <Layers className="w-10 h-10 text-slate-500 mx-auto mb-4" aria-hidden="true" />
            <p className="text-slate-400">
              {lang === 'en' ? 'No chemical categories found matching your search.' : 'Arama kriterlerinize uygun kimyasal kategorisi bulunamadı.'}
            </p>
            <button
              id="reset-catalog-btn"
              onClick={() => setSearchTerm('')}
              className="mt-4 text-sm font-medium text-brand-orange hover:text-brand-orange-hover hover:underline underline-offset-2 transition-colors"
            >
              {lang === 'en' ? 'Clear Filters' : 'Arama Filtresini Temizle'}
            </button>
          </div>
        )}

        {/* Full-bleed trade ledger band — the catalog chapter closes on the numbers */}
        <div className="relative left-1/2 -translate-x-1/2 w-screen mt-16 sm:mt-24" id="products-ledger-band">
          <div className="relative bg-navy-950 border-t-2 border-t-brand-orange overflow-hidden">
            <img
              src={heroBg}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-navy-950/80" aria-hidden="true" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
              <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
                <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
                {translations.hero_title_accent[lang]}
              </p>

              <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {[
                  { value: '35+', title: translations.stat_countries_title[lang], desc: translations.stat_countries_desc[lang] },
                  { value: '150+', title: translations.stat_products_title[lang], desc: translations.stat_products_desc[lang] },
                  { value: '45,000+', title: translations.stat_volume_title[lang], desc: translations.stat_volume_desc[lang] },
                  { value: '98%', title: translations.stat_satisfaction_title[lang], desc: translations.stat_satisfaction_desc[lang] },
                ].map((s) => (
                  <div key={s.title}>
                    <span className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-none tracking-tight text-white tabular-nums block">
                      {s.value}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300 block mt-4">
                      {s.title}
                    </span>
                    <span className="text-xs text-slate-400 block mt-1.5 leading-normal">
                      {s.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Detailed Product Category Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedCategory && (() => {
            const details = productDetails[selectedCategory.id];
            return (
              <motion.div 
                key="category-modal-wrapper"
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Backdrop */}
                <div
                  onClick={() => setSelectedCategory(null)}
                  className="absolute inset-0 bg-black/70 backdrop-blur-md"
                />

                {/* Modal Container */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 30 }}
                  transition={{ type: 'spring', duration: 0.45 }}
                  role="dialog"
                  aria-modal="true"
                  aria-label={lang === 'en' ? selectedCategory.name_en : selectedCategory.name_tr}
                  className="relative bg-navy-900 border border-white/10 w-full max-w-3xl rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-white"
                >
                  {/* Header Image — navy duotone, matching the Hero's photo treatment */}
                  <div className="h-60 sm:h-72 w-full overflow-hidden relative shrink-0">
                    <img
                      src={selectedCategory.imageUrl}
                      alt={lang === 'en' ? selectedCategory.name_en : selectedCategory.name_tr}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/40 to-navy-950/10 z-10" aria-hidden="true" />

                    {/* Close button */}
                    <button
                      onClick={() => setSelectedCategory(null)}
                      aria-label={lang === 'en' ? 'Close' : 'Kapat'}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-md bg-navy-950/70 hover:bg-navy-950/90 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>

                    <div className="absolute bottom-5 left-6 right-6 z-20">
                      <p className="flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-slate-200">
                        <span className="inline-block w-5 h-px bg-brand-orange" aria-hidden="true" />
                        {lang === 'en' ? 'Bambu Chemicals Group' : 'Bambu Kimya Grubu'}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-2 leading-tight">
                        {lang === 'en' ? selectedCategory.name_en : selectedCategory.name_tr}
                      </h3>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
                    
                    {/* Detailed Profile Description */}
                    <div className="space-y-2">
                      <h4 className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-[0.18em]">
                        {lang === 'en' ? 'Product Profile' : 'Ürün Profili'}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {lang === 'en' 
                          ? (details?.detailedDesc_en || selectedCategory.desc_en) 
                          : (details?.detailedDesc_tr || selectedCategory.desc_tr)}
                      </p>
                    </div>

                    {/* Typical Examples */}
                    <div className="space-y-3">
                      <h4 className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-[0.18em]">
                        {lang === 'en' ? 'Main Products & Grades' : 'Öne Çıkan Ürün ve Sınıflar'}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(lang === 'en' ? selectedCategory.examples_en : selectedCategory.examples_tr).map((ex, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 p-3 bg-navy-950/40 rounded-md border border-white/5 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" aria-hidden="true" />
                            <span className="font-medium text-slate-200">{ex}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Two-Column Specs: Kullanım Alanları & Avantajlar */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/5">
                      {/* Kullanım Alanları */}
                      <div className="space-y-3">
                        <h4 className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-[0.18em]">
                          {lang === 'en' ? 'Usage Areas' : 'Kullanım Alanları'}
                        </h4>
                        <ul className="space-y-2">
                          {((lang === 'en' ? details?.usageAreas_en : details?.usageAreas_tr) || []).map((area, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-primary shrink-0 mt-0.5" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Özellikler ve Avantajlar */}
                      <div className="space-y-3">
                        <h4 className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-[0.18em]">
                          {lang === 'en' ? 'Features & Advantages' : 'Özellikler ve Avantajlar'}
                        </h4>
                        <ul className="space-y-2">
                          {((lang === 'en' ? details?.features_en : details?.features_tr) || []).map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-primary shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Related Sectors */}
                    {details && (
                      <div className="space-y-3 pt-4 border-t border-white/5">
                        <h4 className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-[0.18em]">
                          {lang === 'en' ? 'Related Sectors' : 'İlişkili Sektörler'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(lang === 'en' ? details.sectors_en : details.sectors_tr).map((sec, idx) => (
                            <span key={idx} className="text-[11px] font-medium text-slate-300 bg-navy-950/80 border border-white/5 px-3 py-1.5 rounded-md">
                              {sec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Trust Specifications / Quality assurance banner */}
                    <div className="p-4 bg-navy-950/80 border border-white/5 border-l-2 border-l-brand-orange rounded-md flex gap-3.5 items-start">
                      <Award className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1">
                        <span className="text-xs font-semibold text-white block">
                          {lang === 'en' ? 'Quality & Certification Guaranteed' : 'Kalite ve Sertifika Güvencesi'}
                        </span>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {lang === 'en' 
                            ? 'All chemicals in this group are REACH compliant and sourced from certified global manufacturers. Complete TDS, MSDS, and analysis sheets are provided.' 
                            : 'Bu gruptaki tüm kimyasallar REACH uyumludur ve sertifikalı küresel üreticilerden tedarik edilmektedir. Analiz sertifikaları, MSDS ve TDS formları teslim edilir.'}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Footer Actions */}
                  <div className="p-6 border-t border-white/5 bg-navy-950 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between shrink-0">
                    <div className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.16em] text-center sm:text-left">
                      {lang === 'en' ? 'Inquiry Desk Ready' : 'Satış Masası Hazır'}
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className="px-5 py-2.5 bg-transparent text-slate-300 hover:text-white text-sm font-medium rounded-md border border-white/15 hover:border-white/40 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                      >
                        {lang === 'en' ? 'Close' : 'Kapat'}
                      </button>
                      <button
                        id={`modal-quote-btn-${selectedCategory.id}`}
                        onClick={() => {
                          const categoryName = lang === 'en' ? selectedCategory.name_en : selectedCategory.name_tr;
                          setSelectedCategory(null);
                          // Trigger contact routing process
                          onRequestQuote(categoryName);
                        }}
                        className="px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-semibold rounded-md transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Contact Us' : 'Bize Ulaşın'}</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>, document.body)}
    </section>
  );
}

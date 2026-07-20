export interface CategoryDetail {
  detailedDesc_tr: string;
  detailedDesc_en: string;
  usageAreas_tr: string[];
  usageAreas_en: string[];
  features_tr: string[];
  features_en: string[];
  sectors_tr: string[];
  sectors_en: string[];
}

export const productDetails: Record<string, CategoryDetail> = {
  'c-alkoller': {
    detailedDesc_tr: 'Endüstriyel solventler, ara kimyasal sentezleri ve yüksek saflık gerektiren dezenfektan formülasyonlarının temel bileşenini oluşturan alkoller grubumuz, dünya standartlarında saflık dereceleriyle sunulmaktadır. Üstün çözücü güçleri, optimize edilmiş uçuculuk profilleri ve formülasyon stabiliteleri sayesinde endüstriyel proseslerin verimliliğini maksimuma çıkarırlar. Proseslerinizde kalıntı bırakmayan temiz çalışma imkanı sunarlar.',
    detailedDesc_en: 'Our alcohol group forms the essential backbone of industrial solvents, intermediate chemical synthesis, and high-purity disinfectant formulations, offered at world-class purity standards. Thanks to their superior solvency power, optimized evaporation profiles, and formulation stability, they maximize industrial process efficiency.',
    usageAreas_tr: [
      'Matbaa mürekkepleri ve esnek ambalaj baskı çözücüleri',
      'Kişisel bakım, kozmetik ve medikal hijyen formülasyonları',
      'Sentetik reçine, cila ve vernik üretimi çözücü sistemleri',
      'İlaç sanayiinde reaksiyon ortamı ve ekstraksiyon solventi'
    ],
    usageAreas_en: [
      'Printing inks and flexible packaging solvent systems',
      'Personal care, cosmetics, and medical hygiene formulations',
      'Synthetic resin, lacquer, and varnish solvent systems',
      'Reaction medium and extraction solvent in pharmaceuticals'
    ],
    features_tr: [
      'Yüksek saflık derecesi (%99.9\'a varan saflık oranı)',
      'Kontrollü ve homojen buharlaşma hızı',
      'Mükemmel polarite ve geniş çözünürlük yelpazesi',
      'Sıkı kalite kontrol ve uluslararası sertifikasyon'
    ],
    features_en: [
      'High purity grade (up to 99.9% purity rate)',
      'Controlled and homogeneous evaporation speed',
      'Excellent polarity and wide solubility spectrum',
      'Strict quality control and international certification'
    ],
    sectors_tr: ['Matbaa & Ambalaj', 'Kozmetik & Hijyen', 'İlaç & Sağlık', 'Yapı Kimyasalları'],
    sectors_en: ['Printing & Packaging', 'Cosmetics & Hygiene', 'Pharma & Healthcare', 'Construction Chemicals']
  },
  'c-aminler': {
    detailedDesc_tr: 'Gaz arıtma proseslerinde asidik gazların (H2S, CO2) uzaklaştırılmasından, ziraat, deterjan ve kaplama sektörlerine kadar geniş bir yelpazede nötralize edici, korozyon önleyici ve kürleyici olarak görev alan işlevsel amin bileşikleridir. Yüksek reaktivite seviyeleri ve kararlı yapıları sayesinde modern kimyasal formülasyonların vazgeçilmez köşe taşlarıdır.',
    detailedDesc_en: 'Highly functional amine compounds serving as neutralizing agents, corrosion inhibitors, and curing agents across acid gas sweetening (H2S/CO2 removal), agriculture, detergents, and industrial coatings. Their high reactivity and structural stability make them indispensable in modern chemical formulations.',
    usageAreas_tr: [
      'Rafineri ve doğalgaz tesislerinde asit gazı yıkayıcı üniteler',
      'Sıvı deterjan ve şampuanlarda pH ayarlayıcı ve emülgatör',
      'Tarım ilaçlarında herbisit aktif madde çözücülüğü',
      'Poliüretan köpük üretim reaksiyonlarında katalizör'
    ],
    usageAreas_en: [
      'Acid gas scrubbing in refinery and natural gas plants',
      'pH adjuster and emulsifier in liquid detergents and shampoos',
      'Herbicide active ingredient solubilizer in agrochemicals',
      'Catalyst in polyurethane foam production reactions'
    ],
    features_tr: [
      'Üstün asit nötralizasyon kapasitesi ve pH stabilizasyonu',
      'Mükemmel su çözünürlüğü ve yüzey aktif özellikleri',
      'Korozyon önleyici koruyucu film oluşturma yeteneği',
      'Farklı viskozite ve kaynama noktası alternatifleri'
    ],
    features_en: [
      'Superior acid neutralization capacity and pH stabilization',
      'Excellent water solubility and surfactant properties',
      'Corrosion inhibiting protective film-forming ability',
      'Various viscosity and boiling point alternatives'
    ],
    sectors_tr: ['Petrol & Gaz Rafinerisi', 'Deterjan & Temizlik', 'Tarım & Ziraat', 'Poliüretan & Reçine'],
    sectors_en: ['Oil & Gas Refining', 'Detergents & Cleaning', 'Agriculture', 'Polyurethane & Resin']
  },
  'c-asitler': {
    detailedDesc_tr: 'Gıda korumadan metal sanayisine, tekstilden su şartlandırmaya kadar çok geniş bir uygulama alanına hitap eden zengin organik ve inorganik asit grubumuzdur. Proseslerinizde ideal pH kontrolünü sağlamak, kireç ve pas temizlemek, raf ömrünü uzatmak veya kimyasal sentez reaksiyonlarını tetiklemek için gereken teknik ve gıda sınıfı saflıklarda sunulmaktadır.',
    detailedDesc_en: 'Our comprehensive range of organic and inorganic acids caters to diverse fields from food preservation to metallurgy, textiles, and water treatment. Available in technical and food-grade purities needed to achieve precise pH control, descale metals, extend shelf-life, or trigger chemical syntheses.',
    usageAreas_tr: [
      'Gıdalarda doğal koruyucu, asitlik düzenleyici ve lezzet verici',
      'Metal yüzey işleme, dekapaj ve pas sökme banyoları',
      'Tekstil boyama banyolarında pH ayarlama ve renk sabitleme',
      'Endüstriyel temizleyiciler ve kireç çözücü formülleri'
    ],
    usageAreas_en: [
      'Natural preservative, acidity regulator, and flavor enhancer in foods',
      'Metal surface treatment, pickling, and rust removal baths',
      'pH adjustment and color fixation in textile dyeing baths',
      'Industrial cleaners and descaling formulations'
    ],
    features_tr: [
      'Tam kontrollü konsantrasyon ve yüksek saflık güvencesi',
      'Gıda kalitesinde uluslararası sertifikasyonlar (ISO, Halal)',
      'Hızlı ve güvenli çözünürlük karakteristiği',
      'Güçlü reaktivite ve mükemmel pH tamponlama'
    ],
    features_en: [
      'Fully controlled concentration and high purity assurance',
      'Food-grade international certifications (ISO, Halal)',
      'Fast and safe solubility characteristics',
      'Strong reactivity and excellent pH buffering'
    ],
    sectors_tr: ['Gıda & İçecek', 'Metal & Yüzey İşlem', 'Tekstil & Boyama', 'Endüstriyel Temizlik'],
    sectors_en: ['Food & Beverage', 'Metal & Surface Treatment', 'Textile & Dyeing', 'Industrial Cleaning']
  },
  'c-bitki-koklendirici': {
    detailedDesc_tr: 'Zirai üretimde köklenme hızını, hücre bölünmesini ve kılcal kök gelişimini maksimuma ulaştıran, bitki dokularında hormonsal dengeyi tetikleyen yüksek saflıkta bitki büyüme düzenleyicileridir. Fidan yetiştiriciliği, tarımsal Ar-Ge ve ticari seracılıkta bitkilerin adaptasyon başarısını ve rekoltesini ciddi oranda artırır.',
    detailedDesc_en: 'High-purity plant growth regulators that maximize rooting speed, cell division, and capillary root development, triggering hormonal balance in plant tissues. They significantly increase plant adaptation rates and yields in commercial nurseries and agriculture.',
    usageAreas_tr: [
      'Çelikle üretimde hızlı ve güçlü köklenme teşviki',
      'Fide şaşırtma işlemlerinde kök şokunu engelleme ve hızlı uyum',
      'Doku kültürü laboratuvarlarında hücre bölünmesi optimizasyonu',
      'Meyve ve sebzelerde çiçek tutumunu ve verimi artırma'
    ],
    usageAreas_en: [
      'Stimulating fast and strong rooting in vegetative cuttings',
      'Preventing root shock and easing transplanting in seedlings',
      'Optimizing cell division in tissue culture laboratories',
      'Enhancing flower retention and yield in fruits and vegetables'
    ],
    features_tr: [
      'Ultra yüksek aktif madde konsantrasyonu (%98-99 saflık)',
      'Kolay çözünürlük ve bitki dokularına hızlı nüfuz kabiliyeti',
      'Farklı uygulama yöntemlerine (daldırma, toz, püskürtme) uygunluk',
      'Yüksek stabilite ve uzun raf ömrü'
    ],
    features_en: [
      'Ultra-high active ingredient concentration (98-99% purity)',
      'Easy solubility and fast absorption into plant tissues',
      'Suitable for multiple application methods (dipping, powder, foliar)',
      'High stability and extended shelf life'
    ],
    sectors_tr: ['Tarım & Ziraat', 'Fidancılık & Seracılık', 'Bioteknoloji & Ar-Ge'],
    sectors_en: ['Agriculture & Crop Protection', 'Nursery & Horticulture', 'Biotech & R&D']
  },
  'c-boya-poliuretan': {
    detailedDesc_tr: 'Endüstriyel boya, mimari kaplamalar ve poliüretan sistemleri üreticileri için özel olarak sunduğumuz rutil titanyum dioksit, fonksiyonel reçineler, polimerik bağlayıcılar ve özel yüzey düzenleyici katkılardır. Ürünlerinize üstün örtücülük, mekanik mukavemet, UV dayanımı ve mükemmel renk stabilitesi kazandırır.',
    detailedDesc_en: 'Specialized rutile titanium dioxide, functional resins, polymeric binders, and leveling additives designed for industrial paint, architectural coatings, and polyurethane system manufacturers. They deliver superior opacity, mechanical strength, UV resistance, and excellent color stability.',
    usageAreas_tr: [
      'Endüstriyel, otomotiv ve mimari kaplama boyaları üretimi',
      'Esnek ve sert poliüretan köpük, elastomer ve yapıştırıcı sistemleri',
      'Yüzey düzeltme, parlaklık kazandırma ve pigment ıslatma formülleri',
      'Korozyona karşı koruyucu ağır sanayi astarları'
    ],
    usageAreas_en: [
      'Manufacturing of industrial, automotive, and architectural paints',
      'Flexible and rigid polyurethane foams, elastomers, and adhesives',
      'Surface leveling, gloss adjustment, and pigment wetting agents',
      'Corrosion-resistant heavy-duty industrial primers'
    ],
    features_tr: [
      'Mükemmel beyazlık, örtücülük ve ışık saçma performansı',
      'Üstün UV direnci ve dış ortam dayanımı',
      'Çok iyi dispersiyon özellikleri ve düşük viskozite etkisi',
      'Farklı reçine sistemleriyle kusursuz uyumluluk'
    ],
    features_en: [
      'Excellent whiteness, hiding power, and light scattering performance',
      'Superior UV resistance and outdoor durability',
      'Very easy dispersibility and low viscosity impact',
      'Flawless compatibility with various resin systems'
    ],
    sectors_tr: ['Boya & Kaplama', 'Poliüretan Sanayii', 'Otomotiv Yan Sanayi', 'İnşaat Kimyasalları'],
    sectors_en: ['Paint & Coatings', 'Polyurethane Industry', 'Automotive Aftermarket', 'Construction Chemicals']
  },
  'c-deterjan-kozmetik': {
    detailedDesc_tr: 'Kişisel bakım formüllerinden ağır sanayi temizleyicilerine kadar geniş bir yelpazede yüksek temizleme, köpük stabilizasyonu ve viskozite kontrolü sağlayan birinci sınıf sürfaktanlar, aktif emülgatörler ve nemlendiriciler grubumuzdur. Ciltle uyumlu yumuşak formüllerden, yağ çözme gücü zirvede olan endüstriyel kimyasallara kadar kararlı hammaddeler barındırır.',
    detailedDesc_en: 'Our premium surfactants, active emulsifiers, and humectants deliver high cleansing, foam stabilization, and viscosity control from personal care formulations to heavy industrial cleaners. Ranging from skin-friendly gentle ingredients to high-power industrial degreasers.',
    usageAreas_tr: [
      'Sıvı sabun, şampuan, duş jeli ve kozmetik krem formülasyonları',
      'Evsel bulaşık, çamaşır deterjanı ve ev temizlik ürünleri',
      'Endüstriyel sert yüzey temizleyicileri ve oto şampuanları',
      'Kozmetiklerde viskozite ayarlama ve nem hapsetme'
    ],
    usageAreas_en: [
      'Liquid soap, shampoo, shower gel, and cosmetic cream formulations',
      'Household dishwashing, laundry detergent, and home care products',
      'Industrial hard surface cleaners and automotive shampoos',
      'Viscosity adjustment and moisture retention in cosmetics'
    ],
    features_tr: [
      'Dermatolojik açıdan güvenli, yüksek saflıkta hammaddeler',
      'Mükemmel köpürme kalitesi ve yoğun köpük kararlılığı',
      'Çok iyi elektrolit ve tuz uyumluluğu ile viskozite kontrolü',
      'Kolayca biyobozunabilir, çevre dostu aktifler'
    ],
    features_en: [
      'Dermatologically safe, high-purity raw materials',
      'Excellent foaming properties and rich lather stability',
      'Very good electrolyte and salt compatibility for viscosity control',
      'Highly biodegradable, eco-friendly active agents'
    ],
    sectors_tr: ['Kozmetik & Kişisel Bakım', 'Evsel Deterjan', 'Endüstriyel Temizlik', 'Tekstil & Islatma'],
    sectors_en: ['Cosmetics & Personal Care', 'Household Detergents', 'Industrial Cleaning', 'Textiles & Wetting']
  },
  'c-diger-kimyasallar': {
    detailedDesc_tr: 'Özel Ar-Ge projeleri, spesifik proses reaktifleri ve niş sanayi kolları için titizlikle tedarik ettiğimiz katı ve sıvı inorganik kimyasallar ile proses yardımcılarıdır. Belli standartlardaki saflık, tane boyutu ve nem değerleriyle, işletmenizin kritik üretim adımlarında sıfır hata ile çalışmasını destekleriz.',
    detailedDesc_en: 'Specialty solid and liquid inorganic chemicals and process aids meticulously sourced for custom R&D projects, specific process reagents, and niche industrial branches. With precise purity, particle size, and moisture specifications, we ensure flawless operations.',
    usageAreas_tr: [
      'Su ve atık su arıtma tesislerinde çöktürme ve dezenfeksiyon',
      'Kimya sanayiinde katalizör, yükseltgen ve proses ara ürünleri',
      'Döküm, emaye, cam ve seramik imalatı fırın katkıları',
      'Tekstil boyama banyoları ve kağıt hamuru beyazlatma işlemleri'
    ],
    usageAreas_en: [
      'Flocculation and disinfection in water and wastewater plants',
      'Catalysts, oxidizers, and process intermediates in chemistry',
      'Furnace additives in foundry, enamel, glass, and ceramics',
      'Textile dyeing baths and pulp whitening processes'
    ],
    features_tr: [
      'Proses ihtiyaçlarına özel ayarlanmış tane boyutu ve viskozite',
      'Kararlı kimyasal analiz değerleri ve düşük empürite oranları',
      'Güvenli ve sertifikalı tedarik zinciri',
      'Geniş ambalajlama (torba, IBC, varil) alternatifleri'
    ],
    features_en: [
      'Custom calibrated particle size and viscosity for process needs',
      'Stable chemical analysis specifications and low impurities',
      'Secure and certified global supply chain',
      'Diverse packaging (bag, IBC, drum) alternatives'
    ],
    sectors_tr: ['Su Arıtma & Çevre', 'Ar-Ge & Özel İmalat', 'Cam & Seramik', 'Genel Kimya'],
    sectors_en: ['Water Treatment & Environment', 'R&D & Specialty Mfg', 'Glass & Ceramics', 'General Chemicals']
  },
  'c-emulgatorler': {
    detailedDesc_tr: 'Su-yağ veya yağ-su sistemlerinde yüzey gerilimini düşürerek faz ayrışmasını tamamen bloke eden, formülasyonların stabilitesini artıran yüksek performanslı emülgatör çözümlerimizdir. Kozmetikten tarıma, gıdadan endüstriyel boyalara kadar her formülasyon tipine uygun HLB (Hidrofilik-Lipofilik Denge) değerlerinde ürünler içerir.',
    detailedDesc_en: 'High-performance emulsifier solutions that lower interfacial tension in oil-in-water or water-in-oil systems, completely preventing phase separation. Our range covers various HLB (Hydrophilic-Lipophilic Balance) values suitable for cosmetics, agriculture, food, and industrial coatings.',
    usageAreas_tr: [
      'Kozmetik krem, losyon ve merhem formülasyonu stabilizasyonu',
      'Tarım ilaçlarında emülsifiye konsantre (EC) formüller',
      'Su bazlı endüstriyel yağlar ve metal işleme sıvıları',
      'Gıda ürünlerinde doku iyileştirme ve faz kararlılığı'
    ],
    usageAreas_en: [
      'Stabilization of cosmetic creams, lotions, and ointments',
      'Emulsifiable concentrate (EC) formulations in crop protection',
      'Water-soluble industrial lubricants and metalworking fluids',
      'Texture improvement and phase stability in food products'
    ],
    features_tr: [
      'Hassas şekilde kalibre edilmiş HLB değerleri',
      'Aşırı sıcaklık değişimlerinde dahi mükemmel faz kararlılığı',
      'Düşük dozajlarda bile yüksek verimlilik',
      'Kokusuz, berrak ve formülasyon rengini bozmayan yapı'
    ],
    features_en: [
      'Precisely calibrated HLB values',
      'Excellent phase stability even under extreme temperatures',
      'High efficiency even at low dosage rates',
      'Odorless, clear structure that preserves formulation color'
    ],
    sectors_tr: ['Kozmetik & İlaç', 'Tarım & Ziraat', 'Metal İşleme Yağları', 'Gıda Sanayii'],
    sectors_en: ['Cosmetics & Pharma', 'Agriculture & Agro', 'Metalworking Lubricants', 'Food Industry']
  },
  'c-epoksi-seyreltici': {
    detailedDesc_tr: 'Epoksi reçine sistemlerinin viskozitesini mekanik özellikleri zayıflatmadan düşürmek, zemin kaplamalarında ve yapıştırıcılarda mükemmel yüzey yayılımı elde etmek için üretilen glisidil eter esaslı reaktif seyrelticilerdir. Pigmentlerin ıslatılmasını kolaylaştırır ve kürlenmiş epoksinin darbe dayanımını optimize ederler.',
    detailedDesc_en: 'Glycidyl ether-based reactive diluents engineered to lower epoxy resin viscosity without compromising mechanical properties, achieving excellent surface leveling in coatings and adhesives. They enhance pigment wetting and optimize the impact resistance of cured epoxies.',
    usageAreas_tr: [
      'Solventsiz epoksi zemin kaplamaları ve astar formülasyonları',
      'Epoksi esaslı yapıştırıcı, derz dolgu ve harçlar',
      'Rüzgar enerjisi kompozitleri ve laminasyon uygulamaları',
      'Pigment pastaları ve döküm tipi epoksi sistemleri'
    ],
    usageAreas_en: [
      'Solvent-free epoxy floor coatings and primer formulations',
      'Epoxy-based adhesives, grouts, and mortars',
      'Wind energy composites and lamination applications',
      'Pigment pastes and casting epoxy systems'
    ],
    features_tr: [
      'Mükemmel viskozite düşürme verimliliği',
      'Düşük uçuculuk ve minimal koku salınımı',
      'Reçine moleküler yapısına katılarak crosslink\'i destekleme',
      'Daha iyi yüzey ıslatma ve hava kabarcığı tahliyesi'
    ],
    features_en: [
      'Excellent viscosity reduction efficiency',
      'Low volatility and minimal odor release',
      'Participates in polymer crosslinking by bonding with resins',
      'Improved surface wetting and fast air bubble release'
    ],
    sectors_tr: ['Zemin Kaplama', 'Kompozit & Havacılık', 'Boya & Kimya', 'Yapı & İnşaat'],
    sectors_en: ['Floor Coatings', 'Composites & Aerospace', 'Paint & Chemicals', 'Construction & Building']
  },
  'c-epoksi-sertlestirici': {
    detailedDesc_tr: 'Epoksi reçinelerin kürlenme reaksiyonunu tam olarak kontrol eden, yüksek çapraz bağlanma yoğunluğu sağlayan poliamid, amidoamin ve sikloalifatik amin sertleştiricilerdir. Ağır sanayi zeminlerinde, denizcilik boyalarında ve yapısal yapıştırıcılarda mükemmel sertlik, kimyasal mukavemet ve aşınma direnci sağlar.',
    detailedDesc_en: 'Premium polyamide, amidoamine, and cycloaliphatic amine curing agents designed to control the epoxy crosslinking reaction. They deliver exceptional hardness, chemical resistance, and wear stability in industrial floors, marine paints, and structural adhesives.',
    usageAreas_tr: [
      'Ağır korozyona maruz kalan denizcilik ve gemi boyaları',
      'Fabrika zeminleri ve otopark epoksi kaplamaları',
      'Yapısal güçlendirme karbon fiber laminasyon sistemleri',
      'Elektrik yalıtımlı döküm ve ankraj kimyasalları'
    ],
    usageAreas_en: [
      'Marine and protective coatings exposed to severe corrosion',
      'Factory floor and car park epoxy coatings',
      'Structural reinforcement carbon fiber lamination systems',
      'Electrical casting and anchoring chemicals'
    ],
    features_tr: [
      'Farklı sıcaklıklarda ayarlanabilir jelleşme ve kuruma süreleri',
      'Nemli yüzeylerde dahi kusursuz yapışma performansı',
      'Asit, alkali, tuzlu su ve solventlere karşı tam koruma',
      'Mükemmel renk stabilitesi ve sararma direnci'
    ],
    features_en: [
      'Adjustable gelation and drying times at various temperatures',
      'Flawless adhesion performance even on damp surfaces',
      'Complete protection against acids, alkalis, salt water, and solvents',
      'Excellent color stability and yellowing resistance'
    ],
    sectors_tr: ['Ağır Sanayi Boyaları', 'İnşaat & Yapı Kimyasalları', 'Denizcilik (Marine)', 'Kompozit'],
    sectors_en: ['Heavy-Duty Protective Coatings', 'Construction Chemicals', 'Marine & Shipbuilding', 'Composites']
  },
  'c-epoksi-recineler': {
    detailedDesc_tr: 'Sıvı ve katı bisfenol A / bisfenol F esaslı epoksi reçinelerimiz, ağır yük taşıyan zeminlerden havacılık kompozitlerine kadar en yüksek standartlarda mekanik dayanıklılık ve yapışma gücü sunar. Mükemmel kimyasal kararlılıkları sayesinde asidik ve bazik ortamlarda yapısını korur, uzun ömürlü çözümler sağlar.',
    detailedDesc_en: 'Our liquid and solid bisphenol-A / bisphenol-F based epoxy resins deliver the highest mechanical durability and bonding strength from heavy-duty floors to aerospace composites. Their excellent chemical stability ensures structural integrity in acidic and alkaline environments.',
    usageAreas_tr: [
      'Endüstriyel zemin self-leveling ve rulo tipi kaplamalar',
      'Çelik yapıların korozyon önleyici epoksi astarları',
      'Rüzgar gülü kanadı kompozit dökümleri',
      'Taş, mermer ve beton yapıştırıcı jel ve macunları'
    ],
    usageAreas_en: [
      'Industrial floor self-leveling and roller-applied coatings',
      'Corrosion-preventive epoxy primers for steel structures',
      'Wind turbine rotor blade composite castings',
      'Stone, marble, and concrete adhesive gels and putties'
    ],
    features_tr: [
      'Olağanüstü yüksek çekme, kopma ve darbe direnci',
      'Büzülme (çekme) yapmayan kararlı kürlenme profili',
      'Beton, çelik ve ahşaba kusursuz aderans yapışma gücü',
      'Dielektrik özellikleri ile mükemmel elektrik yalıtımı'
    ],
    features_en: [
      'Outstanding tensile, flexural, and impact resistance',
      'Zero-shrinkage stable curing profile',
      'Flawless adhesion strength to concrete, steel, and wood',
      'Excellent electrical insulation with dielectric properties'
    ],
    sectors_tr: ['Zemin & Kaplama', 'Kompozit & Enerji', 'Yapıştırıcı Sanayii', 'Elektrik & Elektronik'],
    sectors_en: ['Flooring & Coating', 'Composites & Energy', 'Adhesive Industry', 'Electrical & Electronics']
  },
  'c-esterler': {
    detailedDesc_tr: 'Boya, koruyucu lak, vernik ve esnek ambalaj mürekkeplerinde mükemmel uçuculuk dengesi ve güçlü çözücülük sunan saflaştırılmış organik ester solventlerdir. Aktif çözme kapasiteleri, reçine sistemlerinin viskozitesini hızla düşürerek homojen, pürüzsüz ve parlak film oluşumunu garantiler.',
    detailedDesc_en: 'Purified organic ester solvents offering excellent volatility balance and powerful solvency for paints, protective lacquers, varnishes, and flexible packaging inks. Their active dissolving capacity rapidly lowers resin viscosity to guarantee smooth and glossy film formation.',
    usageAreas_tr: [
      'Fleksografik ve rotogravür ambalaj baskı mürekkepleri',
      'Otomotiv, mobilya ve endüstriyel metal boya formülasyonları',
      'Akrilik, selülozik ve poliüretan tiner karışımları',
      'Deri finisaj işlemleri ve yapıştırıcı üretimi'
    ],
    usageAreas_en: [
      'Flexographic and rotogravure packaging printing inks',
      'Automotive, furniture, and industrial metal paint formulations',
      'Acrylic, cellulosic, and polyurethane thinner blends',
      'Leather finishing operations and adhesive manufacturing'
    ],
    features_tr: [
      'Dengeli ve optimize edilmiş buharlaşma profili',
      'Reçineler, nitroseüloz ve poliüretanlarla mükemmel uyum',
      'Temiz, keskin kokusuz, yüksek saflıkta üretim',
      'Düşük toksisite ve çevre mevzuatlarına uygunluk'
    ],
    features_en: [
      'Balanced and optimized evaporation profile',
      'Excellent compatibility with resins, nitrocellulose, and polyurethanes',
      'Clean, highly pure production with no sharp odor',
      'Low toxicity and compliance with environmental standards'
    ],
    sectors_tr: ['Ambalaj & Matbaa', 'Boya & Vernik', 'Kimyasal Formülasyon', 'Deri Sanayii'],
    sectors_en: ['Packaging & Printing', 'Paint & Varnish', 'Chemical Formulation', 'Leather Industry']
  },
  'c-glikoller': {
    detailedDesc_tr: 'Endüstriyel soğutma, HVAC sistemleri, antifriz formülasyonları, polyester elyaf sentezi ve kozmetik/deterjan formüllerinde nem tutucu, çözücü ve donma noktası düşürücü olarak işlev gören yüksek kaliteli etilen ve propilen glikol türevlerimizdir. Proseslerinizde yüksek termal kararlılık sağlar.',
    detailedDesc_en: 'High-quality ethylene and propylene glycol derivatives acting as humectants, solvents, and freezing point depressants across industrial cooling, HVAC systems, antifreeze formulations, polyester fiber synthesis, and cosmetics. They ensure high thermal stability.',
    usageAreas_tr: [
      'Endüstriyel soğutma çevrimleri ve bina HVAC antifriz sistemleri',
      'Kozmetik, şampuan ve ıslak mendil formüllerinde nemlendirici',
      'Polyester reçine, alkid ve plastikleştirici sentez hammaddesi',
      'Çimento öğütme kolaylaştırıcı ve gaz kurutma sistemleri'
    ],
    usageAreas_en: [
      'Industrial cooling loops and building HVAC antifreeze systems',
      'Humectant in cosmetics, shampoos, and wet wipe formulations',
      'Raw material for polyester resin, alkyd, and plasticizer synthesis',
      'Cement grinding aid and gas dehydration systems'
    ],
    features_tr: [
      'Olağanüstü donma önleme ve kaynama noktası yükseltme gücü',
      'USP (Gıda/Kozmetik) ve Teknik sınıf alternatifler',
      'Yüksek ısıl iletkenlik ve korozyon yapmayan kararlı yapı',
      'Su ile her oranda mükemmel ve homojen karışabilme'
    ],
    features_en: [
      'Exceptional anti-freezing and boiling point elevation power',
      'USP (Food/Cosmetic) and Technical grade alternatives',
      'High thermal conductivity and non-corrosive stable structure',
      'Perfect and homogeneous miscibility with water at all ratios'
    ],
    sectors_tr: ['Enerji & HVAC', 'Kozmetik & Kimya', 'Otomotiv Kimyasalları', 'Plastik & Polimer'],
    sectors_en: ['Energy & HVAC', 'Cosmetics & Chemicals', 'Automotive Chemicals', 'Plastics & Polymers']
  },
  'c-fatty-asitler': {
    detailedDesc_tr: 'Sabun sabitleştiricilerden, endüstriyel metalik sabunlara, kauçuk sertleştiricilerinden kozmetik kremlere kadar çok çeşitli üretim kollarında proses kolaylaştırıcı ve yapısal stabilizatör olarak görev yapan, bitkisel ve hayvansal kaynaklı distile yağ asitleridir. Kararlı doymuş/doymamış asit oranlarıyla yüksek formül tutarlılığı sağlarlar.',
    detailedDesc_en: 'Distilled saturated and unsaturated fatty acids derived from vegetable and animal sources, acting as process aids and structural stabilizers from soap manufacturing to industrial metallic soaps, rubber vulcanization, and cosmetic creams. They ensure high formulation consistency.',
    usageAreas_tr: [
      'Kauçuk ve lastik imalatında vulkanizasyon aktivatörü',
      'Kozmetik krem, emülsiyon ve losyonlarda kıvam verici',
      'Madeni yağ gres üretimi ve metal sabunları sentezi',
      'Tekstil kimyasalları, yumuşatıcı ve mum imalatı'
    ],
    usageAreas_en: [
      'Vulcanization activator in rubber and tire manufacturing',
      'Thickener in cosmetic creams, emulsions, and lotions',
      'Lubricating grease production and metal soaps synthesis',
      'Textile chemicals, softeners, and wax compounding'
    ],
    features_tr: [
      'Dengeli asit ve iyot değerleriyle yüksek formül tutarlılığı',
      'Triple Pressed (Üç kez preslenmiş) ultra saflıkta stearik asitler',
      'Yüksek sıcaklıklarda mükemmel renk ve termal kararlılık',
      'Yüzey aktif ve kaydırıcı özellikler'
    ],
    features_en: [
      'High formulation consistency with balanced acid and iodine values',
      'Triple Pressed ultra-pure stearic acids available',
      'Excellent color and thermal stability at high temperatures',
      'Surface-active and lubricant properties'
    ],
    sectors_tr: ['Lastik & Kauçuk', 'Kozmetik & Kişisel Bakım', 'Madeni Yağ & Gres', 'Tekstil Kimyasalları'],
    sectors_en: ['Tires & Rubber', 'Cosmetics & Personal Care', 'Lubricants & Grease', 'Textile Chemicals']
  },
  'c-formamitler': {
    detailedDesc_tr: 'Akrilik elyaf yaş eğirme teknolojilerinde, farmasötik sentez reaksiyonlarında, zirai kimyasal formüllerinde ve zorlu poliüretan reçinelerinde solvent veya reaktif olarak kullanılan yüksek saflıkta dipolar aprotik endüstriyel solventlerdir. Zorlu polimerleri ve organik bileşikleri çözme kapasiteleri mükemmeldir.',
    detailedDesc_en: 'High-purity dipolar aprotic industrial solvents used as reaction solvents or reactants in acrylic fiber wet spinning, active pharmaceutical ingredient (API) synthesis, agricultural formulas, and advanced polyurethane resins. Unparalleled polymer dissolving power.',
    usageAreas_tr: [
      'Tekstil sektöründe akrilik (orlon) elyaf çekim banyoları',
      'İlaç sanayiinde API (aktif ham madde) sentez solventi',
      'Agrokimyasal formülasyonlarda etkin madde taşıyıcı',
      'Katalizör temizleme ve elektrokimyasal piller'
    ],
    usageAreas_en: [
      'Acrylic (orlon) fiber spinning baths in textiles',
      'API (active pharmaceutical ingredient) synthesis solvent',
      'Active ingredient carrier in agrochemical formulations',
      'Catalyst washing and electrochemical batteries'
    ],
    features_tr: [
      'Çok yüksek polarite ve yüksek kaynama noktası',
      'Geniş bir sıcaklık aralığında sıvı faz kararlılığı',
      'Birçok inorganik tuz ve polimeri çözebilme yeteneği',
      'Düşük nem oranı ve stabil saf formülasyon kalitesi'
    ],
    features_en: [
      'Very high polarity and high boiling point',
      'Liquid phase stability over a wide temperature range',
      'Exceptional ability to dissolve various inorganic salts and polymers',
      'Low moisture content and highly stable formulations'
    ],
    sectors_tr: ['Tekstil Elyaf', 'İlaç Sentezi', 'Tarım Kimyasalları', 'Elektronik & Batarya'],
    sectors_en: ['Textile Fiber', 'Pharmaceutical Synthesis', 'Agrochemicals', 'Electronics & Batteries']
  },
  'c-genel-kimyasallar': {
    detailedDesc_tr: 'Endüstriyel üretimin ve ağır sanayinin temel kimyasal yapı taşlarını oluşturan sodyum hidroksit, potasyum hidroksit ve mineral karbonat türevlerimizdir. pH ayarlamadan nötralizasyona, çöktürmeden sabunlaşma reaksiyonlarına kadar işletmelerin en yüksek hacimli hammadde ihtiyaçlarını sürekli ve standart analiz güvencesiyle temin ediyoruz.',
    detailedDesc_en: 'Our sodium hydroxide, potassium hydroxide, and mineral carbonate derivatives form the fundamental building blocks of heavy industrial processing. From pH adjustment to neutralization, precipitation, and saponification, we supply your bulk chemical needs with analytical consistency.',
    usageAreas_tr: [
      'Deterjan, sabun üretimi ve sabunlaştırma reaksiyonları',
      'Atık su arıtma tesislerinde asit nötralizasyonu ve pH ayarı',
      'Kağıt hamuru üretimi ve selüloz işleme prosesleri',
      'Gıda, metal dekapajı, alüminyum eloksal banyoları'
    ],
    usageAreas_en: [
      'Detergent, soap manufacturing, and saponification reactions',
      'Acid neutralization and pH adjustment in wastewater plants',
      'Pulp manufacturing and cellulose processing lines',
      'Food processing, metal pickling, and aluminum anodizing baths'
    ],
    features_tr: [
      'Yüksek alkali/aktif madde konsantrasyonu',
      'Düşük ağır metal ve demir içeriği ile temiz prosesler',
      'Payet, boncuk, granül veya sıvı form alternatifleri',
      'Hızlı ve tam çözünürlük performansı'
    ],
    features_en: [
      'High alkali/active substance concentration',
      'Low heavy metal and iron content for clean processing',
      'Flake, pearl, granular, or liquid form alternatives',
      'Fast and complete dissolution performance'
    ],
    sectors_tr: ['Genel Kimya Sanayii', 'Su Arıtma & Çevre', 'Kağıt & Karton', 'Deterjan & Sabun'],
    sectors_en: ['General Chemical Industry', 'Water & Environment', 'Paper & Pulp', 'Detergent & Soap']
  },
  'c-gida-yem': {
    detailedDesc_tr: 'Gıda güvenliği ve hayvan besleme standartlarına tam uyumlu, uluslararası kalite sertifikalı (GMP+, ISO, Helal, Kosher) koruyucu, asitlik düzenleyici ve amino asit mineral katkılarımızdır. Ürünlerin raf ömrünü uzatır, mikrobiyal riskleri önler ve besin değerlerini optimize ederek son tüketiciye güvenli gıdalar ulaşmasını sağlar.',
    detailedDesc_en: 'Our certified food and feed additives (GMP+, ISO, Halal, Kosher) act as high-efficiency preservatives, acidity regulators, and amino acids. They extend shelf-life, prevent microbial growth, and optimize nutritional profiles to deliver safe final products.',
    usageAreas_tr: [
      'Fırıncılık, süt ürünleri ve içeceklerde koruma ve lezzet sabitleme',
      'Karma hayvan yemlerinde besinsel emilim ve verim artırıcı katkılar',
      'Konserve, sos ve hazır gıdalarda pH kontrolü ve bozulma önleme',
      'Hayvan sağlığı için lizin, metiyonin ve şelatlı mineral takviyesi'
    ],
    usageAreas_en: [
      'Preservation and flavor stabilizing in bakery, dairy, and beverages',
      'Nutritional absorption and yield-enhancing additives in compound animal feeds',
      'pH control and spoilage prevention in canned foods, sauces, and ready meals',
      'Lysine, methionine, and chelated mineral supplements for animal health'
    ],
    features_tr: [
      'Gıda ve yem regülasyonlarına %100 uyumluluk ve tam izlenebilirlik',
      'Mikrobiyolojik açıdan kusursuz, yüksek saflık standartları',
      'Tozlanma yapmayan, kolay karışabilir fiziksel formlar',
      'Besin stabilitesini ve biyo-yararlanımı artıran mikronize yapılar'
    ],
    features_en: [
      '100% compliance with food/feed regulations and full traceability',
      'Microbiologically flawless, high purity standards',
      'Non-dusting, easy-to-blend physical forms',
      'Micronized structures enhancing nutrient stability and bioavailability'
    ],
    sectors_tr: ['Gıda İmalatı', 'Yem Sanayii & Hayvancılık', 'İçecek & Meşrubat', 'Unlu Mamuller'],
    sectors_en: ['Food Processing', 'Feed & Animal Nutrition', 'Beverage & Soft Drinks', 'Bakery Products']
  },
  'c-gubre-zirai': {
    detailedDesc_tr: 'Bitki besleme fizyolojisini en üst seviyeye çıkarmak, iz element eksikliklerini gidermek ve tarımsal formülasyonların biyolojik etkinliğini artırmak üzere tasarlanmış şelatlı mineral tuzlarımız ve zirai ilaç yardımcı kimyasallarımızdır. Suda %100 çözünen yapısıyla damla sulama ve yaprak uygulamalarında mükemmel sonuçlar verir.',
    detailedDesc_en: 'Suda %100 çözünen şelatlı mineral tuzlarımız ve zirai ilaç yardımcı kimyasallarımız, bitki besleme fizyolojisini en üst seviyeye çıkarmak ve iz element eksikliklerini gidermek üzere tasarlanmıştır. Damla sulama ve yaprak uygulamalarında mükemmel sonuçlar sunarlar.',
    usageAreas_tr: [
      'Sıvı, toz ve damla sulama gübre formülasyonları üretimi',
      'Zirai ilaçlarda (herbisit, insektisit) emilim ve yayılım artırıcı adjuvantlar',
      'Topraksız tarım besin eriyikleri ve yaprak gübreleri',
      'Kloroz (sararma) ve mikro besin noksanlığı giderici özel gübreler'
    ],
    usageAreas_en: [
      'Manufacturing of liquid, powder, and drip irrigation fertilizers',
      'Absorption and spreading enhancers (adjuvants) in crop protection',
      'Soilless agriculture nutrient solutions and foliar fertilizers',
      'Specialty fertilizers correcting chlorosis and micronutrient deficiencies'
    ],
    features_tr: [
      'Tamamı suda çözünür, kalıntı ve tortu bırakmayan kristal yapı',
      'EDTA / aminoasit şelatlı yüksek biyo-yararlanım oranları',
      'Klor, sodyum ve ağır metallerden arındırılmış yüksek saflık',
      'Farklı zirai ilaçlarla kolay tank karışımı yapabilme esnekliği'
    ],
    features_en: [
      'Fully water-soluble, sediment-free crystalline structure',
      'EDTA / amino acid chelated high bioavailability rates',
      'High purity freed from chlorine, sodium, and heavy metals',
      'Flexibility for easy tank-mixing with various crop protection agents'
    ],
    sectors_tr: ['Gübre Üretimi', 'Zirai İlaç Formülasyonu', 'Topraksız Tarım & Sera', 'Peyzaj & Botanik'],
    sectors_en: ['Fertilizer Manufacturing', 'Agrochemical Formulations', 'Hydroponics & Greenhouses', 'Landscaping & Botany']
  },
  'c-hidrokarbonlar': {
    detailedDesc_tr: 'Kontrollü kaynama aralıkları ve yüksek çözücülük güçleri ile kauçuk, boya, reçine, tiner ve endüstriyel temizlik formüllerinin vazgeçilmez sıvı fazını oluşturan aromatik ve alifatik hidrokarbon solvent fraksiyonlarımızdır. Kararlı buharlaşma hızları sayesinde homojen film kaplamaları ve kusursuz yüzey temizliği sağlarlar.',
    detailedDesc_en: 'Premium aromatic and aliphatic petroleum-derived hydrocarbon solvent fractions forming the indispensable liquid phase of rubber, paint, resin, thinners, and industrial degreasers. Their stable evaporation rates ensure uniform film formation and perfect surface degreasing.',
    usageAreas_tr: [
      'Endüstriyel tiner, boya, astar ve vernik formülasyonları',
      'Kauçuk hamuru hazırlama, lastik üretimi yapıştırma prosesleri',
      'Ağır metal parça arındırma ve endüstriyel makine temizleyicileri',
      'Böcek ilacı (pestisit) aktif madde taşıyıcı solventleri'
    ],
    usageAreas_en: [
      'Industrial thinners, paints, primers, and varnishes',
      'Rubber compounding and tire manufacturing adhesives',
      'Heavy metal degreasing and machinery cleaners',
      'Active ingredient carrier solvents in insecticides (pest control)'
    ],
    features_tr: [
      'Geniş ve dar kesim kaynama noktası alternatifleri',
      'Çok güçlü çözücü gücü (Kauri-Butanol değeri yüksek)',
      'Düşük nem, asitlik ve kükürt oranları ile kararlı prosesler',
      'Kontrollü kuruma ve mükemmel yayılım performansı'
    ],
    features_en: [
      'Wide and narrow-cut boiling point options',
      'Very strong solvency power (High Kauri-Butanol values)',
      'Low moisture, acidity, and sulfur content for stable processing',
      'Controlled drying and excellent leveling performance'
    ],
    sectors_tr: ['Lastik & Kauçuk', 'Boya & Kimya', 'Madeni Yağ & Gres', 'Oto Bakım & Temizlik'],
    sectors_en: ['Tires & Rubber', 'Paint & Chemical Mfg', 'Lubricants & Grease', 'Car Care & Cleaning']
  },
  'c-izosiyanatlar': {
    detailedDesc_tr: 'Sandviç panel, soğuk depo kapıları, esnek mobilya süngerleri ve yapı yapıştırıcıları sentezinde poliollerle reaksiyona girerek üstün poliüretan polimer zincirleri oluşturan aromatik izosiyanat izomerlerimizdir. Optimize edilmiş reaktivite ve viskozite özellikleri ile üretim hatlarında kesintisiz ve firesiz prosesler sunarlar.',
    detailedDesc_en: 'Premium aromatic isocyanate monomers and prepolymers reacting with polyols to synthesize high-durability polyurethane chains for rigid insulation panels, flexible comfort foams, and industrial adhesives. They ensure uninterrupted processing on production lines.',
    usageAreas_tr: [
      'Sert (Rigid) poliüretan sandviç panel ve sprey yalıtım köpükleri',
      'Mobilya, yatak ve otomotiv için esnek sünger (Slabstock) imalatı',
      'Poliüretan esaslı zemin kaplama, su yalıtım ve yapıştırıcı formülleri',
      'Ayakkabı tabanı (taban elastomeri) üretimi'
    ],
    usageAreas_en: [
      'Rigid polyurethane sandwich panels and spray insulation foams',
      'Flexible comfort foam (Slabstock) for furniture, bedding, and automotive',
      'Polyurethane flooring, waterproofing, and adhesive formulations',
      'Footwear polyurethane elastomer soles'
    ],
    features_tr: [
      'Mükemmel NCO (izosiyanat) içeriği ve yüksek reaktivite stabilitesi',
      'Hassas şekilde ayarlanmış viskozite ve akışkanlık',
      'Üstün mekanik mukavemet ve yüksek ısı yalıtım katsayısı',
      'Uluslararası standartlarda ambalaj ve varil güvencesi'
    ],
    features_en: [
      'Perfect NCO content and high reactivity stability',
      'Precisely calibrated viscosity and flowability',
      'Superior mechanical strength and outstanding thermal insulation values',
      'International standards certified packaging and drum integrity'
    ],
    sectors_tr: ['Poliüretan & Panel', 'Yalıtım & İnşaat', 'Mobilya & Yatak', 'Ayakkabı Sanayii'],
    sectors_en: ['Polyurethane & Panel', 'Insulation & Building', 'Furniture & Bedding', 'Footwear Industry']
  },
  'c-karisim-ajani': {
    detailedDesc_tr: 'Çok bileşenli sıvı formülasyonların depolama ömrünü uzatan, homojenliğini koruyan, katı partiküllerin sıvı fazda askıda kalmasını sağlayarak dibe çökmeyi ve faz ayrışmasını tamamen bloke eden özel dispersan ve stabilizatör kimyasallarımızdır. Formüllerinizde homojen bir dağılım ve profesyonel görünüm sağlarlar.',
    detailedDesc_en: 'Highly specialized surface-active stabilizers, rheology aids, and multi-component dispersion agents designed to eliminate sediment formation, prevent phase splitting, and maintain perfectly uniform product integrity.',
    usageAreas_tr: [
      'Su bazlı boya, vernik ve pigment pastası stabilizasyonu',
      'Tarım ilaçlarında süspansiyon konsantre (SC) akışkan formülleri',
      'Evsel ve endüstriyel sıvı temizleyicilerde faz koruma',
      'Sıvı gübrelerde iz elementlerin dengeli dağılımı'
    ],
    usageAreas_en: [
      'Water-based paint, varnish, and pigment paste stabilization',
      'Suspension concentrate (SC) formulations in crop protection',
      'Phase protection in household and industrial liquid cleaners',
      'Balanced trace element dispersion in liquid fertilizers'
    ],
    features_tr: [
      'Düşük yüzey gerilimi ile üstün ıslatma ve dispersiyon gücü',
      'Sıcaklık dalgalanmalarına karşı yüksek emülsiyon mukavemeti',
      'Köpük yapmayan veya köpüğü kontrol altında tutan formül dostu yapı',
      'Çok düşük kullanım dozajlarında dahi üstün performans'
    ],
    features_en: [
      'Low surface tension leading to superior wetting and dispersion',
      'High emulsion stability against temperature fluctuations',
      'Formulation-friendly structures that maintain low foaming profiles',
      'Outstanding performance even at minimal dosage rates'
    ],
    sectors_tr: ['Boya & Pigment', 'Tarım Kimyasalları', 'Sıvı Temizleyiciler', 'Gübre Sanayii'],
    sectors_en: ['Paint & Pigments', 'Agrochemicals', 'Liquid Cleaners', 'Fertilizer Industry']
  },
  'c-keklesme-onleyiciler': {
    detailedDesc_tr: 'Higroskopik (nem çeken) toz kimyasalların, endüstriyel tuzların ve kompleks gübre kristallerinin ortamdaki nem ile birleşerek taşlaşmasını veya topaklanmasını tamamen önleyen, mikronize silika ve kompleks tuz esaslı katkılarımızdır. Ürünlerinizin uzun depolama süreçlerinde dahi ilk günkü akışkanlığını korumasını sağlarlar.',
    detailedDesc_en: 'Ultra-fine synthetic amorphous silicas and specialized ferrocyanide complex salts designed to coat hygroscopic particles, preventing solid bridging, moisture-clumping, and compaction during bulk transit and storage.',
    usageAreas_tr: [
      'Toz ve kristal yapılı tarım gübreleri yüzey kaplaması',
      'Gıda ve sanayi tuzlarında (Sodyum Klorür) kristal köprüleşme engelleme',
      'Higroskopik toz deterjan ve temizlik hammaddeleri depolaması',
      'İnşaat toz harçları ve alçı/çimento katkı karışımları'
    ],
    usageAreas_en: [
      'Surface coating of powder and crystalline agricultural fertilizers',
      'Preventing crystal bridging in food and industrial sodium chloride',
      'Storage preservation for hygroscopic powder detergent raw materials',
      'Dry mortar building mixes and gypsum/cement additives'
    ],
    features_tr: [
      'Mükemmel nem absorpsiyonu ve bariyer oluşturma kapasitesi',
      'Çok küçük tane boyutuyla toz taneciklerini kusursuz kaplama',
      'Suda tam çözünürlük veya tortu bırakmayan inert yapı seçenekleri',
      'Gıda ve tarım standartlarına uygun sertifikalı ürünler'
    ],
    features_en: [
      'Excellent moisture absorption and barrier forming capability',
      'Perfect particle coating due to ultra-fine particle size',
      'Options for full water solubility or inert sediment-free action',
      'Certified products complying with food and agricultural standards'
    ],
    sectors_tr: ['Gübre & Ziraat', 'Tuz Sanayii', 'Deterjan & Toz Kimya', 'Yapı Kimyasalları'],
    sectors_en: ['Fertilizer & Agro', 'Salt Industry', 'Detergents & Powders', 'Construction Chemicals']
  },
  'c-ketonlar': {
    detailedDesc_tr: 'Olağanüstü yüksek çözme güçleri, son derece hızlı uçuculuk profilleri ve ardında kalıntı bırakmayan temiz buharlaşma yetenekleri ile akrilik lak boyalar, vinil reçineler, endüstriyel yapıştırıcılar ve hassas temizlik prosesleri için vazgeçilmez solvent grubumuzdur. Proseslerinizde yüksek çözünürlük verimliliği sunarlar.',
    detailedDesc_en: 'Fast-evaporating active organic solvents possessing unparalleled solvency power for cellulose nitrate, vinyl, acrylic, rubber, and epoxy resin systems, highly demanded in printing, industrial lacquers, and adhesives.',
    usageAreas_tr: [
      'Akrilik, poliüretan ve selülozik boya, tiner formülasyonları',
      'Esnek ambalaj, gravür ve ambalaj baskı mürekkebi solventleri',
      'Neopren ve poliüretan esaslı endüstriyel yapıştırıcı formülleri',
      'Hassas metal parçaların ve kalıpların solventli temizliği'
    ],
    usageAreas_en: [
      'Acrylic, polyurethane, and cellulosic paint/thinner formulations',
      'Solvents for flexible packaging, gravure, and package printing inks',
      'Formulations of neoprene and polyurethane-based industrial adhesives',
      'Solvent cleaning of precision metal parts and machinery molds'
    ],
    features_tr: [
      'Çok yüksek çözme yeteneği (neredeyse tüm organik reçineleri çözer)',
      'Hızlı uçuculuk ile ultra kısa kuruma süreleri',
      'Sıfır kalıntı bırakan berrak, yüksek saflıkta sıvı form',
      'Uluslararası REACH standartlarına %100 uyumluluk'
    ],
    features_en: [
      'Extremely high dissolving power (dissolves almost all organic resins)',
      'Fast volatility yielding ultra-short drying times',
      'Clear, highly pure liquid form leaving zero residue',
      '100% compliance with international REACH standards'
    ],
    sectors_tr: ['Boya & Tiner imalatı', 'Ambalaj & Matbaa', 'Yapıştırıcı Sanayii', 'Endüstriyel Temizlik'],
    sectors_en: ['Paint & Thinner Mfg', 'Packaging & Printing', 'Adhesive Industry', 'Industrial Cleaning']
  },
  'c-kivam-arttiricilar': {
    detailedDesc_tr: 'Su bazlı boyalar, kozmetik jeller, şampuanlar ve sıvı temizleyicilerde hedeflenen viskoziteyi, kıvamı ve dikey yüzey tutunmasını (sarkma önleme) sağlayan selüloz eterleri, ksantan gum ve akrilik karbomer polimerlerimizdir. Formülasyonlarınızın akış karakteristiğini mükemmel bir reolojik stabiliteye kavuştururlar.',
    detailedDesc_en: 'Specialized cellulose ethers, xanthan gums, and cross-linked polyacrylic polymers (carbomers) engineered to modify rheology, control yield stress, and build stable structural viscosity in coatings and personal care.',
    usageAreas_tr: [
      'Kozmetik saç şampuanı, duş jeli, krem ve el jelleri',
      'Su bazlı inşaat boyaları ve dikey yüzey harçları (sarkma önleyici)',
      'Sıvı bulaşık, çamaşır deterjanı ve jel temizleyiciler',
      'Tarım ilacı ve sıvı gübre süspansiyon viskozite kararlılığı'
    ],
    usageAreas_en: [
      'Cosmetic hair shampoos, shower gels, creams, and hand gels',
      'Water-based construction paints and vertical mortars (anti-sagging)',
      'Liquid dishwashing, laundry detergent, and gel cleaners',
      'Viscosity stabilization in crop protection and liquid fertilizers'
    ],
    features_tr: [
      'Hassas ve kontrol edilebilir viskozite artırma yeteneği',
      'Mükemmel dikey tutunma gücü ve akışkanlık (reoloji) kontrolü',
      'Geniş pH aralıklarında stabil kalabilme mukavemeti',
      'Yüksek berraklıkta şeffaf jel elde edebilme yeteneği'
    ],
    features_en: [
      'Precise and controllable viscosity enhancement capability',
      'Excellent vertical cling strength and rheology control',
      'Ability to remain stable across wide pH ranges',
      'Ability to yield high-clarity crystal transparent gels'
    ],
    sectors_tr: ['Kozmetik & Kişisel Bakım', 'Boya & Yapı Kimyasalları', 'Deterjan & Temizlik', 'Ziraat & Gübre'],
    sectors_en: ['Cosmetics & Personal Care', 'Paint & Construction Chemicals', 'Detergent & Cleaning', 'Agro & Fertilizer']
  },
  'c-klorlu-solventler': {
    detailedDesc_tr: 'Ağır sanayi metal yağ giderme proseslerinden, poliüretan köpük gaz şişirme işlemlerine kadar benzersiz çözme gücü sunan klorlu organik solvent grubumuzdur. Yanıcı olmama özellikleri ve düşük yüzey gerilimleri sayesinde metal parçaların en küçük gözeneklerine dahi nüfuz ederek mükemmel arındırma ve kuruluk sağlarlar.',
    detailedDesc_en: 'Non-flammable, heavy-duty chlorinated compounds offering low surface tension, high liquid density, and excellent degreasing power tailored for aerospace manufacturing, metal fabrication, and precise reaction extraction.',
    usageAreas_tr: [
      'Havacılık, savunma ve otomotiv metal parçaları buharla yağ giderme banyoları',
      'Esnek poliüretan sünger üretiminde yardımcı şişirme (gaz) ajanı',
      'Kuru temizleme kimyasalları ve kumaş leke sökücü formülleri',
      'İlaç ve bitkisel yağ ekstraksiyonu reaksiyon solventi'
    ],
    usageAreas_en: [
      'Vapor degreasing baths for aerospace, defense, and automotive metal parts',
      'Auxiliary blowing (gas) agent in flexible polyurethane foam',
      'Dry cleaning solvents and textile spot remover formulations',
      'Reaction solvent in pharmaceutical and vegetable oil extraction'
    ],
    features_tr: [
      'Yanmazlık özelliği (A sınıfı yangın güvenliği sağlar)',
      'Son derece yüksek çözme gücü (en inatçı mineral yağları çözer)',
      'Düşük kaynama noktası ile hızlı, kalıntısız ve kuru yüzeyler',
      'Yüksek sıvı yoğunluğu ve düşük yüzey gerilimi'
    ],
    features_en: [
      'Non-flammability (provides Class A fire safety)',
      'Extremely high solvency power (dissolves stubborn mineral oils)',
      'Low boiling point yielding fast, dry, residue-free surfaces',
      'High liquid density and ultra-low surface tension'
    ],
    sectors_tr: ['Metal & Savunma Sanayii', 'Poliüretan Sünger', 'Tekstil & Kuru Temizleme', 'Kimya & Ekstraksiyon'],
    sectors_en: ['Metal & Defense Industry', 'Polyurethane Foams', 'Textiles & Dry Cleaning', 'Chemicals & Extraction']
  },
  'c-kopuk-kesici': {
    detailedDesc_tr: 'Endüstriyel atık su arıtma tesislerinden kağıt imalatına, boya üretim mikserlerinden biyolojik proseslere kadar istenmeyen makro köpükleri anında söndüren ve mikro hava kabarcıklarını patlatan yüksek stabilitedeki köpük kesici emülsiyonlarımızdır. Proseslerinizin taşmasını önler ve ekipman kapasitenizi korurlar.',
    detailedDesc_en: 'Highly stable silicone emulsions and mineral-oil-based formulations engineered to instantly collapse macro-foam and de-aerate micro-bubbles in municipal wastewater plants, paper mills, and industrial paint grinding.',
    usageAreas_tr: [
      'Belediye ve endüstriyel atık su arıtma havalandırma havuzları',
      'Su bazlı emülsiyon boya imalatı ve pigment öğütme adımları',
      'Kağıt hamuru üretimi, süzme ve kaplama aşamaları',
      'Tarım ilaçları ve sıvı gübrelerin ambalaj dolum hatları'
    ],
    usageAreas_en: [
      'Municipal and industrial wastewater treatment aeration basins',
      'Water-based emulsion paint manufacturing and pigment grinding',
      'Pulp processing, drainage, and paper coating steps',
      'Packaging filling lines for agrochemicals and liquid fertilizers'
    ],
    features_tr: [
      'Mil saniyeler mertebesinde aşırı hızlı köpük söndürme',
      'Uzun süreli köpük önleyici (anti-foam) koruma etkisi',
      'Yüksek sıcaklık, asidik veya bazik ortamlarda bozunmama direnci',
      'Su bazlı sistemlerde kolay ve homojen dispersiyon'
    ],
    features_en: [
      'Extremely rapid foam collapse within milliseconds',
      'Long-lasting anti-foam prevention effect',
      'Resistance to degradation in high temperature, acidic, or basic systems',
      'Easy and homogeneous dispersibility in water-based systems'
    ],
    sectors_tr: ['Su Arıtma & Çevre', 'Boya & Kimya', 'Kağıt & Karton Sanayii', 'Tarım & Dolum'],
    sectors_en: ['Water Treatment & Environment', 'Paint & Chemical Mfg', 'Paper & Pulp Industry', 'Agro & Packaging']
  },
  'c-koruyucular': {
    detailedDesc_tr: 'Su bazlı yapıştırıcıların, sıvı kişisel bakım kozmetiklerinin, evsel temizleyicilerin ve emülsiyon boyaların raf ömrünü garanti altına alan, bakteri, küf ve maya üremesini tamamen bloke eden geniş spektrumlu endüstriyel koruyucularımızdır. Formülasyonlarınızın renk, koku ve fiziksel yapısını bozmadan uzun yıllar taze kalmasını sağlarlar.',
    detailedDesc_en: 'Broad-spectrum industrial biocides, parabens, and organic salt preservatives designed to safeguard water-based paints, polymer emulsions, and cosmetics from bacterial, yeast, and fungal degradation for extended storage.',
    usageAreas_tr: [
      'Kozmetik krem, losyon, şampuan ve ıslak mendil koruması',
      'Su bazlı dekoratif boyalar, tutkallar ve polimer emülsiyonları kova içi koruma',
      'Sıvı bulaşık sabunu ve evsel temizleyiciler raf ömrü uzatma',
      'Endüstriyel metal işleme sıvıları tank içi koruyucuları'
    ],
    usageAreas_en: [
      'Preservation of cosmetic creams, lotions, shampoos, and wet wipes',
      'In-can protection of water-based decorative paints, adhesives, and polymers',
      'Shelf-life extension of liquid dishwashing soap and home care items',
      'In-tank biocides for industrial metalworking fluids'
    ],
    features_tr: [
      'Geniş spektrumlu mikroorganizma direnci (gram +/- bakteriler, küf, maya)',
      'Çok düşük konsantrasyonlarda dahi (ppm seviyelerinde) yüksek etkinlik',
      'Kozmetik standartlarına ve toksikolojik sınırlara tam uygunluk',
      'Isı kararlılığı ve farklı pH aralıklarında kesintisiz koruma'
    ],
    features_en: [
      'Broad-spectrum antimicrobial efficacy (gram +/- bacteria, molds, yeasts)',
      'High efficiency even at very low concentrations (ppm levels)',
      'Full compliance with cosmetic standards and toxicological limits',
      'Thermal stability and continuous preservation across wide pH spans'
    ],
    sectors_tr: ['Kozmetik & Kozmesötik', 'Boya & Yapıştırıcı', 'Deterjan & Temizlik', 'Metal İşleme Yağları'],
    sectors_en: ['Cosmetics & Personal Care', 'Paint & Adhesives', 'Detergent & Cleaning', 'Metalworking Fluids']
  },
  'c-lignosulfonatlar': {
    detailedDesc_tr: 'Doğal odun polimerlerinden (lignin) elde edilen, su azaltıcı süperakışkanlaştırıcı çimento katkıları, kömür briketleme bağlayıcıları ve tarımsal dispersanlar olarak kullanılan çevre dostu sülfonatlı polimerlerimizdir. Çimento harçlarında su ihtiyacını azaltırken, hazır betonun mukavemetini ve işlenebilirliğini ciddi oranda artırırlar.',
    detailedDesc_en: 'Sulfonated natural wood polymers derived from lignin, acting as powerful concrete water-reducers (superplasticizers), heavy coal briket pellet binders, dye dispersants, and agrochemical suspension stabilizers.',
    usageAreas_tr: [
      'Hazır beton imalatında su azaltıcı akışkanlaştırıcı katkılar',
      'Kömür briketi, dökümhane kalıp kumu ve maden pelet bağlayıcıları',
      'Tarım ilaçlarında suda çözünür tozların dispersiyonu',
      'Seramik döküm çamurlarında reoloji ve akışkanlık düzenleme'
    ],
    usageAreas_en: [
      'Water-reducing plasticizer additives in ready-mix concrete',
      'Coal briquettes, foundry molding sands, and mineral pellet binders',
      'Dispersion of water-soluble powders in crop protection',
      'Rheology and flow regulation in ceramic casting slips'
    ],
    features_tr: [
      'Mükemmel çimento taneciği dispersiyonu ve su azaltma gücü (%15-20)',
      'Doğal, yenilenebilir ve biyobozunur çevre dostu ham madde tabanı',
      'Çok iyi bağlama mekanik mukavemeti ve ısıl kararlılık',
      'Sodyum ve Kalsiyum lignosülfonat tuz alternatifleri'
    ],
    features_en: [
      'Excellent cement particle dispersion and water reduction (15-20%)',
      'Natural, renewable, and biodegradable eco-friendly raw material base',
      'Outstanding mechanical bonding strength and thermal stability',
      'Sodium and Calcium lignosulfonate salt options'
    ],
    sectors_tr: ['Beton & Hazır Harç', 'Maden & Briketleme', 'Tarım Kimyasalları', 'Seramik & Seramik Sır'],
    sectors_en: ['Concrete & Ready Mortar', 'Mining & Briquetting', 'Agrochemicals', 'Ceramics & Glaze']
  },
  'c-mdf-sektoru': {
    detailedDesc_tr: 'MDF, sunta, OSB ve lif levha panel üreticileri için özel olarak geliştirdiğimiz formaldehit esaslı bağlayıcı reçineler ve parafin wax emülsiyonları grubumuzdur. Levhaların nem çekmesini engelleyen, su şişme oranlarını minimize eden ve panellere yüksek eğilme/çekme mukavemeti kazandıran yüksek teknolojili proses bileşenleridir.',
    detailedDesc_en: 'Industrial-grade urea and melamine-formaldehyde bonding resins paired with highly stable paraffin wax emulsions designed to provide optimal fiber bonding, tensile strength, and hydrophobic swelling resistance in wood composite panels.',
    usageAreas_tr: [
      'Sunta, MDF, HDF ve OSB ahşap panel lif bağlama fırınlama prosesleri',
      'Ahşap levha kenar ve yüzeylerinde su iticilik, rutubet koruması',
      'Lamine parke katman yapıştırma ve kontrplak üretimi',
      'Melamin kaplı dekor kağıdı emprenye reçine banyoları'
    ],
    usageAreas_en: [
      'Fiber bonding and baking in chipboard, MDF, HDF, and OSB panels',
      'Hydrophobic and moisture protection on wood panel edges and surfaces',
      'Laminated flooring layer bonding and plywood manufacturing',
      'Impregnation resin baths for melamine-coated decor papers'
    ],
    features_tr: [
      'Levha su şişmesini en aza indiren kararlı parafin emülsiyonu',
      'Uluslararası standartlarda düşük formaldehit salınım dereceleri (E0, E1)',
      'Yüksek mekanik eğilme ve levha vida tutma mukavemeti',
      'Hızlı ve verimli kürlenme profili ile yüksek hat hızları'
    ],
    features_en: [
      'Highly stable paraffin emulsion minimizing board swelling in water',
      'Low formaldehyde emission grades complying with international rules (E0, E1)',
      'High mechanical bending and screw-holding strength in panels',
      'Fast and efficient curing profile matching high production line speeds'
    ],
    sectors_tr: ['Ahşap & MDF Sanayii', 'Mobilya & Panel imalatı', 'Emprenye & Kimya', 'İnşaat Malzemeleri'],
    sectors_en: ['Wood & MDF Industry', 'Furniture & Panel Mfg', 'Impregnation & Chemicals', 'Building Materials']
  },
  'c-nmp': {
    detailedDesc_tr: 'Lityum-iyon pillerin katot kaplamasından yarı iletken fotorezist soyma uygulamalarına, polimer sentezinden aromatik solvent ekstraksiyonuna kadar %99.9 saflık derecesinde sunduğumuz ultra saf dipolar aprotik N-Metil-2-Pirrolidon solventimizdir. Üstün termal ve kimyasal kararlılığı ve olağanüstü çözme kapasitesi ile hassas elektronik komponent üretimlerinin anahtarıdır.',
    detailedDesc_en: 'High-purity electronic and pharmaceutical-grade dipolar aprotic solvent essential for lithium-ion battery cathode casting, microelectronic wafer stripping, industrial polymer synthesis (polyimides), and petroleum gas extraction.',
    usageAreas_tr: [
      'Lityum-iyon batarya üretimi elektrot PVDF çamuru çözücüsü',
      'Mikroelektronik ve yarı iletken çipler fotorezist temizleme banyoları',
      'Yüksek sıcaklığa dayanıklı plastiklerin (Polyimide, PPA) sentez ortamı',
      'Petrokimyada aromatik hidrokarbonların seçici solvent ekstraksiyonu'
    ],
    usageAreas_en: [
      'Electrode PVDF slurry solvent in lithium-ion battery manufacturing',
      'Photoresist stripping baths in microelectronics and semiconductor chips',
      'Synthesis medium for high-temperature plastics (Polyimide, PPA)',
      'Selective solvent extraction of aromatic hydrocarbons in petrochemicals'
    ],
    features_tr: [
      'Ultra yüksek saflık (%99.90 üzeri) ve son derece düşük su oranı',
      'Geniş sıvı faz sıcaklık aralığı (-24°C ila 202°C)',
      'Mükemmel kimyasal ve ısıl direnç stabilitesi',
      'Zorlu floropolimerleri bile çözebilen üstün çözücü güç'
    ],
    features_en: [
      'Ultra-high purity (above 99.90%) and extremely low water content',
      'Wide liquid range temperature interval (-24°C to 202°C)',
      'Exceptional chemical and thermal resistance stability',
      'Superior solvency capable of dissolving even challenging fluoropolymers'
    ],
    sectors_tr: ['Pil & Batarya Teknolojisi', 'Yarı İletken & Mikroelektronik', 'Polimer Kimyası', 'Petrol Sentezi & Ekstraksiyon'],
    sectors_en: ['Battery Tech & Energy', 'Semiconductors & Electronics', 'Polymer Chemistry', 'Petrochemical Extraction']
  },
  'c-pigmentler': {
    detailedDesc_tr: 'Masterbatch, mürekkep, boya ve plastik üreticileri için özel olarak sunduğumuz inorganik, organik ve ftalosiyanin esaslı toz pigment grubumuzdur. Olağanüstü renk şiddeti, kolay dağılma (kolay dispersiyon) yeteneği, yüksek UV dayanımı ve mükemmel ısı stabilitesi ile formülasyonlarınızın canlılığını ve kalıcılığını en üst seviyeye taşırlar.',
    detailedDesc_en: 'High-purity organic, inorganic, and phthalocyanine pigments engineered to deliver exceptional lightfastness, thermal stability, easy dispersibility, and vibrant opacity in plastics, compounding, and heavy protective coatings.',
    usageAreas_tr: [
      'Plastik ambalaj masterbatch, kompound ve kablo imalatı boyaması',
      'Endüstriyel, mimari ve korozyon önleyici koruyucu boyalar',
      'Fleksografik, rotogravür ve ofset ambalaj ambalaj baskı mürekkepleri',
      'Sentetik deri, PVC zemin kaplama ve kauçuk pigmentasyonu'
    ],
    usageAreas_en: [
      'Coloring of plastic packaging masterbatch, compounding, and cables',
      'Industrial, architectural, and protective anti-corrosive coatings',
      'Flexographic, rotogravure, and offset packaging printing inks',
      'Synthetic leather, PVC floor coverings, and rubber pigmentation'
    ],
    features_tr: [
      'Mükemmel örtücülük ve üst seviye renk şiddeti',
      'Güneş ışığına (solmaya) karşı maksimum UV dayanımı',
      'Plastik ekstrüzyon sıcaklıklarında yüksek ısıl kararlılık (240°C-300°C)',
      'Kolay ıslanma ve aglomerat oluşturmadan dispersiyon performansı'
    ],
    features_en: [
      'Outstanding hiding power and top-tier color strength',
      'Maximum UV resistance against sunlight (fading)',
      'High thermal stability under plastic extrusion heat (240°C-300°C)',
      'Easy wetting and high dispersion performance without agglomerates'
    ],
    sectors_tr: ['Plastik & Masterbatch', 'Boya & Kaplama', 'Mürekkep & Baskı', 'Kauçuk & PVC'],
    sectors_en: ['Plastics & Masterbatch', 'Paint & Coatings', 'Inks & Printing', 'Rubber & PVC']
  },
  'c-polyoller': {
    detailedDesc_tr: 'Sert poliüretan yalıtım panellerinden esnek mobilya süngerlerine, elastomerlerden sızdırmazlık macunlarına kadar poliüretan endüstrisinin temelini oluşturan, hassas hidroksil reaktiviteli polieter ve polyester poliollerimizdir. Formülasyonlarınızda optimum hücre yapısı, mükemmel yoğunluk dengesi ve yüksek ısı yalıtımı sağlarlar.',
    detailedDesc_en: 'Tailored polyether and polyester polyols engineered with highly precise hydroxyl values and molecular weights for synthesizing rigid insulation boards, flexible comfort foams, durable polyurethanes, and joint sealants.',
    usageAreas_tr: [
      'Sert (Rigid) yalıtım köpüğü sandviç panel, sprey ve buzdolabı yalıtımı',
      'Mobilya, döşeme ve otomotiv koltukları esnek blok sünger üretimi',
      'Poliüretan elastomer, sızdırmazlık mastiği, yapıştırıcı ve binderlar',
      'Özel ayakkabı tabanı ve integral poliüretan sistemleri'
    ],
    usageAreas_en: [
      'Rigid insulation panel foams, spray foams, and refrigerator insulations',
      'Production of flexible slabstock comfort foams for furniture and bedding',
      'Polyurethane elastomers, sealants, adhesives, and binders',
      'Specialty footwear soles and integral polyurethane systems'
    ],
    features_tr: [
      'Hassas şekilde ayarlanmış hidroksil (OH) ve viskozite değerleri',
      'Üstün ısı iletkenlik (düşük Lambda) katsayısına sahip kapalı hücre köpük üretimi',
      'Reaksiyon esnasında mükemmel gaz akışkanlığı ve kalıp yayılımı',
      'Farklı izosiyanat tipleriyle kararlı reaksiyon performansı'
    ],
    features_en: [
      'Precisely calibrated hydroxyl values (OH) and viscosities',
      'Closed-cell structure yielding outstanding thermal insulation values',
      'Excellent foam flowability and mold expansion during reactions',
      'Stable reaction performance with various isocyanate grades'
    ],
    sectors_tr: ['Yalıtım & İnşaat', 'Poliüretan & Panel', 'Mobilya & Otomotiv', 'Yapıştırıcı & Mastik'],
    sectors_en: ['Insulation & Building', 'Polyurethane & Panel', 'Furniture & Automotive', 'Adhesives & Sealants']
  },
  'c-recine-sektoru': {
    detailedDesc_tr: 'Mermer yapıştırıcıları, dökümhane kalıpları, marin kompozitleri ve yüksek korozyon dayanımlı kimyasal tank imalatçıları için özel olarak ürettiğimiz doymamış ortoftalik/izofitalik polyester reçinelerimiz ve alkid bağlayıcı polimerlerimizdir. Ağır çevre koşullarına karşı üstün mekanik dayanım ve mükemmel korozyon direnci sunarlar.',
    detailedDesc_en: 'High-performance unsaturated polyester resins (orthophthalic and isophthalic grades) and alkyd binders engineered for glass-fiber composites, marble bonding, heavy casting molds, and weathering-resistant marine gelcoats.',
    usageAreas_tr: [
      'Cam elyaf takviyeli (CTP) boru, tank, tekne kabuğu ve otomotiv parçaları',
      'Doğal taş, mermer ve karo yapıştırıcı, dolgu macunları imalatı',
      'İnşaat cephe panelleri, saksı, kubbe ve prefabrik CTP elemanları',
      'Hızlı kuruyan endüstriyel ve dekoratif metal alkid boyalar'
    ],
    usageAreas_en: [
      'Glass-fiber reinforced (GRP) pipes, chemical tanks, and boat hulls',
      'Natural stone, marble, and tile adhesives/fillers compounding',
      'Construction facade panels, domes, and prefabricated GRP components',
      'Fast-drying industrial and decorative metal alkyd coatings'
    ],
    features_tr: [
      'Mükemmel elyaf ıslatma ve yüksek mekanik darbe dayanımı',
      'Düşük çekme (büzülme) oranı ile boyutsal olarak kararlı dökümler',
      'Su, asit, alkali sızmalarına ve tuzlu suya karşı aşırı yüksek direnç',
      'Kolay hızlandırılabilen jelleşme ve hızlı kalıptan çıkarma'
    ],
    features_en: [
      'Excellent fiber wetting and high mechanical impact resistance',
      'Low shrinkage rate yielding dimensionally stable castings',
      'Extreme resistance to water, acids, alkaline seepage, and salt water',
      'Easily accelerated gelation and rapid demolding cycle'
    ],
    sectors_tr: ['Kompozit & CTP', 'Mermer & Doğaltaş', 'Denizcilik (Marine)', 'Boya & Alkid'],
    sectors_en: ['Composites & GRP', 'Marble & Natural Stone', 'Marine & Yachting', 'Paint & Alkyd']
  },
  'c-seyreltme-ajani': {
    detailedDesc_tr: 'Boya, epoksi zemin kaplaması ve koruyucu vernik sistemlerinin viskozitesini (uygulama kalınlığını) polimer yapısını ve mekanik mukavemetini bozmadan düşüren özel reaktif ve organik seyreltici solventlerimizdir. Yüzey yayılımını (akışını) iyileştirir ve hava kabarcığı tahliyesini hızlandırarak pürüzsüz bir finisaj sağlarlar.',
    detailedDesc_en: 'Low-viscosity organic diluents designed to optimize paint, varnish, and epoxy application viscosity, dramatically improving surface leveling and drying times without compromising film-forming structures.',
    usageAreas_tr: [
      'Endüstriyel metal boyaları ve astarları akışkanlık ayarı',
      'Solventsiz epoksi zemin kaplamaları yüzey yayılım formülleri',
      'Yapıştırıcı ve sızdırmazlık macunlarında reoloji modifikasyonu',
      'Sprey tabancası uygulamalarında püskürtme kalitesi iyileştirme'
    ],
    usageAreas_en: [
      'Viscosity control of industrial metal coatings and primers',
      'Surface leveling formulas in solvent-free epoxy flooring',
      'Rheology modification in adhesives and sealing putties',
      'Improving spray mist quality in spray-gun applications'
    ],
    features_tr: [
      'Hassas viskozite düşürme verimliliği',
      'Polimer matrisine entegre olabilen reaktif glisidil eter alternatifleri',
      'Mükemmel hava kabarcığı tahliyesi ve pürüzsüz yüzey yayılımı',
      'Uçucu organik bileşik (VOC) emisyonlarını minimize etme desteği'
    ],
    features_en: [
      'Highly precise viscosity reduction efficiency',
      'Reactive glycidyl ether options integrating into polymer matrix',
      'Excellent air bubble release and outstanding surface leveling',
      'Support for minimizing Volatile Organic Compound (VOC) emissions'
    ],
    sectors_tr: ['Boya & Tiner', 'Epoksi Zemin Kaplama', 'Kompozit imalatı', 'Yapıştırıcı Sanayii'],
    sectors_en: ['Paint & Thinners', 'Epoxy Floor Coating', 'Composites Mfg', 'Adhesives Industry']
  },
  'c-silikonlar': {
    detailedDesc_tr: 'Ekstrem sıcaklık direnci, mükemmel su iticilik, UV dayanımı ve esneklik gerektiren sızdırmazlık kimyasalları, endüstriyel kalıp ayırıcılar ve tekstil yumuşatıcıları için sunduğumuz yüksek performanslı silikon polimerleridir. Ürünlerinize ipeksi dokunuş, kaydırıcılık ve aşınma koruması sağlarlar.',
    detailedDesc_en: 'Premium organo-functional silicone polymers, active fluids, and emulsions delivering extreme temperature stability, outstanding weathering/UV resistance, and hydrophobic release properties to sealants and textiles.',
    usageAreas_tr: [
      'Tekstil terbiyesinde kumaşlara üstün yumuşaklık ve dökümlülük kazandırma',
      'RTV silikon kalıp imalatı ve poliüretan kalıp ayırıcı emülsiyonları',
      'Yapı sızdırmazlık dolguları (silikon mastik) imalat ham maddesi',
      'Oto cila, lastik parlatıcı ve deri bakım formülasyonları'
    ],
    usageAreas_en: [
      'Providing outstanding softness and drape to fabrics in textile finishing',
      'RTV silicone mold fabrication and polyurethane mold release emulsions',
      'Raw material for building sealants (silicone mastics) manufacturing',
      'Car polish, tire gloss, and leather care formulations'
    ],
    features_tr: [
      'Geniş çalışma sıcaklığı aralığı (-50°C ile 250°C)',
      'Kalıcı ve sararmayan amino-fonksiyonel silikon emülsiyonları',
      'Olağanüstü su iticilik ve atmosferik UV dayanımı',
      'Yüzeylerde yapışmayı önleyici ve yüksek kaydırıcı kayma efekti'
    ],
    features_en: [
      'Extremely wide operating temperature range (-50°C to 250°C)',
      'Durable and non-yellowing amino-functional silicone emulsions',
      'Outstanding hydrophobic properties and atmospheric UV resistance',
      'Anti-stick and high slipping/lubrication action on surfaces'
    ],
    sectors_tr: ['Tekstil Terbiye', 'Plastik & Poliüretan', 'Yapı Kimyasalları', 'Oto Kozmetik'],
    sectors_en: ['Textile Finishing', 'Plastics & Polyurethane', 'Construction Chemicals', 'Car Cosmetics']
  },
  'c-silikon-yaglari': {
    detailedDesc_tr: 'Yüksek sıcaklık banyolarından dielektrik trafo yalıtımına, kozmetik formüllerden iplik kaydırıcılarına kadar geniş bir viskozite yelpazesinde (100, 350, 1000, 12500 cSt vb.) sunduğumuz saf polidimetilsiloksan (PDMS) sıvılarıdır. Yüksek kesme (shear) dayanımı ve mükemmel termal kararlılık özellikleri sayesinde mekanik sistemleri korur.',
    detailedDesc_en: 'Linear polydimethylsiloxane (PDMS) fluids available in a wide spectrum of calibrated viscosity weights, providing low surface tension, excellent thermal shear stability, dielectric insulation, and slip performance.',
    usageAreas_tr: [
      'Kozmetik, şampuan ve saç kremi saç tellerine parlaklık ve ipeksilik formülleri',
      'Tekstil dikiş ve nakış iplikleri kaydırıcılığı, kopma önleme',
      'Elektrik trafolarında dielektrik yalıtım ve soğutma sıvısı',
      'Mekanik sönümleyiciler, hidrolik amortisörler ve termal yağ banyoları'
    ],
    usageAreas_en: [
      'Giving gloss and silkiness to hair in cosmetics, shampoos, and conditioners',
      'Lubrication of textile sewing and embroidery threads to prevent breakage',
      'Dielectric insulation and cooling fluid in electrical transformers',
      'Mechanical dampers, hydraulic shock absorbers, and thermal oil baths'
    ],
    features_tr: [
      'Tamamen berrak, kokusuz, toksik olmayan ve inert sıvı kimyası',
      'Sıcaklığa karşı son derece düşük viskozite değişimi',
      'Mükemmel kimyasal kararlılık ve kesme (makaslama) direnci',
      'Mükemmel yüzey yayılımı ve su itici silikon film tabakası oluşturma'
    ],
    features_en: [
      'Completely clear, odorless, non-toxic, and inert fluid chemistry',
      'Extremely low viscosity change against temperature variations',
      'Outstanding chemical stability and high shear resistance',
      'Excellent surface spreading and forming a water-repellent protective layer'
    ],
    sectors_tr: ['Kozmetik & Kişisel Bakım', 'Tekstil & Konfeksiyon', 'Elektrik & Enerji', 'Makine & Metal Sanayii'],
    sectors_en: ['Cosmetics & Personal Care', 'Textiles & Apparel', 'Electrical & Energy', 'Machinery & Metal']
  },
  'c-sulfoksitler': {
    detailedDesc_tr: 'Zirai ilaç formülasyonlarında aktif maddelerin bitki dokularına derinlemesine nüfuz etmesini kolaylaştıran taşıyıcı çözücüler ve ilaç sanayiinde (API) sentez adımlarında kullanılan yüksek saflıkta sülfoksit solventlerimizdir. %99.9 saflık oranındaki Dimetil Sülfoksit (DMSO) ürünümüz, çevre dostu ve biyolojik olarak güvenli yapısıyla öne çıkar.',
    detailedDesc_en: 'Highly pure dimethyl sulfoxide (DMSO) serving as an outstanding, safe aprotic solvent carrier engineered for crop protection agrochemicals and pharmaceutical-grade organic synthesis extractions.',
    usageAreas_tr: [
      'Agrokimyasal gübre ve pestisitlerin bitki hücresine emilim arttırıcısı',
      'İlaç sanayiinde sentez, ekstraksiyon reaktifi ve kryo-koruyucu',
      'Polimer döküm banyoları, membran üretimi ve yüzey soyma',
      'Veterinerlik ve medikal krem emilim kolaylaştırıcı taşıyıcı'
    ],
    usageAreas_en: [
      'Absorption enhancer of agrochemical fertilizers and pesticides into plant cells',
      'Synthesis solvent, extraction reagent, and cryoprotectant in pharmaceuticals',
      'Polymer casting baths, membrane production, and industrial stripping',
      'Absorption promoter carrier in veterinary and medical creams'
    ],
    features_tr: [
      'Ultra yüksek saflık (%99.9) ve çok düşük su içeriği',
      'Doğal kaynaklardan türetilebilen, biyobozunur ve düşük toksisite',
      'Benzersiz hücre membran penetrasyonu (nüfuz etme) gücü',
      'Çok iyi polarite ile inorganik ve organik bileşik çözme kabiliyeti'
    ],
    features_en: [
      'Ultra-high purity (99.9%) and very low moisture content',
      'Biodegradable and low toxicity profile derived from natural origins',
      'Unparalleled cell membrane penetration capability',
      'Excellent polar solvent properties dissolving diverse salts and molecules'
    ],
    sectors_tr: ['Tarım & Ziraat', 'İlaç & İlaç Etkin Maddeleri', 'Veteriner Kimyası', 'Membran & Polimer imalatı'],
    sectors_en: ['Agriculture & Agro', 'Pharma & Active Ingredients', 'Veterinary Medicine', 'Membranes & Polymers']
  },
  'c-tasiyici-cozuculer': {
    detailedDesc_tr: 'Tarımsal aktif maddelerin, kaplamaların ve endüstriyel temizleyici formüllerinin yapısını bozmadan çözen, homojen mikron düzeyinde dispersiyon ve stabil raf ömrü sunan yüksek performanslı taşıyıcı solventlerimizdir. Formülasyonlarınızdaki hammaddelerin aktif kalma sürelerini ve dağılım kararlılığını uzatırlar.',
    detailedDesc_en: 'Advanced functional carrier solvents engineered to dissolve complex active ingredients in agricultural crop protection, industrial degreasing, and specialty coatings, ensuring prolonged product stability.',
    usageAreas_tr: [
      'Tarım ilaçlarında (emülsifiye konsantreler) aktif madde taşıyıcılığı',
      'Endüstriyel parça boyaları, fırın vernikleri ve serigrafi solventleri',
      'Ağır gres, karbon ve zift temizleyici temizlik formülleri',
      'Yapıştırıcı, dolgu ve poliüretan sızdırmazlık seyrelticileri'
    ],
    usageAreas_en: [
      'Active ingredient carrying in agrochemical EC formulations',
      'Industrial paint thinners, baking varnishes, and screen-printing solvents',
      'Formulating heavy grease, carbon, and tar cleaning solutions',
      'Diluting agents in adhesive, filler, and polyurethane sealants'
    ],
    features_tr: [
      'Farklı buharlaşma hızları ve geniş çözme parametreleri',
      'Formülasyon faz kararlılığını koruyan yüksek kimyasal saflık',
      'Su bazlı sistemlerde dahi kuplaj çözücü (solvent köprüsü) olarak çalışabilme',
      'Düşük parlama riski sunan emniyetli parlama noktası seçenekleri'
    ],
    features_en: [
      'Tailored evaporation rates and wide solubility parameters',
      'High chemical purity maintaining formulation phase stability',
      'Working as a coupling co-solvent even in water-based systems',
      'Safe flash point alternatives providing lower combustion risks'
    ],
    sectors_tr: ['Tarım & Ziraat', 'Boya & Baskı mürekkepleri', 'Endüstriyel Temizlik', 'Kimyasal Formülasyon'],
    sectors_en: ['Agriculture & Agro', 'Paint & Printing Inks', 'Industrial Cleaning', 'Chemical Formulations']
  },
  'c-tuzlar': {
    detailedDesc_tr: 'Tekstil reaktif boyama banyolarından endüstriyel su arıtma ünitelerine kadar proseslerinizde vazgeçilmez birer elektrolit ve reaktif olarak görev alan yüksek saflıktaki susuz ve rafine inorganik tuz mineral bileşiklerimizdir. Kontrollü dane boyutları ve düşük empüriteleri sayesinde sistemlerinizde korozyon ve tıkanıklıkları önlerler.',
    detailedDesc_en: 'Premium industrial-grade inorganic sodium and ammonium salts acting as critical chemical electrolytes, color fixatives, and fillers for textile dyeing, detergent formulations, and water softener systems.',
    usageAreas_tr: [
      'Tekstil boyama banyolarında reaktif boyanın elyafa fikse edilmesi (bağlanması)',
      'Su yumuşatma üniteleri ve iyon değiştirici reçinelerin rejenerasyonu',
      'Toz deterjan formülasyonlarında taşıyıcı dolgu maddesi',
      'Kimyasal gübre imalatı ve metal döküm cüruf akışkanlaştırıcı'
    ],
    usageAreas_en: [
      'Fixation of reactive dyes to fabric fibers in textile dyeing baths',
      'Water softening systems and regeneration of ion exchange resins',
      'Carrier filler substance in powder detergent formulations',
      'Chemical fertilizer manufacturing and metal casting slag fluxing'
    ],
    features_tr: [
      'Nem oranı son derece düşük, susuz (anhydrous) alternatifler',
      'Demir ve diğer empüritelerden arındırılmış yüksek saflık güvencesi',
      'Suda hızlı ve tortu bırakmadan mükemmel çözünme',
      'Kekleşme yapmayan serbest akışkan tane boyutları'
    ],
    features_en: [
      'Extremely low moisture content, anhydrous alternatives available',
      'High purity assurance freed from iron and heavy impurities',
      'Fast and perfect dissolution leaving zero sediments',
      'Free-flowing particle sizes that resist caking'
    ],
    sectors_tr: ['Tekstil Boyama & Terbiye', 'Su Arıtma Sistemleri', 'Deterjan İmalatı', 'Gübre Üretimi'],
    sectors_en: ['Textile Dyeing & Finishing', 'Water Treatment Systems', 'Detergent Manufacturing', 'Fertilizer Production']
  },
  'c-waxlar': {
    detailedDesc_tr: 'Lastik ve kauçuk hamurlarından ambalaj kağıdı kaplamalarına, cilalardan kozmetik formülasyonlarına kadar geniş bir alanda su direnci, kaydırıcılık, yüzey sertliği ve ozon çatlama koruması kazandıran mikro/makro yapılı rafine wax polimer katkılarımızdır. Malzemelerinize mükemmel parlaklık ve çizilme direnci sunarlar.',
    detailedDesc_en: 'Refined polyethylene, paraffin, and microcrystalline waxes providing high moisture barriers, abrasion resistance, slip control, anti-cracking migration ozone barriers in rubber compounds, and texturizing in cosmetics.',
    usageAreas_tr: [
      'Lastik ve kauçuk formüllerinde ozon çatlamasını önleyici (migrasyon) koruma',
      'Gıda ambalaj kağıtlarında nem ve su buharı bariyer kaplamaları',
      'Ahşap, oto ve metal cilalarında parlaklık ve çizilme direnci katkısı',
      'Sıcak eriyik (hotmelt) yapıştırıcılarında erime noktası ve açık zaman ayarı'
    ],
    usageAreas_en: [
      'Anti-cracking ozone (migration) barrier in tire and rubber compounds',
      'Moisture and water vapor barrier coating on food packaging papers',
      'Gloss and scratch resistance additive in wood, car, and metal polishes',
      'Melting point and open time adjustment in hotmelt adhesives'
    ],
    features_tr: [
      'Hassas şekilde kalibre edilmiş erime noktaları (drop melting point)',
      'Oksidasyona ve sararmaya karşı yüksek termal mukavemet',
      'Kauçuk matrisinde mükemmel dispersiyon ve düzenli yüzeye göç',
      'Yüksek kayganlık ve pürüzsüz dokunma efekti'
    ],
    features_en: [
      'Precisely calibrated drop melting points',
      'High thermal resistance against oxidation and yellowing',
      'Excellent dispersion and uniform migration in rubber matrix',
      'High slip properties and smooth touch effects'
    ],
    sectors_tr: ['Kauçuk & Lastik', 'Kağıt & Ambalaj', 'Cila & Boya Sanayii', 'Hotmelt Yapıştırıcılar'],
    sectors_en: ['Rubber & Tires', 'Paper & Packaging', 'Polish & Paints', 'Hotmelt Adhesives']
  },
  'c-yaglar': {
    detailedDesc_tr: 'Metal işleme yağlarından tekstil iplik kaydırıcılarına, kozmetik emolyentlerden kalıp ayırıcılara kadar geniş bir yelpazede yüksek viskozite kararlılığı, ekstrem basınç (EP) koruması ve kaydırıcılık sağlayan rafine mineral, sentetik ester ve doğal bitkisel yağlarımızdır. Ekipman ömrünü uzatır, formüllerinizde ipeksi yumuşaklık sağlarlar.',
    detailedDesc_en: 'Highly stable refined mineral oils, synthetic esters, and natural vegetable oils engineered to provide extreme pressure lubrication in metal machining cooling, coning lubrication in textile fiber spinning, and cosmetic emolliency.',
    usageAreas_tr: [
      'Metal kesme, talaşlı imalat soğutma ve emülsiyon formülasyonları',
      'Tekstil iplik bobinleme, harman yağı ve elyaf spinning yağlayıcıları',
      'Kozmetik krem, vücut losyonları ve bebek yağlarında yumuşatıcı',
      'Döküm ve beton sanayisi kalıptan kolay ayırma sıvıları'
    ],
    usageAreas_en: [
      'Metal cutting, machining cooling, and emulsified oil formulations',
      'Textile coning, blending oil, and fiber spinning lubricants',
      'Emollient softener in cosmetic creams, body lotions, and baby oils',
      'Foundry and concrete industry easy-demolding release fluids'
    ],
    features_tr: [
      'Yüksek viskozite indeksi (sıcaklıkla akışkanlığı değişmeyen kararlı yapı)',
      'Oksidasyon direnci ve aşırı basınca karşı aşınma önleyici moleküler film gücü',
      'Kokusuz, renksiz, kozmetik ve ilaç sınıfına uygun ultra rafine parafinik yapılar',
      'Mükemmel emülsifiye olabilme ve suyla kararlılık güvencesi'
    ],
    features_en: [
      'High viscosity index (stable structure preserving viscosity across temperatures)',
      'Oxidation resistance and anti-wear molecular film under extreme pressure',
      'Odorless, colorless, ultra-refined paraffinic structures suitable for cosmetics',
      'Outstanding emulsification capacity and excellent stability in water'
    ],
    sectors_tr: ['Metal İşleme Yağları', 'Tekstil Terbiye & İplik', 'Kozmetik & İlaç', 'Döküm & İnşaat'],
    sectors_en: ['Metalworking Lubricants', 'Textile Finishing & Spinning', 'Cosmetics & Pharma', 'Foundries & Building']
  }
};

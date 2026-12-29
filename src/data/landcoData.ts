export interface NavItem {
  label: string;
  path: string;
  subtitle: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Shtëpi', path: '/', subtitle: 'Përmbledhja e kompanisë dhe shërbimeve' },
  { label: 'Rreth nesh', path: '/rreth-nesh', subtitle: 'Historia, përvoja, certifikimet' },
  { label: 'Projekte', path: '/projekte', subtitle: 'Referenca të kontratave dhe punëve' },
  { label: 'SATNET', path: '/satnet', subtitle: 'Shërbime GNSS dhe regjistrim' },
  { label: 'Shërbim Rrjeti', path: '/sherbim-rrjeti', subtitle: 'Tarifa, aktivizim dhe mbulim' },
  { label: 'Produkte LaserTech', path: '/produkte-lasertech', subtitle: 'Katalog dhe broshura' },
  { label: 'Partnerë', path: '/partnere', subtitle: 'Organizata dhe marka partnere' },
  { label: 'Kontakt', path: '/kontakt', subtitle: 'Vendndodhje dhe formular kontakti' },
];

export const EXTERNAL_LINKS = {
  officialSite: 'https://landcoal.com/',
  topconCatalogOriginal: 'https://www.landcoal.com/produkte_topcon',
  shop: 'https://shop.landcoal.com/',
  portal: 'https://web2.landcoal.com/',
  facebook: 'https://www.facebook.com/landco70/',
  googleMapsFull:
    'https://www.google.com/maps/place/Land+%26+Co+Ltd/@41.3330044,19.8057576,17z/data=!4m15!1m8!3m7!1s0x135031007d6407d7:0xcc36c514844f4b46!2sLand+%26+Co+Ltd!8m2!3d41.3330044!4d19.8083325!10e1!16s%2Fg%2F11mrdgz8xc!3m5!1s0x135031007d6407d7:0xcc36c514844f4b46!8m2!3d41.3330044!4d19.8083325!16s%2Fg%2F11mrdgz8xc?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  googleMapsShort: 'https://goo.gl/maps/yLikFmPknEMUAJJ99',
} as const;

export const COMPANY_INFO = {
  name: 'Land & Co',
  legalName: 'Land & Co Ltd / Land&Co sh.p.k.',
  foundedYear: 1996,
  welcomeTitle: 'Mirësevini në Land&Co',
  positioning:
    'Land & Co prezantohet si ofrues shqiptar i konsulencës, projektimit dhe supervizimit në ndërtim. Një sektor tjetër i aktivitetit është furnizimi me instrumente elektronike profesionale për gjeodezi dhe topografi.',
  phone: '+355 68 203 5522',
  phoneHref: 'tel:+355682035522',
  email: 'info@landcoal.com',
  emailHref: 'mailto:info@landcoal.com',
  footerAddress:
    'Rruga Kongresi i Tiranës, Nd. 15, H. 7, Ap. 13, Tiranë 1057, Shqipëri.',
  contactPageAddress: 'Rruga Mine Peza, pranë Prokurorisë së Tiranës.',
  mapsAddress: 'Golden Tower A, Rruga Mine Peza 5, Tiranë 1057, Shqipëri.',
  mapsCategory: 'Kompani ndërtimi (përkthim nga ndërfaqja greqisht).',
  coordinates: '41.3330044, 19.8083325',
  plusCode: '8RM5+68 Tirana',
  addressConflictNote:
    'Mospërputhje adrese: adresa në footer (Rruga Kongresi i Tiranës) dhe adresa në faqen Kontakt / Google Maps (Golden Tower A, Rruga Mine Peza 5) nuk përputhen. Për vizitë ose publikim, konfirmoni adresën aktuale me kompaninë.',
  mapsRatingNote:
    'Nuk u shfaq vlerësim numerik në listimin e saktë të Google Maps.',
} as const;

export const GOOGLE_MAPS_HOURS = [
  {
    day: 'E martë – E enjte',
    hours: '09:00–16:30',
    flagged: false,
  },
  {
    day: 'E premte',
    hours: '09:00–14:30',
    flagged: false,
  },
  {
    day: 'E shtunë – E diel',
    hours: 'Mbyllur',
    flagged: false,
  },
  {
    day: 'E hënë',
    hours: '09:00–04:30 (AM) — orar i pazakontë në listim, duhet konfirmuar',
    flagged: true,
  },
];

export const HERO_METRICS = [
  {
    value: '1996',
    label: 'Viti i krijimit (Land&Co sh.p.k.)',
  },
  {
    value: '1–2 cm',
    label: 'Saktësia e deklaruar RTK (SATNET)',
  },
  {
    value: '10',
    label: 'Projekte të publikuara (1996–2018)',
  },
];

export interface ServiceSector {
  number: string;
  field: string;
  summary: string;
  tag: string;
}

export const HOME_SERVICES: ServiceSector[] = [
  {
    number: '01',
    field: 'Projektim',
    summary: 'Inxhinieri civile, rrugë, hidroteknikë dhe gjeodezi.',
    tag: 'Inxhinieri',
  },
  {
    number: '02',
    field: 'Energji',
    summary: 'Projektimi dhe montimi i instalimeve fotovoltaike.',
    tag: 'Fotovoltaikë',
  },
  {
    number: '03',
    field: 'Prona',
    summary: 'Regjistrimi fillestar dhe dokumentimi i pasurive të paluajtshme.',
    tag: 'Kadastër',
  },
  {
    number: '04',
    field: 'Ndërtim',
    summary: 'Kontrolli, supervizimi dhe kolaudimi i veprave inxhinierike.',
    tag: 'Supervizim',
  },
  {
    number: '05',
    field: 'Monitorim',
    summary: 'Matja e lëvizjeve të objekteve strategjike gjatë tërmeteve.',
    tag: 'Struktura',
  },
  {
    number: '06',
    field: 'Studime',
    summary: 'Analiza sizmike e gjeoteknike për tokën dhe themelet.',
    tag: 'Gjeoteknikë',
  },
  {
    number: '07',
    field: 'GNSS',
    summary: 'Akses profesional në rrjetin CORS përmes SATNET.',
    tag: 'RTK / DGPS',
  },
  {
    number: '08',
    field: 'UAV / hartografi',
    summary: 'Imazhe ajrore me rezolucion 2–5 cm, ortofoto 3D dhe modele të terrenit.',
    tag: 'Fotogrametri',
  },
];

export const HOME_BRANDS = [
  'KOLIDA & SOUTH',
  'Laser Technology',
  'INTUICOM',
  'OTT',
];

export const HOME_SOFTWARE = [
  'Magnet (Topcon)',
  'ArcGIS (Esri)',
  'WebGIS',
  'AutoCAD Civil 3D',
  'AutoCAD Map',
  'GeoMedia',
];

export const ABOUT_CONTENT = {
  history:
    'Sipas faqes, Land&Co sh.p.k. u krijua në vitin 1996. Ajo kombinon konsulencën dhe projektimin e ndërtimit me tregtimin e teknologjisë së gjeopozicionimit.',
  historicalNote:
    'Teksti i publikuar përmend "24 vjet eksperiencë"; ky është formulim historik i faqes origjinale dhe jo një rillogaritje e re për vitin 2026.',
  institutionalExperience:
    'Faqja përmend projekte me Bashkimin Evropian, OSBE, ZRPP, Tracasa, Inypsa dhe ARD Inc. Një pjesë e punës lidhet me hartografinë e pronës në sistemet GIS. Gjithashtu referohen kontrata rrugore me ARRSH dhe zhvillimi i referencës gjeodezike kombëtare me ASIG.',
  institutionalPartners: [
    'Bashkimi Evropian (BE)',
    'OSBE / OSCE',
    'ZRPP',
    'Tracasa',
    'Inypsa',
    'ARD Inc',
    'ARRSH',
    'ASIG',
  ],
  certifications: [
    {
      standard: 'ISO 9001:2015',
      scope: 'Menaxhimi i cilësisë.',
    },
    {
      standard: 'ISO 14001:2015',
      scope: 'Menaxhimi mjedisor.',
    },
    {
      standard: 'Aktivitete të mbuluara',
      scope:
        'Projektim, supervizim dhe kolaudim në infrastrukturë rrugore, hekurudhore, ura, ndërtim civil e industrial, ujësjellës e kanalizime, topografi dhe studime gjeologjike/gjeoteknike.',
    },
  ],
  certificationsCaveat:
    'Deklaratat për certifikime dhe kontrata raportohen sipas website-it. Dokumentet e certifikatave, vlefshmëria dhe statusi aktual i kontratave nuk janë kontrolluar në regjistra të pavarur.',
};

export interface ProjectReference {
  id: string;
  year: string;
  client: string;
  category: 'Gjeodezi & ASIG' | 'UAV & 3D' | 'Kadastër & Prona' | 'Rrugë & Infrastrukturë';
  work: string;
}

export const PROJECTS_LIST: ProjectReference[] = [
  {
    id: '2018-asig',
    year: '2018',
    client: 'ASIG',
    category: 'Gjeodezi & ASIG',
    work: 'KRGJSH me Universitetin e Selanikut dhe specialistë nga Shqipëria e Greqia: 42 pika gravimetrike të rendit të parë; gjeoid Tiranë–Durrës për rreth 500 km²; 11 pika magnetike; dy mareografë real-time në Shëngjin dhe Orikum.',
  },
  {
    id: '2016-gjirokaster-uet',
    year: '2016',
    client: 'Prefektura Gjirokastër / Qendra UET',
    category: 'UAV & 3D',
    work: 'Skanim me dron dhe vizita virtuale 3D të kalave në projektin rajonal Net Castle.',
  },
  {
    id: '2015-aluizni-lushnje',
    year: '2015',
    client: 'ALUIZNI Lushnjë',
    category: 'Kadastër & Prona',
    work: 'Dokumentacion për legalizimin e ndërtimeve në 7 zona kadastrale.',
  },
  {
    id: '2012-2013-tracasa',
    year: '2012–2013',
    client: 'Tracasa',
    category: 'Kadastër & Prona',
    work: 'Hartat e pronave: Sarandë (8642), Ksamil (2297), Durrës (8518).',
  },
  {
    id: '2013-albpetrol',
    year: '2013',
    client: 'Albpetrol',
    category: 'Gjeodezi & ASIG',
    work: 'Plane rilevimi për 9,000 objekte.',
  },
  {
    id: '2009-2010-arrsh',
    year: '2009–2010',
    client: 'Autoriteti Rrugor',
    category: 'Rrugë & Infrastrukturë',
    work: 'Projektim rrugor: Voskopojë–Kamp (Kisha e Shën Prodhomit), Kthesa Dardhë–Boboshticë.',
  },
  {
    id: '2004-2005-be',
    year: '2004–2005',
    client: 'BE',
    category: 'Kadastër & Prona',
    work: 'Hartat e pronës në Maliq (2573) dhe Korçë (8561, 8563).',
  },
  {
    id: '2003-ard-inc',
    year: '2003',
    client: 'ARD Inc',
    category: 'Kadastër & Prona',
    work: 'Hartat e pronës në Fier (8532).',
  },
  {
    id: '2005-2011-osbe',
    year: '2005–2011',
    client: 'OSBE',
    category: 'Kadastër & Prona',
    work: 'Vlorë (8605), Bathore (3992), si edhe studim i pronësisë në 16 zona të bregdetit jugor (2010–2011).',
  },
  {
    id: '1996-2003-nmp-srpp',
    year: '1996–2003',
    client: 'NMP / SRPP',
    category: 'Kadastër & Prona',
    work: 'Regjistrim i pasurive të paluajtshme.',
  },
];

export const SATNET_DATA = {
  title: 'SATNET LIVE ALBANIA',
  subtitle: 'Rrjeti GNSS, përdorimi profesional dhe kërkesa për akses.',
  overview:
    'Land&Co e përshkruan SATNET si rrjet fleksibël në kohë reale për pozicionim profesional. Është projektuar edhe për situata kur infrastruktura tjetër CORS nuk garanton mbulim të përshtatshëm.',
  accuracyRows: [
    { method: 'RTK', accuracy: '1–2 cm në plan dhe lartësi' },
    { method: 'DGPS', accuracy: '20–50 cm në plan dhe lartësi' },
  ],
  usageModes: [
    'Akses standard në rrjet për RTK dhe DGPS.',
    'Stacione të dedikuara GNSS për projekte infrastrukturore që kërkojnë saktësi më të lartë.',
    'Monitorim në kohë reale i lëvizjeve të strukturave strategjike dhe lëkundjeve sizmike.',
  ],
  protocols: ['CMR', 'CMR+', 'DGPS', 'RTCM 2.3', 'RTCM 3.0', 'GPS + GLONASS'],
  protocolNote:
    'Për konfigurimin, faqja publike paraqet endpoint-in e rrjetit dhe përdorimin e kredencialeve individuale.',
  coverage:
    'Zona qendrore të Shqipërisë dhe pjesë të Kosovës e Maqedonisë së Veriut.',
  offer:
    'Faqja publikon një periudhë prove 3-ditore për regjistrime të reja dhe akses falas njëvjeçar për klientët që blejnë GPS nga Land&Co. Oferta aktuale duhet konfirmuar me kompaninë.',
  mobileApp: 'SATNET Live Mobile (aplikacion i referuar për App Store)',
  formWorkflow: [
    'Vizitori plotëson kërkesën në formularin e faqes ose përdor SATNET Live Mobile.',
    'Pas regjistrimit, kompania i dërgon informacionin e aksesit.',
    'Përdoruesi konfiguron marrësin GNSS dhe përdor shërbimin e kërkuar.',
    'Për përdoruesit ekzistues përmendet një rrugë për akses në shërbim.',
  ],
  formCaveat:
    'Shënim verifikimi: regjistrimi dhe dërgimi publik i formularit nuk dërgojnë të dhëna në server të jashtëm nga kjo faqe; menaxhimi i fjalëkalimeve, njoftimet dhe kredencialet konfirmohen direkt nga Land & Co.',
};

export const NETWORK_SERVICE_DATA = {
  title: 'Tarifat dhe shërbimet e rrjetit',
  subtitle: 'Faqja e aktivizimit dhe e pagesave për RTK / DGPS.',
  packages: [
    {
      name: 'RTK + DGPS',
      duration: '1 ditë',
      price: '10.00 USD',
      note: 'Pa TVSH (sipas website-it)',
    },
    {
      name: 'RTK + DGPS',
      duration: '1 muaj',
      price: '100.00 USD',
      note: 'Pa TVSH (sipas website-it)',
    },
  ],
  vatNote:
    'Të dyja paketat paraqiten si të disponueshme. Çmimet janë pa TVSH, sipas website-it. Kompanitë që kërkojnë faturë me TVSH udhëzohen të komunikojnë me Land&Co.',
  otherServices: [
    'Të dhëna statike RINEX nga stacionet e përhershme, me kërkesë direkte.',
    'Përpunim i matjeve statike të rrjeteve me shtrirje të gjerë dhe saktësi të lartë.',
    'Konfigurime ose shërbime të posaçme sipas projektit dhe nevojave të kompanive.',
    'Modelim lokal i gjeoidit me nivelim me precizion të lartë; faqja përmend 0.2–0.3 mm/km.',
  ],
  userGuidance:
    'Faqja rekomandon testimin e rrjetit në zonën e punës përpara përdorimit. Mbulimi i publikuar përfshin pjesën më të madhe të Shqipërisë dhe disa zona të Kosovës e Maqedonisë së Veriut.',
  caveat:
    'Çmimet janë shifra të publikuara në faqe, jo ofertë e verifikuar aktualisht. Procesi i pagesës dhe disponueshmëria nuk u testuan. Informacioni historik për modelet e gjeoidit (0.2–0.3 mm/km) nuk duhet marrë si gjendje aktuale pa konfirmim teknik.',
};

export const LASERTECH_DATA = {
  title: 'Laser Technology',
  subtitle: 'Faqe prezantuese e instrumenteve me lazer, broshurave dhe shërbimit.',
  intro:
    'Faqja e përshkruan Land&Co si distributor të Laser Technology në Shqipëri. Referon shitje, servis dhe garanci për instrumentet e përfaqësuara, duke paraqitur disa modele si shembuj.',
  models: [
    {
      model: 'TruPulse 200 Series',
      summary: 'Matje të distancave dhe këndeve; llogaritje horizontale e vertikale.',
    },
    {
      model: 'TruPulse 200L',
      summary: 'Sensor pjerrësie dhe zmadhim optik 4x për matjen e objektivave dhe lartësive.',
    },
    {
      model: 'TruPulse 200X',
      summary:
        'Model rezistent ndaj ujit me ekran LED të kuq dhe Bluetooth; kompatibilitet i deklaruar me iOS, Android dhe Windows Mobile.',
    },
    {
      model: 'TruPulse 360 Series',
      summary: 'Busull e integruar, matje azimuti dhe llogaritje ndërmjet dy objektivave.',
    },
    {
      model: 'TruPulse 360 B / 360 R',
      summary:
        '360 R prezantohet si version kompakt e rezistent ndaj ujit, me funksione të ngjashme me 360 B.',
    },
  ],
  brochures: [
    'Broshura TruPulse 200',
    'Broshura TruPulse 200L',
    'Broshura TruePoint 300',
    'Katalogu LTI dhe faqja e prodhuesit (lasertech.com)',
  ],
  techNotes:
    'Funksioni Missing Line përdoret për të llogaritur marrëdhënien e matjes midis dy pikave të largëta. Faqja përmend gjithashtu TruVector 360° Compass Technology për azimutin.',
  caveat:
    'Specifikimet janë përmbledhje të katalogut të publikuar. Modelet, broshurat, çmimet, stoku dhe kompatibiliteti aktual duhen kontrolluar te prodhuesi ose Land&Co.',
  officialManufacturerUrl: 'https://www.lasertech.com/',
};

export const TOPCON_DATA = {
  title: 'Topcon Positioning System',
  subtitle: 'Faqe e indeksuar e kompanisë; nuk shfaqej në menunë kryesore të verifikuar.',
  categories: [
    { category: 'Hartografi ajrore', models: 'Falcon 8; Sirius.' },
    { category: 'Skanim 3D', models: 'GLS-2000 3D Laser Scanner.' },
    {
      category: 'Stacione totale',
      models: 'IS-3, MS, PS, DS-200i, DS Series, OS Series, ES Series.',
    },
    { category: 'Vendosje në terren', models: 'Layout Navigator 100.' },
    { category: 'Kontrollues terreni', models: 'FC-500, FC-336.' },
    { category: 'Marrës GPS/GNSS', models: 'GR-5, HiPer SR, HiPer V.' },
    { category: 'Lazer ndërtimi', models: 'RL-SV2S, RL-H4C.' },
    { category: 'Nivele', models: 'DL-500 Digital Levels, AT-B Auto-Levels.' },
  ],
  contentsNote:
    'Për secilën familje instrumentesh, katalogu përfshin përshkrime, imazhe, karakteristika teknike dhe lidhje për broshura. Disa broshura paraqiten në variante AL dhe EN. Fushat teknike ndryshojnë sipas modelit: saktësi, rreze matjeje, kanale GNSS, komunikim, autonomi, mbrojtje dhe funksione software.',
  statusCaveat:
    'Kjo është një faqe shtesë e identifikuar nga indeksimi publik (landcoal.com/produkte_topcon). Nuk mund të konfirmohet nëse Land&Co i shet ende të gjitha këto modele ose nëse faqja vazhdon të përdoret si katalog aktiv. Katalogu nuk është provë e stokut aktual — për një inventar tregtar të përditësuar duhen marrë të dhëna nga dyqani ose nga kompania.',
};

export interface PartnerLink {
  name: string;
  url: string;
  group: 'Partnerë' | 'Lidhje nga faqja kryesore';
}

export const PARTNERS_LIST: PartnerLink[] = [
  { name: 'OSCE / OSBE', url: 'https://www.osce.org/', group: 'Partnerë' },
  { name: 'Tracasa', url: 'https://www.tracasa.es/en/index.aspx', group: 'Partnerë' },
  { name: 'INTUICOM', url: 'https://www.intuicom.com/', group: 'Partnerë' },
  { name: 'Laser Technology', url: 'https://www.lasertech.com/', group: 'Partnerë' },
  { name: 'GeoPower sh.p.k.', url: 'https://geopowershpk.com/', group: 'Partnerë' },
  { name: 'Geobiz Erasmus', url: 'https://geobiz.eu/', group: 'Partnerë' },
  {
    name: 'Topcon Positioning',
    url: 'https://www.topconpositioning.com/',
    group: 'Partnerë',
  },
  { name: 'ARD Inc', url: 'https://www.ard-inc.net/', group: 'Partnerë' },
  {
    name: 'KOLIDA / SOUTH',
    url: 'https://www.kolidainstrument.com/',
    group: 'Lidhje nga faqja kryesore',
  },
  {
    name: 'OTT',
    url: 'https://www.ott.com/',
    group: 'Lidhje nga faqja kryesore',
  },
  {
    name: 'Facebook (Land & Co)',
    url: 'https://www.facebook.com/landco70/',
    group: 'Lidhje nga faqja kryesore',
  },
];

export const PARTNERS_CAVEAT =
  'Faqja e partnerëve përdor kryesisht logo të klikueshme si referenca të bashkëpunimit dhe markave, pa përshkrime të hollësishme të marrëveshjeve ose datat e bashkëpunimit. Partnerët janë raportuar nga lidhjet e faqes, jo nga verifikimi i marrëveshjeve aktuale.';

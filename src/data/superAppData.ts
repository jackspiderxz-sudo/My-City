export type Language = 'ta' | 'en';

export type SuperTabId =
  | 'home'
  | 'services'
  | 'tourism'
  | 'contacts'
  | 'govportal';

export type FeedCategory =
  | 'all'
  | 'press'
  | 'recruitments'
  | 'announcements'
  | 'tenders'
  | 'events';

export type TileTone =
  | 'navy'
  | 'maroon'
  | 'gold'
  | 'emerald'
  | 'indigo'
  | 'teal'
  | 'amber'
  | 'slate'
  | 'crimson'
  | 'sky'
  | 'cyan'
  | 'violet'
  | 'rose';

export const KODAIKANAL_HERO_IMAGE =
  '/src/assets/images/kodaikanal_hills_card_1796647217000.jpg';
export const PALANI_IMAGE =
  '/src/assets/images/palani_temple_hills_1796647219148.jpg';
export const ROCKFORT_IMAGE =
  '/src/assets/images/dindigul_rockfort_hero_1796647215503.jpg';
export const SIRUMALAI_IMAGE =
  '/src/assets/images/sirumalai_forest_hills_1796647219273.jpg';

export const TAB_META: Record<
  SuperTabId,
  {
    taLabel: string;
    enLabel: string;
    taSubtitle: string;
    enSubtitle: string;
  }
> = {
  home: {
    taLabel: 'முகப்பு',
    enLabel: 'Home',
    taSubtitle: 'முகப்புத் தளம்',
    enSubtitle: 'Home Portal',
  },
  services: {
    taLabel: 'சேவைகள்',
    enLabel: 'Services',
    taSubtitle: 'குடிமக்கள் சேவைகள்',
    enSubtitle: 'Citizen Services',
  },
  tourism: {
    taLabel: 'சுற்றுலா',
    enLabel: 'Tourism',
    taSubtitle: 'சுற்றுலா & பாரம்பரியம்',
    enSubtitle: 'Tourism & Heritage',
  },
  contacts: {
    taLabel: 'தொடர்பு',
    enLabel: 'Contacts',
    taSubtitle: 'தொடர்பு மையம்',
    enSubtitle: 'Contact Portal',
  },
  govportal: {
    taLabel: 'அரசு தளம்',
    enLabel: 'GOV Portal',
    taSubtitle: 'அரசு இணையதளங்கள்',
    enSubtitle: 'GOV Portal • State & Central',
  },
};

export interface QuickAccessShortcut {
  id: string;
  taLabel: string;
  enLabel: string;
  url: string;
  tone: TileTone;
  iconName:
    | 'file-check'
    | 'map'
    | 'mountain'
    | 'briefcase'
    | 'file-text'
    | 'message-square'
    | 'vote'
    | 'award'
    | 'scale'
    | 'megaphone';
  serviceModalId?: string;
  feedFilter?: FeedCategory;
}

export const QUICK_ACCESS_SHORTCUTS: QuickAccessShortcut[] = [
  {
    id: 'qa-esevai',
    taLabel: 'இ-சேவை',
    enLabel: 'e-Sevai',
    url: 'https://www.tnesevai.tn.gov.in/',
    tone: 'navy',
    iconName: 'file-check',
    serviceModalId: 'svc-esevai',
  },
  {
    id: 'qa-patta',
    taLabel: 'பட்டா / நிலம்',
    enLabel: 'Patta / Land',
    url: 'https://eservices.tn.gov.in/eservicesnew/home.html',
    tone: 'emerald',
    iconName: 'map',
    serviceModalId: 'svc-patta',
  },
  {
    id: 'qa-kodaikanal',
    taLabel: 'கொடை பாஸ்',
    enLabel: 'Kodai Pass',
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'teal',
    iconName: 'mountain',
  },
  {
    id: 'qa-recruitments',
    taLabel: 'வேலைவாய்ப்பு',
    enLabel: 'Recruitments',
    url: 'https://dindigul.nic.in/notice_category/recruitment/',
    tone: 'maroon',
    iconName: 'briefcase',
    feedFilter: 'recruitments',
  },
  {
    id: 'qa-tenders',
    taLabel: 'டெண்டர்கள்',
    enLabel: 'Tenders',
    url: 'https://dindigul.nic.in/notice_category/tenders/',
    tone: 'amber',
    iconName: 'file-text',
    feedFilter: 'tenders',
  },
  {
    id: 'qa-cm',
    taLabel: 'முதல்வர் உதவி',
    enLabel: 'CM Helpline',
    url: 'https://mudhalvarinmugavari.tn.gov.in/',
    tone: 'crimson',
    iconName: 'message-square',
  },
  {
    id: 'qa-voter',
    taLabel: 'வாக்காளர்',
    enLabel: 'Voter / EVM',
    url: 'https://voters.eci.gov.in/',
    tone: 'indigo',
    iconName: 'vote',
    serviceModalId: 'svc-election',
  },
  {
    id: 'qa-certificates',
    taLabel: 'சான்றிதழ்கள்',
    enLabel: 'Certificates',
    url: 'https://www.crstn.org/',
    tone: 'gold',
    iconName: 'award',
    serviceModalId: 'svc-birth-death',
  },
  {
    id: 'qa-rti',
    taLabel: 'RTI ஆன்லைன்',
    enLabel: 'RTI Online',
    url: 'https://rtionline.tn.gov.in/',
    tone: 'slate',
    iconName: 'scale',
  },
  {
    id: 'qa-grievance',
    taLabel: 'மக்கள் குறைதீர்',
    enLabel: 'Grievance',
    url: 'https://mudhalvarinmugavari.tn.gov.in/',
    tone: 'maroon',
    iconName: 'megaphone',
    feedFilter: 'announcements',
  },
];

export interface DistrictFeedItem {
  id: string;
  categories: Exclude<FeedCategory, 'all'>[];
  dateIso: string;
  dateDisplay: string;
  taCategory: string;
  enCategory: string;
  taTitle: string;
  enTitle: string;
  taSummary: string;
  enSummary: string;
  taDept: string;
  enDept: string;
  url: string;
}

export const FEED_FILTER_PILLS: {
  id: FeedCategory;
  ta: string;
  en: string;
}[] = [
  {id: 'all', ta: 'அனைத்து செய்திகள்', en: 'All Updates'},
  {id: 'press', ta: 'செய்தி வெளியீடுகள்', en: 'Press Releases'},
  {id: 'recruitments', ta: 'வேலைவாய்ப்புகள்', en: 'Recruitments'},
  {id: 'announcements', ta: 'அறிவிப்புகள்', en: 'Announcements'},
  {id: 'tenders', ta: 'டெண்டர்கள்', en: 'Tenders'},
  {id: 'events', ta: 'நிகழ்வுகள்', en: 'Events'},
];

export const DISTRICT_FEED_ITEMS: DistrictFeedItem[] = [
  {
    id: 'ungalai-thedi-1612',
    categories: ['announcements', 'events'],
    dateIso: '2026-12-16',
    dateDisplay: '16.12.2026',
    taCategory: 'அறிவிப்பு · நிகழ்வு',
    enCategory: 'Announcement · Event',
    taTitle: '“உங்களைத் தேடி, உங்கள் ஊரில்” திட்ட முகாம் – 16.12.2026',
    enTitle: '“Ungalai Thedi, Ungal Ooril” Scheme Camp – 16.12.2026',
    taSummary:
      'மாவட்ட ஆட்சியர் தலைமையில் வட்ட அளவிலான கள ஆய்வு, பொதுமக்கள் மனு பெறுதல் மற்றும் நலத்திட்ட உதவிகள் வழங்கும் சிறப்பு முகாம்.',
    enSummary:
      'Taluk-level field inspection, citizen grievance petitions, and on-the-spot welfare scheme delivery led by the District Collector.',
    taDept: 'மாவட்ட ஆட்சியரகம், திண்டுக்கல்',
    enDept: 'Dindigul Collectorate',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'employment-camp-1212',
    categories: ['events', 'recruitments'],
    dateIso: '2026-12-12',
    dateDisplay: '12.12.2026',
    taCategory: 'நிகழ்வு · வேலைவாய்ப்பு',
    enCategory: 'Event · Recruitment',
    taTitle: 'மாபெரும் தனியார் துறை வேலைவாய்ப்பு முகாம் – 12.12.2026',
    enTitle: 'Mega Private Sector Employment Camp – 12.12.2026',
    taSummary:
      'திண்டுக்கல் மாவட்ட வேலைவாய்ப்பு மற்றும் தொழில்நெறி வழிகாட்டும் மையம் நடத்தும் மாபெரும் இலவச தனியார் துறை வேலைவாய்ப்பு முகாம்.',
    enSummary:
      'Free district-wide mega job fair organized by the District Employment & Career Guidance Centre with leading private employers.',
    taDept: 'மாவட்ட வேலைவாய்ப்பு அலுவலகம்',
    enDept: 'District Employment Office',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'grievance-day-0712',
    categories: ['announcements', 'events'],
    dateIso: '2026-12-07',
    dateDisplay: '07.12.2026',
    taCategory: 'மக்கள் குறைதீர்',
    enCategory: 'Announcement',
    taTitle: 'மக்கள் குறைதீர்க்கும் நாள் கூட்டம் – 07.12.2026',
    enTitle: 'Public Grievance Redressal Day Meeting – 07.12.2026',
    taSummary:
      'திண்டுக்கல் வேலுநாச்சியார் வளாகத்தில் மாவட்ட ஆட்சியர் தலைமையில் வாராந்திர மக்கள் குறைதீர்க்கும் நாள் கூட்டம் மற்றும் முதியோர் உதவித்தொகை மனு தீர்வு.',
    enSummary:
      'Weekly Public Grievance Redressal Day chaired by the District Collector at Velunachiyar Complex for citizen petitions and welfare relief.',
    taDept: 'வருவாய் & பேரிடர் மேலாண்மை',
    enDept: 'Revenue & Disaster Mgmt',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'flag-day-2026',
    categories: ['press'],
    dateIso: '2026-12-07',
    dateDisplay: '07.12.2026',
    taCategory: 'செய்தி வெளியீடு',
    enCategory: 'Press Release',
    taTitle: 'ஆயுதப் படைகள் கொடி நாள் 2026 அனுசரிப்பு',
    enTitle: 'Armed Forces Flag Day 2026 Observed',
    taSummary:
      'முன்னாள் படைவீரர்கள் மற்றும் அவர்களின் குடும்பத்தினர் நலனுக்கான ஆயுதப் படைகள் கொடி நாள் நிதி திரட்டல் & மரியாதை நிகழ்வு.',
    enSummary:
      'District administration commemorates Armed Forces Flag Day 2026 with welfare fund mobilization supporting ex-servicemen and their families.',
    taDept: 'செய்தி மக்கள் தொடர்பு (DIPR)',
    enDept: 'DIPR & Ex-Servicemen Welfare',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'dhs-recruitment-2026',
    categories: ['recruitments'],
    dateIso: '2026-12-05',
    dateDisplay: '05.12.2026',
    taCategory: 'வேலைவாய்ப்பு',
    enCategory: 'Recruitment',
    taTitle:
      'வேலைவாய்ப்பு: திண்டுக்கல் மாவட்ட நலவாழ்வுச் சங்கம் (DGMCH & ஆயுஷ்) & ஒப்பந்த செவிலியர்',
    enTitle:
      'Recruitment: Dindigul District Health Society (DGMCH & Ayush) & Contract Staff Nurse',
    taSummary:
      'திண்டுக்கல் அரசு மருத்துவக் கல்லூரி மருத்துவமனை (DGMCH), ஆயுஷ் பிரிவு மற்றும் ஆரம்ப சுகாதார நிலையங்களுக்கான ஒப்பந்த செவிலியர் & மருத்துவப் பணியிட அறிவிப்பு.',
    enSummary:
      'Applications invited by Dindigul District Health Society for DGMCH, Ayush wing, and PHC Contract Staff Nurse & clinical support positions.',
    taDept: 'மாவட்ட நலவாழ்வுச் சங்கம் (DHS)',
    enDept: 'District Health Society (DHS)',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'child-welfare-panchayat-2026',
    categories: ['recruitments'],
    dateIso: '2026-12-04',
    dateDisplay: '04.12.2026',
    taCategory: 'வேலைவாய்ப்பு',
    enCategory: 'Recruitment',
    taTitle:
      'வேலைவாய்ப்பு: குழந்தைகள் நல ஆதரவுப் பணியாளர் (20 இடங்கள்) & ஊராட்சி செயலர் அறிவிப்பு',
    enTitle:
      'Recruitment: Child Welfare Support Person (20 Posts) & Panchayat Secretary Notification',
    taSummary:
      'மாவட்ட குழந்தைகள் பாதுகாப்பு அலகில் 20 ஆதரவுப் பணியாளர்கள் மற்றும் ஊரக வளர்ச்சித் துறையின் ஊராட்சி செயலர் காலிப்பணியிட விண்ணப்ப அறிவிப்புகள்.',
    enSummary:
      'Official recruitment circulars for 20 Child Welfare Support Person posts under DCPU and Village Panchayat Secretary vacancies across blocks.',
    taDept: 'குழந்தைகள் பாதுகாப்பு & ஊரக வளர்ச்சி',
    enDept: 'Child Protection & Rural Dev',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'agri-borewell-tender',
    categories: ['tenders'],
    dateIso: '2026-12-03',
    dateDisplay: '03.12.2026',
    taCategory: 'டெண்டர்',
    enCategory: 'Tender',
    taTitle:
      'டெண்டர்: ஆதிதிராவிடர் / பழங்குடியின விவசாயிகளுக்கான வேளாண் பொறியியல் ஆழ்துளை கிணறு அமைத்தல்',
    enTitle:
      'Tender: Agricultural Engineering Borewell Drilling for SC/ST Farmers',
    taSummary:
      'திண்டுக்கல் மாவட்ட வேளாண்மைப் பொறியியல் துறை சார்பில் SC/ST விவசாயிகள் நலனுக்கான ஆழ்துளை கிணறு அமைக்கும் பணிக்கான மின்னணு ஒப்பந்தப்புள்ளி.',
    enSummary:
      'Sealed e-tender invited by the Agricultural Engineering Department for borewell drilling works benefiting SC/ST farmers in Dindigul District.',
    taDept: 'வேளாண்மைப் பொறியியல் துறை',
    enDept: 'Agricultural Engineering Dept',
    url: 'https://dindigul.nic.in/',
  },
  {
    id: 'guna-pillar-eco-booking',
    categories: ['announcements', 'events'],
    dateIso: '2026-12-02',
    dateDisplay: '02.12.2026',
    taCategory: 'சுற்றுலா அறிவிப்பு',
    enCategory: 'Eco-Tourism Pass',
    taTitle: 'குணா குகை & பில்லர் ராக் சூழல் சுற்றுலா ஆன்லைன் டிக்கெட் முன்பதிவு',
    enTitle: 'Online Ticket Booking for Guna Cave & Pillar Rock Eco-Tourism',
    taSummary:
      'கொடைக்கானல் வனத்துறை கட்டுப்பாட்டில் உள்ள குணா குகை, பில்லர் ராக் மற்றும் பைன் காடுகளுக்கான ஆன்லைன் நுழைவுச் சீட்டு & பார்வையாளர் வழிகாட்டி.',
    enSummary:
      'Book official eco-tourism entry tickets online for Kodaikanal Guna Cave, Pillar Rocks, Pine Forest, and Moir Point under TN Forest Department.',
    taDept: 'கொடைக்கானல் வனத்துறை & சுற்றுலா',
    enDept: 'Kodaikanal Forest & Tourism',
    url: 'https://dindigul.nic.in/',
  },
];

/* ================= TAB 2: 24 LIFE-STAGE CITIZEN & BUSINESS PORTALS ================= */

export interface ServiceGridItem {
  id: string;
  taLabel: string;
  enLabel: string;
  taTitle: string;
  enTitle: string;
  taDesc: string;
  enDesc: string;
  url: string;
  domain: string;
  tone: TileTone;
  iconName:
    | 'baby'
    | 'fingerprint'
    | 'file-check'
    | 'folder-lock'
    | 'graduation-cap'
    | 'landmark'
    | 'credit-card'
    | 'vote'
    | 'car'
    | 'plane'
    | 'briefcase'
    | 'shield-check'
    | 'heart'
    | 'shopping-bag'
    | 'map'
    | 'users'
    | 'sprout'
    | 'hard-hat'
    | 'factory'
    | 'receipt'
    | 'utensils'
    | 'ship'
    | 'building-2'
    | 'building';
  taChecklist?: string[];
  enChecklist?: string[];
  taSteps?: string[];
  enSteps?: string[];
  isDepartmentsDirectory?: boolean;
  isElectionGuide?: boolean;
}

export const CITIZEN_SERVICES_GRID: ServiceGridItem[] = [
  {
    id: 'svc-birth-death',
    taLabel: 'பிறப்பு & இறப்பு',
    enLabel: 'Birth & Death Cert',
    taTitle: 'பிறப்பு & இறப்பு சான்றிதழ் பதிவு (CRSTN)',
    enTitle: 'Birth & Death Certificate Portal (CRSTN)',
    taDesc:
      'தமிழ்நாடு பிறப்பு மற்றும் இறப்புப் பதிவு இணையதளத்தில் டிஜிட்டல் சான்றிதழ்களை உடனே தேடிப் பதிவிறக்கம் செய்யலாம்.',
    enDesc:
      'Search, verify, and download digitally signed Birth and Death certificates across Tamil Nadu municipalities and town panchayats.',
    url: 'https://www.crstn.org/',
    domain: 'crstn.org',
    tone: 'teal',
    iconName: 'baby',
    taChecklist: [
      'பிறந்த / இறந்த தேதி, பாலினம் & மாவட்டம் (திண்டுக்கல்)',
      'மருத்துவமனை / நகராட்சி பதிவு எண் & மொபைல் எண்',
    ],
    enChecklist: [
      'Date of Birth / Death, Gender & District (Dindigul)',
      'Hospital or Municipal Registration Number & Mobile Number',
    ],
  },
  {
    id: 'svc-aadhaar',
    taLabel: 'ஆதார் சேவை',
    enLabel: 'Aadhaar Portal',
    taTitle: 'myAadhaar டிஜிட்டல் ஆதார் சேவைகள் (UIDAI)',
    enTitle: 'myAadhaar Citizen Portal (UIDAI)',
    taDesc:
      'இ-ஆதார் பதிவிறக்கம், முகவரிப் புதுப்பிப்பு, PVC ஆதார் அட்டை விண்ணப்பம் மற்றும் பயோமெட்ரிக் பாதுகாப்பு.',
    enDesc:
      'Download e-Aadhaar, update address/documents online, order Aadhaar PVC card, and manage biometric lock.',
    url: 'https://myaadhaar.uidai.gov.in/',
    domain: 'myaadhaar.uidai.gov.in',
    tone: 'navy',
    iconName: 'fingerprint',
    taChecklist: [
      '12 இலக்க ஆதார் எண் & இணைக்கப்பட்ட மொபைல் எண் (OTP)',
      'முகவரி மாற்றத்திற்கு செல்லுபடியாகும் முகவரி ஆதாரம் (PoA)',
    ],
    enChecklist: [
      '12-digit Aadhaar Number & registered mobile number for OTP',
      'Valid Proof of Address (PoA) for online demographic updates',
    ],
  },
  {
    id: 'svc-esevai',
    taLabel: 'சாதி & வருமானம்',
    enLabel: 'Caste & Income Cert',
    taTitle: 'சாதி, வருமானம் & இருப்பிடச் சான்றிதழ்கள் (TN e-Sevai)',
    enTitle: 'Caste, Income & Nativity Certificates (TN e-Sevai)',
    taDesc:
      'வருவாய்த் துறையின் சாதி, வருமானம், இருப்பிடம் மற்றும் முதல் பட்டதாரி சான்றிதழ்களுக்கு ஆன்லைனில் விண்ணப்பித்து நிலை அறியலாம்.',
    enDesc:
      'Apply online and track digitally signed Community, Income, Nativity, and First Graduate certificates via TN e-Sevai.',
    url: 'https://www.tnesevai.tn.gov.in/',
    domain: 'tnesevai.tn.gov.in',
    tone: 'emerald',
    iconName: 'file-check',
    taChecklist: [
      'ஆதார் அட்டை, பாஸ்போர்ட் புகைப்படம் & குடும்ப அட்டை',
      'பெற்றோர் சாதிச் சான்றிதழ் / பள்ளி TC & சுய உறுதிமொழிப் படிவம்',
    ],
    enChecklist: [
      'Aadhaar Card, Passport Photo & Smart Family / Ration Card',
      'Parent Community Certificate / School TC & Self-Declaration Form',
    ],
  },
  {
    id: 'svc-digilocker',
    taLabel: 'கல்வி & DigiLocker',
    enLabel: 'School & DigiLocker',
    taTitle: 'பள்ளி மதிப்பெண் சான்று & DigiLocker ஆவணப் பெட்டகம்',
    enTitle: 'School Certificates & DigiLocker Digital Vault',
    taDesc:
      '10-ஆம், 12-ஆம் வகுப்பு மதிப்பெண் சான்றிதழ்கள், ஆதார், ஓட்டுநர் உரிமம் & அரசு ஆவணங்களைப் பாதுகாப்பாகச் சேமிக்கலாம்.',
    enDesc:
      'Fetch verified 10th/12th TN State Board marksheets, Aadhaar, Driving Licence, and official digital certificates anytime.',
    url: 'https://www.digilocker.gov.in/',
    domain: 'digilocker.gov.in',
    tone: 'indigo',
    iconName: 'folder-lock',
    taChecklist: [
      'ஆதார் எண் அல்லது மொபைல் எண் மூலம் உடனடி DigiLocker பதிவு',
      'தேர்வுப் பதிவு எண் & தேர்ச்சி ஆண்டு (மதிப்பெண் சான்றுக்கு)',
    ],
    enChecklist: [
      'Aadhaar or Mobile Number for instant DigiLocker sign-in',
      'Board Exam Roll Number & Year of Passing for marksheet pull',
    ],
  },
  {
    id: 'svc-scholarship',
    taLabel: 'கல்வி உதவித்தொகை',
    enLabel: 'Scholarship Portal',
    taTitle: 'தேசிய & மாநில கல்வி உதவித்தொகை தளம் (NSP)',
    enTitle: 'National Scholarship Portal (NSP)',
    taDesc:
      'பள்ளி மற்றும் கல்லூரி மாணவர்களுக்கான மத்திய, மாநில கல்வி உதவித்தொகை விண்ணப்பம், புதுப்பித்தல் & வங்கி நிலை சரிபார்ப்பு.',
    enDesc:
      'One-stop portal for Pre-Matric, Post-Matric, and Merit-cum-Means student scholarships with DBT tracking.',
    url: 'https://scholarships.gov.in/',
    domain: 'scholarships.gov.in',
    tone: 'amber',
    iconName: 'graduation-cap',
    taChecklist: [
      'மாணவர் ஆதார் (OTR), சாதி & வருமானச் சான்றிதழ்',
      'கல்வி நிறுவன Bonafide சான்று & ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு',
    ],
    enChecklist: [
      'Student Aadhaar (OTR), Community & Income Certificates',
      'Institute Bonafide & Aadhaar-seeded Bank Account details',
    ],
  },
  {
    id: 'svc-sbi-yono',
    taLabel: 'SBI YONO வங்கி',
    enLabel: 'SBI YONO Digital',
    taTitle: 'SBI YONO டிஜிட்டல் வங்கி & அரசு கட்டணச் சேவை',
    enTitle: 'SBI YONO Digital Banking & Citizen Payments',
    taDesc:
      'சேமிப்புக் கணக்கு, UPI பரிவர்த்தனை, கல்வி & விவசாயக் கடன்கள் மற்றும் அரசுக் கட்டணங்களைப் பாதுகாப்பாகச் செலுத்தலாம்.',
    enDesc:
      'Access State Bank of India YONO digital banking, instant account services, agri/education loans, and govt fee payments.',
    url: 'https://www.sbiyono.sbi/',
    domain: 'sbiyono.sbi',
    tone: 'navy',
    iconName: 'landmark',
  },
  {
    id: 'svc-pan',
    taLabel: 'பான் அட்டை (PAN)',
    enLabel: 'PAN Card Portal',
    taTitle: 'நிரந்தர கணக்கு எண் (Instant e-PAN & வருமான வரி)',
    enTitle: 'Income Tax & Instant e-PAN Portal',
    taDesc:
      'ஆதார் மூலம் இலவச உடனடி e-PAN பெறுதல், PAN-ஆதார் இணைப்பு மற்றும் வருமான வரி கணக்குத் தாக்கல்.',
    enDesc:
      'Generate instant Aadhaar-based e-PAN, link PAN with Aadhaar, verify PAN status, and file income tax returns.',
    url: 'https://www.incometax.gov.in/',
    domain: 'incometax.gov.in',
    tone: 'slate',
    iconName: 'credit-card',
  },
  {
    id: 'svc-election',
    taLabel: 'வாக்காளர் அட்டை',
    enLabel: 'Voter ID (ECI)',
    taTitle: 'வாக்காளர் சேவைகள் (ECI) & EVM-VVPAT வழிகாட்டி',
    enTitle: 'Voter ID Services (ECI) & EVM-VVPAT Guides',
    taDesc:
      'புதிய வாக்காளர் பதிவு (Form 6), திருத்தம் (Form 8), e-EPIC பதிவிறக்கம் மற்றும் தேர்தல் அலுவலர் EVM-VVPAT & அஞ்சல் வாக்கு வழிகாட்டி.',
    enDesc:
      'Register to vote (Form 6), update details (Form 8), download e-EPIC, and view Presiding/Polling Officer EVM-VVPAT guides.',
    url: 'https://voters.eci.gov.in/',
    domain: 'voters.eci.gov.in',
    tone: 'teal',
    iconName: 'vote',
    isElectionGuide: true,
    taChecklist: [
      'புதிய வாக்காளர் பதிவு (Form 6) & டிஜிட்டல் e-EPIC பதிவிறக்கம்',
      'தலைமை/வாக்குச்சாவடி அலுவலர் கடமைகள், EVM-VVPAT & அஞ்சல் வாக்கு வழிகாட்டி',
      '24×7 வாக்காளர் உதவி எண்: 1950 · 7 சட்டமன்றத் தொகுதிகள்',
    ],
    enChecklist: [
      'New Voter Registration (Form 6), Electoral Roll Search & e-EPIC Download',
      'Presiding/Polling Officer duties, Mock Poll, EVM-VVPAT & Postal Ballot protocols',
      '24×7 Voter Helpline: 1950 · Covers all 7 Dindigul Assembly Constituencies',
    ],
  },
  {
    id: 'svc-driving',
    taLabel: 'ஓட்டுநர் உரிமம்',
    enLabel: 'Driving Licence',
    taTitle: 'ஓட்டுநர் உரிமம் & வாகனப் பதிவு (Parivahan TN-57)',
    enTitle: 'Driving Licence & Vehicle RC (Parivahan TN-57)',
    taDesc:
      'பழகுநர் உரிமம் (LLR), ஓட்டுநர் உரிமம் (DL) புதுப்பித்தல், வாகன RC பரிமாற்றம் மற்றும் TN-57 RTO ஆன்லைன் சேவைகள்.',
    enDesc:
      'Apply for Learner’s Licence (LLR), Driving Licence renewal, RC transfer, and Dindigul RTO (TN-57) e-services.',
    url: 'https://parivahan.gov.in/',
    domain: 'parivahan.gov.in',
    tone: 'indigo',
    iconName: 'car',
  },
  {
    id: 'svc-passport',
    taLabel: 'கடவுச்சீட்டு',
    enLabel: 'Passport Seva',
    taTitle: 'பாஸ்போர்ட் சேவா (Passport Seva India)',
    enTitle: 'Passport Seva Online Portal',
    taDesc:
      'புதிய கடவுச்சீட்டு விண்ணப்பம், புதுப்பித்தல், காவல் சரிபார்ப்பு நிலை மற்றும் அருகிலுள்ள பாஸ்போர்ட் சேவா மைய முன்பதிவு.',
    enDesc:
      'Apply for Fresh or Re-issue Passport, book PSK/POPSK appointments, and track Police Verification status.',
    url: 'https://www.passportindia.gov.in/',
    domain: 'passportindia.gov.in',
    tone: 'navy',
    iconName: 'plane',
  },
  {
    id: 'svc-employment',
    taLabel: 'வேலைவாய்ப்பு பதிவு',
    enLabel: 'Employment Reg',
    taTitle: 'தமிழ்நாடு வேலைவாய்ப்பு அலுவலகப் பதிவு & புதுப்பித்தல்',
    enTitle: 'TN Employment Exchange Registration & Renewal',
    taDesc:
      'வேலைவாய்ப்பு அலுவலகப் புதிய பதிவு, கல்வித் தகுதி சேர்த்தல், 3 ஆண்டு புதுப்பித்தல் மற்றும் தனியார் வேலைவாய்ப்பு முகாம்.',
    enDesc:
      'Register qualifications, renew employment cards online, and explore Dindigul Employment & Career Guidance job fairs.',
    url: 'https://tnvelaivaaippu.gov.in/',
    domain: 'tnvelaivaaippu.gov.in',
    tone: 'maroon',
    iconName: 'briefcase',
  },
  {
    id: 'svc-police',
    taLabel: 'காவல் சரிபார்ப்பு',
    enLabel: 'Police Verification',
    taTitle: 'தமிழ்நாடு காவல்துறை மின்னணுச் சேவைகள் (TN Police)',
    enTitle: 'Tamil Nadu Police e-Services & Verification',
    taDesc:
      'காவல் சரிபார்ப்புச் சான்றிதழ் (PVS), தொலைந்த ஆவணப் புகார் (LDR), ஆன்லைன் புகார் பதிவு & FIR நிலை சரிபார்ப்பு.',
    enDesc:
      'Apply for Police Verification Certificate (PVS), Lost Document Report (LDR), online complaints, and FIR status lookup.',
    url: 'https://eservices.tnpolice.gov.in/',
    domain: 'eservices.tnpolice.gov.in',
    tone: 'crimson',
    iconName: 'shield-check',
  },
  {
    id: 'svc-marriage',
    taLabel: 'திருமணப் பதிவு',
    enLabel: 'Marriage Cert',
    taTitle: 'திருமணப் பதிவு & வில்லங்கச் சான்று (TNREGINET)',
    enTitle: 'Marriage Registration & Property Deeds (TNREGINET)',
    taDesc:
      'ஆன்லைன் திருமணப் பதிவு விண்ணப்பம், வில்லங்கச் சான்றிதழ் (EC) தேடல், வழிகாட்டி மதிப்பு & சார் பதிவாளர் டோக்கன்.',
    enDesc:
      'Register marriages online, search Encumbrance Certificates (EC), check property Guideline Values, and book SRO tokens.',
    url: 'https://tnreginet.gov.in/',
    domain: 'tnreginet.gov.in',
    tone: 'maroon',
    iconName: 'heart',
  },
  {
    id: 'svc-pds',
    taLabel: 'குடும்ப அட்டை (PDS)',
    enLabel: 'Ration Card (PDS)',
    taTitle: 'பொது விநியோகத் திட்டம் (TNPDS Smart Ration Card)',
    enTitle: 'Smart Ration Card Services (TNPDS)',
    taDesc:
      'புதிய மின்னணு குடும்ப அட்டை, உறுப்பினர் சேர்த்தல்/நீக்கல், முகவரி மாற்றம் மற்றும் நியாய விலைக் கடை இருப்பு விவரம்.',
    enDesc:
      'Apply for a Smart Ration Card, add/remove family members, update address, and track Fair Price Shop entitlements.',
    url: 'https://www.tnpds.gov.in/',
    domain: 'tnpds.gov.in',
    tone: 'amber',
    iconName: 'shopping-bag',
  },
  {
    id: 'svc-patta',
    taLabel: 'பட்டா / சிட்டா & EC',
    enLabel: 'Patta / Chitta & EC',
    taTitle: 'பட்டா / சிட்டா, அ-பதிவேடு & FMB நில ஆவணங்கள்',
    enTitle: 'Patta / Chitta, A-Register & FMB Land Records',
    taDesc:
      'திண்டுக்கல் மாவட்ட 10 வட்டங்கள் மற்றும் 361 வருவாய் கிராமங்களின் பட்டா, சிட்டா, FMB புலப்படம் & TSLR நகல்கள்.',
    enDesc:
      'View and verify Patta/Chitta extracts, A-Register records, and FMB sketches across all 10 taluks of Dindigul.',
    url: 'https://eservices.tn.gov.in/',
    domain: 'eservices.tn.gov.in',
    tone: 'emerald',
    iconName: 'map',
    taChecklist: [
      'மாவட்டம் (திண்டுக்கல்), வட்டம், கிராமம் & சர்வே / உட்பிரிவு எண்',
      'பட்டா பெயர் மாற்றத்திற்கு பதிவுப் பத்திரம் & வில்லங்கச் சான்றிதழ் (EC)',
    ],
    enChecklist: [
      'District (Dindigul), Taluk, Revenue Village & Survey / Sub-Division No.',
      'Registered Sale Deed & Encumbrance Certificate (for Patta Transfer)',
    ],
  },
  {
    id: 'svc-legal-heir',
    taLabel: 'வாரிசு சான்றிதழ்',
    enLabel: 'Legal Heir Cert',
    taTitle: 'வாரிசு சான்றிதழ் விண்ணப்பம் (Legal Heir — TN e-Sevai)',
    enTitle: 'Legal Heir Certificate Portal (TN e-Sevai)',
    taDesc:
      'தமிழ்நாடு இ-சேவை வழியாக வருவாய்த் துறை வாரிசு சான்றிதழுக்கு ஆன்லைனில் விண்ணப்பித்துப் பதிவிறக்கம் செய்யலாம்.',
    enDesc:
      'Apply online for an official Tamil Nadu Revenue Legal Heir Certificate and download the verified digital PDF.',
    url: 'https://www.tnesevai.tn.gov.in/',
    domain: 'tnesevai.tn.gov.in',
    tone: 'slate',
    iconName: 'users',
    taChecklist: [
      'இறப்புச் சான்றிதழ் & அனைத்து வாரிசுகளின் ஆதார் / குடும்ப அட்டை',
      'விண்ணப்பதாரரின் சுய உறுதிமொழிப் படிவம் (Self-Declaration)',
    ],
    enChecklist: [
      'Death Certificate & Aadhaar / Smart Ration Card of all legal heirs',
      'Signed Self-Declaration Form of the applicant',
    ],
  },
  {
    id: 'svc-farmer',
    taLabel: 'உழவர் / வேளாண்மை',
    enLabel: 'Farmer / Uzhavar',
    taTitle: 'தமிழ்நாடு வேளாண்மை & உழவர் நல இணையதளம் (AGRISNET)',
    enTitle: 'Tamil Nadu Agriculture & Uzhavar Portal (AGRISNET)',
    taDesc:
      'விவசாயி அடையாள அட்டை, நுண்ணீர் பாசன மானியம், விதை/உர இருப்பு, பயிர்க் காப்பீடு மற்றும் வேளாண் எந்திர மானியம்.',
    enDesc:
      'Access farmer registration, micro-irrigation subsidies, seed/fertilizer stock, crop insurance, and farm machinery grants.',
    url: 'https://www.tnagrisnet.tn.gov.in/',
    domain: 'tnagrisnet.tn.gov.in',
    tone: 'emerald',
    iconName: 'sprout',
  },
  {
    id: 'svc-labour',
    taLabel: 'தொழிலாளர் நலன்',
    enLabel: 'Labour Welfare Card',
    taTitle: 'அமைப்புசாரா தொழிலாளர் நல வாரிய அடையாள அட்டை',
    enTitle: 'TN Unorganized Labour Welfare Board Card',
    taDesc:
      'கட்டுமானம் மற்றும் அமைப்புசாரா தொழிலாளர் நல வாரியப் பதிவு, கல்வி, திருமண, மகப்பேறு & ஓய்வூதிய உதவித்தொகை.',
    enDesc:
      'Register for Construction & Unorganized Workers Welfare Cards and claim education, marriage, maternity & pension benefits.',
    url: 'https://labour.tn.gov.in/',
    domain: 'labour.tn.gov.in',
    tone: 'amber',
    iconName: 'hard-hat',
  },
  {
    id: 'svc-msme',
    taLabel: 'MSME / உதயம்',
    enLabel: 'MSME / Udyam Reg',
    taTitle: 'சிறு, குறு & நடுத்தர தொழில் உதயம் பதிவு (Udyam MSME)',
    enTitle: 'MSME / Udyam Business Registration Portal',
    taDesc:
      'இலவச ஆன்லைன் உதயம் (Udyam) MSME சான்றிதழ் பதிவு — வங்கி மானியக் கடன்கள், அரசு டெண்டர்கள் & தொழில் சலுகைகள்.',
    enDesc:
      'Zero-fee official Udyam Registration for Micro, Small & Medium Enterprises unlocking subsidy loans and govt tenders.',
    url: 'https://udyamregistration.gov.in/',
    domain: 'udyamregistration.gov.in',
    tone: 'indigo',
    iconName: 'factory',
  },
  {
    id: 'svc-gst',
    taLabel: 'ஜி.எஸ்.டி (GST)',
    enLabel: 'GST Portal',
    taTitle: 'சரக்கு & சேவை வரி அதிகாரப்பூர்வ தளம் (GST India)',
    enTitle: 'Goods & Services Tax (GST) Portal',
    taDesc:
      'புதிய GSTIN வணிகப் பதிவு, மாத/காலாண்டு வரித் தாக்கல், இ-வே பில் மற்றும் GSTIN சரிபார்ப்புச் சேவைகள்.',
    enDesc:
      'Complete GSTIN registration, file GST returns, track refunds, and verify business GST numbers officially.',
    url: 'https://www.gst.gov.in/',
    domain: 'gst.gov.in',
    tone: 'gold',
    iconName: 'receipt',
  },
  {
    id: 'svc-fssai',
    taLabel: 'FSSAI உணவு உரிமம்',
    enLabel: 'FSSAI Food License',
    taTitle: 'உணவுப் பாதுகாப்பு உரிமம் & பதிவு (FoSCoS FSSAI)',
    enTitle: 'FSSAI Food Safety License & Registration (FoSCoS)',
    taDesc:
      'உணவகங்கள், பேக்கரிகள், மளிகைக் கடைகள் மற்றும் உணவு தயாரிப்பாளர்களுக்கான FSSAI பதிவு & மாநில உரிமம்.',
    enDesc:
      'Apply for or renew FSSAI Basic Registration and State Food Business Licenses for restaurants, bakeries, and food units.',
    url: 'https://foscos.fssai.gov.in/',
    domain: 'foscos.fssai.gov.in',
    tone: 'crimson',
    iconName: 'utensils',
  },
  {
    id: 'svc-iec',
    taLabel: 'ஏற்றுமதி (IEC)',
    enLabel: 'Import Export (IEC)',
    taTitle: 'ஏற்றுமதி இறக்குமதி குறியீடு (DGFT IEC Portal)',
    enTitle: 'Directorate General of Foreign Trade (IEC Portal)',
    taDesc:
      'திண்டுக்கல் தோல், ஜவுளி, பூட்டு & வேளாண் பொருட்கள் ஏற்றுமதியாளர்களுக்கான ஆன்லைன் IEC பதிவு மற்றும் புதுப்பித்தல்.',
    enDesc:
      'Apply for or renew Importer-Exporter Code (IEC) for Dindigul leather, textile, lockcraft, and agro-export enterprises.',
    url: 'https://www.dgft.gov.in/',
    domain: 'dgft.gov.in',
    tone: 'teal',
    iconName: 'ship',
  },
  {
    id: 'svc-mca',
    taLabel: 'நிறுவனப் பதிவு (MCA)',
    enLabel: 'Company / MCA',
    taTitle: 'நிறுவன விவகார அமைச்சகம் (MCA — Pvt Ltd / LLP)',
    enTitle: 'Ministry of Corporate Affairs (Company / LLP)',
    taDesc:
      'Pvt Ltd, OPC மற்றும் LLP நிறுவனப் பதிவு, DIN சேவைகள், நிறுவனப் பெயர் முன்பதிவு & வருடாந்திர தாக்கல்.',
    enDesc:
      'Incorporate Private Limited, OPC, or LLP companies, check company master data, and manage statutory corporate filings.',
    url: 'https://www.mca.gov.in/',
    domain: 'mca.gov.in',
    tone: 'navy',
    iconName: 'building-2',
  },
  {
    id: 'svc-departments',
    taLabel: '11+ மாவட்ட துறைகள்',
    enLabel: 'All 11+ District Depts',
    taTitle: 'திண்டுக்கல் மாவட்ட அனைத்து 11+ அரசுத் துறைகள்',
    enTitle: 'All 11+ Dindigul District Government Departments',
    taDesc:
      'வேளாண்மை, வருவாய், சுகாதாரம், கல்வி, சமூக நலன், TAHDCO மற்றும் TN-SMART வரை திண்டுக்கல் மாவட்ட அனைத்து அரசுத் துறைகள்.',
    enDesc:
      'Browse all 11+ Dindigul district departments—from Agriculture, Health & Revenue to TAHDCO, DIPR, and TN-SMART App.',
    url: 'https://dindigul.nic.in/departments/',
    domain: 'dindigul.nic.in/departments',
    tone: 'maroon',
    iconName: 'building',
    isDepartmentsDirectory: true,
  },
];

export interface DepartmentItem {
  id: string;
  taName: string;
  enName: string;
  taFocus: string;
  enFocus: string;
  url: string;
}

export const DISTRICT_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-agri',
    taName: 'வேளாண்மை மற்றும் உழவர் நலத்துறை',
    enName: 'Agriculture & Farmers Welfare',
    taFocus: 'விவசாய மானியம், நுண்ணீர் பாசனம், உழவன் செயலி & வேளாண் பொறியியல்',
    enFocus: 'Crop subsidies, micro-irrigation, Uzhavan services & agri engineering',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-ahf',
    taName: 'கால்நடை பராமரிப்பு & மீன்வளத் துறை',
    enName: 'Animal Husbandry & Fisheries',
    taFocus: 'கால்நடை மருத்துவமனைகள், தடுப்பூசி முகாம் & உள்நாட்டு மீன்வளர்ப்பு',
    enFocus: 'Veterinary clinics, livestock vaccination & inland fisheries schemes',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-bcmbc',
    taName: 'பிற்படுத்தப்பட்டோர், மிகப்பிற்படுத்தப்பட்டோர் & சிறுபான்மையினர் நலன்',
    enName: 'BC, MBC & Minorities Welfare',
    taFocus: 'மாணவர் விடுதிகள், கல்வி உதவித்தொகை & இலவச தையல் இயந்திரம்',
    enFocus: 'Student hostels, post-matric scholarships & welfare toolkits',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-diffabled',
    taName: 'மாற்றுத்திறனாளிகள் நலத்துறை',
    enName: 'Differently Abled Welfare',
    taFocus: 'UDID தனித்துவ அடையாள அட்டை, பராமரிப்பு உதவித்தொகை & உதவி உபகரணங்கள்',
    enFocus: 'UDID card issuance, monthly maintenance grants & mobility aids',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-labour',
    taName: 'தொழிலாளர் நலன் & திறன் மேம்பாட்டுத் துறை',
    enName: 'Labour & Skill Development',
    taFocus: 'அமைப்புசாரா தொழிலாளர் நல வாரியம் & நான் முதல்வன் திறன் பயிற்சி',
    enFocus: 'Unorganized workers welfare boards & youth skill training drives',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-revenue',
    taName: 'வருவாய் & பேரிடர் மேலாண்மைத் துறை',
    enName: 'Revenue & Disaster Management',
    taFocus: '3 வருவாய் கோட்டங்கள், 10 வட்டங்கள், பட்டா, 1077 கட்டுப்பாட்டு அறை',
    enFocus: '3 Divisions, 10 Taluks, land administration & 1077 disaster response',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-social',
    taName: 'சமூக நலன் & மகளிர் உரிமைத் துறை',
    enName: 'Social Welfare & Women Empowerment',
    taFocus: 'புதுமைப் பெண் திட்டம், கலைஞர் மகளிர் உரிமைத் தொகை & ஒருங்கிணைந்த குழந்தை வளர்ச்சி',
    enFocus: 'Women empowerment grants, ICDS nutrition centers & senior citizen care',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-tahdco',
    taName: 'தாட்கோ (TAHDCO)',
    enName: 'TAHDCO (Adi Dravidar Housing & Dev)',
    taFocus: 'SC/ST தொழில் முனைவோர் மானியக் கடன்கள் & நிலம் வாங்கும் திட்டம்',
    enFocus: 'SC/ST entrepreneurship subsidy loans, skill courses & land schemes',
    url: 'https://tahdco.com/',
  },
  {
    id: 'dept-dipr',
    taName: 'தமிழ் வளர்ச்சி & செய்தி மக்கள் தொடர்பு (DIPR)',
    enName: 'Tamil Development & DIPR',
    taFocus: 'அதிகாரப்பூர்வ செய்தி வெளியீடுகள், தமிழ் இலக்கிய விருதுகள் & அரசு கண்காட்சி',
    enFocus: 'Official press briefings, Tamil literary awards & public exhibitions',
    url: 'https://dindigul.nic.in/media-gallery/press-release/',
  },
  {
    id: 'dept-health',
    taName: 'மருத்துவம் & மக்கள் நல்வாழ்வுத் துறை',
    enName: 'Health & Family Welfare (DGMCH / DHS)',
    taFocus: 'மக்களைத் தேடி மருத்துவம், முதலமைச்சரின் விரிவான மருத்துவக் காப்பீடு',
    enFocus: 'Makkalai Thedi Maruthuvam, CMCHIS health insurance & DGMCH care',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-education',
    taName: 'பள்ளிக் கல்வித் துறை',
    enName: 'School Education Department',
    taFocus: 'முதலமைச்சரின் காலை உணவுத் திட்டம், இல்லம் தேடிக் கல்வி & அரசுப் பள்ளிகள்',
    enFocus: 'CM Breakfast Scheme, smart classrooms & district CEO administration',
    url: 'https://dindigul.nic.in/departments/',
  },
  {
    id: 'dept-tnsmart',
    taName: 'TN-SMART பேரிடர் முன்னெச்சரிக்கை செயலி',
    enName: 'TN-SMART Weather & Disaster App',
    taFocus: 'மழை, இடி, மின்னல் முன்னெச்சரிக்கை & அணை நீர்மட்ட நேரடி தகவல்',
    enFocus: 'Real-time rainfall, flood alerts, reservoir status & emergency shelters',
    url: 'https://tnsmart.rimes.int/',
  },
];

/* ================= TAB 3: TOURISM & HERITAGE (3x3 GRID) ================= */

export interface TourismGridItem {
  id: string;
  taLabel: string;
  enLabel: string;
  taTitle: string;
  enTitle: string;
  taSubtitle: string;
  enSubtitle: string;
  taDesc: string;
  enDesc: string;
  taHighlights: string[];
  enHighlights: string[];
  image?: string;
  url: string;
  tone: TileTone;
  iconName:
    | 'waves'
    | 'mountain'
    | 'ticket'
    | 'landmark'
    | 'castle'
    | 'trees'
    | 'train'
    | 'flower'
    | 'camera';
  isGallery?: boolean;
}

export const TOURISM_GRID_ITEMS: TourismGridItem[] = [
  {
    id: 'tour-lake',
    taLabel: 'கொடைக்கானல் ஏரி',
    enLabel: 'Kodaikanal Lake',
    taTitle: 'கொடைக்கானல் நட்சத்திர ஏரி (Star Lake)',
    enTitle: 'Kodaikanal Star-Shaped Lake',
    taSubtitle: 'கடல் மட்டத்திலிருந்து 2,133 மீ · திண்டுக்கல்லிலிருந்து 95 கி.மீ',
    enSubtitle: 'Elevation 2,133 m · 95 km from Dindigul',
    taDesc:
      '1863-ஆம் ஆண்டு உருவாக்கப்பட்ட 60 ஏக்கர் நட்சத்திர வடிவ ஏரி; படகு சவாரி, ஏரி சைக்கிள் பயணம் மற்றும் பனி சூழ்ந்த நடைப்பயணத்திற்கு உலகப் புகழ்பெற்றது.',
    enDesc:
      'Iconic 60-acre man-made star-shaped lake built in 1863, celebrated for tranquil boating, lakeside cycling, and misty pine-lined promenades.',
    taHighlights: [
      'படகு சவாரி நேரம்: காலை 9:00 – மாலை 5:30',
      'ஏரிச் சுற்றுப் பாதை: 5 கி.மீ நடை மற்றும் சைக்கிள் பாதை',
      'பிளாஸ்டிக் இல்லாத பசுமை மலை மண்டலம்',
    ],
    enHighlights: [
      'Boating Club Hours: 9:00 AM – 5:30 PM daily',
      '5 km scenic lakeside cycling & walking boulevard',
      'Strict plastic-free eco-sensitive hill zone',
    ],
    image: KODAIKANAL_HERO_IMAGE,
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'teal',
    iconName: 'waves',
  },
  {
    id: 'tour-pillar',
    taLabel: 'பில்லர் ராக்ஸ்',
    enLabel: 'Pillar Rocks',
    taTitle: 'கொடைக்கானல் பில்லர் ராக்ஸ் (Pillar Rocks)',
    enTitle: 'Pillar Rocks Viewpoint',
    taSubtitle: '400 அடி உயர மூன்று செங்குத்துப் பாறைத் தூண்கள்',
    enSubtitle: 'Three 400-ft vertical granite monoliths',
    taDesc:
      '122 மீட்டர் உயரம் கொண்ட மூன்று பிரம்மாண்டமான செங்குத்துப் பாறைத் தூண்களும், அவற்றைச் சூழும் வெண்மேகக் காட்சிகளும் பசுமைப் பூங்காவும்.',
    enDesc:
      'Dramatic trio of 122-meter-tall vertical granite pillars emerging through drifting mist, accompanied by a manicured botanical viewpoint garden.',
    taHighlights: [
      'கொடைக்கானல் ஏரியிலிருந்து 7.5 கி.மீ தொலைவு',
      'காலை 9:00 – மாலை 4:00 பார்வையாளர் அனுமதி',
      'ஆன்லைன் சூழல் சுற்றுலா டிக்கெட் வசதி',
    ],
    enHighlights: [
      'Located 7.5 km from Kodaikanal Lake bus stand',
      'Visiting Hours: 9:00 AM – 4:00 PM',
      'Online eco-tourism pass supported via TN Forest Dept',
    ],
    image: KODAIKANAL_HERO_IMAGE,
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'navy',
    iconName: 'mountain',
  },
  {
    id: 'tour-guna',
    taLabel: 'குணா குகை பாஸ்',
    enLabel: 'Guna Cave Pass',
    taTitle: 'குணா குகை & சூழல் சுற்றுலா ஆன்லைன் முன்பதிவு',
    enTitle: 'Guna Cave & Eco-Tourism Online Pass',
    taSubtitle: 'வனத்துறை ஆன்லைன் நுழைவுச் சீட்டு முன்பதிவு',
    enSubtitle: 'TN Forest Dept Online Ticket Booking',
    taDesc:
      'பில்லர் ராக்ஸ் அருகே அமைந்துள்ள குணா குகை (Devil’s Kitchen), பைன் காடுகள் மற்றும் மோயர் பாயின்ட் ஆகிய இடங்களுக்கான ஆன்லைன் நுழைவுச் சீட்டு.',
    enDesc:
      'Official online booking gateway for Guna Cave (Devil’s Kitchen), Pine Forest, and Pillar Rocks eco-tourism trail managed by Kodaikanal Forest Division.',
    taHighlights: [
      'குணா குகை, பில்லர் ராக்ஸ், பைன் காடுகள் ஒருங்கிணைந்த நுழைவுச் சீட்டு',
      'QR குறியீடு சோதனை மூலம் விரைவு நுழைவு',
      'மழை / வனவிலங்கு எச்சரிக்கை அறிவிப்புகளைப் பின்பற்றவும்',
    ],
    enHighlights: [
      'Unified eco-tourism entry passes for Guna Cave, Pillar Rocks & Pine Forest',
      'Fast QR-code verification at forest check gates',
      'Follow seasonal weather and hill e-Pass advisories',
    ],
    image: SIRUMALAI_IMAGE,
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'emerald',
    iconName: 'ticket',
  },
  {
    id: 'tour-palani',
    taLabel: 'பழனி கோவில்',
    enLabel: 'Palani Temple',
    taTitle: 'பழனி அருள்மிகு தண்டாயுதபாணி சுவாமி திருக்கோவில்',
    enTitle: 'Arulmigu Dhandayuthapani Swamy Temple, Palani',
    taSubtitle: 'முருகப்பெருமானின் அறுபடை வீடுகளில் மூன்றாம் படைவீடு',
    enSubtitle: 'Third of the Six Sacred Abodes (Arupadai Veedu)',
    taDesc:
      'சிவமலை குன்றின் மீது போகர் சித்தரால் நவபாஷாணத்தால் உருவாக்கப்பட்ட மூலவர் திருவுருவம்; ரோப் கார், வின்ச் ரயில் மற்றும் 693 படிகள் கொண்ட ஆன்மீகத் தலம்.',
    enDesc:
      'Revered hilltop shrine consecrated by Siddhar Bogar atop Sivagiri Hill, accessible via 693 stone steps, electric winch rail, and rope car.',
    taHighlights: [
      'திண்டுக்கல்லிலிருந்து 58 கி.மீ · பழனி ரயில் நிலையத்திலிருந்து 2 கி.மீ',
      'வின்ச் & ரோப் கார் ஆன்லைன் தரிசன முன்பதிவு (palanimurugan.hrce.tn.gov.in)',
      'பழனி பஞ்சாமிர்தம் — புவிசார் குறியீடு (GI Tag) பெற்ற பிரசாதம்',
    ],
    enHighlights: [
      '58 km from Dindigul · 2 km from Palani Railway Station',
      'Winch & Rope Car Darshan booking via HR&CE Tamil Nadu portal',
      'Home of GI-Tagged Palani Panchamirtham sacred offering',
    ],
    image: PALANI_IMAGE,
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'maroon',
    iconName: 'landmark',
  },
  {
    id: 'tour-rockfort',
    taLabel: 'மலைக்கோட்டை',
    enLabel: 'Dindigul Fort',
    taTitle: 'திண்டுக்கல் வரலாற்று மலைக்கோட்டை (Rock Fort)',
    enTitle: '17th-Century Dindigul Rock Fort',
    taSubtitle: '900 அடி ஒற்றைக் கருங்கல் குன்று · ASI பாதுகாக்கப்பட்ட சின்னம்',
    enSubtitle: '900-ft granite monolith · ASI Protected Monument',
    taDesc:
      '1605-ஆம் ஆண்டு மதுரை நாயக்க மன்னர் முத்துக்கிருஷ்ணப்ப நாயக்கரால் கட்டப்பட்டு, பின்னர் ஹைதர் அலி மற்றும் திப்பு சுல்தானால் விரிவாக்கப்பட்ட கம்பீரக் கோட்டை.',
    enDesc:
      'Built in 1605 by Madurai Nayak king Muthukrishnappa Naicker and fortified under Hyder Ali and Tipu Sultan, offering panoramic 360° city views.',
    taHighlights: [
      'திண்டுக்கல் நகர மையம் · காலை 9:00 – மாலை 5:00',
      'பீரங்கித் தளம், ஆயுதக் கிடங்கு, மழைநீர் சேகரிப்புத் தொட்டிகள் & அபிராமி அம்மன் சந்நிதி',
      'இந்தியத் தொல்லியல் துறையால் (ASI) பராமரிக்கப்படும் வரலாற்றுச் சின்னம்',
    ],
    enHighlights: [
      'Dindigul City Center · Open 9:00 AM – 5:00 PM',
      'Features cannon bastions, historic magazine, water cisterns & summit shrine',
      'Protected monument maintained by Archaeological Survey of India (ASI)',
    ],
    image: ROCKFORT_IMAGE,
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'amber',
    iconName: 'castle',
  },
  {
    id: 'tour-gardens',
    taLabel: 'மோயர் & பூங்கா',
    enLabel: 'Moir & Gardens',
    taTitle: 'மோயர் பாயின்ட், பிரையன்ட் பூங்கா & சிறுமலை',
    enTitle: 'Moir Point, Bryant Park & Sirumalai Hills',
    taSubtitle: 'பசுமைப் பூங்காக்கள் & கோக்கர்ஸ் வாக் நடைபாதை',
    enSubtitle: 'Botanical gardens, valleys & hill retreats',
    taDesc:
      'கொடைக்கானல் பிரையன்ட் பூங்கா, செட்டியார் பூங்கா, கோக்கர்ஸ் வாக், மோயர் பாயின்ட் மற்றும் திண்டுக்கல்லுக்கு அருகிலுள்ள சிறுமலை பசுமைக் காடுகள்.',
    enDesc:
      'Explore Moir Point gateway to Berijam Lake, Bryant Park’s rare flora, Coaker’s Walk cliff promenade, and serene Sirumalai forest hills near Dindigul.',
    taHighlights: [
      'பிரையன்ட் பூங்கா: 740+ வகை ரோஜாக்கள் & நூற்றாண்டு மரங்கள்',
      'சிறுமலை: திண்டுக்கல்லிலிருந்து 25 கி.மீ · புவிசார் குறியீடு மலைவாழை',
      'மோயர் பாயின்ட்: பேரிஜம் ஏரி வனச் சுற்றுலா நுழைவாயில்',
    ],
    enHighlights: [
      'Bryant Park: 740+ rose varieties, glasshouse & annual May Flower Show',
      'Sirumalai Hills: 25 km from Dindigul, famed for GI-tagged hill banana',
      'Moir Point: Historic watchtower & gateway to Berijam Reserve Forest',
    ],
    image: SIRUMALAI_IMAGE,
    url: 'https://dindigul.nic.in/tourism/',
    tone: 'emerald',
    iconName: 'trees',
  },
  {
    id: 'tour-reach',
    taLabel: 'வழித்தடம்',
    enLabel: 'How to Reach',
    taTitle: 'திண்டுக்கல் & கொடைக்கானல் செல்லும் வழித்தடங்கள்',
    enTitle: 'How to Reach Dindigul, Palani & Kodaikanal',
    taSubtitle: 'சாலை (NH-44 / NH-83) · ரயில் (DG) · விமானம் (IXM / TRZ)',
    enSubtitle: 'Road (NH-44 / NH-83) · Rail (DG) · Air (IXM / TRZ)',
    taDesc:
      'தமிழ்நாட்டின் மையப் பகுதியில் அமைந்துள்ள திண்டுக்கல் சாலை, ரயில் மற்றும் அருகிலுள்ள விமான நிலையங்கள் வழியாக எளிதில் இணைக்கப்பட்டுள்ளது.',
    enDesc:
      'Strategically located in central Tamil Nadu with express highway, major Southern Railway junction, and nearby international airport connectivity.',
    taHighlights: [
      'ரயில்: திண்டுக்கல் சந்திப்பு (DG) — சென்னை, மதுரை, கோவை, பெங்களூரு & பழனி நேரடி ரயில்கள்',
      'சாலை: தேசிய நெடுஞ்சாலை NH-44 (வடக்கு–தெற்கு) & NH-83 (கோவை–பழனி–திண்டுக்கல்)',
      'விமானம்: மதுரை விமான நிலையம் (72 கி.மீ), திருச்சி (98 கி.மீ), கோவை (150 கி.மீ)',
    ],
    enHighlights: [
      'By Rail: Dindigul Junction (DG) & Kodaikanal Road (KQN) on major broad-gauge routes',
      'By Road: Connected via NH-44 (Madurai–Salem–Chennai) & NH-83 (Palani–Coimbatore)',
      'By Air: Madurai Airport (72 km), Tiruchirappalli Intl (98 km), Coimbatore (150 km)',
    ],
    url: 'https://dindigul.nic.in/how-to-reach/',
    tone: 'indigo',
    iconName: 'train',
  },
  {
    id: 'tour-festivals',
    taLabel: 'குறிஞ்சி & விழா',
    enLabel: 'Kurunji & Fest',
    taTitle: 'குறிஞ்சி மலர் பாரம்பரியம் & மாவட்டத் திருவிழாக்கள்',
    enTitle: 'Kurinji Heritage & Dindigul District Festivals',
    taSubtitle: 'தைப்பூசம் · பங்குனி உத்திரம் · கோடை விழா மலர் கண்காட்சி',
    enSubtitle: 'Thaipusam · Panguni Uthiram · Kodaikanal Summer Fest',
    taDesc:
      '12 ஆண்டுகளுக்கு ஒருமுறை பூக்கும் குறிஞ்சி மலரின் பெருமை, பழனி தைப்பூசம், பங்குனி உத்திரம், திண்டுக்கல் கோட்டை மாரியம்மன் மாசித் திருவிழா மற்றும் கொடைக்கானல் கோடை விழா.',
    enDesc:
      'Celebrate the iconic 12-year Kurinji bloom, Palani Thaipusam & Panguni Uthiram, Kottai Mariamman Masi Festival, and Kodaikanal Summer Flower Show.',
    taHighlights: [
      'குறிஞ்சி ஆண்டவர் கோவில் & மேற்குத் தொடர்ச்சி மலை குறிஞ்சிப் பாரம்பரியம்',
      'தைப்பூசம் (ஜனவரி–பிப்ரவரி) & பங்குனி உத்திரம் (மார்ச்–ஏப்ரல்) — பழனி',
      'கொடைக்கானல் கோடை விழா & மலர் கண்காட்சி — மே மாதம்',
    ],
    enHighlights: [
      'Kurinji Andavar Temple celebrating the rare 12-year Neelakurinji blossom',
      'Palani Thaipusam (Jan–Feb) & Panguni Uthiram (Mar–Apr) mega pilgrimages',
      'Kodaikanal Summer Festival & Bryant Park Flower Show every May',
    ],
    image: PALANI_IMAGE,
    url: 'https://dindigul.nic.in/culture-heritage/',
    tone: 'gold',
    iconName: 'flower',
  },
  {
    id: 'tour-gallery',
    taLabel: 'பட & வீடியோ',
    enLabel: 'Photo Gallery',
    taTitle: 'திண்டுக்கல் புகைப்பட & காணொளித் தொகுப்பு',
    enTitle: 'Dindigul District Photo & Video Gallery',
    taSubtitle: 'கொடைக்கானல் · பழனி · மலைக்கோட்டை · சிறுமலை',
    enSubtitle: 'Kodaikanal · Palani · Rock Fort · Sirumalai',
    taDesc:
      'திண்டுக்கல் மாவட்டத்தின் இயற்கை எழில், கோவில்கள், பாரம்பரியக் கோட்டைகள் மற்றும் மாவட்ட நிர்வாக நிகழ்வுகளின் அதிகாரப்பூர்வ காட்சித் தொகுப்பு.',
    enDesc:
      'Curated showcase of Dindigul’s misty hill stations, heritage monuments, sacred hills, and direct link to the official NIC photo & video gallery.',
    taHighlights: [
      'கொடைக்கானல் ஏரி & பனி சூழ்ந்த மலைகள்',
      'பழனி அருள்மிகு தண்டாயுதபாணி மலைக் கோவில்',
      'திண்டுக்கல் 17-ஆம் நூற்றாண்டு மலைக்கோட்டை & சிறுமலைக் காடுகள்',
    ],
    enHighlights: [
      'Kodaikanal Lake & Western Ghats misty highlands',
      'Palani Arulmigu Dhandayuthapani Swamy sacred hilltop',
      'Dindigul Rock Fort & Sirumalai emerald forest reserves',
    ],
    url: 'https://dindigul.nic.in/gallery/',
    tone: 'slate',
    iconName: 'camera',
    isGallery: true,
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'gal-kodai',
    src: KODAIKANAL_HERO_IMAGE,
    taCaption: 'கொடைக்கானல் ஏரி மற்றும் பனி சூழ்ந்த மலைகள்',
    enCaption: 'Kodaikanal Lake & Misty Emerald Hills',
  },
  {
    id: 'gal-palani',
    src: PALANI_IMAGE,
    taCaption: 'பழனி அருள்மிகு தண்டாயுதபாணி சுவாமி மலைக்கோவில்',
    enCaption: 'Palani Arulmigu Dhandayuthapani Swamy Temple',
  },
  {
    id: 'gal-rockfort',
    src: ROCKFORT_IMAGE,
    taCaption: 'திண்டுக்கல் வரலாற்று மலைக்கோட்டை',
    enCaption: 'Dindigul Historic Rock Fort',
  },
  {
    id: 'gal-sirumalai',
    src: SIRUMALAI_IMAGE,
    taCaption: 'சிறுமலை பசுமைக் காடுகள் & மலைப்பள்ளத்தாக்கு',
    enCaption: 'Sirumalai Forest Hills & Scenic Valley',
  },
];

/* ================= TAB 4: CONTACTS & UTILITIES (3x3 ONE-TAP GRID) ================= */

export interface ContactDirectoryEntry {
  id: string;
  taName: string;
  enName: string;
  taRole: string;
  enRole: string;
  phone: string;
  taNote: string;
  enNote: string;
}

export interface ContactGridItem {
  id: string;
  taLabel: string;
  enLabel: string;
  taSub: string;
  enSub: string;
  tone: TileTone;
  iconName:
    | 'shield-alert'
    | 'siren'
    | 'flame'
    | 'heart-handshake'
    | 'shield'
    | 'headset'
    | 'landmark'
    | 'zap'
    | 'graduation-cap';
  directTel?: string;
  isDistrictDirectory?: boolean;
  drawerTitleTa?: string;
  drawerTitleEn?: string;
  entries?: ContactDirectoryEntry[];
  portalUrl?: string;
}

export const CONTACTS_GRID_ITEMS: ContactGridItem[] = [
  {
    id: 'cnt-1077',
    taLabel: 'ஆட்சியரகம்',
    enLabel: 'Collectorate',
    taSub: '24×7 பேரிடர் கட்டுப்பாடு',
    enSub: '24×7 Control Room',
    tone: 'maroon',
    iconName: 'shield-alert',
    directTel: '1077',
  },
  {
    id: 'cnt-100',
    taLabel: 'காவல் துறை',
    enLabel: 'Police',
    taSub: 'அவசர காவல் உதவி',
    enSub: 'Emergency Police',
    tone: 'navy',
    iconName: 'siren',
    directTel: '100',
  },
  {
    id: 'cnt-101',
    taLabel: 'தீயணைப்பு',
    enLabel: 'Fire & Rescue',
    taSub: 'மீட்புப் பணிகள்',
    enSub: 'Fire & Rescue',
    tone: 'crimson',
    iconName: 'flame',
    directTel: '101',
  },
  {
    id: 'cnt-1098',
    taLabel: 'குழந்தைகள் உதவி',
    enLabel: 'Childline',
    taSub: 'குழந்தை பாதுகாப்பு',
    enSub: 'Child Protection',
    tone: 'amber',
    iconName: 'heart-handshake',
    directTel: '1098',
  },
  {
    id: 'cnt-1091',
    taLabel: 'பெண்கள் உதவி',
    enLabel: 'Women Help',
    taSub: 'பெண்கள் பாதுகாப்பு',
    enSub: 'Women Safety',
    tone: 'maroon',
    iconName: 'shield',
    directTel: '1091',
  },
  {
    id: 'cnt-1100',
    taLabel: 'முதல்வர் உதவி மையம்',
    enLabel: 'CM Helpline',
    taSub: 'தமிழ்நாடு அரசு உதவி மையம்',
    enSub: 'TN Chief Minister’s Helpline',
    tone: 'indigo',
    iconName: 'headset',
    directTel: '1100',
  },
  {
    id: 'cnt-district-directory',
    taLabel: 'மாவட்ட விவரம்',
    enLabel: 'District Directory',
    taSub: 'வரலாறு, புள்ளிவிவரம் & வரைபடம்',
    enSub: 'Profile, Stats & Map',
    tone: 'gold',
    iconName: 'landmark',
    isDistrictDirectory: true,
  },
  {
    id: 'cnt-utilities',
    taLabel: 'வங்கி, அஞ்சல், TNEB',
    enLabel: 'Banks, Post & TNEB',
    taSub: 'பொதுப் பயன்பாட்டு சேவை',
    enSub: 'Public Utilities',
    tone: 'teal',
    iconName: 'zap',
    drawerTitleTa: 'வங்கிகள், அஞ்சல் துறை & TNEB மின்சார சேவைகள்',
    drawerTitleEn: 'Banks, Postal & TNEB Public Utilities',
    portalUrl: 'https://dindigul.nic.in/public-utilities/',
    entries: [
      {
        id: 'util-tneb',
        taName: 'TANGEDCO / TNEB மின்னகம் உதவி மையம்',
        enName: 'TANGEDCO / TNEB Minnagam Helpline',
        taRole: '24×7 மின் தடை, கம்பி அறுப்பு & கட்டண உதவி',
        enRole: '24×7 Power Outage, Line Fault & Billing Desk',
        phone: '9498794987',
        taNote: 'திண்டுக்கல் மின் பகிர்மான வட்டம் — உடனடி புகார்',
        enNote: 'Dindigul Electricity Distribution Circle',
      },
      {
        id: 'util-cyber',
        taName: 'இணையவழி நிதி மோசடி புகார் (1930)',
        enName: 'Cyber Crime Financial Fraud Helpline (1930)',
        taRole: 'வங்கி / UPI மோசடி உடனடிப் புகார் எண்',
        enRole: 'Immediate Bank / UPI Cyber Fraud Reporting',
        phone: '1930',
        taNote: 'மோசடி நடந்தவுடன் 2 மணி நேரத்திற்குள் அழைக்கவும்',
        enNote: 'Call immediately during golden hour to freeze funds',
      },
      {
        id: 'util-leadbank',
        taName: 'மாவட்ட முன்னோடி வங்கி (Canara Bank Lead Office)',
        enName: 'District Lead Bank Office (Canara Bank)',
        taRole: 'அரசு மானியக் கடன்கள் & நிதி உள்ளடக்க ஒருங்கிணைப்பு',
        enRole: 'Govt Subsidy Loans & Financial Inclusion Hub',
        phone: '0451-2432104',
        taNote: 'திண்டுக்கல் மாவட்ட வங்கி ஒருங்கிணைப்பு மையம்',
        enNote: 'Dindigul District Banking Coordination Office',
      },
      {
        id: 'util-post',
        taName: 'திண்டுக்கல் தலைமை அஞ்சல் நிலையம் (624001)',
        enName: 'Dindigul Head Post Office (PIN 624001)',
        taRole: 'இந்திய அஞ்சல், ஆதார் மையம் & சேமிப்புத் திட்டங்கள்',
        enRole: 'India Post, Aadhaar Seva & Postal Savings',
        phone: '18002666868',
        taNote: 'திண்டுக்கல் கோட்ட அஞ்சல் சேவைகள்',
        enNote: 'Dindigul Postal Division Customer Care',
      },
    ],
  },
  {
    id: 'cnt-civic',
    taLabel: 'மாநகராட்சி & கல்வி',
    enLabel: 'Corp, Schools & NGO',
    taSub: 'நகராட்சி & கல்வி மையம்',
    enSub: 'Civic & Education',
    tone: 'slate',
    iconName: 'graduation-cap',
    drawerTitleTa: 'மாநகராட்சி, பள்ளிகள், பல்கலைக்கழகங்கள் & NGOs',
    drawerTitleEn: 'Corporation, Schools, Universities & Civic NGOs',
    portalUrl: 'https://dindigul.nic.in/directory/',
    entries: [
      {
        id: 'civ-corp',
        taName: 'திண்டுக்கல் மாநகராட்சி (Dindigul Municipal Corp)',
        enName: 'Dindigul City Municipal Corporation',
        taRole: 'குடிநீர், சுகாதாரம், தெருவிளக்கு & சொத்து வரி',
        enRole: 'Water Supply, Sanitation, Streetlights & Property Tax',
        phone: '0451-2432177',
        taNote: '48 வார்டுகள் · மாநகராட்சி அலுவலகம், திண்டுக்கல்',
        enNote: '48 Wards · Municipal Corporation Office, Dindigul',
      },
      {
        id: 'civ-ceo',
        taName: 'முதன்மைக் கல்வி அலுவலர் (CEO) & கல்வி உதவி (14417)',
        enName: 'Chief Educational Officer & TN Edu Helpline (14417)',
        taRole: 'பள்ளிகள், மாணவர் சேர்க்கை & தேர்வு ஆலோசனை',
        enRole: 'Schools, Admissions & Student Counseling Helpline',
        phone: '14417',
        taNote: '24×7 தமிழ்நாடு பள்ளிக் கல்வித் துறை உதவி எண்',
        enNote: '24×7 Tamil Nadu School Education Support Line',
      },
      {
        id: 'civ-gri',
        taName: 'காந்திகிராம கிராமிய நிகர்நிலைப் பல்கலைக்கழகம்',
        enName: 'Gandhigram Rural Institute (Deemed Univ)',
        taRole: 'மத்திய பல்கலைக்கழகம் · காந்திகிராமம், திண்டுக்கல்',
        enRole: 'Central Deemed University · Gandhigram, Dindigul',
        phone: '0451-2452371',
        taNote: 'ஊரக மேம்பாடு, அறிவியல் & உயர் கல்வி மையம்',
        enNote: 'Premier Rural Development & Higher Education Campus',
      },
      {
        id: 'civ-mtwu',
        taName: 'அன்னை தெரசா மகளிர் பல்கலைக்கழகம், கொடைக்கானல்',
        enName: 'Mother Teresa Women’s University, Kodaikanal',
        taRole: 'மாநில மகளிர் பல்கலைக்கழகம் · கொடைக்கானல்',
        enRole: 'State Women’s University · Kodaikanal',
        phone: '04542-241122',
        taNote: 'மகளிர் உயர்கல்வி மற்றும் ஆராய்ச்சி மையம்',
        enNote: 'Higher Education & Research Institution for Women',
      },
      {
        id: 'civ-redcross',
        taName: 'இந்திய செஞ்சிலுவைச் சங்கம் (Red Cross) & தன்னார்வலர்கள்',
        enName: 'Indian Red Cross Society & District NGOs',
        taRole: 'பேரிடர் மீட்பு, இரத்த தானம் & சமூக சேவை',
        enRole: 'Disaster Relief, Blood Donation & Civic Welfare',
        phone: '1077',
        taNote: 'மாவட்ட ஆட்சியரக தன்னார்வலர் ஒருங்கிணைப்பு',
        enNote: 'Coordinated via District Collectorate Welfare Desk',
      },
    ],
  },
];

/* ================= TAB 5: DISTRICT ADMIN & OFFICIAL LINKS VAULT ================= */

export const COLLECTOR_PROFILE = {
  taLabel: 'மாவட்ட ஆட்சியர் • திண்டுக்கல்',
  enLabel: 'DISTRICT COLLECTOR • DINDIGUL',
  taName: 'திருமதி. துர்காமூர்த்தி, இ.ஆ.ப.',
  enName: 'Tmt. Durgamoorthi, IAS',
  taAddress: 'மாவட்ட ஆட்சியர் அலுவலகம், வேலுநாச்சியார் வளாகம், திண்டுக்கல் - 624004',
  enAddress: 'Collectorate, Velunachiyar Complex, Dindigul - 624004',
  profileUrl: 'https://dindigul.nic.in/about-district/whos-who/',
};

export type AdminTileId =
  | 'adm-history'
  | 'adm-glance'
  | 'adm-units'
  | 'adm-reps'
  | 'adm-map'
  | 'adm-tn-portals'
  | 'adm-national'
  | 'adm-handbooks'
  | 'adm-jkrd';

export interface AdminGridTile {
  id: AdminTileId;
  taLabel: string;
  enLabel: string;
  tone: TileTone;
  iconName:
    | 'scroll-text'
    | 'bar-chart'
    | 'network'
    | 'users'
    | 'map-pin'
    | 'landmark'
    | 'globe'
    | 'book-open'
    | 'cpu';
}

export const ADMIN_VAULT_GRID: AdminGridTile[] = [
  {
    id: 'adm-history',
    taLabel: 'மாவட்ட வரலாறு',
    enLabel: 'District History',
    tone: 'maroon',
    iconName: 'scroll-text',
  },
  {
    id: 'adm-glance',
    taLabel: 'ஒரு பார்வை',
    enLabel: 'At a Glance',
    tone: 'navy',
    iconName: 'bar-chart',
  },
  {
    id: 'adm-units',
    taLabel: 'நிர்வாக அலகுகள்',
    enLabel: 'Admin Units',
    tone: 'emerald',
    iconName: 'network',
  },
  {
    id: 'adm-reps',
    taLabel: 'மக்கள் பிரதிநிதி',
    enLabel: 'Representatives',
    tone: 'indigo',
    iconName: 'users',
  },
  {
    id: 'adm-map',
    taLabel: 'மாவட்ட வரைபடம்',
    enLabel: 'District Map',
    tone: 'teal',
    iconName: 'map-pin',
  },
  {
    id: 'adm-tn-portals',
    taLabel: 'தமிழ்நாடு அரசு',
    enLabel: 'TN Govt Portals',
    tone: 'amber',
    iconName: 'landmark',
  },
  {
    id: 'adm-national',
    taLabel: 'மத்திய அரசு',
    enLabel: 'National Portals',
    tone: 'slate',
    iconName: 'globe',
  },
  {
    id: 'adm-handbooks',
    taLabel: 'புள்ளிவிவர நூல்',
    enLabel: 'Handbooks & Docs',
    tone: 'crimson',
    iconName: 'book-open',
  },
  {
    id: 'adm-jkrd',
    taLabel: 'JK RD Labs',
    enLabel: 'JK RD Innovations',
    tone: 'gold',
    iconName: 'cpu',
  },
];

export const AT_A_GLANCE_METRICS = [
  {
    id: 'area',
    taLabel: 'மொத்தப் பரப்பளவு',
    enLabel: 'Geographic Area',
    value: '6,266.64 Sq.Km',
  },
  {
    id: 'pop',
    taLabel: 'மக்கள் தொகை (2011)',
    enLabel: 'Population (Census)',
    value: '21,59,775',
  },
  {
    id: 'hq',
    taLabel: 'மாவட்டத் தலைமையகம்',
    enLabel: 'Headquarters',
    value: 'Dindigul',
  },
  {
    id: 'rto',
    taLabel: 'வாகனப் பதிவு (RTO)',
    enLabel: 'RTO Code',
    value: 'TN-57',
  },
  {
    id: 'formed',
    taLabel: 'மாவட்டம் உருவாக்கம்',
    enLabel: 'Formed Date',
    value: '15.09.1985',
  },
  {
    id: 'std',
    taLabel: 'முக்கிய STD & PIN',
    enLabel: 'Primary STD & PIN',
    value: '0451 / 624001',
  },
];

export const ADMIN_UNITS_SUMMARY = [
  {ta: 'வருவாய் கோட்டங்கள்', en: 'Revenue Divisions', count: '3'},
  {ta: 'வருவாய் வட்டங்கள்', en: 'Revenue Taluks', count: '10'},
  {ta: 'வருவாய் கிராமங்கள்', en: 'Revenue Villages', count: '361'},
  {ta: 'ஊராட்சி ஒன்றியங்கள்', en: 'Community Blocks', count: '14'},
  {ta: 'கிராம ஊராட்சிகள்', en: 'Village Panchayats', count: '306'},
  {ta: 'மாநகராட்சி', en: 'Municipal Corporation', count: '1'},
  {ta: 'நகராட்சிகள்', en: 'Municipalities', count: '3'},
  {ta: 'பேரூராட்சிகள்', en: 'Town Panchayats', count: '23'},
];

export const ASSEMBLY_CONSTITUENCIES = [
  {no: '127', ta: 'பழனி', en: 'Palani'},
  {no: '128', ta: 'ஒட்டன்சத்திரம்', en: 'Oddanchatram'},
  {no: '129', ta: 'ஆத்தூர்', en: 'Athoor'},
  {no: '130', ta: 'நிலக்கோட்டை (தனி)', en: 'Nilakottai (SC)'},
  {no: '131', ta: 'நத்தம்', en: 'Natham'},
  {no: '132', ta: 'திண்டுக்கல்', en: 'Dindigul'},
  {no: '133', ta: 'வேடசந்தூர்', en: 'Vedasandur'},
];

export const NEIGHBORING_BOUNDARIES = [
  {
    dirTa: 'வடக்கு',
    dirEn: 'North',
    ta: 'ஈரோடு & கரூர் மாவட்டங்கள்',
    en: 'Erode & Karur Districts',
  },
  {
    dirTa: 'கிழக்கு',
    dirEn: 'East',
    ta: 'திருச்சிராப்பள்ளி & சிவகங்கை மாவட்டங்கள்',
    en: 'Tiruchirappalli & Sivaganga Districts',
  },
  {
    dirTa: 'தெற்கு',
    dirEn: 'South',
    ta: 'மதுரை & தேனி மாவட்டங்கள்',
    en: 'Madurai & Theni Districts',
  },
  {
    dirTa: 'மேற்கு',
    dirEn: 'West',
    ta: 'திருப்பூர் மாவட்டம் & கேரள மாநிலம் (இடுக்கி)',
    en: 'Tiruppur District & Kerala State (Idukki)',
  },
];

export {
  ALL_GOV_PORTAL_ITEMS,
  GOV_PORTAL_CENTRAL_ITEMS,
  GOV_PORTAL_STATE_ITEMS,
  type GovPortalIconName,
  type GovPortalItem,
} from './govPortalsData';

export const STATISTICAL_HANDBOOKS = [
  {
    year: '2021–2022',
    ta: 'திண்டுக்கல் மாவட்ட புள்ளிவிவரக் கையேடு 2021–2022',
    en: 'Dindigul District Statistical Handbook 2021–2022',
    url: 'https://dindigul.nic.in/documents/',
  },
  {
    year: '2020–2021',
    ta: 'திண்டுக்கல் மாவட்ட புள்ளிவிவரக் கையேடு 2020–2021',
    en: 'Dindigul District Statistical Handbook 2020–2021',
    url: 'https://dindigul.nic.in/documents/',
  },
  {
    year: '2019–2020',
    ta: 'திண்டுக்கல் மாவட்ட புள்ளிவிவரக் கையேடு 2019–2020',
    en: 'Dindigul District Statistical Handbook 2019–2020',
    url: 'https://dindigul.nic.in/documents/',
  },
  {
    year: '2018–2019',
    ta: 'திண்டுக்கல் மாவட்ட புள்ளிவிவரக் கையேடு 2018–2019',
    en: 'Dindigul District Statistical Handbook 2018–2019',
    url: 'https://dindigul.nic.in/documents/',
  },
  {
    year: 'AGRI',
    ta: 'வேளாண்மை மானியம், பயிர்க் காப்பீடு & உழவர் வழிகாட்டி ஆவணங்கள்',
    en: 'Agricultural Subsidy, Crop Insurance & Farmer Scheme Docs',
    url: 'https://dindigul.nic.in/document-category/agriculture/',
  },
];

export const TONE_CLASSES: Record<
  TileTone,
  {bg: string; icon: string; ring: string}
> = {
  navy: {
    bg: 'bg-gradient-to-br from-[#0A2540] to-[#163F6B]',
    icon: 'text-[#F3D36B]',
    ring: 'border-[#D4AF37]/50',
  },
  maroon: {
    bg: 'bg-gradient-to-br from-[#6B1D2F] to-[#8C2840]',
    icon: 'text-[#F3D36B]',
    ring: 'border-[#D4AF37]/50',
  },
  gold: {
    bg: 'bg-gradient-to-br from-[#B89021] to-[#D4AF37]',
    icon: 'text-[#0A2540]',
    ring: 'border-[#F3D36B]/70',
  },
  emerald: {
    bg: 'bg-gradient-to-br from-[#0E5A47] to-[#147A61]',
    icon: 'text-emerald-100',
    ring: 'border-emerald-300/35',
  },
  indigo: {
    bg: 'bg-gradient-to-br from-[#23326D] to-[#344896]',
    icon: 'text-indigo-100',
    ring: 'border-indigo-300/35',
  },
  teal: {
    bg: 'bg-gradient-to-br from-[#0F5C6E] to-[#167A91]',
    icon: 'text-cyan-100',
    ring: 'border-cyan-300/35',
  },
  amber: {
    bg: 'bg-gradient-to-br from-[#8A4F10] to-[#B46918]',
    icon: 'text-amber-100',
    ring: 'border-amber-300/40',
  },
  slate: {
    bg: 'bg-gradient-to-br from-[#243447] to-[#3B4E66]',
    icon: 'text-slate-100',
    ring: 'border-slate-300/35',
  },
  crimson: {
    bg: 'bg-gradient-to-br from-[#7F1D1D] to-[#A42626]',
    icon: 'text-rose-100',
    ring: 'border-rose-300/35',
  },
  sky: {
    bg: 'bg-gradient-to-br from-[#0B4A6F] to-[#0E6BA0]',
    icon: 'text-sky-100',
    ring: 'border-sky-300/35',
  },
  cyan: {
    bg: 'bg-gradient-to-br from-[#0B5A6B] to-[#0E7B91]',
    icon: 'text-cyan-100',
    ring: 'border-cyan-300/35',
  },
  violet: {
    bg: 'bg-gradient-to-br from-[#42236E] to-[#5D3599]',
    icon: 'text-violet-100',
    ring: 'border-violet-300/35',
  },
  rose: {
    bg: 'bg-gradient-to-br from-[#7A1E3E] to-[#A12C54]',
    icon: 'text-rose-100',
    ring: 'border-rose-300/35',
  },
};

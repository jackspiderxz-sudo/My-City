export type Language = 'ta' | 'en';
export type TabId = 'home' | 'notices' | 'services' | 'directory';
export type ServiceCategory = 'all' | 'notices' | 'citizen' | 'admin' | 'tourism';
export type NoticeHighlightCategory =
  | 'all'
  | 'recruitment'
  | 'tenders'
  | 'press';
export type CitizenHubCategory =
  | 'all'
  | 'certificates'
  | 'rights'
  | 'tourism';

export interface EmergencyContact {
  id: string;
  number: string;
  taLabel: string;
  enLabel: string;
  taDesc: string;
  enDesc: string;
  inMatrix: boolean;
}

export interface TickerItem {
  id: string;
  taText: string;
  enText: string;
  url: string;
}

export interface BentoStat {
  id: string;
  taLabel: string;
  enLabel: string;
  taValue: string;
  enValue: string;
  taSub: string;
  enSub: string;
}

export interface PortalServiceItem {
  id: string;
  url: string;
  taTitle: string;
  enTitle: string;
  taSubtitle: string;
  enSubtitle: string;
  taDetail: string;
  enDetail: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'briefcase'
    | 'megaphone'
    | 'landmark'
    | 'file-text'
    | 'mountain'
    | 'phone'
    | 'building'
    | 'newspaper';
}

export interface FeaturedNoticeItem {
  id: string;
  category: Exclude<NoticeHighlightCategory, 'all'>;
  url: string;
  taDept: string;
  enDept: string;
  taTitle: string;
  enTitle: string;
  taSummary: string;
  enSummary: string;
  taStatus: string;
  enStatus: string;
}

export interface CitizenHubService {
  id: string;
  category: Exclude<CitizenHubCategory, 'all'>;
  url: string;
  taTitle: string;
  enTitle: string;
  taSubtitle: string;
  enSubtitle: string;
  taDesc: string;
  enDesc: string;
  domain: string;
  iconName:
    | 'file-check'
    | 'map'
    | 'message-square'
    | 'scale'
    | 'vote'
    | 'ticket';
}

export interface RevenueDivisionInfo {
  id: string;
  taName: string;
  enName: string;
  taHq: string;
  enHq: string;
  talukCount: number;
  blockCount: number;
  stdCode: string;
  taNote: string;
  enNote: string;
}

export interface TalukInfo {
  id: string;
  taName: string;
  enName: string;
  taDivision: string;
  enDivision: string;
  pinPrefix: string;
  stdCode: string;
}

export interface BlockInfo {
  id: string;
  taName: string;
  enName: string;
  taDivision: string;
  enDivision: string;
  panchayats: number;
  pinCode: string;
}

export interface TourismDestination {
  id: string;
  taName: string;
  enName: string;
  taHighlight: string;
  enHighlight: string;
  taTagline: string;
  enTagline: string;
  taDistance: string;
  enDistance: string;
  elevation: string;
  image: string;
  url: string;
}

export interface DocumentChecklistItem {
  id: string;
  taLabel: string;
  enLabel: string;
}

export interface CitizenApplicationGuide {
  id: string;
  taTitle: string;
  enTitle: string;
  taShortTab: string;
  enShortTab: string;
  primaryUrl: string;
  taPrimaryCta: string;
  enPrimaryCta: string;
  secondaryUrl?: string;
  taSecondaryCta?: string;
  enSecondaryCta?: string;
  domain: string;
  taDocuments: string[];
  enDocuments: string[];
  taSteps: string[];
  enSteps: string[];
}

export const HERO_IMAGE =
  '/src/assets/images/dindigul_rockfort_hero_1796647215503.jpg';

export const KODAIKANAL_HERO_IMAGE =
  '/src/assets/images/kodaikanal_hills_card_1796647217000.jpg';

export const COLLECTOR_PROFILE = {
  taName: 'திருமதி. துர்காமூர்த்தி, இ.ஆ.ப.',
  enName: 'Tmt. Durgamoorthi, IAS',
  taRole: 'மாவட்ட ஆட்சியர், திண்டுக்கல் மாவட்டம்',
  enRole: 'District Collector, Dindigul District',
  taOffice:
    'மாவட்ட ஆட்சியர் அலுவலகம், வேலுநாச்சியார் வளாகம், திண்டுக்கல் - 624004',
  enOffice: 'Collectorate, Velunachiyar Complex, Dindigul - 624004',
  profileUrl: 'https://dindigul.nic.in/about-district/whos-who/',
  contactUrl: 'https://dindigul.nic.in/directory/',
};

export const LIVE_TICKER_ITEMS: TickerItem[] = [
  {
    id: 'ungalai-thedi',
    taText: 'உங்களைத் தேடி உங்கள் ஊரில் முகாம் — மாவட்ட நிர்வாக சிறப்பு சேவைகள்',
    enText:
      'Ungalai Thedi Ungal Ooril Camp — District Administration Special Outreach',
    url: 'https://dindigul.nic.in/notice_category/announcements/',
  },
  {
    id: 'grievance-day',
    taText: 'மக்கள் குறைதீர்க்கும் நாள் — வாரந்தோறும் திங்கள்கிழமை ஆட்சியரகத்தில்',
    enText: 'Public Grievance Day — Every Monday at Dindigul Collectorate',
    url: 'https://dindigul.nic.in/citizen-services/',
  },
  {
    id: 'kodaikanal-booking',
    taText:
      'கொடைக்கானல் சுற்றுலா ஆன்லைன் முன்பதிவு — பில்லர் ராக்ஸ் & குணா குகை',
    enText:
      'Kodaikanal Tourism Online Eco-Booking — Pillar Rocks & Guna Cave Passes',
    url: 'https://dindigul.nic.in/tourism/',
  },
  {
    id: 'recruitment-live',
    taText:
      'திண்டுக்கல் மாவட்ட அரசுப் பணியிடங்கள் & டெண்டர் அறிவிப்புகள் நேரலை',
    enText:
      'Dindigul District Recruitment & Tender Circulars Live on dindigul.nic.in',
    url: 'https://dindigul.nic.in/notice_category/recruitment/',
  },
];

export const BENTO_STATS: BentoStat[] = [
  {
    id: 'area',
    taLabel: 'மாவட்டப் பரப்பளவு',
    enLabel: 'Geographic Area',
    taValue: '6,266.64',
    enValue: '6,266.64',
    taSub: 'சதுர கி.மீ (Sq.Km)',
    enSub: 'Sq.Km Total Area',
  },
  {
    id: 'divisions',
    taLabel: 'கோட்டங்கள் & வட்டங்கள்',
    enLabel: 'Divisions & Taluks',
    taValue: '3 | 10',
    enValue: '3 | 10',
    taSub: '3 கோட்டங்கள் · 10 வட்டங்கள்',
    enSub: '3 Divisions · 10 Taluks',
  },
  {
    id: 'local-bodies',
    taLabel: 'உள்ளாட்சி அமைப்புகள்',
    enLabel: 'Local Bodies',
    taValue: '14 | 306',
    enValue: '14 | 306',
    taSub: '14 ஒன்றியங்கள் · 306 ஊராட்சிகள்',
    enSub: '14 Blocks · 306 Panchayats',
  },
  {
    id: 'population',
    taLabel: 'மக்கள் தொகை',
    enLabel: 'District Population',
    taValue: '21.59',
    enValue: '21.59',
    taSub: 'இலட்சம் (TN-57)',
    enSub: 'Lakhs (RTO TN-57)',
  },
];

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'collectorate',
    number: '1077',
    taLabel: 'ஆட்சியரகம்',
    enLabel: 'Collectorate',
    taDesc: 'மாவட்ட பேரிடர் மற்றும் அவசர கட்டுப்பாட்டு அறை (24x7)',
    enDesc: 'District Disaster & Emergency Control Room (24x7)',
    inMatrix: true,
  },
  {
    id: 'police',
    number: '100',
    taLabel: 'காவல் துறை',
    enLabel: 'Police',
    taDesc: 'அவசர காவல் உதவி மற்றும் சட்டம் ஒழுங்கு பாதுகாப்பு',
    enDesc: 'Emergency Police Assistance & Rapid Response',
    inMatrix: true,
  },
  {
    id: 'fire',
    number: '101',
    taLabel: 'தீயணைப்பு',
    enLabel: 'Fire & Rescue',
    taDesc: 'தீயணைப்பு மற்றும் மீட்புப் பணிகள் அவசர எண்',
    enDesc: 'Fire Service & Emergency Rescue Operations',
    inMatrix: true,
  },
  {
    id: 'childline',
    number: '1098',
    taLabel: 'குழந்தைகள்',
    enLabel: 'Childline',
    taDesc: 'குழந்தைகள் பாதுகாப்பு மற்றும் உடனடி உதவி எண்',
    enDesc: 'National Child Protection & Emergency Helpline',
    inMatrix: true,
  },
  {
    id: 'women',
    number: '1091',
    taLabel: 'பெண்கள்',
    enLabel: 'Women',
    taDesc: 'பெண்கள் பாதுகாப்பு மற்றும் உடனடி உதவி எண்',
    enDesc: 'Women Safety & Immediate Support Helpline',
    inMatrix: true,
  },
  {
    id: 'voter',
    number: '1950',
    taLabel: 'வாக்காளர்',
    enLabel: 'Voter Help',
    taDesc: 'தேர்தல் ஆணையம் வாக்காளர் பட்டியல் மற்றும் உதவி மையம்',
    enDesc: 'Election Commission Voter Assistance Helpline',
    inMatrix: true,
  },
  {
    id: 'ambulance',
    number: '108',
    taLabel: 'ஆம்புலன்ஸ்',
    enLabel: 'Ambulance',
    taDesc: 'அவசர மருத்துவ ஆம்புலன்ஸ் சேவை (24x7)',
    enDesc: 'Emergency Medical Ambulance Service (24x7)',
    inMatrix: false,
  },
  {
    id: 'medical',
    number: '104',
    taLabel: 'மருத்துவ உதவி',
    enLabel: 'Health Info',
    taDesc: 'தமிழ்நாடு அரசு 24 மணி நேர மருத்துவ ஆலோசனை',
    enDesc: 'Tamil Nadu 24-Hour Medical Advice Helpline',
    inMatrix: false,
  },
  {
    id: 'cyber',
    number: '1930',
    taLabel: 'சைபர் குற்றம்',
    enLabel: 'Cyber Crime',
    taDesc: 'இணையவழி நிதி மோசடி அவசர புகார் எண்',
    enDesc: 'Online Financial Fraud Reporting Helpline',
    inMatrix: false,
  },
];

export const PORTAL_SERVICES: PortalServiceItem[] = [
  {
    id: 'recruitment',
    url: 'https://dindigul.nic.in/notice_category/recruitment/',
    taTitle: 'வேலைவாய்ப்புகள்',
    enTitle: 'Recruitment',
    taSubtitle: 'மாவட்ட அரசுப் பணியிட அறிவிப்புகள்',
    enSubtitle: 'District government job vacancies',
    taDetail:
      'திண்டுக்கல் மாவட்ட ஆட்சியர் அலுவலகம் மற்றும் துறைசார் நேரடி நியமன அறிவிப்புகள், விண்ணப்பப் படிவங்கள்.',
    enDetail:
      'Official recruitment circulars, application forms, and walk-in notifications across Dindigul offices.',
    category: 'notices',
    iconName: 'briefcase',
  },
  {
    id: 'announcements',
    url: 'https://dindigul.nic.in/notice_category/announcements/',
    taTitle: 'முக்கிய அறிவிப்புகள்',
    enTitle: 'Announcements',
    taSubtitle: 'மாவட்ட நிர்வாக உடனடி அறிவிப்புகள்',
    enSubtitle: 'Official public notices & circulars',
    taDetail:
      'உங்களைத் தேடி உங்கள் ஊரில் முகாம், மக்கள் குறைதீர் நாள், பொது விடுமுறை மற்றும் மாவட்ட திட்ட அறிவிப்புகள்.',
    enDetail:
      'Public circulars, grievance day schedules, seasonal advisories, and collectorate announcements.',
    category: 'notices',
    iconName: 'megaphone',
  },
  {
    id: 'citizen-services',
    url: 'https://dindigul.nic.in/citizen-services/',
    taTitle: 'குடிமக்கள் சேவைகள் & பட்டா',
    enTitle: 'e-Sevai & Land',
    taSubtitle: 'e-Sevai, பட்டா / சிட்டா, சான்றிதழ்கள்',
    enSubtitle: 'Patta / Chitta & revenue certificates',
    taDetail:
      'வருவாய் சான்றிதழ்கள், நில ஆவணங்கள், பிறப்பு/இறப்பு பதிவு மற்றும் தமிழ்நாடு இ-சேவை இணையதள சேவைகள்.',
    enDetail:
      'Access revenue certificates, land records, birth/death registration, and Tamil Nadu e-Sevai portals.',
    category: 'citizen',
    iconName: 'landmark',
  },
  {
    id: 'tenders',
    url: 'https://dindigul.nic.in/notice_category/tenders/',
    taTitle: 'டெண்டர்கள்',
    enTitle: 'District Tenders',
    taSubtitle: 'அரசு ஒப்பந்தப்புள்ளி அறிவிப்புகள்',
    enSubtitle: 'Procurement & bid notices',
    taDetail:
      'பொதுப்பணி, ஊரக வளர்ச்சி மற்றும் மாவட்ட துறைகளின் தற்போதைய ஒப்பந்தப்புள்ளி ஆவணங்கள்.',
    enDetail:
      'Active procurement tenders, bid schedules, and public works notices published by district departments.',
    category: 'notices',
    iconName: 'file-text',
  },
  {
    id: 'tourism',
    url: 'https://dindigul.nic.in/tourism/',
    taTitle: 'சுற்றுலா & டிக்கெட்',
    enTitle: 'Tourism & Eco-Booking',
    taSubtitle: 'கொடைக்கானல், பழனி, திண்டுக்கல் கோட்டை',
    enSubtitle: 'Kodaikanal, Palani & Rock Fort',
    taDetail:
      'கொடைக்கானல் பில்லர் ராக்ஸ், குணா குகை ஆன்லைன் முன்பதிவு, பழனி திருக்கோவில் மற்றும் வரலாற்றுச் சின்னங்கள்.',
    enDetail:
      'Official travel guidance and eco-booking portals for Kodaikanal, Palani Temple, and historic Dindigul Fort.',
    category: 'tourism',
    iconName: 'mountain',
  },
  {
    id: 'directory',
    url: 'https://dindigul.nic.in/directory/',
    taTitle: 'அதிகாரிகள் தொடர்பு',
    enTitle: 'Contact Directory',
    taSubtitle: 'மாவட்ட அலுவலர்கள் தொலைபேசி எண்கள்',
    enSubtitle: 'Who is who & officer contacts',
    taDetail:
      'மாவட்ட ஆட்சியர், வருவாய் கோட்டாட்சியர்கள், வட்டாட்சியர்கள் மற்றும் துறைத் தலைவர்களின் அதிகாரப்பூர்வ தொடர்புகள்.',
    enDetail:
      'Direct phone numbers and emails for the District Collector, RDOs, Tahsildars, and department heads.',
    category: 'admin',
    iconName: 'phone',
  },
  {
    id: 'departments',
    url: 'https://dindigul.nic.in/departments/',
    taTitle: 'அரசுத் துறைகள்',
    enTitle: 'Departments',
    taSubtitle: 'வேளாண்மை, சுகாதாரம், கல்வி, வருவாய்',
    enSubtitle: 'Agriculture, Health, Education & more',
    taDetail:
      'திண்டுக்கல் மாவட்டத்தில் செயல்படும் அனைத்து மாநில மற்றும் மத்திய அரசுத் துறைகளின் சேவை விவரங்கள்.',
    enDetail:
      'Explore schemes and offices across Revenue, Agriculture, Health, School Education, and Social Welfare.',
    category: 'admin',
    iconName: 'building',
  },
  {
    id: 'press-release',
    url: 'https://dindigul.nic.in/media-gallery/press-release/',
    taTitle: 'செய்தி வெளியீடுகள்',
    enTitle: 'Press Releases',
    taSubtitle: 'மாவட்ட செய்தி மக்கள் தொடர்பு அலுவலகம்',
    enSubtitle: 'DIPR daily media briefings',
    taDetail:
      'திண்டுக்கல் மாவட்ட நிர்வாகத்தின் தினசரி அதிகாரப்பூர்வ செய்தி வெளியீடுகள் மற்றும் நிகழ்வுகள்.',
    enDetail:
      'Daily official press releases, development updates, and media briefs from Dindigul DIPR.',
    category: 'notices',
    iconName: 'newspaper',
  },
];

export const FEATURED_NOTICES: FeaturedNoticeItem[] = [
  {
    id: 'dhs-recruitment',
    category: 'recruitment',
    url: 'https://dindigul.nic.in/notice_category/recruitment/',
    taDept: 'மாவட்ட நலவாழ்வுச் சங்கம் (DHS)',
    enDept: 'Dindigul District Health Society',
    taTitle: 'மருத்துவம் & சுகாதாரத் துறை ஒப்பந்தப் பணியிடங்கள்',
    enTitle: 'District Health Society (DHS) Medical & Paramedical Vacancies',
    taSummary:
      'செவிலியர், ஆய்வக நுட்புநர், சுகாதார ஆய்வாளர் மற்றும் மருத்துவமனைப் பணியாளர் நியமன அறிவிப்புகள் & விண்ணப்பப் படிவங்கள்.',
    enSummary:
      'Official recruitment circulars and application forms for staff nurses, lab technicians, health workers, and clinical support posts.',
    taStatus: 'நேரடி NIC இணைப்பு',
    enStatus: 'Live NIC Portal',
  },
  {
    id: 'panchayat-secretary',
    category: 'recruitment',
    url: 'https://dindigul.nic.in/notice_category/recruitment/',
    taDept: 'ஊரக வளர்ச்சி & ஊராட்சித் துறை',
    enDept: 'Rural Development & Panchayat Raj',
    taTitle: 'ஊராட்சி செயலர் (Panchayat Secretary) பணியிட அறிவிப்புகள்',
    enTitle: 'Village Panchayat Secretary & Block-Level Vacancies',
    taSummary:
      'திண்டுக்கல் மாவட்டத்தின் 14 ஊராட்சி ஒன்றியங்களில் உள்ள 306 கிராம ஊராட்சிகளுக்கான ஊராட்சி செயலர் காலிப்பணியிட அறிவிப்புகள்.',
    enSummary:
      'Direct notifications for Panchayat Secretary and local-body vacancies across Dindigul’s 14 blocks and 306 village panchayats.',
    taStatus: 'நேரடி NIC இணைப்பு',
    enStatus: 'Live NIC Portal',
  },
  {
    id: 'social-welfare',
    category: 'recruitment',
    url: 'https://dindigul.nic.in/notice_category/recruitment/',
    taDept: 'சமூக நலன் & மகளிர் உரிமைத் துறை',
    enDept: 'Social Welfare & Women Empowerment',
    taTitle: 'சமூக நலத்துறை & சத்துணவு மையப் பணியிடங்கள்',
    enTitle: 'Social Welfare, ICDS & Anganwadi Support Vacancies',
    taSummary:
      'ஒருங்கிணைந்த குழந்தை வளர்ச்சித் திட்டம், முதியோர் மற்றும் மகளிர் நல அலுவலகப் பணியிடங்களுக்கான அதிகாரப்பூர்வ அறிவிப்புகள்.',
    enSummary:
      'Vacancy notifications for district social welfare offices, women helpline counselors, and child development centers.',
    taStatus: 'நேரடி NIC இணைப்பு',
    enStatus: 'Live NIC Portal',
  },
  {
    id: 'district-tenders',
    category: 'tenders',
    url: 'https://dindigul.nic.in/notice_category/tenders/',
    taDept: 'மாவட்ட ஆட்சியரகம் & பொதுப்பணி',
    enDept: 'Collectorate & Public Works',
    taTitle: 'மாவட்ட அரசு ஒப்பந்தப்புள்ளிகள் (District Tenders)',
    enTitle: 'Active District Procurement & Infrastructure Tenders',
    taSummary:
      'சாலைப் பணிகள், ஊரக உள்கட்டமைப்பு, குடிநீர் மற்றும் துறைசார் கொள்முதல் ஒப்பந்தப்புள்ளி ஆவணங்களைப் பதிவிறக்கம் செய்யவும்.',
    enSummary:
      'Download active tender schedules, e-procurement notices, and infrastructure bid documents published by Dindigul departments.',
    taStatus: 'ஒப்பந்தப்புள்ளிகள்',
    enStatus: 'Tenders Portal',
  },
  {
    id: 'ungalai-thedi-press',
    category: 'press',
    url: 'https://dindigul.nic.in/media-gallery/press-release/',
    taDept: 'செய்தி மக்கள் தொடர்பு (DIPR)',
    enDept: 'District Information & Public Relations',
    taTitle: '“உங்களைத் தேடி உங்கள் ஊரில்” முகாம் & தினசரி செய்தி வெளியீடுகள்',
    enTitle: '“Ungalai Thedi Ungal Ooril” Camp & Official Press Releases',
    taSummary:
      'மாவட்ட ஆட்சியர் தலைமையில் வட்டவாரியாக நடைபெறும் சிறப்பு மக்கள் குறைதீர் முகாம் அட்டவணைகள் மற்றும் தினசரி செய்தி வெளியீடுகள்.',
    enSummary:
      'Taluk-wise camp schedules led by the District Collector, welfare camp updates, and official daily DIPR press briefings.',
    taStatus: 'செய்தி வெளியீடு',
    enStatus: 'DIPR Releases',
  },
];

export const CITIZEN_HUB_SERVICES: CitizenHubService[] = [
  {
    id: 'esevai-certificates',
    category: 'certificates',
    url: 'https://www.tnesevai.tn.gov.in/',
    taTitle: 'தமிழ்நாடு இ-சேவை சான்றிதழ்கள்',
    enTitle: 'e-Sevai Certificates',
    taSubtitle: 'சாதி · வருமானம் · இருப்பிடம் · முதல் பட்டதாரி',
    enSubtitle: 'Community · Income · Nativity · First Graduate',
    taDesc:
      'வருவாய்த் துறை டிஜிட்டல் சான்றிதழ்களுக்கு ஆன்லைனில் விண்ணப்பித்து விண்ணப்ப நிலையைச் சரிபார்க்கவும்.',
    enDesc:
      'Apply online for verified Tamil Nadu revenue certificates and track application approval status.',
    domain: 'tnesevai.tn.gov.in',
    iconName: 'file-check',
  },
  {
    id: 'patta-chitta',
    category: 'certificates',
    url: 'https://eservices.tn.gov.in/eservicesnew/home.html',
    taTitle: 'பட்டா / சிட்டா நில ஆவணங்கள்',
    enTitle: 'Patta / Chitta Land Records',
    taSubtitle: 'அ-பதிவேடு · FMB வரைபடம் · நில உரிமை சரிபார்ப்பு',
    enSubtitle: 'A-Register · FMB Sketch · Ownership Verification',
    taDesc:
      'திண்டுக்கல் மாவட்டத்தின் அனைத்து வட்டங்களிலும் உள்ள நிலங்களின் பட்டா, சிட்டா மற்றும் FMB வரைபடத்தை உடனே காண்க.',
    enDesc:
      'View and verify Tamil Nadu land ownership records, Patta/Chitta extracts, and FMB sketches across all 10 taluks.',
    domain: 'eservices.tn.gov.in',
    iconName: 'map',
  },
  {
    id: 'cm-helpline',
    category: 'rights',
    url: 'https://cmhelpline.tnega.org/',
    taTitle: 'முதல்வரின் முகவரி குறைதீர்ப்பு',
    enTitle: 'CM Helpline Portal',
    taSubtitle: 'மனு பதிவு · குறைதீர்ப்பு நிலை · உதவி எண் 1100',
    enSubtitle: 'Grievance Filing · Petition Tracking · Helpline 1100',
    taDesc:
      'பொதுமக்கள் கோரிக்கைகள் மற்றும் குறைதீர்ப்பு மனுக்களை இணையவழியில் பதிவு செய்து தீர்வு நிலையை அறியவும்.',
    enDesc:
      'Submit citizen petitions directly to the Chief Minister’s grievance cell and monitor departmental action.',
    domain: 'cmhelpline.tnega.org',
    iconName: 'message-square',
  },
  {
    id: 'rti-online',
    category: 'rights',
    url: 'https://rtionline.tn.gov.in/',
    taTitle: 'தகவல் அறியும் உரிமை (RTI Online)',
    enTitle: 'RTI Online Tamil Nadu',
    taSubtitle: 'ஆன்லைன் மனு · முதல் மேல்முறையீடு · நிலை அறிய',
    enSubtitle: 'Online Filing · First Appeal · Status Lookup',
    taDesc:
      'தமிழ்நாடு அரசுத் துறைகளிடமிருந்து தகவல் அறியும் உரிமைச் சட்டத்தின் கீழ் இணையவழியில் மனு சமர்ப்பிக்கவும்.',
    enDesc:
      'File Right to Information requests and first appeals electronically with Tamil Nadu public authorities.',
    domain: 'rtionline.tn.gov.in',
    iconName: 'scale',
  },
  {
    id: 'voter-services',
    category: 'rights',
    url: 'https://voters.eci.gov.in/',
    taTitle: 'வாக்காளர் சேவைகள் (ECI)',
    enTitle: 'Voter Services Portal',
    taSubtitle: 'பெயர் சேர்த்தல் · e-EPIC பதிவிறக்கம் · உதவி எண் 1950',
    enSubtitle: 'Roll Search · e-EPIC Download · Helpline 1950',
    taDesc:
      'வாக்காளர் பட்டியலில் பெயர் சரிபார்த்தல், புதிய பதிவு, முகவரி மாற்றம் மற்றும் டிஜிட்டல் வாக்காளர் அட்டை பதிவிறக்கம்.',
    enDesc:
      'Verify electoral roll entries, submit Form 6/8 updates, locate polling stations, and download digital e-EPIC.',
    domain: 'voters.eci.gov.in',
    iconName: 'vote',
  },
  {
    id: 'kodaikanal-eco-booking',
    category: 'tourism',
    url: 'https://dindigul.nic.in/tourism/',
    taTitle: 'கொடைக்கானல் சூழல் சுற்றுலா முன்பதிவு',
    enTitle: 'Kodaikanal Eco-Tourism Ticket Booking',
    taSubtitle: 'பில்லர் ராக்ஸ் · குணா குகை · பைன் காடுகள் · இ-பாஸ்',
    enSubtitle: 'Pillar Rocks · Guna Cave · Pine Forest · Eco Passes',
    taDesc:
      'கொடைக்கானல் வனத்துறை சுற்றுலாத் தலங்களுக்கான ஆன்லைன் நுழைவுச் சீட்டு மற்றும் மாவட்ட சுற்றுலா வழிகாட்டி.',
    enDesc:
      'Official district tourism gateway for Kodaikanal eco-tourism passes, Pillar Rocks, Guna Cave, and visitor advisories.',
    domain: 'dindigul.nic.in/tourism',
    iconName: 'ticket',
  },
];

export const REVENUE_DIVISIONS: RevenueDivisionInfo[] = [
  {
    id: 'div-dindigul',
    taName: 'திண்டுக்கல் வருவாய் கோட்டம்',
    enName: 'Dindigul Revenue Division',
    taHq: 'தலைமையகம்: திண்டுக்கல்',
    enHq: 'HQ: Dindigul',
    talukCount: 5,
    blockCount: 7,
    stdCode: '0451',
    taNote: 'திண்டுக்கல் கிழக்கு, மேற்கு, ஆத்தூர், நிலக்கோட்டை, நத்தம் வட்டங்கள்',
    enNote: 'Covers Dindigul East, West, Athoor, Nilakottai & Natham taluks',
  },
  {
    id: 'div-palani',
    taName: 'பழனி வருவாய் கோட்டம்',
    enName: 'Palani Revenue Division',
    taHq: 'தலைமையகம்: பழனி',
    enHq: 'HQ: Palani',
    talukCount: 4,
    blockCount: 6,
    stdCode: '04545',
    taNote: 'பழனி, ஒட்டன்சத்திரம், வேடசந்தூர், குஜிலியம்பாறை வட்டங்கள்',
    enNote: 'Covers Palani, Oddanchatram, Vedasandur & Guziliamparai taluks',
  },
  {
    id: 'div-kodaikanal',
    taName: 'கொடைக்கானல் வருவாய் கோட்டம்',
    enName: 'Kodaikanal Revenue Division',
    taHq: 'தலைமையகம்: கொடைக்கானல்',
    enHq: 'HQ: Kodaikanal',
    talukCount: 1,
    blockCount: 1,
    stdCode: '04542',
    taNote: 'கொடைக்கானல் மலை வட்டம் மற்றும் ஊராட்சி ஒன்றியம்',
    enNote: 'Covers Kodaikanal hill taluk and montane panchayat union',
  },
];

export const DINDIGUL_TALUKS: TalukInfo[] = [
  {
    id: 'dgl-east',
    taName: 'திண்டுக்கல் கிழக்கு',
    enName: 'Dindigul East',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    pinPrefix: '624001',
    stdCode: '0451',
  },
  {
    id: 'dgl-west',
    taName: 'திண்டுக்கல் மேற்கு',
    enName: 'Dindigul West',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    pinPrefix: '624002',
    stdCode: '0451',
  },
  {
    id: 'athoor',
    taName: 'ஆத்தூர்',
    enName: 'Athoor',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    pinPrefix: '624701',
    stdCode: '0451',
  },
  {
    id: 'nilakottai',
    taName: 'நிலக்கோட்டை',
    enName: 'Nilakottai',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    pinPrefix: '624208',
    stdCode: '04543',
  },
  {
    id: 'natham',
    taName: 'நத்தம்',
    enName: 'Natham',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    pinPrefix: '624401',
    stdCode: '04544',
  },
  {
    id: 'palani',
    taName: 'பழனி',
    enName: 'Palani',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    pinPrefix: '624601',
    stdCode: '04545',
  },
  {
    id: 'oddanchatram',
    taName: 'ஒட்டன்சத்திரம்',
    enName: 'Oddanchatram',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    pinPrefix: '624619',
    stdCode: '04553',
  },
  {
    id: 'vedasandur',
    taName: 'வேடசந்தூர்',
    enName: 'Vedasandur',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    pinPrefix: '624710',
    stdCode: '04551',
  },
  {
    id: 'guziliamparai',
    taName: 'குஜிலியம்பாறை',
    enName: 'Guziliamparai',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    pinPrefix: '624703',
    stdCode: '04551',
  },
  {
    id: 'kodaikanal',
    taName: 'கொடைக்கானல்',
    enName: 'Kodaikanal',
    taDivision: 'கொடைக்கானல் கோட்டம்',
    enDivision: 'Kodaikanal Division',
    pinPrefix: '624101',
    stdCode: '04542',
  },
];

export const DINDIGUL_BLOCKS: BlockInfo[] = [
  {
    id: 'blk-dindigul',
    taName: 'திண்டுக்கல்',
    enName: 'Dindigul',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 14,
    pinCode: '624001',
  },
  {
    id: 'blk-athoor',
    taName: 'ஆத்தூர்',
    enName: 'Athoor',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 22,
    pinCode: '624701',
  },
  {
    id: 'blk-reddiarchatram',
    taName: 'ரெட்டியார்சத்திரம்',
    enName: 'Reddiarchatram',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 24,
    pinCode: '624622',
  },
  {
    id: 'blk-shanarpatti',
    taName: 'சாணார்பட்டி',
    enName: 'Shanarpatti',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 21,
    pinCode: '624304',
  },
  {
    id: 'blk-natham',
    taName: 'நத்தம்',
    enName: 'Natham',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 23,
    pinCode: '624401',
  },
  {
    id: 'blk-nilakottai',
    taName: 'நிலக்கோட்டை',
    enName: 'Nilakottai',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 23,
    pinCode: '624208',
  },
  {
    id: 'blk-batlagundu',
    taName: 'வத்தலகுண்டு',
    enName: 'Batlagundu',
    taDivision: 'திண்டுக்கல் கோட்டம்',
    enDivision: 'Dindigul Division',
    panchayats: 17,
    pinCode: '624202',
  },
  {
    id: 'blk-palani',
    taName: 'பழனி',
    enName: 'Palani',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    panchayats: 20,
    pinCode: '624601',
  },
  {
    id: 'blk-oddanchatram',
    taName: 'ஒட்டன்சத்திரம்',
    enName: 'Oddanchatram',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    panchayats: 35,
    pinCode: '624619',
  },
  {
    id: 'blk-thoppampatti',
    taName: 'தொப்பம்பட்டி',
    enName: 'Thoppampatti',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    panchayats: 38,
    pinCode: '624617',
  },
  {
    id: 'blk-vedasandur',
    taName: 'வேடசந்தூர்',
    enName: 'Vedasandur',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    panchayats: 22,
    pinCode: '624710',
  },
  {
    id: 'blk-vadamadurai',
    taName: 'வடமதுரை',
    enName: 'Vadamadurai',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    panchayats: 15,
    pinCode: '624802',
  },
  {
    id: 'blk-guziliamparai',
    taName: 'குஜிலியம்பாறை',
    enName: 'Guziliamparai',
    taDivision: 'பழனி கோட்டம்',
    enDivision: 'Palani Division',
    panchayats: 17,
    pinCode: '624703',
  },
  {
    id: 'blk-kodaikanal',
    taName: 'கொடைக்கானல்',
    enName: 'Kodaikanal',
    taDivision: 'கொடைக்கானல் கோட்டம்',
    enDivision: 'Kodaikanal Division',
    panchayats: 15,
    pinCode: '624101',
  },
];

export const TOURISM_DESTINATIONS: TourismDestination[] = [
  {
    id: 'kodaikanal',
    taName: 'கொடைக்கானல்',
    enName: 'Kodaikanal',
    taHighlight: 'பில்லர் ராக்ஸ் & குணா குகை ஆன்லைன் முன்பதிவு',
    enHighlight: 'Pillar Rocks & Guna Cave Online Booking',
    taTagline: 'மலைகளின் இளவரசி — பைன் காடுகள், ஏரி மற்றும் பசுமைப் பள்ளத்தாக்கு',
    enTagline:
      'Princess of Hill Stations — emerald lake, pine woods & eco-tourism passes',
    taDistance: 'திண்டுக்கல்லிலிருந்து 95 கி.மீ',
    enDistance: '95 km from Dindigul',
    elevation: '2,133 m',
    image: '/src/assets/images/kodaikanal_hills_card_1796647217000.jpg',
    url: 'https://dindigul.nic.in/tourism/',
  },
  {
    id: 'palani',
    taName: 'பழனி அருள்மிகு தண்டாயுதபாணி சுவாமி திருக்கோவில்',
    enName: 'Palani Arulmigu Dhandayuthapani Swamy Temple',
    taHighlight: 'அறுபடை வீடுகளில் மூன்றாம் படைவீடு',
    enHighlight: 'Sacred Hilltop Pilgrimage Landmark',
    taTagline:
      'மேற்குத் தொடர்ச்சி மலைப் பின்னணியில் அமைந்த பழமையான ஆன்மீகத் தலம்',
    enTagline:
      'Renowned heritage hilltop temple overlooking fertile plains and Western Ghats',
    taDistance: 'திண்டுக்கல்லிலிருந்து 58 கி.மீ',
    enDistance: '58 km from Dindigul',
    elevation: '322 m',
    image: '/src/assets/images/palani_temple_hills_1796647219148.jpg',
    url: 'https://dindigul.nic.in/tourism/',
  },
  {
    id: 'rockfort',
    taName: 'திண்டுக்கல் மலைக்கோட்டை',
    enName: 'Dindigul Rock Fort',
    taHighlight: '17-ஆம் நூற்றாண்டு வரலாற்றுச் சின்னம்',
    enHighlight: '17th-Century Monolithic Heritage Fort',
    taTagline:
      'ஒற்றைக் கருங்கல் குன்றின் மீது அமைந்த கம்பீரமான திண்டுக்கல் வரலாற்றுக் கோட்டை',
    enTagline:
      'Iconic granite-hill citadel showcasing Tamil Nadu architectural heritage',
    taDistance: 'திண்டுக்கல் நகர மையம்',
    enDistance: 'Dindigul City Center',
    elevation: '280 m',
    image: '/src/assets/images/dindigul_rockfort_hero_1796647215503.jpg',
    url: 'https://dindigul.nic.in/tourism/',
  },
];

export const APPLICATION_CHECKLIST: DocumentChecklistItem[] = [
  {
    id: 'aadhaar',
    taLabel: 'ஆதார் அட்டை மற்றும் குடும்ப அட்டை (Ration Card)',
    enLabel: 'Aadhaar Card & Smart Family / Ration Card',
  },
  {
    id: 'community',
    taLabel: 'சாதிச் சான்றிதழ் (Community Certificate)',
    enLabel: 'Digital Community Certificate (e-Sevai)',
  },
  {
    id: 'nativity',
    taLabel: 'இருப்பிடச் சான்றிதழ் (Nativity / Residence Proof)',
    enLabel: 'Nativity / Residence Certificate',
  },
  {
    id: 'education',
    taLabel: 'கல்வித் தகுதி மற்றும் மதிப்பெண் சான்றிதழ்கள்',
    enLabel: 'Educational Qualification & Mark Sheets',
  },
  {
    id: 'photo',
    taLabel: 'பாஸ்போர்ட் அளவு புகைப்படம் & வேலைவாய்ப்பு பதிவு அட்டை',
    enLabel: 'Passport Photographs & Employment Exchange Registration',
  },
];

export const CITIZEN_APPLICATION_GUIDES: CitizenApplicationGuide[] = [
  {
    id: 'patta-chitta',
    taTitle: 'பட்டா / சிட்டா & நில ஆவணங்கள்',
    enTitle: 'Patta / Chitta & Land Records',
    taShortTab: 'பட்டா / சிட்டா',
    enShortTab: 'Patta / Chitta',
    primaryUrl: 'https://eservices.tn.gov.in/',
    taPrimaryCta: 'eservices.tn.gov.in திறக்கவும்',
    enPrimaryCta: 'Launch eservices.tn.gov.in',
    domain: 'eservices.tn.gov.in',
    taDocuments: [
      'பத்திரப் பதிவு ஆவணம் (Sale Deed / Settlement Deed நகல்)',
      'மாவட்டம் (திண்டுக்கல்), வட்டம், கிராமம் மற்றும் சர்வே எண் / உட்பிரிவு எண்',
      'பழைய பட்டா எண் (இருப்பின்) மற்றும் ஆதார் அட்டை',
      'பட்டா பெயர் மாற்றத்திற்கு வில்லங்கச் சான்றிதழ் (EC) & வாரிசு சான்றிதழ் (தேவையானால்)',
    ],
    enDocuments: [
      'Registered Sale Deed / Title Document copy',
      'District (Dindigul), Taluk, Revenue Village & Survey / Sub-Division Number',
      'Existing Patta Number (if available) & Aadhaar Card',
      'Encumbrance Certificate (EC) & Legal Heir Certificate (for Patta Transfer)',
    ],
    taSteps: [
      'தமிழ்நாடு நில அளவை இணையதளத்தை (eservices.tn.gov.in) திறக்கவும்.',
      '“பட்டா & புலப்படம் / சிட்டா விவரங்களைப் பார்வையிட” என்பதைத் தேர்வு செய்யவும்.',
      'திண்டுக்கல் மாவட்டம், வட்டம், கிராமம் மற்றும் சர்வே / பட்டா எண்ணை உள்ளிட்டு சான்றளிக்கப்பட்ட நகலைப் பதிவிறக்கவும்.',
    ],
    enSteps: [
      'Open the official Tamil Nadu Land Records portal (eservices.tn.gov.in).',
      'Select “View Patta & FMB / Chitta / TSLR Extract” for rural or urban land.',
      'Choose Dindigul District, Taluk, Village, and enter Survey or Patta number to download the verified extract.',
    ],
  },
  {
    id: 'esevai-certificates',
    taTitle: 'வருமானம் / சாதி / இருப்பிடச் சான்றிதழ்கள்',
    enTitle: 'Income / Community / Nativity Certificates',
    taShortTab: 'இ-சேவை சான்றிதழ்',
    enShortTab: 'e-Sevai Certs',
    primaryUrl: 'https://www.tnesevai.tn.gov.in/',
    taPrimaryCta: 'tnesevai.tn.gov.in திறக்கவும்',
    enPrimaryCta: 'Launch tnesevai.tn.gov.in',
    domain: 'tnesevai.tn.gov.in',
    taDocuments: [
      'விண்ணப்பதாரரின் பாஸ்போர்ட் அளவு புகைப்படம் & ஆதார் அட்டை',
      'குடும்ப அட்டை (Smart Ration Card) அல்லது முகவரி ஆதாரம்',
      'சாதிச் சான்றிதழுக்கு: பெற்றோர் / உடன்பிறந்தோர் சாதிச் சான்றிதழ் & பள்ளி மாற்றுச் சான்றிதழ் (TC)',
      'வருமானச் சான்றிதழுக்கு: சம்பளச் சான்று அல்லது சுய உறுதிமொழிப் படிவம் (Self-Declaration)',
      'இருப்பிடச் சான்றிதழுக்கு: குறைந்தபட்சம் 5 ஆண்டுகள் வசிப்பிட ஆதாரம்',
    ],
    enDocuments: [
      'Applicant Passport Photograph & Aadhaar Card',
      'Smart Family / Ration Card or valid Address Proof',
      'For Community Certificate: Parent/Sibling Community Certificate & School TC',
      'For Income Certificate: Salary Slip or signed Self-Declaration Form',
      'For Nativity Certificate: Proof of residence in Tamil Nadu (minimum 5 years)',
    ],
    taSteps: [
      'தமிழ்நாடு இ-சேவை இணையதளம் (tnesevai.tn.gov.in) அல்லது அருகிலுள்ள அரசு இ-சேவை மையத்தை அணுகவும்.',
      'Revenue Department பிரிவில் தேவையான சான்றிதழைத் தேர்ந்தெடுத்து CAN எண்ணுடன் விண்ணப்பிக்கவும்.',
      'ஆவணங்களைப் பதிவேற்றி கட்டணம் செலுத்தியவுடன், விண்ணப்ப எண்ணைக் கொண்டு SMS/ஆன்லைனில் டிஜிட்டல் சான்றிதழைப் பதிவிறக்கவும்.',
    ],
    enSteps: [
      'Visit TN e-Sevai (tnesevai.tn.gov.in) or your nearest Government e-Sevai Kendra.',
      'Register or search your Citizen Access Number (CAN) and select the required Revenue Certificate.',
      'Upload scanned documents, submit the nominal fee, and download the digitally signed certificate upon VAO/RI/Tahsildar approval.',
    ],
  },
  {
    id: 'cm-grievance',
    taTitle: 'முதல்வரின் தனிப்பிரிவு / குறைதீர்ப்பு கண்காணிப்பு',
    enTitle: "Chief Minister's Special Cell / Grievance Tracking",
    taShortTab: 'முதல்வரின் முகவரி',
    enShortTab: 'CM Grievance',
    primaryUrl: 'https://mudhalvarinmugavari.tn.gov.in/',
    taPrimaryCta: 'mudhalvarinmugavari.tn.gov.in திறக்கவும்',
    enPrimaryCta: 'Launch mudhalvarinmugavari.tn.gov.in',
    domain: 'mudhalvarinmugavari.tn.gov.in',
    taDocuments: [
      'செயலில் உள்ள மொபைல் எண் (மனு பதிவு & நிலை SMS பெற)',
      'ஆதார் அட்டை அல்லது குடும்ப அட்டை எண் (அடையாள சரிபார்ப்பிற்கு)',
      'கோரிக்கை தொடர்பான முந்தைய மனு / சான்றிதழ் / புகைப்பட ஆதாரம் (PDF / JPG)',
      'துறை, திண்டுக்கல் மாவட்டம், வட்டம் மற்றும் முழு முகவரி விவரம்',
    ],
    enDocuments: [
      'Active Mobile Number for petition receipt and SMS tracking updates',
      'Aadhaar Card or Smart Ration Card reference for applicant identity',
      'Supporting petition letter, previous reference, or photo evidence (PDF / JPG)',
      'Department name, Dindigul District, Taluk, and complete residential address',
    ],
    taSteps: [
      'முதல்வரின் முகவரி இணையதளத்தை (mudhalvarinmugavari.tn.gov.in) திறக்கவும் அல்லது 1100 கட்டணமில்லா எண்ணை அழைக்கவும்.',
      '“மனு பதிவு செய்க” பிரிவில் கோரிக்கை விவரம் மற்றும் துணை ஆவணங்களைப் பதிவேற்றி சமர்ப்பிக்கவும்.',
      'வழங்கப்படும் மனு எண்ணை (Petition ID) பயன்படுத்தி துறைசார் அதிகாரிகளின் நடவடிக்கை நிலையை நேரடியாகக் கண்காணிக்கவும்.',
    ],
    enSteps: [
      'Open the Mudhalvarin Mugavari portal (mudhalvarinmugavari.tn.gov.in) or dial toll-free helpline 1100.',
      'Select “Submit Grievance”, enter petition details for Dindigul District, and attach supporting documents.',
      'Note your Petition Reference Number to track departmental verification and final resolution status online.',
    ],
  },
  {
    id: 'panchayat-recruitment',
    taTitle: 'கிராம ஊராட்சி & மாவட்ட அரசு வேலைவாய்ப்பு',
    enTitle: 'Village Panchayat & District Recruitment',
    taShortTab: 'மாவட்ட வேலைவாய்ப்பு',
    enShortTab: 'District Jobs',
    primaryUrl: 'https://dindigul.nic.in/notice_category/recruitment/',
    taPrimaryCta: 'dindigul.nic.in வேலைவாய்ப்பு',
    enPrimaryCta: 'dindigul.nic.in Vacancies',
    secondaryUrl: 'https://tnrd.tn.gov.in/',
    taSecondaryCta: 'tnrd.tn.gov.in (ஊரக வளர்ச்சி)',
    enSecondaryCta: 'tnrd.tn.gov.in (Rural Dev)',
    domain: 'dindigul.nic.in · tnrd.tn.gov.in',
    taDocuments: [
      '10-ஆம் வகுப்பு / 12-ஆம் வகுப்பு / பட்டப்படிப்பு கல்வித் தகுதி மதிப்பெண் சான்றிதழ்கள்',
      'டிஜிட்டல் சாதிச் சான்றிதழ் (Community) & இருப்பிடச் சான்றிதழ் (Nativity)',
      'வேலைவாய்ப்பு அலுவலகப் பதிவு அட்டை (Employment Exchange Card) & முன்னுரிமைச் சான்று (இருப்பின்)',
      'ஆதார் அட்டை, பாஸ்போர்ட் அளவு புகைப்படங்கள் மற்றும் சுய முகவரியிட்ட அஞ்சல் உறை (நேரடி விண்ணப்பத்திற்கு)',
    ],
    enDocuments: [
      'SSLC (10th), HSC (12th), Diploma, or Degree Mark Sheets & Certificates',
      'Digital Community Certificate and Nativity / Residence Proof (within block/district)',
      'Valid Employment Exchange Registration Card & Priority Certificate (if applicable)',
      'Aadhaar Card, recent passport photos, and self-addressed envelope (for offline submissions)',
    ],
    taSteps: [
      'dindigul.nic.in வேலைவாய்ப்புப் பிரிவு மற்றும் tnrd.tn.gov.in தளத்தில் அதிகாரப்பூர்வ அறிவிப்பைப் பதிவிறக்கவும்.',
      'வயது வரம்பு, கல்வித் தகுதி, ஊராட்சி ஒன்றிய வரம்பு மற்றும் கடைசித் தேதியைச் சரிபார்க்கவும்.',
      'பூர்த்தி செய்யப்பட்ட விண்ணப்பத்துடன் சுய சான்றொப்பமிட்ட ஆவண நகல்களை இணைத்து குறிப்பிட்ட ஆட்சியரக / ஒன்றிய அலுவலகத்தில் சமர்ப்பிக்கவும்.',
    ],
    enSteps: [
      'Download the official vacancy notification and application form from dindigul.nic.in or tnrd.tn.gov.in.',
      'Verify age limit, educational eligibility, block/village residency norms, and closing date.',
      'Attach self-attested document copies to the completed form and submit online or at the designated Collectorate / Block office before the deadline.',
    ],
  },
];


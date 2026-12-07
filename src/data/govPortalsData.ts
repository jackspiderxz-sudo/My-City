import type {TileTone} from './superAppData';

export type GovPortalIconName =
  | 'landmark'
  | 'shield-check'
  | 'receipt'
  | 'cloud-rain'
  | 'sprout'
  | 'fish'
  | 'book-open'
  | 'graduation-cap'
  | 'heart-pulse'
  | 'building-2'
  | 'trees'
  | 'car'
  | 'wrench'
  | 'droplets'
  | 'zap'
  | 'bus'
  | 'factory'
  | 'briefcase'
  | 'cpu'
  | 'hard-hat'
  | 'hand-heart'
  | 'award'
  | 'users'
  | 'accessibility'
  | 'shopping-bag'
  | 'bell'
  | 'leaf'
  | 'home'
  | 'scale'
  | 'megaphone'
  | 'trophy'
  | 'bar-chart'
  | 'file-check'
  | 'globe'
  | 'train'
  | 'mail'
  | 'sun'
  | 'flame'
  | 'hammer'
  | 'flask'
  | 'utensils'
  | 'tv'
  | 'compass'
  | 'stethoscope'
  | 'mountain'
  | 'ship'
  | 'plane'
  | 'map';

export interface GovPortalItem {
  id: string;
  tier: 'state' | 'central';
  taLabel: string;
  enLabel: string;
  taTitle: string;
  enTitle: string;
  taDesc: string;
  enDesc: string;
  domain: string;
  url: string;
  tone: TileTone;
  iconName: GovPortalIconName;
}

/* ============ SECTION 1: TAMIL NADU STATE GOVERNMENT DEPARTMENTS (36) ============ */
export const GOV_PORTAL_STATE_ITEMS: GovPortalItem[] = [
  {
    id: 'tn-01-public',
    tier: 'state',
    taLabel: 'பொதுத் துறை',
    enLabel: 'Public Dept',
    taTitle: 'தமிழ்நாடு அரசு பொதுத் துறை',
    enTitle: 'Public Department, Government of Tamil Nadu',
    taDesc:
      'மாநில நிர்வாக ஒருங்கிணைப்பு, அரசு விருதுகள், பொதுத் தேர்தல்கள், முன்னாள் படைவீரர் நலன் & முக்கிய அரசாணைகள்.',
    enDesc:
      'State executive coordination, protocol, state awards, elections, ex-servicemen welfare, and key Secretariat orders.',
    domain: 'tn.gov.in/department/24',
    url: 'https://www.tn.gov.in/department/24',
    tone: 'navy',
    iconName: 'landmark',
  },
  {
    id: 'tn-02-home',
    tier: 'state',
    taLabel: 'உள்துறை & காவல்',
    enLabel: 'Home, Prohibition & Excise',
    taTitle: 'உள்துறை, மதுவிலக்கு & ஆயத்தீர்வைத் துறை',
    enTitle: 'Home, Prohibition & Excise Department (TN Police)',
    taDesc:
      'தமிழ்நாடு காவல் துறை இணையவழிப் புகார், CSR/FIR நிலை, சட்டம்-ஒழுங்கு, தீயணைப்பு & சிறைத்துறைச் சேவைகள்.',
    enDesc:
      'Tamil Nadu Police online citizen services, FIR/CSR status, law & order, fire & rescue, and prison administration.',
    domain: 'eservices.tnpolice.gov.in',
    url: 'https://eservices.tnpolice.gov.in/',
    tone: 'crimson',
    iconName: 'shield-check',
  },
  {
    id: 'tn-03-finance',
    tier: 'state',
    taLabel: 'நிதித் துறை',
    enLabel: 'Finance Dept',
    taTitle: 'தமிழ்நாடு அரசு நிதித் துறை (பட்ஜெட்)',
    enTitle: 'Finance Department, Government of Tamil Nadu',
    taDesc:
      'மாநில நிதிநிலை அறிக்கை (Budget), கருவூலம், ஓய்வூதியம், நிதி ஒதுக்கீடு & தணிக்கை விவரங்கள்.',
    enDesc:
      'Tamil Nadu State Budget documents, treasury finance, fiscal policy, pension administration, and expenditure reports.',
    domain: 'tnbudget.tn.gov.in',
    url: 'https://www.tnbudget.tn.gov.in/',
    tone: 'gold',
    iconName: 'receipt',
  },
  {
    id: 'tn-04-revenue',
    tier: 'state',
    taLabel: 'வருவாய் & பேரிடர்',
    enLabel: 'Revenue & Disaster Mgmt',
    taTitle: 'வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை',
    enTitle: 'Revenue & Disaster Management Department (CRA)',
    taDesc:
      'நில அளவை, பட்டா, வட்டாட்சியர் நிர்வாகம், பருவமழை முன்னெச்சரிக்கை & பேரிடர் நிவாரணப் பணிகள்.',
    enDesc:
      'Land administration, Taluk revenue services, disaster preparedness, monsoon alerts, and relief management.',
    domain: 'cra.tn.gov.in',
    url: 'https://cra.tn.gov.in/',
    tone: 'maroon',
    iconName: 'cloud-rain',
  },
  {
    id: 'tn-05-agri',
    tier: 'state',
    taLabel: 'வேளாண்மைத் துறை',
    enLabel: 'Agriculture & Farmers Welfare',
    taTitle: 'வேளாண்மை மற்றும் உழவர் நலத்துறை (AGRISNET)',
    enTitle: 'Agriculture & Farmers Welfare Department',
    taDesc:
      'உழவர் மானியங்கள், சொட்டு நீர்ப்பாசனம், பயிர்க் காப்பீடு, விதை இருப்பு & வேளாண் பொறியியல் சேவைகள்.',
    enDesc:
      'Farmer subsidies, micro-irrigation, crop insurance, horticulture, seed availability, and agricultural engineering.',
    domain: 'tnagrisnet.tn.gov.in',
    url: 'https://www.tnagrisnet.tn.gov.in/',
    tone: 'emerald',
    iconName: 'sprout',
  },
  {
    id: 'tn-06-ahd',
    tier: 'state',
    taLabel: 'கால்நடை & மீன்வளம்',
    enLabel: 'Animal Husbandry & Fisheries',
    taTitle: 'கால்நடை பராமரிப்பு, பால்வளம் & மீன்வளத் துறை',
    enTitle: 'Animal Husbandry, Dairying & Fisheries Department',
    taDesc:
      'கால்நடை மருத்துவமனைகள், ஆவின் பால்வளம், கால்நடைக் காப்பீடு & மீன்வள நலத் திட்டங்கள்.',
    enDesc:
      'Veterinary hospitals, livestock immunization, dairy cooperative schemes, poultry, and fisheries development.',
    domain: 'tnahd.tn.gov.in',
    url: 'https://www.tnahd.tn.gov.in/',
    tone: 'teal',
    iconName: 'fish',
  },
  {
    id: 'tn-07-school',
    tier: 'state',
    taLabel: 'பள்ளிக் கல்வி',
    enLabel: 'School Education',
    taTitle: 'தமிழ்நாடு பள்ளிக் கல்வித் துறை',
    enTitle: 'School Education Department (TN Schools)',
    taDesc:
      'அரசு & உதவிபெறும் பள்ளிகள், EMIS மாணவர் பதிவு, பாடநூல்கள் & கல்வி உதவித்தொகை அறிவிப்புகள்.',
    enDesc:
      'Government & aided schools, EMIS portal, textbooks, board examinations, and student welfare schemes.',
    domain: 'tnschools.gov.in',
    url: 'https://tnschools.gov.in/',
    tone: 'indigo',
    iconName: 'book-open',
  },
  {
    id: 'tn-08-higher',
    tier: 'state',
    taLabel: 'உயர்கல்வித் துறை',
    enLabel: 'Higher Education',
    taTitle: 'உயர்கல்வித் துறை & கல்லூரிக் கல்வி இயக்ககம்',
    enTitle: 'Higher Education Department (TNDCE)',
    taDesc:
      'அரசு கலை மற்றும் அறிவியல் கல்லூரிகள், பொறியியல், பல்கலைக்கழகங்கள் & புதுமைப் பெண் / தமிழ்ப் புதல்வன் திட்டங்கள்.',
    enDesc:
      'Collegiate education, Arts & Science colleges, universities, admissions, and higher education scholarships.',
    domain: 'tndce.tn.gov.in',
    url: 'https://www.tndce.tn.gov.in/',
    tone: 'navy',
    iconName: 'graduation-cap',
  },
  {
    id: 'tn-09-health',
    tier: 'state',
    taLabel: 'மருத்துவம் & நல்வாழ்வு',
    enLabel: 'Health & Family Welfare',
    taTitle: 'மருத்துவம் மற்றும் மக்கள் நல்வாழ்வுத் துறை',
    enTitle: 'Health & Family Welfare Department',
    taDesc:
      'அரசு மருத்துவக் கல்லூரி மருத்துவமனைகள், ஆரம்ப சுகாதார நிலையங்கள், மக்களைத் தேடி மருத்துவம் & காப்பீடு.',
    enDesc:
      'Government medical colleges, PHCs, maternal care, Makkalai Thedi Maruthuvam, and public health programmes.',
    domain: 'tnhealth.tn.gov.in',
    url: 'https://tnhealth.tn.gov.in/',
    tone: 'crimson',
    iconName: 'heart-pulse',
  },
  {
    id: 'tn-10-municipal',
    tier: 'state',
    taLabel: 'நகராட்சி நிர்வாகம்',
    enLabel: 'Municipal Admin & Water',
    taTitle: 'நகராட்சி நிர்வாகம் மற்றும் குடிநீர் வழங்கல் துறை',
    enTitle: 'Municipal Administration & Water Supply',
    taDesc:
      'மாநகராட்சி & நகராட்சிகளுக்கான சொத்து வரி, குடிநீர் இணைப்பு, பாதாளச் சாக்கடை & கட்டிட அனுமதி.',
    enDesc:
      'Property tax, drinking water supply, urban sanitation, birth/death records, and town municipal e-services.',
    domain: 'tnurbantree.tn.gov.in',
    url: 'https://tnurbantree.tn.gov.in/',
    tone: 'slate',
    iconName: 'building-2',
  },
  {
    id: 'tn-11-rural',
    tier: 'state',
    taLabel: 'ஊரக வளர்ச்சி (TNRD)',
    enLabel: 'Rural Development & PR',
    taTitle: 'ஊரக வளர்ச்சி மற்றும் ஊராட்சித் துறை',
    enTitle: 'Rural Development & Panchayat Raj (TNRD)',
    taDesc:
      'கிராம ஊராட்சிகள், 14 ஊராட்சி ஒன்றியங்கள், 100 நாள் வேலைத் திட்டம் & கிராமப்புற வீட்டுவசதிப் பணிகள்.',
    enDesc:
      'Village Panchayats, Block development, MGNREGA works, rural roads, and rural housing programmes.',
    domain: 'tnrd.tn.gov.in',
    url: 'https://tnrd.tn.gov.in/',
    tone: 'emerald',
    iconName: 'trees',
  },
  {
    id: 'tn-12-highways',
    tier: 'state',
    taLabel: 'நெடுஞ்சாலைத் துறை',
    enLabel: 'Highways & Minor Ports',
    taTitle: 'நெடுஞ்சாலைகள் மற்றும் சிறு துறைமுகங்கள் துறை',
    enTitle: 'Highways & Minor Ports Department',
    taDesc:
      'மாநில நெடுஞ்சாலைகள், மேம்பாலங்கள், சாலைப் பராமரிப்புப் பணிகள் & சிறு துறைமுக மேம்பாடு.',
    enDesc:
      'State highways construction, bridges, road safety infrastructure, maintenance tenders, and minor ports.',
    domain: 'tnhighways.tn.gov.in',
    url: 'https://tnhighways.tn.gov.in/',
    tone: 'amber',
    iconName: 'car',
  },
  {
    id: 'tn-13-pwd',
    tier: 'state',
    taLabel: 'பொதுப்பணித் துறை',
    enLabel: 'Public Works Dept (PWD)',
    taTitle: 'தமிழ்நாடு பொதுப்பணித் துறை (PWD)',
    enTitle: 'Public Works Department (TN PWD)',
    taDesc:
      'அரசு கட்டிடங்கள், மருத்துவமனை & கல்லூரிக் கட்டுமானம், ஒப்பந்தப் புள்ளிகள் & பராமரிப்புப் பணிகள்.',
    enDesc:
      'Government buildings construction, institutional infrastructure, engineering standards, and contractor registration.',
    domain: 'tnpwd.gov.in',
    url: 'https://tnpwd.gov.in/',
    tone: 'slate',
    iconName: 'wrench',
  },
  {
    id: 'tn-14-wrd',
    tier: 'state',
    taLabel: 'நீர்வளத் துறை',
    enLabel: 'Water Resources Dept',
    taTitle: 'நீர்வளத் துறை (அணைகள் & பாசனம்)',
    enTitle: 'Water Resources Department (TN WRD)',
    taDesc:
      'அணைகளின் நீர்மட்டம், ஏரிகள் தூர்வாருதல், பாசனக் கால்வாய்கள் & நிலத்தடி நீர் மேலாண்மை.',
    enDesc:
      'Reservoir storage status, irrigation canals, tank restoration, river basin management, and groundwater tracking.',
    domain: 'wrd.tn.gov.in',
    url: 'https://www.wrd.tn.gov.in/',
    tone: 'teal',
    iconName: 'droplets',
  },
  {
    id: 'tn-15-energy',
    tier: 'state',
    taLabel: 'எரிசக்தி / TNEB',
    enLabel: 'Energy / TANGEDCO',
    taTitle: 'எரிசக்தித் துறை & TANGEDCO மின்சார வாரியம்',
    enTitle: 'Energy Department & TANGEDCO',
    taDesc:
      'மின் கட்டணம் செலுத்தல், புதிய மின் இணைப்பு, விவசாய மின் இணைப்பு & சூரிய சக்தித் திட்டங்கள்.',
    enDesc:
      'Online electricity billing, new service connections, agricultural power supply, and renewable power distribution.',
    domain: 'tangedco.org',
    url: 'https://www.tangedco.org/',
    tone: 'gold',
    iconName: 'zap',
  },
  {
    id: 'tn-16-transport',
    tier: 'state',
    taLabel: 'போக்குவரத்துத் துறை',
    enLabel: 'Transport Dept',
    taTitle: 'தமிழ்நாடு போக்குவரத்துத் துறை (TNSTA)',
    enTitle: 'Transport Department (TNSTA)',
    taDesc:
      'வட்டாரப் போக்குவரத்து (RTO TN-57), அரசுப் பேருந்துகள், வாகன வரி & ஓட்டுநர் உரிம வழிகாட்டிகள்.',
    enDesc:
      'State Transport Authority, RTO regulations, public bus corporations, vehicle permits, and road safety.',
    domain: 'tnsta.gov.in',
    url: 'https://tnsta.gov.in/',
    tone: 'amber',
    iconName: 'bus',
  },
  {
    id: 'tn-17-industries',
    tier: 'state',
    taLabel: 'தொழில்துறை (Guidance)',
    enLabel: 'Industries & Guidance TN',
    taTitle: 'தொழில், முதலீட்டு ஊக்குவிப்பு & வர்த்தகத் துறை',
    enTitle: 'Industries, Investment Promotion & Guidance TN',
    taDesc:
      'ஒற்றைச் சாளர முதலீட்டு அனுமதி, SIPCOT தொழிற்பூங்காக்கள் & தமிழ்நாடு தொழில் முதலீட்டு வழிகாட்டி.',
    enDesc:
      'Single Window Portal for industrial clearances, SIPCOT parks, export promotion, and investor facilitation.',
    domain: 'investingintamilnadu.com',
    url: 'https://investingintamilnadu.com/',
    tone: 'navy',
    iconName: 'factory',
  },
  {
    id: 'tn-18-msme',
    tier: 'state',
    taLabel: 'குறு, சிறு தொழில்',
    enLabel: 'MSME Dept',
    taTitle: 'குறு, சிறு மற்றும் நடுத்தரத் தொழில் நிறுவனங்கள் துறை',
    enTitle: 'Micro, Small & Medium Enterprises (MSME) Dept',
    taDesc:
      'NEEDS, UYEGP & அண்ணல் அம்பேத்கர் தொழில் முன்னோடிகள் மானியக் கடன் மற்றும் SIDCO தொழிற்பேட்டைகள்.',
    enDesc:
      'UYEGP, NEEDS & entrepreneurship subsidy schemes, DIC Dindigul support, and SIDCO industrial estates.',
    domain: 'msmeonline.tn.gov.in',
    url: 'https://msmeonline.tn.gov.in/',
    tone: 'indigo',
    iconName: 'briefcase',
  },
  {
    id: 'tn-19-it',
    tier: 'state',
    taLabel: 'தகவல் தொழில்நுட்பம்',
    enLabel: 'IT & Digital Services',
    taTitle: 'தகவல் தொழில்நுட்பவியல் & டிஜிட்டல் சேவைகள் துறை',
    enTitle: 'Information Technology & Digital Services Dept',
    taDesc:
      'TNeGA மின்-ஆளுமை, இ-சேவை மையங்கள், ELCOT தகவல் தொழில்நுட்பப் பூங்காக்கள் & TANFINET இணைய இணைப்பு.',
    enDesc:
      'TNeGA digital governance, e-Sevai infrastructure, ELCOT IT parks, Tamil Virtual Academy, and BharatNet.',
    domain: 'it.tn.gov.in',
    url: 'https://it.tn.gov.in/',
    tone: 'teal',
    iconName: 'cpu',
  },
  {
    id: 'tn-20-labour',
    tier: 'state',
    taLabel: 'தொழிலாளர் & திறன்',
    enLabel: 'Labour & Skill Dev',
    taTitle: 'தொழிலாளர் நலன் மற்றும் திறன் மேம்பாட்டுத் துறை',
    enTitle: 'Labour Welfare & Skill Development Department',
    taDesc:
      'அமைப்புசாரா தொழிலாளர் நல வாரிய அட்டை, நான் முதல்வன் திறன் பயிற்சி & தொழிற்சாலைப் பாதுகாப்பு.',
    enDesc:
      'Unorganised Workers Welfare Boards, industrial safety, employment exchanges, and Naan Mudhalvan skills.',
    domain: 'labour.tn.gov.in',
    url: 'https://labour.tn.gov.in/',
    tone: 'amber',
    iconName: 'hard-hat',
  },
  {
    id: 'tn-21-social',
    tier: 'state',
    taLabel: 'சமூக நலன் & மகளிர்',
    enLabel: 'Social Welfare & Women',
    taTitle: 'சமூக நலன் மற்றும் மகளிர் உரிமைத் துறை',
    enTitle: 'Social Welfare & Women Empowerment Department',
    taDesc:
      'கலைஞர் மகளிர் உரிமைத் திட்டம், புதுமைப் பெண், சத்துணவு, குழந்தைகள் பாதுகாப்பு & மூத்த குடிமக்கள் நலன்.',
    enDesc:
      'Women empowerment schemes, noon meal programme, marriage assistance, child protection, and senior citizen care.',
    domain: 'tnsocialwelfare.tn.gov.in',
    url: 'https://www.tnsocialwelfare.tn.gov.in/',
    tone: 'maroon',
    iconName: 'hand-heart',
  },
  {
    id: 'tn-22-tahdco',
    tier: 'state',
    taLabel: 'ஆதிதிராவிடர் / TAHDCO',
    enLabel: 'Adi Dravidar & TAHDCO',
    taTitle: 'ஆதிதிராவிடர் மற்றும் பழங்குடியினர் நலத்துறை (TAHDCO)',
    enTitle: 'Adi Dravidar & Tribal Welfare (TAHDCO)',
    taDesc:
      'TAHDCO தொழில்முனைவோர் மானியக் கடன், மாணவர் விடுதிகள், கல்வி உதவித்தொகை & திறன் மேம்பாட்டுப் பயிற்சிகள்.',
    enDesc:
      'TAHDCO economic development loans, land purchase schemes, student hostels, and competitive exam coaching.',
    domain: 'tahdco.com',
    url: 'https://tahdco.com/',
    tone: 'indigo',
    iconName: 'award',
  },
  {
    id: 'tn-23-bcmbc',
    tier: 'state',
    taLabel: 'பிற்படுத்தப்பட்டோர் நலன்',
    enLabel: 'BC, MBC & Minorities',
    taTitle: 'பிற்படுத்தப்பட்டோர், மிகப்பிற்படுத்தப்பட்டோர் & சிறுபான்மையினர் நலன்',
    enTitle: 'BC, MBC & Minorities Welfare Department',
    taDesc:
      'கல்வி உதவித்தொகைகள், மாணவர் விடுதிகள், விலையில்லா தையல் இயந்திரம் & சிறுபான்மையினர் நலக் கடன்கள்.',
    enDesc:
      'Post-matric scholarships, student hostels, free toolkits, and economic upliftment loans for BC/MBC/Minorities.',
    domain: 'bcmbcmw.tn.gov.in',
    url: 'https://bcmbcmw.tn.gov.in/',
    tone: 'navy',
    iconName: 'users',
  },
  {
    id: 'tn-24-diffabled',
    tier: 'state',
    taLabel: 'மாற்றுத்திறனாளிகள் நலன்',
    enLabel: 'Differently Abled Welfare',
    taTitle: 'மாற்றுத்திறனாளிகள் நலத்துறை (TN SCD)',
    enTitle: 'Welfare of Differently Abled Persons Dept',
    taDesc:
      'UDID அடையாள அட்டை, பராமரிப்பு உதவித்தொகை, இணைப்புச் சக்கர வாகனங்கள் & மறுவாழ்வுத் திட்டங்கள்.',
    enDesc:
      'UDID disability ID cards, monthly maintenance allowance, assistive devices, retrofitted scooters, and rehab.',
    domain: 'scd.tn.gov.in',
    url: 'https://www.scd.tn.gov.in/',
    tone: 'teal',
    iconName: 'accessibility',
  },
  {
    id: 'tn-25-pds',
    tier: 'state',
    taLabel: 'கூட்டுறவு & உணவு (PDS)',
    enLabel: 'Co-operation, Food & PDS',
    taTitle: 'கூட்டுறவு, உணவு மற்றும் நுகர்வோர் பாதுகாப்புத் துறை',
    enTitle: 'Co-operation, Food & Consumer Protection (TNPDS)',
    taDesc:
      'ஸ்மார்ட் குடும்ப அட்டை (Ration Card), நியாய விலைக் கடைகள், கூட்டுறவு வங்கிகள் & நுகர்வோர் பாதுகாப்பு.',
    enDesc:
      'Smart Ration Card (TNPDS), Fair Price Shops, cooperative credit societies, and consumer rights protection.',
    domain: 'tnpds.gov.in',
    url: 'https://www.tnpds.gov.in/',
    tone: 'emerald',
    iconName: 'shopping-bag',
  },
  {
    id: 'tn-26-ctd',
    tier: 'state',
    taLabel: 'வணிகவரி & பதிவு',
    enLabel: 'Commercial Taxes & Reg',
    taTitle: 'வணிகவரி மற்றும் பதிவுத் துறை (TN CTD)',
    enTitle: 'Commercial Taxes & Registration Department',
    taDesc:
      'மாநில GST சேவைகள், வணிகவரி செலுத்தல், வில்லங்கச் சான்றிதழ் & பத்திரப் பதிவுத் துறை சேவைகள்.',
    enDesc:
      'State GST administration, commercial tax e-services, taxpayer verification, and document registration.',
    domain: 'ctd.tn.gov.in',
    url: 'https://ctd.tn.gov.in/',
    tone: 'gold',
    iconName: 'receipt',
  },
  {
    id: 'tn-27-hrce',
    tier: 'state',
    taLabel: 'சுற்றுலா & அறநிலையம்',
    enLabel: 'Tourism, Culture & HR&CE',
    taTitle: 'சுற்றுலா, பண்பாடு மற்றும் அறநிலையத் துறை (HR&CE)',
    enTitle: 'Tourism, Culture & Religious Endowments (HR&CE)',
    taDesc:
      'பழனி அருள்மிகு தண்டாயுதபாணி சுவாமி திருக்கோயில் தரிசன முன்பதிவு, திருக்கோயில் சேவைகள் & தமிழ்நாடு சுற்றுலா.',
    enDesc:
      'Palani & Tamil Nadu temple darshan booking, HR&CE temple administration, heritage conservation, and tourism.',
    domain: 'hrce.tn.gov.in',
    url: 'https://hrce.tn.gov.in/',
    tone: 'maroon',
    iconName: 'bell',
  },
  {
    id: 'tn-28-forests',
    tier: 'state',
    taLabel: 'சுற்றுச்சூழல் & வனம்',
    enLabel: 'Environment & Forests',
    taTitle: 'சுற்றுச்சூழல், காலநிலை மாற்றம் மற்றும் வனத்துறை',
    enTitle: 'Environment, Climate Change & Forests Dept',
    taDesc:
      'கொடைக்கானல் வனவிலங்கு சரணாலயம், சிறுமலை காடுகள், சூழல் சுற்றுலா & பசுமைத் தமிழ்நாடு இயக்கம்.',
    enDesc:
      'Kodaikanal Wildlife Sanctuary, Sirumalai reserve forests, eco-tourism passes, and Green Tamil Nadu Mission.',
    domain: 'forests.tn.gov.in',
    url: 'https://www.forests.tn.gov.in/',
    tone: 'emerald',
    iconName: 'leaf',
  },
  {
    id: 'tn-29-housing',
    tier: 'state',
    taLabel: 'வீட்டுவசதி & நகர்ப்புறம்',
    enLabel: 'Housing & Urban Dev',
    taTitle: 'வீட்டுவசதி மற்றும் நகர்ப்புற வளர்ச்சித் துறை (TNHB)',
    enTitle: 'Housing & Urban Development Department (TNHB)',
    taDesc:
      'தமிழ்நாடு வீட்டுவசதி வாரியக் குடியிருப்புகள், DTCP மனை அங்கீகாரம் & நகர்ப்புற வாழ்விட மேம்பாடு.',
    enDesc:
      'Tamil Nadu Housing Board (TNHB) allotments, DTCP layout approvals, and urban habitat development schemes.',
    domain: 'tnhb.tn.gov.in',
    url: 'https://tnhb.tn.gov.in/',
    tone: 'slate',
    iconName: 'home',
  },
  {
    id: 'tn-30-law',
    tier: 'state',
    taLabel: 'சட்டத் துறை',
    enLabel: 'Law Dept',
    taTitle: 'தமிழ்நாடு அரசு சட்டத் துறை',
    enTitle: 'Law Department, Government of Tamil Nadu',
    taDesc:
      'தமிழ்நாடு சட்டங்கள், விதிகள், சட்டக் கல்லூரிகள் & இலவச சட்ட உதவி அமைப்புத் தகவல்கள்.',
    enDesc:
      'Tamil Nadu State Acts, statutory rules, legal drafting, government law colleges, and legal aid framework.',
    domain: 'law.tn.gov.in',
    url: 'https://www.law.tn.gov.in/',
    tone: 'navy',
    iconName: 'scale',
  },
  {
    id: 'tn-31-dipr',
    tier: 'state',
    taLabel: 'தமிழ் வளர்ச்சி & செய்தி',
    enLabel: 'Tamil Dev & DIPR',
    taTitle: 'தமிழ் வளர்ச்சி மற்றும் செய்தி மக்கள் தொடர்புத் துறை',
    enTitle: 'Tamil Development & Information (DIPR)',
    taDesc:
      'அரசு அதிகாரப்பூர்வ செய்தி வெளியீடுகள், தமிழரசு இதழ், நினைவு மண்டபங்கள் & தமிழ் வளர்ச்சி விருதுகள்.',
    enDesc:
      'Official Tamil Nadu Government press releases, Tamilarasu magazine, memorials, and Tamil language awards.',
    domain: 'dipr.tn.gov.in',
    url: 'https://dipr.tn.gov.in/',
    tone: 'crimson',
    iconName: 'megaphone',
  },
  {
    id: 'tn-32-sports',
    tier: 'state',
    taLabel: 'இளைஞர் & விளையாட்டு',
    enLabel: 'Youth Welfare & Sports',
    taTitle: 'இளைஞர் நலன் மற்றும் விளையாட்டு மேம்பாட்டுத் துறை (SDAT)',
    enTitle: 'Youth Welfare & Sports Development (SDAT)',
    taDesc:
      'முதலமைச்சர் கோப்பைப் போட்டிகள், திண்டுக்கல் மாவட்ட விளையாட்டரங்கம், விளையாட்டு விடுதிகள் & ஊக்கத்தொகை.',
    enDesc:
      'Chief Minister’s Trophy tournaments, district stadiums, sports hostels, and athlete scholarships.',
    domain: 'sdat.tn.gov.in',
    url: 'https://www.sdat.tn.gov.in/',
    tone: 'amber',
    iconName: 'trophy',
  },
  {
    id: 'tn-33-handlooms',
    tier: 'state',
    taLabel: 'கைத்தறி & துணிநூல்',
    enLabel: 'Handlooms & Textiles',
    taTitle: 'கைத்தறி, கைத்திறன், துணிநூல் மற்றும் கதர்த் துறை',
    enTitle: 'Handlooms, Handicrafts, Textiles & Khadi Dept',
    taDesc:
      'நெசவாளர் நலத் திட்டங்கள், கோ-ஆப்டெக்ஸ், நூற்பாலைகள் (திண்டுக்கல் ஜவுளித் தொழில்) & கைவினைஞர் ஆதரவு.',
    enDesc:
      'Weaver welfare schemes, Co-optex, spinning mill textile policy (key to Dindigul), and khadi crafts.',
    domain: 'tn.gov.in/department/15',
    url: 'https://www.tn.gov.in/department/15',
    tone: 'maroon',
    iconName: 'award',
  },
  {
    id: 'tn-34-planning',
    tier: 'state',
    taLabel: 'திட்டம் & வளர்ச்சி',
    enLabel: 'Planning & Development',
    taTitle: 'திட்டம், வளர்ச்சி மற்றும் மாநிலத் திட்டக் குழு (SPC)',
    enTitle: 'Planning, Development & State Planning Commission',
    taDesc:
      'தமிழ்நாடு தொலைநோக்கு வளர்ச்சித் திட்டங்கள், மாவட்ட மனிதவள வளர்ச்சி அறிக்கைகள் & புள்ளிவிவர ஆய்வுகள்.',
    enDesc:
      'State Planning Commission policy reports, district development indicators, and sustainable growth evaluation.',
    domain: 'spc.tn.gov.in',
    url: 'https://www.spc.tn.gov.in/',
    tone: 'teal',
    iconName: 'bar-chart',
  },
  {
    id: 'tn-35-spi',
    tier: 'state',
    taLabel: 'சிறப்புத் திட்டச் செயலாக்கம்',
    enLabel: 'Special Programme Impl',
    taTitle: 'சிறப்புத் திட்டச் செயலாக்கத் துறை (SPI)',
    enTitle: 'Special Programme Implementation Department',
    taDesc:
      'மகளிர் உரிமை, முதல்வரின் காலை உணவுத் திட்டம், மக்களுடன் முதல்வர் & உங்களைத் தேடி உங்கள் ஊரில் கண்காணிப்பு.',
    enDesc:
      'Monitoring flagship schemes: Chief Minister’s Breakfast Scheme, Makkaludan Mudhalvar & Ungalai Thedi.',
    domain: 'tn.gov.in/department/35',
    url: 'https://www.tn.gov.in/department/35',
    tone: 'gold',
    iconName: 'file-check',
  },
  {
    id: 'tn-36-tnpsc',
    tier: 'state',
    taLabel: 'மனிதவளம் / TNPSC',
    enLabel: 'Human Resources / TNPSC',
    taTitle: 'மனிதவள மேலாண்மை & தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம்',
    enTitle: 'Human Resources Management & TNPSC',
    taDesc:
      'TNPSC குரூப் 1, 2, 4 தேர்வு அறிவிப்புகள், ஒருமுறைப் பதிவு (OTR), ஹால் டிக்கெட் & தேர்வு முடிவுகள்.',
    enDesc:
      'TNPSC Group I/II/IV recruitment notifications, One-Time Registration (OTR), hall tickets, and results.',
    domain: 'tnpsc.gov.in',
    url: 'https://www.tnpsc.gov.in/',
    tone: 'indigo',
    iconName: 'graduation-cap',
  },
];

/* ============ SECTION 2: CENTRAL / UNION MINISTRIES OF INDIA (52) ============ */
export const GOV_PORTAL_CENTRAL_ITEMS: GovPortalItem[] = [
  {
    id: 'in-37-pmo',
    tier: 'central',
    taLabel: 'பிரதமர் அலுவலகம்',
    enLabel: 'PMO & Personnel',
    taTitle: 'பிரதமர் அலுவலகம் & பணியாளர் நலன் (PMO)',
    enTitle: 'Prime Minister’s Office & Personnel (PMO India)',
    taDesc:
      'பிரதமர் அலுவலக அறிவிப்புகள், PM-CARES, தேசிய நிவாரண நிதி & குடிமக்கள் நேரடித் தொடர்புத் தளம்.',
    enDesc:
      'Official Prime Minister’s Office portal for national updates, cabinet decisions, PMNRF, and citizen write-ins.',
    domain: 'pmindia.gov.in',
    url: 'https://www.pmindia.gov.in/',
    tone: 'navy',
    iconName: 'landmark',
  },
  {
    id: 'in-38-mha',
    tier: 'central',
    taLabel: 'மத்திய உள்துறை',
    enLabel: 'Home Affairs',
    taTitle: 'மத்திய உள்துறை அமைச்சகம் (MHA)',
    enTitle: 'Ministry of Home Affairs (MHA)',
    taDesc:
      'உள்நாட்டுப் பாதுகாப்பு, பேரிடர் மேலாண்மை, மக்கள்தொகை கணக்கெடுப்பு (Census) & குடியுரிமை சேவைகள்.',
    enDesc:
      'Internal security, national disaster management, Census of India, police modernization, and FCRA/citizenship.',
    domain: 'mha.gov.in',
    url: 'https://www.mha.gov.in/',
    tone: 'crimson',
    iconName: 'shield-check',
  },
  {
    id: 'in-39-mod',
    tier: 'central',
    taLabel: 'பாதுகாப்பு அமைச்சகம்',
    enLabel: 'Defence',
    taTitle: 'இந்தியப் பாதுகாப்பு அமைச்சகம் (MoD)',
    enTitle: 'Ministry of Defence, Government of India',
    taDesc:
      'இந்திய இராணுவம், கடற்படை, விமானப்படை, முன்னாள் படைவீரர் நலன் (DESW) & பாதுகாப்புத் தொழில் வாய்ப்புகள்.',
    enDesc:
      'Indian Armed Forces, Defence Research (DRDO), Ex-Servicemen Welfare, and defence production initiatives.',
    domain: 'mod.gov.in',
    url: 'https://www.mod.gov.in/',
    tone: 'maroon',
    iconName: 'award',
  },
  {
    id: 'in-40-mea',
    tier: 'central',
    taLabel: 'வெளியுறவுத் துறை',
    enLabel: 'External Affairs',
    taTitle: 'மத்திய வெளியுறவு அமைச்சகம் (MEA)',
    enTitle: 'Ministry of External Affairs (MEA)',
    taDesc:
      'பாஸ்போர்ட் சேவை, வெளிநாடு வாழ் இந்தியர் உதவி (MADAD), இந்தியத் தூதரகங்கள் & தூதரக ஆவணச் சான்றொப்பம்.',
    enDesc:
      'Passport services, Indian Missions abroad, NRI consular assistance (MADAD), and apostille attestation.',
    domain: 'mea.gov.in',
    url: 'https://www.mea.gov.in/',
    tone: 'indigo',
    iconName: 'globe',
  },
  {
    id: 'in-41-finance',
    tier: 'central',
    taLabel: 'மத்திய நிதி',
    enLabel: 'Finance',
    taTitle: 'மத்திய நிதி அமைச்சகம் (FinMin)',
    enTitle: 'Ministry of Finance, Government of India',
    taDesc:
      'மத்திய பட்ஜெட், வருமான வரி, GST, பொதுத்துறை வங்கிகள், காப்பீடு & சிறு சேமிப்புத் திட்டங்கள்.',
    enDesc:
      'Union Budget, Direct & Indirect Taxes (CBDT/CBIC), Financial Services, public banking, and economic surveys.',
    domain: 'finmin.nic.in',
    url: 'https://finmin.nic.in/',
    tone: 'gold',
    iconName: 'receipt',
  },
  {
    id: 'in-42-agri',
    tier: 'central',
    taLabel: 'மத்திய வேளாண்மை',
    enLabel: 'Agriculture & Farmers',
    taTitle: 'மத்திய வேளாண்மை & உழவர் நல அமைச்சகம்',
    enTitle: 'Ministry of Agriculture & Farmers Welfare',
    taDesc:
      'PM-KISAN, பிரதமர் பயிர்க் காப்பீட்டுத் திட்டம் (PMFBY), மண்வள அட்டை & e-NAM வேளாண் சந்தை.',
    enDesc:
      'PM-KISAN Samman Nidhi, PMFBY crop insurance, Soil Health Cards, e-NAM national agri-market, and MSP.',
    domain: 'agriwelfare.gov.in',
    url: 'https://agriwelfare.gov.in/',
    tone: 'emerald',
    iconName: 'sprout',
  },
  {
    id: 'in-43-edu',
    tier: 'central',
    taLabel: 'மத்திய கல்வி',
    enLabel: 'Education',
    taTitle: 'மத்திய கல்வி அமைச்சகம் (MoE)',
    enTitle: 'Ministry of Education, Government of India',
    taDesc:
      'பள்ளி & உயர்கல்வித் திட்டங்கள், SWAYAM ஆன்லைன் கல்வி, AICTE, UGC & தேசிய உதவித்தொகைகள்.',
    enDesc:
      'School & Higher Education policy, SWAYAM MOOCs, Samagra Shiksha, NIRF rankings, and central universities.',
    domain: 'education.gov.in',
    url: 'https://www.education.gov.in/',
    tone: 'indigo',
    iconName: 'graduation-cap',
  },
  {
    id: 'in-44-health',
    tier: 'central',
    taLabel: 'மத்திய சுகாதாரம்',
    enLabel: 'Health & Family Welfare',
    taTitle: 'மத்திய சுகாதாரம் & குடும்ப நல அமைச்சகம் (MoHFW)',
    enTitle: 'Ministry of Health & Family Welfare (MoHFW)',
    taDesc:
      'ஆயுஷ்மான் பாரத், தேசிய சுகாதார இயக்கம் (NHM), தடுப்பூசித் திட்டங்கள் & AIIMS மருத்துவச் சேவைகள்.',
    enDesc:
      'Ayushman Bharat, National Health Mission, immunization guidelines, eSanjeevani telemedicine, and AIIMS.',
    domain: 'mohfw.gov.in',
    url: 'https://www.mohfw.gov.in/',
    tone: 'crimson',
    iconName: 'heart-pulse',
  },
  {
    id: 'in-45-railways',
    tier: 'central',
    taLabel: 'இந்திய இரயில்வே',
    enLabel: 'Railways',
    taTitle: 'மத்திய இரயில்வே அமைச்சகம் (Indian Railways)',
    enTitle: 'Ministry of Railways (Indian Railways)',
    taDesc:
      'தெற்கு இரயில்வே, திண்டுக்கல் சந்திப்பு (DG), சரக்குப் போக்குவரத்து, பயணிகள் சேவை & ரயில்வே தேர்வு வாரியம் (RRB).',
    enDesc:
      'Indian Railways network, Southern Railway, passenger services, freight corridors, and RRB recruitment updates.',
    domain: 'indianrailways.gov.in',
    url: 'https://indianrailways.gov.in/',
    tone: 'maroon',
    iconName: 'train',
  },
  {
    id: 'in-46-morth',
    tier: 'central',
    taLabel: 'தேசிய நெடுஞ்சாலை',
    enLabel: 'Road Transport & Highways',
    taTitle: 'சாலைப் போக்குவரத்து & நெடுஞ்சாலை அமைச்சகம் (MoRTH)',
    enTitle: 'Ministry of Road Transport & Highways (MoRTH)',
    taDesc:
      'தேசிய நெடுஞ்சாலைகள் (NH-44/NH-83), Parivahan, FASTag, சாலைப் பாதுகாப்பு & வாகன விதிகள்.',
    enDesc:
      'National Highways (NHAI), Parivahan Vahan/Sarathi standards, FASTag tolling, and motor vehicle regulations.',
    domain: 'morth.nic.in',
    url: 'https://morth.nic.in/',
    tone: 'amber',
    iconName: 'car',
  },
  {
    id: 'in-47-meity',
    tier: 'central',
    taLabel: 'மின்னணு & IT (MeitY)',
    enLabel: 'Electronics & IT (MeitY)',
    taTitle: 'மின்னணுவியல் & தகவல் தொழில்நுட்ப அமைச்சகம்',
    enTitle: 'Ministry of Electronics & Information Technology',
    taDesc:
      'டிஜிட்டல் இந்தியா, ஆதார் (UIDAI), DigiLocker, UMANG, CERT-In இணையப் பாதுகாப்பு & மின்னணு உற்பத்தி.',
    enDesc:
      'Digital India, UIDAI Aadhaar, DigiLocker, UMANG, CERT-In cybersecurity, and semiconductor/IT policy.',
    domain: 'meity.gov.in',
    url: 'https://www.meity.gov.in/',
    tone: 'teal',
    iconName: 'cpu',
  },
  {
    id: 'in-48-dot',
    tier: 'central',
    taLabel: 'தொலைத்தொடர்பு & அஞ்சல்',
    enLabel: 'Communications & Post',
    taTitle: 'தொலைத்தொடர்பு & அஞ்சல் அமைச்சகம் (DoT)',
    enTitle: 'Ministry of Communications (DoT & India Post)',
    taDesc:
      'சஞ்சார் சாத்தி (தொலைந்த மொபைல் முடக்கம்), 5G / பாரத்நெட் இணையம், BSNL & இந்திய அஞ்சல் சேவைகள்.',
    enDesc:
      'Sanchar Saathi mobile security, telecom regulations, 5G & BharatNet rural broadband, and India Post.',
    domain: 'dot.gov.in',
    url: 'https://dot.gov.in/',
    tone: 'navy',
    iconName: 'mail',
  },
  {
    id: 'in-49-commerce',
    tier: 'central',
    taLabel: 'வணிகம் & தொழில்',
    enLabel: 'Commerce & Industry',
    taTitle: 'மத்திய வணிகம் மற்றும் தொழில் அமைச்சகம்',
    enTitle: 'Ministry of Commerce & Industry',
    taDesc:
      'ஏற்றுமதி-இறக்குமதி (DGFT), ஸ்டார்ட்அப் இந்தியா (DPIIT), GI புவிசார் குறியீடு & GeM அரசு கொள்முதல்.',
    enDesc:
      'Foreign Trade (DGFT), Startup India (DPIIT), GI Tags & Patents, Make in India, and GeM procurement.',
    domain: 'commerce.gov.in',
    url: 'https://commerce.gov.in/',
    tone: 'gold',
    iconName: 'factory',
  },
  {
    id: 'in-50-msme',
    tier: 'central',
    taLabel: 'மத்திய MSME',
    enLabel: 'MSME India',
    taTitle: 'மத்திய குறு, சிறு & நடுத்தரத் தொழில் அமைச்சகம்',
    enTitle: 'Ministry of Micro, Small & Medium Enterprises',
    taDesc:
      'உத்யம் பதிவு (Udyam), PMEGP மானியக் கடன், பிஎம் விஸ்வகர்மா திட்டம் & கதர் கிராமத் தொழில் வாரியம்.',
    enDesc:
      'Udyam registration, PMEGP credit subsidy, PM Vishwakarma artisan scheme, CGTMSE, and KVIC.',
    domain: 'msme.gov.in',
    url: 'https://msme.gov.in/',
    tone: 'indigo',
    iconName: 'briefcase',
  },
  {
    id: 'in-51-mca',
    tier: 'central',
    taLabel: 'நிறுவன விவகாரம் (MCA)',
    enLabel: 'Corporate Affairs (MCA)',
    taTitle: 'மத்திய பெருநிறுவன விவகாரங்கள் அமைச்சகம் (MCA)',
    enTitle: 'Ministry of Corporate Affairs (MCA)',
    taDesc:
      'நிறுவனப் பதிவு (Pvt Ltd / LLP), DIN, ROC வருடாந்திர தாக்கல் & நிறுவன நிலைச் சரிபார்ப்பு.',
    enDesc:
      'Company & LLP incorporation (SPICe+), Director Identification (DIN), ROC filings, and corporate compliance.',
    domain: 'mca.gov.in',
    url: 'https://www.mca.gov.in/',
    tone: 'slate',
    iconName: 'building-2',
  },
  {
    id: 'in-52-rural',
    tier: 'central',
    taLabel: 'மத்திய ஊரக வளர்ச்சி',
    enLabel: 'Rural Development',
    taTitle: 'மத்திய ஊரக வளர்ச்சி அமைச்சகம் (MoRD)',
    enTitle: 'Ministry of Rural Development (MoRD)',
    taDesc:
      '100 நாள் வேலைத் திட்டம் (MGNREGA), பிரதமர் கிராமப்புற வீட்டுவசதி (PMAY-G), PMGSY சாலைகள் & சுயஉதவிக் குழுக்கள்.',
    enDesc:
      'MGNREGA rural employment, PMAY-Gramin housing, PMGSY rural roads, DAY-NRLM SHGs, and NSAP pensions.',
    domain: 'rural.gov.in',
    url: 'https://rural.gov.in/',
    tone: 'emerald',
    iconName: 'trees',
  },
  {
    id: 'in-53-panchayat',
    tier: 'central',
    taLabel: 'பஞ்சாயத்து ராஜ்',
    enLabel: 'Panchayati Raj',
    taTitle: 'மத்திய பஞ்சாயத்து ராஜ் அமைச்சகம் (MoPR)',
    enTitle: 'Ministry of Panchayati Raj',
    taDesc:
      'இ-கிராம சுவராஜ் (eGramSwaraj), கிராம சபைத் தீர்மானங்கள், சுவாமித்வா சொத்து அட்டை & ஊராட்சி நிதி.',
    enDesc:
      'eGramSwaraj village plans, Gram Sabha governance, SVAMITVA property cards, and Panchayat grants.',
    domain: 'panchayat.gov.in',
    url: 'https://panchayat.gov.in/',
    tone: 'teal',
    iconName: 'landmark',
  },
  {
    id: 'in-54-mohua',
    tier: 'central',
    taLabel: 'நகர்ப்புற வளர்ச்சி',
    enLabel: 'Housing & Urban Affairs',
    taTitle: 'வீட்டுவசதி & நகர்ப்புற விவகாரங்கள் அமைச்சகம் (MoHUA)',
    enTitle: 'Ministry of Housing & Urban Affairs (MoHUA)',
    taDesc:
      'பிரதமர் நகர்ப்புற வீட்டுவசதி (PMAY-U), தூய்மை பாரதம் (Swachh Bharat), PM SVANidhi & ஸ்மார்ட் சிட்டி.',
    enDesc:
      'PMAY-Urban housing, Swachh Bharat Mission (Urban), AMRUT water supply, PM SVANidhi street vendor loans.',
    domain: 'mohua.gov.in',
    url: 'https://mohua.gov.in/',
    tone: 'slate',
    iconName: 'home',
  },
  {
    id: 'in-55-jalshakti',
    tier: 'central',
    taLabel: 'ஜல் சக்தி (நீர்வளம்)',
    enLabel: 'Jal Shakti',
    taTitle: 'மத்திய ஜல் சக்தி அமைச்சகம் (நீர்வளம் & குடிநீர்)',
    enTitle: 'Ministry of Jal Shakti (Water Resources)',
    taDesc:
      'ஜல் ஜீவன் இயக்கம் (வீடுதோறும் குழாய் நீர்), நதிகள் இணைப்பு, நிலத்தடி நீர் & மழைநீர் சேகரிப்பு.',
    enDesc:
      'Jal Jeevan Mission tap water, river conservation, groundwater management, and irrigation development.',
    domain: 'jalshakti-dowr.gov.in',
    url: 'https://jalshakti-dowr.gov.in/',
    tone: 'teal',
    iconName: 'droplets',
  },
  {
    id: 'in-56-power',
    tier: 'central',
    taLabel: 'மத்திய மின்சாரம்',
    enLabel: 'Power',
    taTitle: 'மத்திய மின்சார அமைச்சகம் (Ministry of Power)',
    enTitle: 'Ministry of Power, Government of India',
    taDesc:
      'தேசிய மின்தொகுப்பு, மின்சாரத் திறன் மேம்பாடு (BEE), NTPC & மின் நுகர்வோர் உரிமைகள்.',
    enDesc:
      'National power grid, energy efficiency (BEE star ratings), thermal/hydro generation, and consumer rights.',
    domain: 'powermin.gov.in',
    url: 'https://powermin.gov.in/',
    tone: 'gold',
    iconName: 'zap',
  },
  {
    id: 'in-57-mnre',
    tier: 'central',
    taLabel: 'புதுப்பிக்கத்தக்க ஆற்றல்',
    enLabel: 'New & Renewable Energy',
    taTitle: 'புதிய மற்றும் புதுப்பிக்கத்தக்க ஆற்றல் அமைச்சகம் (MNRE)',
    enTitle: 'Ministry of New & Renewable Energy (MNRE)',
    taDesc:
      'PM சூர்ய கர் இலவச சூரிய மின்சார மானியம், PM-KUSUM விவசாய சூரிய பம்புகள் & காற்றாலை ஆற்றல்.',
    enDesc:
      'PM Surya Ghar rooftop solar subsidy, PM-KUSUM solar agri pumps, wind energy, and green hydrogen.',
    domain: 'mnre.gov.in',
    url: 'https://mnre.gov.in/',
    tone: 'amber',
    iconName: 'sun',
  },
  {
    id: 'in-58-mopng',
    tier: 'central',
    taLabel: 'பெட்ரோலியம் & எரிவாயு',
    enLabel: 'Petroleum & Natural Gas',
    taTitle: 'பெட்ரோலியம் மற்றும் இயற்கை எரிவாயு அமைச்சகம்',
    enTitle: 'Ministry of Petroleum & Natural Gas (MoPNG)',
    taDesc:
      'பிரதமர் உஜ்வாலா எரிவாயுத் திட்டம் (PMUY), LPG மானியம், CNG & எரிபொருள் விநியோக சேவைகள்.',
    enDesc:
      'PM Ujjwala Yojana LPG connections, PAHAL subsidy, natural gas pipelines, and energy security policy.',
    domain: 'mopng.gov.in',
    url: 'https://mopng.gov.in/',
    tone: 'crimson',
    iconName: 'flame',
  },
  {
    id: 'in-59-coal',
    tier: 'central',
    taLabel: 'நிலக்கரி அமைச்சகம்',
    enLabel: 'Coal',
    taTitle: 'மத்திய நிலக்கரி அமைச்சகம்',
    enTitle: 'Ministry of Coal, Government of India',
    taDesc:
      'நிலக்கரி உற்பத்தி, நெய்வேலி பழுப்பு நிலக்கரி நிறுவனம் (NLC India) & மின் உற்பத்தி எரிபொருள் வழங்கல்.',
    enDesc:
      'Coal & lignite exploration, NLC India operations, mine safety, and thermal power fuel supply.',
    domain: 'coal.gov.in',
    url: 'https://coal.gov.in/',
    tone: 'slate',
    iconName: 'hammer',
  },
  {
    id: 'in-60-mines',
    tier: 'central',
    taLabel: 'சுரங்க அமைச்சகம்',
    enLabel: 'Mines',
    taTitle: 'மத்திய சுரங்க அமைச்சகம்',
    enTitle: 'Ministry of Mines, Government of India',
    taDesc:
      'கனிம வள ஆய்வு (GSI), சுரங்க விதிகள், மாவட்ட கனிம அறக்கட்டளை (DMF) & முக்கிய கனிமப் பாதுகாப்பு.',
    enDesc:
      'Geological Survey of India (GSI), mineral exploration, District Mineral Foundation (DMF), and mining policy.',
    domain: 'mines.gov.in',
    url: 'https://mines.gov.in/',
    tone: 'amber',
    iconName: 'mountain',
  },
  {
    id: 'in-61-steel',
    tier: 'central',
    taLabel: 'எஃகு அமைச்சகம்',
    enLabel: 'Steel',
    taTitle: 'மத்திய எஃகு அமைச்சகம்',
    enTitle: 'Ministry of Steel, Government of India',
    taDesc:
      'இந்திய எஃகு ஆணையம் (SAIL), சேலம் உருக்காலை, தரக் கட்டுப்பாட்டு விதிகள் & எஃகு தொழில் வளர்ச்சி.',
    enDesc:
      'Steel Authority of India (SAIL), Salem Steel Plant, quality control orders, and specialty steel PLI.',
    domain: 'steel.gov.in',
    url: 'https://steel.gov.in/',
    tone: 'navy',
    iconName: 'wrench',
  },
  {
    id: 'in-62-heavy',
    tier: 'central',
    taLabel: 'கனரகத் தொழில்கள்',
    enLabel: 'Heavy Industries',
    taTitle: 'மத்திய கனரகத் தொழில்கள் அமைச்சகம் (MHI)',
    enTitle: 'Ministry of Heavy Industries (MHI)',
    taDesc:
      'மின்சார வாகன மானியம் (PM E-DRIVE / FAME), BHEL, இயந்திர உற்பத்தி & ஆட்டோமொபைல் PLI திட்டங்கள்.',
    enDesc:
      'Electric vehicle incentives (PM E-DRIVE), BHEL, capital goods manufacturing, and automotive PLI schemes.',
    domain: 'heavyindustries.gov.in',
    url: 'https://heavyindustries.gov.in/',
    tone: 'indigo',
    iconName: 'factory',
  },
  {
    id: 'in-63-chem',
    tier: 'central',
    taLabel: 'இரசாயனம் & உரம்',
    enLabel: 'Chemicals & Fertilizers',
    taTitle: 'மத்திய இரசாயனம் மற்றும் உரங்கள் அமைச்சகம்',
    enTitle: 'Ministry of Chemicals & Fertilizers',
    taDesc:
      'பிரதமர் மக்கள் மருந்தகம் (Jan Aushadhi), விவசாய உர மானியம் (DBT) & மருந்து விலைக் கட்டுப்பாடு.',
    enDesc:
      'Jan Aushadhi affordable generic medicines, fertilizer subsidy DBT, pharmaceuticals, and petrochemicals.',
    domain: 'chemicals.gov.in',
    url: 'https://chemicals.gov.in/',
    tone: 'teal',
    iconName: 'flask',
  },
  {
    id: 'in-64-textiles',
    tier: 'central',
    taLabel: 'மத்திய ஜவுளித் துறை',
    enLabel: 'Textiles',
    taTitle: 'மத்திய ஜவுளி அமைச்சகம்',
    enTitle: 'Ministry of Textiles, Government of India',
    taDesc:
      'PM MITRA ஜவுளிப் பூங்காக்கள், கைத்தறி & விசைத்தறி மானியம், பருத்தி & ஆடை ஏற்றுமதி ஊக்குவிப்பு.',
    enDesc:
      'PM MITRA textile parks, handloom & powerloom welfare, cotton trade, and technical textiles promotion.',
    domain: 'texmin.nic.in',
    url: 'https://texmin.nic.in/',
    tone: 'maroon',
    iconName: 'award',
  },
  {
    id: 'in-65-consumer',
    tier: 'central',
    taLabel: 'நுகர்வோர் & உணவு',
    enLabel: 'Consumer Affairs & Food',
    taTitle: 'நுகர்வோர் விவகாரம், உணவு & பொது விநியோக அமைச்சகம்',
    enTitle: 'Ministry of Consumer Affairs, Food & Public Distribution',
    taDesc:
      'தேசிய நுகர்வோர் உதவி மையம் (1915), BIS ஹால்மார்க் / ISI தரம், ஒரே நாடு ஒரே ரேஷன் & FCI உணவுக் கிடங்கு.',
    enDesc:
      'National Consumer Helpline (1915), BIS Hallmark & ISI standards, One Nation One Ration Card, and FCI.',
    domain: 'consumeraffairs.nic.in',
    url: 'https://consumeraffairs.nic.in/',
    tone: 'emerald',
    iconName: 'shopping-bag',
  },
  {
    id: 'in-66-mofpi',
    tier: 'central',
    taLabel: 'உணவுப் பதப்படுத்துதல்',
    enLabel: 'Food Processing',
    taTitle: 'மத்திய உணவுப் பதப்படுத்தும் தொழில்கள் அமைச்சகம் (MoFPI)',
    enTitle: 'Ministry of Food Processing Industries (MoFPI)',
    taDesc:
      'PMFME சிறு உணவுத் தொழில் மானியம், குளிர்பதனக் கிடங்குகள் & ஒட்டன்சத்திரம் வேளாண் மதிப்புக்கூட்டல் வாய்ப்புகள்.',
    enDesc:
      'PMFME micro food enterprise subsidy, mega food parks, cold chain storage, and agri value-addition grants.',
    domain: 'mofpi.gov.in',
    url: 'https://www.mofpi.gov.in/',
    tone: 'amber',
    iconName: 'utensils',
  },
  {
    id: 'in-67-dahd',
    tier: 'central',
    taLabel: 'மத்திய கால்நடை & மீன்வளம்',
    enLabel: 'Fisheries & Animal Husb',
    taTitle: 'மத்திய மீன்வளம், கால்நடை பராமரிப்பு & பால்வள அமைச்சகம்',
    enTitle: 'Ministry of Fisheries, Animal Husbandry & Dairying',
    taDesc:
      'பிரதமர் மத்ஸ்ய சம்பதா யோஜனா (PMMSY), தேசிய கால்நடை இயக்கம் & பால்வளக் கடன் திட்டங்கள்.',
    enDesc:
      'PM Matsya Sampada Yojana (PMMSY), National Livestock Mission, dairy infrastructure, and KCC for livestock.',
    domain: 'dahd.nic.in',
    url: 'https://dahd.nic.in/',
    tone: 'teal',
    iconName: 'fish',
  },
  {
    id: 'in-68-coop',
    tier: 'central',
    taLabel: 'மத்திய கூட்டுறவு',
    enLabel: 'Cooperation',
    taTitle: 'மத்திய கூட்டுறவு அமைச்சகம்',
    enTitle: 'Ministry of Cooperation, Government of India',
    taDesc:
      'தொடக்க வேளாண் கூட்டுறவு சங்கங்கள் (PACS) கணினிமயமாக்கல், பன்மாநில கூட்டுறவு & கூட்டுறவு வளர்ச்சி.',
    enDesc:
      'PACS computerization, Multi-State Cooperative Societies (CRCS), cooperative banking, and grain storage.',
    domain: 'cooperation.gov.in',
    url: 'https://www.cooperation.gov.in/',
    tone: 'navy',
    iconName: 'users',
  },
  {
    id: 'in-69-labour',
    tier: 'central',
    taLabel: 'மத்திய தொழிலாளர்',
    enLabel: 'Labour & Employment',
    taTitle: 'மத்திய தொழிலாளர் மற்றும் வேலைவாய்ப்பு அமைச்சகம்',
    enTitle: 'Ministry of Labour & Employment',
    taDesc:
      'EPFO, ESIC தொழிலாளர் மருத்துவக் காப்பீடு, இ-ஷ்ரம் (e-Shram) அட்டை & தேசிய வேலைவாய்ப்புத் தளம் (NCS).',
    enDesc:
      'EPFO provident fund, ESIC medical insurance, e-Shram unorganised worker card, and National Career Service.',
    domain: 'labour.gov.in',
    url: 'https://labour.gov.in/',
    tone: 'amber',
    iconName: 'hard-hat',
  },
  {
    id: 'in-70-msde',
    tier: 'central',
    taLabel: 'திறன் மேம்பாடு (MSDE)',
    enLabel: 'Skill Development',
    taTitle: 'மத்திய திறன் மேம்பாடு மற்றும் தொழில்முனைவு அமைச்சகம்',
    enTitle: 'Ministry of Skill Development & Entrepreneurship',
    taDesc:
      'Skill India Digital, PMKVY இலவச திறன் பயிற்சி, ITI தொழிற்பயிற்சி & அப்ரென்டிஸ்ஷிப் வாய்ப்புகள்.',
    enDesc:
      'Skill India Digital Hub, PMKVY certified training, ITI crafts training, and National Apprenticeship portal.',
    domain: 'msde.gov.in',
    url: 'https://www.msde.gov.in/',
    tone: 'indigo',
    iconName: 'graduation-cap',
  },
  {
    id: 'in-71-social',
    tier: 'central',
    taLabel: 'சமூக நீதி அமைச்சகம்',
    enLabel: 'Social Justice',
    taTitle: 'மத்திய சமூக நீதி மற்றும் அதிகாரமளித்தல் அமைச்சகம்',
    enTitle: 'Ministry of Social Justice & Empowerment',
    taDesc:
      'தேசிய கல்வி உதவித்தொகைகள், மூத்த குடிமக்கள் உதவி (14567), மாற்றுத்திறனாளி நலன் & போதை மறுவாழ்வு.',
    enDesc:
      'Central scholarships, Elderline (14567), empowerment of Persons with Disabilities, and social welfare.',
    domain: 'socialjustice.gov.in',
    url: 'https://socialjustice.gov.in/',
    tone: 'maroon',
    iconName: 'hand-heart',
  },
  {
    id: 'in-72-tribal',
    tier: 'central',
    taLabel: 'பழங்குடியினர் நலன்',
    enLabel: 'Tribal Affairs',
    taTitle: 'மத்திய பழங்குடியினர் விவகாரங்கள் அமைச்சகம்',
    enTitle: 'Ministry of Tribal Affairs (MoTA)',
    taDesc:
      'ஏகலைவா மாதிரி உண்டு உறைவிடப் பள்ளிகள், பழங்குடியினர் கல்வி உதவித்தொகை, வன உரிமை & வன் தன் திட்டம்.',
    enDesc:
      'Eklavya Model Residential Schools, tribal scholarships, Forest Rights Act, and Van Dhan livelihood schemes.',
    domain: 'tribal.nic.in',
    url: 'https://tribal.nic.in/',
    tone: 'emerald',
    iconName: 'leaf',
  },
  {
    id: 'in-73-minority',
    tier: 'central',
    taLabel: 'சிறுபான்மையினர் நலன்',
    enLabel: 'Minority Affairs',
    taTitle: 'மத்திய சிறுபான்மையினர் நல அமைச்சகம்',
    enTitle: 'Ministry of Minority Affairs',
    taDesc:
      'சிறுபான்மையினர் கல்வி உதவித்தொகை, திறன் மேம்பாடு, ஹஜ் யாத்திரை & தொழில்முனைவோர் கடன் திட்டங்கள்.',
    enDesc:
      'Minority scholarships, skill development, PMJVK community infrastructure, Haj portal, and NMDFC credit.',
    domain: 'minorityaffairs.gov.in',
    url: 'https://www.minorityaffairs.gov.in/',
    tone: 'navy',
    iconName: 'users',
  },
  {
    id: 'in-74-wcd',
    tier: 'central',
    taLabel: 'பெண்கள் & குழந்தைகள்',
    enLabel: 'Women & Child Dev',
    taTitle: 'மத்திய பெண்கள் மற்றும் குழந்தைகள் மேம்பாட்டு அமைச்சகம்',
    enTitle: 'Ministry of Women & Child Development (MWCD)',
    taDesc:
      'போஷன் அபியான், அங்கன்வாடி சேவைகள், பேட்டி பச்சாவோ பேட்டி படாவோ, சகி ஒன்-ஸ்டாப் மையம் & 1098/181 உதவி.',
    enDesc:
      'Mission Shakti, Mission Poshan 2.0, Anganwadi services, Sakhi One Stop Centres, and child welfare.',
    domain: 'wcd.nic.in',
    url: 'https://wcd.nic.in/',
    tone: 'crimson',
    iconName: 'hand-heart',
  },
  {
    id: 'in-75-law',
    tier: 'central',
    taLabel: 'மத்திய சட்டம் & நீதி',
    enLabel: 'Law & Justice',
    taTitle: 'மத்திய சட்டம் மற்றும் நீதி அமைச்சகம்',
    enTitle: 'Ministry of Law & Justice',
    taDesc:
      'இ-நீதிமன்றங்கள் (eCourts), டெலி-லா இலவச சட்ட ஆலோசனை, இந்திய அரசியலமைப்பு & நாடாளுமன்றச் சட்டங்கள்.',
    enDesc:
      'eCourts judicial portal, Tele-Law free legal advice, India Code central acts, and judicial reforms.',
    domain: 'lawmin.gov.in',
    url: 'https://lawmin.gov.in/',
    tone: 'slate',
    iconName: 'scale',
  },
  {
    id: 'in-76-mpa',
    tier: 'central',
    taLabel: 'நாடாளுமன்ற விவகாரம்',
    enLabel: 'Parliamentary Affairs',
    taTitle: 'மத்திய நாடாளுமன்ற விவகாரங்கள் அமைச்சகம் (MPA)',
    enTitle: 'Ministry of Parliamentary Affairs (MPA)',
    taDesc:
      'நாடாளுமன்றக் கூட்டத்தொடர்கள், சட்ட முன்வரைவுகள் (Bills), NeVA மின்-சட்டப்பேரவை & இளைஞர் நாடாளுமன்றம்.',
    enDesc:
      'Parliamentary sessions, legislative bills tracking, National e-Vidhan (NeVA), and Youth Parliament.',
    domain: 'mpa.gov.in',
    url: 'https://mpa.gov.in/',
    tone: 'navy',
    iconName: 'landmark',
  },
  {
    id: 'in-77-mib',
    tier: 'central',
    taLabel: 'தகவல் & ஒலிபரப்பு',
    enLabel: 'Information & Broadcasting',
    taTitle: 'மத்திய தகவல் மற்றும் ஒலிபரப்பு அமைச்சகம் (MIB)',
    enTitle: 'Ministry of Information & Broadcasting',
    taDesc:
      'PIB அதிகாரப்பூர்வ செய்திகள், தூர்தர்ஷன், அகில இந்திய வானொலி, திரைப்படத் தணிக்கை & ஊடக வழிகாட்டிகள்.',
    enDesc:
      'Press Information Bureau (PIB), Prasar Bharati (DD/AIR), CBFC film certification, and digital media policy.',
    domain: 'mib.gov.in',
    url: 'https://mib.gov.in/',
    tone: 'crimson',
    iconName: 'tv',
  },
  {
    id: 'in-78-tourism',
    tier: 'central',
    taLabel: 'மத்திய சுற்றுலா',
    enLabel: 'Tourism',
    taTitle: 'மத்திய சுற்றுலா அமைச்சகம் (Incredible India)',
    enTitle: 'Ministry of Tourism (Incredible India)',
    taDesc:
      'தேசிய சுற்றுலாத் தலங்கள், பிரசாத் (PRASHAD) ஆன்மீக சுற்றுலா, ஸ்வதேஷ் தர்ஷன் & சுற்றுலா வழிகாட்டிப் பயிற்சி.',
    enDesc:
      'Incredible India destinations, PRASHAD pilgrimage infrastructure, Swadesh Darshan, and hospitality standards.',
    domain: 'tourism.gov.in',
    url: 'https://tourism.gov.in/',
    tone: 'teal',
    iconName: 'compass',
  },
  {
    id: 'in-79-culture',
    tier: 'central',
    taLabel: 'கலாச்சார அமைச்சகம்',
    enLabel: 'Culture',
    taTitle: 'மத்திய கலாச்சார அமைச்சகம் (ASI)',
    enTitle: 'Ministry of Culture, Government of India',
    taDesc:
      'இந்தியத் தொல்லியல் துறை (திண்டுக்கல் மலைக்கோட்டை ASI), அருங்காட்சியகங்கள், நூலகங்கள் & கலைஞர் உதவித்தொகை.',
    enDesc:
      'Archaeological Survey of India (Dindigul Rock Fort ASI), museums, national archives, and cultural grants.',
    domain: 'indiaculture.gov.in',
    url: 'https://www.indiaculture.gov.in/',
    tone: 'gold',
    iconName: 'bell',
  },
  {
    id: 'in-80-yas',
    tier: 'central',
    taLabel: 'இளைஞர் & விளையாட்டு',
    enLabel: 'Youth Affairs & Sports',
    taTitle: 'மத்திய இளைஞர் நலன் & விளையாட்டு அமைச்சகம்',
    enTitle: 'Ministry of Youth Affairs & Sports',
    taDesc:
      'கேலோ இந்தியா (Khelo India), ஃபிட் இந்தியா, NSS / மை பாரத் (MY Bharat) தன்னார்வலர் & விளையாட்டு விருதுகள்.',
    enDesc:
      'Khelo India, Fit India Movement, MY Bharat youth volunteers, NSS, and Sports Authority of India (SAI).',
    domain: 'yas.nic.in',
    url: 'https://yas.nic.in/',
    tone: 'amber',
    iconName: 'trophy',
  },
  {
    id: 'in-81-ayush',
    tier: 'central',
    taLabel: 'ஆயுஷ் (சித்தா/யோகா)',
    enLabel: 'AYUSH',
    taTitle: 'மத்திய ஆயுஷ் அமைச்சகம் (ஆயுர்வேதம், யோகா, சித்தா)',
    enTitle: 'Ministry of Ayush (Ayurveda, Yoga, Siddha)',
    taDesc:
      'சித்த மருத்துவம், ஆயுர்வேதம், யோகா, யுனானி, ஹோமியோபதி ஆராய்ச்சி, கல்வி & மருத்துவமனைச் சேவைகள்.',
    enDesc:
      'Siddha, Ayurveda, Yoga, Naturopathy, Unani & Homoeopathy healthcare, research, and AYUSH wellness centres.',
    domain: 'ayush.gov.in',
    url: 'https://ayush.gov.in/',
    tone: 'emerald',
    iconName: 'stethoscope',
  },
  {
    id: 'in-82-moef',
    tier: 'central',
    taLabel: 'சுற்றுச்சூழல் & வனம்',
    enLabel: 'Environment & Forests',
    taTitle: 'மத்திய சுற்றுச்சூழல், வனம் & காலநிலை மாற்ற அமைச்சகம்',
    enTitle: 'Ministry of Environment, Forest & Climate Change',
    taDesc:
      'பரிவேஷ் (PARIVESH) சுற்றுச்சூழல் அனுமதி, வனவிலங்கு பாதுகாப்பு, காற்று தரக் கண்காணிப்பு & மிஷன் LiFE.',
    enDesc:
      'PARIVESH environmental clearances, wildlife conservation, CPCB pollution control, and Mission LiFE.',
    domain: 'moef.gov.in',
    url: 'https://moef.gov.in/',
    tone: 'emerald',
    iconName: 'leaf',
  },
  {
    id: 'in-83-dst',
    tier: 'central',
    taLabel: 'அறிவியல் & தொழில்நுட்பம்',
    enLabel: 'Science & Technology',
    taTitle: 'மத்திய அறிவியல் மற்றும் தொழில்நுட்ப அமைச்சகம் (DST)',
    enTitle: 'Ministry of Science & Technology (DST)',
    taDesc:
      'INSPIRE மாணவர் அறிவியல் விருதுகள், அறிவியல் ஆராய்ச்சி மானியங்கள், CSIR & புத்தாக்கத் தொழில்நுட்பம்.',
    enDesc:
      'INSPIRE student science fellowships, R&D grants, Survey of India, and national innovation missions.',
    domain: 'dst.gov.in',
    url: 'https://dst.gov.in/',
    tone: 'indigo',
    iconName: 'flask',
  },
  {
    id: 'in-84-moes',
    tier: 'central',
    taLabel: 'புவி அறிவியல் (வானிலை)',
    enLabel: 'Earth Sciences',
    taTitle: 'மத்திய புவி அறிவியல் அமைச்சகம் (IMD வானிலை)',
    enTitle: 'Ministry of Earth Sciences (MoES & IMD)',
    taDesc:
      'இந்திய வானிலை ஆய்வு மையம் (IMD), மழை/புயல் எச்சரிக்கை, நிலநடுக்கம் & சுனாமி முன்னெச்சரிக்கை மையம்.',
    enDesc:
      'India Meteorological Department (IMD) weather forecasts, cyclone alerts, oceanography, and seismology.',
    domain: 'moes.gov.in',
    url: 'https://www.moes.gov.in/',
    tone: 'teal',
    iconName: 'cloud-rain',
  },
  {
    id: 'in-85-ports',
    tier: 'central',
    taLabel: 'துறைமுகம் & கப்பல்',
    enLabel: 'Ports & Shipping',
    taTitle: 'துறைமுகங்கள், கப்பல் போக்குவரத்து & நீர்வழிகள் அமைச்சகம்',
    enTitle: 'Ministry of Ports, Shipping & Waterways',
    taDesc:
      'சாகர்மாலா திட்டம், தூத்துக்குடி & சென்னை பெருந்துறைமுகங்கள், கடல்சார் வர்த்தகம் & மாலுமி சேவைகள்.',
    enDesc:
      'Sagarmala programme, major Indian ports (Tuticorin/Chennai), maritime trade, and seafarer services.',
    domain: 'shipmin.gov.in',
    url: 'https://shipmin.gov.in/',
    tone: 'navy',
    iconName: 'ship',
  },
  {
    id: 'in-86-aviation',
    tier: 'central',
    taLabel: 'விமானப் போக்குவரத்து',
    enLabel: 'Civil Aviation',
    taTitle: 'மத்திய சிவில் விமானப் போக்குவரத்து அமைச்சகம்',
    enTitle: 'Ministry of Civil Aviation (MoCA)',
    taDesc:
      'மதுரை/திருச்சி/கோவை விமான நிலையங்கள் (AAI), உடான் (UDAN), DigiYatra, DGCA & ட்ரோன் (Drone) பதிவு.',
    enDesc:
      'Airports Authority of India (Madurai/Trichy/Coimbatore), UDAN regional flights, DigiYatra, and DigitalSky drones.',
    domain: 'civilaviation.gov.in',
    url: 'https://www.civilaviation.gov.in/',
    tone: 'indigo',
    iconName: 'plane',
  },
  {
    id: 'in-87-doner',
    tier: 'central',
    taLabel: 'வடகிழக்கு வளர்ச்சி',
    enLabel: 'DoNER',
    taTitle: 'வடகிழக்குப் பிராந்திய மேம்பாட்டு அமைச்சகம் (DoNER)',
    enTitle: 'Ministry of Development of North Eastern Region',
    taDesc:
      'வடகிழக்கு மாநிலங்களின் உள்கட்டமைப்பு, இணைப்பு, சுற்றுலா & சமூக-பொருளாதார வளர்ச்சித் திட்டங்கள்.',
    enDesc:
      'Infrastructure, connectivity, North Eastern Council (NEC), tourism, and socio-economic development schemes.',
    domain: 'mdoner.gov.in',
    url: 'https://mdoner.gov.in/',
    tone: 'maroon',
    iconName: 'map',
  },
  {
    id: 'in-88-mospi',
    tier: 'central',
    taLabel: 'புள்ளிவிவரம் (MoSPI)',
    enLabel: 'Statistics (MoSPI)',
    taTitle: 'புள்ளிவிவரம் மற்றும் திட்டச் செயலாக்க அமைச்சகம் (MoSPI)',
    enTitle: 'Ministry of Statistics & Programme Implementation',
    taDesc:
      'தேசிய GDP / CPI பொருளாதாரப் புள்ளிவிவரங்கள், MPLADS தொகுதி மேம்பாட்டு நிதி & தேசிய மாதிரி ஆய்வு (NSO).',
    enDesc:
      'Official national GDP, inflation (CPI), NSO surveys, SDG indicators, and MPLADS constituency funds.',
    domain: 'mospi.gov.in',
    url: 'https://www.mospi.gov.in/',
    tone: 'gold',
    iconName: 'bar-chart',
  },
];

export const ALL_GOV_PORTAL_ITEMS: GovPortalItem[] = [
  ...GOV_PORTAL_STATE_ITEMS,
  ...GOV_PORTAL_CENTRAL_ITEMS,
];

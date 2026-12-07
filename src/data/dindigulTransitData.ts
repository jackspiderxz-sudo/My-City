import rockfortImg from '../assets/images/dindigul_rockfort_hero_1796647215503.jpg';
import kodaikanalImg from '../assets/images/kodaikanal_hills_card_1796647217000.jpg';
import palaniImg from '../assets/images/palani_temple_hills_1796647219148.jpg';
import sirumalaiImg from '../assets/images/sirumalai_forest_hills_1796647219273.jpg';
import jallikattuImg from '../assets/images/dindigul_jallikattu_heritage_1796669480507.jpg';
import giTreasuresImg from '../assets/images/dindigul_gi_treasures_1796669481094.jpg';
import waterfallsImg from '../assets/images/dindigul_waterfalls_dams_1796669481790.jpg';
import templeImg from '../assets/images/dindigul_temple_sculptures_1796669481736.jpg';
import highwayImg from '../assets/images/dindigul_highway_transit_1796669481983.jpg';
import biryaniFlowersImg from '../assets/images/dindigul_biryani_flowers_1796669483800.jpg';
import type {TileTone} from './superAppData';

export const ENCYCLOPEDIA_IMAGES = {
  rockfort: rockfortImg,
  kodaikanal: kodaikanalImg,
  palani: palaniImg,
  sirumalai: sirumalaiImg,
  jallikattu: jallikattuImg,
  giTreasures: giTreasuresImg,
  waterfalls: waterfallsImg,
  temple: templeImg,
  highway: highwayImg,
  biryaniFlowers: biryaniFlowersImg,
} as const;

export type ImageKey = keyof typeof ENCYCLOPEDIA_IMAGES;

export type EncyclopediaCategoryId =
  | 'all'
  | 'transit'
  | 'hills-falls'
  | 'temples-forts'
  | 'jallikattu-culture'
  | 'agri-gi'
  | 'towns-villages';

export type EncyclopediaIconName =
  | 'plane'
  | 'train'
  | 'road'
  | 'bus'
  | 'mountain'
  | 'waves'
  | 'trees'
  | 'droplets'
  | 'flower'
  | 'landmark'
  | 'castle'
  | 'flame'
  | 'trophy'
  | 'book'
  | 'sparkles'
  | 'music'
  | 'lock'
  | 'sprout'
  | 'utensils'
  | 'shopping-bag'
  | 'award'
  | 'map-pin'
  | 'compass'
  | 'building';

export interface EncyclopediaPhoto {
  src: string;
  taCaption: string;
  enCaption: string;
}

export interface EncyclopediaTile {
  id: string;
  category: Exclude<EncyclopediaCategoryId, 'all'>;
  iconName: EncyclopediaIconName;
  tone: TileTone;
  taLabel: string;
  enLabel: string;
  taTitle: string;
  enTitle: string;
  taTaluk: string;
  enTaluk: string;
  distanceKm: string;
  taRoute: string;
  enRoute: string;
  taHistory: string;
  enHistory: string;
  taCulture: string;
  enCulture: string;
  taTips: string;
  enTips: string;
  photos: EncyclopediaPhoto[];
}

export interface TransitRouteDetail {
  id: string;
  code: string;
  taName: string;
  enName: string;
  distance: string;
  duration: string;
  taCorridor: string;
  enCorridor: string;
  taHighlights: string[];
  enHighlights: string[];
  taTransferTip: string;
  enTransferTip: string;
}

export interface TransitStationItem {
  code: string;
  taName: string;
  enName: string;
  taLine: string;
  enLine: string;
  taRole: string;
  enRole: string;
}

export interface TransitHubMode {
  id: 'transit-airways' | 'transit-railways' | 'transit-roadways';
  iconName: 'plane' | 'train' | 'road';
  tone: TileTone;
  taLabel: string;
  enLabel: string;
  taShort: string;
  enShort: string;
  taTitle: string;
  enTitle: string;
  taOverview: string;
  enOverview: string;
  heroImage: string;
  routes: TransitRouteDetail[];
  stations?: TransitStationItem[];
}

export const ENCYCLOPEDIA_CATEGORIES: {
  id: EncyclopediaCategoryId;
  taLabel: string;
  enLabel: string;
}[] = [
  {id: 'all', taLabel: 'அனைத்தும் 100', enLabel: 'All 100'},
  {id: 'transit', taLabel: 'போக்குவரத்து', enLabel: 'Transit'},
  {id: 'hills-falls', taLabel: 'மலைகள் & அருவிகள்', enLabel: 'Hills & Falls'},
  {id: 'temples-forts', taLabel: 'கோயில்கள் & கோட்டை', enLabel: 'Temples & Forts'},
  {id: 'jallikattu-culture', taLabel: 'ஜல்லிக்கட்டு & பண்பாடு', enLabel: 'Jallikattu & Culture'},
  {id: 'agri-gi', taLabel: 'வேளாண்மை & GI', enLabel: 'Agriculture & GI Tags'},
  {id: 'towns-villages', taLabel: '100 ஊர்கள்', enLabel: '100 Towns & Villages'},
];

export function makeGallery(
  keys: [ImageKey, ImageKey, ImageKey],
  taTitle: string,
  enTitle: string,
): EncyclopediaPhoto[] {
  const taSuffixes = [
    'முதன்மைக் காட்சி',
    'பாரம்பரியம் & சூழல் காட்சி',
    'திண்டுக்கல் மாவட்டப் பகுதி',
  ];
  const enSuffixes = [
    'Signature View',
    'Heritage & Landscape Perspective',
    'Dindigul District Setting',
  ];
  return keys.map((k, idx) => ({
    src: ENCYCLOPEDIA_IMAGES[k],
    taCaption: `${taTitle} — ${taSuffixes[idx]}`,
    enCaption: `${enTitle} — ${enSuffixes[idx]}`,
  }));
}

export const TRANSIT_HUB_MODES: TransitHubMode[] = [
  {
    id: 'transit-airways',
    iconName: 'plane',
    tone: 'sky',
    taLabel: 'விமானப் போக்குவரத்து',
    enLabel: 'Airways',
    taShort: 'MAA · IXM · TRZ · CJB',
    enShort: 'MAA · IXM · TRZ · CJB',
    taTitle: 'விமானப் போக்குவரத்து & விமான நிலைய இணைப்பு',
    enTitle: 'Airways & Airport Arrival Guide',
    taOverview:
      'திண்டுக்கல் மாவட்டத்திற்கு அருகிலுள்ள 4 முக்கிய சர்வதேச மற்றும் உள்நாட்டு விமான நிலையங்களான மதுரை (IXM), திருச்சி (TRZ), கோவை (CJB) மற்றும் சென்னை (MAA) வழியாக 4 வழி நெடுஞ்சாலை மற்றும் ரயில் மூலம் எளிதாக வரலாம்.',
    enOverview:
      'Dindigul connects seamlessly to four major international and domestic Tamil Nadu airports — Madurai (IXM), Trichy (TRZ), Coimbatore (CJB), and Chennai (MAA) — via four-lane national highways and rapid express rail corridors.',
    heroImage: highwayImg,
    routes: [
      {
        id: 'air-ixm',
        code: 'IXM',
        taName: 'மதுரை சர்வதேச விமான நிலையம்',
        enName: 'Madurai Airport (IXM)',
        distance: '75 km',
        duration: '1 hr 15 min',
        taCorridor: 'NH-44 நான்கு வழிச்சாலை (மதுரை – வாடிப்பட்டி – அம்பாத்துறை – திண்டுக்கல்)',
        enCorridor: 'NH-44 4-Lane Expressway (Madurai – Vadipatti – Ambaturai – Dindigul)',
        taHighlights: [
          'திண்டுக்கல்லிற்கு மிக அருகிலுள்ள விமான நிலையம் (75 கி.மீ).',
          'சென்னை, பெங்களூரு, மும்பை, டெல்லி, ஹைதராபாத் மற்றும் துபாய், சிங்கப்பூர், கொழும்பு விமான இணைப்புகள்.',
          'கொடைக்கானல் செல்பவர்களுக்கு மதுரை – நிலக்கோட்டை – வத்தலகுண்டு – கொடைக்கானல் (135 கி.மீ) நேரடி வழித்தடம்.',
        ],
        enHighlights: [
          'Closest airport to Dindigul District headquarters (75 km via NH-44).',
          'Direct flights to Chennai, Bengaluru, Mumbai, Delhi, Hyderabad, Dubai, Singapore, and Colombo.',
          'Fastest air gateway to Kodaikanal via Nilakottai & Batlagundu (135 km / 3 hrs 15 min).',
        ],
        taTransferTip:
          'மதுரை விமான நிலையத்திலிருந்து 24×7 வாடகைக் கார்கள் மற்றும் ஆரப்பாளையம் / மாட்டுத்தாவணி வழியே 15 நிமிடத்திற்கு ஒரு திண்டுக்கல் TNSTC பேருந்துகள் உள்ளன.',
        enTransferTip:
          '24×7 airport taxis operate directly to Dindigul & Kodaikanal; frequent TNSTC express buses depart every 15 mins from Madurai Mattuthavani & Aarapalayam.',
      },
      {
        id: 'air-trz',
        code: 'TRZ',
        taName: 'திருச்சி சர்வதேச விமான நிலையம்',
        enName: 'Trichy Airport (TRZ)',
        distance: '100 km',
        duration: '1 hr 40 min',
        taCorridor: 'NH-83 / NH-44 வழித்தடம் (திருச்சி – மணப்பாறை – வையம்பட்டி – வடமதுரை – திண்டுக்கல்)',
        enCorridor: 'NH-83 & NH-44 Corridor (Trichy – Manapparai – Vaiyampatti – Vadamadurai – Dindigul)',
        taHighlights: [
          'சிங்கப்பூர், மலேசியா (கோலாலம்பூர்), துபாய், அபுதாபி, ஷார்ஜா, தோஹா மற்றும் இலங்கைக்கு அதிக சர்வதேச விமானங்கள்.',
          'வெளிநாட்டு வாழ் திண்டுக்கல் மற்றும் தென் தமிழக பயணிகளின் முதன்மை விமான நுழைவாயில்.',
          'திருச்சி சந்திப்பிலிருந்து திண்டுக்கல் சந்திப்பிற்கு (DG) மணிக்கு ஒரு ரயில் இணைப்பு உள்ளது.',
        ],
        enHighlights: [
          'Premier international hub for Singapore, Kuala Lumpur, Dubai, Doha, Sharjah, and Sri Lanka flights.',
          'Preferred arrival hub for Tamil diaspora visitors heading to Dindigul, Palani, and Natham.',
          'Smooth 100 km highway drive plus hourly Southern Railway express connectivity into Dindigul Junction.',
        ],
        taTransferTip:
          'திருச்சி மத்திய பேருந்து நிலையம் மற்றும் பஞ்சப்பூர் முனையத்திலிருந்து திண்டுக்கல் மற்றும் பழனிக்கு 24 மணி நேர பேருந்துகள் இயங்குகின்றன.',
        enTransferTip:
          'Pre-paid airport cabs take ~100 minutes to Dindigul; 24-hour TNSTC buses connect Trichy Central Bus Stand directly to Dindigul & Palani.',
      },
      {
        id: 'air-cjb',
        code: 'CJB',
        taName: 'கோயம்புத்தூர் சர்வதேச விமான நிலையம்',
        enName: 'Coimbatore Airport (CJB)',
        distance: '155 km',
        duration: '3 hr 15 min',
        taCorridor: 'NH-83 வழித்தடம் (கோவை – பொள்ளாச்சி – உடுமலை – பழனி – ஒட்டன்சத்திரம் – திண்டுக்கல்)',
        enCorridor: 'NH-83 Highway (Coimbatore – Pollachi – Udumalpet – Palani – Oddanchatram – Dindigul)',
        taHighlights: [
          'பழனி முருகன் கோயில் (105 கி.மீ) மற்றும் ஒட்டன்சத்திரம் செல்பவர்களுக்கு மிகச்சிறந்த விமான நிலையம்.',
          'டெல்லி, மும்பை, புனே, பெங்களூரு, கொச்சி மற்றும் சிங்கப்பூர், ஷார்ஜா நேரடி விமானங்கள்.',
          'பொள்ளாச்சி – பழனி – திண்டுக்கல் நேரடி அகல ரயில் பாதை இணைப்பும் உள்ளது.',
        ],
        enHighlights: [
          'Ideal arrival airport for Palani Murugan Temple (105 km) and Oddanchatram agricultural belt.',
          'Extensive domestic flights across Mumbai, Delhi, Bengaluru, Pune, and international flights to Singapore & Sharjah.',
          'Complementary electrified broad-gauge rail service via Pollachi, Palani, and Oddanchatram.',
        ],
        taTransferTip:
          'கோவை சிங்காநல்லூர் மற்றும் உக்கடம் பேருந்து நிலையங்களிலிருந்து பொள்ளாச்சி – பழனி வழியே திண்டுக்கல்லிற்கு அடிக்கடி பேருந்துகள் உள்ளன.',
        enTransferTip:
          'Direct buses depart every 20 minutes from Ukkadam & Singanallur via Pollachi and Palani; airport taxis reach Palani in 2 hrs 10 min.',
      },
      {
        id: 'air-maa',
        code: 'MAA',
        taName: 'சென்னை சர்வதேச விமான நிலையம்',
        enName: 'Chennai Airport (MAA)',
        distance: '425 km',
        duration: '6 hr 30 min',
        taCorridor: 'NH-44 / NH-38 (சென்னை – விழுப்புரம் – திருச்சி – திண்டுக்கல்) அல்லது வந்தே பாரத் ரயில்',
        enCorridor: 'NH-44 / NH-38 Expressway (Chennai – Villupuram – Trichy – Dindigul) or Vande Bharat Rail',
        taHighlights: [
          'ஐரோப்பா, அமெரிக்கா, மத்திய கிழக்கு, ஆசியா என அனைத்து உலக நாடுகளுக்கான முதன்மை சர்வதேச விமான முனையம்.',
          'விமான நிலைய மெட்ரோ வழியே எழும்பூர் (MS) அல்லது தாம்பரம் (TBM) சென்று வந்தே பாரத் / பாண்டியன் / வைகை ரயிலில் 5.5–6.5 மணி நேரத்தில் திண்டுக்கல் அடையலாம்.',
          'கிளாம்பாக்கம் (KCBT) பேருந்து முனையத்திலிருந்து நூற்றுக்கணக்கான SETC / TNSTC AC பேருந்துகள் தினசரி இயக்கப்படுகின்றன.',
        ],
        enHighlights: [
          'Primary intercontinental airport connecting Europe, North America, East Asia, and Middle East.',
          'Airport Metro links straight to Chennai Egmore (MS) & Tambaram for Vande Bharat, Vaigai & Pandian Express (5.5–6.5 hrs to DG).',
          'Kilambakkam Bus Terminus (KCBT) runs frequent SETC AC sleeper & ultra-deluxe buses along NH-44.',
        ],
        taTransferTip:
          'சென்னை விமான நிலையத்திலிருந்து மதுரை (IXM) அல்லது திருச்சி (TRZ) 1 மணி நேர இணைப்பு விமானம் அல்லது தாம்பரம் ரயில் நிலையம் மிக விரைவான வழியாகும்.',
        enTransferTip:
          'Take a 1-hour domestic hop to Madurai (IXM) or board fast trains at Tambaram (20 mins from MAA terminal) for effortless arrival.',
      },
    ],
  },
  {
    id: 'transit-railways',
    iconName: 'train',
    tone: 'indigo',
    taLabel: 'ரயில் போக்குவரத்து',
    enLabel: 'Railways',
    taShort: 'DG · KQN · PLNI · ODC',
    enShort: 'DG · KQN · PLNI · ODC',
    taTitle: 'ரயில் போக்குவரத்து & 6 நிலைய வழிகாட்டி',
    enTitle: 'Railways & 6-Station District Guide',
    taOverview:
      'தெற்கு ரயில்வேயின் முக்கிய 5-திசை சந்திப்பான திண்டுக்கல் சந்திப்பு (DG) உள்ளிட்ட 6 ரயில் நிலையங்கள் சென்னை, மதுரை, கோவை, பெங்களூரு, மும்பை மற்றும் புதுடெல்லியுடன் மாவட்டத்தை நேரடியாக இணைக்கின்றன.',
    enOverview:
      'Anchored by the 5-way electrified Dindigul Junction (DG), six railway stations connect Dindigul District directly to Chennai, Madurai, Coimbatore, Bengaluru, Mumbai, and New Delhi.',
    heroImage: highwayImg,
    stations: [
      {
        code: 'DG',
        taName: 'திண்டுக்கல் சந்திப்பு',
        enName: 'Dindigul Junction',
        taLine: '5-திசை பிரதான சந்திப்பு',
        enLine: '5-Way Major Junction',
        taRole: 'சென்னை, மதுரை, கோவை, கரூர், திருச்சி வழித்தடங்களின் மையம் (5 நடைமேடைகள்).',
        enRole: 'Primary hub linking Chennai, Madurai, Coimbatore, Karur & Trichy lines (5 platforms).',
      },
      {
        code: 'KQN',
        taName: 'கொடைக்கானல் ரோடு',
        enName: 'Kodaikanal Road',
        taLine: 'திண்டுக்கல் – மதுரை இரட்டைப் பாதை',
        enLine: 'Dindigul–Madurai Mainline',
        taRole: 'கொடைக்கானல் மலைவாசஸ்தலத்திற்கான அதிகாரப்பூர்வ ரயில் இறங்கு தளம் (80 கி.மீ).',
        enRole: 'Official railway gateway to Kodaikanal Hills via Batlagundu (80 km uphill).',
      },
      {
        code: 'PLNI',
        taName: 'பழனி ரயில் நிலையம்',
        enName: 'Palani Station',
        taLine: 'திண்டுக்கல் – பொள்ளாச்சி – கோவை',
        enLine: 'Dindigul–Pollachi–Coimbatore',
        taRole: 'அருள்மிகு தண்டாயுதபாணி சுவாமி கோயில் பக்தர்களுக்கான முக்கிய ரயில் நிலையம்.',
        enRole: 'Major pilgrimage rail station for Palani Murugan Temple & Western Kongu region.',
      },
      {
        code: 'ODC',
        taName: 'ஒட்டன்சத்திரம்',
        enName: 'Oddanchatram',
        taLine: 'திண்டுக்கல் – பழனி மின்மயப் பாதை',
        enLine: 'Dindigul–Palani Electrified Line',
        taRole: 'ஒட்டன்சத்திரம் காய்கறி சந்தை வணிகர்கள் & பயணிகளுக்கான முக்கிய நிலையம்.',
        enRole: 'Key passenger & agricultural market station serving Oddanchatram taluk.',
      },
      {
        code: 'VMD',
        taName: 'வடமதுரை',
        enName: 'Vadamadurai',
        taLine: 'திண்டுக்கல் – திருச்சி பாதை',
        enLine: 'Dindigul–Trichy Line',
        taRole: 'வடக்கு திண்டுக்கல் மற்றும் அய்யலூர் பகுதி தினசரி பயணிகளுக்கான நிலையம்.',
        enRole: 'Serves northern Dindigul, Vadamadurai temple town, and commuter trains.',
      },
      {
        code: 'ABI',
        taName: 'அம்பாத்துறை',
        enName: 'Ambaturai',
        taLine: 'திண்டுக்கல் – மதுரை பாதை',
        enLine: 'Dindigul–Madurai Line',
        taRole: 'காந்திகிராம கிராமியப் பல்கலைக்கழகம், சின்னாளபட்டி மற்றும் ஆத்தூர் பகுதி நிலையம்.',
        enRole: 'Gateway to Gandhigram Rural Institute, Chinnalapatti weavers & Athoor belt.',
      },
    ],
    routes: [
      {
        id: 'rail-chennai',
        code: 'MAS/MS',
        taName: 'சென்னை வழித்தடம்',
        enName: 'Chennai Corridor',
        distance: '431 km',
        duration: '5 hr 30 min – 6 hr 45 min',
        taCorridor: 'திண்டுக்கல் (DG) – திருச்சி – விழுப்புரம் – தாம்பரம் – சென்னை எழும்பூர் (MS)',
        enCorridor: 'Dindigul (DG) – Trichy – Villupuram – Tambaram – Chennai Egmore (MS)',
        taHighlights: [
          'வந்தே பாரத், வைகை, பாண்டியன், நெல்லை, முத்துநகர், பொதிகை, பல்லவன்/தேஜஸ் இணைப்பு ரயில்கள்.',
          'இரட்டை மின்மயமாக்கப்பட்ட அதிவேக அகல ரயில் பாதை.',
        ],
        enHighlights: [
          'Served by Vande Bharat, Vaigai, Pandian, Pearl City, Nellai, Pothigai & Guruvayur Express.',
          'Fully double-tracked electrified mainline with high punctuality.',
        ],
        taTransferTip: 'பழனியிலிருந்து சென்னை எழும்பூருக்கு நேரடி தினசரி பழனி எக்ஸ்பிரஸ் (PLNI–ODC–DG–MS) இயங்குகிறது.',
        enTransferTip: 'Direct daily Chennai–Palani Express also connects PLNI and ODC directly to Chennai Egmore.',
      },
      {
        id: 'rail-madurai',
        code: 'MDU',
        taName: 'மதுரை & கன்னியாகுமரி வழித்தடம்',
        enName: 'Madurai & Kanyakumari',
        distance: '62 km',
        duration: '50 min',
        taCorridor: 'திண்டுக்கல் (DG) – அம்பாத்துறை (ABI) – கொடைக்கானல் ரோடு (KQN) – மதுரை (MDU)',
        enCorridor: 'Dindigul (DG) – Ambaturai (ABI) – Kodaikanal Road (KQN) – Madurai (MDU)',
        taHighlights: [
          'தினமும் 35-க்கும் மேற்பட்ட விரைவு மற்றும் பயணிகள் ரயில்கள்.',
          'திருநெல்வேலி, தூத்துக்குடி, ராமேஸ்வரம், நாகர்கோவில் மற்றும் திருவனந்தபுரம் நேரடி இணைப்பு.',
        ],
        enHighlights: [
          'Over 35 daily express and passenger trains connecting South Tamil Nadu.',
          'Direct rail access onward to Rameswaram, Tirunelveli, Tuticorin, and Kanyakumari.',
        ],
        taTransferTip: 'கொடைக்கானல் செல்லும் பயணிகள் KQN நிலையத்தில் இறங்கி வத்தலகுண்டு வழியே பேருந்து/டாக்ஸி பிடிக்கலாம்.',
        enTransferTip: 'Kodaikanal travelers disembark at KQN for direct taxis and mountain buses via Batlagundu.',
      },
      {
        id: 'rail-coimbatore',
        code: 'CBE',
        taName: 'கோயம்புத்தூர் & பாலக்காடு',
        enName: 'Coimbatore & Palakkad',
        distance: '158 km',
        duration: '3 hr 10 min',
        taCorridor: 'திண்டுக்கல் (DG) – ஒட்டன்சத்திரம் (ODC) – பழனி (PLNI) – பொள்ளாச்சி – கோவை (CBE)',
        enCorridor: 'Dindigul (DG) – Oddanchatram (ODC) – Palani (PLNI) – Pollachi – Coimbatore (CBE)',
        taHighlights: [
          'அமிர்தா, மதுரை–கோவை, திருச்செந்தூர்–பாலக்காடு, திருவனந்தபுரம் விரைவு ரயில்கள்.',
          'மேற்குத் தொடர்ச்சி மலை அடிவார அழகிய ரயில் பயணம்.',
        ],
        enHighlights: [
          'Served by Madurai–Coimbatore, Palakkad–Tiruchendur, Amrita & Mettupalayam trains.',
          'Scenic electrified rail route passing coconut groves and Palani foothills.',
        ],
        taTransferTip: 'கொச்சி, எர்ணாகுளம் மற்றும் திருவனந்தபுரம் செல்பவர்களுக்கு பொள்ளாச்சி – பாலக்காடு மிக எளிதான வழித்தடம்.',
        enTransferTip: 'Seamless rail link into Kerala via Pollachi & Palakkad Junction.',
      },
      {
        id: 'rail-bengaluru',
        code: 'SBC/SMVB',
        taName: 'பெங்களூரு & மைசூரு',
        enName: 'Bengaluru & Mysuru',
        distance: '372 km',
        duration: '7 hr 15 min',
        taCorridor: 'திண்டுக்கல் (DG) – கரூர் – நாமக்கல் – சேலம் – ஓசூர் – பெங்களூரு (SBC/SMVB)',
        enCorridor: 'Dindigul (DG) – Karur – Namakkal – Salem – Hosur – Bengaluru (SBC/SMVB)',
        taHighlights: [
          'தூத்துக்குடி–மைசூரு, நாகர்கோவில்–பெங்களூரு, கன்னியாகுமரி–பெங்களூரு மற்றும் மதுரை–பெங்களூரு வந்தே பாரத்.',
          'தினசரி இரவு நேர ரயில்களால் IT மற்றும் தொழில் பயணிகளுக்கு பெரும் வசதி.',
        ],
        enHighlights: [
          'Served by Madurai–Bengaluru Vande Bharat, Tuticorin–Mysuru & Nagercoil–Bengaluru Express.',
          'Convenient overnight departures arriving in Bengaluru by early morning.',
        ],
        taTransferTip: 'கரூர்–நாமக்கல்–சேலம் நேரடி வழித்தடம் ஈரோடு சுற்றலைத் தவிர்த்து 1.5 மணி நேரத்தைச் சேமிக்கிறது.',
        enTransferTip: 'Direct Karur–Namakkal–Salem alignment saves over 90 minutes versus the older Erode loop.',
      },
      {
        id: 'rail-mumbai',
        code: 'CSMT/LTT',
        taName: 'மும்பை வழித்தடம்',
        enName: 'Mumbai Corridor',
        distance: '1,655 km',
        duration: '26 – 28 hrs',
        taCorridor: 'திண்டுக்கல் (DG) – கரூர் – ஈரோடு – கிருஷ்ணராஜபுரம் – புனே – மும்பை (CSMT/LTT)',
        enCorridor: 'Dindigul (DG) – Karur – Erode – Dharmavaram – Pune – Mumbai (CSMT/LTT)',
        taHighlights: [
          'நாகர்கோவில்–மும்பை CSMT மற்றும் மதுரை–லோக்மான்ய திலக் (LTT) சூப்பர்ஃபாஸ்ட் ரயில்கள்.',
          'புனே, சோலாப்பூர் மற்றும் மும்பை பெருநகரத்துடன் நேரடி இணைப்பு.',
        ],
        enHighlights: [
          'Connected by Nagercoil–Mumbai CSMT Express and Madurai–LTT Superfast services.',
          'Direct broad-gauge access to Pune, Solapur, Kalyan, and Mumbai.',
        ],
        taTransferTip: 'திண்டுக்கல் சந்திப்பில் (DG) முன்பதிவு மையம் மற்றும் டிஜிட்டல் பயணிகள் வசதி உள்ளது.',
        enTransferTip: 'Dindigul Junction provides full computerized PRS counters and AC waiting halls.',
      },
      {
        id: 'rail-delhi',
        code: 'NZM/NDLS',
        taName: 'புதுடெல்லி வழித்தடம்',
        enName: 'New Delhi Corridor',
        distance: '2,540 km',
        duration: '36 – 39 hrs',
        taCorridor: 'திண்டுக்கல் (DG) – திருச்சி – சென்னை – விஜயவாடா – நாக்பூர் – ஹஸ்ரத் நிஜாமுதீன் (NZM)',
        enCorridor: 'Dindigul (DG) – Trichy – Chennai – Vijayawada – Nagpur – Hazrat Nizamuddin (NZM)',
        taHighlights: [
          'திருக்குறள் சூப்பர்ஃபாஸ்ட் (கன்னியாகுமரி–நிஜாமுதீன்) மற்றும் தமிழ்நாடு சம்பர்க் கிராந்தி எக்ஸ்பிரஸ்.',
          'ஹைதராபாத், நாக்பூர், போபால், ஆக்ரா மற்றும் புதுடெல்லியுடன் நேரடி ரயில் இணைப்பு.',
        ],
        enHighlights: [
          'Served by Thirukkural Superfast Express and Tamil Nadu Sampark Kranti Express.',
          'Direct north-south link covering Vijayawada, Nagpur, Bhopal, Agra, and Delhi.',
        ],
        taTransferTip: 'திண்டுக்கல் சந்திப்பிலிருந்து வட இந்திய மாநிலங்களுக்கு செல்ல வாரத்திற்கு பல சூப்பர்ஃபாஸ்ட் ரயில்கள் உள்ளன.',
        enTransferTip: 'Multiple bi-weekly and weekly superfast trains stop at DG with full pantry service.',
      },
    ],
  },
  {
    id: 'transit-roadways',
    iconName: 'road',
    tone: 'emerald',
    taLabel: 'சாலை & நெடுஞ்சாலைகள்',
    enLabel: 'Roadways & Highways',
    taShort: 'NH-44 · NH-83 · NH-183',
    enShort: 'NH-44 · NH-83 · NH-183',
    taTitle: 'சாலை மார்க்கம் & தேசிய நெடுஞ்சாலை மையம்',
    enTitle: 'Roadways, National Highways & Bus Hubs',
    taOverview:
      'தமிழ்நாட்டின் மைய நெடுஞ்சாலைச் சந்திப்பாக விளங்கும் திண்டுக்கல் வழியே NH-44, NH-83, NH-183, SH-35 மற்றும் கரூர் நெடுஞ்சாலைகள் இணைகின்றன. காமராஜர் மத்திய பேருந்து நிலையம் 24×7 இயங்குகிறது.',
    enOverview:
      'Sitting at Tamil Nadu’s strategic crossroads, Dindigul unites NH-44, NH-83, NH-183, SH-35, and the Karur Highway, supported by the 24×7 Kamarajar Central Bus Stand and 4 taluk bus hubs.',
    heroImage: highwayImg,
    routes: [
      {
        id: 'road-nh44',
        code: 'NH-44',
        taName: 'NH-44 வடக்கு–தெற்கு பெருவழி',
        enName: 'NH-44 North–South Corridor',
        distance: '65 km (Madurai) · 430 km (Chennai)',
        duration: '1 hr (Madurai) · 6.5 hrs (Chennai)',
        taCorridor: 'சென்னை – திருச்சி – திண்டுக்கல் – மதுரை – திருநெல்வேலி – கன்னியாகுமரி',
        enCorridor: 'Chennai – Trichy – Dindigul – Madurai – Tirunelveli – Kanyakumari',
        taHighlights: [
          'இந்தியாவின் மிக நீளமான வடக்கு–தெற்கு 4/6 வழி தேசிய நெடுஞ்சாலை (பழைய NH-7).',
          'திண்டுக்கல் புறவழிச்சாலை வழியே தடையற்ற அதிவேகப் போக்குவரத்து மற்றும் இரவு நேர விளக்கு வசதி.',
          'காமராஜர் மத்திய பேருந்து நிலையத்திலிருந்து மதுரை, திருச்சி, சென்னைக்கு 24×7 பேருந்துகள்.',
        ],
        enHighlights: [
          'India’s flagship North–South 4/6-lane divided expressway (formerly NH-7).',
          'Smooth Dindigul Bypass with grade separators, toll plazas, and roadside amenities.',
          'Round-the-clock TNSTC & SETC express services from Kamarajar Central Bus Stand.',
        ],
        taTransferTip: 'மத்திய பேருந்து நிலையம் (காமராஜர் நிலையம்) NH-44 புறவழிச்சாலையிலிருந்து வெறும் 4 கி.மீ தொலைவில் உள்ளது.',
        enTransferTip: 'Kamarajar Central Bus Stand sits 4 km off the NH-44 bypass with rapid town bus feeder links.',
      },
      {
        id: 'road-nh83',
        code: 'NH-83',
        taName: 'NH-83 மேற்கு – டெல்டா வழித்தடம்',
        enName: 'NH-83 Coimbatore–Palani–Trichy',
        distance: '58 km (Palani) · 152 km (Coimbatore)',
        duration: '1 hr 15 min (Palani) · 3 hrs 15 min (CBE)',
        taCorridor: 'கோவை – பொள்ளாச்சி – பழனி – ஒட்டன்சத்திரம் – திண்டுக்கல் – திருச்சி',
        enCorridor: 'Coimbatore – Pollachi – Palani – Oddanchatram – Dindigul – Trichy',
        taHighlights: [
          'கொங்கு மண்டலத்தையும் காவிரி டெல்டாவையும் திண்டுக்கல் வழியே இணைக்கும் முக்கிய தேசிய நெடுஞ்சாலை.',
          'ஒட்டன்சத்திரம் காய்கறி சந்தை மற்றும் பழனி கோயிலுக்கான விரிவுபடுத்தப்பட்ட 4-வழி சாலை.',
          'பழனி பேருந்து நிலையம் & ஒட்டன்சத்திரம் பேருந்து முனையம் முக்கிய மையங்கள்.',
        ],
        enHighlights: [
          'Widened modern highway linking the Kongu industrial belt with the Cauvery Delta through Dindigul.',
          'Dedicated freight lifeline for Oddanchatram Vegetable Market and Palani pilgrimage traffic.',
          'Key terminals: Palani Bus Stand, Oddanchatram Hub, and Dindigul Central Bus Stand.',
        ],
        taTransferTip: 'பழனி தைப்பூசம் & பங்குனி உத்திரம் காலங்களில் 5 நிமிடத்திற்கு ஒரு சிறப்புப் பேருந்துகள் இயக்கப்படுகின்றன.',
        enTransferTip: 'Extra shuttle buses run every 5 minutes during Thaipoosam and Panguni Uthiram festivals.',
      },
      {
        id: 'road-nh183',
        code: 'NH-183',
        taName: 'NH-183 மலை & கேரள வழித்தடம்',
        enName: 'NH-183 Kodaikanal–Theni–Kumily',
        distance: '95 km (Kodaikanal) · 138 km (Kumily)',
        duration: '2 hr 45 min (Kodai) · 3 hr 30 min (Kumily)',
        taCorridor: 'திண்டுக்கல் – செம்பட்டி – வத்தலகுண்டு – கொடைக்கானல் / தேனி – குமுளி',
        enCorridor: 'Dindigul – Sembatti – Batlagundu – Kodaikanal / Theni – Kumily',
        taHighlights: [
          'வத்தலகுண்டு (38 கி.மீ) கொடைக்கானல் மலைப்பாதையின் அதிகாரப்பூர்வ அடிவார நுழைவாயில்.',
          'காட்ரோடு வழியே 57 கி.மீ அழகிய மலைப் பயணம் (பண்ணைக்காடு / பெருமாள்மலை வழியே கொடைக்கானல்).',
          'தேனி, கம்பம், தேக்கடி மற்றும் சபரிமலை கேரள எல்லைக்கு நேரடி இணைப்பு.',
        ],
        enHighlights: [
          'Batlagundu (38 km) serves as the primary foothill gateway to the scenic 57 km Kodaikanal Ghat Road.',
          'Well-maintained hill bends with safety barriers, viewpoints, and forest checkpoints.',
          'Direct route onward to Theni, Cumbum Valley, Thekkady, and Kumily (Kerala border).',
        ],
        taTransferTip: 'வத்தலகுண்டு பேருந்து நிலையத்திலிருந்து கொடைக்கானலுக்கு 20 நிமிடத்திற்கு ஒரு மலைப் பேருந்துகள் இயக்கப்படுகின்றன.',
        enTransferTip: 'Dedicated hill-climb TNSTC buses depart Batlagundu every 20 mins starting 4:30 AM.',
      },
      {
        id: 'road-sh35',
        code: 'SH-35',
        taName: 'SH-35 நத்தம் – காரைக்குடி சாலை',
        enName: 'SH-35 Dindigul–Natham–Karaikudi',
        distance: '36 km (Natham) · 92 km (Karaikudi)',
        duration: '50 min (Natham) · 2 hrs (Karaikudi)',
        taCorridor: 'திண்டுக்கல் – சாணார்பட்டி – நத்தம் – சிங்கம்புணரி – திருப்பத்தூர் – காரைக்குடி',
        enCorridor: 'Dindigul – Sanarpatti – Natham – Singampunari – Tiruppattur – Karaikudi',
        taHighlights: [
          'கரந்தமலை, சிறுமலை கிழக்கு அடிவாரம் மற்றும் ஜல்லிக்கட்டு கிராமங்களை இணைக்கும் பசுமை மாநில நெடுஞ்சாலை.',
          'நத்தம் – மதுரை 4 வழி மேம்பால விரைவுச்சாலை இணைப்பு.',
          'செட்டிநாடு (காரைக்குடி) & சிவகங்கை மாவட்டத்திற்கு குறுக்கு வழித்தடம்.',
        ],
        enHighlights: [
          'Scenic state highway cutting through Sanarpatti, Karantha Malai foothills, and Jallikattu heartland.',
          'Connects to the 4-lane Natham–Madurai elevated corridor for rapid southern access.',
          'Direct eastward route to Singampunari, Tiruppattur, and Chettinad (Karaikudi).',
        ],
        taTransferTip: 'நத்தம் பேருந்து நிலையம் கிழக்கு திண்டுக்கல் கிராமங்கள் மற்றும் மாரியம்மன் கோயிலுக்கான முக்கிய மையம்.',
        enTransferTip: 'Natham Bus Depot connects all eastern foothill villages, Ayyanar Falls, and Madurai.',
      },
      {
        id: 'road-karur',
        code: 'SH-74 / NH-44',
        taName: 'திண்டுக்கல் – கரூர் நெடுஞ்சாலை',
        enName: 'Dindigul–Karur Highway',
        distance: '74 km',
        duration: '1 hr 20 min',
        taCorridor: 'திண்டுக்கல் – வேடசந்தூர் – குஜிலியம்பாறை – அரவாக்குறிச்சி – கரூர்',
        enCorridor: 'Dindigul – Vedasandur – Gujiliamparai – Aravakurichi – Karur',
        taHighlights: [
          'திண்டுக்கல் – கரூர் – நாமக்கல் – சேலம் – பெங்களூரு செல்லும் பிரதான 4 வழித் தடம்.',
          'வேடசந்தூர் மற்றும் குஜிலியம்பாறை வட்டங்களின் வேளாண் & ஜவுளி வணிக உயிர்நாடி.',
          'திண்டுக்கல் மத்திய பேருந்து நிலையத்திலிருந்து 10 நிமிடத்திற்கு ஒரு கரூர் / சேலம் பேருந்துகள்.',
        ],
        enHighlights: [
          'Fast 4-lane corridor linking Dindigul directly to Karur, Namakkal, Salem, and Bengaluru.',
          'Commercial backbone for Vedasandur spinning mills and Gujiliamparai dryland farms.',
          'High-frequency TNSTC buses run every 10 minutes between Dindigul and Karur.',
        ],
        taTransferTip: 'வடக்கு மற்றும் பெங்களூரு செல்லும் அனைத்து SETC மற்றும் ஆம்னி பேருந்துகளும் இச்சாலை வழியாகவே செல்கின்றன.',
        enTransferTip: 'All north-bound Salem, Hosur & Bengaluru buses operate along this smooth 4-lane stretch.',
      },
    ],
  },
];

// ============================================================================
// PART 1 OF 100 TILES: 6 TRANSIT TILES + 24 HILLS, FALLS & DAMS TILES (30)
// ============================================================================
export const TRANSIT_AND_HILLS_TILES: EncyclopediaTile[] = [
  // --- 6 TRANSIT TILES ---
  {
    id: 'enc-001',
    category: 'transit',
    iconName: 'plane',
    tone: 'sky',
    taLabel: 'விமான நிலைய வழிகாட்டி',
    enLabel: 'Airports to Dindigul',
    taTitle: 'திண்டுக்கல் விமானப் போக்குவரத்து வழிகாட்டி',
    enTitle: 'Airways Gateway to Dindigul (IXM · TRZ · CJB · MAA)',
    taTaluk: 'திண்டுக்கல் மாவட்டம்',
    enTaluk: 'District-Wide Transit',
    distanceKm: '75–155 km',
    taRoute: 'மதுரை (75 கி.மீ) · திருச்சி (100 கி.மீ) · கோவை (155 கி.மீ)',
    enRoute: 'Madurai (75 km) · Trichy (100 km) · Coimbatore (155 km)',
    taHistory:
      'தமிழகத்தின் மையப்பகுதியில் அமைந்துள்ள திண்டுக்கல் மாவட்டம், தென் மற்றும் மேற்கு தமிழகத்தின் 4 முக்கிய விமான நிலையங்களால் சூழப்பட்டு உலகப் பயணிகளுக்கு எளிதாக அணுகக்கூடிய மாவட்டமாக வளர்ந்துள்ளது.',
    enHistory:
      'Strategically positioned in central-south Tamil Nadu, Dindigul enjoys rapid access from four international and domestic airports, enabling year-round pilgrimage, eco-tourism, and export trade.',
    taCulture:
      'நிலக்கோட்டை மலர்கள், கொடைக்கானல் மலைப்பூண்டு, ஒட்டன்சத்திரம் காய்கறிகள் மற்றும் திண்டுக்கல் தோல் & பூட்டு தயாரிப்புகள் திருச்சி, மதுரை விமான சரக்கு வழியே உலக நாடுகளுக்கு ஏற்றுமதியாகின்றன.',
    enCulture:
      'Nilakottai jasmine, Kodaikanal hill garlic, Oddanchatram fresh produce, and artisanal textiles move via Madurai and Trichy air cargo hubs to global markets.',
    taTips:
      'கொடைக்கானல் பயணிகள் மதுரை விமான நிலையத்தையும் (IXM), பழனி பக்தர்கள் கோவை (CJB) அல்லது திருச்சி (TRZ) விமான நிலையத்தையும் தேர்வு செய்வது பயண நேரத்தைச் சேமிக்கும்.',
    enTips:
      'Choose Madurai (IXM) for fastest access to Dindigul & Kodaikanal, Trichy (TRZ) for Singapore/Gulf flights, and Coimbatore (CJB) for Palani Temple visits.',
    photos: makeGallery(['highway', 'kodaikanal', 'rockfort'], 'விமானப் போக்குவரத்து', 'Airways Gateway'),
  },
  {
    id: 'enc-002',
    category: 'transit',
    iconName: 'train',
    tone: 'indigo',
    taLabel: 'திண்டுக்கல் சந்திப்பு (DG)',
    enLabel: 'Dindigul Junction (DG)',
    taTitle: 'திண்டுக்கல் ரயில் சந்திப்பு (DG — 5 திசை மையம்)',
    enTitle: 'Dindigul Railway Junction (DG)',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '0 km',
    taRoute: 'ரயில் நிலைய சாலை, திண்டுக்கல் நகர் மையம்',
    enRoute: 'Station Road, Central Dindigul City',
    taHistory:
      '1875-ஆம் ஆண்டு தென்னிந்திய ரயில்வேயால் தொடங்கப்பட்ட திண்டுக்கல் சந்திப்பு, இன்று சென்னை, மதுரை, திருச்சி, கோவை (பழனி வழியே) மற்றும் கரூர் என 5 திசை அகல ரயில் பாதைகளை இணைக்கும் முக்கிய NSG-3 சந்திப்பாகும்.',
    enHistory:
      'Opened in 1875 under the South Indian Railway, Dindigul Junction (DG) is a premier 5-way electrified NSG-3 railway hub linking Chennai, Madurai, Trichy, Coimbatore (via Palani), and Karur.',
    taCulture:
      'தினமும் 90-க்கும் மேற்பட்ட ரயில்கள் நின்று செல்லும் இந்நிலையம், பழனி பக்தர்கள், கொடைக்கானல் சுற்றுலாப் பயணிகள் மற்றும் ஜவுளி வணிகர்களின் முக்கிய இணைப்புப் பாலமாகத் திகழ்கிறது.',
    enCulture:
      'Handling over 90 daily trains including Vande Bharat and Pandian Express, DG powers pilgrimage traffic, student commutes to Gandhigram, and district commerce.',
    taTips:
      '5 நடைமேடைகள், குளிரூட்டப்பட்ட காத்திருப்பு அறைகள், 24×7 ஆட்டோ மற்றும் நகரப் பேருந்து வசதிகள் நிலைய வாசலிலேயே உள்ளன.',
    enTips:
      'Equipped with 5 platforms, lifts/escalators, AC retiring rooms, and 24×7 feeder buses to Kamarajar Bus Stand (2.5 km).',
    photos: makeGallery(['highway', 'rockfort', 'palani'], 'திண்டுக்கல் ரயில் சந்திப்பு', 'Dindigul Junction'),
  },
  {
    id: 'enc-003',
    category: 'transit',
    iconName: 'road',
    tone: 'emerald',
    taLabel: 'NH-44 பெருவழிச்சாலை',
    enLabel: 'NH-44 Expressway',
    taTitle: 'தேசிய நெடுஞ்சாலை NH-44 (வடக்கு–தெற்கு பெருவழி)',
    enTitle: 'National Highway NH-44 Corridor',
    taTaluk: 'திண்டுக்கல் · வேடசந்தூர்',
    enTaluk: 'Dindigul & Vedasandur',
    distanceKm: '4 km',
    taRoute: 'திண்டுக்கல் புறவழிச்சாலை (கரூர் – திண்டுக்கல் – மதுரை)',
    enRoute: 'Dindigul Bypass (Karur – Dindigul – Madurai)',
    taHistory:
      'காஷ்மீர் முதல் கன்னியாகுமரி வரை செல்லும் இந்தியாவின் மிக நீளமான தேசிய நெடுஞ்சாலை NH-44, திண்டுக்கல் மாவட்டத்தை வடக்கே கரூர்–சேலம் மற்றும் தெற்கே மதுரை–கன்னியாகுமரியுடன் 4/6 வழி அதிவேகச் சாலையாக இணைக்கிறது.',
    enHistory:
      'India’s longest north-south arterial expressway passes straight across Dindigul District, connecting Karur and Salem in the north with Madurai and Kanyakumari in the south.',
    taCulture:
      'திண்டுக்கல் தொழில் பேட்டைகள், குளிர்பதனக் கிடங்குகள் மற்றும் நெடுஞ்சாலை உணவகங்கள் இச்சாலையைச் சார்ந்து செழித்து வளர்ந்துள்ளன.',
    enCulture:
      'Supports cold-storage agri logistics, textile mills, and iconic Dindigul culinary stopovers along the bypass corridor.',
    taTips:
      'மலைக்கோட்டை மற்றும் நகரப் பகுதிக்குச் செல்ல திண்டுக்கல் வடக்கு (பழனி சாலை) அல்லது தெற்கு (மதுரை சாலை) இணைப்புச் சாலைகளைப் பயன்படுத்தவும்.',
    enTips:
      'Use the Palani Road or Madurai Road interchanges to enter central Dindigul smoothly without city traffic.',
    photos: makeGallery(['highway', 'sirumalai', 'rockfort'], 'NH-44 பெருவழிச்சாலை', 'NH-44 Expressway'),
  },
  {
    id: 'enc-004',
    category: 'transit',
    iconName: 'compass',
    tone: 'teal',
    taLabel: 'NH-83 & NH-183 மலைச்சாலை',
    enLabel: 'NH-83 & NH-183 Routes',
    taTitle: 'NH-83 (கோவை–பழனி) & NH-183 (கொடைக்கானல்–குமுளி)',
    enTitle: 'NH-83 & NH-183 Scenic Highways',
    taTaluk: 'பழனி · ஒட்டன்சத்திரம் · நிலக்கோட்டை',
    enTaluk: 'Palani · Oddanchatram · Nilakottai',
    distanceKm: '12–95 km',
    taRoute: 'திண்டுக்கல் – பழனி (NH-83) & திண்டுக்கல் – வத்தலகுண்டு – கொடைக்கானல் (NH-183)',
    enRoute: 'Dindigul–Palani (NH-83) & Dindigul–Batlagundu–Kodaikanal (NH-183)',
    taHistory:
      'மேற்குத் தொடர்ச்சி மலைகளைக் கடந்து கொங்கு பகுதியையும் கேரள எல்லையையும் திண்டுக்கல்லுடன் இணைக்கும் இரு முக்கிய வர்த்தக மற்றும் சுற்றுலா நெடுஞ்சாலைகள் இவை.',
    enHistory:
      'Two vital scenic corridors linking Dindigul westward to Palani and Pollachi (NH-83) and southwest through Batlagundu up to Kodaikanal and Kumily (NH-183).',
    taCulture:
      'கொடைக்கானல் மலைக்காய்கறிகள், பழனி பக்தர்கள் மற்றும் தேனி ஏலக்காய் வர்த்தகம் இவ்விரு சாலைகள் வழியே தினமும் நடைபெறுகிறது.',
    enCulture:
      'Carries pilgrims to Palani, hill produce from Kodaikanal, and spices from the Western Ghats border.',
    taTips:
      'கொடைக்கானல் மலைப்பாதையில் காலை 6–9 மணிக்குள் பயணிப்பது பனிமூட்டக் காட்சிகளையும் குறைவான போக்குவரத்தையும் தரும்.',
    enTips:
      'Start the Batlagundu–Kodaikanal ghat climb before 8 AM for crisp mist views and light hill traffic.',
    photos: makeGallery(['highway', 'kodaikanal', 'palani'], 'NH-83 & NH-183 நெடுஞ்சாலை', 'NH-83 & NH-183 Highways'),
  },
  {
    id: 'enc-005',
    category: 'transit',
    iconName: 'train',
    tone: 'violet',
    taLabel: 'KQN & பழனி ரயில் மையம்',
    enLabel: 'KQN & Palani Rail Hubs',
    taTitle: 'கொடைக்கானல் ரோடு (KQN) & பழனி (PLNI) ரயில் நிலையங்கள்',
    enTitle: 'Kodaikanal Road (KQN) & Palani (PLNI) Stations',
    taTaluk: 'நிலக்கோட்டை · பழனி',
    enTaluk: 'Nilakottai & Palani',
    distanceKm: '23 / 58 km',
    taRoute: 'KQN (அம்மையநாயக்கனூர், 23 கி.மீ) · PLNI (பழனி நகர், 58 கி.மீ)',
    enRoute: 'KQN (Ammayanaickanur, 23 km) · PLNI (Palani Town, 58 km)',
    taHistory:
      'ஆங்கிலேயர் காலத்தில் கொடைக்கானல் மலைவாசஸ்தல பயணிகளுக்காக 1875-இல் அமைக்கப்பட்ட KQN நிலையமும், பழனி முருகன் கோயில் பக்தர்களுக்கான PLNI நிலையமும் மாவட்டத்தின் இரு முக்கிய நுழைவாயில்கள்.',
    enHistory:
      'Established in the 19th century as the official railhead for Kodaikanal (KQN) and expanded on the electrified Pollachi broad-gauge line for Palani (PLNI).',
    taCulture:
      'அம்மையநாயக்கனூர் (KQN) மலர் & வெற்றிலை வர்த்தகத்துடனும், பழனி நிலையம் தைப்பூச யாத்திரீகர்களுடனும் இணைந்துள்ளது.',
    enCulture:
      'KQN anchors hill transfers and Nilakottai flower dispatches while PLNI welcomes hundreds of thousands of Thaipoosam devotees.',
    taTips:
      'KQN நிலையத்திற்கு வெளியே அரசு மலைப் பேருந்துகள் & வாடகைக் கார்கள் எப்போதும் தயாராக உள்ளன.',
    enTips:
      'Direct TNSTC hill buses and pre-booked taxis wait right outside KQN platform exit for the 80 km Kodaikanal ascent.',
    photos: makeGallery(['palani', 'kodaikanal', 'highway'], 'KQN & பழனி ரயில் நிலையங்கள்', 'KQN & Palani Stations'),
  },
  {
    id: 'enc-006',
    category: 'transit',
    iconName: 'bus',
    tone: 'amber',
    taLabel: 'காமராஜர் பேருந்து நிலையம்',
    enLabel: 'Kamarajar Bus Terminus',
    taTitle: 'பாரத ரத்னா காமராஜர் மத்திய பேருந்து நிலையம், திண்டுக்கல்',
    enTitle: 'Kamarajar Central Bus Stand, Dindigul',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '2.5 km',
    taRoute: 'மெயின் ரோடு, திண்டுக்கல் நகர் மையம் (ரயில் நிலையத்திலிருந்து 2.5 கி.மீ)',
    enRoute: 'Main Road, Central Dindigul (2.5 km from DG Junction)',
    taHistory:
      'தென் தமிழகத்தின் மிகப் பரபரப்பான 24×7 பேருந்து முனையங்களில் ஒன்றான காமராஜர் பேருந்து நிலையம், மாநிலத்தின் 38 மாவட்டங்களுக்கும் கேரளா, கர்நாடகாவுக்கும் நேரடி இணைப்பு வழங்குகிறது.',
    enHistory:
      'One of South Tamil Nadu’s busiest 24×7 public transit hubs, Kamarajar Central Bus Stand operates round-the-clock TNSTC and SETC corridors across Tamil Nadu, Kerala, and Karnataka.',
    taCulture:
      'திண்டுக்கல் நகரின் வணிக இதயமாகத் திகழும் இப்பகுதியைச் சுற்றி பிரபல பிரியாணி உணவகங்கள், பூட்டுக் கடைகள் மற்றும் ஜவுளிச் சந்தைகள் உள்ளன.',
    enCulture:
      'Surrounded by heritage biryani eateries, lock workshops, and spice markets, it is the everyday pulse of TN-57.',
    taTips:
      'பழனி, கொடைக்கானல், நத்தம், சிறுமலை, மதுரை, திருச்சி, கோவை மற்றும் கரூருக்கு தனித்தனி நடைமேடைகள் தெளிவாகப் பிரிக்கப்பட்டுள்ளன.',
    enTips:
      'Dedicated bays clearly separate Madurai, Trichy, Palani/Coimbatore, Kodaikanal, Natham, and Karur departures.',
    photos: makeGallery(['highway', 'biryaniFlowers', 'rockfort'], 'காமராஜர் மத்திய பேருந்து நிலையம்', 'Kamarajar Bus Stand'),
  },

  // --- 24 HILLS, FALLS & DAMS TILES ---
  {
    id: 'enc-007',
    category: 'hills-falls',
    iconName: 'waves',
    tone: 'cyan',
    taLabel: 'கொடைக்கானல் ஏரி',
    enLabel: 'Kodaikanal Lake',
    taTitle: 'கொடைக்கானல் நட்சத்திர ஏரி (மலைகளின் இளவரசி)',
    enTitle: 'Kodaikanal Star Lake (Princess of Hill Stations)',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '95 km',
    taRoute: 'NH-183 வழியே வத்தலகுண்டு – பெருமாள்மலை – கொடைக்கானல்',
    enRoute: 'NH-183 via Batlagundu – Perumalmalai – Kodaikanal',
    taHistory:
      '1863-ஆம் ஆண்டு அப்போதைய மதுரை மாவட்ட ஆட்சியர் சர் வெரே ஹென்றி லெவிங்கே அவர்களால் 60 ஏக்கர் பரப்பளவில் நட்சத்திர வடிவில் உருவாக்கப்பட்ட செயற்கை ஏரி.',
    enHistory:
      'Engineered in 1863 by Sir Vere Henry Levinge, then Collector of Madurai, this iconic 60-acre star-shaped man-made lake sits at 2,285 metres above sea level.',
    taCulture:
      'படகு சவாரி, 5 கி.மீ ஏரி நடைப்பயணம், சைக்கிள் சவாரி மற்றும் குதிரை சவாரி மூலம் உள்ளூர் மலைவாழ் குடும்பங்களுக்கு முக்கிய சுற்றுலா வாழ்வாதாரமாக உள்ளது.',
    enCulture:
      'Rowing boats, pedal boats, cycling loops, and horseback walks sustain hundreds of local Kodaikanal artisan and guide families.',
    taTips:
      'அதிகாலை 6:30–8:30 மணிக்குள் ஏரியைச் சுற்றி நடைப்பயிற்சி செய்வது பனி மூடிய நீர்நிலை அழகை ரசிக்க மிகச்சிறந்தது.',
    enTips:
      'Walk or cycle the 5 km lakeside loop before 8:30 AM for golden mist reflections and tranquil mountain air.',
    photos: makeGallery(['kodaikanal', 'waterfalls', 'sirumalai'], 'கொடைக்கானல் நட்சத்திர ஏரி', 'Kodaikanal Star Lake'),
  },
  {
    id: 'enc-008',
    category: 'hills-falls',
    iconName: 'mountain',
    tone: 'emerald',
    taLabel: 'பில்லர் ராக்ஸ்',
    enLabel: 'Pillar Rocks',
    taTitle: 'பில்லர் ராக்ஸ் (தூண் பாறைகள்), கொடைக்கானல்',
    enTitle: 'Pillar Rocks, Kodaikanal',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '102 km',
    taRoute: 'கொடைக்கானல் ஏரியிலிருந்து 7 கி.மீ (மோயர் பாயிண்ட் சாலை)',
    enRoute: '7 km from Kodaikanal Lake via Moir Point Road',
    taHistory:
      'சுமார் 400 அடி (122 மீ) உயரத்தில் வானை முட்டும் மூன்று செங்குத்து கிரானைட் தூண் பாறைகள் பழனி மலைத்தொடரின் புவியியல் அதிசயமாகும்.',
    enHistory:
      'Three towering 122-metre (400 ft) vertical granite monoliths standing shoulder-to-shoulder above a dramatic cloud-filled Western Ghats chasm.',
    taCulture:
      'மினி பூங்கா, மேகமூட்டம் சூழ்ந்து விலகும் காட்சி மற்றும் இயற்கை புகைப்படக் கலைஞர்களின் விருப்பத் தலமாகத் திகழ்கிறது.',
    enCulture:
      'Features a manicured terraced garden maintained by Tamil Nadu Forest Department, beloved by nature photographers and families.',
    taTips:
      'காலை 9:30 முதல் 11:30 மணிக்குள் சென்றால் மேகம் விலகி மூன்று தூண்களும் தெளிவாகத் தெரியும்; மாலையில் அடர் பனிமூட்டம் சூழும்.',
    enTips:
      'Visit between 9:30 AM and 11:30 AM before afternoon valley clouds roll across the granite spires.',
    photos: makeGallery(['kodaikanal', 'sirumalai', 'waterfalls'], 'பில்லர் ராக்ஸ்', 'Pillar Rocks'),
  },
  {
    id: 'tour-guna',
    category: 'hills-falls',
    iconName: 'compass',
    tone: 'slate',
    taLabel: 'குணா குகை',
    enLabel: 'Guna Cave',
    taTitle: 'குணா குகை (டெவில்ஸ் கிச்சன்), கொடைக்கானல்',
    enTitle: 'Guna Cave (Devil’s Kitchen), Kodaikanal',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '103 km',
    taRoute: 'பில்லர் ராக்ஸ் சாலையில் 1.5 கி.மீ தொலைவு (பசுமை சோலைக் காடு)',
    enRoute: '1.5 km past Pillar Rocks along Shola Forest Road',
    taHistory:
      '1821-ஆம் ஆண்டு பி.எஸ். வார்டு என்பவரால் பதிவு செய்யப்பட்ட இந்த ஆழமான பாறைப் பிளவு, 1991 தமிழ்த் திரைப்படமான "குணா" படப்பிடிப்பிற்குப் பிறகு குணா குகை எனப் புகழ்பெற்றது.',
    enHistory:
      'First documented by British officer B.S. Ward in 1821 as Devil’s Kitchen, these deep clefts between Pillar Rocks became famous across South India as Guna Cave.',
    taCulture:
      'பழமையான சோலை மரங்களின் வேர்கள் பின்னிப் பிணைந்த மாயக் காட்சி, கொடைக்கானலின் மிக முக்கிய சுற்றுலா அடையாளங்களில் ஒன்றாகும்.',
    enCulture:
      'Renowned for gnarled centuries-old shola tree roots draping mossy boulders, drawing cinema and nature enthusiasts year-round.',
    taTips:
      'பாதுகாப்புக் காரணங்களுக்காக குகைக்குள் இறங்கத் தடை உள்ளது; வனத்துறையின் பாதுகாப்பான பார்வை மேடையிலிருந்து ரசிக்கவும்.',
    enTips:
      'Stay strictly behind Forest Department safety railings; morning sunlight filtering through the shola canopy is magical.',
    photos: makeGallery(['kodaikanal', 'sirumalai', 'waterfalls'], 'குணா குகை', 'Guna Cave'),
  },
  {
    id: 'enc-010',
    category: 'hills-falls',
    iconName: 'trees',
    tone: 'emerald',
    taLabel: 'மன்னவனூர் ஏரி',
    enLabel: 'Mannavanur Eco-Lake',
    taTitle: 'மன்னவனூர் ஏரி & செம்மறி ஆடு ஆராய்ச்சிப் பண்ணை',
    enTitle: 'Mannavanur Lake & Eco-Tourism Meadows',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '128 km',
    taRoute: 'கொடைக்கானல் – பூம்பாறை – மன்னவனூர் (34 கி.மீ)',
    enRoute: 'Kodaikanal – Poombarai – Mannavanur (34 km)',
    taHistory:
      'கடல் மட்டத்திலிருந்து 1,880 மீ உயரத்தில் பசுமைப் புல்வெளிகளுக்கு நடுவே அமைந்துள்ள மன்னவனூர் ஏரி மற்றும் மத்திய செம்மறி ஆடு & முயல் ஆராய்ச்சி நிலையம் புகழ்பெற்றவை.',
    enHistory:
      'Nestled at 1,880 m amid rolling eucalyptus and pine grasslands, Mannavanur houses a pristine alpine lake and the Southern Regional Sheep & Rabbit Research Station.',
    taCulture:
      'பரிசல் சவாரி, ஆர்கானிக் மலைப்பூண்டு & கேரட் சாகுபடி மற்றும் மலைவாழ் விவசாயக் கிராம வாழ்வியல் இங்கு பாதுகாக்கப்படுகிறது.',
    enCulture:
      'Known for peaceful coracle rides, organic terrace farming of hill garlic and carrots, and sustainable rural eco-tourism.',
    taTips:
      'காலை 9:00 முதல் மாலை 4:30 வரை திறந்திருக்கும்; பூம்பாறை மற்றும் மன்னவனூரை ஒரே நாளில் இணைத்துப் பார்வையிடலாம்.',
    enTips:
      'Combine with Poombarai in a half-day loop; carry a light sweater even in summer afternoons.',
    photos: makeGallery(['kodaikanal', 'waterfalls', 'sirumalai'], 'மன்னவனூர் ஏரி', 'Mannavanur Lake'),
  },
  {
    id: 'enc-011',
    category: 'hills-falls',
    iconName: 'landmark',
    tone: 'amber',
    taLabel: 'பூம்பாறை கிராமம்',
    enLabel: 'Poombarai Village',
    taTitle: 'பூம்பாறை படிக்கட்டு விவசாய கிராமம் & குழந்தை வேலப்பர் கோயில்',
    enTitle: 'Poombarai Terraced Village & Kuzhanthai Velappar',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '113 km',
    taRoute: 'கொடைக்கானல் நகரிலிருந்து 18 கி.மீ (மன்னவனூர் சாலை)',
    enRoute: '18 km from Kodaikanal Town along Mannavanur Road',
    taHistory:
      'சுமார் 3,000 ஆண்டுகள் பழமையானதாகப் போற்றப்படும் குழந்தை வேலப்பர் (முருகன்) கோயில், போகர் சித்தரால் நவபாஷாண வழிபாட்டு மரபுடன் தொடர்புடையது.',
    enHistory:
      'Home to the ancient Kuzhanthai Velappar Murugan Temple linked to Siddhar Bogar, Poombarai showcases dramatic amphitheatre-like terraced farming valleys.',
    taCulture:
      'புவிசார் குறியீடு (GI) பெற்ற கொடைக்கானல் மலைப்பூண்டு விளைவிக்கப்படும் முதன்மைக் கிராமம் பூம்பாறை ஆகும்.',
    enCulture:
      'Heartland of GI-tagged Kodaikanal Malai Poondu (hill garlic), with vibrant stepped fields and annual Ther Thiruvizha car festival.',
    taTips:
      'பூம்பாறை வியூ பாயிண்டில் நின்று வண்ணமயமான மலைக் கிராம வீடுகளையும் படிக்கட்டுத் தோட்டங்களையும் காணத் தவறாதீர்கள்.',
    enTips:
      'Stop at Poombarai Valley Viewpoint for panoramic photographs of terraced garlic farms and pastel mountain houses.',
    photos: makeGallery(['kodaikanal', 'palani', 'giTreasures'], 'பூம்பாறை கிராமம்', 'Poombarai Village'),
  },
  {
    id: 'enc-012',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'teal',
    taLabel: 'பேரிஜம் ஏரி',
    enLabel: 'Berijam Lake',
    taTitle: 'பேரிஜம் வனப் பாதுகாப்பு ஏரி, கொடைக்கானல்',
    enTitle: 'Berijam Lake Reserve Forest',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '116 km',
    taRoute: 'கொடைக்கானல் – பில்லர் ராக்ஸ் – பேரிஜம் (21 கி.மீ வனச்சாலை)',
    enRoute: '21 km from Kodaikanal via Pillar Rocks Forest Checkpost',
    taHistory:
      '1867-இல் கட்டப்பட்ட அணையால் உருவான பேரிஜம் ஏரி, பெரியகுளம் நகருக்கு குடிநீர் வழங்கும் மிகத் தூய்மையான பாதுகாக்கப்பட்ட வன நீர்த்தேக்கமாகும்.',
    enHistory:
      'Formed by a stone dam built in 1867 across a pristine shola wetland, Berijam Lake supplies drinking water to Periyakulam and shelters endangered Western Ghats wildlife.',
    taCulture:
      'இந்திய காட்டெருமை (Gaur), நீலகிரி கருமந்தி, மலபார் அணில் மற்றும் அரிய மருத்துவத் தாவரங்கள் நிறைந்த சூழல் மண்டலம்.',
    enCulture:
      'Habitat of Indian Gaur, Nilgiri Langur, Malabar Giant Squirrel, and rare shola orchids under strict zero-plastic conservation.',
    taTips:
      'வனத்துறை அனுமதிச் சீட்டு காலை 9:00 மணி முதல் வழங்கப்படும்; பிளாஸ்டிக் பொருட்கள் மற்றும் சத்தத்திற்கு முற்றிலும் தடை.',
    enTips:
      'Forest Department entry permits open around 9 AM (closed Tuesdays); strictly eco-sensitive zero-plastic zone.',
    photos: makeGallery(['waterfalls', 'kodaikanal', 'sirumalai'], 'பேரிஜம் ஏரி', 'Berijam Lake'),
  },
  {
    id: 'enc-013',
    category: 'hills-falls',
    iconName: 'mountain',
    tone: 'indigo',
    taLabel: 'வட்டக்கானல் & டால்பின் நோஸ்',
    enLabel: 'Vattakanal & Dolphin’s Nose',
    taTitle: 'வட்டக்கானல் அருவி & டால்பின் நோஸ் சிகரம்',
    enTitle: 'Vattakanal Falls & Dolphin’s Nose Cliff',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '101 km',
    taRoute: 'கொடைக்கானல் ஏரியிலிருந்து 6 கி.மீ (பாம்பார் சாலை)',
    enRoute: '6 km from Kodaikanal Lake via Pambarpuram',
    taHistory:
      '6,600 அடி ஆழப் பள்ளத்தாக்கின் மேல் டால்பின் மூக்கு வடிவில் நீண்டிருக்கும் தட்டையான பாறை மற்றும் எக்கோ பாயிண்ட், மலையேற்றப் பிரியர்களின் சொர்க்கம்.',
    enHistory:
      'A dramatic flat granite outcrop projecting over a 6,600-foot Western Ghats gorge, flanked by Vattakanal Falls and Pine Forest trails.',
    taCulture:
      'சிறிய மலைக்கிராமத் தேநீர்க் கடைகள், இயற்கை மலையேற்ற வழிகாட்டிகள் மற்றும் பறவை நோக்காளர்களின் விருப்பப் பகுதி.',
    enCulture:
      'Celebrated for misty shola treks, mountain-grown cardamom tea stalls, and dramatic cloud-sea sunrises.',
    taTips:
      'பாறை நடைப்பாதை சுமார் 1.2 கி.மீ செங்குத்தான இறக்கம் கொண்டது; வலுவான காலணி அணிந்து காலை நேரத்தில் செல்லவும்.',
    enTips:
      'Wear gripping walking shoes for the 1.2 km forest footpath; continue 300 m further to Echo Rock for panoramic views.',
    photos: makeGallery(['kodaikanal', 'waterfalls', 'sirumalai'], 'வட்டக்கானல் & டால்பின் நோஸ்', 'Vattakanal & Dolphin’s Nose'),
  },
  {
    id: 'enc-014',
    category: 'hills-falls',
    iconName: 'flower',
    tone: 'violet',
    taLabel: 'குறிஞ்சி ஆண்டவர் & பூ',
    enLabel: 'Kurinji Andavar & Bloom',
    taTitle: 'குறிஞ்சி ஆண்டவர் கோயில் & 12 ஆண்டு நீலக்குறிஞ்சி',
    enTitle: 'Kurinji Andavar Temple & 12-Year Kurinji Bloom',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '98 km',
    taRoute: 'கொடைக்கானல் ஏரியிலிருந்து 3.5 கி.மீ',
    enRoute: '3.5 km from Kodaikanal Lake',
    taHistory:
      '1936-ஆம் ஆண்டு லேடி லீலாவதி இராமநாதன் அவர்களால் குறிஞ்சி நிலக் கடவுள் முருகனுக்கு அமைக்கப்பட்ட இக்கோயில், பழனி சமவெளி மற்றும் வைகை அணையைக் காணும் அற்புதக் காட்சியைத் தருகிறது.',
    enHistory:
      'Built in 1936 by Lady Leelavathi Ramanathan dedicated to Lord Murugan as deity of the Kurinji mountain landscape, offering sweeping views toward Palani plains.',
    taCulture:
      'சங்க இலக்கியங்களில் போற்றப்பட்ட 12 ஆண்டுகளுக்கு ஒருமுறை பூக்கும் நீலக்குறிஞ்சி (Strobilanthes kunthiana) பூக்கள் கொடைக்கானல் மலைத்தொடரின் பெருமையாகும்.',
    enCulture:
      'Celebrates the Sangam-era Kurinji ecological landscape and the legendary purple-blue Neelakurinji flowers blooming once every 12 years.',
    taTips:
      'தெளிவான வானிலை உள்ள காலை நேரத்தில் இங்கிருந்து பழனி முருகன் மலைக்கோயிலையும் வடக்குச் சமவெளியையும் காணலாம்.',
    enTips:
      'Visit on a clear morning to spot the Palani hills in the valley far below; nearby Chettiar Park is a 5-minute walk.',
    photos: makeGallery(['kodaikanal', 'palani', 'temple'], 'குறிஞ்சி ஆண்டவர் கோயில்', 'Kurinji Andavar'),
  },
  {
    id: 'enc-015',
    category: 'hills-falls',
    iconName: 'trees',
    tone: 'rose',
    taLabel: 'கோக்கர்ஸ் வாக் & பிரையண்ட்',
    enLabel: 'Coaker’s Walk & Bryant Park',
    taTitle: 'கோக்கர்ஸ் வாக் நடைபாதை & பிரையண்ட் தாவரவியல் பூங்கா',
    enTitle: 'Coaker’s Walk & Bryant Botanical Park',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '95 km',
    taRoute: 'கொடைக்கானல் ஏரிக்கு அருகில் (நடந்து செல்லும் தூரம்)',
    enRoute: 'Adjacent to Kodaikanal Lake (walking distance)',
    taHistory:
      '1872-இல் லெப்டினன்ட் கோக்கர் அமைத்த 1 கி.மீ மலைவிளிம்பு நடைபாதையும், 1908-இல் எச்.டி. பிரையண்ட் உருவாக்கிய 20.5 ஏக்கர் தாவரவியல் பூங்காவும் கொடைக்கானலின் பாரம்பரிய அடையாளங்கள்.',
    enHistory:
      'Constructed in 1872 by Lt. Coaker along a steep cliff edge, paired with the 20.5-acre Bryant Park botanical garden founded in 1908 by forest officer H.D. Bryant.',
    taCulture:
      'ஒவ்வொரு மே மாதமும் நடைபெறும் பிரமாண்ட மலர்க் கண்காட்சி மற்றும் 325-க்கும் மேற்பட்ட மரங்கள், ரோஜா வகைகள் இங்குள்ளன.',
    enCulture:
      'Hosts Kodaikanal’s iconic annual May Flower Show, showcasing 700+ rose varieties, glasshouse hybrids, and a 150-year-old Bodhi & Eucalyptus heritage grove.',
    taTips:
      'கோக்கர்ஸ் வாக்கில் மாலை நேர ‘ப்ரோக்கன் ஸ்பெக்டர்’ (மேகத்தில் வானவில் நிழல்) அரிய இயற்கை நிகழ்வைக் காணலாம்.',
    enTips:
      'Stroll Coaker’s Walk before 10 AM for crystal-clear valley panoramas down to Periyakulam and Madurai plains.',
    photos: makeGallery(['kodaikanal', 'biryaniFlowers', 'sirumalai'], 'கோக்கர்ஸ் வாக் & பிரையண்ட் பூங்கா', 'Coaker’s Walk & Bryant Park'),
  },
  {
    id: 'enc-016',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'cyan',
    taLabel: 'சில்வர் காஸ்கேட் & பியர் ஷோலா',
    enLabel: 'Silver Cascade & Bear Shola',
    taTitle: 'சில்வர் காஸ்கேட் (வெள்ளி நீர்வீழ்ச்சி) & பியர் ஷோலா அருவி',
    enTitle: 'Silver Cascade & Bear Shola Falls',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '87 km',
    taRoute: 'கொடைக்கானலுக்கு 8 கி.மீ முன்பு (NH-183 மலைச்சாலை)',
    enRoute: '8 km before Kodaikanal Town along Ghat Road',
    taHistory:
      'கொடைக்கானல் ஏரியின் உபரி நீர் 180 அடி உயரப் பாறையிலிருந்து வெள்ளித்திரை போல் விழும் சில்வர் காஸ்கேட் மற்றும் கரடிகள் நீர் அருந்திய வன அருவியான பியர் ஷோலா.',
    enHistory:
      'Formed by the overflow of Kodaikanal Lake plunging 180 feet down sheer granite, Silver Cascade greets every visitor ascending the ghat road; Bear Shola hides in reserve shola woods 2 km from the lake.',
    taCulture:
      'அருவி அருகே விற்கப்படும் கொடைக்கானல் மலைப்பழங்கள், தேன் மற்றும் பேரிக்காய் உள்ளூர் பழங்குடியினர் & மலை விவசாயிகளுக்கு வருவாய் அளிக்கிறது.',
    enCulture:
      'Local mountain fruit stalls offer fresh plums, peaches, pears, and forest honey harvested from surrounding slopes.',
    taTips:
      'பருவமழைக் காலமான ஜூலை முதல் டிசம்பர் வரை இரு அருவிகளும் முழு வீச்சில் ஆர்ப்பரித்துப் பாயும்.',
    enTips:
      'Peak flow occurs from July to December; Bear Shola requires a quiet 600 m forest walk.',
    photos: makeGallery(['waterfalls', 'kodaikanal', 'sirumalai'], 'சில்வர் காஸ்கேட் & பியர் ஷோலா', 'Silver Cascade & Bear Shola'),
  },
  {
    id: 'enc-017',
    category: 'hills-falls',
    iconName: 'waves',
    tone: 'sky',
    taLabel: 'தலையாறு (எலிவால்) அருவி',
    enLabel: 'Thalaiyar Falls',
    taTitle: 'தலையாறு நீர்வீழ்ச்சி (தமிழகத்தின் மிக உயரமான அருவி — 975 அடி)',
    enTitle: 'Thalaiyar (Rat Tail) Falls — Highest in Tamil Nadu',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '66 km',
    taRoute: 'வத்தலகுண்டு – தம் தம் பாறை (Dum Dum Rock) பார்வை முனை',
    enRoute: 'Batlagundu – Dum Dum Rock Viewpoint on Ghat Road',
    taHistory:
      '297 மீட்டர் (975 அடி) உயரத்துடன் தமிழ்நாட்டின் மிக உயரமானதும் இந்தியாவின் 6-வது உயரமானதுமான ஒற்றை வீழ்ச்சி நீர்வீழ்ச்சி தலையாறு ஆகும்.',
    enHistory:
      'Plunging an astonishing 297 metres (975 feet) in a slender silver ribbon, Thalaiyar Falls is the highest waterfall in Tamil Nadu and sixth highest in India.',
    taCulture:
      'தொலைவிலிருந்து பார்க்கும்போது வெள்ளி எலிவால் போல் காட்சியளிப்பதால் ‘எலிவால் அருவி’ எனவும், பழனி மலைகளின் மாபெரும் நீர் ஆதாரமாகவும் திகழ்கிறது.',
    enCulture:
      'Feeds the Manjalar river basin and fertile mango & coconut orchards across Batlagundu and Nilakottai foothills.',
    taTips:
      'கொடைக்கானல் மலைப்பாதையில் உள்ள தம் தம் பாறை (Dum Dum Rock) கோபுரத்திலிருந்து அருவியின் முழு உயரத்தையும் பாதுகாப்பாகக் காணலாம்.',
    enTips:
      'Best viewed from Dum Dum Rock watchtower on the Batlagundu–Kodaikanal ghat road right after monsoon rains.',
    photos: makeGallery(['waterfalls', 'kodaikanal', 'sirumalai'], 'தலையாறு நீர்வீழ்ச்சி', 'Thalaiyar Falls'),
  },
  {
    id: 'enc-018',
    category: 'hills-falls',
    iconName: 'mountain',
    tone: 'emerald',
    taLabel: 'சிறுமலை 18 கொண்டை ஊசி',
    enLabel: 'Sirumalai 18 Bends',
    taTitle: 'சிறுமலை காப்புக் காடு & 18 கொண்டை ஊசி வளைவுகள்',
    enTitle: 'Sirumalai Forest Hills & 18 Hairpin Bends',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '25 km',
    taRoute: 'திண்டுக்கல் – செட்டிநாயக்கன்பட்டி – சிறுமலை (25 கி.மீ)',
    enRoute: 'Dindigul – Chettinaickenpatti – Sirumalai (25 km)',
    taHistory:
      'கிழக்குத் தொடர்ச்சி மலையின் தென்கோடி முனையான சிறுமலை (1,600 மீ) இராமாயண கால சஞ்சீவி மலை மூலிகைத் தொடர்பும், 18 அழகிய கொண்டை ஊசி வளைவுகளும் கொண்டது.',
    enHistory:
      'Rising to 1,600 m at the southern tip of the Eastern Ghats, Sirumalai is famed in folklore for medicinal herbs and reached via a scenic drive up 18 numbered hairpin bends.',
    taCulture:
      'புவிசார் குறியீடு பெற்ற சிறுமலை வாழைப்பழம், தேன் சுவை பலாப்பழம், மிளகு மற்றும் காபி தோட்டங்கள் இங்குள்ள மக்களின் வாழ்வாதாரம்.',
    enCulture:
      'Renowned for GI-tagged Sirumalai Hill Bananas, fragrant mountain jackfruit, black pepper, and shade-grown coffee.',
    taTips:
      '18-வது வளைவு மற்றும் திண்டுக்கல் வியூ பாயிண்டிலிருந்து திண்டுக்கல் மலைக்கோட்டையைப் பறவைப் பார்வையில் காணலாம்.',
    enTips:
      'Pause at the 18th Hairpin Bend viewpoint for sweeping panoramas of Dindigul Rock Fort and plains below.',
    photos: makeGallery(['sirumalai', 'waterfalls', 'giTreasures'], 'சிறுமலை 18 கொண்டை ஊசி', 'Sirumalai 18 Hairpin Bends'),
  },
  {
    id: 'enc-019',
    category: 'hills-falls',
    iconName: 'landmark',
    tone: 'amber',
    taLabel: 'சிறுமலை வெள்ளிமலை & அகத்தியர்',
    enLabel: 'Vellimalai & Agasthiyar',
    taTitle: 'சிறுமலை வெள்ளிமலை முருகன் கோயில் & அகத்தியர்புரம்',
    enTitle: 'Sirumalai Vellimalai Murugan & Agasthiyar Shrine',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '32 km',
    taRoute: 'சிறுமலை பழையூர் – அகத்தியர்புரம் – வெள்ளிமலை சிகரம்',
    enRoute: 'Sirumalai Pazhaiyur – Agasthiyarpuram – Vellimalai Peak',
    taHistory:
      'சித்தர் அகத்தியர் தவம் செய்து சித்த மருத்துவ மூலிகைகளை ஆய்ந்ததாகக் கருதப்படும் சிறுமலை சிகரத்தில் வெள்ளிமலை முருகன் கோயிலும் அன்னை வேளாங்கண்ணி ஆலயமும் அமைந்துள்ளன.',
    enHistory:
      'Revered as a meditative sanctuary of Sage Agasthiyar, Vellimalai Peak hosts a tranquil hilltop Murugan shrine surrounded by medicinal forests and mist.',
    taCulture:
      'பௌர்ணமி கிரிவலம், சித்த மூலிகை மரபு மற்றும் சிறுமலை செயற்கை ஏரி படகு சவாரி இப்பகுதியின் சிறப்பம்சங்கள்.',
    enCulture:
      'Draws Siddha heritage seekers, full-moon pilgrims, and weekend families visiting Sirumalai Lake and biodiversity park.',
    taTips:
      'சிறுமலை பழையூரில் இயற்கை மூலிகைத் தேநீர் மற்றும் சுத்தமான மலைத்தேன் கிடைக்கும்.',
    enTips:
      'Combine Vellimalai Temple with Sirumalai Lake and the Forest Biodiversity Park in a relaxed 4-hour excursion from Dindigul.',
    photos: makeGallery(['sirumalai', 'palani', 'temple'], 'சிறுமலை வெள்ளிமலை கோயில்', 'Vellimalai Murugan Temple'),
  },
  {
    id: 'enc-020',
    category: 'hills-falls',
    iconName: 'trees',
    tone: 'teal',
    taLabel: 'கரந்தமலை காப்புக் காடு',
    enLabel: 'Karantha Malai Reserve',
    taTitle: 'கரந்தமலை வனப்பகுதி & நத்தம் பசுமைத் தொடர்',
    enTitle: 'Karantha Malai Forest Reserve, Natham',
    taTaluk: 'நத்தம் · திண்டுக்கல் கிழக்கு',
    enTaluk: 'Natham & Dindigul East',
    distanceKm: '30 km',
    taRoute: 'SH-35 வழியே சாணார்பட்டி – நத்தம் – கரந்தமலை',
    enRoute: 'SH-35 via Sanarpatti – Natham – Karantha Malai',
    taHistory:
      'சிறுமலையின் கிழக்குத் தொடர்ச்சியான கரந்தமலை, பழமையான பல்லுயிர் வனச்சரகம், புள்ளிமான், தேவாங்கு (Slender Loris) பாதுகாப்புப் பகுதியாக முக்கியத்துவம் பெற்றுள்ளது.',
    enHistory:
      'Forming the eastern forested hills of Dindigul, Karantha Malai is part of India’s first Kadavur–Dindigul Slender Loris wildlife conservation landscape.',
    taCulture:
      'கரந்தமலை அடிவாரக் கிராமங்கள் மாந்தோப்பு, புளி சாகுபடி மற்றும் தமிழகத்தின் பிரபல ஜல்லிக்கட்டு பாரம்பரியத்திற்குப் பெயர் பெற்றவை.',
    enCulture:
      'Foothill villages thrive on mango groves, tamarind harvests, and centuries-old Jallikattu festivities.',
    taTips:
      'அக்டோபர் முதல் பிப்ரவரி வரை கரந்தமலை பசுமையாகவும் குளிர்ச்சியாகவும் இருக்கும்.',
    enTips:
      'Ideal for winter morning drives along SH-35; respect reserve forest boundaries and wildlife zones.',
    photos: makeGallery(['sirumalai', 'waterfalls', 'jallikattu'], 'கரந்தமலை காப்புக் காடு', 'Karantha Malai Forest'),
  },
  {
    id: 'enc-021',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'cyan',
    taLabel: 'அய்யனார் அருவி',
    enLabel: 'Ayyanar Falls',
    taTitle: 'அய்யனார் அருவி & வனச் சிற்றாறு (நத்தம் / சிறுமலை)',
    enTitle: 'Ayyanar Falls & Forest Stream',
    taTaluk: 'நத்தம் · திண்டுக்கல் கிழக்கு',
    enTaluk: 'Natham & Dindigul East',
    distanceKm: '34 km',
    taRoute: 'திண்டுக்கல் – நத்தம் – கரந்தமலை / சிறுமலை அடிவார வழித்தடம்',
    enRoute: 'Dindigul – Natham – Karantha Malai Foothills',
    taHistory:
      'கரந்தமலை மற்றும் சிறுமலை மழைநீர் மூலிகை வேர்கள் வழியே வழிந்தோடி அய்யனார் கோயில் அருகே அருவியாகக் கொட்டும் இயற்கை நீரோடை.',
    enHistory:
      'A seasonal medicinal mountain stream flowing off the Karantha Malai and Sirumalai slopes past a guardian Ayyanar woodland shrine.',
    taCulture:
      'வடகிழக்குப் பருவமழைக் காலங்களில் உள்ளூர் குடும்பங்கள் இயற்கை மூலிகை நீராட வரும் அமைதியான சுற்றுலாத் தலம்.',
    enCulture:
      'Cherished by local families as a rejuvenating herbal spring during the northeast monsoon season.',
    taTips:
      'அக்டோபர்–ஜனவரி பருவமழை மாதங்களில் அருவியில் நீர்வரத்து சிறப்பாக இருக்கும்; கனமழை நாட்களில் கவனமாகச் செல்லவும்.',
    enTips:
      'Best visited October to January after steady rainfall; avoid stepping on slick granite rocks during heavy downpours.',
    photos: makeGallery(['waterfalls', 'sirumalai', 'kodaikanal'], 'அய்யனார் அருவி', 'Ayyanar Falls'),
  },
  {
    id: 'enc-022',
    category: 'hills-falls',
    iconName: 'waves',
    tone: 'sky',
    taLabel: 'குதிரையாறு அருவி & அணை',
    enLabel: 'Kuthiraiyar Falls & Dam',
    taTitle: 'குதிரையாறு நீர்வீழ்ச்சி & குதிரையாறு நீர்த்தேக்கம்',
    enTitle: 'Kuthiraiyar Falls & Reservoir Dam',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '74 km',
    taRoute: 'பழனி – பாப்பம்பட்டி – குதிரையாறு அணை (பழனியிலிருந்து 22 கி.மீ)',
    enRoute: 'Palani – Pappampatti – Kuthiraiyar Dam (22 km from Palani)',
    taHistory:
      '1990-இல் பழனி மலைத்தொடரின் குதிரையாற்றின் குறுக்கே கட்டப்பட்ட அணை மற்றும் அதன் மேல் பகுதியில் 280 அடி உயரத்திலிருந்து பாயும் குதிரையாறு அருவி.',
    enHistory:
      'Completed in 1990 at the base of the Palani Hills, Kuthiraiyar Dam sits downstream of a spectacular 280-foot jungle cascade.',
    taCulture:
      'பழனி மற்றும் ஒட்டன்சத்திரம் வட்டங்களில் 6,000-க்கும் மேற்பட்ட ஏக்கர் தென்னை மற்றும் விவசாய நிலங்களுக்கு பாசன உயிர்நாடி.',
    enCulture:
      'Irrigates thousands of acres of coconut palms and paddy lands across Palani taluk while offering tranquil lakeside vistas.',
    taTips:
      'அணைப் பகுதியிலிருந்து பழனி மலைகளின் பசுமைப் பின்னணியும் மாலை சூரிய அஸ்தமனமும் மிக அழகாக இருக்கும்.',
    enTips:
      'Visit late afternoon for golden light over the reservoir against the towering Palani Hills wall.',
    photos: makeGallery(['waterfalls', 'palani', 'sirumalai'], 'குதிரையாறு அருவி & அணை', 'Kuthiraiyar Falls & Dam'),
  },
  {
    id: 'enc-023',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'teal',
    taLabel: 'பாலாறு-பொருந்தலாறு அணை',
    enLabel: 'Palar-Porundalar Dam',
    taTitle: 'பாலாறு – பொருந்தலாறு நீர்த்தேக்கம், பழனி',
    enTitle: 'Palar–Porundalar Dam, Palani',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '64 km',
    taRoute: 'பழனி – கொடைக்கானல் மலைச்சாலை அடிவாரம் (பழனியிலிருந்து 11 கி.மீ)',
    enRoute: 'Palani – Kodaikanal Foothill Road (11 km from Palani)',
    taHistory:
      '1978-ஆம் ஆண்டு பழனி மலைகளிலிருந்து வரும் பாலாறு மற்றும் பொருந்தலாறு நதிகளின் சங்கமத்தில் 65 அடி உயரத்தில் கட்டப்பட்ட திண்டுக்கல் மாவட்டத்தின் மிகப்பெரிய அணை.',
    enHistory:
      'Commissioned in 1978 where the Palar and Porundalar rivers exit the Western Ghats, this 65-foot reservoir is Dindigul District’s largest irrigation dam.',
    taCulture:
      'பழனி, ஆயக்குடி மற்றும் நெய்க்காரப்பட்டி பகுதிகளின் தென்னை, கொய்யா மற்றும் கரும்பு விவசாயத்திற்கு முதன்மை நீராதாரம்.',
    enCulture:
      'Lifeblood of Palani and Ayakudi guava, coconut, and sugarcane farmers, and a beloved dawn birdwatching site.',
    taTips:
      'பழனி–கொடைக்கானல் வழியில் அமைந்துள்ளதால் இரு இடங்களுக்கும் செல்லும்போது எளிதாகப் பார்வையிடலாம்.',
    enTips:
      'Easy 15-minute detour from Palani Temple; dramatic mountain reflections appear at sunrise.',
    photos: makeGallery(['waterfalls', 'palani', 'kodaikanal'], 'பாலாறு-பொருந்தலாறு அணை', 'Palar-Porundalar Dam'),
  },
  {
    id: 'enc-024',
    category: 'hills-falls',
    iconName: 'waves',
    tone: 'sky',
    taLabel: 'மருதாநதி அணை',
    enLabel: 'Marudhanadhi Dam',
    taTitle: 'மருதாநதி அணை & பூங்கா, அய்யம்பாளையம்',
    enTitle: 'Marudhanadhi Dam & Scenic Park, Ayyampalayam',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '28 km',
    taRoute: 'திண்டுக்கல் – செம்பட்டி – அய்யம்பாளையம் – மருதாநதி அணை',
    enRoute: 'Dindigul – Sembatti – Ayyampalayam – Marudhanadhi Dam',
    taHistory:
      '1979-ஆம் ஆண்டு கீழ்பழனி மலை அடிவாரத்தில் மருதாநதியின் குறுக்கே கட்டப்பட்ட 74 அடி உயர அழகிய நீர்த்தேக்கம்.',
    enHistory:
      'Built in 1979 along the serene Lower Palani foothills near Ayyampalayam, holding 74 feet of crystal-clear mountain water.',
    taCulture:
      'அய்யம்பாளையம், பட்டிவீரன்பட்டி மற்றும் ஆத்தூர் பகுதி வாழை, தென்னை, காபி தோட்டங்களுக்கு பாசனம் வழங்குகிறது.',
    enCulture:
      'Irrigates lush coconut, banana, and betel gardens around Ayyampalayam and Pattiveeranpatti.',
    taTips:
      'கார் & இருசக்கர வாகனப் பயணத்திற்கு மிக ரம்மியமான தென்னந்தோப்பு சாலை; குடும்பப் பொழுதுபோக்கிற்கு சிறந்தது.',
    enTips:
      'The coconut-lined drive from Ayyampalayam is one of Dindigul’s prettiest short morning excursions.',
    photos: makeGallery(['waterfalls', 'sirumalai', 'kodaikanal'], 'மருதாநதி அணை', 'Marudhanadhi Dam'),
  },
  {
    id: 'enc-025',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'cyan',
    taLabel: 'காமராஜர் சாகர் அணை',
    enLabel: 'Kamarajar Sagar Dam',
    taTitle: 'காமராஜர் சாகர் (ஆத்தூர்) அணை & நீர்த்தேக்கம்',
    enTitle: 'Kamarajar Sagar (Athoor) Dam',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '22 km',
    taRoute: 'திண்டுக்கல் – சின்னாளபட்டி – ஆத்தூர் – காமராஜர் அணை',
    enRoute: 'Dindigul – Chinnalapatti – Athoor – Kamarajar Dam',
    taHistory:
      'முன்னாள் முதலமைச்சர் பெருந்தலைவர் காமராஜர் காலத்தில் 1957-இல் கட்டப்பட்ட ஆத்தூர் அணை, திண்டுக்கல் மாநகராட்சி மற்றும் சின்னாளபட்டிக்கு முக்கிய குடிநீர் ஆதாரமாகும்.',
    enHistory:
      'Constructed in 1957 during Chief Minister K. Kamaraj’s era beneath the Western Ghats spur, serving as a vital drinking-water lake for Dindigul city and Chinnalapatti.',
    taCulture:
      'ஆத்தூர் வெற்றிலைக் கொடிக்கால் மற்றும் சின்னாளபட்டி சுங்குடி நெசவாளர் பகுதியின் உயிரோட்டமான நீர்நிலை.',
    enCulture:
      'Sustains Athoor’s famed betel vine farms and offers quiet lakeside fishing and sunset panoramas.',
    taTips:
      'சின்னாளபட்டி சுங்குடி சேலை சந்தையும் ஆத்தூர் காமராஜர் அணையும் வெறும் 7 கி.மீ இடைவெளியில் உள்ளன.',
    enTips:
      'Pair a visit to Kamarajar Sagar Lake with a stroll through Chinnalapatti Sungudi saree streets (7 km away).',
    photos: makeGallery(['waterfalls', 'kodaikanal', 'sirumalai'], 'காமராஜர் சாகர் அணை', 'Kamarajar Sagar Dam'),
  },
  {
    id: 'enc-026',
    category: 'hills-falls',
    iconName: 'waves',
    tone: 'emerald',
    taLabel: 'பரப்பலாறு அணை',
    enLabel: 'Parappalar Dam',
    taTitle: 'பரப்பலாறு நீர்த்தேக்கம், ஒட்டன்சத்திரம்',
    enTitle: 'Parappalar Dam, Oddanchatram',
    taTaluk: 'ஒட்டன்சத்திரம்',
    enTaluk: 'Oddanchatram',
    distanceKm: '44 km',
    taRoute: 'திண்டுக்கல் – ஒட்டன்சத்திரம் – வடகாடு மலை அடிவாரம்',
    enRoute: 'Dindigul – Oddanchatram – Vadakadu Foothills',
    taHistory:
      '1974-ஆம் ஆண்டு பழனி கிழக்கு மலைப்பகுதியின் பரப்பலாற்றின் குறுக்கே கட்டப்பட்ட 90 அடி ஆழமுள்ள அணை, ஒட்டன்சத்திரம் நகரின் முக்கிய குடிநீர் மற்றும் பாசன ஆதாரம்.',
    enHistory:
      'Commissioned in 1974 with a 90-foot storage capacity in the Vadakadu foothills, supplying drinking water and irrigation to Oddanchatram.',
    taCulture:
      'ஒட்டன்சத்திரம் காய்கறி விவசாயப் பொருளாதாரத்திற்கும், வடகாடு மலைவாழ் கிராமங்களின் வேளாண்மைக்கும் பெரும் தூணாக உள்ளது.',
    enCulture:
      'Supports Oddanchatram’s booming vegetable farms and overlooks wild forest slopes.',
    taTips:
      'வடகாடு மலைச்சாலை வழியே அணைக்குச் செல்லும் பயணம் பசுமையான காட்சி தரும்.',
    enTips:
      'Best seen post-monsoon when the 90-foot spillway glistens against the Vadakadu hills.',
    photos: makeGallery(['waterfalls', 'sirumalai', 'kodaikanal'], 'பரப்பலாறு அணை', 'Parappalar Dam'),
  },
  {
    id: 'enc-027',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'sky',
    taLabel: 'நங்காஞ்சியாறு அணை',
    enLabel: 'Nanganchiyar Dam',
    taTitle: 'நங்காஞ்சியாறு நீர்த்தேக்கம், இடையகோட்டை',
    enTitle: 'Nanganchiyar Reservoir, Idayakottai',
    taTaluk: 'ஒட்டன்சத்திரம்',
    enTaluk: 'Oddanchatram',
    distanceKm: '48 km',
    taRoute: 'ஒட்டன்சத்திரம் – இடையகோட்டை – நங்காஞ்சியாறு அணை',
    enRoute: 'Oddanchatram – Idayakottai – Nanganchiyar Dam',
    taHistory:
      'அமராவதி நதியின் துணை நதியான நங்காஞ்சியாற்றின் குறுக்கே 39.37 அடி உயரத்தில் கட்டப்பட்ட இந்த அணை ஒட்டன்சத்திரம் மற்றும் தாராபுரம் எல்லையில் பாசனத்தை உறுதி செய்கிறது.',
    enHistory:
      'Built across the Nanganchiyar tributary of the Amaravathi River near Idayakottai, anchoring dryland irrigation across northern Oddanchatram.',
    taCulture:
      'முருங்கை, வெங்காயம், தக்காளி மற்றும் கால்நடை வளர்ப்பு செய்யும் விவசாயக் குடும்பங்களின் முக்கிய நீர் ஆதாரம்.',
    enCulture:
      'Powers drumstick, onion, and vegetable cultivation that feeds the Oddanchatram daily wholesale market.',
    taTips:
      'நவம்பர்–பிப்ரவரி மாதங்களில் வலசை வரும் நீர்ப்பறவைகளை இங்கு காணலாம்.',
    enTips:
      'Migratory waterbirds gather along the calm reservoir bund from November to February.',
    photos: makeGallery(['waterfalls', 'highway', 'sirumalai'], 'நங்காஞ்சியாறு அணை', 'Nanganchiyar Dam'),
  },
  {
    id: 'enc-028',
    category: 'hills-falls',
    iconName: 'waves',
    tone: 'teal',
    taLabel: 'வரதமாநதி அணை',
    enLabel: 'Varadhamanadhi Dam',
    taTitle: 'வரதமாநதி அணை, பழனி மலை அடிவாரம்',
    enTitle: 'Varadhamanadhi Dam, Palani Hills',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '63 km',
    taRoute: 'பழனி – கொடைக்கானல் மலைச்சாலை (பழனியிலிருந்து 8 கி.மீ)',
    enRoute: '8 km from Palani along Kodaikanal Ghat Road',
    taHistory:
      '1978-இல் பழனி கொடைக்கானல் மலைச்சாலையின் அடிவாரத்தில் 66.47 அடி கொள்ளளவுடன் கட்டப்பட்ட மிக அழகிய சுற்றுலா மற்றும் பாசன அணை.',
    enHistory:
      'Constructed in 1978 at the foot of the Palani–Kodaikanal ghat road with a 66.5-foot water level, framed by steep forested ridges.',
    taCulture:
      'பழனி நகரின் முக்கிய குடிநீர் ஆதாரமாகவும், பழனி மலைக்கு வரும் பக்தர்களின் அமைதியான ஓய்விடமாகவும் விளங்குகிறது.',
    enCulture:
      'Supplies municipal drinking water to Palani and irrigates nearby Ayakudi fruit orchards.',
    taTips:
      'பழனி கோயில் தரிசனம் முடித்து 15 நிமிடத்தில் மாலைக் காற்று வாங்க வரதமாநதி அணைக்கு வரலாம்.',
    enTips:
      'Just 15 minutes from Palani Temple; pairs wonderfully with Palar-Porundalar Dam.',
    photos: makeGallery(['waterfalls', 'palani', 'kodaikanal'], 'வரதமாநதி அணை', 'Varadhamanadhi Dam'),
  },
  {
    id: 'enc-029',
    category: 'hills-falls',
    iconName: 'droplets',
    tone: 'indigo',
    taLabel: 'குடகனாறு அணை',
    enLabel: 'Kudaganar Dam',
    taTitle: 'குடகனாறு நீர்த்தேக்கம், வேடசந்தூர்',
    enTitle: 'Kudaganar Dam, Vedasandur',
    taTaluk: 'வேடசந்தூர்',
    enTaluk: 'Vedasandur',
    distanceKm: '26 km',
    taRoute: 'திண்டுக்கல் – வேடசந்தூர் – குடகனாறு அணை',
    enRoute: 'Dindigul – Vedasandur – Kudaganar Reservoir',
    taHistory:
      'சிறுமலை மற்றும் ஆத்தூர் மலைகளிலிருந்து வரும் குடகனாற்றின் குறுக்கே கட்டப்பட்ட இந்த அணை வேடசந்தூர் மற்றும் கரூர் மாவட்ட எல்லை கிராமங்களுக்கு நீராதாரமாகும்.',
    enHistory:
      'Constructed across the Kudaganar River draining Sirumalai and Athoor hills, serving Vedasandur taluk and bordering Karur villages.',
    taCulture:
      'வறட்சிப் பகுதி வேளாண்மை, மக்காச்சோளம், முருங்கை மற்றும் பருத்தி விவசாயிகளுக்கு நிலத்தடி நீரை உயர்த்தும் முக்கிய நீர்த்தேக்கம்.',
    enCulture:
      'Recharges groundwater wells across Vedasandur’s maize, drumstick, and dryland farming belt.',
    taTips:
      'பருவமழை நிறைந்து அணை நிரம்பும்போது 15-க்கும் மேற்பட்ட கிராமங்களில் விவசாயத் திருவிழா போல் கொண்டாடப்படுகிறது.',
    enTips:
      'Best visited November–January when full reservoir waters mirror open skies across Vedasandur plains.',
    photos: makeGallery(['waterfalls', 'highway', 'sirumalai'], 'குடகனாறு அணை', 'Kudaganar Dam'),
  },
  {
    id: 'enc-030',
    category: 'hills-falls',
    iconName: 'trees',
    tone: 'emerald',
    taLabel: 'பண்ணைக்காடு & தாண்டிக்குடி',
    enLabel: 'Pannaikadu & Thandikudi',
    taTitle: 'பண்ணைக்காடு & தாண்டிக்குடி கீழ்பழனி மலைக்கிராமங்கள்',
    enTitle: 'Pannaikadu & Thandikudi Lower Palani Hills',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '68 km',
    taRoute: 'வத்தலகுண்டு – காட்ரோடு – பண்ணைக்காடு – தாண்டிக்குடி',
    enRoute: 'Batlagundu – Ghat Road – Pannaikadu – Thandikudi',
    taHistory:
      'இரும்புக் கால (Iron Age) பெருங்கற்கால சின்னங்களும் தொல்லியல் அகழாய்வுகளும் கண்டெடுக்கப்பட்ட தாண்டிக்குடி, பழமையான மலைவாழ் நாகரிகத்தின் சாட்சியாகும்.',
    enHistory:
      'Thandikudi is an acclaimed archaeological site uncovering Iron Age megalithic burials, carnelian beads, and early Tamil hill settlements, flanked by scenic Pannaikadu coffee estates.',
    taCulture:
      'கீழ்பழனி காபி, மிளகு, ஏலக்காய், அவகேடோ மற்றும் மலைவாழை சாகுபடியின் மையமாக இவ்விரு மலை ஊர்கள் விளங்குகின்றன.',
    enCulture:
      'Hub of aromatic Lower Palani Arabica coffee, black pepper, butterfruit (avocado), and traditional Murugan hill shrines.',
    taTips:
      'கொடைக்கானல் கூட்ட நெரிசலின்றி அமைதியான காபி எஸ்டேட் மற்றும் வரலாற்று மலைப்பயணத்திற்கு மிகச்சிறந்த இடம்.',
    enTips:
      'A peaceful, uncrowded alternative to Kodaikanal Town with crisp 1,300 m hill weather all year.',
    photos: makeGallery(['sirumalai', 'kodaikanal', 'giTreasures'], 'பண்ணைக்காடு & தாண்டிக்குடி', 'Pannaikadu & Thandikudi'),
  },
];

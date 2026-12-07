import {
  HERITAGE_AND_GI_TILES,
} from './dindigulHeritageTiles';
import {
  makeGallery,
  TRANSIT_AND_HILLS_TILES,
  type EncyclopediaTile,
} from './dindigulTransitData';

// ============================================================================
// PART 3 OF 100 TILES: 24 TOWNS & VILLAGES ACROSS ALL 10 DINDIGUL TALUKS
// ============================================================================
export const TOWNS_AND_VILLAGES_TILES: EncyclopediaTile[] = [
  {
    id: 'enc-077',
    category: 'towns-villages',
    iconName: 'building',
    tone: 'indigo',
    taLabel: 'திண்டுக்கல் கிழக்கு & நகர்',
    enLabel: 'Dindigul East & City',
    taTitle: 'திண்டுக்கல் கிழக்கு வட்டம் & மாநகராட்சி மையம்',
    enTitle: 'Dindigul East Taluk & Corporation City Core',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '0 km',
    taRoute: 'திண்டுக்கல் மாநகராட்சி, நல்லாம்பட்டி, செட்டிநாயக்கன்பட்டி, தோட்டனூத்து',
    enRoute: 'Dindigul City, Nallampatti, Chettinaickenpatti & Thottanuthu',
    taHistory:
      '1985 செப்டம்பர் 15 அன்று மதுரை மாவட்டத்திலிருந்து பிரிந்து உருவான திண்டுக்கல் மாவட்டத்தின் நிர்வாகத் தலைமையிடம் மற்றும் மாவட்ட ஆட்சியர் அலுவலக வளாகம் இங்கு அமைந்துள்ளது.',
    enHistory:
      'Administrative capital of Dindigul District (formed on September 15, 1985), housing the District Collectorate, Lock City guilds, and historic bazaar core.',
    taCulture:
      'பூட்டுத் தொழில், சீரக சம்பா பிரியாணி, சிறுமலை நுழைவாயில் மற்றும் பல நூற்றாண்டு கால வர்த்தகப் பண்பாட்டை இணைக்கும் மாநகரம்.',
    enCulture:
      'Unites GI lock craftsmen, Seeraga Samba culinary masters, textile commerce, and the gateway to Sirumalai Hills.',
    taTips:
      'மலைக்கோட்டை, கோட்டை மாரியம்மன், அபிராமி அம்மன் மற்றும் பேகம்பூர் பள்ளிவாசல் அனைத்தும் 3 கி.மீ சுற்றளவில் உள்ளன.',
    enTips:
      'Rock Fort, Abirami Amman Temple, Begambur Mosque, and Main Road eateries all lie within a 3 km radius of Dindigul Junction.',
    photos: makeGallery(['rockfort', 'highway', 'biryaniFlowers'], 'திண்டுக்கல் கிழக்கு & நகர்', 'Dindigul East & City'),
  },
  {
    id: 'enc-078',
    category: 'towns-villages',
    iconName: 'map-pin',
    tone: 'teal',
    taLabel: 'திண்டுக்கல் மேற்கு & தாடிக்கொம்பு',
    enLabel: 'Dindigul West & Thadikombu',
    taTitle: 'திண்டுக்கல் மேற்கு வட்டம் — தாடிக்கொம்பு, அகரம் & பல்லப்பட்டி',
    enTitle: 'Dindigul West Taluk — Thadikombu, Agaram & Pallapatti',
    taTaluk: 'திண்டுக்கல் மேற்கு',
    enTaluk: 'Dindigul West',
    distanceKm: '9 km',
    taRoute: 'NH-44 வழியே தாடிக்கொம்பு, அகரம், காமாட்சிபுரம், ரெட்டியார்சத்திரம்',
    enRoute: 'NH-44 via Thadikombu, Agaram & Reddiyarchatram Belt',
    taHistory:
      'விஜயநகர இசைத்தூண் கோயில் அமைந்துள்ள தாடிக்கொம்பு, வரலாற்று அகரம் பேரூராட்சி மற்றும் பல்லப்பட்டி கிராமங்களை உள்ளடக்கிய வேளாண் & கல்வி வட்டம்.',
    enHistory:
      'Encompasses historic Thadikombu’s musical-pillar shrine, Agaram Town Panchayat, and fertile western plains below the Palani ridge.',
    taCulture:
      'வெங்காயம், தக்காளி, நிலக்கடலை, மலர் சாகுபடி மற்றும் பிரபல கோயில் திருவிழாக்களுக்குப் பெயர் பெற்றது.',
    enCulture:
      'Thriving agricultural belt known for vegetable farming, dairy cooperatives, and classic temple festivals.',
    taTips:
      'திண்டுக்கல் நகரிலிருந்து 15 நிமிடப் பயணத்தில் தாடிக்கொம்பு மற்றும் அகரம் பகுதியை அடையலாம்.',
    enTips:
      'Just 15 minutes from Dindigul Junction along the smooth Karur highway.',
    photos: makeGallery(['temple', 'highway', 'sirumalai'], 'திண்டுக்கல் மேற்கு & தாடிக்கொம்பு', 'Dindigul West & Thadikombu'),
  },
  {
    id: 'enc-079',
    category: 'towns-villages',
    iconName: 'landmark',
    tone: 'amber',
    taLabel: 'பழனி நகர் & அடிவார ஊர்கள்',
    enLabel: 'Palani Town & Foothills',
    taTitle: 'பழனி வட்டம் — சிவகிரிபட்டி, கலிக்கநாயக்கன்பட்டி & அமரபூண்டி',
    enTitle: 'Palani Taluk — Sivagiripatti, Kalikanaickenpatti & Villages',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '58 km',
    taRoute: 'NH-83 & பழனி ரயில் நிலையம் (PLNI)',
    enRoute: 'NH-83 & Palani Railway Station (PLNI)',
    taHistory:
      'சங்க கால வையாவிக் கோப்பெரும் பேகன் ஆண்ட ‘பொதினி’ எனப் போற்றப்பட்ட பழனி, ஆன்மீக நகரமாகவும், தென்னை–கொய்யா வளம் நிறைந்த மேற்குத் தொடர்ச்சி மலை அடிவாரமாகவும் திகழ்கிறது.',
    enHistory:
      'Celebrated in Sangam poetry as ‘Pothini’ ruled by philanthropist king Pegan, Palani is Tamil Nadu’s premier hilltop pilgrimage town framed by emerald coconut farms.',
    taCulture:
      'பஞ்சாமிர்தம், திருஆவினன்குடி, பழனி கிரிவலம், பாலாறு–பொருந்தலாறு மற்றும் வரதமாநதி அணைகள் இப்பகுதியின் பெருமை.',
    enCulture:
      'Harmonizes ancient Murugan devotion, GI Panchamirtham, and lush foothill agriculture across 60+ villages.',
    taTips:
      'பழனி நகரிலிருந்து கொடைக்கானலுக்கு 65 கி.மீ மலைச்சாலை வழியாக நேரடியாகச் செல்லலாம்.',
    enTips:
      'Palani serves as an alternate scenic gateway to Kodaikanal via the 65 km Palani–Kodaikanal ghat road.',
    photos: makeGallery(['palani', 'waterfalls', 'temple'], 'பழனி நகர் & அடிவார ஊர்கள்', 'Palani Town & Foothills'),
  },
  {
    id: 'enc-080',
    category: 'towns-villages',
    iconName: 'shopping-bag',
    tone: 'emerald',
    taLabel: 'ஒட்டன்சத்திரம் & கிராமங்கள்',
    enLabel: 'Oddanchatram & Villages',
    taTitle: 'ஒட்டன்சத்திரம் வட்டம் — அம்பிளிக்கை, கள்ளிமந்தையம் & காவேரியம்மாபட்டி',
    enTitle: 'Oddanchatram Taluk — Ambilikai, Kallimandayam & Villages',
    taTaluk: 'ஒட்டன்சத்திரம்',
    enTaluk: 'Oddanchatram',
    distanceKm: '30 km',
    taRoute: 'NH-83 பழனி சாலை & ODC ரயில் நிலையம்',
    enRoute: 'NH-83 Palani Highway & ODC Railway Station',
    taHistory:
      'தமிழகத்தின் காய்கறி மற்றும் வெண்ணெய் வர்த்தகத் தலைநகரமாக விளங்கும் ஒட்டன்சத்திரம் வட்டம், பரப்பலாறு மற்றும் நங்காஞ்சியாறு அணைகளால் வளம் பெறுகிறது.',
    enHistory:
      'Agricultural powerhouse of Dindigul District anchored by Gandhi Vegetable Market, Parappalar Dam, and Nanganchiyar Reservoir.',
    taCulture:
      'ஒட்டன்சத்திரம் முருங்கை, சின்ன வெங்காயம், வெண்ணெய் மற்றும் குளிர்பதனக் கிடங்குகள் மாநில உணவுப் பாதுகாப்பில் பெரும் பங்கு வகிக்கின்றன.',
    enCulture:
      'Feeds markets across Tamil Nadu and Kerala daily with fresh drumsticks, shallots, dairy butter, and vegetables.',
    taTips:
      'NH-83 4-வழிச் சாலையில் திண்டுக்கல்லிருந்து வெறும் 35 நிமிடங்களில் ஒட்டன்சத்திரத்தை அடையலாம்.',
    enTips:
      '35 minutes west of Dindigul on NH-83 with full train access at ODC station.',
    photos: makeGallery(['biryaniFlowers', 'highway', 'waterfalls'], 'ஒட்டன்சத்திரம் வட்டம்', 'Oddanchatram Taluk'),
  },
  {
    id: 'enc-081',
    category: 'towns-villages',
    iconName: 'trophy',
    tone: 'crimson',
    taLabel: 'நத்தம் & கிழக்கு கிராமங்கள்',
    enLabel: 'Natham & Eastern Villages',
    taTitle: 'நத்தம் வட்டம் — செந்துறை, உலுப்பகுடி, வேலம்பட்டி & பூதகுடி',
    enTitle: 'Natham Taluk — Sendurai, Uluppakudi & Foothill Villages',
    taTaluk: 'நத்தம்',
    enTaluk: 'Natham',
    distanceKm: '36 km',
    taRoute: 'SH-35 திண்டுக்கல் – நத்தம் – மதுரை மேம்பால நெடுஞ்சாலை',
    enRoute: 'SH-35 Dindigul–Natham & Madurai 4-Lane Link',
    taHistory:
      'கரந்தமலை மற்றும் சிறுமலை கிழக்குப் பள்ளத்தாக்கில் அமைந்த நத்தம் வட்டம், ஜல்லிக்கட்டு, மாம்பழத் தோப்புகள், புளிச் சந்தை மற்றும் மாரியம்மன் பூக்குழிக்குப் புகழ்பெற்றது.',
    enHistory:
      'Nestled along Karantha Malai and eastern Sirumalai hills, Natham is renowned for Jallikattu arenas, mango orchards, tamarind trade, and Maasi fire-walking festivals.',
    taCulture:
      'பாரம்பரிய நாட்டு மாடு வளர்ப்பு, அய்யனார் கோயில் வன வழிபாடு மற்றும் செந்துறை – நத்தம் கிராமிய ஒற்றுமை இப்பகுதியின் அடையாளம்.',
    enCulture:
      'Heartland of Tamil rural bravery, indigenous cattle conservation, and aromatic tamarind & mango harvests.',
    taTips:
      'நத்தம் – மதுரை புதிய 4-வழி மேம்பாலச் சாலை மதுரையை 40 நிமிடத்தில் இணைக்கிறது.',
    enTips:
      'The newly opened Natham–Madurai elevated highway makes eastern Dindigul extraordinarily accessible.',
    photos: makeGallery(['jallikattu', 'sirumalai', 'temple'], 'நத்தம் & கிழக்கு கிராமங்கள்', 'Natham & Eastern Villages'),
  },
  {
    id: 'enc-082',
    category: 'towns-villages',
    iconName: 'flower',
    tone: 'rose',
    taLabel: 'நிலக்கோட்டை & மலர் கிராமங்கள்',
    enLabel: 'Nilakottai & Flower Belt',
    taTitle: 'நிலக்கோட்டை வட்டம் — அம்மையநாயக்கனூர், சிலுக்குவார்பட்டி & மல்லணம்பட்டி',
    enTitle: 'Nilakottai Taluk — Ammayanaickanur, Silukkuvarpatti & Villages',
    taTaluk: 'நிலக்கோட்டை',
    enTaluk: 'Nilakottai',
    distanceKm: '34 km',
    taRoute: 'திண்டுக்கல் – செம்பட்டி – நிலக்கோட்டை / கொடைரோடு (KQN)',
    enRoute: 'Dindigul – Sembatti – Nilakottai & Kodai Road (KQN)',
    taHistory:
      'மலர் சாகுபடி, வாசனைத் திரவியத் தொழில், பித்தளைப் பாத்திரக் கைவினை மற்றும் கொடைக்கானல் ரோடு (KQN) ரயில் நிலையத்தை உள்ளடக்கிய வளமான தெற்கு வட்டம்.',
    enHistory:
      'Fertile southern taluk encompassing Nilakottai’s global flower market, brass craft guilds, and Kodaikanal Road (KQN) railhead.',
    taCulture:
      'வைகை ஆற்றுக் கரையோரப் பாசனம், மல்லிகை – சாமந்தி தோட்டங்கள் மற்றும் சிலுக்குவார்பட்டி விவசாயக் கிராமங்கள் சிறப்புமிக்கவை.',
    enCulture:
      'Fragrant jasmine fields stretch across Ammayanaickanur and Silukkuvarpatti, feeding international perfume & floral exports.',
    taTips:
      'நிலக்கோட்டை – வத்தலகுண்டு – கொடைக்கானல் வழித்தடம் சுற்றுலாப் பயணிகளுக்கு மிக எளிதானது.',
    enTips:
      'Ideal stopover between Madurai Airport (IXM) and Kodaikanal Hills.',
    photos: makeGallery(['biryaniFlowers', 'giTreasures', 'kodaikanal'], 'நிலக்கோட்டை வட்டம்', 'Nilakottai Taluk'),
  },
  {
    id: 'enc-083',
    category: 'towns-villages',
    iconName: 'waves',
    tone: 'cyan',
    taLabel: 'ஆத்தூர் & காமராஜர் பகுதி',
    enLabel: 'Athoor & Kamarajar Basin',
    taTitle: 'ஆத்தூர் வட்டம் — சித்தையன்கோட்டை, வீரக்கல், பித்தளைப்பட்டி & கீழக்கோட்டை',
    enTitle: 'Athoor Taluk — Sithayankottai, Kalikkampatti & Villages',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '19 km',
    taRoute: 'திண்டுக்கல் – சின்னாளபட்டி – ஆத்தூர் – செம்பட்டி',
    enRoute: 'Dindigul – Chinnalapatti – Athoor – Sembatti',
    taHistory:
      'காமராஜர் சாகர் மற்றும் மருதாநதி என இரு முக்கிய அணைகளைக் கொண்ட ஆத்தூர் வட்டம், திண்டுக்கல் மாவட்டத்தின் மிகப் பசுமையான நீர்நிலை & வேளாண் பகுதியாகும்.',
    enHistory:
      'Blessed with both Kamarajar Sagar and Marudhanadhi reservoirs, Athoor is Dindigul’s emerald valley of lakes, handlooms, and betel farms.',
    taCulture:
      'சின்னாளபட்டி சுங்குடி, காந்திகிராமப் பல்கலைக்கழகம், ஆத்தூர் வெற்றிலை மற்றும் பன்னீர் திராட்சை ஆகிய நான்கும் இவ்வட்டத்தில் சங்கமிக்கின்றன.',
    enCulture:
      'Unites Chinnalapatti Sungudi looms, Gandhigram University, Athoor betel leaves, and lush vineyards.',
    taTips:
      'திண்டுக்கல் நகரிலிருந்து 30 நிமிடங்களில் ஆத்தூர் அணை, வெற்றிலைத் தோட்டம் & சின்னாளபட்டியைச் சுற்றிப் பார்க்கலாம்.',
    enTips:
      'A compact 30-minute loop from Dindigul city linking reservoirs, heritage looms, and rural orchards.',
    photos: makeGallery(['waterfalls', 'giTreasures', 'sirumalai'], 'ஆத்தூர் வட்டம்', 'Athoor Taluk'),
  },
  {
    id: 'enc-084',
    category: 'towns-villages',
    iconName: 'road',
    tone: 'amber',
    taLabel: 'வேடசந்தூர் & குடகனாறு சமவெளி',
    enLabel: 'Vedasandur & Plains',
    taTitle: 'வேடசந்தூர் வட்டம் — கூவக்காபட்டி, கல்வார்பட்டி, எரியோடு & கோவிலூர்',
    enTitle: 'Vedasandur Taluk — Eriyodu, Kalvarpatti & Kudaganar Plains',
    taTaluk: 'வேடசந்தூர்',
    enTaluk: 'Vedasandur',
    distanceKm: '23 km',
    taRoute: 'NH-44 கரூர் நெடுஞ்சாலை வழியே வேடசந்தூர்',
    enRoute: 'NH-44 Karur Highway to Vedasandur',
    taHistory:
      'குடகனாறு கரையில் அமைந்த வேடசந்தூர் வட்டம், திண்டுக்கல்லின் வடக்குத் தொழில், நூற்பாலை மற்றும் வேளாண் மையமாக வளர்ந்துள்ளது.',
    enHistory:
      'Anchored along the Kudaganar River and NH-44 expressway, Vedasandur bridges Dindigul’s dryland agriculture with modern spinning mills.',
    taCulture:
      'வடமதுரை சௌந்தரராஜ பெருமாள் கோயில், மாரம்பாடி ஜல்லிக்கட்டு மற்றும் குடகனாறு நீர்த்தேக்கம் இவ்வட்டத்தின் அடையாளங்கள்.',
    enCulture:
      'Combines Vadamadurai temple traditions, Marambadi Jallikattu, and thriving textile employment.',
    taTips:
      'NH-44 வழியே கரூர், சேலம், பெங்களூரு செல்லும் பயணிகளுக்கு வேடசந்தூர் முக்கிய நெடுஞ்சாலை நகரம்.',
    enTips:
      'Key highway town along the Dindigul–Karur–Bengaluru NH-44 corridor.',
    photos: makeGallery(['highway', 'temple', 'waterfalls'], 'வேடசந்தூர் வட்டம்', 'Vedasandur Taluk'),
  },
  {
    id: 'enc-085',
    category: 'towns-villages',
    iconName: 'map-pin',
    tone: 'emerald',
    taLabel: 'குஜிலியம்பாறை வட்டம்',
    enLabel: 'Gujiliamparai Taluk',
    taTitle: 'குஜிலியம்பாறை வட்டம் — ஆர்.கோம்பை, மல்லப்புரம் & கரூர் எல்லை கிராமங்கள்',
    enTitle: 'Gujiliamparai Taluk — R. Kombai, Mallapuram & Border Belt',
    taTaluk: 'குஜிலியம்பாறை',
    enTaluk: 'Gujiliamparai',
    distanceKm: '44 km',
    taRoute: 'திண்டுக்கல் – வேடசந்தூர் – பாளையம் – குஜிலியம்பாறை',
    enRoute: 'Dindigul – Vedasandur – Palayam – Gujiliamparai',
    taHistory:
      'திண்டுக்கல், கரூர் மற்றும் திருச்சி மாவட்டங்களின் முச்சந்திப் பகுதியில் அமைந்துள்ள குஜிலியம்பாறை, 2016-இல் தனி வட்டமாக உருவாக்கப்பட்டு வேகமாக வளர்ந்து வரும் பகுதியாகும்.',
    enHistory:
      'Elevated into an independent taluk in 2016 at the tri-junction of Dindigul, Karur, and Trichy districts, preserving timeless pastoral villages.',
    taCulture:
      'கடவூர்–திண்டுக்கல் தேவாங்கு (Slender Loris) காப்பு வனப்பகுதிக்கு அருகில் அமைந்துள்ள அமைதியான கிராமிய மண்; முருங்கை, ஆடு & நாட்டு மாடு வளர்ப்பு பிரதானம்.',
    enCulture:
      'Borders the Slender Loris conservation hills and thrives on drumstick farming, goat herding, and weekly rural shandies.',
    taTips:
      'பாளையம் & குஜிலியம்பாறை வழியே திருச்சி மற்றும் கரூருக்கு விரைவான இணைப்புச் சாலைகள் உள்ளன.',
    enTips:
      'Connects smoothly via Palayam to both Karur and Manapparai–Trichy highways.',
    photos: makeGallery(['sirumalai', 'highway', 'jallikattu'], 'குஜிலியம்பாறை வட்டம்', 'Gujiliamparai Taluk'),
  },
  {
    id: 'enc-086',
    category: 'towns-villages',
    iconName: 'mountain',
    tone: 'sky',
    taLabel: 'கொடைக்கானல் & மேல்மலை ஊர்கள்',
    enLabel: 'Kodaikanal & Upper Villages',
    taTitle: 'கொடைக்கானல் வட்டம் — மேல்மலை & கீழ்மலை 16 மலைக்கிராமங்கள்',
    enTitle: 'Kodaikanal Taluk — 16 Upper & Lower Palani Hill Villages',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '95 km',
    taRoute: 'NH-183 வத்தலகுண்டு – பெருமாள்மலை – கொடைக்கானல்',
    enRoute: 'NH-183 Batlagundu – Perumalmalai – Kodaikanal',
    taHistory:
      '1845-இல் நிறுவப்பட்ட கொடைக்கானல் மலைநகரம் மற்றும் அதனைச் சுற்றியுள்ள 16 பசுமை மலைக்கிராமங்கள் (பூம்பாறை, மன்னவனூர், வில்பட்டி, கூக்கல், பூண்டி, கிளாவரை, கவுஞ்சி, தாண்டிக்குடி) அடங்கிய இயற்கை வட்டம்.',
    enHistory:
      'Founded in 1845 atop the Palani Hills, Kodaikanal Taluk spans 16 misty mountain villages including Poombarai, Mannavanur, Vilpatti, Kookal, Poondi, Kilavarai, and Kavunji.',
    taCulture:
      'பளியர் & புலையர் பூர்வீக மலைவாழ் மக்கள், GI மலைப்பூண்டு விவசாயிகள், காபி எஸ்டேட்கள் மற்றும் இயற்கை வனப் பாதுகாப்பு ஆகியவற்றின் ஒப்பற்ற சங்கமம்.',
    enCulture:
      'Home to indigenous Paliyar communities, GI hill-garlic terraced farmers, shola forests, and year-round cool mountain climate.',
    taTips:
      'செப்டம்பர் முதல் மே வரை கொடைக்கானல் சுற்றுலாவிற்கு மிகச்சிறந்த பருவம்; ஒருமுறை பயன்படுத்தும் பிளாஸ்டிக் முழுமையாகத் தடைசெய்யப்பட்டுள்ளது.',
    enTips:
      'Strictly plastic-free hill station; September–May offers crisp skies, while June–August brings dramatic waterfalls and mist.',
    photos: makeGallery(['kodaikanal', 'waterfalls', 'giTreasures'], 'கொடைக்கானல் வட்டம்', 'Kodaikanal Taluk'),
  },
  {
    id: 'enc-087',
    category: 'towns-villages',
    iconName: 'road',
    tone: 'emerald',
    taLabel: 'வத்தலகுண்டு (கொடை நுழைவாயில்)',
    enLabel: 'Batlagundu Gateway',
    taTitle: 'வத்தலகுண்டு (Vathalagundu) — கொடைக்கானல் அடிவார நுழைவாயில்',
    enTitle: 'Batlagundu (Vathalagundu) — Foothill Gateway to Kodaikanal',
    taTaluk: 'நிலக்கோட்டை',
    enTaluk: 'Nilakottai',
    distanceKm: '38 km',
    taRoute: 'NH-183 திண்டுக்கல் – செம்பட்டி – வத்தலகுண்டு (38 கி.மீ)',
    enRoute: 'NH-183 Dindigul – Sembatti – Batlagundu (38 km)',
    taHistory:
      'தீவிர சுதந்திரப் போராட்ட வீரர் தியாகி சுப்பிரமணிய சிவா பிறந்த வரலாற்று மண்; கொடைக்கானல், தேனி மற்றும் கேரள மலைத்தொடருக்கான முக்கிய வர்த்தக சந்திப்பு.',
    enHistory:
      'Birthplace of legendary Indian freedom fighter Subramania Siva and the strategic foothill junction leading up to Kodaikanal and Theni.',
    taCulture:
      'தக்காளி, மாம்பழம், வாழை, வெற்றிலை மற்றும் மலர் வணிகத்தால் எப்போதும் பரபரப்பாக இயங்கும் முக்கியப் பேரூராட்சி.',
    enCulture:
      'Bustling agri-trade town famed for tomato auctions, mango orchards, betel leaves, and mountain-bus connectivity.',
    taTips:
      'கொடைக்கானல் மலை ஏறும் முன்பு எரிபொருள், மலைப் பேருந்து மற்றும் உணவுத் தேவைகளுக்கு வத்தலகுண்டு மிகச்சிறந்த மையம்.',
    enTips:
      'Refuel vehicles and stock fresh hill snacks here before beginning the 57 km Kodaikanal ghat climb.',
    photos: makeGallery(['highway', 'kodaikanal', 'biryaniFlowers'], 'வத்தலகுண்டு நகர்', 'Batlagundu Gateway'),
  },
  {
    id: 'enc-088',
    category: 'towns-villages',
    iconName: 'shopping-bag',
    tone: 'rose',
    taLabel: 'சின்னாளபட்டி நெசவு நகர்',
    enLabel: 'Chinnalapatti Weaver Town',
    taTitle: 'சின்னாளபட்டி — சுங்குடி & கைத்தறி நெசவாளர் நகரம்',
    enTitle: 'Chinnalapatti — Historic Handloom & Sungudi Town',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '12 km',
    taRoute: 'NH-44 மதுரை நெடுஞ்சாலை, திண்டுக்கல்லிருந்து 12 கி.மீ',
    enRoute: '12 km south of Dindigul on NH-44 Madurai Highway',
    taHistory:
      'தென் தமிழகத்தின் புகழ்பெற்ற சுங்குடி சாயமிடுதல் மற்றும் கைத்தறி நெசவுத் தொழிலால் ‘சின்னாளபட்டி பட்டு & சுங்குடி’ என இந்திய அளவில் அடையாளம் பெற்ற பேரூராட்சி.',
    enHistory:
      'Celebrated across South India as a thriving handloom and tie-dye Sungudi textile town located right beside Gandhigram.',
    taCulture:
      'தெருவெங்கும் தறி ஓசையும் வண்ணச் சாயப் புடவைகளும் காற்றில் ஆடும் கைவினை அழகைக் காணலாம்.',
    enCulture:
      'Vibrant weaver streets, cooperative dye houses, and direct factory-price saree showrooms.',
    taTips:
      'அம்பாத்துறை ரயில் நிலையத்திலிருந்து (ABI) வெறும் 2 கி.மீ தொலைவில் அமைந்துள்ளது.',
    enTips:
      'Only 2 km from Ambaturai Railway Station (ABI) and 12 km from Dindigul Junction.',
    photos: makeGallery(['giTreasures', 'highway', 'biryaniFlowers'], 'சின்னாளபட்டி நெசவு நகர்', 'Chinnalapatti Town'),
  },
  {
    id: 'enc-089',
    category: 'towns-villages',
    iconName: 'book',
    tone: 'teal',
    taLabel: 'அம்பாத்துறை & காந்திகிராமம்',
    enLabel: 'Ambaturai & Gandhigram',
    taTitle: 'அம்பாத்துறை ரயில் நிலையம் (ABI) & காந்திகிராமக் கல்வி வளாகம்',
    enTitle: 'Ambaturai (ABI) & Gandhigram Academic Belt',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '13 km',
    taRoute: 'NH-44 மதுரை சாலை & அம்பாத்துறை ரயில் நிலையம்',
    enRoute: 'NH-44 Madurai Highway & Ambaturai Station (ABI)',
    taHistory:
      'காந்திகிராம கிராமியப் பல்கலைக்கழகம், கஸ்தூரிபா மருத்துவமனை மற்றும் லக்ஷ்மி சேவா சங்கம் அமைந்துள்ள பசுமையான கல்வி மற்றும் கிராமிய சேவை மையம்.',
    enHistory:
      'Academic and rural healthcare oasis anchored by Gandhigram Rural Institute, Kasturba Hospital, and Ambaturai Railway Station.',
    taCulture:
      'இந்தியா மற்றும் வெளிநாட்டு மாணவர்கள் கிராமிய வளர்ச்சி, சித்த மருத்துவம் மற்றும் கதர் தொழில்நுட்பம் பயிலும் அமைதியான சூழல்.',
    enCulture:
      'Welcomes scholars worldwide studying sustainable rural development, Siddha wellness, and Khadi enterprise.',
    taTips:
      'சிறுமலை மேற்கு அடிவாரக் காட்சியுடன் கூடிய அமைதியான பசுமை வளாகம்.',
    enTips:
      'Easily reached in 15 minutes from Dindigul by NH-44 bus or local train to ABI.',
    photos: makeGallery(['sirumalai', 'giTreasures', 'highway'], 'அம்பாத்துறை & காந்திகிராமம்', 'Ambaturai & Gandhigram'),
  },
  {
    id: 'enc-090',
    category: 'towns-villages',
    iconName: 'map-pin',
    tone: 'amber',
    taLabel: 'செம்பட்டி & சித்தையன்கோட்டை',
    enLabel: 'Sembatti & Sithayankottai',
    taTitle: 'செம்பட்டி சந்திப்பு & சித்தையன்கோட்டை வேளாண் பகுதி',
    enTitle: 'Sembatti Junction & Sithayankottai Agri Town',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '17 km',
    taRoute: 'NH-183 திண்டுக்கல் – செம்பட்டி – சித்தையன்கோட்டை',
    enRoute: 'NH-183 Dindigul – Sembatti – Sithayankottai',
    taHistory:
      'திண்டுக்கல், கொடைக்கானல், பழனி மற்றும் மதுரை சாலைகளை இணைக்கும் முக்கிய வர்த்தக சந்திப்பு செம்பட்டி; அருகிலுள்ள சித்தையன்கோட்டை வளமான வேளாண் பேரூராட்சி.',
    enHistory:
      'Strategic four-way rural junction linking Dindigul to Batlagundu, Nilakottai, and Athoor, paired with fertile Sithayankottai Town Panchayat.',
    taCulture:
      'செம்பட்டி வாராந்திர கால்நடை & விவசாயச் சந்தை மற்றும் சித்தையன்கோட்டை திராட்சை–தென்னைத் தோட்டங்கள் சிறப்புமிக்கவை.',
    enCulture:
      'Known for bustling weekly agricultural shandies, coconut groves, and Panneer grape vineyards.',
    taTips:
      'செம்பட்டியிலிருந்து மருதாநதி அணை (11 கி.மீ) மற்றும் காமராஜர் அணை (6 கி.மீ) எளிதாகச் செல்லலாம்.',
    enTips:
      'Gateway junction to both Kamarajar Sagar Dam (6 km) and Marudhanadhi Dam (11 km).',
    photos: makeGallery(['highway', 'waterfalls', 'giTreasures'], 'செம்பட்டி & சித்தையன்கோட்டை', 'Sembatti & Sithayankottai'),
  },
  {
    id: 'enc-091',
    category: 'towns-villages',
    iconName: 'train',
    tone: 'indigo',
    taLabel: 'வடமதுரை & எரியோடு',
    enLabel: 'Vadamadurai & Eriyodu',
    taTitle: 'வடமதுரை (VMD) & எரியோடு வடக்கு பேரூராட்சிகள்',
    enTitle: 'Vadamadurai (VMD) & Eriyodu Northern Towns',
    taTaluk: 'வேடசந்தூர்',
    enTaluk: 'Vedasandur',
    distanceKm: '18–26 km',
    taRoute: 'NH-83 திருச்சி சாலை (வடமதுரை) & வேடசந்தூர் – எரியோடு',
    enRoute: 'NH-83 Trichy Road (Vadamadurai) & Vedasandur–Eriyodu',
    taHistory:
      'திண்டுக்கல்–திருச்சி ரயில் மற்றும் நெடுஞ்சாலையில் அமைந்த வடமதுரையும், அதன் அருகிலுள்ள எரியோடு பேரூராட்சியும் வடக்கு திண்டுக்கல்லின் முக்கிய வணிக & கோயில் நகரங்கள்.',
    enHistory:
      'Historic rail-and-highway twin towns of northern Dindigul linking Soundararaja Perumal heritage with dryland agriculture and spinning mills.',
    taCulture:
      'சௌந்தரராஜ பெருமாள் தேரோட்டம், மானாவாரி பருத்தி, மக்காச்சோளம் மற்றும் வெங்காயச் சாகுபடி இவ்விரு ஊர்களின் அடித்தளம்.',
    enCulture:
      'Famous for Vadamadurai chariot festivals, cotton-yarn mills, and vibrant rural trade.',
    taTips:
      'திருச்சி வழியே திண்டுக்கல் வருபவர்கள் வடமதுரை பெருமாள் கோயிலை எளிதாகத் தரிசிக்கலாம்.',
    enTips:
      'Served directly by Vadamadurai Railway Station (VMD) and frequent Trichy–Dindigul buses.',
    photos: makeGallery(['temple', 'highway', 'rockfort'], 'வடமதுரை & எரியோடு', 'Vadamadurai & Eriyodu'),
  },
  {
    id: 'enc-092',
    category: 'towns-villages',
    iconName: 'sprout',
    tone: 'emerald',
    taLabel: 'கன்னிவாடி & ரெட்டியார்சத்திரம்',
    enLabel: 'Kannivadi & Reddiyarchatram',
    taTitle: 'கன்னிவாடி & ரெட்டியார்சத்திரம் காய்கறி–மலர் பசுமைப் பள்ளத்தாக்கு',
    enTitle: 'Kannivadi & Reddiyarchatram Foothill Valley',
    taTaluk: 'திண்டுக்கல் மேற்கு',
    enTaluk: 'Dindigul West',
    distanceKm: '15–23 km',
    taRoute: 'NH-83 பழனி சாலை வழியே ரெட்டியார்சத்திரம் & கன்னிவாடி',
    enRoute: 'NH-83 Palani Highway via Reddiyarchatram & Kannivadi',
    taHistory:
      'பழமையான கன்னிவாடி பாளையப்பட்டு மற்றும் ரெட்டியார்சத்திரம் ஒன்றியம், மேற்குத் தொடர்ச்சி மலையின் குளிர்ந்த அடிவாரப் பசுமையைத் தாங்கியுள்ளது.',
    enHistory:
      'Historic Kannivadi chieftaincy and Reddiyarchatram block form a scenic agricultural belt along the northern Palani foothills.',
    taCulture:
      'காய்கறி விதை ஆராய்ச்சி, தக்காளி, செண்டுமல்லி, கரும்பு மற்றும் பாரம்பரிய சோமேஸ்வரர் கோயில் திருவிழாக்களுக்குப் பெயர் பெற்றது.',
    enCulture:
      'Renowned for seed-production farms, marigold fields, organic horticulture, and rural hospitality.',
    taTips:
      'திண்டுக்கல் – ஒட்டன்சத்திரம் பயணத்தில் பசுமை வயல்களையும் மலைக்காட்சிகளையும் ரசிக்கலாம்.',
    enTips:
      'Just 20 minutes west of Dindigul along the newly expanded NH-83 corridor.',
    photos: makeGallery(['sirumalai', 'biryaniFlowers', 'temple'], 'கன்னிவாடி & ரெட்டியார்சத்திரம்', 'Kannivadi & Reddiyarchatram'),
  },
  {
    id: 'enc-093',
    category: 'towns-villages',
    iconName: 'sprout',
    tone: 'amber',
    taLabel: 'ஆயக்குடி & நெய்க்காரப்பட்டி',
    enLabel: 'Ayakudi & Neikarapatti',
    taTitle: 'ஆயக்குடி & நெய்க்காரப்பட்டி பழத்தோட்டப் பேரூராட்சிகள்',
    enTitle: 'Ayakudi & Neikarapatti Orchard Towns, Palani',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '53–64 km',
    taRoute: 'NH-83 பழனி கிழக்கு (ஆயக்குடி) & பழனி மேற்கு (நெய்க்காரப்பட்டி)',
    enRoute: 'NH-83 East of Palani (Ayakudi) & West of Palani (Neikarapatti)',
    taHistory:
      'பழனி மலையின் இரு புறங்களிலும் பாலாறு–பொருந்தலாறு மற்றும் சண்முகா நதி பாசனத்தால் செழிக்கும் வரலாற்றுப் பேரூராட்சிகள்.',
    enHistory:
      'Lush orchard townships flanking Palani on east and west, nourished by Palar-Porundalar and Shanmuga River canals.',
    taCulture:
      'ஆயக்குடி கொய்யாப்பழச் சந்தை மற்றும் நெய்க்காரப்பட்டி தென்னை–கரும்பு தோப்புகள் பழனி வட்டத்தின் பசுமை அடையாளம்.',
    enCulture:
      'Iconic for year-round sweet guava harvests, coconut copra, and traditional village shrines.',
    taTips:
      'பழனி கோயில் மற்றும் பாலாறு–பொருந்தலாறு அணைப் பயணத்துடன் இவ்விரு பசுமை ஊர்களையும் காணலாம்.',
    enTips:
      'Right along the Palani–Oddanchatram and Palani–Udumalpet scenic routes.',
    photos: makeGallery(['palani', 'giTreasures', 'waterfalls'], 'ஆயக்குடி & நெய்க்காரப்பட்டி', 'Ayakudi & Neikarapatti'),
  },
  {
    id: 'enc-094',
    category: 'towns-villages',
    iconName: 'map-pin',
    tone: 'teal',
    taLabel: 'கீரனூர் & கள்ளிமந்தையம்',
    enLabel: 'Keeranur & Kallimandayam',
    taTitle: 'கீரனூர் & கள்ளிமந்தையம் மேற்கு எல்லை ஊர்கள்',
    enTitle: 'Keeranur & Kallimandayam Western Corridor',
    taTaluk: 'பழனி · ஒட்டன்சத்திரம்',
    enTaluk: 'Palani & Oddanchatram',
    distanceKm: '46–56 km',
    taRoute: 'ஒட்டன்சத்திரம் – கள்ளிமந்தையம் – கீரனூர் – தாராபுரம் சாலை',
    enRoute: 'Oddanchatram – Kallimandayam – Keeranur – Dharapuram Road',
    taHistory:
      'திண்டுக்கல் மாவட்டத்தை திருப்பூர் மற்றும் ஈரோடு மாவட்டங்களுடன் இணைக்கும் வளமான கொங்கு எல்லைப் பேரூராட்சி கீரனூர் மற்றும் கள்ளிமந்தையம்.',
    enHistory:
      'Western gateway towns linking Dindigul District with Tiruppur and Dharapuram across the Kongu agricultural belt.',
    taCulture:
      'தென்னை, மக்காச்சோளம், வெங்காயம், காற்றாலை மின் உற்பத்தி மற்றும் கொங்கு பண்பாட்டின் நேர்த்தியான விருந்தோம்பல்.',
    enCulture:
      'Characterized by renewable wind-energy vistas, coconut estates, and prosperous farming cooperatives.',
    taTips:
      'பழனி – தாராபுரம் – திருப்பூர் செல்லும் பயணிகளுக்கு முக்கியச் சந்திப்பு ஊர்கள்.',
    enTips:
      'Smooth state highway linkage connecting Palani and Oddanchatram to Tiruppur & Erode.',
    photos: makeGallery(['highway', 'palani', 'sirumalai'], 'கீரனூர் & கள்ளிமந்தையம்', 'Keeranur & Kallimandayam'),
  },
  {
    id: 'enc-095',
    category: 'towns-villages',
    iconName: 'map-pin',
    tone: 'sky',
    taLabel: 'பாளையம் & கோவிலூர்',
    enLabel: 'Palayam & Kovilur',
    taTitle: 'பாளையம் பேரூராட்சி & கோவிலூர் வடக்கு வணிக ஊர்கள்',
    enTitle: 'Palayam Town Panchayat & Kovilur Corridor',
    taTaluk: 'குஜிலியம்பாறை · வேடசந்தூர்',
    enTaluk: 'Gujiliamparai & Vedasandur',
    distanceKm: '36 km',
    taRoute: 'NH-44 வழியே வேடசந்தூர் – பாளையம் (36 கி.மீ)',
    enRoute: 'NH-44 via Vedasandur – Palayam (36 km)',
    taHistory:
      'திண்டுக்கல்–கரூர் நெடுஞ்சாலையின் மையத்தில் அமைந்த பாளையம் பேரூராட்சி, பழமையான வணிகச் சந்தை மற்றும் குஜிலியம்பாறை நுழைவாயிலாகத் திகழ்கிறது.',
    enHistory:
      'Strategic town panchayat midway on the Dindigul–Karur highway, serving as the commercial entrance to Gujiliamparai taluk.',
    taCulture:
      'முருங்கை ஏற்றுமதி, பருத்தி வணிகம், பழமையான மாரியம்மன் கோயில் மற்றும் பாரம்பரிய வாரச்சந்தைக்குப் புகழ்பெற்றது.',
    enCulture:
      'Bustling rural trade node for drumstick, millets, pulses, and cotton farming.',
    taTips:
      'திண்டுக்கல்–கரூர் அனைத்துப் பேருந்துகளும் பாளையம் வழியாகவே செல்கின்றன.',
    enTips:
      'Easy 40-minute drive north from Dindigul Junction along NH-44.',
    photos: makeGallery(['highway', 'temple', 'giTreasures'], 'பாளையம் & கோவிலூர்', 'Palayam & Kovilur'),
  },
  {
    id: 'enc-096',
    category: 'towns-villages',
    iconName: 'trophy',
    tone: 'crimson',
    taLabel: 'சாணார்பட்டி & செங்குறிச்சி',
    enLabel: 'Sanarpatti & Sengurichi',
    taTitle: 'சாணார்பட்டி ஒன்றியம் — செங்குறிச்சி, கோனப்பட்டி & அஞ்சுகுழிப்பட்டி',
    enTitle: 'Sanarpatti Block — Sengurichi, Konapatti & Villages',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '16 km',
    taRoute: 'SH-35 நத்தம் சாலை வழியே சாணார்பட்டி (16 கி.மீ)',
    enRoute: 'SH-35 Natham Road to Sanarpatti (16 km)',
    taHistory:
      'சிறுமலைக்கும் கரந்தமலைக்கும் இடையே பசுமைப் பள்ளத்தாக்கில் அமைந்துள்ள சாணார்பட்டி ஒன்றியம், ஜல்லிக்கட்டு, மாந்தோப்பு மற்றும் செங்குறிச்சிப் பகுதி கிராமியப் பாரம்பரியத்தின் மையம்.',
    enHistory:
      'Resting in the lush corridor between Sirumalai and Karantha Malai, Sanarpatti block encompasses over 20 vibrant rural panchayats.',
    taCulture:
      'தமிழகத்தில் மிக அதிக ஜல்லிக்கட்டு அரங்குகள், இயற்கை மாம்பழம், கொய்யா, புளி மற்றும் கால்நடை வளர்ப்பு இங்கு செழித்துள்ளது.',
    enCulture:
      'Renowned across Tamil Nadu for heritage Jallikattu arenas, summer mango harvests, and warm village hospitality.',
    taTips:
      'SH-35 வழியே திண்டுக்கல்லிருந்து வெறும் 20 நிமிடத்தில் சாணார்பட்டியை அடையலாம்.',
    enTips:
      'Just 20 minutes east of Dindigul on SH-35 en route to Natham.',
    photos: makeGallery(['jallikattu', 'sirumalai', 'waterfalls'], 'சாணார்பட்டி & செங்குறிச்சி', 'Sanarpatti & Sengurichi'),
  },
  {
    id: 'enc-097',
    category: 'towns-villages',
    iconName: 'castle',
    tone: 'amber',
    taLabel: 'விருப்பாச்சி & சத்திரப்பட்டி',
    enLabel: 'Virupakshi & Chatrapatti',
    taTitle: 'விருப்பாச்சி (கோபால நாயக்கர் மண்) & சத்திரப்பட்டி',
    enTitle: 'Virupakshi (Gopala Nayakar Heritage) & Chatrapatti',
    taTaluk: 'ஒட்டன்சத்திரம்',
    enTaluk: 'Oddanchatram',
    distanceKm: '35 km',
    taRoute: 'NH-83 ஒட்டன்சத்திரம் – விருப்பாச்சி – சத்திரப்பட்டி',
    enRoute: 'NH-83 Oddanchatram – Virupakshi – Chatrapatti',
    taHistory:
      '1800-ஆம் ஆண்டு திண்டுக்கல் கூட்டமைப்பை உருவாக்கி ஆங்கிலேயரை எதிர்த்த வீரர் கோபால நாயக்கர் ஆண்ட விருப்பாச்சி பாளையம் மற்றும் பழனி அடிவார சத்திரப்பட்டி.',
    enHistory:
      'Historic seat of freedom warrior Gopala Nayakar, who sheltered Queen Velu Nachiyar and forged the 1800 Dindigul League against colonial rule.',
    taCulture:
      'விருப்பாச்சி மலைவாழைப்பழம் (பழனி பஞ்சாமிர்தத்தின் பாரம்பரிய வாழை வகை) இப்பகுதி மலைச்சரிவுகளில் விளைவிக்கப்படுகிறது.',
    enCulture:
      'Gives its name to the prized Virupakshi Hill Banana — the legendary banana variety native to the Palani Hills.',
    taTips:
      'ஒட்டன்சத்திரத்திலிருந்து பழனி செல்லும் சாலையில் விருப்பாச்சி & சத்திரப்பட்டி 5 கி.மீ தொலைவில் உள்ளன.',
    enTips:
      '5 km west of Oddanchatram along the NH-83 corridor toward Palani.',
    photos: makeGallery(['rockfort', 'giTreasures', 'palani'], 'விருப்பாச்சி & சத்திரப்பட்டி', 'Virupakshi & Chatrapatti'),
  },
  {
    id: 'enc-098',
    category: 'towns-villages',
    iconName: 'trees',
    tone: 'emerald',
    taLabel: 'பட்டிவீரன்பட்டி (காபி நகர்)',
    enLabel: 'Pattiveeranpatti Coffee Hub',
    taTitle: 'பட்டிவீரன்பட்டி — தென் இந்திய காபி & ஏலக்காய் வணிக மையம்',
    enTitle: 'Pattiveeranpatti — Historic Coffee & Spice Curing Town',
    taTaluk: 'நிலக்கோட்டை · ஆத்தூர்',
    enTaluk: 'Nilakottai & Athoor',
    distanceKm: '32 km',
    taRoute: 'திண்டுக்கல் – செம்பட்டி – அய்யம்பாளையம் – பட்டிவீரன்பட்டி',
    enRoute: 'Dindigul – Sembatti – Ayyampalayam – Pattiveeranpatti',
    taHistory:
      '19-ஆம் நூற்றாண்டு முதல் கீழ்பழனி மலைகளில் விளைவிக்கப்படும் காபி மற்றும் ஏலக்காயைப் பதப்படுத்தி உலகச் சந்தைக்கு அனுப்பும் பாரம்பரிய காபி கூட்டுறவு நகரம்.',
    enHistory:
      'A famed 19th-century coffee-curing and cardamom trading town at the foot of the Lower Palani estates, home to historic cooperative coffee societies.',
    taCulture:
      'அசல் கீழ்பழனி அராபிகா ஃபில்டர் காபி, கருமிளகு மற்றும் பன்னீர் திராட்சைத் தோட்டங்கள் பட்டிவீரன்பட்டியின் அடையாளம்.',
    enCulture:
      'Celebrated for fragrant freshly ground Arabica filter coffee, black pepper, and sprawling Panneer grape farms.',
    taTips:
      'வத்தலகுண்டு & மருதாநதி அணைக்கு மிக அருகில் அமைந்துள்ளது; காபிப் பிரியர்கள் தவறவிடக் கூடாத ஊர்.',
    enTips:
      'Stop by traditional roasteries in Pattiveeranpatti (6 km from Batlagundu) for fresh single-origin Palani Hills coffee.',
    photos: makeGallery(['giTreasures', 'sirumalai', 'kodaikanal'], 'பட்டிவீரன்பட்டி காபி நகர்', 'Pattiveeranpatti Coffee Hub'),
  },
  {
    id: 'enc-099',
    category: 'towns-villages',
    iconName: 'map-pin',
    tone: 'violet',
    taLabel: 'அய்யலூர் & கொசவபட்டி',
    enLabel: 'Ayyalur & Kosavapatti',
    taTitle: 'அய்யலூர் காட்டுக்கோழிச் சந்தை & கொசவபட்டி பண்பாட்டுப் பகுதி',
    enTitle: 'Ayyalur Traditional Market & Kosavapatti Belt',
    taTaluk: 'வேடசந்தூர் · திண்டுக்கல் கிழக்கு',
    enTaluk: 'Vedasandur & Dindigul East',
    distanceKm: '24–28 km',
    taRoute: 'NH-83 திருச்சி சாலை (அய்யலூர்) & நத்தம் இணைப்பு (கொசவபட்டி)',
    enRoute: 'NH-83 Trichy Road (Ayyalur) & Kosavapatti Corridor',
    taHistory:
      'தமிழகத்தின் மிகப் பிரபலமான வியாழக்கிழமை நாட்டுக்கோழி மற்றும் ஆட்டுச் சந்தைக்குப் பெயர் பெற்ற அய்யலூரும், வரலாற்று ஜல்லிக்கட்டு & நல்லிணக்க கிராமமான கொசவபட்டியும் அடங்கிய கிழக்கு–வடக்குப் பகுதி.',
    enHistory:
      'Unites Ayyalur — famous across Tamil Nadu for its historic Thursday indigenous poultry and livestock shandy — with Kosavapatti’s celebrated Jallikattu village.',
    taCulture:
      'கடவூர்–அய்யலூர் மலைத்தொடரின் இயற்கை வளம், நாட்டு ஆடு–கோழி வளர்ப்பு மற்றும் மத நல்லிணக்க ஊர்த் திருவிழாக்கள் சிறப்பு.',
    enCulture:
      'Anchors rural livestock commerce, dryland farming, and interfaith village heritage near the Slender Loris hills.',
    taTips:
      'அய்யலூர் வாரச்சந்தை வியாழக்கிழமை அதிகாலை 4 மணி முதல் 9 மணி வரை மிகச் சுறுசுறுப்பாக நடைபெறும்.',
    enTips:
      'Located right along the NH-83 Dindigul–Trichy highway; Thursday dawn shandy draws buyers from across central Tamil Nadu.',
    photos: makeGallery(['jallikattu', 'sirumalai', 'highway'], 'அய்யலூர் & கொசவபட்டி', 'Ayyalur & Kosavapatti'),
  },
  {
    id: 'enc-100',
    category: 'towns-villages',
    iconName: 'mountain',
    tone: 'cyan',
    taLabel: 'வில்பட்டி, கூக்கல் & பூண்டி',
    enLabel: 'Vilpatti, Kookal & Poondi',
    taTitle: 'வில்பட்டி, கூக்கல் ஏரி & பூண்டி–கிளாவரை மலைக்கிராமங்கள்',
    enTitle: 'Vilpatti, Kookal Lake & Poondi–Kilavarai Hamlets',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '104–140 km',
    taRoute: 'கொடைக்கானல் – வில்பட்டி – மன்னவனூர் – பூண்டி – கூக்கல் – கிளாவரை',
    enRoute: 'Kodaikanal – Vilpatti – Mannavanur – Poondi – Kookal – Kilavarai',
    taHistory:
      'கொடைக்கானல் மேல்மலைத் தொடரின் கடைக்கோடி சொர்க்க கிராமங்களான வில்பட்டி, கூக்கல் ஏரி, பூண்டி, கிளாவரை மற்றும் கவுஞ்சி, கேரள மூணாறு எல்லையைத் தொடும் அரிய பசுமைப் பகுதிகள்.',
    enHistory:
      'The sublime Upper Palani frontier villages of Vilpatti, Kookal Lake, Poondi, Kavunji, and Kilavarai — Dindigul’s highest alpine settlements bordering Munnar’s shola ridges.',
    taCulture:
      'பனிமூடிய கூக்கல் ஏரி, பூண்டி ஆர்கானிக் படிக்கட்டு மலைப்பூண்டு & கேரட் விவசாயம், வில்பட்டி பேரிக்காய் & பிளம்ஸ் தோட்டங்கள் இயற்கை அழகின் உச்சம்.',
    enCulture:
      'Pristine Kookal shola lake, organic terraced garlic, potatoes, and plums sustained by warm mountain village hospitality.',
    taTips:
      'கொடைக்கானல் நகரத்திலிருந்து ஒரு முழு நாள் இயற்கை மலைக்கிராம சுற்றுலாவாக வில்பட்டி – பூம்பாறை – மன்னவனூர் – பூண்டி – கூக்கல் சுற்றை அமைக்கலாம்.',
    enTips:
      'Plan a full-day Upper Palani scenic loop from Kodaikanal Town through Vilpatti, Poombarai, Mannavanur, Poondi, and Kookal.',
    photos: makeGallery(['kodaikanal', 'waterfalls', 'sirumalai'], 'வில்பட்டி, கூக்கல் & பூண்டி', 'Vilpatti, Kookal & Poondi'),
  },
];

// ============================================================================
// UNIFIED 100-TILE DINDIGUL A-TO-Z ENCYCLOPEDIA (30 + 46 + 24 = 100 EXACT)
// ============================================================================
export const DINDIGUL_100_TILES: EncyclopediaTile[] = [
  ...TRANSIT_AND_HILLS_TILES,
  ...HERITAGE_AND_GI_TILES,
  ...TOWNS_AND_VILLAGES_TILES,
];

// Map any legacy IDs from HomeView / GlobalSearchModal cleanly to the 100 tiles
const LEGACY_ID_MAP: Record<string, string> = {
  'tour-kodai': 'enc-007',
  'tour-palani': 'enc-031',
  'tour-guna': 'tour-guna',
  'tour-fort': 'enc-032',
  'tour-thadikombu': 'enc-033',
  'tour-sirumalai': 'enc-018',
  'tour-reach': 'enc-002',
  'tour-gi': 'enc-068',
  'tour-gallery': 'enc-049',
};

export function findEncyclopediaTile(id: string | null): EncyclopediaTile | null {
  if (!id) return null;
  const resolved = LEGACY_ID_MAP[id] ?? id;
  return DINDIGUL_100_TILES.find((tile) => tile.id === resolved) ?? null;
}

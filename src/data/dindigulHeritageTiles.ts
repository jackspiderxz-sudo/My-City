import {makeGallery, type EncyclopediaTile} from './dindigulTransitData';

// ============================================================================
// PART 2 OF 100 TILES: 18 TEMPLES & FORTS + 14 JALLIKATTU & CULTURE + 14 AGRI & GI (46)
// ============================================================================
export const HERITAGE_AND_GI_TILES: EncyclopediaTile[] = [
  // --- 18 TEMPLES & FORTS ---
  {
    id: 'enc-031',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'amber',
    taLabel: 'பழனி முருகன் கோயில்',
    enLabel: 'Palani Murugan Temple',
    taTitle: 'அருள்மிகு தண்டாயுதபாணி சுவாமி திருக்கோயில், பழனி',
    enTitle: 'Arulmigu Dhandayuthapani Swamy Temple, Palani',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '58 km',
    taRoute: 'NH-83 வழியே ஒட்டன்சத்திரம் – பழனி மலைக்கோயில்',
    enRoute: 'NH-83 via Oddanchatram – Palani Hill Temple',
    taHistory:
      'முருகப்பெருமானின் ஆறுபடை வீடுகளில் மூன்றாம் படைவீடான சிவகிரி மலையில், போகர் சித்தரால் ஒன்பது மூலிகை/தாதுக்களின் கூட்டான நவபாஷாணத்தால் உருவாக்கப்பட்ட மூலவர் அருள்பாலிக்கிறார்.',
    enHistory:
      'Third of the six sacred Arupadai Veedu abodes of Lord Murugan, enshrining the iconic Navapashanam idol crafted by Siddhar Bogar atop Sivagiri Hill.',
    taCulture:
      'தைப்பூசம், பங்குனி உத்திரம், கந்த சஷ்டி ஆகிய விழாக்களில் லட்சக்கணக்கான பக்தர்கள் காவடி எடுத்துப் பாதயாத்திரை வரும் தமிழகத்தின் மிகப்பெரிய ஆன்மீக மையம்; புவிசார் குறியீடு பெற்ற பழனி பஞ்சாமிர்தம் இங்கு வழங்கப்படுகிறது.',
    enCulture:
      'Draws millions of Kavadi barefoot pilgrims for Thaipoosam and Panguni Uthiram, famous worldwide for GI-tagged Palani Panchamirtham prasadam.',
    taTips:
      '693 படிக்கட்டுகள், மின்சார இழுவை ரயில் (Winch) மற்றும் கம்பி வட ஊர்தி (Rope Car) மூலம் மலைக்கோயிலை அடையலாம்.',
    enTips:
      'Reach the hilltop via 693 stone steps, electric winch train, or aerial rope car; early morning 5:30 AM darshan is serenely uncrowded.',
    photos: makeGallery(['palani', 'temple', 'giTreasures'], 'பழனி முருகன் கோயில்', 'Palani Murugan Temple'),
  },
  {
    id: 'enc-032',
    category: 'temples-forts',
    iconName: 'castle',
    tone: 'crimson',
    taLabel: 'திண்டுக்கல் மலைக்கோட்டை',
    enLabel: 'Dindigul Rock Fort',
    taTitle: 'வரலாற்றுச் சிறப்புமிக்க திண்டுக்கல் மலைக்கோட்டை',
    enTitle: 'Historic Dindigul Rock Fort (Malaikottai)',
    taTaluk: 'திண்டுக்கல் மேற்கு',
    enTaluk: 'Dindigul West',
    distanceKm: '3 km',
    taRoute: 'மலைக்கோட்டை சாலை, திண்டுக்கல் நகர் மையம்',
    enRoute: 'Fort Road, Central Dindigul (3 km from DG Junction)',
    taHistory:
      '1605-இல் மதுரை நாயக்கர் மன்னர் முத்து கிருஷ்ணப்ப நாயக்கரால் 900 அடி உயர தலையணை வடிவ (‘திண்டு-கல்’) ஒற்றை கிரானைட் பாறையின் மீது கட்டப்பட்ட வலிமையான கோட்டை; பின்னர் ஹைதர் அலி, திப்பு சுல்தான், வீரமங்கை வேலு நாச்சியார் வரலாற்றுடன் இணைந்தது.',
    enHistory:
      'Built in 1605 by Muthu Krishnappa Nayaka of Madurai atop a 900-foot pillow-shaped granite monolith (‘Thindu-Kal’), later fortified by Hyder Ali and Tipu Sultan and linked to Queen Velu Nachiyar’s liberation campaign.',
    taCulture:
      'இந்திய தொல்லியல் துறையால் (ASI) பாதுகாக்கப்படும் இக்கோட்டையில் பீரங்கி மேடைகள், வெடிமருந்து கிடங்குகள், சுரங்க நீர் சேமிப்புத் தொட்டிகள் மற்றும் பழமையான அபிராமி அம்மன் கோயில் உள்ளன.',
    enCulture:
      'Protected by the Archaeological Survey of India (ASI), featuring cannon bastions, rainwater rock cisterns, armory vaults, and 360-degree views of Sirumalai & Palani Hills.',
    taTips:
      'காலை 9:00 முதல் மாலை 5:00 வரை திறந்திருக்கும்; வெயில் குறைவான காலை 9:00–11:00 அல்லது மாலை 3:30–5:00 நேரம் ஏறச் சிறந்தது.',
    enTips:
      'Open 9 AM–5 PM; climb the rock-cut steps early morning or late afternoon for cool breeze and dramatic sunset views.',
    photos: makeGallery(['rockfort', 'temple', 'sirumalai'], 'திண்டுக்கல் மலைக்கோட்டை', 'Dindigul Rock Fort'),
  },
  {
    id: 'enc-033',
    category: 'temples-forts',
    iconName: 'music',
    tone: 'indigo',
    taLabel: 'தாடிக்கொம்பு பெருமாள் கோயில்',
    enLabel: 'Thadikombu Musical Pillars',
    taTitle: 'அருள்மிகு சௌந்தரராஜ பெருமாள் கோயில், தாடிக்கொம்பு',
    enTitle: 'Thadikombu Soundararaja Perumal Temple (Musical Pillars)',
    taTaluk: 'திண்டுக்கல் மேற்கு',
    enTaluk: 'Dindigul West',
    distanceKm: '9 km',
    taRoute: 'NH-44 கரூர் சாலை வழியே தாடிக்கொம்பு (9 கி.மீ)',
    enRoute: '9 km north of Dindigul via Karur Highway (NH-44)',
    taHistory:
      '16-ஆம் நூற்றாண்டு விஜயநகர–நாயக்கர் கால கலைச்சிறப்புமிக்க இத்திருக்கோயில், தட்டினால் சப்த ஸ்வரங்கள் (ச, ரி, க, ம, ப, த, நி) ஒலிக்கும் அற்புத கிரானைட் இசைத் தூண்களுக்கு உலகப் புகழ் பெற்றது.',
    enHistory:
      'A 16th-century Vijayanagara–Nayaka architectural masterpiece celebrated for its carved granite musical pillars that resonate with classical Carnatic notes when gently tapped.',
    taCulture:
      'சொர்ண ஆகர்ஷண பைரவர் சந்நிதி, கிருஷ்ணர், கருடாழ்வார், நரசிம்மர் மற்றும் உலகளந்த பெருமாள் நுணுக்கமான கற்சிற்பங்கள் தமிழகச் சிற்பக்கலையின் உச்சம்.',
    enCulture:
      'Home to intricate stone carvings of Trivikrama, Narasimha, Karthaveeryarjuna, and the revered Swarna Akarshana Bhairava shrine.',
    taTips:
      'அஷ்டமி மற்றும் தேய்பிறை பைரவர் பூஜை நாட்களில் சிறப்பு வழிபாடுகள் நடைபெறும்; காலை 7–11:30 மற்றும் மாலை 4:30–8 திறந்திருக்கும்.',
    enTips:
      'Do not miss the ornate mandapam sculptures and musical pillar hall; open 7–11:30 AM and 4:30–8 PM.',
    photos: makeGallery(['temple', 'rockfort', 'palani'], 'தாடிக்கொம்பு சௌந்தரராஜ பெருமாள்', 'Thadikombu Perumal Temple'),
  },
  {
    id: 'enc-034',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'amber',
    taLabel: 'வடமதுரை பெருமாள் கோயில்',
    enLabel: 'Vadamadurai Perumal',
    taTitle: 'அருள்மிகு சௌந்தரராஜ பெருமாள் திருக்கோயில், வடமதுரை',
    enTitle: 'Vadamadurai Soundararaja Perumal Temple',
    taTaluk: 'வேடசந்தூர்',
    enTaluk: 'Vedasandur',
    distanceKm: '18 km',
    taRoute: 'NH-83 திருச்சி சாலை வழியே வடமதுரை (18 கி.மீ)',
    enRoute: '18 km northeast via Trichy Highway (NH-83)',
    taHistory:
      'பாண்டியர் மற்றும் நாயக்கர் காலக் கல்வெட்டுகள் கொண்ட பழமையான வைணவத் தலம்; மதுரை அழகர்கோயில் மரபுடன் இணைந்த வடமதுரை சௌந்தரராஜ பெருமாள் தலமாகப் போற்றப்படுகிறது.',
    enHistory:
      'An ancient Pandya–Nayaka Vaishnavite temple linked historically to Madurai Azhagar Kovil, adorned with stately granite gopurams and carved mandapams.',
    taCulture:
      'ஆடிப் பெருந்திருவிழா, புரட்டாசி சனிக்கிழமைகள் மற்றும் வைகுண்ட ஏகாதசி திருவிழாக்களில் வடக்கு திண்டுக்கல் கிராம மக்கள் திரளாகப் பங்கேற்கின்றனர்.',
    enCulture:
      'Aadi festival chariot processions and Purattasi Saturdays bring together farming communities across Vadamadurai and Ayalur.',
    taTips:
      'வடமதுரை ரயில் நிலையம் (VMD) கோயிலுக்கு மிக அருகில் அமைந்துள்ளது.',
    enTips:
      'Located close to Vadamadurai Railway Station (VMD) right along the Dindigul–Trichy corridor.',
    photos: makeGallery(['temple', 'palani', 'rockfort'], 'வடமதுரை சௌந்தரராஜ பெருமாள்', 'Vadamadurai Perumal Temple'),
  },
  {
    id: 'enc-035',
    category: 'temples-forts',
    iconName: 'flame',
    tone: 'rose',
    taLabel: 'அபிராமி அம்மன் கோயில்',
    enLabel: 'Abirami Amman Temple',
    taTitle: 'அருள்மிகு காளஹஸ்தீஸ்வரர் – ஞானாம்பிகை (அபிராமி அம்மன்) கோயில்',
    enTitle: 'Abirami Amman & Kalahastheeswarar Temple, Dindigul',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '2.5 km',
    taRoute: 'நாகல் நகர் / பெரிய கடை வீதி, திண்டுக்கல் நகர் மையம்',
    enRoute: 'Big Bazaar Street, Central Dindigul',
    taHistory:
      'ஆதியில் மலைக்கோட்டை உச்சியில் இருந்த அபிராமி அம்மன் மற்றும் பத்மகிரீஸ்வரர் வழிபாடு, 18-ஆம் நூற்றாண்டு போர்ச் சூழலில் நகரின் மையத்தில் விரிவான சிவாலயமாக மறுபிரதிஷ்டை செய்யப்பட்டது.',
    enHistory:
      'Originally venerated atop Dindigul Rock Fort, the sacred deities were enshrined in the grand town temple complex during the 18th century.',
    taCulture:
      'திண்டுக்கல் நகரின் மிக முக்கிய சிவாலயமாக, நவராத்திரி கொலு, மகாசிவராத்திரி, ஆடி வெள்ளி மற்றும் பிரதோஷ வழிபாடுகள் கோலாகலமாக நடைபெறுகின்றன.',
    enCulture:
      'The spiritual heart of Dindigul Town, renowned for Navaratri music concerts, Maha Shivaratri vigils, and temple car festivals.',
    taTips:
      'மலைக்கோட்டை மற்றும் பெரிய கடை வீதி நடைப்பயணத்துடன் இக்கோயிலை எளிதாகத் தரிசிக்கலாம்.',
    enTips:
      'Within walking distance of Dindigul Rock Fort and the historic bazaar streets.',
    photos: makeGallery(['temple', 'rockfort', 'palani'], 'அபிராமி அம்மன் கோயில்', 'Abirami Amman Temple'),
  },
  {
    id: 'enc-036',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'emerald',
    taLabel: 'பேகம்பூர் பெரிய பள்ளிவாசல்',
    enLabel: 'Begambur Big Mosque',
    taTitle: 'பேகம்பூர் பெரிய பள்ளிவாசல் (திப்பு சுல்தான் கால வரலாறு)',
    enTitle: 'Begambur Big Mosque (Tipu Sultan Heritage)',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '3 km',
    taRoute: 'பேகம்பூர், மதுரை சாலை, திண்டுக்கல்',
    enRoute: 'Begambur, Madurai Road, Dindigul',
    taHistory:
      '18-ஆம் நூற்றாண்டில் ஹைதர் அலியின் இளைய சகோதரி அமீருன்னிசா பேகம் நினைவாகவும், மைசூர் – திண்டுக்கல் வரலாற்றுக் காலத்திலும் உருவாக்கப்பட்ட 300 ஆண்டுகள் பழமையான பள்ளிவாசல்.',
    enHistory:
      'A nearly 300-year-old architectural landmark built in the 18th century during the Hyder Ali & Tipu Sultan era in memory of Hyder Ali’s sister Ameerunnisa Begum.',
    taCulture:
      'திண்டுக்கல் மாவட்டத்தின் மதநல்லிணக்கத்திற்கும், வரலாற்று இஸ்லாமியக் கட்டிடக்கலைக்கும், ரம்ஜான் & பக்ரீத் பெருநாள் ஒற்றுமைக்கும் உயரிய அடையாளமாகும்.',
    enCulture:
      'An enduring symbol of Dindigul’s communal harmony, Indo-Islamic dome architecture, and shared regional history.',
    taTips:
      'திண்டுக்கல் நகரின் மையத்திலேயே உள்ளதால் அனைத்துப் பகுதிகளிலிருந்தும் எளிதாக அணுகலாம்.',
    enTips:
      'Situated right on Madurai Road in Begambur, 3 km from Dindigul Junction.',
    photos: makeGallery(['rockfort', 'temple', 'highway'], 'பேகம்பூர் பெரிய பள்ளிவாசல்', 'Begambur Big Mosque'),
  },
  {
    id: 'enc-037',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'sky',
    taLabel: 'புனித வளனார் பேராலயம்',
    enLabel: 'St. Joseph’s Cathedral',
    taTitle: 'புனித வளனார் (St. Joseph’s) கதீட்ரல் பேராலயம், திண்டுக்கல்',
    enTitle: 'St. Joseph’s Cathedral, Dindigul',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '2 km',
    taRoute: 'சிலுவத்தூர் சாலை / மேட்டுப்பட்டி, திண்டுக்கல்',
    enRoute: 'Siluvathur Road / Mettupatti, Dindigul',
    taHistory:
      '1866-ஆம் ஆண்டு கோதிக் (Gothic) கட்டிடக்கலை பாணியில் கட்டப்பட்ட இந்தப் பேராலயம், 2003-இல் உருவாக்கப்பட்ட திண்டுக்கல் கத்தோலிக்க மறைமாவட்டத்தின் தலைமை ஆலயமாகும்.',
    enHistory:
      'Built in classic European Gothic revival style in 1866, St. Joseph’s Cathedral serves as the mother church of the Roman Catholic Diocese of Dindigul.',
    taCulture:
      'கல்வி, மருத்துவம் மற்றும் சமூகப் பணிகளில் நூற்றாண்டு கால பங்களிப்பை வழங்கி வரும் திண்டுக்கல்லின் அமைதியான ஆன்மீக மையம்.',
    enCulture:
      'Anchors over a century of educational institutions, hospitals, and joyous Christmas and St. Joseph’s Feast celebrations.',
    taTips:
      'விளக்கொளியில் ஜொலிக்கும் கிறிஸ்துமஸ் மற்றும் புத்தாண்டு காலங்களில் இப்பேராலயம் மிகவும் அழகாகக் காட்சியளிக்கும்.',
    enTips:
      'Admire the vaulted arches and stained-glass windows during quiet weekday mornings or festive evening illuminations.',
    photos: makeGallery(['temple', 'rockfort', 'kodaikanal'], 'புனித வளனார் பேராலயம்', 'St. Joseph’s Cathedral'),
  },
  {
    id: 'enc-038',
    category: 'temples-forts',
    iconName: 'flame',
    tone: 'amber',
    taLabel: 'திருஆவினன்குடி கோயில்',
    enLabel: 'Thiru Avinankudi Temple',
    taTitle: 'அருள்மிகு குழந்தை வேலாயுத சுவாமி — திருஆவினன்குடி (3-ஆம் படைவீடு)',
    enTitle: 'Thiru Avinankudi Temple (Original 3rd Arupadai Veedu)',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '58 km',
    taRoute: 'பழனி மலை அடிவாரம், கிரிவீதி',
    enRoute: 'Palani Hill Foothills, Giriveethi',
    taHistory:
      'சங்கப் புலவர் நக்கீரர் திருமுருகாற்றுப்படையில் பாடிய மூன்றாம் படைவீடான திருஆவினன்குடி, பழனி மலை அடிவாரத்தில் மயில் மீது அமர்ந்த குழந்தை வேலாயுதராக அருள்பாலிக்கும் தலமாகும்.',
    enHistory:
      'Celebrated in Sangam poet Nakkeerar’s Thirumurugatrupadai as the original Third Arupadai Veedu, enshrining Murugan seated gracefully upon his peacock.',
    taCulture:
      'திருஆவினன்குடியை தரிசித்த பிறகே பழனி மலைக்கோயிலுக்கு ஏறிச் செல்லும் மரபு பல நூற்றாண்டுகளாகப் பின்பற்றப்படுகிறது.',
    enCulture:
      'Traditional pilgrimage custom begins with worship at Thiru Avinankudi before ascending Sivagiri Hill.',
    taTips:
      'பழனி அடிவார கிரிவலப் பாதையில் அமைந்துள்ளதால் மலை ஏறுவதற்கு முன்பு எளிதாகத் தரிசிக்கலாம்.',
    enTips:
      'Located right along the foothills Girivalam circuit; take 20 minutes to admire its ancient Chera-Pandya inscriptions.',
    photos: makeGallery(['palani', 'temple', 'rockfort'], 'திருஆவினன்குடி கோயில்', 'Thiru Avinankudi'),
  },
  {
    id: 'enc-039',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'rose',
    taLabel: 'பெரியநாயகி அம்மன் கோயில்',
    enLabel: 'Periyanayaki Amman Palani',
    taTitle: 'அருள்மிகு பெரியநாயகி அம்மன் (ஊர்க்கோயில்), பழனி',
    enTitle: 'Periyanayaki Amman Temple, Palani Town',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '57 km',
    taRoute: 'பழனி நகர் மையம் (மலைக்கோயிலிலிருந்து 1.5 கி.மீ)',
    enRoute: 'Palani Town Centre (1.5 km from Hill Temple)',
    taHistory:
      'கைலாசநாதர், பெரியநாயகி அம்மன் மற்றும் முத்துக்குமாரசுவாமி ஆகியோருக்கு அர்ப்பணிக்கப்பட்ட பழமையான ஊர்க்கோயில்; பழனி தைப்பூசத் தேரோட்டம் இங்கிருந்தே தொடங்குகிறது.',
    enHistory:
      'Historic town temple dedicated to Kailasanathar, Periyanayaki Amman, and Muthukumaraswamy — the ceremonial starting point for Palani’s grand Thaipoosam chariot procession.',
    taCulture:
      'அழகிய கல் மண்டபங்கள், தங்கத் தேர் மரபு மற்றும் பாரம்பரிய நாதஸ்வர இசை வழிபாடுகள் இங்கு சிறப்பு.',
    enCulture:
      'Renowned for traditional Nadaswaram concerts, grand wooden temple cars, and festival illumination.',
    taTips:
      'பழனி பேருந்து நிலையம் & ரயில் நிலையத்திற்கு மிக அருகில் அமைந்துள்ளது.',
    enTips:
      'Easily walkable from Palani Bus Stand and Railway Station.',
    photos: makeGallery(['temple', 'palani', 'rockfort'], 'பெரியநாயகி அம்மன் கோயில்', 'Periyanayaki Amman'),
  },
  {
    id: 'enc-040',
    category: 'temples-forts',
    iconName: 'flame',
    tone: 'crimson',
    taLabel: 'கோட்டை மாரியம்மன் கோயில்',
    enLabel: 'Kottai Mariamman Temple',
    taTitle: 'அருள்மிகு கோட்டை மாரியம்மன் திருக்கோயில், திண்டுக்கல்',
    enTitle: 'Kottai Mariamman Temple, Dindigul',
    taTaluk: 'திண்டுக்கல் மேற்கு',
    enTaluk: 'Dindigul West',
    distanceKm: '2.8 km',
    taRoute: 'மலைக்கோட்டை அடிவாரம், திண்டுக்கல்',
    enRoute: 'Foothills of Dindigul Rock Fort',
    taHistory:
      '200 ஆண்டுகளுக்கும் மேலான வரலாறு கொண்ட இக்கோயில், திண்டுக்கல் மலைக்கோட்டைக் காவல் தெய்வமாகப் போற்றப்படும் கோட்டை மாரியம்மனுக்கு அர்ப்பணிக்கப்பட்டுள்ளது.',
    enHistory:
      'Over two centuries old, Kottai Mariamman is venerated as the guardian goddess at the base of Dindigul Rock Fort.',
    taCulture:
      'ஒவ்வொரு மாசி மாதமும் 20 நாட்கள் நடைபெறும் மாசித் திருவிழா, பூக்குழி இறங்குதல், பூச்சொரிதல் மற்றும் தெப்பத்திருவிழா திண்டுக்கல் மாவட்டத்தின் மிகப்பெரிய மக்கள்திருவிழா.',
    enCulture:
      'The 20-day Masi Festival with flower showers, fire-walking rituals, and folk dances unites the entire Dindigul populace.',
    taTips:
      'பிப்ரவரி–மார்ச் மாசித் திருவிழா காலத்தில் திண்டுக்கல் நகரமே விழாக்கோலம் பூண்டிருக்கும்.',
    enTips:
      'Visit during the vibrant February–March Masi festival or pair with a morning climb of Dindigul Rock Fort.',
    photos: makeGallery(['temple', 'rockfort', 'biryaniFlowers'], 'கோட்டை மாரியம்மன் கோயில்', 'Kottai Mariamman'),
  },
  {
    id: 'enc-041',
    category: 'temples-forts',
    iconName: 'flame',
    tone: 'amber',
    taLabel: 'நத்தம் மாரியம்மன் கோயில்',
    enLabel: 'Natham Mariamman Temple',
    taTitle: 'அருள்மிகு மாரியம்மன் திருக்கோயில், நத்தம்',
    enTitle: 'Natham Mariamman Temple (Maasi Fire-Walk)',
    taTaluk: 'நத்தம்',
    enTaluk: 'Natham',
    distanceKm: '36 km',
    taRoute: 'SH-35 வழியே திண்டுக்கல் – சாணார்பட்டி – நத்தம்',
    enRoute: 'SH-35 via Dindigul – Sanarpatti – Natham',
    taHistory:
      'நத்தம் பகுதியின் பழமையான காவல் தெய்வமாகப் போற்றப்படும் இக்கோயில், மாசிப் பெருந்திருவிழா பூக்குழிக்கு தென் தமிழகம் முழுவதும் பிரசித்தி பெற்றது.',
    enHistory:
      'One of South Tamil Nadu’s most celebrated Amman shrines, famous across Madurai, Sivagangai, and Dindigul for its massive annual Maasi festival.',
    taCulture:
      'லட்சக்கணக்கான பக்தர்கள் 15 நாள் விரதமிருந்து அக்னிச்சட்டி மற்றும் பூக்குழி இறங்கும் பக்திப் பாரம்பரியம்.',
    enCulture:
      'Tens of thousands of devotees observe 15-day austerities and participate in the sacred Maasi festival rituals.',
    taTips:
      'நத்தம் பேருந்து நிலையத்திலிருந்து 1 கி.மீ தொலைவில் அமைந்துள்ளது.',
    enTips:
      'Located 1 km from Natham Bus Stand; easily combined with Karantha Malai scenic drive.',
    photos: makeGallery(['temple', 'jallikattu', 'sirumalai'], 'நத்தம் மாரியம்மன் கோயில்', 'Natham Mariamman'),
  },
  {
    id: 'enc-042',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'indigo',
    taLabel: 'கன்னிவாடி சோமேஸ்வரர் கோயில்',
    enLabel: 'Kannivadi Someswarar',
    taTitle: 'அருள்மிகு சோமேஸ்வரர் – ஞானாம்பிகை கோயில், கன்னிவாடி',
    enTitle: 'Kannivadi Someswarar Temple & Zamindari Heritage',
    taTaluk: 'திண்டுக்கல் மேற்கு',
    enTaluk: 'Dindigul West',
    distanceKm: '23 km',
    taRoute: 'திண்டுக்கல் – ரெட்டியார்சத்திரம் – கன்னிவாடி',
    enRoute: 'Dindigul – Reddiyarchatram – Kannivadi',
    taHistory:
      'பழமையான கன்னிவாடி பாளையப்பட்டு வரலாற்றுடன் இணைந்த சோமேஸ்வரர் சிவாலயம் மற்றும் அருகிலுள்ள மேற்குத் தொடர்ச்சி மலை அடிவாரச் சூழல் சிறப்புமிக்கது.',
    enHistory:
      'Linked to the historic Kannivadi Palayakkarar chieftaincy, featuring serene granite stonework beneath the Palani Hills foothills.',
    taCulture:
      'கன்னிவாடி மற்றும் ரெட்டியார்சத்திரம் பகுதி விவசாயிகள், தோட்டக்கலை மற்றும் கிராமியத் திருவிழாக்களின் மையம்.',
    enCulture:
      'Surrounded by verdant vegetable and flower farms and renowned for rural folk festivals.',
    taTips:
      'பழனி செல்லும் வழியில் 5 கி.மீ விலகி இத்தொன்மையான கோயிலைத் தரிசிக்கலாம்.',
    enTips:
      'A peaceful 5 km detour off the Dindigul–Oddanchatram highway.',
    photos: makeGallery(['temple', 'sirumalai', 'palani'], 'கன்னிவாடி சோமேஸ்வரர் கோயில்', 'Kannivadi Someswarar'),
  },
  {
    id: 'enc-043',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'teal',
    taLabel: 'வத்தலகுண்டு காசி விஸ்வநாதர்',
    enLabel: 'Batlagundu Kasi Viswanathar',
    taTitle: 'அருள்மிகு காசி விஸ்வநாதர் & விசாலாட்சி கோயில், வத்தலகுண்டு',
    enTitle: 'Batlagundu Kasi Viswanathar Temple',
    taTaluk: 'நிலக்கோட்டை',
    enTaluk: 'Nilakottai',
    distanceKm: '38 km',
    taRoute: 'NH-183 வழியே செம்பட்டி – வத்தலகுண்டு',
    enRoute: 'NH-183 via Sembatti – Batlagundu',
    taHistory:
      'மஞ்சளாறு கரையோரத்தில் பழமையான வத்தலகுண்டு நகரில் அமைந்துள்ள காசி விஸ்வநாதர் கோயில், கொடைக்கானல் யாத்திரைக்கு முன் வழிபடும் புனிதத் தலமாகும்.',
    enHistory:
      'An ancient riverside Shiva shrine in Batlagundu near the Manjalar stream, traditionally visited by travelers heading up to Kodaikanal.',
    taCulture:
      'தென் தமிழகத்தின் புகழ்பெற்ற வெற்றிலை, மாம்பழம் மற்றும் வாழை வணிக நகரத்தின் ஆன்மீக அடையாளம்.',
    enCulture:
      'Anchor of Batlagundu’s vibrant spice, mango, and betel leaf trading community.',
    taTips:
      'கொடைக்கானல் பயணத்தின்போது வத்தலகுண்டில் காலை உணவு மற்றும் கோயில் தரிசனம் மேற்கொள்ளலாம்.',
    enTips:
      'A convenient spiritual and breakfast stopover before ascending the Kodaikanal Ghat Road.',
    photos: makeGallery(['temple', 'kodaikanal', 'waterfalls'], 'வத்தலகுண்டு காசி விஸ்வநாதர்', 'Batlagundu Kasi Viswanathar'),
  },
  {
    id: 'enc-044',
    category: 'temples-forts',
    iconName: 'flower',
    tone: 'rose',
    taLabel: 'நிலக்கோட்டை மாரியம்மன்',
    enLabel: 'Nilakottai Heritage Shrines',
    taTitle: 'நிலக்கோட்டை மாரியம்மன், பித்தளை கைவினை & மலர் பாரம்பரியம்',
    enTitle: 'Nilakottai Mariamman Shrine & Brass Craft Heritage',
    taTaluk: 'நிலக்கோட்டை',
    enTaluk: 'Nilakottai',
    distanceKm: '34 km',
    taRoute: 'திண்டுக்கல் – செம்பட்டி – நிலக்கோட்டை (34 கி.மீ)',
    enRoute: 'Dindigul – Sembatti – Nilakottai (34 km)',
    taHistory:
      'பழமையான கோயில் திருப்பணிகளுக்கான பித்தளை விளக்குகள், கோயில் மணிகள் மற்றும் வெண்கலச் சிலைகள் வார்க்கும் கைவினை மரபு நிலக்கோட்டையின் நூற்றாண்டு காலப் பெருமை.',
    enHistory:
      'Celebrated both for its historic Mariamman & Perumal shrines and centuries-old brass lamp and temple bell casting guilds.',
    taCulture:
      'தமிழகத்தின் மிகப்பெரிய மல்லிகை & சாமந்தி மலர்ச் சந்தையிலிருந்து அதிகாலையில் கோயில்களுக்கு மலர்கள் அனுப்பப்படுகின்றன.',
    enCulture:
      'Supplies fragrant jasmine garlands and traditional brassware to temples across Tamil Nadu.',
    taTips:
      'அதிகாலை 5:00–7:30 மணிக்குள் நிலக்கோட்டை மலர்ச் சந்தையையும் கோயிலையும் சேர்த்துப் பார்வையிடலாம்.',
    enTips:
      'Visit between 5:30 AM and 8 AM to witness the flower auctions and artisan brass foundries.',
    photos: makeGallery(['biryaniFlowers', 'temple', 'giTreasures'], 'நிலக்கோட்டை கோயில் & மலர்', 'Nilakottai Shrines'),
  },
  {
    id: 'enc-045',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'emerald',
    taLabel: 'அய்யம்பாளையம் கைலாசநாதர்',
    enLabel: 'Ayyampalayam Kailasanathar',
    taTitle: 'அருள்மிகு கைலாசநாதர் கோயில் & மருதாநதி சூழல், அய்யம்பாளையம்',
    enTitle: 'Ayyampalayam Kailasanathar & Foothill Shrine',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '24 km',
    taRoute: 'திண்டுக்கல் – செம்பட்டி – அய்யம்பாளையம்',
    enRoute: 'Dindigul – Sembatti – Ayyampalayam',
    taHistory:
      'பசுமையான தென்னந்தோப்புகள் மற்றும் கீழ்பழனி மலை அடிவாரத்தில் அமைந்துள்ள பழமையான சிவாலயம் மற்றும் காளியம்மன் திருக்கோயில்.',
    enHistory:
      'A tranquil historic Shiva temple framed by endless coconut groves at the foot of the Lower Palani ridge.',
    taCulture:
      'அய்யம்பாளையம் இளநீர், தென்னை விவசாயம் மற்றும் மருதாநதி பாசன மரபின் பண்பாட்டு அடையாளம்.',
    enCulture:
      'Celebrated for serene village temple festivals and lush tender-coconut plantations.',
    taTips:
      'மருதாநதி அணையிலிருந்து வெறும் 4 கி.மீ தொலைவில் அமைந்துள்ளது.',
    enTips:
      'Just 4 km from Marudhanadhi Dam — perfect for a relaxed rural heritage drive.',
    photos: makeGallery(['temple', 'waterfalls', 'sirumalai'], 'அய்யம்பாளையம் கைலாசநாதர்', 'Ayyampalayam Shrine'),
  },
  {
    id: 'enc-046',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'cyan',
    taLabel: 'ஆத்தூர் காசி விஸ்வநாதர்',
    enLabel: 'Athoor River Shrine',
    taTitle: 'ஆத்தூர் காசி விஸ்வநாதர் & காமராஜர் நீர்த்தேக்கக் கோயில்கள்',
    enTitle: 'Athoor Kasi Viswanathar & Riverside Heritage',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '19 km',
    taRoute: 'திண்டுக்கல் – சின்னாளபட்டி – ஆத்தூர் (19 கி.மீ)',
    enRoute: 'Dindigul – Chinnalapatti – Athoor (19 km)',
    taHistory:
      'ஆற்றங்கரை ஓரத்தில் அமைந்ததால் ‘ஆற்றூர்’ (ஆத்தூர்) எனப் பெயர் பெற்ற இப்பழமை ஊரில் பாண்டியர் காலக் கோயில்களும் அழகிய குளங்களும் உள்ளன.',
    enHistory:
      'Named ‘Aatroor’ (Town by the River), Athoor preserves Pandya-era shrines nestled beside shimmering tanks and betel gardens.',
    taCulture:
      'ஆத்தூர் வெற்றிலை விவசாயம், பழமையான கோயில் தெப்பம் மற்றும் அமைதியான கிராமிய வாழ்வுக்குப் புகழ்பெற்றது.',
    enCulture:
      'Harmonizes sacred river traditions with lush green betel vine cultivation.',
    taTips:
      'காலை நேரத்தில் ஆத்தூர் ஏரி மற்றும் வெற்றிலைத் தோட்டங்களைச் சுற்றிப் பார்ப்பது மன அமைதி தரும்.',
    enTips:
      'Combine with Kamarajar Sagar Dam (3 km away) for a calm morning heritage trail.',
    photos: makeGallery(['temple', 'waterfalls', 'giTreasures'], 'ஆத்தூர் காசி விஸ்வநாதர்', 'Athoor River Shrine'),
  },
  {
    id: 'enc-047',
    category: 'temples-forts',
    iconName: 'flame',
    tone: 'amber',
    taLabel: 'வேடசந்தூர் நரசிம்மர் & முருகன்',
    enLabel: 'Vedasandur Historic Temples',
    taTitle: 'வேடசந்தூர் அருள்மிகு நரசிங்கப் பெருமாள் & தண்டாயுதபாணி கோயில்கள்',
    enTitle: 'Vedasandur Narasimha & Murugan Temples',
    taTaluk: 'வேடசந்தூர்',
    enTaluk: 'Vedasandur',
    distanceKm: '23 km',
    taRoute: 'NH-44 கரூர் சாலை வழியே வேடசந்தூர் (23 கி.மீ)',
    enRoute: 'NH-44 Karur Highway to Vedasandur (23 km)',
    taHistory:
      'குடகனாறு கரையில் அமைந்த வரலாற்றுப் புகழ்மிக்க வேடசந்தூரில் பழமையான பெருமாள், சிவன் மற்றும் முருகன் ஆலயங்கள் அமைந்துள்ளன.',
    enHistory:
      'Set along the Kudaganar River banks, Vedasandur preserves historic stone temples serving northern Dindigul communities.',
    taCulture:
      'கிராமிய நாட்டுப்புறக் கலைகள், திருவிழாத் தேரோட்டம் மற்றும் நூற்பாலைத் தொழில் நகரின் ஆன்மீக மையம்.',
    enCulture:
      'Hosts colourful local chariot festivals and classical Tamil temple music traditions.',
    taTips:
      'NH-44 நெடுஞ்சாலைக்கு அருகிலேயே அமைந்துள்ளதால் பயண வழியில் எளிதாகத் தரிசிக்கலாம்.',
    enTips:
      'Convenient stop right along the NH-44 Dindigul–Karur highway.',
    photos: makeGallery(['temple', 'palani', 'highway'], 'வேடசந்தூர் கோயில்கள்', 'Vedasandur Temples'),
  },
  {
    id: 'enc-048',
    category: 'temples-forts',
    iconName: 'landmark',
    tone: 'violet',
    taLabel: 'பழைய ஆயக்குடி கோயில்கள்',
    enLabel: 'Old Ayakudi Temples',
    taTitle: 'பழைய ஆயக்குடி பாலசுப்பிரமணியர் & சோழீஸ்வரர் கோயில்கள்',
    enTitle: 'Old Ayakudi Ancient Chola-Pandya Temples',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '53 km',
    taRoute: 'NH-83 வழியே பழனிக்கு 5 கி.மீ முன்பு ஆயக்குடி',
    enRoute: 'Ayakudi, 5 km east of Palani off NH-83',
    taHistory:
      'ஆயக்குடி ஜமீன் வரலாற்றையும், சோழ–பாண்டியர் காலக் கல்வெட்டுகளையும் தாங்கிய பழமையான கோயில்களும் குளங்களும் இங்குள்ளன.',
    enHistory:
      'Former seat of the Ayakudi Zamindari, preserving Chola-Pandya stone temples and historic water tanks.',
    taCulture:
      'ஆயக்குடி கொய்யாப்பழத் தோட்டங்கள் மற்றும் பழனி முருகன் கோயில் பாதயாத்திரை பக்தர்களுக்கு அன்னதானம் வழங்கும் விருந்தோம்பல் ஊர்.',
    enCulture:
      'Famed for sweet Ayakudi guavas and generous Annadhanam hospitality to Palani pilgrims.',
    taTips:
      'பழனி கோயில் செல்லும்போது ஆயக்குடி தோட்டத்து ஃப்ரெஷ் கொய்யாப்பழங்களை சுவைக்க மறவாதீர்கள்.',
    enTips:
      'Sample orchard-fresh Ayakudi guavas along the roadside stalls en route to Palani.',
    photos: makeGallery(['temple', 'palani', 'giTreasures'], 'பழைய ஆயக்குடி கோயில்கள்', 'Old Ayakudi Temples'),
  },

  // --- 14 JALLIKATTU & CULTURAL HERITAGE ---
  {
    id: 'enc-049',
    category: 'jallikattu-culture',
    iconName: 'trophy',
    tone: 'crimson',
    taLabel: 'தமிழகத்தின் ஜல்லிக்கட்டு கோட்டை',
    enLabel: 'Jallikattu Capital of TN',
    taTitle: 'தமிழகத்தின் ஜல்லிக்கட்டு கோட்டை — திண்டுக்கல் மாவட்டம்',
    enTitle: 'Jallikattu Capital of Tamil Nadu — Dindigul District',
    taTaluk: 'நத்தம் · சாணார்பட்டி · திண்டுக்கல்',
    enTaluk: 'Natham · Sanarpatti · District-Wide',
    distanceKm: '12–42 km',
    taRoute: 'நத்தம், சாணார்பட்டி, கொசவபட்டி, தவசிமடை, கோபால்பட்டி, ஏ.வெள்ளோடு, மாரம்பாடி',
    enRoute: 'Natham, Sanarpatti, Kosavapatti, Thavasimadai, Gopalpatti, A. Vellode & Marambadi',
    taHistory:
      'தமிழ்நாட்டிலேயே அதிக எண்ணிக்கையிலான (50-க்கும் மேற்பட்ட) அரசிதழ் அங்கீகாரம் பெற்ற ஜல்லிக்கட்டுப் போட்டிகள் நடைபெறும் மாவட்டம் திண்டுக்கல்! சங்க கால ‘ஏறுதழுவுதல்’ வீர விளையாட்டு இன்றும் இங்கு மிக எழுச்சியுடன் பாதுகாக்கப்படுகிறது.',
    enHistory:
      'Dindigul District proudly hosts the highest number of officially notified Jallikattu events in Tamil Nadu (50+ village arenas every season), keeping the 2,500-year-old Sangam-era ‘Eru Thazhuvuthal’ heritage alive.',
    taCulture:
      'தைப்பொங்கல் முதல் சித்திரை வரை நத்தம், சாணார்பட்டி, கொசவபட்டி, தவசிமடை, கோபால்பட்டி, பிள்ளமநாயக்கன்பட்டி, ஏ.வெள்ளோடு, மாரம்பாடி வாடிவாசல்களில் நாட்டு மாடுகள் கம்பீரமாகச் சீறிப்பாயும்; இது ஆயிரக்கணக்கான நாட்டு மாடு வளர்ப்பு விவசாயிகளின் வாழ்வாதாரமும் பண்பாட்டுப் பெருமையுமாகும்.',
    enCulture:
      'From Pongal through April, bulls thunder out of vadi vasals across Natham, Sanarpatti, Kosavapatti, Thavasimadai, Gopalpatti, Pillamanayakkanpatti, A. Vellode, and Marambadi — sustaining native cattle conservation and rural livelihoods.',
    taTips:
      'ஜனவரி முதல் மே வரை மாவட்ட நிர்வாகத்தின் வழிகாட்டுதலின்படி பாதுகாப்பான பார்வையாளர் மாடங்களில் அமர்ந்து ஜல்லிக்கட்டை ரசிக்கலாம்.',
    enTips:
      'Season peaks January–April; spectators enjoy safe tiered galleries supervised by District Administration and veterinary teams.',
    photos: makeGallery(['jallikattu', 'rockfort', 'temple'], 'தமிழகத்தின் ஜல்லிக்கட்டு கோட்டை', 'Jallikattu Capital of Tamil Nadu'),
  },
  {
    id: 'enc-050',
    category: 'jallikattu-culture',
    iconName: 'trophy',
    tone: 'amber',
    taLabel: 'நத்தம் & கொசவபட்டி ஜல்லிக்கட்டு',
    enLabel: 'Natham & Kosavapatti Arenas',
    taTitle: 'நத்தம் & கொசவபட்டி வரலாற்று ஜல்லிக்கட்டு வாடிவாசல்கள்',
    enTitle: 'Natham & Kosavapatti Iconic Jallikattu Arenas',
    taTaluk: 'நத்தம் · திண்டுக்கல் கிழக்கு',
    enTaluk: 'Natham & Dindigul East',
    distanceKm: '26–36 km',
    taRoute: 'SH-35 நத்தம் சாலை & கொசவபட்டி புனித அந்தோணியார் திடல்',
    enRoute: 'SH-35 Natham Corridor & Kosavapatti Arena',
    taHistory:
      'கொசவபட்டி மற்றும் நத்தம் பகுதி ஜல்லிக்கட்டுப் போட்டிகள் மதநல்லிணக்கத்துடன் ஊர்த் திருவிழாக்களின் ஒரு பகுதியாகப் பல தலைமுறைகளாக நடத்தப்பட்டு வருகின்றன.',
    enHistory:
      'Kosavapatti and Natham host some of Dindigul’s most famous historic Jallikattu arenas, celebrated for extraordinary communal harmony across village church and temple festivals.',
    taCulture:
      'நூற்றுக்கணக்கான காளைகள் மற்றும் சிறந்த மாடுபிடி வீரர்கள் பங்கேற்று தங்கக் காசுகள், பீரோ, மிதிவண்டி மற்றும் கௌரவப் பரிசுகளை வெல்லும் திருவிழா.',
    enCulture:
      'Over 600–800 native bulls and skilled tamers gather annually in festive arenas backed by traditional parai drumbeats.',
    taTips:
      'அதிகாலை 7:30 மணிக்குள் அரங்கை அடைந்தால் வாடிவாசல் பூஜை மற்றும் கோயில் காளை மரியாதையை நேரில் காணலாம்.',
    enTips:
      'Arrive by 7:30 AM to witness the traditional temple-bull salute before main arena rounds begin.',
    photos: makeGallery(['jallikattu', 'sirumalai', 'temple'], 'நத்தம் & கொசவபட்டி ஜல்லிக்கட்டு', 'Natham & Kosavapatti Jallikattu'),
  },
  {
    id: 'enc-051',
    category: 'jallikattu-culture',
    iconName: 'flame',
    tone: 'crimson',
    taLabel: 'சாணார்பட்டி & தவசிமடை',
    enLabel: 'Sanarpatti & Thavasimadai',
    taTitle: 'சாணார்பட்டி & தவசிமடை பாரம்பரிய ஜல்லிக்கட்டு திடல்கள்',
    enTitle: 'Sanarpatti & Thavasimadai Jallikattu Heartland',
    taTaluk: 'திண்டுக்கல் கிழக்கு',
    enTaluk: 'Dindigul East',
    distanceKm: '16 km',
    taRoute: 'திண்டுக்கல் – சாணார்பட்டி – தவசிமடை (SH-35)',
    enRoute: 'Dindigul – Sanarpatti – Thavasimadai (SH-35)',
    taHistory:
      'சாணார்பட்டி ஒன்றியம் திண்டுக்கல் மாவட்டத்தில் மிக அதிக ஜல்லிக்கட்டு கிராமங்களைக் கொண்ட வீர விளையாட்டு மையமாகத் திகழ்கிறது.',
    enHistory:
      'Sanarpatti block hosts the densest concentration of traditional Jallikattu villages in Dindigul, led by the renowned Thavasimadai and Sanarpatti arenas.',
    taCulture:
      'கிராமத்து இளைஞர்களின் உடற்தகுதி, காளை வளர்ப்புப் பாசம் மற்றும் ஊர் ஒற்றுமையை வெளிப்படுத்தும் வருடாந்திரப் பண்பாட்டு விழா.',
    enCulture:
      'Bulls are raised as beloved family members with nutritious cottonseed, horsegram, and daily swimming exercises.',
    taTips:
      'தை மற்றும் மாசி மாத வார இறுதிகளில் சாணார்பட்டி சுற்றுவட்டாரத்தில் தொடர்ந்து ஜல்லிக்கட்டுப் போட்டிகள் நடைபெறும்.',
    enTips:
      'Winter weekends in January and February feature back-to-back traditional festivals across Sanarpatti villages.',
    photos: makeGallery(['jallikattu', 'sirumalai', 'rockfort'], 'சாணார்பட்டி & தவசிமடை ஜல்லிக்கட்டு', 'Sanarpatti & Thavasimadai'),
  },
  {
    id: 'enc-052',
    category: 'jallikattu-culture',
    iconName: 'trophy',
    tone: 'amber',
    taLabel: 'கோபால்பட்டி & பிள்ளமநாயக்கன்பட்டி',
    enLabel: 'Gopalpatti & Pillamanayakkanpatti',
    taTitle: 'கோபால்பட்டி & பிள்ளமநாயக்கன்பட்டி ஜல்லிக்கட்டு மரபு',
    enTitle: 'Gopalpatti & Pillamanayakkanpatti Vadi Vasal',
    taTaluk: 'நத்தம் · திண்டுக்கல் கிழக்கு',
    enTaluk: 'Natham & Dindigul East',
    distanceKm: '22 km',
    taRoute: 'திண்டுக்கல் – கோபால்பட்டி – நத்தம் சாலை',
    enRoute: 'Dindigul – Gopalpatti – Natham Road',
    taHistory:
      'சிறுமலை கிழக்கு அடிவாரத்தில் அமைந்துள்ள கோபால்பட்டி மற்றும் பிள்ளமநாயக்கன்பட்டி வாடிவாசல்கள் வேகமும் துடிப்பும் மிக்க காளைகளுக்குப் புகழ்பெற்றவை.',
    enHistory:
      'Bordering the eastern Sirumalai slopes, Gopalpatti and Pillamanayakkanpatti are famed for disciplined, fast-paced Jallikattu meets.',
    taCulture:
      'புலிகுளம் மற்றும் காங்கேயம் இன நாட்டுக் காளைகளை பாதுகாப்பதில் இப்பகுதி விவசாயிகள் முன்னோடியாகத் திகழ்கின்றனர்.',
    enCulture:
      'Strongholds of Pulikulam and Kangayam indigenous bull breeding lineages.',
    taTips:
      'மாங்காய் & புளி தோப்புகளுக்கு நடுவே செல்லும் கோபால்பட்டி சாலை மிகவும் ரம்மியமானது.',
    enTips:
      'Accessible via SH-35 just 22 km east of Dindigul Junction.',
    photos: makeGallery(['jallikattu', 'sirumalai', 'highway'], 'கோபால்பட்டி & பிள்ளமநாயக்கன்பட்டி', 'Gopalpatti & Pillamanayakkanpatti'),
  },
  {
    id: 'enc-053',
    category: 'jallikattu-culture',
    iconName: 'award',
    tone: 'rose',
    taLabel: 'ஏ.வெள்ளோடு & மாரம்பாடி',
    enLabel: 'A. Vellode & Marambadi',
    taTitle: 'ஏ.வெள்ளோடு & மாரம்பாடி சிறப்பு ஜல்லிக்கட்டு விழாக்கள்',
    enTitle: 'A. Vellode & Marambadi Festival Jallikattu',
    taTaluk: 'திண்டுக்கல் கிழக்கு · வேடசந்தூர்',
    enTaluk: 'Dindigul East & Vedasandur',
    distanceKm: '14–21 km',
    taRoute: 'திண்டுக்கல் – ஏ.வெள்ளோடு (14 கி.மீ) · மாரம்பாடி (21 கி.மீ)',
    enRoute: 'Dindigul – A. Vellode (14 km) & Marambadi (21 km)',
    taHistory:
      'ஏ.வெள்ளோடு மற்றும் மாரம்பாடி கிராமங்கள் பங்குனி & சித்திரை திருவிழா ஜல்லிக்கட்டுப் போட்டிகளில் பல்லாயிரக்கணக்கான பார்வையாளர்களை ஈர்க்கும் புகழ்பெற்ற தலங்கள்.',
    enHistory:
      'A. Vellode and Marambadi host flagship spring Jallikattu tournaments attracting tens of thousands of spectators from Dindigul, Madurai, and Trichy.',
    taCulture:
      'மத நல்லிணக்க விழாக்கள், நாட்டுப்புறக் கலைகள் மற்றும் பாரம்பரிய விருந்தோம்பல் இவ்விரு ஊர்களின் அடையாளம்.',
    enCulture:
      'Renowned for inter-community hospitality, festive lighting, and preservation of rural sporting ethics.',
    taTips:
      'திண்டுக்கல் நகரிலிருந்து 25 நிமிடப் பயணத்தில் ஏ.வெள்ளோடு பகுதியை அடையலாம்.',
    enTips:
      'Just 25 minutes from central Dindigul with well-organized festival transit.',
    photos: makeGallery(['jallikattu', 'temple', 'rockfort'], 'ஏ.வெள்ளோடு & மாரம்பாடி', 'A. Vellode & Marambadi'),
  },
  {
    id: 'enc-054',
    category: 'jallikattu-culture',
    iconName: 'sprout',
    tone: 'emerald',
    taLabel: 'நாட்டு மாடு வளர்ப்பு வாழ்வாதாரம்',
    enLabel: 'Native Bull-Rearing Heritage',
    taTitle: 'காங்கேயம், புலிகுளம் & உம்பளச்சேரி நாட்டு மாடு வளர்ப்பு',
    enTitle: 'Kangayam & Pulikulam Native Bull-Rearing Livelihood',
    taTaluk: 'திண்டுக்கல் மாவட்டம் முழுவதும்',
    enTaluk: 'District-Wide Rural Belt',
    distanceKm: '5–55 km',
    taRoute: 'நத்தம், வேடசந்தூர், ஒட்டன்சத்திரம், சாணார்பட்டி கிராமங்கள்',
    enRoute: 'Natham, Vedasandur, Oddanchatram & Sanarpatti Farms',
    taHistory:
      'தமிழகத்தின் பாரம்பரிய நாட்டு மாட்டு இனங்களான காங்கேயம் மற்றும் புலிகுளம் மாடுகளின் மரபணுவைப் பாதுகாக்கும் இயற்கை வங்கியாக திண்டுக்கல் கிராமங்கள் செயல்படுகின்றன.',
    enHistory:
      'Rural Dindigul acts as a living genetic sanctuary protecting native Kangayam, Pulikulam, and Alambadi cattle breeds suited to tropical drylands.',
    taCulture:
      'இயற்கை உரம் (பஞ்சகவ்யா, ஜீவாமிர்தம்), உழவுப் பணி, பால் உற்பத்தி மற்றும் ஜல்லிக்கட்டுப் பாரம்பரியம் என நாட்டு மாடுகள் கிராமியப் பொருளாதாரத்தின் முதுகெலும்பு.',
    enCulture:
      'Supports organic Panchagavya farming, soil fertility, dairy livelihoods, and sustainable agro-ecology.',
    taTips:
      'கிராமப்புற கால்நடைச் சந்தைகளான ஒட்டன்சத்திரம், செம்பட்டி மற்றும் நத்தம் சந்தைகளில் நாட்டு மாட்டு இனங்களின் சிறப்பை அறியலாம்.',
    enTips:
      'Visit traditional weekly cattle shandies in Sembatti and Oddanchatram to witness rural agrarian heritage.',
    photos: makeGallery(['jallikattu', 'giTreasures', 'sirumalai'], 'நாட்டு மாடு வளர்ப்பு', 'Native Bull-Rearing'),
  },
  {
    id: 'enc-055',
    category: 'jallikattu-culture',
    iconName: 'book',
    tone: 'indigo',
    taLabel: 'இலக்கண செந்தமிழ் மண்',
    enLabel: 'Classical Literary Tamil',
    taTitle: 'இலக்கண & இலக்கிய செந்தமிழ் மண் — திண்டுக்கல் தமிழ் மரபு',
    enTitle: 'Classical Literary & Grammatical Tamil Heritage of Dindigul',
    taTaluk: 'திண்டுக்கல் மாவட்டம்',
    enTaluk: 'District-Wide Heritage',
    distanceKm: '0 km',
    taRoute: 'திண்டுக்கல் தமிழ் இலக்கிய மன்றங்கள் & காந்திகிராமம்',
    enRoute: 'Dindigul Literary Circles & Gandhigram',
    taHistory:
      'மதுரை சங்கத் தமிழின் வடக்கு எல்லையாகவும் கொங்குத் தமிழின் தெற்குச் சங்கமமாகவும் விளங்கும் திண்டுக்கல், தெளிவான உச்சரிப்பு, மரபு இலக்கணம் மற்றும் தூய செந்தமிழ் வழக்குக்குப் பெயர் பெற்றது.',
    enHistory:
      'Bridging Sangam Madurai Tamil and courteous Kongu Tamil, Dindigul is celebrated for crisp diction, classical grammatical clarity, and rich literary patronage.',
    taCulture:
      'திருக்குறள் மாநாடுகள், பட்டிமன்றங்கள், புலவர் மரபு, பழனி தலபுராண இலக்கியங்கள் மற்றும் காந்திகிராம தமிழ் ஆய்வுகள் இன்றும் இம்மண்ணில் செழித்தோங்குகின்றன.',
    enCulture:
      'Home to renowned Tamil scholars, Pattimandram debate traditions, Tirukkural forums, and Gandhigram Tamil research.',
    taTips:
      'திண்டுக்கல் புத்தகத் திருவிழா மற்றும் தமிழ் இலக்கிய சங்க நிகழ்ச்சிகள் ஆண்டுதோறும் ஆயிரக்கணக்கான வாசகர்களை ஒன்றிணைக்கின்றன.',
    enTips:
      'Explore annual Dindigul Book Fairs and classical literary meets held across the city and Gandhigram.',
    photos: makeGallery(['temple', 'rockfort', 'palani'], 'இலக்கண செந்தமிழ் மண்', 'Classical Tamil Heritage'),
  },
  {
    id: 'enc-056',
    category: 'jallikattu-culture',
    iconName: 'sparkles',
    tone: 'violet',
    taLabel: 'சித்தர் போகர் மரபு',
    enLabel: 'Siddhar Bogar Tradition',
    taTitle: 'பதினெண் சித்தர் போகர் & நவபாஷாண சித்த மருத்துவ மரபு',
    enTitle: 'Siddhar Bogar & Navapashanam Siddha Heritage',
    taTaluk: 'பழனி · கொடைக்கானல் · சிறுமலை',
    enTaluk: 'Palani · Kodaikanal · Sirumalai',
    distanceKm: '25–58 km',
    taRoute: 'பழனி மலைக்கோயில் போகர் ஜீவசமாதி & பூம்பாறை',
    enRoute: 'Palani Hill Temple Bogar Jeeva Samadhi & Poombarai',
    taHistory:
      'தமிழகத்தின் பதினெண் சித்தர்களில் முதன்மையானவரான போகர் சித்தர், பழனி மலையில் தவம் செய்து 9 மூலிகை/தாதுக்களால் நவபாஷாண முருகன் சிலையை உருவாக்கி, போகர் 7000 உள்ளிட்ட சித்த மருத்துவ நூல்களை அருளினார்.',
    enHistory:
      'One of the 18 revered Tamil Siddhars, Sage Bogar mastered alchemy and herbal medicine in the Palani Hills, creating the Navapashanam deity and composing timeless Siddha treatises.',
    taCulture:
      'பழனி மலைக்கோயிலின் தென்மேற்குப் பிரகாரத்தில் அமைந்துள்ள போகர் ஜீவசமாதி மற்றும் சிறுமலை மூலிகை ஆராய்ச்சி மரபு இன்றும் உலகளாவிய ஆய்வாளர்களை ஈர்க்கிறது.',
    enCulture:
      'Bogar’s Jeeva Samadhi inside Palani Hill Temple and Sirumalai’s medicinal flora keep Tamil Siddha medicine flourishing.',
    taTips:
      'பழனி மலைக்கோயில் பிரகாரத்தில் அமைந்துள்ள போகர் சந்நிதியில் அமைதியாகத் தியானிக்கலாம்.',
    enTips:
      'Visit Bogar’s quiet shrine in the southwest corridor of Palani Hill Temple after main darshan.',
    photos: makeGallery(['palani', 'sirumalai', 'temple'], 'சித்தர் போகர் மரபு', 'Siddhar Bogar Heritage'),
  },
  {
    id: 'enc-057',
    category: 'jallikattu-culture',
    iconName: 'music',
    tone: 'rose',
    taLabel: 'கரகாட்டம் & ஒயிலாட்டம்',
    enLabel: 'Karagattam & Oyilattam',
    taTitle: 'திண்டுக்கல் நாட்டுப்புறக் கலைகள் — கரகாட்டம், ஒயிலாட்டம், காவடியாட்டம்',
    enTitle: 'Folk Dances — Karagattam, Oyilattam & Kavadiyattam',
    taTaluk: 'திண்டுக்கல் · நத்தம் · பழனி',
    enTaluk: 'Dindigul · Natham · Palani',
    distanceKm: '0–58 km',
    taRoute: 'மாவட்டம் முழுவதும் கோயில் திருவிழா & பண்பாட்டு மேடைகள்',
    enRoute: 'District-wide temple festivals & cultural stages',
    taHistory:
      'தலையில் அலங்கரிக்கப்பட்ட கரகம் சுமந்து நையாண்டி மேளத்திற்கு ஆடும் கரகாட்டமும், கைக்குட்டை சுழற்றி வரிசையாக ஆடும் ஒயிலாட்டமும் திண்டுக்கல் கிராமியக் கலைஞர்களின் பெருமை.',
    enHistory:
      'Balancing decorated brass pots to rhythmic Naiyandi Melam percussion, Dindigul folk troupes preserve centuries-old Karagattam, Oyilattam, and Kavadiyattam dances.',
    taCulture:
      'மாவட்டத்தின் பல அரசு கலைமாமணி விருது பெற்ற கிராமியக் கலைஞர்கள் இக்கலைகளை அடுத்த தலைமுறைக்குப் பயிற்றுவித்து வருகின்றனர்.',
    enCulture:
      'Sustained by Kalaimamani-honored folk masters performing across Masi, Panguni, and Chithirai festivals.',
    taTips:
      'மாசி கோட்டை மாரியம்மன் திருவிழா மற்றும் நத்தம் திருவிழா இரவுகளில் பாரம்பரிய நாட்டுப்புற நிகழ்ச்சிகளை நேரடியாகக் காணலாம்.',
    enTips:
      'Experience authentic open-air folk performances during the February–April temple festival season.',
    photos: makeGallery(['jallikattu', 'temple', 'biryaniFlowers'], 'கரகாட்டம் & ஒயிலாட்டம்', 'Karagattam & Oyilattam'),
  },
  {
    id: 'enc-058',
    category: 'jallikattu-culture',
    iconName: 'music',
    tone: 'amber',
    taLabel: 'தெருக்கூத்து & வில்லுப்பாட்டு',
    enLabel: 'Therukoothu & Villupattu',
    taTitle: 'தெருக்கூத்து, வில்லுப்பாட்டு & பறையாட்டம் மரபு',
    enTitle: 'Therukoothu, Villupattu & Parai Drum Traditions',
    taTaluk: 'வேடசந்தூர் · நத்தம் · ஆத்தூர்',
    enTaluk: 'Vedasandur · Natham · Athoor',
    distanceKm: '15–40 km',
    taRoute: 'திண்டுக்கல் கிராமியக் கலைக் குழுக்கள்',
    enRoute: 'Rural Arts Guilds across Dindigul',
    taHistory:
      'இரவு முழுவதும் இதிகாசம் மற்றும் உள்ளூர் வீரர் கதைகளை இசையுடனும் நகைச்சுவையுடனும் சொல்லும் தெருக்கூத்து மற்றும் வில்லுப்பாட்டு திண்டுக்கல் கிராமிய இலக்கிய வடிவங்கள்.',
    enHistory:
      'All-night musical storytelling through Therukoothu theatre, bow-song Villupattu, and thunderous Parai percussion transmits folk epics across generations.',
    taCulture:
      'விவசாய அறுவடைக்குப் பிறகான கோடை இரவுகளில் சமூக நல்லிணக்கத்தையும் அறநெறிகளையும் வளர்க்கும் உயிரோட்டமான கலை வடிவம்.',
    enCulture:
      'Unites villages after harvest season while educating audiences on Tamil epics, ecology, and civic harmony.',
    taTips:
      'காந்திகிராம பண்பாட்டு விழாக்கள் மற்றும் மாவட்டப் பொங்கல் விழாக்களில் இக்கலைகள் மேடையேற்றப்படுகின்றன.',
    enTips:
      'Catch curated folk performances during Pongal cultural fests and Gandhigram University events.',
    photos: makeGallery(['jallikattu', 'temple', 'rockfort'], 'தெருக்கூத்து & வில்லுப்பாட்டு', 'Therukoothu & Villupattu'),
  },
  {
    id: 'enc-059',
    category: 'jallikattu-culture',
    iconName: 'book',
    tone: 'teal',
    taLabel: 'காந்திகிராம கிராமிய மரபு',
    enLabel: 'Gandhigram & Khadi Heritage',
    taTitle: 'காந்திகிராமம் — காந்திய கல்வி, கதர் & கிராமியப் பல்கலைக்கழகம்',
    enTitle: 'Gandhigram Rural Institute & Khadi Movement',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '13 km',
    taRoute: 'NH-44 மதுரை சாலை வழியே அம்பாத்துறை – காந்திகிராமம் (13 கி.மீ)',
    enRoute: 'NH-44 Madurai Highway via Ambaturai (13 km)',
    taHistory:
      '1947-ஆம் ஆண்டு டாக்டர் டி.எஸ். சௌந்தரம் மற்றும் டாக்டர் ஜி. ராமச்சந்திரன் ஆகியோரால் மகாத்மா காந்தியின் கிராம சுயராஜ்யக் கனவை நனவாக்க நிறுவப்பட்ட உலகப் புகழ்பெற்ற கிராமிய வளர்ச்சி மையம்.',
    enHistory:
      'Founded in 1947 by Dr. T.S. Soundaram and Dr. G. Ramachandran to realize Mahatma Gandhi’s vision of Gram Swaraj, now a renowned Deemed University.',
    taCulture:
      'கதர் நெசவு, இயற்கை சித்த மருந்து தயாரிப்பு, கस्तூரிபா மருத்துவமனை மற்றும் கிராமிய மேம்பாட்டுக் கல்வியில் இந்தியாவுக்கே முன்மாதிரி.',
    enCulture:
      'Pioneering campus for handspun Khadi, natural Siddha wellness, Kasturba Hospital, and rural empowerment education.',
    taTips:
      'காந்திகிராம கதர் அங்காடியில் சுத்தமான கதர் ஆடைகள், இயற்கை சோப்புகள் மற்றும் சித்த மூலிகைப் பொருட்கள் வாங்கலாம்.',
    enTips:
      'Visit the serene tree-shaded campus and Gandhigram Khadi & Village Industries emporium right off NH-44.',
    photos: makeGallery(['giTreasures', 'sirumalai', 'highway'], 'காந்திகிராம மரபு', 'Gandhigram Heritage'),
  },
  {
    id: 'enc-060',
    category: 'jallikattu-culture',
    iconName: 'sparkles',
    tone: 'amber',
    taLabel: 'தைப்பூசம் & காவடிப் பாதயாத்திரை',
    enLabel: 'Thaipoosam Kavadi Heritage',
    taTitle: 'பழனி தைப்பூசம் & பங்குனி உத்திரம் காவடிப் பாதயாத்திரை மரபு',
    enTitle: 'Thaipoosam & Panguni Uthiram Kavadi Pilgrimage',
    taTaluk: 'பழனி · திண்டுக்கல்',
    enTaluk: 'Palani & District Corridors',
    distanceKm: '58 km',
    taRoute: 'திண்டுக்கல் – ஒட்டன்சத்திரம் – பழனி பாதயாத்திரை வழித்தடம்',
    enRoute: 'Dedicated Pedestrian Pilgrimage Corridor to Palani',
    taHistory:
      'இடும்பன் முருகனுக்காக சிவகிரி–சக்திகிரி மலைகளைக் காவடியாகச் சுமந்து வந்த புராண மரபின் தொடர்ச்சியாக லட்சக்கணக்கான பக்தர்கள் காவடி ஏந்தி பழனிக்கு நடைப்பயணம் மேற்கொள்கின்றனர்.',
    enHistory:
      'Rooted in the devotion of Idumban carrying the twin hills to Palani, hundreds of thousands walk hundreds of kilometres bearing flower and milk Kavadis.',
    taCulture:
      'பாதயாத்திரை நெடுகிலும் கிராம மக்கள் அமைக்கும் அன்னதானப் பந்தல்கள், காவடிச் சிந்து பாடல்கள் தமிழரின் விருந்தோம்பல் பண்பின் உச்சம்.',
    enCulture:
      'Lined with free community Annadhanam pavilions and Kavadi Chindu hymns across Oddanchatram and Palani.',
    taTips:
      'தை (ஜனவரி–பிப்ரவரி) மற்றும் பங்குனி (மார்ச்–ஏப்ரல்) மாதங்களில் பழனி நகரம் ஆன்மீகப் பெருவிழாவாக மாறும்.',
    enTips:
      'Dedicated pedestrian walkways ensure safe, illuminated walking from Dindigul and Oddanchatram to Palani.',
    photos: makeGallery(['palani', 'temple', 'biryaniFlowers'], 'தைப்பூசம் & காவடி மரபு', 'Thaipoosam Kavadi'),
  },
  {
    id: 'enc-061',
    category: 'jallikattu-culture',
    iconName: 'lock',
    tone: 'slate',
    taLabel: 'பூட்டுத் தொழிலாளர் கைவினை',
    enLabel: 'Locksmith Craft Guilds',
    taTitle: 'திண்டுக்கல் பூட்டு & இரும்புப் பெட்டி கைவினைஞர்கள் (நல்லாம்பட்டி & நகர்)',
    enTitle: 'Dindigul Master Locksmiths & Iron Safe Guilds',
    taTaluk: 'திண்டுக்கல் கிழக்கு & மேற்கு',
    enTaluk: 'Dindigul East & West',
    distanceKm: '2–8 km',
    taRoute: 'நல்லாம்பட்டி, யாகப்பன்பட்டி & திண்டுக்கல் நகர் பட்டறைகள்',
    enRoute: 'Nallampatti, Yagappanpatti & Old Town Workshops',
    taHistory:
      'சுமார் 150 ஆண்டுகளுக்கு மேலாக தலைமுறை தலைமுறையாகக் கைகளாலேயே துல்லியமான லீவர் பூட்டுகள் மற்றும் திருட்டுத் தடுப்பு இரும்புப் பெட்டிகளை உருவாக்கும் அரிய தொழில் மரபு.',
    enHistory:
      'For over 150 years, master artisans in Nallampatti and Dindigul Old Town have hand-forged multi-lever padlocks, mango locks, and heavy-duty safes without automated dies.',
    taCulture:
      'திண்டுக்கல் என்றாலே நம்பிக்கையும் பாதுகாப்பும் என்ற அடையாளத்தை உலகளவில் ஏற்படுத்திய உழைக்கும் கைவினைக் குடும்பங்களின் பாரம்பரியம்.',
    enCulture:
      'Over 50 specialized handmade lock models — including bell-alarm locks and trick-key locks — showcase unmatched metallurgical artistry.',
    taTips:
      'திண்டுக்கல் பூட்டு கூட்டுறவு சங்கம் மற்றும் நல்லாம்பட்டி பட்டறைகளில் அசல் GI-குறியீடு கொண்ட பூட்டுகளைப் பார்வையிடலாம்.',
    enTips:
      'Visit Dindigul Lock Workers Industrial Co-operative Society to inspect genuine hand-forged GI locks.',
    photos: makeGallery(['giTreasures', 'rockfort', 'highway'], 'திண்டுக்கல் பூட்டு கைவினை', 'Dindigul Locksmith Craft'),
  },
  {
    id: 'enc-062',
    category: 'jallikattu-culture',
    iconName: 'castle',
    tone: 'crimson',
    taLabel: 'வேலு நாச்சியார் & சுதந்திர வரலாறு',
    enLabel: 'Velu Nachiyar Fort Legacy',
    taTitle: 'வீரமங்கை வேலு நாச்சியார் & திண்டுக்கல் விடுதலைப் போராட்ட வரலாறு',
    enTitle: 'Queen Velu Nachiyar & Dindigul Freedom Struggle Legacy',
    taTaluk: 'திண்டுக்கல் · விருப்பாச்சி',
    enTaluk: 'Dindigul & Virupakshi',
    distanceKm: '3–35 km',
    taRoute: 'திண்டுக்கல் மலைக்கோட்டை & விருப்பாச்சி பாளையம்',
    enRoute: 'Dindigul Rock Fort & Virupakshi Palayam',
    taHistory:
      'ஆங்கிலேயரை எதிர்த்துப் போரிட்ட இந்தியாவின் முதல் பெண் சுதந்திரப் போராளியான வீரமங்கை ராணி வேலு நாச்சியார், விருப்பாச்சி கோபால நாயக்கர் மற்றும் ஹைதர் அலியின் துணையுடன் திண்டுக்கல் பகுதியிலேயே 8 ஆண்டுகள் தங்கிப் படை திரட்டி சிவகங்கையை மீட்டார்.',
    enHistory:
      'India’s first queen to wage armed war against British rule, Rani Velu Nachiyar sheltered in Virupakshi and Dindigul for eight years with Gopala Nayakar and Hyder Ali before liberating Sivagangai in 1780.',
    taCulture:
      'விருப்பாச்சி கோபால நாயக்கர், மருது சகோதரர்கள் மற்றும் சுப்பிரமணிய சிவா ஆகியோரின் தியாக வரலாறு திண்டுக்கல் மண்ணின் வீர அடையாளம்.',
    enCulture:
      'Honors Virupakshi Gopala Nayakar’s Dindigul League of 1800 and freedom fighter Subramania Siva of Batlagundu.',
    taTips:
      'திண்டுக்கல் மலைக்கோட்டை மற்றும் வத்தலகுண்டு சுப்பிரமணிய சிவா நினைவுப் பகுதிகளில் இச்சுதந்திர வரலாற்றை அறியலாம்.',
    enTips:
      'Explore Dindigul Rock Fort’s historical plaques and Virupakshi near Oddanchatram to trace the 1780 liberation trail.',
    photos: makeGallery(['rockfort', 'temple', 'jallikattu'], 'வேலு நாச்சியார் வரலாறு', 'Velu Nachiyar Legacy'),
  },

  // --- 14 AGRICULTURE, LIVELIHOOD & GI-TAGGED TREASURES ---
  {
    id: 'enc-063',
    category: 'agri-gi',
    iconName: 'sprout',
    tone: 'violet',
    taLabel: 'திண்டுக்கல் பன்னீர் திராட்சை',
    enLabel: 'Dindigul Panneer Grapes',
    taTitle: 'திண்டுக்கல் பன்னீர் திராட்சை (கருப்பு முஸ்கட் திராட்சை)',
    enTitle: 'Dindigul Panneer Grapes (Muscat Hamburg)',
    taTaluk: 'ஆத்தூர் · நிலக்கோட்டை · ஒட்டன்சத்திரம்',
    enTaluk: 'Athoor · Nilakottai · Oddanchatram',
    distanceKm: '18–35 km',
    taRoute: 'பட்டிவீரன்பட்டி, ஆத்தூர், கொடைரோடு & காமலாபுரம் திராட்சைத் தோட்டங்கள்',
    enRoute: 'Pattiveeranpatti, Athoor & Kodai Road Vineyards',
    taHistory:
      'மேற்குத் தொடர்ச்சி மலைகளின் குளிர்ந்த தென்றலும் செம்மண் வளமும் கொண்ட திண்டுக்கல் பள்ளத்தாக்கில் ஆண்டு முழுவதும் காய்க்கும் சுவைமிகு கருப்புப் பன்னீர் திராட்சை (Muscat Hamburg) விளைகிறது.',
    enHistory:
      'Thriving in the cool mountain breezes and red-loam foothills of Athoor and Nilakottai, Dindigul’s deep-purple Panneer grapes yield crisp, honey-sweet harvests nearly year-round.',
    taCulture:
      'ஆயிரக்கணக்கான சிறு விவசாயக் குடும்பங்களுக்கு வாழ்வாதாரமாகவும், தமிழகம் மற்றும் கேரள சந்தைகளுக்கு முதன்மை பழ விநியோகமாகவும் விளங்குகிறது.',
    enCulture:
      'Sustains thousands of vineyard farming families supplying fresh grapes and natural juices across Tamil Nadu and Kerala.',
    taTips:
      'பட்டிவீரன்பட்டி மற்றும் ஆத்தூர் சாலையோரப் பண்ணைகளில் அறுவடை செய்த அன்றே புதிய பன்னீர் திராட்சைகளைப் பெறலாம்.',
    enTips:
      'Buy farm-fresh Panneer grapes directly along the Sembatti–Batlagundu–Pattiveeranpatti vineyard stretch.',
    photos: makeGallery(['giTreasures', 'sirumalai', 'biryaniFlowers'], 'திண்டுக்கல் பன்னீர் திராட்சை', 'Dindigul Panneer Grapes'),
  },
  {
    id: 'enc-064',
    category: 'agri-gi',
    iconName: 'award',
    tone: 'amber',
    taLabel: 'சிறுமலை வாழைப்பழம் (GI)',
    enLabel: 'Sirumalai Hill Banana (GI)',
    taTitle: 'புவிசார் குறியீடு பெற்ற சிறுமலை மலைவாழைப்பழம் (GI Tag)',
    enTitle: 'Sirumalai Hill Banana — GI-Tagged Heritage Fruit',
    taTaluk: 'திண்டுக்கல் கிழக்கு (சிறுமலை)',
    enTaluk: 'Dindigul East (Sirumalai)',
    distanceKm: '25 km',
    taRoute: 'சிறுமலை பழையூர், தென்மலை & புதூர் தோட்டங்கள்',
    enRoute: 'Sirumalai Pazhaiyur & Thenmalai Hill Orchards',
    taHistory:
      '2008-ஆம் ஆண்டு இந்திய அரசின் புவிசார் குறியீடு (GI Tag) பெற்ற சிறுமலை மலைவாழைப்பழம், அதன் தனித்துவமான தேன் சுவை, நறுமணம் மற்றும் நீண்ட நாள் கெடாத தன்மைக்கு உலகப் புகழ்பெற்றது.',
    enHistory:
      'Awarded a prestigious Geographical Indication (GI) tag in 2008, Sirumalai Hill Banana is celebrated for its concentrated honey sweetness, firm texture, and rich potassium aroma.',
    taCulture:
      'பழனி முருகன் கோயில் புவிசார் குறியீடு பெற்ற பஞ்சாமிர்தம் தயாரிப்பதில் மலைவாழைப்பழமே முதன்மை மூலப்பொருளாகப் பயன்படுகிறது.',
    enCulture:
      'Forms the irreplaceable core ingredient of authentic GI-tagged Palani Panchamirtham prasadam.',
    taTips:
      'சிறுமலை பழையூர் மற்றும் திண்டுக்கல் பழச்சந்தையில் மஞ்சள்-பழுப்பு நிறப் புள்ளிகளுடன் கூடிய அசல் சிறுமலை வாழையைப் பெறலாம்.',
    enTips:
      'Look for the slender, thin-skinned bunches sold directly by Sirumalai hill growers at Pazhaiyur.',
    photos: makeGallery(['giTreasures', 'sirumalai', 'palani'], 'சிறுமலை வாழைப்பழம் (GI)', 'Sirumalai Hill Banana'),
  },
  {
    id: 'enc-065',
    category: 'agri-gi',
    iconName: 'sprout',
    tone: 'emerald',
    taLabel: 'சிறுமலை பலாப்பழம்',
    enLabel: 'Sirumalai Jackfruit',
    taTitle: 'சிறுமலை தேன் பலாப்பழம் (மலைப்பலா)',
    enTitle: 'Sirumalai Mountain Honey Jackfruit',
    taTaluk: 'திண்டுக்கல் கிழக்கு (சிறுமலை)',
    enTaluk: 'Dindigul East (Sirumalai)',
    distanceKm: '25 km',
    taRoute: 'சிறுமலை அடிவாரம் & மலைத் தோட்டங்கள்',
    enRoute: 'Sirumalai Foothills & Hill Estates',
    taHistory:
      'ரசாயன உரமின்றி இயற்கை மலைமண் மற்றும் மூலிகை நீரால் விளையும் சிறுமலை பலாப்பழம், மிக இனிப்பான தங்க நிறச் சுளைகளுக்கும் நறுமணத்திற்கும் புகழ்பெற்றது.',
    enHistory:
      'Grown naturally without chemical inputs across misty Sirumalai slopes, Sirumalai jackfruit is prized across Tamil Nadu for crisp, golden, honey-sweet bulbs.',
    taCulture:
      'கோடைக் காலத்தில் (ஏப்ரல்–ஜூலை) சிறுமலை அடிவார விவசாயிகள் மற்றும் மலைவாழ் மக்களின் முக்கிய பருவகால வருமானம்.',
    enCulture:
      'A major summer livelihood harvest (April–July) supporting hill farmers and traditional value-added jackfruit chips and jam makers.',
    taTips:
      'மே–ஜூன் மாதங்களில் சிறுமலை சாலை ஓரங்களில் மரத்திலிருந்து பறிக்கப்பட்ட அசல் தேன் பலாப்பழம் கிடைக்கும்.',
    enTips:
      'Visit Sirumalai foothills between April and July for tree-ripened mountain jackfruit.',
    photos: makeGallery(['sirumalai', 'giTreasures', 'kodaikanal'], 'சிறுமலை பலாப்பழம்', 'Sirumalai Jackfruit'),
  },
  {
    id: 'enc-066',
    category: 'agri-gi',
    iconName: 'award',
    tone: 'sky',
    taLabel: 'கொடைக்கானல் மலைப்பூண்டு (GI)',
    enLabel: 'Kodaikanal Hill Garlic (GI)',
    taTitle: 'புவிசார் குறியீடு பெற்ற கொடைக்கானல் மலைப்பூண்டு (GI Tag)',
    enTitle: 'Kodaikanal Malai Poondu (Hill Garlic — GI Tag)',
    taTaluk: 'கொடைக்கானல்',
    enTaluk: 'Kodaikanal',
    distanceKm: '110 km',
    taRoute: 'பூம்பாறை, மன்னவனூர், வில்பட்டி & வடுகபட்டி சந்தை',
    enRoute: 'Poombarai, Mannavanur, Vilpatti & Vadugapatti Market',
    taHistory:
      '2019-இல் புவிசார் குறியீடு (GI Tag) பெற்ற கொடைக்கானல் மலைப்பூண்டு, உயர்ந்த ஆலிசின் (Allicin) மருத்துவ சத்து, காரம் மற்றும் நீண்ட சேமிப்புத் திறனுக்குப் புகழ்பெற்றது.',
    enHistory:
      'Granted GI status in 2019, Kodaikanal Hill Garlic cultivated above 1,800 m is scientifically renowned for elevated organosulfur medicinal compounds and intense culinary aroma.',
    taCulture:
      'பூம்பாறை, மன்னவனூர், கூக்கல் மற்றும் பூண்டி மலைக்கிராம விவசாயிகளின் முக்கியப் பொருளாதாரப் பயிர்; சித்த மருத்துவத்தில் மிக உயரிய இடம் பெறுகிறது.',
    enCulture:
      'Economic lifeline of Upper Palani terraced farmers and a prized botanical in Tamil Siddha medicine.',
    taTips:
      'வடுகபட்டி பூண்டு சந்தை மற்றும் பூம்பாறை விவசாயிகளிடம் அசல் வெள்ளி நிற மலைப்பூண்டை நேரடியாக வாங்கலாம்.',
    enTips:
      'Authentic silver-white Kodaikanal garlic bulbs are sold directly by hill growers in Poombarai and Mannavanur.',
    photos: makeGallery(['giTreasures', 'kodaikanal', 'sirumalai'], 'கொடைக்கானல் மலைப்பூண்டு', 'Kodaikanal Hill Garlic'),
  },
  {
    id: 'enc-067',
    category: 'agri-gi',
    iconName: 'award',
    tone: 'amber',
    taLabel: 'பழனி பஞ்சாமிர்தம் (GI)',
    enLabel: 'Palani Panchamirtham (GI)',
    taTitle: 'புவிசார் குறியீடு பெற்ற பழனி பஞ்சாமிர்தம் (GI Tag)',
    enTitle: 'Palani Panchamirtham — First Temple Prasadam GI Tag',
    taTaluk: 'பழனி',
    enTaluk: 'Palani',
    distanceKm: '58 km',
    taRoute: 'அருள்மிகு தண்டாயுதபாணி சுவாமி தேவஸ்தானம், பழனி',
    enRoute: 'Palani Devasthanam Official Counters',
    taHistory:
      '2019-ஆம் ஆண்டு இந்தியாவில் புவிசார் குறியீடு (GI Tag) பெற்ற முதல் கோயில் பிரசாதம் என்ற பெருமையைப் பழனி பஞ்சாமிர்தம் பெற்றது.',
    enHistory:
      'In 2019, Palani Panchamirtham became the first-ever temple prasadam in India to receive a Geographical Indication (GI) tag.',
    taCulture:
      'விருப்பாச்சி/சிறுமலை மலைவாழைப்பழம், நாட்டு வெல்லம், பசு நெய், தேன் மற்றும் ஏலக்காய் ஆகிய ஐந்து இயற்கைப் பொருட்களால் ஒரு துளி தண்ணீரோ ரசாயனமோ இன்றித் தயாரிக்கப்படுகிறது.',
    enCulture:
      'Crafted strictly from five natural ingredients — hill banana, jaggery, cow ghee, honey, and cardamom — with zero water or artificial preservatives.',
    taTips:
      'பழனி மலைக்கோயில் மற்றும் அடிவார தேவஸ்தான அதிகாரப்பூர்வ விற்பனை நிலையங்களில் மட்டும் அசல் GI பஞ்சாமிர்தம் கிடைக்கும்.',
    enTips:
      'Purchase exclusively from official Palani Devasthanam counters for authentic GI-certified tins.',
    photos: makeGallery(['palani', 'giTreasures', 'temple'], 'பழனி பஞ்சாமிர்தம்', 'Palani Panchamirtham'),
  },
  {
    id: 'enc-068',
    category: 'agri-gi',
    iconName: 'lock',
    tone: 'slate',
    taLabel: 'திண்டுக்கல் பூட்டு (GI)',
    enLabel: 'Dindigul Locks (GI Tag)',
    taTitle: 'புவிசார் குறியீடு பெற்ற திண்டுக்கல் பூட்டு (Lock City — GI Tag)',
    enTitle: 'Dindigul Iron Locks — GI-Tagged Engineering Heritage',
    taTaluk: 'திண்டுக்கல் கிழக்கு & மேற்கு',
    enTaluk: 'Dindigul East & West',
    distanceKm: '2 km',
    taRoute: 'நல்லாம்பட்டி & திண்டுக்கல் நகர் பூட்டு கூட்டுறவு சங்கம்',
    enRoute: 'Nallampatti & Dindigul Lock Co-operative Society',
    taHistory:
      '2019-இல் புவிசார் குறியீடு (GI Tag) பெற்ற திண்டுக்கல் பூட்டு, திருப்பதி, மதுரை மீனாட்சி அம்மன் உள்ளிட்ட மாபெரும் கோயில்கள், வங்கிகள் மற்றும் அரசுக் கருவூலங்களின் பாதுகாப்புக்குப் பயன்பட்டு வருகிறது.',
    enHistory:
      'Awarded a GI tag in 2019, Dindigul’s hand-forged iron and brass locks have safeguarded iconic South Indian temples, banks, and treasuries for over 150 years.',
    taCulture:
      'மாங்காய் பூட்டு, திருப்புப் பூட்டு, மணி அடிக்கும் எச்சரிக்கைப் பூட்டு (Excise/Bell Lock) என 50-க்கும் மேற்பட்ட நுட்பமான மாதிரிகள் கைகளால் உருவாக்கப்படுகின்றன.',
    enCulture:
      'Iconic Mango Locks, Trick Locks, and Bell-Alarm Locks earned Dindigul its enduring nickname: “Lock City of India”.',
    taTips:
      'திண்டுக்கல் ரயில் நிலையம் & பேருந்து நிலையம் அருகிலுள்ள கூட்டுறவு விற்பனையகங்களில் அசல் பூட்டுகளை வாங்கலாம்.',
    enTips:
      'Available at the Dindigul Lock Workers Industrial Co-operative showroom near Main Road.',
    photos: makeGallery(['giTreasures', 'rockfort', 'highway'], 'திண்டுக்கல் பூட்டு (GI)', 'Dindigul Locks'),
  },
  {
    id: 'enc-069',
    category: 'agri-gi',
    iconName: 'shopping-bag',
    tone: 'rose',
    taLabel: 'சின்னாளபட்டி சுங்குடி சேலை',
    enLabel: 'Chinnalapatti Sungudi',
    taTitle: 'சின்னாளபட்டி கைத்தறி & சுங்குடி சேலைகள்',
    enTitle: 'Chinnalapatti Handloom & Sungudi Sarees',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '12 km',
    taRoute: 'NH-44 மதுரை சாலை வழியே சின்னாளபட்டி (12 கி.மீ)',
    enRoute: '12 km south of Dindigul on NH-44 Madurai Highway',
    taHistory:
      'நூற்றாண்டு கால கைத்தறி மரபைக் கொண்ட சின்னாளபட்டி, தமிழகத்தின் மென்மையான காட்டன் சுங்குடி, ஆர்ட் சில்க் மற்றும் ஜரிகை சேலைகளுக்கு இந்திய அளவில் புகழ்பெற்ற நெசவு நகரமாகும்.',
    enHistory:
      'A historic handloom weaving town celebrated across India for airy tie-dye Sungudi cottons, vibrant zari borders, and art-silk weaves.',
    taCulture:
      'ஆயிரக்கணக்கான நெசவாளர் குடும்பங்களின் கைவண்ணத்தில் உருவாகும் சுங்குடி சேலைகள் வெயில் காலத்திற்கு ஏற்ற குளிர்ச்சியும் வண்ண அழகும் கொண்டவை.',
    enCulture:
      'Empowers thousands of master weaver households and cooperative societies around Chinnalapatti and Gandhigram.',
    taTips:
      'சின்னாளபட்டி நான்கு சாலை & கைத்தறி கூட்டுறவு சங்கக் கடைகளில் நேரடி நெசவாளர் விலையில் சேலைகள் வாங்கலாம்.',
    enTips:
      'Browse cooperative handloom outlets right off NH-44 for authentic direct-from-loom Sungudi sarees.',
    photos: makeGallery(['giTreasures', 'biryaniFlowers', 'highway'], 'சின்னாளபட்டி சுங்குடி சேலை', 'Chinnalapatti Sungudi'),
  },
  {
    id: 'enc-070',
    category: 'agri-gi',
    iconName: 'flower',
    tone: 'rose',
    taLabel: 'நிலக்கோட்டை மலர்ச் சந்தை',
    enLabel: 'Nilakottai Flower Market',
    taTitle: 'நிலக்கோட்டை சர்வதேச மலர்ச் சந்தை & வாசனைத் திரவியத் தொழில்',
    enTitle: 'Nilakottai Wholesale Flower Market & Perfume Hub',
    taTaluk: 'நிலக்கோட்டை',
    enTaluk: 'Nilakottai',
    distanceKm: '34 km',
    taRoute: 'திண்டுக்கல் – செம்பட்டி – நிலக்கோட்டை (34 கி.மீ)',
    enRoute: 'Dindigul – Sembatti – Nilakottai (34 km)',
    taHistory:
      'தென் இந்தியாவின் மிகப்பெரிய மலர் வர்த்தக மையங்களில் ஒன்றான நிலக்கோட்டை, மல்லிகை, முல்லை, ஜாதிமல்லி, சம்பங்கி, சாமந்தி மற்றும் ரோஜா மலர்களை தினமும் பல டன் அளவில் உலக நாடுகளுக்கு அனுப்புகிறது.',
    enHistory:
      'One of South India’s premier floriculture trading markets, dispatching tonnes of fresh Madurai-belt jasmine, tuberose, marigold, and rose blooms daily to domestic and international destinations.',
    taCulture:
      'மலர் ஏற்றுமதியோடு, மல்லிகை கான்கிரீட் (Jasmine Concrete) வாசனை எண்ணெய் பிரித்தெடுக்கும் ஆலைகள் இப்பகுதி விவசாயிகளுக்குப் பெரும் வருவாய் தருகின்றன.',
    enCulture:
      'Supports thousands of smallholder flower growers and jasmine-oil perfume extraction units exporting to France and the Middle East.',
    taTips:
      'அதிகாலை 4:30 முதல் 7:30 மணி வரை நிலக்கோட்டை மலர்ச் சந்தை வண்ணக் கடலாகவும் நறுமணமாகவும் களைகட்டும்.',
    enTips:
      'Arrive between 5 AM and 7:30 AM to see the dazzling morning flower auctions in full bloom.',
    photos: makeGallery(['biryaniFlowers', 'giTreasures', 'kodaikanal'], 'நிலக்கோட்டை மலர்ச் சந்தை', 'Nilakottai Flower Market'),
  },
  {
    id: 'enc-071',
    category: 'agri-gi',
    iconName: 'shopping-bag',
    tone: 'emerald',
    taLabel: 'ஒட்டன்சத்திரம் காய்கறி சந்தை',
    enLabel: 'Oddanchatram Agri Market',
    taTitle: 'ஒட்டன்சத்திரம் காந்தி காய்கறி சந்தை (ஆசியாவின் முக்கிய வேளாண் மையம்)',
    enTitle: 'Oddanchatram Gandhi Vegetable Market (Major Agri Hub)',
    taTaluk: 'ஒட்டன்சத்திரம்',
    enTaluk: 'Oddanchatram',
    distanceKm: '30 km',
    taRoute: 'NH-83 பழனி சாலை வழியே ஒட்டன்சத்திரம் (30 கி.மீ)',
    enRoute: '30 km west of Dindigul along NH-83 Palani Highway',
    taHistory:
      'தமிழகம் மற்றும் கேரள மாநிலங்களின் அன்றாட காய்கறித் தேவையைப் பூர்த்தி செய்யும் மாபெரும் மொத்த வேளாண் சந்தையான ஒட்டன்சத்திரம் காந்தி மார்க்கெட், ‘தமிழகத்தின் காய்கறிக் கூடை’ என அழைக்கப்படுகிறது.',
    enHistory:
      'Known as the Vegetable Basket of Tamil Nadu, Oddanchatram’s Gandhi Market is one of South Asia’s busiest wholesale vegetable trading hubs supplying Tamil Nadu and Kerala daily.',
    taCulture:
      'முருங்கை, சின்ன வெங்காயம், தக்காளி, பீன்ஸ், வெண்டை, கத்தரி, வெண்ணெய் மற்றும் குளிர்பதனக் கிடங்கு வணிகம் பல்லாயிரக்கணக்கான விவசாயிகளுக்கும் லாரி தொழிலாளர்களுக்கும் வாழ்வாதாரம்.',
    enCulture:
      'Renowned nationwide for drumstick (Moringa), shallots, tomatoes, butter trade, and modern farmer cold-storage chains.',
    taTips:
      'அதிகாலை 4:00 முதல் 9:00 மணி வரை 1,000-க்கும் மேற்பட்ட விவசாய வாகனங்களுடன் சந்தை சுறுசுறுப்பாக இயங்கும்.',
    enTips:
      'Peak wholesale trading happens between 4 AM and 9 AM right next to Oddanchatram Railway Station (ODC).',
    photos: makeGallery(['biryaniFlowers', 'giTreasures', 'highway'], 'ஒட்டன்சத்திரம் காய்கறி சந்தை', 'Oddanchatram Market'),
  },
  {
    id: 'enc-072',
    category: 'agri-gi',
    iconName: 'sprout',
    tone: 'emerald',
    taLabel: 'ஆத்தூர் வெற்றிலை',
    enLabel: 'Athoor Betel Leaves',
    taTitle: 'ஆத்தூர் பசுமை வெற்றிலை (மணமும் சுவையும் மிக்க பாரம்பரியம்)',
    enTitle: 'Athoor Betel Leaves (Heritage Piper Betle)',
    taTaluk: 'ஆத்தூர்',
    enTaluk: 'Athoor',
    distanceKm: '19 km',
    taRoute: 'ஆத்தூர், சீவல்சரகு & வத்தலகுண்டு கொடிக்கால் பகுதிகள்',
    enRoute: 'Athoor, Seevalsaragu & Batlagundu Betel Belt',
    taHistory:
      'காமராஜர் சாகர் மற்றும் மருதாநதி வளமான மண்ணில் அகத்தி மரக் கொடிக்கால்களில் வளர்க்கப்படும் ஆத்தூர் வெற்றிலை, அதன் காரமணமும் பசுமை மென்மையும் காரணமாக தென் தமிழகம் முழுவதும் விரும்பப்படுகிறது.',
    enHistory:
      'Cultivated along Agathi-shaded trellises irrigated by Kamarajar Sagar and Marudhanadhi streams, Athoor betel leaves are prized for emerald lustre and delicate spice aroma.',
    taCulture:
      'தமிழர் திருமணங்கள், கோயில் வழிபாடுகள் மற்றும் விருந்தோம்பலில் ஆத்தூர் வெற்றிலை தவிர்க்க முடியாத மங்கலப் பொருளாக உள்ளது.',
    enCulture:
      'Essential to Tamil weddings, temple rituals, and traditional hospitality, sustaining generations of specialized betel growers.',
    taTips:
      'ஆத்தூர் மற்றும் வத்தலகுண்டு வெற்றிலை மண்டிகளில் காலை நேரத்தில் புதிய கற்பூர மற்றும் கருப்பு வெற்றிலை கிடைக்கும்.',
    enTips:
      'Stroll past lush shaded betel gardens along the Athoor–Kamarajar Sagar Dam rural road.',
    photos: makeGallery(['giTreasures', 'waterfalls', 'sirumalai'], 'ஆத்தூர் வெற்றிலை', 'Athoor Betel Leaves'),
  },
  {
    id: 'enc-073',
    category: 'agri-gi',
    iconName: 'utensils',
    tone: 'amber',
    taLabel: 'திண்டுக்கல் சீரக சம்பா பிரியாணி',
    enLabel: 'Dindigul Seeraga Samba Biryani',
    taTitle: 'உலகப் புகழ்பெற்ற திண்டுக்கல் சீரக சம்பா பிரியாணி',
    enTitle: 'World-Famous Dindigul Seeraga Samba Biryani',
    taTaluk: 'திண்டுக்கல் நகர்',
    enTaluk: 'Dindigul City',
    distanceKm: '1.5 km',
    taRoute: 'திண்டுக்கல் மெயின் ரோடு, பேருந்து நிலையம் & மலைக்கோட்டை சாலை',
    enRoute: 'Main Road, Bus Stand & Fort Road, Dindigul',
    taHistory:
      '1950-களில் திண்டுக்கல்லில் தொடங்கிய தனித்துவமான சமையல் பாரம்பரியம், பாஸ்மதிக்குப் பதிலாக நறுமணமிக்க குறுகிய சீரக சம்பா அரிசி, சிறு வெங்காயம், புதினா, தயிர் மற்றும் அரைத்த மசாலாக்களால் உலகளாவிய புகழைப் பெற்றது.',
    enHistory:
      'Pioneered in Dindigul in the 1950s, this signature culinary treasure replaces basmati with fragrant short-grain Seeraga Samba rice slow-cooked with freshly ground pepper-spice masala and shallots.',
    taCulture:
      'உலகின் பல்வேறு நாடுகளில் கிளைகள் கொண்ட திண்டுக்கல் பிரியாணி உணவகங்கள் TN-57 மாவட்டத்தின் சுவை அடையாளமாகத் திகழ்கின்றன.',
    enCulture:
      'Served traditionally on banana leaves with onion raita and tangy dalcha, carrying Dindigul’s culinary fame across continents.',
    taTips:
      'திண்டுக்கல் பேருந்து நிலையம் மற்றும் ரயில் நிலையம் அருகே பாரம்பரிய செப்பு அண்டா சீரக சம்பா பிரியாணியை மதியம் 12–3 மணிக்குள் சுவைப்பது சிறந்தது.',
    enTips:
      'Enjoy fresh brass-handi batches around 12:30 PM at Dindigul’s iconic heritage biryani houses near Main Road.',
    photos: makeGallery(['biryaniFlowers', 'rockfort', 'giTreasures'], 'திண்டுக்கல் சீரக சம்பா பிரியாணி', 'Dindigul Seeraga Samba Biryani'),
  },
  {
    id: 'enc-074',
    category: 'agri-gi',
    iconName: 'sprout',
    tone: 'amber',
    taLabel: 'வேடசந்தூர் மானாவாரி வேளாண்மை',
    enLabel: 'Vedasandur Dryland Farming',
    taTitle: 'வேடசந்தூர் புகையிலை ஆய்வு, மக்காச்சோளம் & முருங்கை வேளாண்மை',
    enTitle: 'Vedasandur Dryland Farming, Maize & Textile Belt',
    taTaluk: 'வேடசந்தூர் · குஜிலியம்பாறை',
    enTaluk: 'Vedasandur & Gujiliamparai',
    distanceKm: '23 km',
    taRoute: 'NH-44 வழியே வேடசந்தூர் & குஜிலியம்பாறை',
    enRoute: 'NH-44 Corridor through Vedasandur & Gujiliamparai',
    taHistory:
      'மத்திய புகையிலை ஆராய்ச்சி நிலையம் (ICAR-CTRI) அமைந்துள்ள வேடசந்தூர், இன்று மக்காச்சோளம், முருங்கை, பருத்தி, வெங்காயம் மற்றும் நவீன நூற்பாலைகள் நிறைந்த வேளாண்-தொழில் மண்டலமாக வளர்ந்துள்ளது.',
    enHistory:
      'Home to the ICAR-CTRI Regional Research Station, Vedasandur has evolved into a resilient hub of maize, moringa drumstick, cotton, shallots, and modern spinning mills.',
    taCulture:
      'மானாவாரிப் பகுதியிலும் சொட்டு நீர்ப்பாசனம் மூலம் சாதனை படைக்கும் உழைப்பாளி விவசாயிகள் இப்பகுதியின் பலம்.',
    enCulture:
      'Showcases drip-irrigated dryland horticulture alongside one of Tamil Nadu’s cleanest yarn-spinning industrial corridors.',
    taTips:
      'குடகனாறு அணை மற்றும் வேடசந்தூர் வாரச் சந்தை இப்பகுதியின் வேளாண் செழிப்பைக் காட்டுகின்றன.',
    enTips:
      'Explore rural markets and Kudaganar Dam along the scenic NH-44 corridor toward Karur.',
    photos: makeGallery(['highway', 'giTreasures', 'sirumalai'], 'வேடசந்தூர் வேளாண்மை', 'Vedasandur Farming'),
  },
  {
    id: 'enc-075',
    category: 'agri-gi',
    iconName: 'sprout',
    tone: 'emerald',
    taLabel: 'ஆயக்குடி கொய்யா & மாம்பழம்',
    enLabel: 'Ayakudi Guava & Mangoes',
    taTitle: 'ஆயக்குடி இனிப்பு கொய்யாப்பழம் & நத்தம் மாம்பழத் தோட்டங்கள்',
    enTitle: 'Ayakudi Guava Orchards & Natham Mango Belt',
    taTaluk: 'பழனி · நத்தம்',
    enTaluk: 'Palani & Natham',
    distanceKm: '36–53 km',
    taRoute: 'ஆயக்குடி (பழனி சாலை) & நத்தம் மாம்பழ மண்டி',
    enRoute: 'Ayakudi (NH-83) & Natham Mango Orchards (SH-35)',
    taHistory:
      'பழனி மலை அடிவாரக் கனிம நீரில் வளரும் ஆயக்குடி கொய்யாப்பழம் மற்றும் கரந்தமலை அடிவாரத்தில் விளையும் நத்தம் இமாம் பசந்த் & செந்தூரா மாம்பழங்கள் தமிழகம் முழுவதும் பிரசித்தி பெற்றவை.',
    enHistory:
      'Mineral-rich Palani foothill waters give Ayakudi guavas their legendary crunch and sweetness, matched by Natham’s fragrant summer mango orchards.',
    taCulture:
      'தினமும் நூற்றுக்கணக்கான டன் கொய்யாப்பழம் ஆயக்குடி பழச்சந்தையிலிருந்து சென்னை, கோவை, கொச்சி மற்றும் பெங்களூரு நகரங்களுக்கு அனுப்பப்படுகிறது.',
    enCulture:
      'Ayakudi’s daily guava auction market sustains thousands of orchard farmers and rural women fruit packers.',
    taTips:
      'பழனி செல்லும் NH-83 சாலையில் ஆயக்குடி பழச்சந்தை வாசலிலேயே புத்தம் புதிய கொய்யாப்பழம் கிடைக்கும்.',
    enTips:
      'Fresh guavas are harvested year-round in Ayakudi, while Natham mangoes peak April through June.',
    photos: makeGallery(['giTreasures', 'palani', 'sirumalai'], 'ஆயக்குடி கொய்யா & நத்தம் மாம்பழம்', 'Ayakudi Guava & Mangoes'),
  },
  {
    id: 'enc-076',
    category: 'agri-gi',
    iconName: 'trees',
    tone: 'teal',
    taLabel: 'கீழ்பழனி காபி, மிளகு & ஏலக்காய்',
    enLabel: 'Lower Palani Coffee & Spices',
    taTitle: 'கீழ்பழனி மலை காபி, கருமிளகு & ஏலக்காய் தோட்டங்கள்',
    enTitle: 'Lower Palani Arabica Coffee, Black Pepper & Cardamom',
    taTaluk: 'கொடைக்கானல் · ஆத்தூர்',
    enTaluk: 'Kodaikanal & Athoor',
    distanceKm: '45–75 km',
    taRoute: 'பட்டிவீரன்பட்டி – தாண்டிக்குடி – பண்ணைக்காடு – பெரும்பாறை',
    enRoute: 'Pattiveeranpatti – Thandikudi – Pannaikadu – Perumparai',
    taHistory:
      '19-ஆம் நூற்றாண்டு முதல் பழனி கீழ்மலைகளின் நிழல் மரங்களுக்குக் கீழ் வளர்க்கப்படும் உயர்தர அராபிகா காபி மற்றும் இயற்கை கருமிளகு பட்டிவீரன்பட்டி காபி வாரிய மையம் வழியே உலகெங்கும் ஏற்றுமதியாகிறது.',
    enHistory:
      'Shade-grown since the 19th century across Thandikudi, Pannaikadu, and Perumparai estates, Lower Palani Arabica coffee and black pepper are prized by specialty roasters worldwide.',
    taCulture:
      'காபி அறுவடைப் பருவமான நவம்பர்–பிப்ரவரியில் மலைக்கிராமங்களில் நறுமணம் கமழும்; பட்டிவீரன்பட்டி தென் இந்தியாவின் முக்கிய காபி பதப்படுத்தும் மையம்.',
    enCulture:
      'Intercropped harmoniously with cardamom, orange, avocado, and pepper vines under native forest shade.',
    taTips:
      'பட்டிவீரன்பட்டி மற்றும் பண்ணைக்காடு கூட்டுறவுக் கடைகளில் புதிதாக வறுத்த கீழ்பழனி ஃபில்டர் காபித் தூள் கிடைக்கும்.',
    enTips:
      'Pick up freshly roasted Lower Palani Arabica filter coffee and estate black pepper in Pattiveeranpatti or Pannaikadu.',
    photos: makeGallery(['sirumalai', 'kodaikanal', 'giTreasures'], 'கீழ்பழனி காபி & மிளகு', 'Lower Palani Coffee & Spices'),
  },
];

export type Word = { id: string; arabic: string; english: string; transliteration: string; group: string; symbol?: string };
export type Topic = { id: number; title: string; arabic: string; lessons: string; page: number; worksheet?: number; answer?: number; description: string; words: Word[] };
const make = (topic: number, group: string, lines: string): Word[] => lines.trim().split('\n').map((line, i) => {const [arabic, english, transliteration, symbol] = line.split('|');return symbol?{id:`${topic}-${group}-${i}`,arabic,english,transliteration,group,symbol}:{id:`${topic}-${group}-${i}`,arabic,english,transliteration,group};});
export const topics: Topic[] = [
{id:1,title:'Body parts',arabic:'جِسْمُ الْإِنْسَانِ',lessons:'01',page:7,worksheet:10,answer:11,description:'Start with the words closest to you. Learn the body, one word at a time.',words:[...make(1,'Head',`رَأْسٌ|Head|raʾsun
شَعْرٌ|Hair|shaʿrun
وَجْهٌ|Face|wajhun
جَبِينٌ|Forehead|jabīnun
حَاجِبٌ|Eyebrow|ḥājibun
أَنْفٌ|Nose|anfun
فَمٌ|Mouth|famun
لِسَانٌ|Tongue|lisānun
ذَقْنٌ|Chin|dhaqnun
عَيْنٌ|Eye|ʿaynun
أُذُنٌ|Ear|udhunun
أَسْنَانٌ|Teeth|asnānun`),...make(1,'Upper body',`كَتِفٌ|Shoulder|katifun
ذِرَاعٌ|Arm / forearm|dhirāʿun
صَدْرٌ|Chest|ṣadrun
يَدٌ|Hand|yadun`),...make(1,'Core & lower body',`قَلْبٌ|Heart|qalbun
بَطْنٌ|Stomach|baṭnun
فَخِذٌ|Thigh|fakhidhun
رِجْلٌ|Leg|rijlun
رُكْبَةٌ|Knee|rukbatun
سَاقٌ|Shin|sāqun
قَدَمٌ|Foot|qadamun`)]},
{id:2,title:'Numbers',arabic:'الْأَرْقَامُ',lessons:'02',page:12,worksheet:18,answer:25,description:'Build your confidence with numbers, from zero to a million.',words:make(2,'Fundamentals',`صِفْرٌ|Zero|ṣifrun|٠
وَاحِدٌ|One|wāḥidun|١
اِثْنَانِ|Two|ithnāni|٢
ثَلَاثَةٌ|Three|thalāthatun|٣
أَرْبَعَةٌ|Four|arbaʿatun|٤
خَمْسَةٌ|Five|khamsatun|٥
سِتَّةٌ|Six|sittatun|٦
سَبْعَةٌ|Seven|sabʿatun|٧
ثَمَانِيَةٌ|Eight|thamāniyatun|٨
تِسْعَةٌ|Nine|tisʿatun|٩
عَشَرَةٌ|Ten|ʿasharatun|١٠
عِشْرُونَ|Twenty|ʿishrūna|٢٠
ثَلَاثُونَ|Thirty|thalāthūna|٣٠
أَرْبَعُونَ|Forty|arbaʿūna|٤٠
خَمْسُونَ|Fifty|khamsūna|٥٠
سِتُّونَ|Sixty|sittūna|٦٠
سَبْعُونَ|Seventy|sabʿūna|٧٠
ثَمَانُونَ|Eighty|thamānūna|٨٠
تِسْعُونَ|Ninety|tisʿūna|٩٠
مِائَةٌ|One hundred|miʾatun|١٠٠
أَلْفٌ|One thousand|alfun|١٬٠٠٠
مِائَتَانِ|Two hundred|miʾatāni|٢٠٠
ثَلَاثُمِائَة|Three hundred|thalāthumiʾah|٣٠٠
أَرْبَعُمِائَة|Four hundred|arbaʿumiʾah|٤٠٠
خَمْسُمِائَة|Five hundred|khamsumiʾah|٥٠٠
سِتُّمِائَة|Six hundred|sittumiʾah|٦٠٠
سَبْعُمِائَة|Seven hundred|sabʿumiʾah|٧٠٠
ثَمَانِمِائَة|Eight hundred|thamānimiʾah|٨٠٠
تِسْعُمِائَة|Nine hundred|tisʿumiʾah|٩٠٠
مِلْيُونٌ|One million|milyūnun|١٬٠٠٠٬٠٠٠`)},
{id:3,title:'Telling the time',arabic:'السَّاعَةُ',lessons:'03',page:28,worksheet:30,answer:39,description:'Read the clock and talk about the time in Arabic.',words:make(3,'Time',`سَاعَةٌ|Hour / clock|sāʿatun
دَقِيقَةٌ|Minute|daqīqatun
ثَانِيَةٌ|Second|thāniyatun
نِصْفٌ|Half|niṣfun
رُبْعٌ|Quarter|rubʿun
إِلَّا|Except / to|illā
وَ|And / past|wa`)},
{id:4,title:'Days of the week',arabic:'أَيَّامُ الْأُسْبُوعِ',lessons:'04',page:43,worksheet:44,answer:45,description:'Learn the rhythm of the week.',words:make(4,'Days',`الْأَحَدُ|Sunday|al-aḥadu
الْإِثْنَيْنِ|Monday|al-ithnayni
الثُّلَاثَاءُ|Tuesday|ath-thulāthāʾu
الْأَرْبِعَاءُ|Wednesday|al-arbiʿāʾu
الْخَمِيسُ|Thursday|al-khamīsu
الْجُمُعَةُ|Friday|al-jumuʿatu
السَّبْتُ|Saturday|as-sabtu`)},
{id:5,title:'Months of the year',arabic:'الشُّهُورُ',lessons:'05',page:46,worksheet:48,answer:51,description:'Explore the Hijri and Gregorian calendars in your notes.',words:make(5,'Hijri months',`مُحَرَّمٌ|Muharram|muḥarramun
صَفَرٌ|Safar|ṣafarun
رَبِيعُ الْأَوَّلِ|Rabi al-Awwal|rabīʿu al-awwali
رَبِيعُ الْآخِرِ|Rabi al-Akhir|rabīʿu al-ākhiri
جُمَادَى الْأُولَى|Jumada al-Ula|jumādā al-ūlā
جُمَادَى الْآخِرَةِ|Jumada al-Akhirah|jumādā al-ākhirah
رَجَبٌ|Rajab|rajabun
شَعْبَانُ|Shaban|shaʿbānu
رَمَضَانُ|Ramadan|ramaḍānu
شَوَّالٌ|Shawwal|shawwālun
ذُو الْقَعْدَةِ|Dhu al-Qadah|dhū al-qaʿdah
ذُو الْحِجَّةِ|Dhu al-Hijjah|dhū al-ḥijjah`)},
{id:6,title:'Living things & objects',arabic:'الْكَائِنَاتُ',lessons:'06',page:54,worksheet:56,answer:61,description:'Explore living things, plants, liquids, and everyday objects around you.',words:[...make(6,'Living things',`إِنْسَانٌ|Human|insānun`),...make(6,'Animals',`حَيَوَانٌ|Animal|ḥayawānun
أَرْنَبٌ|Rabbit|arnabun
كَلْبٌ|Dog|kalbun
عُصْفُورٌ|Sparrow|ʿuṣfūrun
قِطَّةٌ|Cat|qiṭṭatun
زَرَافَةٌ|Giraffe|zarāfatun
أَسَدٌ|Lion|asadun
حِصَانٌ|Horse|ḥiṣānun
سَمَكَةٌ|Fish|samakatun
فَهْدٌ|Cheetah|fahdun
فِيلٌ|Elephant|fīlun`),...make(6,'Plants',`نَبَاتٌ|Plant|nabātun
نَخْلَةٌ|Date tree|nakhlatun
بَرْسِيمٌ|Alfalfa|barsīmun
جَزَرٌ|Carrot|jazarun
فُولٌ|Beans|fūlun
شَجَرَةٌ|Tree|shajaratun
وَرْدَةٌ|Rose|wardatun`),...make(6,'Insects',`حَشَرَاتٌ|Insects|ḥasharātun
نَحْلَةٌ|Bee|naḥlatun
عَنْكَبُوتٌ|Spider|ʿankabūtun
بَرْغُوثٌ|Flea|barghūthun
نَمْلَةٌ|Ant|namlatun
جَرَادٌ|Locust|jarādun
صُرْصُورٌ|Cockroach|ṣurṣūrun
دَبُّورٌ|Wasp|dabbūrun`),...make(6,'Liquids',`سَوَائِلُ|Liquids|sawāʾilu
عَسَلٌ|Honey|ʿasalun
لَبَنٌ|Milk|labanun
قَهْوَةٌ|Coffee|qahwatun
مَاءٌ|Water|māʾun
شَايٌ|Tea|shāyun
عَصِيرٌ|Juice|ʿaṣīrun`),...make(6,'Objects',`جَمَادٌ|Objects|jumādun
سَرِيرٌ|Bed|sarīrun
مِرْآةٌ|Mirror|mirʾātun
بَابٌ|Door|bābun
مِنْضَدَةٌ|Desk|minḍadatun
حَاسُوبٌ|Computer|ḥāsūbun
مَكْتَبَةٌ|Library|maktabatun
لُعْبَةٌ|Toy|luʿbatun
كُرْسِيٌّ|Chair|kursiyyun
هَاتِفٌ|Telephone|hātifun
ثَلَّاجَةٌ|Fridge|thallājatun`)]},
{id:7,title:'Getting to know each other',arabic:'التَّعَارُفُ',lessons:'07–08',page:66,worksheet:72,answer:84,description:'Greetings, questions, responses, connectors, continents, countries, nationalities, and exercise terms.',words:[...make(7,'Conversation',`السَّلَامُ عَلَيْكُمْ|Peace be upon you|as-salāmu ʿalaykum
وَعَلَيْكُمُ السَّلَامُ|And upon you be peace|wa ʿalaykumu s-salāmu
مَا|What|mā
مَنْ|Who|man
مِنْ|From|min
أَيْنَ|Where|ayna
كَيْفَ|How|kayfa
مَتَى|When|matā
كَمْ|How many / how much|kam
لِمَاذَا|Why|limādhā
اِسْمِي|My name|ismī
شُكْرًا|Thank you|shukran
أَنَا|I / me|anā`),...make(7,'Questions',`مَاذَا|What (with verbs)|mādhā
أَيٌّ|Which|ayyun
هَلْ|Question particle (is / do / are)|hal
هَلْ أَنْتَ|Are you…? (m.)|hal anta`),...make(7,'Responses',`اِسْمُكَ|Your name|ismuka
عَفْوًا|Excuse me / you're welcome|ʿafwan
حَالُكَ|How are you (your state)|ḥāluka
نَعَمْ|Yes|naʿam
لَا|No|lā
خَيْرٌ|Good|khayrun
أَنَا بِخَيْرٍ|I am well|anā bi-khayrin
الْحَمْدُ لِلَّهِ|Praise be to God|al-ḥamdu lillāhi`),...make(7,'Connectors',`وَ|And|wa
أَوْ|Or|aw
لٰكِنْ|But|lākin
ثُمَّ|Then|thumma
فَ|So / then|fa
أَيْضًا|Also / too|ayḍan
مَعَ|With|maʿa
بَعْدَ|After|baʿda
قَبْلَ|Before|qabla`),...make(7,'Continents & directions',`قَارَّةٌ|Continent|qārrah
قَارَّاتٌ|Continents|qārrāt
إِفْرِيقِيَا|Africa|ifrīqiyā
آسِيَا|Asia|āsiyā
أُورُوبَّا|Europe|ūrūbbā
أَمْرِيكَا الشَّمَالِيَّةُ|North America|amrīkā ash-shamāliyyah
أَمْرِيكَا الْجَنُوبِيَّةُ|South America|amrīkā al-janūbiyyah
أُسْتُرَالِيَا|Australia|usturāliyā
الْقَارَّةُ الْقُطْبِيَّةُ الْجَنُوبِيَّةُ|Antarctica|al-qārrah al-quṭbiyyah al-janūbiyyah
شَرْقٌ|East|sharq
غَرْبٌ|West|gharb
شَمَالٌ|North|shamāl
جَنُوبٌ|South|janūb`),...make(7,'Countries',`إِنْجِلْتِرَا|England|injiltirā
بِرِيطَانِيَا|Britain|birīṭāniyā
فَرَنْسَا|France|faransā
أَلْمَانِيَا|Germany|almāniyā
إِسْبَانِيَا|Spain|isbāniyā
إِيطَالِيَا|Italy|īṭāliyā
هُولَنْدَا|Netherlands|hūlandā
رُوسِيَا|Russia|rūsiyā
الصِّينُ|China|aṣ-ṣīn
الْيَابَانُ|Japan|al-yābān
بَاكِسْتَانُ|Pakistan|bākistān
الْهِنْدُ|India|al-hind
بَنْغْلَادِيشُ|Bangladesh|banghlādīsh
إِنْدُونِيسِيَا|Indonesia|indūnīsiyā
مَالِيزِيَا|Malaysia|mālīziyā
إِيرَانُ|Iran|īrān
الْعِرَاقُ|Iraq|al-ʿirāq
تُرْكِيَا|Turkey|turkiyā
أَفْغَانِسْتَانُ|Afghanistan|afghānistān
أُوزْبَكِسْتَانُ|Uzbekistan|ūzbakistān
السُّعُودِيَّةُ|Saudi Arabia|as-suʿūdiyyah
الْيَمَنُ|Yemen|al-yaman
عُمَانُ|Oman|ʿumān
مِصْرُ|Egypt|miṣr
السُّودَانُ|Sudan|as-sūdān
الصُّومَالُ|Somalia|aṣ-ṣūmāl
لِيبِيَا|Libya|lībiyā
نِيجِيرِيَا|Nigeria|nījīriyā
جَنُوبُ إِفْرِيقِيَا|South Africa|janūb ifrīqiyā
أَمْرِيكَا|America|amrīkā
كَنَدَا|Canada|kanadā
الْمَكْسِيكُ|Mexico|al-maksīk
الْبَرَازِيلُ|Brazil|al-barāzīl`),...make(7,'Nationalities',`إِنْجِلِيزِيٌّ|English|injilīzī
بِرِيطَانِيٌّ|British|birīṭānī
فَرَنْسِيٌّ|French|faransī
أَلْمَانِيٌّ|German|almānī
إِسْبَانِيٌّ|Spanish|isbānī
إِيطَالِيٌّ|Italian|īṭālī
هُولَنْدِيٌّ|Dutch|hūlandī
رُوسِيٌّ|Russian|rūsī
صِينِيٌّ|Chinese|ṣīnī
يَابَانِيٌّ|Japanese|yābānī
بَاكِسْتَانِيٌّ|Pakistani|bākistānī
هِنْدِيٌّ|Indian|hindī
بَنْغْلَادِيشِيٌّ|Bangladeshi|banghlādīshī
إِنْدُونِيسِيٌّ|Indonesian|indūnīsī
مَالِيزِيٌّ|Malaysian|mālīzī
إِيرَانِيٌّ|Iranian|īrānī
عِرَاقِيٌّ|Iraqi|ʿirāqī
تُرْكِيٌّ|Turkish|turkī
أَفْغَانِيٌّ|Afghan|afghānī
أُوزْبَكِيٌّ|Uzbek|ūzbakī
سُعُودِيٌّ|Saudi|suʿūdī
يَمَنِيٌّ|Yemeni|yamanī
عُمَانِيٌّ|Omani|ʿumānī
مِصْرِيٌّ|Egyptian|miṣrī
سُودَانِيٌّ|Sudanese|sūdānī
صُومَالِيٌّ|Somali|ṣūmālī
لِيبِيٌّ|Libyan|lībī
نِيجِيرِيٌّ|Nigerian|nījīrī
جَنُوبُ إِفْرِيقِيٍّ|South African|janūb ifrīqī
أَمْرِيكِيٌّ|American|amrīkī
كَنَدِيٌّ|Canadian|kanadī
مَكْسِيكِيٌّ|Mexican|maksīkī
بَرَازِيلِيٌّ|Brazilian|barāzīlī
أُسْتُرَالِيٌّ|Australian|usturālī`),...make(7,'Exercise terms',`طَالِبٌ|Student|ṭālib
مُدَرِّسٌ|Teacher|mudarris
صَدِيقٌ|Friend|ṣadīq
عَدُوٌّ|Enemy|ʿaduww
تَدْرِيبٌ|Exercise|tadrīb
قَرَأَ|To read|qaraʾa
كَتَبَ|To write|kataba
أَجَابَ|To answer|ajāba
صِلْ|Connect|ṣil
بَدَّلَ|Replace|baddala
سُؤَالٌ|Question|suʾāl
مِثَالٌ|Example|mithāl
فِقْرَةٌ|Paragraph|fiqrah
عَنْ|About|ʿan
كَمَا|Like / as|kamā`),...make(7,'Pronouns',`أَنْتَ|You (m.)|anta
أَنْتِ|You (f.)|anti
هُوَ|He|huwa
هِيَ|She|hiya`)]},
{id:9,title:'Nouns in the classroom',arabic:'أَسْمَاءُ حُجْرَةِ الدِّرَاسَةِ',lessons:'09–11',page:96,description:'Learn classroom nouns and explore singular and plural forms.',words:make(9,'Classroom',`كِتَابٌ|Book|kitābun
قَلَمٌ|Pen|qalamun
دَفْتَرٌ|Notebook|daftarun
بَابٌ|Door|bābun
نَافِذَةٌ|Window|nāfidhatun
كُرْسِيٌّ|Chair|kursiyyun
سَبُّورَةٌ|Board|sabbūratun
مُدَرِّسٌ|Teacher|mudarrisun
طَالِبٌ|Student|ṭālibun
فِي|In|fī
عَلَى|On|ʿalā
تَحْتَ|Under|taḥta`)},
{id:10,title:'Verbs in the classroom',arabic:'أَفْعَالُ حُجْرَةِ الدِّرَاسَةِ',lessons:'12–15, 25',page:99,description:'Put words into action with classroom verbs.',words:make(10,'Actions',`كَتَبَ|He wrote|kataba
قَرَأَ|He read|qaraʾa
جَلَسَ|He sat|jalasa
قَامَ|He stood|qāma
فَتَحَ|He opened|fataḥa
أَغْلَقَ|He closed|aghlaqa
سَمِعَ|He heard|samiʿa
فَهِمَ|He understood|fahima
سَأَلَ|He asked|saʾala
أَجَابَ|He answered|ajāba`)},
{id:11,title:'The marketplace & colours',arabic:'السُّوقُ وَالْأَلْوَانُ',lessons:'16–17, 20–24',page:104,description:'Explore everyday shopping vocabulary and the colours around you.',words:make(11,'Marketplace',`سُوقٌ|Marketplace|sūqun
خُبْزٌ|Bread|khubzun
مَاءٌ|Water|māʾun
حَلِيبٌ|Milk|ḥalībun
لَحْمٌ|Meat|laḥmun
تُفَّاحٌ|Apples|tuffāḥun
أَحْمَرُ|Red|aḥmaru
أَزْرَقُ|Blue|azraqu
أَخْضَرُ|Green|akhḍaru
أَصْفَرُ|Yellow|aṣfaru
أَبْيَضُ|White|abyaḍu
أَسْوَدُ|Black|aswadu`)},
{id:12,title:'Commands in the Qur’an',arabic:'أَفْعَالُ الْأَمْرِ',lessons:'26',page:112,description:'Recognise common command verbs. See the notes for context and examples.',words:make(12,'Commands',`اِقْرَأْ|Read|iqraʾ
اُكْتُبْ|Write|uktub
قُلْ|Say|qul
اِسْمَعْ|Listen|ismaʿ
اُذْكُرْ|Remember|udhkur
اُعْبُدْ|Worship|uʿbud
اُسْجُدْ|Prostrate|usjud`)},
];
export const allWords = topics.flatMap(t=>t.words);

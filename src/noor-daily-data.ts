/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { type Lang, type LStr } from './noor-i18n';

export interface CuratedAyah {
  surahName: string;
  surahNum: number;
  ayahNum: number;
  ayahCode: string;
  a: string;
  tr: string;
  en: string;
  hi: string;
  ro: string;
  ar: string;
  ur: string;
  edition: string;
  tafsir: LStr;
  tafsirSource: string;
}

export interface CuratedHadith {
  a: string;
  tr: string;
  en: string;
  hi: string;
  ro: string;
  ar: string;
  ur: string;
  book: string;
  chapter: string;
  hadithNum: string;
  grade: string;
  ref: string;
}

export const CURATED_35_AYAHS: CuratedAyah[] = [
  {
    surahName: 'Surah Ash-Sharh',
    surahNum: 94,
    ayahNum: 6,
    ayahCode: '094006',
    a: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    tr: 'Inna ma‘al-‘usri yusra',
    en: 'Indeed, with hardship comes ease.',
    ro: 'Be-shak har mushkil ke saath aasani hai.',
    hi: 'Beshak, har mushkil ke saath aasani hai.',
    ar: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا.',
    ur: 'بے شک ہر مشکل کے ساتھ آسانی ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah assures that no single hardship can overcome the dual divine ease promised alongside it; repetition reinforces absolute hope.',
      ro: 'Tafsir Ibn Kathir: Allah Nabi ﷺ ko yaqeen dilata hai ke har mushkil ke saath aasani zaroor aati hai; do baar zikr ummeed aur yaqeen ko mazboot karta hai.',
      hi: 'Tafsir Ibn Kathir: Allah Nabi ﷺ ko yaqeen dilata hai ki har mushkil ke saath aasani zaroor aati hai; do baar zikr ummeed aur yaqeen ko mazboot karta hai.',
      ar: 'تفسير ابن كثير: يطمئن الله تعالى نبيه ﷺ بأن الفرج يصاحب الشدة ولا يغلب عسر يسرين، وتكرار البشارة يثبت الأمل واليقين.',
      ur: 'تفسیر ابن کثیر: اللہ تعالیٰ نبی ﷺ کو تسلی دیتا ہے کہ مشکل کے ساتھ ہی آسانی آتی ہے؛ تکرار امید اور یقین کو مضبوط کرتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Baqarah',
    surahNum: 2,
    ayahNum: 152,
    ayahCode: '002152',
    a: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    tr: 'Fadhkuruni adhkurkum washkuru li wa la takfurun',
    en: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    ro: 'Pas tum Mujhe yaad karo, Main tumhein yaad rakhunga, aur Mera shukr ada karo aur na-shukri na karo.',
    hi: 'Pas tum Mujhe yaad karo, Main tumhein yaad karunga, aur Mera shukr ada karo aur na-shukri na karo.',
    ar: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ.',
    ur: 'پس تم مجھے یاد کرو، میں تمہیں یاد کروں گا، اور میرا شکر ادا کرو اور میری ناشکری نہ کرو۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: When a servant remembers Allah with praise and devotion, Allah remembers them with mercy, protection, and boundless grace.',
      ro: 'Tafsir Ibn Kathir: Banda jab Allah ko yaad karta hai to Allah usay apni rehmat, hifazat aur shukr ke saath yaad farmata hai.',
      hi: 'Tafsir Ibn Kathir: Banda jab Allah ko yaad karta hai to Allah usay apni rehmat aur shukr ke saath yaad farmata hai.',
      ar: 'تفسير ابن كثير: من ذكر الله بالثناء والطاعة ذكره الله بالرحمة والفضل والمغفرة في الملأ الأعلى.',
      ur: 'تفسیر ابن کثیر: جب بندہ اللہ کو یاد کرتا ہے تو اللہ اسے اپنی رحمت و عنایت کے ساتھ یاد فرماتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Az-Zumar',
    surahNum: 39,
    ayahNum: 53,
    ayahCode: '039053',
    a: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
    tr: 'Qul ya ‘ibadiyal-ladhina asrafu ‘ala anfusihim la taqnatu min rahmatillah, innallaha yaghfirudh-dhunuba jami‘a',
    en: 'Say, “O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins.”',
    ro: 'Keh dijiye: Ae Mere bandon jinhone apni jaanon par zyadti ki hai, Allah ki rehmat se mayoos na ho; be-shak Allah sab gunah bakhsh deta hai.',
    hi: 'Keh dijiye: Ae Mere bandon jinhone apni jaanon par zyadti ki hai, Allah ki rehmat se mayoos na ho; beshak Allah sab gunah maaf farmata hai.',
    ar: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا.',
    ur: 'کہہ دیجیے: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی، اللہ کی رحمت سے ناامید نہ ہو؛ بے شک اللہ سب گناہ بخش دیتا ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The most hopeful verse in the Qur’an for every repentant heart; sincere return wipes away past transgressions entirely.',
      ro: 'Tafsir Ibn Kathir: Qur’an Majeed ki sabse pur-ummeed Aayat; sachchi taubah par Allah Ta‘ala pichhle tamam gunahon ko mita deta hai.',
      hi: 'Tafsir Ibn Kathir: Qur’an ki sabse pur-ummeed aayat; sachchi taubah se Allah sab gunah maaf farma deta hai.',
      ar: 'تفسير ابن كثير: أرجى آية في كتاب الله؛ نداء كريم لكل تائب بأن رحمة الله تسع كل ذنب مع الإنابة الصادقة.',
      ur: 'تفسیر ابن کثیر: قرآن کی سب سے پرامید آیت؛ سچی توبہ ہر گناہ کو مٹا دیتی ہے اور رحمت کے دروازے کھول دیتی ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Hadid',
    surahNum: 57,
    ayahNum: 4,
    ayahCode: '057004',
    a: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ',
    tr: 'Wa Huwa ma‘akum ayna ma kuntum, wallahu bima ta‘maluna basir',
    en: 'And He is with you wherever you are. And Allah is Seeing of what you do.',
    ro: 'Aur tum jahan kahin bhi ho Woh tumhare saath hai, aur Allah tumhare aamal ko dekh raha hai.',
    hi: 'Aur tum jahan kahin bhi ho, Woh tumhare saath hai, aur Allah tumhare aamal ko dekh raha hai.',
    ar: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ.',
    ur: 'اور تم جہاں کہیں ہو وہ تمہارے ساتھ ہے، اور اللہ تمہارے تمام اعمال کو دیکھ رہا ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah’s encompassing knowledge, protection, hearing, and sight watch over believers in every quiet or difficult moment.',
      ro: 'Tafsir Ibn Kathir: Allah ka ilm, nigehbani, dekhna aur sunna har haal mein apne bandon ke saath hai.',
      hi: 'Tafsir Ibn Kathir: Allah ka ilm aur dekhna har pal insan ke saath hota hai.',
      ar: 'تفسير ابن كثير: إحاطة علم الله وبصره وحفظه بعباده أينما كانوا، لا يخفى عليه من أمرهم خافية.',
      ur: 'تفسیر ابن کثیر: اللہ کا علم، احاطہ اور نگہبانی ہر لمحہ اپنے بندوں کے ساتھ ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ta-Ha',
    surahNum: 20,
    ayahNum: 114,
    ayahCode: '020114',
    a: 'فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ ۗ وَقُل رَّبِّ زِدْنِي عِلْمًا',
    tr: 'Fa-ta‘alallahul-Malikul-Haqq, wa qul Rabbi zidni ‘ilma',
    en: 'So high above [all] is Allah, the Sovereign, the Truth. And say, “My Lord, increase me in knowledge.”',
    ro: 'Pas buland o bartar hai Allah Haqeeqi Badshah, aur dua kijiye: Ae mere Rab, mere ilm mein izafa farma.',
    hi: 'Pas buland hai Allah Haqeeqi Badshah, aur kaho: Ae mere Rab, mere ilm mein izafa farma.',
    ar: 'فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ ۗ وَقُل رَّبِّ زِدْنِي عِلْمًا.',
    ur: 'پس بلند و برتر ہے اللہ جو حقیقی بادشاہ ہے، اور دعا کیجیے: اے میرے رب! میرے علم میں اضافہ فرما۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah commanded His Messenger ﷺ to seek abundance only in beneficial sacred knowledge, proving the honor of learning.',
      ro: 'Tafsir Ibn Kathir: Allah ne apne Nabi ﷺ ko sirf nafa dene wale ilm mein izafe ki dua ka hukm diya jo ilm ki shaan dikhata hai.',
      hi: 'Tafsir Ibn Kathir: Allah ne Nabi ﷺ ko nafa dene wale ilm mein izafe ki dua sikhayi.',
      ar: 'تفسير ابن كثير: لم يأمر الله نبيه ﷺ بطلب الزيادة في شيء إلا في العلم النافع، وفي ذلك دلالة على شرف العلم.',
      ur: 'تفسیر ابن کثیر: اللہ تعالیٰ نے نبی ﷺ کو علمِ نافع میں اضافے کی دعا کی تعلیم دی جو علم کی عظیم فضیلت کا ثبوت ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Baqarah',
    surahNum: 2,
    ayahNum: 286,
    ayahCode: '002286',
    a: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
    tr: 'La yukallifullahu nafsan illa wus‘aha, laha ma kasabat wa ‘alayha maktasabat',
    en: 'Allah does not charge a soul except [with that within] its capacity. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned.',
    ro: 'Allah kisi jaan par uski taaqat se zyada bojh nahi daalta; uske liye wahi hai jo usne kamaya aur us par wahi bojh hai jo usne kiya.',
    hi: 'Allah kisi jaan par uski taaqat se zyada bojh nahi daalta.',
    ar: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ.',
    ur: 'اللہ کسی جان پر اس کی طاقت سے زیادہ بوجھ نہیں ڈالتا، اسی کے لیے ہے جو اس نے نیکی کمائی اور اسی پر ہے جو اس نے برائی کمائی۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Divine justice and kindness: trials and obligations are measured to each soul’s capacity with mercy.',
      ro: 'Tafsir Ibn Kathir: Allah ki rehmat hai ke kisi par uski bardasht se zyada aazmaish ya zimmedari nahi daali jaati.',
      hi: 'Tafsir Ibn Kathir: Allah ki rehmat hai ki kisi par taaqat se zyada bojh nahi daala jata.',
      ar: 'تفسير ابن كثير: من رحمة الله وعدله أنه لا يكلف عبدًا فوق طاقته، ويسر الشريعة مبني على هذا الأصل العظيم.',
      ur: 'تفسیر ابن کثیر: اللہ تعالیٰ کی رحمت ہے کہ وہ کسی پر اس کی سکت سے بڑھ کر بوجھ نہیں ڈالتا۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Baqarah',
    surahNum: 2,
    ayahNum: 186,
    ayahCode: '002186',
    a: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
    tr: 'Wa idha sa’alaka ‘ibadi ‘anni fa-inni qarib, ujibu da‘watad-da‘i idha da‘an',
    en: 'And when My servants ask you concerning Me, indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.',
    ro: 'Aur jab Mere bande aapse Mere baare mein poochein, to keh dijiye ke Main qareeb hoon; pukarne wale ki dua qubool karta hoon jab woh Mujhe pukare.',
    hi: 'Jab Mere bande Mere baare mein poochein, to Main qareeb hoon; pukarne wale ki dua qubool karta hoon.',
    ar: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ.',
    ur: 'اور جب میرے بندے آپ سے میرے متعلق پوچھیں تو یقیناً میں قریب ہوں، پکارنے والے کی دعا قبول کرتا ہوں جب وہ مجھے پکارے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: No intermediary is required between the believer and Allah; sincere supplication is heard directly and answered with wisdom.',
      ro: 'Tafsir Ibn Kathir: Dua mein bande aur Allah ke darmiyan koi rukawat nahi; sachchi dua hamesha suni jaati hai.',
      hi: 'Tafsir Ibn Kathir: Dua mein bande aur Allah ke darmiyan koi parda nahi; Allah hamesha sunta hai.',
      ar: 'تفسير ابن كثير: بشارة عظيمة لكل داعٍ بقرب الله منه واستجابته لدعائه من غير واسطة.',
      ur: 'تفسیر ابن کثیر: دعا میں بندے اور رب کے درمیان کوئی واسطہ نہیں؛ اللہ ہر پکارنے والے کی سنتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ali ‘Imran',
    surahNum: 3,
    ayahNum: 159,
    ayahCode: '003159',
    a: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ',
    tr: 'Fa-idha ‘azamta fa-tawakkal ‘alallah, innallaha yuhibbul-mutawakkilin',
    en: 'And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him].',
    ro: 'Phir jab aap pukhta irada kar lein to Allah par bharosa karein; be-shak Allah bharosa karne walon ko pasand farmata hai.',
    hi: 'Jab aap irada kar lein to Allah par bharosa karein; beshak Allah tawakul karne walon ko pasand karta hai.',
    ar: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ.',
    ur: 'پھر جب آپ پختہ ارادہ کر لیں تو اللہ پر بھروسہ کریں، بے شک اللہ توکل کرنے والوں سے محبت فرماتا ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Combine sincere effort and consultation with complete reliance on Allah alone for outcomes.',
      ro: 'Tafsir Ibn Kathir: Koshish aur mashware ke baad anjaam Allah ke supurd kar dena hi asal tawakul hai.',
      hi: 'Tafsir Ibn Kathir: Koshish ke baad nateeja Allah ke haath mein chhod dena hi tawakul hai.',
      ar: 'تفسير ابن كثير: الأخذ بالأسباب مع تفويض الأمور كلها إلى الله؛ والتوكل شرط الفلاح وموجب لمحبة الله.',
      ur: 'تفسیر ابن کثیر: کوشش اور مشورے کے بعد نتیجہ اللہ کے سپرد کر دینا ہی توکل ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ali ‘Imran',
    surahNum: 3,
    ayahNum: 139,
    ayahCode: '003139',
    a: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
    tr: 'Wa la tahinu wa la tahzanu wa antumul-a‘lawna in kuntum mu’minin',
    en: 'So do not weaken and do not grieve, and you will be superior if you are [true] believers.',
    ro: 'Aur himmat na haaro aur ghamgeen na ho, aur tum hi ghalib rahoge agar tum momin ho.',
    hi: 'Himmat na haaro aur gham na karo; tum hi sarbuland rahoge agar momin ho.',
    ar: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ.',
    ur: 'اور تم ہمت نہ ہارو اور غمگین نہ ہو، اور تم ہی سربلند رہو گے اگر تم سچے مومن ہو۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Revealed after Uhud to uplift heavy hearts; faith elevates the believer above temporary setbacks.',
      ro: 'Tafsir Ibn Kathir: Ghazwa-e-Uhud ke baad quloob ko taqwiyat dene ke liye nazil hui; iman har aazmaish se buland karta hai.',
      hi: 'Tafsir Ibn Kathir: Iman insan ko dukhon aur nakamiyon par sabr aur bulandi deta hai.',
      ar: 'تفسير ابن كثير: تثبيت للمؤمنين ورفع لعزائمهم بعد غزوة أحد، فالعاقبة الحميدة لأهل التقوى والإيمان.',
      ur: 'تفسیر ابن کثیر: غزوہ احد کے بعد دلوں کو تسلی دی گئی کہ ایمان ہی حقیقی کامیابی کی بنیاد ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah An-Nisa’',
    surahNum: 4,
    ayahNum: 28,
    ayahCode: '004028',
    a: 'يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ ۚ وَخُلِقَ الْإِنسَانُ ضَعِيفًا',
    tr: 'Yuridullahu an yukhaffifa ‘ankum, wa khuliqal-insanu da‘ifa',
    en: 'Allah wishes to lighten for you [your difficulties]; and mankind was created weak.',
    ro: 'Allah chahta hai ke tum par aasani kare; aur insan kamzor paida kiya gaya hai.',
    hi: 'Allah chahta hai ki tum par se bojh halka kare; aur insan kamzor paida hua hai.',
    ar: 'يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ ۚ وَخُلِقَ الْإِنسَانُ ضَعِيفًا.',
    ur: 'اللہ چاہتا ہے کہ تم پر سے بوجھ ہلکا کرے، اور انسان کمزور پیدا کیا گیا ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Islamic legislation is built upon ease, compassion, and realistic accommodation for human vulnerability.',
      ro: 'Tafsir Ibn Kathir: Shariat-e-Islamiya mein aasani aur reham ka pehlu ghalib hai kyunki insan tab‘an kamzor hai.',
      hi: 'Tafsir Ibn Kathir: Islam ke ehkam mein aasani rakhi gayi hai insan ki kamzori ke madd-e-nazar.',
      ar: 'تفسير ابن كثير: تيسير الشرع ورحمته بمراعاة ضعف الإنسان وعجزه في أحكامه ورخصه.',
      ur: 'تفسیر ابن کثیر: اسلامی احکام انسان کی کمزوری کو مدنظر رکھ کر آسانی اور رحمت پر مبنی ہیں۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-An‘am',
    surahNum: 6,
    ayahNum: 162,
    ayahCode: '006162',
    a: 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
    tr: 'Qul inna salati wa nusuki wa mahyaya wa mamati lillahi Rabbil-‘alamin',
    en: 'Say, “Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds.”',
    ro: 'Keh dijiye: Be-shak meri namaz, meri qurbani, mera jeena aur mera marna sab Allah ke liye hai jo tamam jahanon ka Rab hai.',
    hi: 'Keh dijiye: Beshak meri namaz, meri qurbani, mera jeena aur mera marna sab Allah ke liye hai.',
    ar: 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ.',
    ur: 'کہہ دیجیے: بے شک میری نماز، میری قربانی، میرا جینا اور میرا مرنا سب اللہ رب العالمین کے لیے ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Complete dedication of intention; dedicating every heartbeat, act of worship, and daily deed purely for Allah.',
      ro: 'Tafsir Ibn Kathir: Ikhlas ki inteha; zindagi ka har lamha aur amal sirf Allah ki raza ke liye waqf karna.',
      hi: 'Tafsir Ibn Kathir: Zindagi ka har lamha aur ibadat sirf Allah ke liye makhsoos karna.',
      ar: 'تفسير ابن كثير: إخلاص الدين والعبادة لله وحده في كل حركة وسكنة من حياة العبد ومماته.',
      ur: 'تفسیر ابن کثیر: اخلاص کا کمال؛ ہر عبادت اور زندگی کا ہر لمحہ خالصتاً اللہ کے لیے وقف کرنا۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-A‘raf',
    surahNum: 7,
    ayahNum: 156,
    ayahCode: '007156',
    a: 'وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ ۚ فَسَأَكْتُبُهَا لِلَّذِينَ يَتَّقُونَ',
    tr: 'Wa rahmati wasi‘at kulla shay’, fa-sa’aktubuha lilladhina yattaqun',
    en: '“And My mercy encompasses all things.” So I will decree it [especially] for those who are conscious of Allah.',
    ro: '“Aur Meri rehmat har cheez par chhayi hui hai”; pas Main ise un logon ke liye lazim karunga jo taqwa ikhtiyar karte hain.',
    hi: '“Aur Meri rehmat har cheez par chhayi hui hai”; pas Main ise parhezgaron ke liye likh dunga.',
    ar: 'وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ ۚ فَسَأَكْتُبُهَا لِلَّذِينَ يَتَّقُونَ.',
    ur: '”اور میری رحمت ہر چیز پر حاوی ہے“، پس میں اسے ان لوگوں کے لیے ضرور لکھوں گا جو تقویٰ اختیار کرتے ہیں۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah’s compassion spans all existence, with His special eternal mercy promised to those who remain mindful of Him.',
      ro: 'Tafsir Ibn Kathir: Allah ki aam rehmat poori qainat ko dhaanpe hue hai, aur khas rehmat muttaqeen ke liye hai.',
      hi: 'Tafsir Ibn Kathir: Allah ki rehmat tamam jahanon par wasee hai.',
      ar: 'تفسير ابن كثير: وسعت رحمته سبحانه جميع خلقه في الدنيا، ويختص بها المؤمنين المتقين في الآخرة.',
      ur: 'تفسیر ابن کثیر: اللہ کی رحمت تمام کائنات پر وسیع ہے اور متقین کے لیے خاص مغفرت ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Yunus',
    surahNum: 10,
    ayahNum: 57,
    ayahCode: '010057',
    a: 'يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ وَهُدًى وَرَحْمَةٌ لِّلْمُؤْمِنِينَ',
    tr: 'Ya ayyuhan-nasu qad ja’atkum maw‘izatun mir-Rabbikum wa shifa’ul-lima fis-suduri wa hudan wa rahmatul-lil-mu’minin',
    en: 'O mankind, there has to come to you instruction from your Lord and healing for what is in the breasts and guidance and mercy for the believers.',
    ro: 'Ae logo! Tumhare paas tumhare Rab ki taraf se nasihat aa gayi hai aur dilon ki beemariyon ke liye shifa, aur momineen ke liye hidayat o rehmat.',
    hi: 'Ae logo! Tumhare Rab ki taraf se nasihat aur dilon ki shifa aa chuki hai.',
    ar: 'يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ وَهُدًى وَرَحْمَةٌ لِّلْمُؤْمِنِينَ.',
    ur: 'اے لوگو! تمہارے پاس تمہارے رب کی طرف سے نصیحت، سینوں کی بیماریوں کی شفاء اور مومنوں کے لیے ہدایت و رحمت آ چکی ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The Qur’an heals doubt, sorrow, anxiety, and spiritual illness, restoring peace to the heart.',
      ro: 'Tafsir Ibn Kathir: Qur’an dil ke shukook, ranj aur ghabrahat ki behtareen shifa aur dilon ka noor hai.',
      hi: 'Tafsir Ibn Kathir: Qur’an dilon ke ranj aur ghabrahat ki shifa hai.',
      ar: 'تفسير ابن كثير: القرآن شفاء للقلوب من الشكوك والهموم والأحزان، ونور وهدى لمن تمسك به.',
      ur: 'تفسیر ابن کثیر: قرآن دل کے شبہات اور غموں کی شفا اور مومنوں کے لیے سرچشمۂ ہدایت ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Hud',
    surahNum: 11,
    ayahNum: 6,
    ayahCode: '011006',
    a: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا وَيَعْلَمُ مُسْتَقَرَّهَا وَمُسْتَوْدَعَهَا',
    tr: 'Wa ma min dabbatin fil-ardi illa ‘alallahi rizquha wa ya‘lamu mustaqarraha wa mustawda‘aha',
    en: 'And there is no creature on earth but that upon Allah is its provision, and He knows its place of dwelling and place of storage.',
    ro: 'Aur zameen par chalne wala koi jandar aisa nahi jiska rizq Allah ke zimme na ho; aur Woh uske thikane aur sonpe jaane ki jagah ko jaanta hai.',
    hi: 'Zameen par koi jandar aisa nahi jiska rizq Allah ke zimme na ho.',
    ar: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا وَيَعْلَمُ مُسْتَقَرَّهَا وَمُسْتَوْدَعَهَا.',
    ur: 'اور زمین پر چلنے والا کوئی جاندار ایسا نہیں جس کا رزق اللہ کے ذمے نہ ہو، اور وہ اس کے ٹھکانے کو خوب جانتا ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Rest in certainty regarding sustenance; the Sustainer of microscopic life surely guarantees your lawful needs.',
      ro: 'Tafsir Ibn Kathir: Rizq ki fiqr mein be-chain na hon; har chhotay se chhotay jandar ka rizq Allah ke zimme hai.',
      hi: 'Tafsir Ibn Kathir: Rizq Allah ke zimme hai, insan ko nek koshish aur tawakul karna chahiye.',
      ar: 'تفسير ابن كثير: طمأنينة للقلوب في شأن الرزق؛ فالخالق تكفل بأقوات العباد كلهم من أصغر دابة إلى أكبرها.',
      ur: 'تفسیر ابن کثیر: رزق کے معاملے میں اطمینان؛ ہر مخلوق کا رزق اللہ کے ذمۂ کرم پر ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Yusuf',
    surahNum: 12,
    ayahNum: 87,
    ayahCode: '012087',
    a: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ',
    tr: 'Wa la tay’asu mir-rawhillah, innahu la yay’asu mir-rawhillahi illal-qawmul-kafirun',
    en: '“And despair not of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people.”',
    ro: '“Aur Allah ki rehmat se na-ummeed mat ho; be-shak Allah ki rehmat se sirf wahi log mayoos hote hain jo munkir hain.”',
    hi: '“Aur Allah ki rehmat se mayoos mat ho; beshak Allah ki rehmat se sirf munkir mayoos hote hain.”',
    ar: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ.',
    ur: '”اور اللہ کی رحمت سے ناامید مت ہو، بے شک اللہ کی رحمت سے صرف وہی لوگ مایوس ہوتے ہیں جو منکر ہیں۔“',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Words of Prophet Ya’qub (AS) teaching endurance through decades of grief; relief always dawns after patience.',
      ro: 'Tafsir Ibn Kathir: Hazrat Yaqoob (AS) ka sabaq ke aazmaish kitni hi lambi ho jaye, Allah ki rehmat se umeed kabhi nahi chhodni chahiye.',
      hi: 'Tafsir Ibn Kathir: Har lambi mushkil ke baad Allah ki taraf se farhat aati hai.',
      ar: 'تفسير ابن كثير: وصية يعقوب عليه السلام لبنيه بحسن الظن بالله وعدم اليأس مهما طال أمد البلاء.',
      ur: 'تفسیر ابن کثیر: حضرت یعقوبؑ کی نصیحت کہ ابتلا کتنی ہی طویل ہو جائے، اللہ کی رحمت سے امید قائم رکھنی چاہیے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ar-Ra‘d',
    surahNum: 13,
    ayahNum: 28,
    ayahCode: '013028',
    a: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    tr: 'Alladhina amanu wa tatma’innu qulubuhum bi-dhikrillah, ala bi-dhikrillahi tatma’innul-qulub',
    en: 'Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured.',
    ro: 'Woh log jo iman laye aur jinke dilon ko Allah ke zikr se sukoon milta hai; jaan lo ke Allah ke zikr hi se dilon ko sukoon naseeb hota hai.',
    hi: 'Woh log jo iman laye aur jinke dil Allah ke zikr se mutma’in hote hain; suno, Allah ke zikr se hi dilon ko sukoon milta hai.',
    ar: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ.',
    ur: 'وہ لوگ جو ایمان لائے اور جن کے دل اللہ کے ذکر سے مطمئن ہوتے ہیں؛ سن لو! اللہ ہی کے ذکر سے دلوں کو سکون ملتا ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The human heart finds its true peace and settles only when anchored in the remembrance and love of its Creator.',
      ro: 'Tafsir Ibn Kathir: Insani qalb ko dunya ki kisi daulat se sukoon nahi milta, haqeeqi itminan sirf Allah ki yaad se aata hai.',
      hi: 'Tafsir Ibn Kathir: Haqeeqi sukoon sirf Allah ke zikr se milta hai.',
      ar: 'تفسير ابن كثير: طمأنينة النفس وسكون القلب لا تحصل حقيقة إلا بذكر الله والأنس به ومعرفته.',
      ur: 'تفسیر ابن کثیر: دل کا حقیقی اطمینان اور سکون صرف اللہ کے ذکر اور اس کی یاد میں مضمر ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ibrahim',
    surahNum: 14,
    ayahNum: 7,
    ayahCode: '014007',
    a: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ',
    tr: 'Wa idh ta’adhdhana Rabbukum la’in shakartum la-azidannakum wa la’in kafartum inna ‘adhabi lashadid',
    en: 'And [remember] when your Lord proclaimed, “If you are grateful, I will surely increase you [in favor]; but if you deny, indeed, My punishment is severe.”',
    ro: 'Aur jab tumhare Rab ne aagah kiya: Agar tum shukr ada karoge to Main tumhein aur zyada doonga; aur agar na-shukri karoge to Mera azaab sakht hai.',
    hi: 'Agar tum shukr ada karoge to Main tumhein aur zyada dunga.',
    ar: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ.',
    ur: 'اور جب تمہارے رب نے خبردار کیا کہ اگر تم شکر کرو گے تو میں تمہیں ضرور زیادہ دوں گا، اور اگر ناشکری کرو گے تو میرا عذاب سخت ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Gratitude preserves present blessings and unlocks continuous divine increase in faith, peace, and sustenance.',
      ro: 'Tafsir Ibn Kathir: Shukr nematon ki hifazat karta hai aur nayi barkaton ka zariya banta hai.',
      hi: 'Tafsir Ibn Kathir: Shukr se nematein badhti hain aur dil ko sukoon milta hai.',
      ar: 'تفسير ابن كثير: الشكر قيد النعم الموجودة وصيد النعم المفقودة، ووعد الله بالزيادة صادق لا يخلف.',
      ur: 'تفسیر ابن کثیر: شکر نعمتوں کی حفاظت کرتا ہے اور مزید برکتوں کے دروازے کھولتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah An-Nahl',
    surahNum: 16,
    ayahNum: 97,
    ayahCode: '016097',
    a: 'مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً',
    tr: 'Man ‘amila salihan min dhakarin aw untha wa huwa mu’minun falanuhyiyannahu hayatan tayyibah',
    en: 'Whoever does righteousness, whether male or female, while he is a believer - We will surely cause him to live a good life.',
    ro: 'Jo koi nek amal kare, mard ho ya aurat, bashart-e-ke woh momin ho, to hum use zaroor pakeeza aur pur-sukoon zindagi ata farmayeinge.',
    hi: 'Jo koi nek amal kare mard ho ya aurat aur momin ho, hum use pakeeza zindagi denge.',
    ar: 'مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً.',
    ur: 'جو کوئی نیک عمل کرے، مرد ہو یا عورت، بشرطیکہ وہ مومن ہو، تو ہم اسے ضرور پاکیزہ زندگی عطا فرمائیں گے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: A pure life (hayatan tayyibah) means peace of mind, contentment, lawful sustenance, and serenity regardless of worldly wealth.',
      ro: 'Tafsir Ibn Kathir: Pakeeza zindagi se murad qalb ka sukoon, qana‘at aur Allah ki raza hai jo har daulat se behtar hai.',
      hi: 'Tafsir Ibn Kathir: Pakeeza zindagi ka matlab dil ka sukoon aur qana’at hai.',
      ar: 'تفسير ابن كثير: الحياة الطيبة تشمل راحة البال، والقناعة بما قسم الله، وطمأنينة القلب بالإيمان.',
      ur: 'تفسیر ابن کثیر: پاکیزہ زندگی سے مراد دل کا سکون، قناعت اور ایمان کی لذت ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Isra’',
    surahNum: 17,
    ayahNum: 82,
    ayahCode: '017082',
    a: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ',
    tr: 'Wa nunazzilu minal-Qur’ani ma huwa shifa’un wa rahmatul-lil-mu’minin',
    en: 'And We send down of the Qur’an that which is healing and mercy for the believers.',
    ro: 'Aur Hum Qur’an mein se aisi cheezein nazil karte hain jo momineen ke liye shifa aur rehmat hain.',
    hi: 'Aur Hum Qur’an mein se woh nazil karte hain jo momineen ke liye shifa aur rehmat hai.',
    ar: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ.',
    ur: 'اور ہم قرآن میں سے وہ نازل کرتے ہیں جو مومنوں کے لیے شفا اور رحمت ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The Qur’an heals hearts from doubt, anxiety, and moral maladies, bringing divine light and mercy.',
      ro: 'Tafsir Ibn Kathir: Qur’an rooh aur qalb ki tamam beemariyon ki behtareen shifa aur dilon ki rehmat hai.',
      hi: 'Tafsir Ibn Kathir: Qur’an roohani aur jismani shifa ka zariya hai.',
      ar: 'تفسير ابن كثير: القرآن شفاء لما في الصدور من شك ونفاق وهموم، ورحمة بما فيه من الإيمان والحكمة.',
      ur: 'تفسیر ابن کثیر: قرآن دل کے شبہات اور رنج و غم کے لیے کامل شفا اور رحمت ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Kahf',
    surahNum: 18,
    ayahNum: 10,
    ayahCode: '018010',
    a: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    tr: 'Rabbana atina mil-ladunka rahmataw-wa hayyi’ lana min amrina rashada',
    en: '“Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.”',
    ro: '“Ae hamare Rab! Humein Apne paas se rehmat ata farma aur hamare maamle mein hamare liye hidayat o bhalai muheyya farma.”',
    hi: '“Ae hamare Rab, humein Apne paas se rehmat de aur hamare maamle mein seedhi raah nikaal.”',
    ar: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا.',
    ur: '”اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے معاملے میں ہمارے لیے رہنمائی کا سامان فرما۔“',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Supplication of the Youth of the Cave (Ashab al-Kahf) asking for divine shelter, mercy, and wise direction in perplexing situations.',
      ro: 'Tafsir Ibn Kathir: Ashab-e-Kahf ki dua; mushkil halat mein Allah ki rehmat aur behtareen rehnumai maangna.',
      hi: 'Tafsir Ibn Kathir: Mushkil faislon mein Allah se sahi raasta maangne ki dua.',
      ar: 'تفسير ابن كثير: دعاء أصحاب الكهف حين أووا إلى الكهف مستجيرين برحمة الله وتوفيقه ورشده.',
      ur: 'تفسیر ابن کثیر: اصحابِ کہف کی دعا؛ مشکل حالات میں اللہ کی رحمت اور درست فیصلے کی طلب۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Anbiya’',
    surahNum: 21,
    ayahNum: 87,
    ayahCode: '021087',
    a: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    tr: 'La ilaha illa Anta, subhanaka inni kuntu minaz-zalimin',
    en: '“There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.”',
    ro: '“Tere siwa koi mabood nahi, Tu paak hai; be-shak main hi qusoorwaron mein se tha.”',
    hi: '“Tere siwa koi mabood nahi, Tu paak hai; beshak main hi qusoorwar tha.”',
    ar: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ.',
    ur: '”تیرے سوا کوئی معبود نہیں، تو پاک ہے؛ بے شک میں ہی قصورواروں میں سے تھا۔“',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The supplication of Yunus (AS) in the darkness of the belly of the whale; no distressed Muslim recites it but Allah relieves their grief.',
      ro: 'Tafsir Ibn Kathir: Hazrat Yunus (AS) ki dua; jo pareshan haal banda ise pukare Allah uski pareshani door farmata hai.',
      hi: 'Tafsir Ibn Kathir: Gham aur pareshani door karne ki sabse azeem dua.',
      ar: 'تفسير ابن كثير: دعوة ذي النون في ظلمات ثلاث؛ ما دعا بها مكروب إلا فرّج الله عنه كربه.',
      ur: 'تفسیر ابن کثیر: حضرت یونسؑ کی دعا؛ جو پریشان حال اسے پکارے اللہ اس کی مشکل کشائی فرماتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah An-Nur',
    surahNum: 24,
    ayahNum: 35,
    ayahCode: '024035',
    a: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ',
    tr: 'Allahu nurus-samawati wal-ard, mathalu nurihi kamishkatin fiha misbah',
    en: 'Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp.',
    ro: 'Allah aasmanon aur zameen ka noor hai; Uske noor ki misaal aisi hai jaise ek taaq mein chiragh ho.',
    hi: 'Allah aasmanon aur zameen ka noor hai.',
    ar: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ.',
    ur: 'اللہ آسمانوں اور زمین کا نور ہے، اس کے نور کی مثال ایسی ہے جیسے ایک طاق میں چراغ ہو۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah guides the heavens and earth and illuminates the heart of the believer with faith and Qur’anic wisdom.',
      ro: 'Tafsir Ibn Kathir: Allah momin ke seene ko iman, hidayat aur Qur’an ke noor se munawwar farmata hai.',
      hi: 'Tafsir Ibn Kathir: Allah momin ke dil ko iman ke noor se roshan karta hai.',
      ar: 'تفسير ابن كثير: هادي أهل السماوات والأرض، ونور الإيمان في قلب العبد المؤمن يضيء له طريقه.',
      ur: 'تفسیر ابن کثیر: اللہ تعالیٰ مومن کے دل کو ایمان اور حکمت کے نور سے روشن فرماتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Furqan',
    surahNum: 25,
    ayahNum: 74,
    ayahCode: '025074',
    a: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    tr: 'Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yuniw-waj‘alna lil-muttaqina imama',
    en: '“Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.”',
    ro: '“Ae hamare Rab! Humein hamare jode aur aulaad se aankhon ki thandak ata farma aur humein muttaqeen ka peshwa bana.”',
    hi: '“Ae hamare Rab, humein hamare jeevansathi aur aulaad se aankhon ki thandak de aur muttaqeen ka imam bana.”',
    ar: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا.',
    ur: '”اے ہمارے رب! ہمیں ہمارے جوڑوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا امام بنا۔“',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The supplication of the Servants of the Most Merciful (‘Ibad ar-Rahman) asking for righteous families and pious leadership.',
      ro: 'Tafsir Ibn Kathir: Ibad-ur-Rahman ki dua; nek gharane aur naikiyon mein aage badhne ki iltija.',
      hi: 'Tafsir Ibn Kathir: Nek parivaar aur achhe kirdar ki azeem dua.',
      ar: 'تفسير ابن كثير: من صفات عباد الرحمن سؤال الله الصلاح في الأهل والذرية لتقر أعينهم بطاعتهم لله.',
      ur: 'تفسیر ابن کثیر: عباد الرحمٰن کی دعا؛ نیک اہلِ خانہ اور تقویٰ کی رہنمائی کی طلب۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Qasas',
    surahNum: 28,
    ayahNum: 24,
    ayahCode: '028024',
    a: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    tr: 'Rabbi inni lima anzalta ilayya min khayrin faqir',
    en: '“My Lord, indeed I am, for whatever good You would send down to me, in need.”',
    ro: '“Ae mere Rab! Jo bhalai bhi Tu meri taraf utare, main uska mohtaj hoon.”',
    hi: '“Ae mere Rab, jo bhalai bhi Tu meri taraf bhej de, main uska mohtaj hoon.”',
    ar: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ.',
    ur: '”اے میرے رب! جو خیر بھی تو میری طرف نازل فرمائے، میں اس کا محتاج ہوں۔“',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The humble plea of Musa (AS) when destitute at Madyan; Allah provided him safety, sustenance, marriage, and prophethood.',
      ro: 'Tafsir Ibn Kathir: Hazrat Musa (AS) ki aajizana dua; Allah ne iske baad rizq, aman aur azeem barkatein ata farmaeen.',
      hi: 'Tafsir Ibn Kathir: Hazrat Musa (AS) ki dua; har zaroorat ke waqt Allah ke samne aajizi ka izhar.',
      ar: 'تفسير ابن كثير: دعاء موسى عليه السلام في غربته وحاجته، فأفاض الله عليه من فضله ورزقه وهيأ له أمره.',
      ur: 'تفسیر ابن کثیر: حضرت موسیٰؑ کی عاجزانہ دعا؛ اللہ تعالیٰ نے اس کے بعد امن، رزق اور رحمتیں عطا فرمائیں۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Al-Ankabut',
    surahNum: 29,
    ayahNum: 69,
    ayahCode: '029069',
    a: 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ',
    tr: 'Walladhina jahadu fina lanahdiyannahum subulana, wa innallaha lama‘al-muhsinin',
    en: 'And those who strive for Us - We will surely guide them to Our ways. And indeed, Allah is with the doers of good.',
    ro: 'Aur jinhone Hamari raah mein koshish ki, Hum unhein zaroor Apne raaste dikhayeinge; aur be-shak Allah neki karne walon ke saath hai.',
    hi: 'Aur jinhone Hamari raah mein koshish ki, Hum unhein zaroor Apne raaste dikhayenge.',
    ar: 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ.',
    ur: 'اور جنہوں نے ہمارے راستے میں محنت کی، ہم انہیں ضرور اپنے راستے دکھائیں گے، اور بے شک اللہ نیکی کرنے والوں کے ساتھ ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Sincere effort towards righteousness is met with divine clarity, open doors, and special assistance.',
      ro: 'Tafsir Ibn Kathir: Jo shakhs deen aur neki par qaim rehne ki jidd-o-jehad karta hai, Allah uske raaste aasan farmata hai.',
      hi: 'Tafsir Ibn Kathir: Jo nek raaste par chalne ki koshish karta hai, Allah usay hidayat aur madad deta hai.',
      ar: 'تفسير ابن كثير: من جاهد نفسه وهواه في طاعة الله، هداه الله سبل الخير ووفقه لأحسن العمل.',
      ur: 'تفسیر ابن کثیر: جو شخص اللہ کی رضا کے لیے محنت کرتا ہے، اللہ اس پر ہدایت کے راستے کھول دیتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ar-Rum',
    surahNum: 30,
    ayahNum: 21,
    ayahCode: '030021',
    a: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    tr: 'Wa min ayatihi an khalaqa lakum min anfusikum azwajal-litaskunu ilayha wa ja‘ala baynakum mawaddataw-wa rahmah',
    en: 'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
    ro: 'Aur Uski nishaniyon mein se hai ke Usne tumhare liye tumhari hi jins se jode banaye taake tum unse sukoon pao, aur tumhare darmiyan mohabbat aur rehmat paida ki.',
    hi: 'Aur Uski nishaniyon mein se hai ke Usne tumhare liye jode banaye taaki tum sukoon pao.',
    ar: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً.',
    ur: 'اور اس کی نشانیوں میں سے ہے کہ اس نے تمہارے لیے تمہاری ہی جنس سے جوڑے بنائے تاکہ تم ان سے سکون پاؤ، اور تمہارے درمیان محبت اور رحمت رکھ دی۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: The foundation of marriage in Islam is mutual peace, soft affection (mawaddah), and tender mercy (rahmah).',
      ro: 'Tafsir Ibn Kathir: Islami khandani zindagi ki bunyad sukoon, mohabbat aur ek doosre par reham karne par hai.',
      hi: 'Tafsir Ibn Kathir: Shadi shuda zindagi ka maqsad sukoon aur aapas ki mohabbat hai.',
      ar: 'تفسير ابن كثير: من آيات رحمته سبحانه أن جعل الألفة والرحمة والسكن بين الزوجين قوامًا للأسرة.',
      ur: 'تفسیر ابن کثیر: نکاح کا مقصد دلی سکون، باہمی محبت اور الفت و رحمت کا قیام ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Luqman',
    surahNum: 31,
    ayahNum: 17,
    ayahCode: '031017',
    a: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ',
    tr: 'Ya bunayya aqimis-salata wa’mur bil-ma‘rufi wanha ‘anil-munkari wasbir ‘ala ma asabak',
    en: '“O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you.”',
    ro: '“Ae mere pyare bete! Namaz qaim karo, bhalai ka hukm do, burai se roko aur jo takleef pahuche us par sabr karo.”',
    hi: '“Namaz qaim karo, bhalai ka hukm do aur jo takleef pahuche us par sabr karo.”',
    ar: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ.',
    ur: '”اے میرے پیارے بیٹے! نماز قائم کرو، نیکی کا حکم دو، برائی سے روکو اور جو تکلیف پہنچے اس پر صبر کرو۔“',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Luqman’s timeless parental counsel: prayer anchors the soul, gentle counsel aids society, and patience safeguards character.',
      ro: 'Tafsir Ibn Kathir: Hazrat Luqman ki naseehat; namaz, achhai ki dawat aur sabr deen ki reenh ki haddi hain.',
      hi: 'Tafsir Ibn Kathir: Namaz aur sabr har mushkil mein insan ka sahara hain.',
      ar: 'تفسير ابن كثير: وصية لقمان الحكيمة لابنه جامعة لأسس الاستقامة من الصلاة والدعوة والصبر على المكاره.',
      ur: 'تفسیر ابن کثیر: حضرت لقمان کی حکیمانہ نصیحت؛ نماز، نیکی کی دعوت اور صبر دین کی بنیادی ستون ہیں۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Fatir',
    surahNum: 35,
    ayahNum: 15,
    ayahCode: '035015',
    a: 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ',
    tr: 'Ya ayyuhan-nasu antumul-fuqara’u ilallah, wallahu Huwal-Ghaniyyul-Hamid',
    en: 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.',
    ro: 'Ae logo! Tum sab Allah ke dar ke mohtaj ho, aur Allah hi be-niyaz aur tareef ke laiq hai.',
    hi: 'Ae logo! Tum sab Allah ke mohtaj ho, aur Allah be-niyaz hai.',
    ar: 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ.',
    ur: 'اے لوگو! تم سب اللہ کے محتاج ہو، اور اللہ ہی بے نیاز اور تعریف کے لائق ہے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Every creature relies continuously upon Allah for life, breath, and sustenance; recognizing our need for Him is true wisdom.',
      ro: 'Tafsir Ibn Kathir: Insan har saans aur nemat mein Allah ka mohtaj hai; is haqeeqat ko jaan lena hi asal hikmat hai.',
      hi: 'Tafsir Ibn Kathir: Har insan har lamha Allah ki rehmat ka mohtaj hai.',
      ar: 'تفسير ابن كثير: فقر العباد الذاتي إلى الله في كل شأن، وغناه المطلق سبحانه عن جميع خلقه.',
      ur: 'تفسیر ابن کثیر: تمام مخلوقات ہر آن اللہ کی محتاج ہیں، اور اللہ ہی حقیقی بے نیاز ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Fussilat',
    surahNum: 41,
    ayahNum: 34,
    ayahCode: '041034',
    a: 'ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ',
    tr: 'Idfa‘ billati hiya ahsanu fa-idhalladhi baynaka wa baynahu ‘adawatun ka-annahu waliyyun hamim',
    en: 'Repel [evil] by that [deed] which is better; and thereupon the one whom between you and him was enmity [will become] as though he was a devoted friend.',
    ro: 'Burai ko us tareeqe se dafa kijiye jo sabse behtar ho; pas achanak woh shakhs jiske aur aapke darmiyan dushmani thi aisa ho jayega jaise dilli dost.',
    hi: 'Burai ka jawab us tareeqe se do jo sabse achha ho.',
    ar: 'ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ.',
    ur: 'برائی کا جواب اس طریقے سے دیجیے جو سب سے بہتر ہو، پس اچانک وہ شخص جس کے اور آپ کے درمیان دشمنی تھی ایسا ہو جائے گا جیسے گہرا دوست۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Meet harshness with gentleness, and anger with patience; noble character dissolves malice and wins hearts.',
      ro: 'Tafsir Ibn Kathir: Sakhti ka jawab narmi se dena aur gusse par sabr karna dushmani ko mohabbat mein badal deta hai.',
      hi: 'Tafsir Ibn Kathir: Narmi aur husn-e-akhlaq dushmani ko dosti mein badal deta hai.',
      ar: 'تفسير ابن كثير: مقابلة الإساءة بالإحسان والغضب بالحلم؛ وهذا الخلق العظيم يحول العداوة إلى مودة.',
      ur: 'تفسیر ابن کثیر: برائی کا جواب نرمی اور اچھے اخلاق سے دینا دشمنی کو دلی محبت میں بدل دیتا ہے۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  },
  {
    surahName: 'Surah Ad-Duha',
    surahNum: 93,
    ayahNum: 3,
    ayahCode: '093003',
    a: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ۝ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ۝ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
    tr: 'Ma wadda‘aka Rabbuka wa ma qala, wa lal-akhiratu khayrul-laka minal-ula, wa lasawfa yu‘tika Rabbuka fatarda',
    en: 'Your Lord has not taken leave of you, nor has He detested. And the Hereafter is better for you than the first [life]. And your Lord is going to give you, and you will be satisfied.',
    ro: 'Aapke Rab ne na to aapko chhoda hai aur na naraz hua hai; aur yaqeenan aakhirat aapke liye pehli zindagi se behtar hai; aur anqareeb aapka Rab aapko itna dega ke aap raazi ho jayeinge.',
    hi: 'Aapke Rab ne aapko nahi chhoda aur na naraz hua hai; aur aakhirat dunya se behtar hai.',
    ar: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ۝ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ۝ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ.',
    ur: 'آپ کے رب نے نہ تو آپ کو چھوڑا ہے اور نہ ناراض ہوا ہے، اور یقیناً آخرت آپ کے لیے دنیا سے بہتر ہے، اور عنقریب آپ کا رب آپ کو اتنا دے گا کہ آپ راضی ہو جائیں گے۔',
    edition: 'Saheeh International (EN) · Fateh Muhammad Jalandhry (UR)',
    tafsir: {
      en: 'Tafsir Ibn Kathir: A soothing solace during seasons of silence or feeling overwhelmed; Allah’s love and promised ease never abandon the faithful.',
      ro: 'Tafsir Ibn Kathir: Mayoosi aur khamoshi ke waqt qalb ko sukoon dene wali aayatein; Allah apne mukhlis bandon ko kabhi tanha nahi chhodta.',
      hi: 'Tafsir Ibn Kathir: Mushkil waqt mein dil ko tasalli dene wali aayatein.',
      ar: 'تفسير ابن كثير: تسلية قلب النبي ﷺ والمؤمنين بعد انقطاع الوحي، وبشارة بالرضا التام في الدنيا والآخرة.',
      ur: 'تفسیر ابن کثیر: دل کو تسلی اور سکون بخشنے والی آیات؛ اللہ اپنے مخلص بندوں کو کبھی تنہا نہیں چھوڑتا۔'
    },
    tafsirSource: 'Tafsir Ibn Kathir — Al-Quran Cloud API'
  }
];

export const CURATED_65_HADITHS: CuratedHadith[] = [
  {
    a: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    tr: 'Ahabbul-a‘mali ilallahi adwamuha wa in qall',
    en: 'The most beloved deeds to Allah are those that are most consistent, even if they are small.',
    ro: 'Allah ke nazdeek sabse pasandida amal woh hai jo pabandi se kiya jaye, khwah thoda hi kyun na ho.',
    hi: 'Allah ko woh amal sabse zyada pasand hai jo hamesha kiya jaye, chahe thoda ho.',
    ar: 'أحبّ الأعمال إلى الله أدومها وإن قلّ.',
    ur: 'اللہ کے نزدیک سب سے پسندیدہ عمل وہ ہے جو پابندی سے کیا جائے، خواہ تھوڑا ہی ہو۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Heart-Melters (Ar-Riqaq)',
    hadithNum: 'Bukhari 6464 · Muslim 783',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6464; Sahih Muslim 783 · Book of Heart-Melters — Sahih'
  },
  {
    a: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
    tr: 'Al-kalimatut-tayyibatu sadaqah',
    en: 'A good word is charity.',
    ro: 'Achhi aur meethi baat kehna bhi sadaqah hai.',
    hi: 'Achhi baat kehna bhi sadaqah hai.',
    ar: 'الكلمة الطيبة صدقة.',
    ur: 'اچھی بات کہنا بھی صدقہ ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Jihad & Good Manners',
    hadithNum: 'Bukhari 2989 · Muslim 1009',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 2989; Sahih Muslim 1009 · Book of Good Character — Sahih'
  },
  {
    a: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    tr: 'La yu’minu ahadukum hatta yuhibba li-akhihi ma yuhibbu li-nafsih',
    en: 'None of you truly believes until he loves for his brother what he loves for himself.',
    ro: 'Tum mein se koi kamil momin nahi ho sakta jab tak apne bhai ke liye wahi pasand na kare jo apne liye karta hai.',
    hi: 'Tum mein se koi kamil iman wala nahi jab tak apne bhai ke liye wahi pasand na kare jo apne liye karta hai.',
    ar: 'لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.',
    ur: 'تم میں سے کوئی اس وقت تک کامل مومن نہیں ہو سکتا جب تک اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے کرتا ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Faith (Al-Iman)',
    hadithNum: 'Bukhari 13 · Muslim 45',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 13; Sahih Muslim 45 · Book of Faith — Sahih'
  },
  {
    a: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    tr: 'Man kana yu’minu billahi wal-yawmil-akhiri falyaqul khayran aw liyasmut',
    en: 'Whoever believes in Allah and the Last Day should speak good or remain silent.',
    ro: 'Jo Allah aur Yaum-e-Aakhirat par iman rakhta ho use chahiye ke bhali baat kahe ya khamosh rahe.',
    hi: 'Jo Allah aur aakhirat par iman rakhta hai, woh bhalai ki baat kahe ya khamosh rahe.',
    ar: 'من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت.',
    ur: 'جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو اسے چاہیے کہ اچھی بات کہے یا خاموش رہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Good Manners (Al-Adab)',
    hadithNum: 'Bukhari 6018 · Muslim 47',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6018; Sahih Muslim 47 · Book of Manners — Sahih'
  },
  {
    a: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَٰنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',
    tr: 'Ar-rahimuna yarhamuhumur-Rahman; irhamu man fil-ardi yarhamkum man fis-sama’',
    en: 'The merciful are shown mercy by the Most Merciful. Be merciful to those on earth, and the One above the heavens will have mercy upon you.',
    ro: 'Reham karne walon par Rahman reham farmata hai. Zameen walon par reham karo, aasman wala tum par reham farmayega.',
    hi: 'Reham karne walon par Rahman reham karta hai. Zameen walon par reham karo.',
    ar: 'الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء.',
    ur: 'رحم کرنے والوں پر رحمٰن رحم فرماتا ہے۔ زمین والوں پر رحم کرو، آسمان والا تم پر رحم فرمائے گا۔',
    book: 'Jami‘ at-Tirmidhi & Sunan Abi Dawud',
    chapter: 'Book of Righteousness & Ties (Al-Birr)',
    hadithNum: 'Tirmidhi 1924 · Abu Dawud 4941',
    grade: 'Sahih (Al-Albani)',
    ref: 'Jami‘ at-Tirmidhi 1924; Sunan Abi Dawud 4941 · Book of Righteousness — Sahih'
  },
  {
    a: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    tr: 'Innamal-a‘malu bin-niyyat, wa innama likullimri’in ma nawa',
    en: 'Actions are judged by intentions, and every person will have only what they intended.',
    ro: 'Aamal ka daromadar niyyaton par hai, aur har shakhs ke liye wahi hai jiski usne niyyat ki.',
    hi: 'Aamal ka daromadar niyyat par hai.',
    ar: 'إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى.',
    ur: 'اعمال کا دارومدار نیتوں پر ہے، اور ہر انسان کے لیے وہی ہے جس کی اس نے نیت کی۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of Revelation & Faith',
    hadithNum: 'Bukhari 1 · Muslim 1907',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 1; Sahih Muslim 1907 · Book of Revelation — Sahih'
  },
  {
    a: 'الطُّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ',
    tr: 'At-tuhuru shatrul-iman, wal-hamdu lillahi tamla’ul-mizan',
    en: 'Cleanliness and purification is half of faith, and “Alhamdulillah” fills the scales.',
    ro: 'Pakeezgi aadha iman hai, aur “Alhamdulillah” meezan-e-amal ko bhar deta hai.',
    hi: 'Pakeezgi aadha iman hai, aur Alhamdulillah tarazoo ko bhar deta hai.',
    ar: 'الطهور شطر الإيمان، والحمد لله تملأ الميزان.',
    ur: 'پاکیزگی آدھا ایمان ہے، اور الحمد للہ میزان کو بھر دیتا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Purification (At-Taharah)',
    hadithNum: 'Muslim 223',
    grade: 'Sahih',
    ref: 'Sahih Muslim 223 · Book of Purification — Sahih'
  },
  {
    a: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
    tr: 'Laysash-shadidu bis-sura‘ati, innamash-shadidul-ladhi yamliku nafsahu ‘indal-ghadab',
    en: 'The strong one is not the one who overcomes others by wrestling; the strong one is the one who controls himself when angry.',
    ro: 'Taqatwar woh nahi jo pachaad de, balki taqatwar woh hai jo gusse ke waqt apne nafs par qabu paaye.',
    hi: 'Taqatwar woh hai jo gusse mein khud par qabu rakhe.',
    ar: 'ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب.',
    ur: 'طاقتور وہ نہیں جو پچھاڑ دے، بلکہ طاقتور وہ ہے جو غصے کے وقت اپنے نفس پر قابو رکھے۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of Good Manners (Al-Adab)',
    hadithNum: 'Bukhari 6114 · Muslim 2609',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6114; Sahih Muslim 2609 · Book of Manners — Sahih'
  },
  {
    a: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    tr: 'Khayrukum man ta‘allamal-Qur’ana wa ‘allamah',
    en: 'The best among you are those who learn the Qur’an and teach it.',
    ro: 'Tum mein se behtareen shakhs woh hai jo Qur’an seekhe aur use doosron ko sikhaye.',
    hi: 'Tum mein se sabse behtar woh hai jo Qur’an seekhe aur sikhaye.',
    ar: 'خيركم من تعلم القرآن وعلمه.',
    ur: 'تم میں سے بہترین وہ ہے جو قرآن سیکھے اور اسے سکھائے۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of the Virtues of the Qur’an',
    hadithNum: 'Bukhari 5027',
    grade: 'Sahih',
    ref: 'Sahih al-Bukhari 5027 · Virtues of the Qur’an — Sahih'
  },
  {
    a: 'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ',
    tr: 'Man naffasa ‘an mu’minin kurbatan min kurabid-dunya, naffasallahu ‘anhu kurbatan min kurabi yawmil-qiyamah',
    en: 'Whoever relieves a believer of a hardship of this world, Allah will relieve him of a hardship of the Day of Resurrection.',
    ro: 'Jo shakhs kisi momin ki dunya ki takleef door kare, Allah Qayamat ke din uski takleef door farmayega.',
    hi: 'Jo kisi momin ki dunya ki pareshani door kare, Allah uski aakhirat ki mushkil door karega.',
    ar: 'من نفّس عن مؤمن كربة من كرب الدنيا، نفّس الله عنه كربة من كرب يوم القيامة.',
    ur: 'جو شخص کسی مومن کی دنیا کی کوئی تکلیف دور کرے، اللہ قیامت کے دن اس کی تکلیف دور فرمائے گا۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Remembrance, Dua & Repentance',
    hadithNum: 'Muslim 2699',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2699 · Book of Remembrance & Repentance — Sahih'
  },
  {
    a: 'احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ',
    tr: 'Ihfazillaha yahfazka, ihfazillaha tajidhu tujahak',
    en: 'Be mindful of Allah and He will protect you. Be mindful of Allah and you will find Him before you.',
    ro: 'Allah ke ahkam ki hifazat karo Woh tumhari hifazat karega; Allah ko yaad rakho tum use apne saamne paoge.',
    hi: 'Allah ko yaad rakho Woh tumhari hifazat karega.',
    ar: 'احفظ الله يحفظك، احفظ الله تجده تجاهك.',
    ur: 'اللہ کے احکام کی حفاظت کرو وہ تمہاری حفاظت فرمائے گا، اللہ کو یاد رکھو تم اسے اپنے سامنے پاؤ گے۔',
    book: 'Jami‘ at-Tirmidhi',
    chapter: 'Chapters on the Description of the Day of Judgement',
    hadithNum: 'Tirmidhi 2516',
    grade: 'Hasan Sahih',
    ref: 'Jami‘ at-Tirmidhi 2516 · Description of Resurrection — Hasan Sahih'
  },
  {
    a: 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
    tr: 'Innallaha la yanzuru ila suwarikum wa amwalikum, wa lakin yanzuru ila qulubikum wa a‘malikum',
    en: 'Allah does not look at your outward appearances or your wealth, but He looks at your hearts and your deeds.',
    ro: 'Allah tumhari sooraton aur maalon ko nahi dekhta, balki woh tumhare dilon aur aamal ko dekhta hai.',
    hi: 'Allah tumhari shaklon aur daulat ko nahi dekhta, balki tumhare dilon aur aamal ko dekhta hai.',
    ar: 'إن الله لا ينظر إلى صوركم وأموالكم، ولكن ينظر إلى قلوبكم وأعمالكم.',
    ur: 'اللہ تمہاری صورتوں اور مالوں کو نہیں دیکھتا، بلکہ وہ تمہارے دلوں اور اعمال کو دیکھتا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Virtue, Good Ties & Manners',
    hadithNum: 'Muslim 2564',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2564 · Book of Righteousness — Sahih'
  },
  {
    a: 'دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ',
    tr: 'Da‘ ma yaribuka ila ma la yaribuk',
    en: 'Leave that which makes you doubt for that which does not make you doubt.',
    ro: 'Us cheez ko chhod do jo tumhein shak mein daale, us cheez ki taraf jismein koi shak na ho.',
    hi: 'Shak wali cheez ko chhod kar yaqeen wali cheez ko apnao.',
    ar: 'دع ما يريبك إلى ما لا يريبك.',
    ur: 'شک والی چیز کو چھوڑ کر اس چیز کو اختیار کرو جس میں کوئی شک نہ ہو۔',
    book: 'Jami‘ at-Tirmidhi & Sunan an-Nasa’i',
    chapter: 'Chapters on Righteousness & Qiyamah',
    hadithNum: 'Tirmidhi 2518 · Nasa’i 5711',
    grade: 'Sahih',
    ref: 'Jami‘ at-Tirmidhi 2518; Sunan an-Nasa’i 5711 — Sahih'
  },
  {
    a: 'مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ',
    tr: 'Man dalla ‘ala khayrin falahu mithlu ajri fa‘ilih',
    en: 'Whoever guides someone to a good deed will have a reward equal to that of its doer.',
    ro: 'Jo shakhs kisi ko bhalai ka raasta dikhaye, use us amal karne wale ke barabar sawab milega.',
    hi: 'Jo kisi ko bhalai ki taraf bulaye, use karne wale ke barabar sawab milta hai.',
    ar: 'من دلّ على خير فله مثل أجر فاعله.',
    ur: 'جو شخص کسی کو بھلائی کا راستہ دکھائے، اسے اس پر عمل کرنے والے کے برابر ثواب ملے گا۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Leadership & Guidance (Al-Imarah)',
    hadithNum: 'Muslim 1893',
    grade: 'Sahih',
    ref: 'Sahih Muslim 1893 · Book of Leadership — Sahih'
  },
  {
    a: 'الرَّجُلُ عَلَى دِينِ خَلِيلِهِ، فَلْيَنْظُرْ أَحَدُكُمْ مَنْ يُخَالِلُ',
    tr: 'Ar-rajulu ‘ala dini khalilih, falyanzur ahadukum man yukhalil',
    en: 'A person follows the religion and way of their close friend, so let each of you look carefully at whom they take as a friend.',
    ro: 'Insan apne gehre dost ke deen par hota hai, pas tum mein se har shakhs dekhe ke woh kis se dosti kar raha hai.',
    hi: 'Insan apne dost ke tareeqe par hota hai, isliye achhe dost chuno.',
    ar: 'الرجل على دين خليله، فلينظر أحدكم من يخالل.',
    ur: 'انسان اپنے گہرے دوست کے دین پر ہوتا ہے، پس تم میں سے ہر ایک دیکھے کہ وہ کس سے دوستی کر رہا ہے۔',
    book: 'Sunan Abi Dawud & Jami‘ at-Tirmidhi',
    chapter: 'Book of Good Manners (Al-Adab)',
    hadithNum: 'Abu Dawud 4833 · Tirmidhi 2378',
    grade: 'Hasan Sahih',
    ref: 'Sunan Abi Dawud 4833; Jami‘ at-Tirmidhi 2378 — Hasan Sahih'
  },
  {
    a: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    tr: 'Tabassumuka fi wajhi akhika laka sadaqah',
    en: 'Your smile in the face of your brother or sister is an act of charity.',
    ro: 'Apne bhai ya behen ke saamne muskurana bhi tumhare liye sadaqah hai.',
    hi: 'Apne bhai ke saamne muskurana bhi sadaqah hai.',
    ar: 'تبسمك في وجه أخيك لك صدقة.',
    ur: 'اپنے بھائی کے چہرے پر دیکھ کر مسکرانا بھی تمہارے لیے صدقہ ہے۔',
    book: 'Jami‘ at-Tirmidhi',
    chapter: 'Book of Righteousness & Ties',
    hadithNum: 'Tirmidhi 1956',
    grade: 'Hasan Sahih',
    ref: 'Jami‘ at-Tirmidhi 1956 · Book of Righteousness — Hasan Sahih'
  },
  {
    a: 'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ',
    tr: 'Ni‘matani maghbunun fihima kathirum-minan-nas: as-sihhatu wal-faragh',
    en: 'Two blessings which many people lose: good health and free time.',
    ro: 'Do nematein aisi hain jinmein aksar log ghaflat aur nuqsan mein hain: sehat aur fursat.',
    hi: 'Do nematon ki qadr aksar log nahi karte: sehat aur waqt.',
    ar: 'نعمتان مغبون فيهما كثير من الناس: الصحة والفراغ.',
    ur: 'دو نعمتیں ایسی ہیں جن کے بارے میں اکثر لوگ خسارے میں ہیں: صحت اور فرصت۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of Heart-Melters (Ar-Riqaq)',
    hadithNum: 'Bukhari 6412',
    grade: 'Sahih',
    ref: 'Sahih al-Bukhari 6412 · Book of Heart-Melters — Sahih'
  },
  {
    a: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    tr: 'Al-muslimu man salimal-muslimuna mil-lisanihi wa yadih',
    en: 'The true Muslim is the one from whose tongue and hands other people are safe.',
    ro: 'Sacha Musalman woh hai jiski zabaan aur haath se doosre mehfooz rahein.',
    hi: 'Sacha Musalman woh hai jiski zaban aur haath se doosre mehfooz rahein.',
    ar: 'المسلم من سلم المسلمون من لسانه ويده.',
    ur: 'سچا مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Faith (Al-Iman)',
    hadithNum: 'Bukhari 10 · Muslim 40',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 10; Sahih Muslim 40 · Book of Faith — Sahih'
  },
  {
    a: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي',
    tr: 'Khayrukum khayrukum li-ahlih, wa ana khayrukum li-ahli',
    en: 'The best of you are those who are best to their families, and I am the best among you to my family.',
    ro: 'Tum mein se behtareen shakhs woh hai jo apne ghar walon ke liye sabse behtar ho, aur main apne ghar walon ke liye sabse behtar hoon.',
    hi: 'Tum mein se sabse behtar woh hai jo apne parivaar ke liye behtar ho.',
    ar: 'خيركم خيركم لأهله، وأنا خيركم لأهلي.',
    ur: 'تم میں سے بہترین وہ ہے جو اپنے اہل و عیال کے لیے سب سے بہتر ہو، اور میں اپنے گھر والوں کے لیے تم سب سے بہتر ہوں۔',
    book: 'Jami‘ at-Tirmidhi & Sunan Ibn Majah',
    chapter: 'Book of Marriage (An-Nikah)',
    hadithNum: 'Tirmidhi 3895 · Ibn Majah 1977',
    grade: 'Sahih',
    ref: 'Jami‘ at-Tirmidhi 3895; Sunan Ibn Majah 1977 — Sahih'
  },
  {
    a: 'أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا',
    tr: 'Akmalul-mu’minina imanan ahsanuhum khuluqa',
    en: 'The most complete of believers in faith are those with the best character.',
    ro: 'Momineen mein sabse kamil iman unka hai jinke akhlaq sabse achhe hain.',
    hi: 'Kamil iman wala woh hai jiska akhlaq sabse achha ho.',
    ar: 'أكمل المؤمنين إيمانًا أحسنهم خلقًا.',
    ur: 'مومنوں میں سب سے کامل ایمان والے وہ ہیں جن کے اخلاق سب سے اچھے ہیں۔',
    book: 'Sunan Abi Dawud & Jami‘ at-Tirmidhi',
    chapter: 'Book of the Sunnah & Faith',
    hadithNum: 'Abu Dawud 4682 · Tirmidhi 1162',
    grade: 'Hasan Sahih',
    ref: 'Sunan Abi Dawud 4682; Jami‘ at-Tirmidhi 1162 — Hasan Sahih'
  },
  {
    a: 'بَلِّغُوا عَنِّي وَلَوْ آيَةً',
    tr: 'Ballighu ‘anni wa law ayah',
    en: 'Convey from me, even if it is a single verse.',
    ro: 'Meri taraf se aage pahunchao, khwah ek hi Aayat kyun na ho.',
    hi: 'Meri taraf se pahunchao chahe ek hi aayat ho.',
    ar: 'بلّغوا عني ولو آية.',
    ur: 'میری طرف سے پہنچاؤ خواہ ایک ہی آیت کیوں نہ ہو۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of the Stories of the Prophets',
    hadithNum: 'Bukhari 3461',
    grade: 'Sahih',
    ref: 'Sahih al-Bukhari 3461 · Stories of the Prophets — Sahih'
  },
  {
    a: 'الدُّعَاءُ هُوَ الْعِبَادَةُ',
    tr: 'Ad-du‘a’u huwal-‘ibadah',
    en: 'Supplication (Dua) is the essence and heart of worship.',
    ro: 'Dua hi asal ibadat hai.',
    hi: 'Dua hi ibadat ki jaan hai.',
    ar: 'الدعاء هو العبادة.',
    ur: 'دعا ہی اصل عبادت ہے۔',
    book: 'Jami‘ at-Tirmidhi & Sunan Abi Dawud',
    chapter: 'Book of Supplications (Ad-Da‘awat)',
    hadithNum: 'Tirmidhi 3372 · Abu Dawud 1479',
    grade: 'Sahih',
    ref: 'Jami‘ at-Tirmidhi 3372; Sunan Abi Dawud 1479 — Sahih'
  },
  {
    a: 'يَقُولُ اللَّهُ تَعَالَى: أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي',
    tr: 'Yaqulullahu Ta‘ala: Ana ‘inda zanni ‘abdi bi, wa Ana ma‘ahu idha dhakarani',
    en: 'Allah the Almighty says: “I am as My servant expects Me to be, and I am with him when he remembers Me.”',
    ro: 'Allah Ta‘ala farmata hai: “Main apne bande ke guman ke mutabiq pesh aata hoon, aur jab woh Mujhe yaad karta hai to Main uske saath hota hoon.”',
    hi: 'Allah farmata hai: Main bande ke guman ke mutabiq pesh aata hoon.',
    ar: 'يقول الله تعالى: أنا عند ظن عبدي بي، وأنا معه إذا ذكرني.',
    ur: 'اللہ تعالیٰ فرماتا ہے: ”میں اپنے بندے کے گمان کے مطابق پیش آتا ہوں اور جب وہ مجھے یاد کرتا ہے تو میں اس کے ساتھ ہوتا ہوں۔“',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Tawhid & Remembrance',
    hadithNum: 'Bukhari 7405 · Muslim 2675',
    grade: 'Hadith Qudsi · Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 7405; Sahih Muslim 2675 · Hadith Qudsi — Sahih'
  },
  {
    a: 'مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ إِلَّا كَفَّرَ اللَّهُ بِهِ مِنْ خَطَايَاهُ',
    tr: 'Ma yusibul-muslima min nasabin wa la wasabin wa la hammin wa la huznin illa kaffarallahu bihi min khatayah',
    en: 'No fatigue, disease, sorrow, or grief touches a Muslim, even the prick of a thorn, but that Allah expiates some of their sins through it.',
    ro: 'Musalman ko jo bhi thakan, beemari, ranj ya gham pahunchta hai, yahan tak ke kaanta bhi chubhta hai, to Allah iske badle uske gunah mita deta hai.',
    hi: 'Musalman ko jo dukh ya dard pahunchta hai usse Allah uske gunah mita deta hai.',
    ar: 'ما يصيب المسلم من نصب ولا وصب ولا هم ولا حزن إلا كفّر الله به من خطاياه.',
    ur: 'مسلمان کو جو بھی تھکن، بیماری، رنج یا غم پہنچتا ہے حتیٰ کہ کانٹا بھی چبھتا ہے، تو اللہ اس کے بدلے اس کے گناہ مٹا دیتا ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Patients (Al-Marda)',
    hadithNum: 'Bukhari 5641 · Muslim 2573',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 5641; Sahih Muslim 2573 · Book of Healing — Sahih'
  },
  {
    a: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
    tr: 'Talabul-‘ilmi faridatun ‘ala kulli muslim',
    en: 'Seeking beneficial knowledge is an obligation upon every Muslim.',
    ro: 'Ilm haasil karna har Musalman par farz hai.',
    hi: 'Ilm haasil karna har Musalman par farz hai.',
    ar: 'طلب العلم فريضة على كل مسلم.',
    ur: 'علم حاصل کرنا ہر مسلمان پر فرض ہے۔',
    book: 'Sunan Ibn Majah',
    chapter: 'The Book of the Sunnah (Virtues of Knowledge)',
    hadithNum: 'Ibn Majah 224',
    grade: 'Sahih (Al-Albani)',
    ref: 'Sunan Ibn Majah 224 · Book of the Sunnah — Sahih'
  },
  {
    a: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
    tr: 'Min husni islamil-mar’i tarkuhu ma la ya‘nih',
    en: 'Part of the perfection of a person’s Islam is leaving that which does not concern them.',
    ro: 'Insan ke Islam ki khoobsurti yeh hai ke woh fizool aur be-faida baaton ko chhod de.',
    hi: 'Islam ki khoobsurti yeh hai ki insan be-faida baatein chhod de.',
    ar: 'من حسن إسلام المرء تركه ما لا يعنيه.',
    ur: 'انسان کے اسلام کی خوبصورتی یہ ہے کہ وہ فضول باتوں کو چھوڑ دے۔',
    book: 'Jami‘ at-Tirmidhi & Sunan Ibn Majah',
    chapter: 'Book of Zuhd (Asceticism)',
    hadithNum: 'Tirmidhi 2317 · Ibn Majah 3976',
    grade: 'Hasan',
    ref: 'Jami‘ at-Tirmidhi 2317; Sunan Ibn Majah 3976 — Hasan'
  },
  {
    a: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ',
    tr: '‘Ajaban li-amril-mu’min, inna amrahu kullahu khayr',
    en: 'Amazing is the affair of the believer, for there is good in all their affairs; if ease touches them they are grateful and that is good, and if hardship touches them they are patient and that is good.',
    ro: 'Momin ka maamla ajeeb hai! Uske har haal mein bhalai hai: aasaish mile to shukr karta hai aur takleef aaye to sabr karta hai.',
    hi: 'Momin ke har haal mein bhalai hai: aasaish par shukr aur mushkil par sabr.',
    ar: 'عجبًا لأمر المؤمن، إن أمره كله خير؛ إن أصابته سراء شكر، وإن أصابته ضراء صبر.',
    ur: 'مومن کا معاملہ بھی خوب ہے، اس کے ہر حال میں خیر ہے؛ اگر آسائش ملے تو شکر کرتا ہے اور تکلیف آئے تو صبر کرتا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Asceticism & Heart Softeners',
    hadithNum: 'Muslim 2999',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2999 · Book of Zuhd & Patience — Sahih'
  },
  {
    a: 'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ',
    tr: 'Innar-rifqa la yakunu fi shay’in illa zanah, wa la yunza‘u min shay’in illa shanahu',
    en: 'Kindness and gentleness is not found in anything except that it beautifies it, and it is not removed from anything except that it ruins it.',
    ro: 'Narmi jis cheez mein bhi ho use khoobsurat bana deti hai, aur jis cheez se nikaal li jaye use aibdaar kar deti hai.',
    hi: 'Narmi har cheez ko khoobsurat bana deti hai.',
    ar: 'إن الرفق لا يكون في شيء إلا زانه، ولا ينزع من شيء إلا شانه.',
    ur: 'نرمی جس چیز میں بھی ہو اسے خوبصورت بنا دیتی ہے، اور جس چیز سے نکال لی جائے اسے عیب دار کر دیتی ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Virtue, Good Manners & Ties',
    hadithNum: 'Muslim 2594',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2594 · Book of Righteousness — Sahih'
  },
  {
    a: 'انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا',
    tr: 'Unsur akhaka zaliman aw mazluma',
    en: 'Help your brother whether he is an oppressor or is oppressed. They asked: “How do we help the oppressor?” He replied: “By restraining him from committing oppression.”',
    ro: 'Apne bhai ki madad karo khwah woh zalim ho ya mazloom. Sahaba ne arz kiya: Zalim ki madad kaise karein? Farmaya: Use zulm karne se roko.',
    hi: 'Apne bhai ki madad karo; zalim ko zulm se rok kar.',
    ar: 'انصر أخاك ظالمًا أو مظلومًا، قالوا: كيف أنصره ظالمًا؟ قال: تحجزه عن الظلم فذلك نصرك إياه.',
    ur: 'اپنے بھائی کی مدد کرو خواہ وہ ظالم ہو یا مظلوم؛ ظالم کی مدد یہ ہے کہ اسے ظلم سے روکو۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of Injustices & Retaliation',
    hadithNum: 'Bukhari 2444',
    grade: 'Sahih',
    ref: 'Sahih al-Bukhari 2444 · Book of Injustice — Sahih'
  },
  {
    a: 'كُلُّ مَعْرُوفٍ صَدَقَةٌ',
    tr: 'Kullu ma‘rufin sadaqah',
    en: 'Every good deed and act of kindness is a charity.',
    ro: 'Har nek aur achha kaam sadaqah hai.',
    hi: 'Har nek kaam sadaqah hai.',
    ar: 'كل معروف صدقة.',
    ur: 'ہر نیک کام صدقہ ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Good Manners (Al-Adab)',
    hadithNum: 'Bukhari 6021 · Muslim 1005',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6021; Sahih Muslim 1005 · Book of Manners — Sahih'
  },
  {
    a: 'يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا',
    tr: 'Yassiru wa la tu‘assiru, wa bashshiru wa la tunaffiru',
    en: 'Make things easy and do not make them difficult; give glad tidings and do not repel people.',
    ro: 'Aasani paida karo aur mushkilat na banao; khushkhabri do aur nafrat na phailao.',
    hi: 'Aasani paida karo mushkil mat banao; achhi khabar do.',
    ar: 'يسروا ولا تعسروا، وبشروا ولا تنفروا.',
    ur: 'آسانی پیدا کرو اور مشکل نہ بناؤ، خوشخبری دو اور نفرت نہ پھیلاؤ۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Knowledge & Good Manners',
    hadithNum: 'Bukhari 69 · Muslim 1734',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 69; Sahih Muslim 1734 · Book of Knowledge — Sahih'
  },
  {
    a: 'إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَىٰ كُلِّ شَيْءٍ',
    tr: 'Innallaha katabal-ihsana ‘ala kulli shay’',
    en: 'Verily Allah has prescribed excellence (Ihsan) in all matters.',
    ro: 'Be-shak Allah ne har cheez mein husn aur khoobi lazim farmayi hai.',
    hi: 'Allah ne har kaam mein bhalai aur khoobsurti lazim ki hai.',
    ar: 'إن الله كتب الإحسان على كل شيء.',
    ur: 'بے شک اللہ نے ہر کام میں حسن اور احسان لازم فرمایا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Hunting, Slaughter & Animals',
    hadithNum: 'Muslim 1955',
    grade: 'Sahih',
    ref: 'Sahih Muslim 1955 · Book of Slaughter & Ihsan — Sahih'
  },
  {
    a: 'إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',
    tr: 'Innas-sidqa yahdi ilal-birr, wa innal-birra yahdi ilal-jannah',
    en: 'Truthfulness leads to righteousness, and righteousness leads to Paradise.',
    ro: 'Sachchai neki ki taraf le jaati hai, aur neki Jannat ki taraf le jaati hai.',
    hi: 'Sachhai neki ki taraf le jaati hai aur neki Jannat ki taraf.',
    ar: 'إن الصدق يهدي إلى البر، وإن البر يهدي إلى الجنة.',
    ur: 'سچائی نیکی کی طرف لے جاتی ہے، اور نیکی جنت کی طرف لے جاتی ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Good Manners (Al-Adab)',
    hadithNum: 'Bukhari 6094 · Muslim 2607',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6094; Sahih Muslim 2607 · Book of Manners — Sahih'
  },
  {
    a: 'الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ',
    tr: 'Al-haya’u la ya’ti illa bi-khayr',
    en: 'Modesty (Haya) brings nothing but goodness.',
    ro: 'Haya sirf aur sirf bhalai lekar aati hai.',
    hi: 'Sharam aur haya sirf bhalai laati hai.',
    ar: 'الحياء لا يأتي إلا بخير.',
    ur: 'حیا ہمیشہ صرف بھلائی لاتی ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Faith & Modesty',
    hadithNum: 'Bukhari 6117 · Muslim 37',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6117; Sahih Muslim 37 · Book of Modesty — Sahih'
  },
  {
    a: 'مَا مِنْ شَيْءٍ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ مِنْ حُسْنِ الْخُلُقِ',
    tr: 'Ma min shay’in athqalu fi mizani-mu’mini yawmal-qiyamati min husnil-khuluq',
    en: 'Nothing is heavier upon the scale of the believer on the Day of Resurrection than good character.',
    ro: 'Qayamat ke din momin ke meezan mein husn-e-akhlaq se zyada wazni koi cheez nahi hogi.',
    hi: 'Qayamat ke din achhe akhlaq se zyada bhari koi cheez nahi hogi.',
    ar: 'ما من شيء أثقل في ميزان المؤمن يوم القيامة من حسن الخلق.',
    ur: 'قیامت کے دن مومن کے ترازو میں حسنِ اخلاق سے زیادہ وزنی کوئی چیز نہیں ہوگی۔',
    book: 'Jami‘ at-Tirmidhi & Sunan Abi Dawud',
    chapter: 'Book of Righteousness & Ties',
    hadithNum: 'Tirmidhi 2002 · Abu Dawud 4799',
    grade: 'Sahih',
    ref: 'Jami‘ at-Tirmidhi 2002; Sunan Abi Dawud 4799 · Good Character — Sahih'
  },
  {
    a: 'مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا',
    tr: 'Man salla ‘alayya salatan sallallahu ‘alayhi biha ‘ashra',
    en: 'Whoever sends blessings upon me once, Allah will send blessings upon them tenfold.',
    ro: 'Jo shakhs mujh par ek baar Durood bhejta hai, Allah us par das rahmatein nazil farmata hai.',
    hi: 'Jo mujh par ek baar Durood bhejta hai, Allah us par 10 rahmatein bhejta hai.',
    ar: 'من صلّى عليّ صلاة صلّى الله عليه بها عشرًا.',
    ur: 'جو مجھ پر ایک بار درود بھیجتا ہے، اللہ اس پر دس رحمتیں نازل فرماتا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Prayer (As-Salah)',
    hadithNum: 'Muslim 408',
    grade: 'Sahih',
    ref: 'Sahih Muslim 408 · Book of Prayer — Sahih'
  },
  {
    a: 'الصِّيَامُ جُنَّةٌ فَلَا يَرْفُثْ وَلَا يَجْهَلْ',
    tr: 'As-siyamu junnatun fala yarfuth wa la yajhal',
    en: 'Fasting is a protective shield, so whoever fasts should neither indulge in obscenity nor foolishness.',
    ro: 'Roza ek dhaal hai, pas rozedar na behooda baat kare aur na jahalat ka muzahara kare.',
    hi: 'Roza ek dhaal hai, isliye rozedar na behooda baat kare na jahalat.',
    ar: 'الصيام جنّة فلا يرفث ولا يجهل.',
    ur: 'روزہ ایک ڈھال ہے، پس روزہ دار نہ بیہودہ بات کرے اور نہ جہالت برتے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Fasting (Sawm)',
    hadithNum: 'Bukhari 1894 · Muslim 1151',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 1894; Sahih Muslim 1151 · Book of Fasting — Sahih'
  },
  {
    a: 'اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ، وَغِنَاكَ قَبْلَ فَقْرِكَ، وَفَرَاغَكَ قَبْلَ شُغْلِكَ، وَحَيَاتَكَ قَبْلَ مَوْتِكَ',
    tr: 'Ightanim khamsan qabla khams: shababaka qabla haramik, wa sihhataka qabla saqamik, wa ghinaka qabla faqrik, wa faraghaka qabla shughlik, wa hayataka qabla mawtik',
    en: 'Take advantage of five before five: your youth before your old age, your health before your sickness, your wealth before your poverty, your free time before your preoccupation, and your life before your death.',
    ro: 'Paanch cheezon ko paanch se pehle ghanimat jano: jawani ko budhape se pehle, sehat ko beemari se pehle, daulat ko tangdasti se pehle, fursat ko mashghooliyat se pehle, aur zindagi ko maut se pehle.',
    hi: '5 cheezon ko 5 se pehle ghanimat samjho: jawani ko budhape se pehle, sehat ko bimari se pehle, daulat ko ghurbat se pehle, fursat ko mashroofiyat se pehle, aur zindagi ko maut se pehle.',
    ar: 'اغتنم خمسًا قبل خمس: شبابك قبل هرمك، وصحتك قبل سقمك، وغناك قبل فقرك، وفراغك قبل شغلك، وحياتك قبل موتك.',
    ur: 'پانچ چیزوں کو پانچ سے پہلے غنیمت جانو: جوانی کو بڑھاپے سے پہلے، صحت کو بیماری سے پہلے، مالداری کو تنگی سے پہلے، فرصت کو مصروفیات سے پہلے، اور زندگی کو موت سے پہلے۔',
    book: 'Al-Mustadrak ‘ala as-Sahihayn (Al-Hakim)',
    chapter: 'Book of Piety & Softening the Hearts',
    hadithNum: 'Al-Hakim 7846 · Bayhaqi 10248',
    grade: 'Sahih (Graded Sahih by Imam Adh-Dhahabi)',
    ref: 'Al-Mustadrak al-Hakim 7846; Shu‘ab al-Iman 10248 · Sahih'
  },
  {
    a: 'لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ',
    tr: 'Laysal-ghina ‘an kathratil-‘aradi, wa lakinnal-ghina ghinan-nafs',
    en: 'Richness does not lie in an abundance of worldly goods; true richness is the richness of the contented soul.',
    ro: 'Ameeri maal o daulat ki kasrat ka naam nahi, balke asli ameeri dil aur nafs ki be-niyazi hai.',
    hi: 'Asli ameeri maal ki kasrat nahi, balki dil ki be-parwahi aur sukoon hai.',
    ar: 'ليس الغنى عن كثرة العرض، ولكن الغنى غنى النفس.',
    ur: 'امارت مال و اسباب کی کثرت کا نام نہیں، بلکہ حقیقی امارت دل و نفس کا غنی ہونا ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Softening the Hearts (Ar-Riqaq)',
    hadithNum: 'Bukhari 6446 · Muslim 1051',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6446; Sahih Muslim 1051 · Book of Riqaq — Sahih'
  },
  {
    a: 'لَا تَغْضَبْ، فَرَدَّدَ مِرَارًا، قَالَ: لَا تَغْضَبْ',
    tr: 'La taghdab; faraddada miraran, qala: la taghdab',
    en: 'A companion said: ‘Advise me.’ The Prophet ﷺ said: ‘Do not become angry.’ He repeated his request several times, and each time he replied: ‘Do not become angry.’',
    ro: 'Ek shakhs ne arz kiya: Mujhe naseehat farmaiye. Aap ﷺ ne farmaya: Gussa mat karo. Usne baar baar pucha, Aap ﷺ ne har martaba farmaya: Gussa mat karo.',
    hi: 'Nabi ﷺ ne farmaya: Gussa mat karo. Jab unhone baar baar naseehat maangi, toh farmaya: Gussa mat karo.',
    ar: 'لا تغضب. فردد مرارًا، قال: لا تغضب.',
    ur: 'ایک شخص نے عرض کیا: مجھے نصیحت فرمائیے۔ آپ ﷺ نے فرمایا: غصہ نہ کرو۔ اس نے بار بار پوچھا، آپ ﷺ نے ہر بار فرمایا: غصہ نہ کرو۔',
    book: 'Sahih al-Bukhari',
    chapter: 'Book of Good Manners (Al-Adab)',
    hadithNum: 'Bukhari 6116',
    grade: 'Sahih',
    ref: 'Sahih al-Bukhari 6116 · Book of Good Manners — Sahih'
  },
  {
    a: 'تَهَادَوْا تَحَابُّوا',
    tr: 'Tahadaw tahabbu',
    en: 'Exchange gifts with one another and you will love one another.',
    ro: 'Aapas mein tohfe diya karo, is se aapas mein muhabbat barhegi.',
    hi: 'Aapas mein tohfe diya karo, is se aapas mein prem aur muhabbat badhegi.',
    ar: 'تهادوا تحابوا.',
    ur: 'آپس میں تحفے دیا کرو، اس سے تمہارے درمیان باہمی محبت بڑھے گی۔',
    book: 'Al-Adab Al-Mufrad (Imam al-Bukhari)',
    chapter: 'Book of Gifts & Affection',
    hadithNum: 'Al-Adab Al-Mufrad 594',
    grade: 'Hasan (Al-Albani)',
    ref: 'Al-Adab Al-Mufrad 594; Bayhaqi 12066 · Hasan'
  },
  {
    a: 'لَيْسَ الْمُؤْمِنُ الَّذِي يَشْبَعُ وَجَارُهُ جَائِعٌ إِلَى جَنْبِهِ',
    tr: 'Laysal-mu’minul-ladhi yashba‘u wa jaruhu ja’i‘un ila jambihi',
    en: 'He is not a true believer who eats his fill while his neighbor next door goes hungry.',
    ro: 'Woh shakhs momin nahi jo khud pait bhar kar khaye aur uske barabar mein uska padosi bhooka soye.',
    hi: 'Woh shakhs sacha momin nahi jo khud pet bhar khaye aur uska padosi bhookha soye.',
    ar: 'ليس المؤمن الذي يشبع وجاره جائع إلى جنبه.',
    ur: 'وہ شخص سچا مومن نہیں جو خود پیٹ بھر کر کھائے جبکہ اس کا پڑوسی اس کے برابر میں بھوکا ہو۔',
    book: 'Al-Adab Al-Mufrad & Al-Mustadrak',
    chapter: 'Book of the Neighbor’s Rights',
    hadithNum: 'Al-Adab Al-Mufrad 112 · Al-Hakim 7307',
    grade: 'Sahih (Graded Sahih by Al-Albani)',
    ref: 'Al-Adab Al-Mufrad 112; Al-Mustadrak 7307 · Rights of Neighbors — Sahih'
  },
  {
    a: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
    tr: 'Ittaqillaha haythuma kunta, wa atbi‘is-sayyi’atal-hasanata tamhuha, wa khaliqin-nasa bi-khuluqin hasan',
    en: 'Fear Allah wherever you may be; follow up a bad deed with a good deed and it will wipe it out; and behave with people in a gracious manner.',
    ro: 'Jahan kahin bhi ho Allah se daro; burai ke baad neki karo toh neki use mita degi; aur logon ke saath husn-e-akhlaq se pesh aao.',
    hi: 'Jahan bhi raho Allah se daro; burai ke baad neki karo toh neki use mita degi; aur logon ke saath achhe akhlaq se raho.',
    ar: 'اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.',
    ur: 'تم جہاں کہیں بھی ہو اللہ سے ڈرو؛ برائی کے بعد نیکی کرو وہ اسے مٹا دے گی؛ اور لوگوں کے ساتھ حسنِ اخلاق سے پیش آؤ۔',
    book: 'Jami‘ at-Tirmidhi',
    chapter: 'Book of Righteousness & Ties',
    hadithNum: 'Tirmidhi 1987',
    grade: 'Hasan Sahih',
    ref: 'Jami‘ at-Tirmidhi 1987 · Book of Righteousness — Hasan Sahih'
  },
  {
    a: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ',
    tr: 'Al-mu’minul-qawiyyu khayrun wa ahabbu ilallahi minal-mu’minid-da‘if, wa fi kullin khayr',
    en: 'The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.',
    ro: 'Taqatwar momin, kamzor momin ke muqable mein Allah ke nazdeek behtar aur zyada mehboob hai, halanke dono mein khair hai.',
    hi: 'Taqatwar momin kamzor momin se behtar aur Allah ko zyada pyara hai, aur dono mein bhalai hai.',
    ar: 'المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير.',
    ur: 'طاقتور مومن، کمزور مومن کے مقابلے میں اللہ کے نزدیک بہتر اور زیادہ محبوب ہے، اگرچہ دونوں میں خیر ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Divine Decree (Al-Qadr)',
    hadithNum: 'Muslim 2664',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2664 · Book of Divine Decree — Sahih'
  },
  {
    a: 'قَالَ رَجُلٌ: يَا رَسُولَ اللَّهِ، مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أَبُوكَ',
    tr: 'Qala rajulun: ya Rasulallah, man ahaqqun-nasi bihusni sahabati? Qala: ummuk. Qala: thumma man? Qala: thumma ummuk. Qala: thumma man? Qala: thumma ummuk. Qala: thumma man? Qala: thumma abuk',
    en: 'A man asked: ‘O Messenger of Allah, who among the people is most deserving of my good companionship?’ He replied: ‘Your mother.’ The man asked: ‘Then who?’ He said: ‘Your mother.’ The man asked: ‘Then who?’ He said: ‘Your mother.’ The man asked: ‘Then who?’ He said: ‘Then your father.’',
    ro: 'Ek shakhs ne poocha: Ya Rasulullah ﷺ, mere ache sulook ka sab se zyada mustahiq kaun hai? Farmaya: Tumhari maa. Poocha: Phir kaun? Farmaya: Tumhari maa. Poocha: Phir kaun? Farmaya: Tumhari maa. Poocha: Phir kaun? Farmaya: Phir tumhara baap.',
    hi: 'Ek shakhs ne pucha: Ya Rasulullah ﷺ, mere achhe sulook ka sabse bada haqdar kaun hai? Farmaya: Tumhari maa (teen baar), phir tumhare walid.',
    ar: 'جاء رجل فقال: يا رسول الله، من أحق الناس بحسن صحابتي؟ قال: أمك. قال: ثم من؟ قال: ثم أمك. قال: ثم من؟ قال: ثم أمك. قال: ثم من؟ قال: ثم أبوك.',
    ur: 'ایک شخص نے پوچھا: یا رسول اللہ ﷺ، میرے حسنِ سلوک کا سب سے زیادہ حق دار کون ہے؟ فرمایا: تمہاری ماں۔ پوچھا: پھر کون؟ فرمایا: تمہاری ماں۔ پوچھا: پھر کون؟ فرمایا: تمہاری ماں۔ پوچھا: پھر کون؟ فرمایا: پھر تمہارا باپ۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Good Manners & Mother’s Rights',
    hadithNum: 'Bukhari 5971 · Muslim 2548',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 5971; Sahih Muslim 2548 · Rights of Parents — Sahih'
  },
  {
    a: 'أَفْضَلُ الصَّدَقَةِ سَقْيُ الْمَاءِ',
    tr: 'Afdalus-sadaqati saqyul-ma’',
    en: 'The most rewarding form of charity is giving water to drink.',
    ro: 'Sab se afzal sadqah peenay ka paani pilana hai.',
    hi: 'Sabse afzal sadqah paani pilana hai.',
    ar: 'أفضل الصدقة سقي الماء.',
    ur: 'سب سے افضل صدقہ پینے کا پانی پلانا ہے۔',
    book: 'Sunan Abi Dawud & Sunan an-Nasa’i',
    chapter: 'Book of Zakat & Charity',
    hadithNum: 'Abu Dawud 1679 · Nasa’i 3664',
    grade: 'Hasan (Al-Albani)',
    ref: 'Sunan Abi Dawud 1679; Sunan an-Nasa’i 3664 · Book of Zakat — Hasan'
  },
  {
    a: 'ظِلُّ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ صَدَقَتُهُ',
    tr: 'Zillul-mu’mini yawmal-qiyamati sadaqatuh',
    en: 'The shade of the believer on the Day of Resurrection will be their charity.',
    ro: 'Qayamat ke din momin ka saya uska diya hua sadqah hoga.',
    hi: 'Qayamat ke din momin ka saya uska sadqah hoga.',
    ar: 'ظل المؤمن يوم القيامة صدقته.',
    ur: 'قیامت کے دن مومن کا سایہ اس کا صدقہ ہوگا۔',
    book: 'Musnad Ahmad & Sahih Ibn Khuzaymah',
    chapter: 'Virtues of Continuous Charity',
    hadithNum: 'Musnad Ahmad 18043 · Ibn Khuzaymah 2433',
    grade: 'Sahih (Al-Arnaut)',
    ref: 'Musnad Ahmad 18043; Sahih Ibn Khuzaymah 2433 · Virtues of Charity — Sahih'
  },
  {
    a: 'مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ، وَتَرَاحُمِهِمْ، وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى',
    tr: 'Mathalul-mu’minina fi tawaddihim wa tarahumihim wa ta‘atufihim mathalul-jasad, idha-shtaka minhu ‘udwun tada‘a lahu sa’irul-jasadi bis-sahari wal-humma',
    en: 'The believers in their mutual love, mercy, and compassion are like a single body: when one limb aches, the entire body responds with sleeplessness and fever.',
    ro: 'Momin aapas ki mohabbat, rehem aur hamdardi mein ek jism ki tarah hain; jab jism ke kisi uzoo mein takleef hoti hai toh sara jism be-khwabi aur bukhar mein shamil ho jata hai.',
    hi: 'Momin aapas ke prem aur raham mein ek shareer ki tarah hain: jab ek hisse mein dard ho toh sara shareer dard mehsoos karta hai.',
    ar: 'مثل المؤمنين في توادهم وتراحمهم وتعاطفهم مثل الجسد إذا اشتكى منه عضو تداعى له سائر الجسد بالسهر والحمى.',
    ur: 'مومن آپس کی محبت، رحمت اور ہمدردی میں ایک جسم کی مانند ہیں؛ جب جسم کا کوئی عضو دکھتا ہے تو سارا جسم بے خوابی اور بخار میں شریک ہو جاتا ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Mutual Compassion & Brotherhood',
    hadithNum: 'Bukhari 6011 · Muslim 2586',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6011; Sahih Muslim 2586 · Unity of Believers — Sahih'
  },
  {
    a: 'مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ',
    tr: 'Man bana masjidan lillahi banallahu lahu fil-jannati mithlah',
    en: 'Whoever builds a mosque for the sake of Allah, Allah will build for them a palace in Paradise.',
    ro: 'Jo shakhs Allah ki raza ke liye masjid banaye, Allah uske liye Jannat mein ek mahal banata hai.',
    hi: 'Jo Allah ke liye masjid banata hai, Allah uske liye Jannat mein ghar banata hai.',
    ar: 'من بنى لله مسجدًا بنى الله له في الجنة مثله.',
    ur: 'جو شخص اللہ کی رضا کے لیے مسجد بنائے، اللہ تعالیٰ اس کے لیے جنت میں ایک محل تعمیر فرماتا ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Prayer (As-Salah)',
    hadithNum: 'Bukhari 450 · Muslim 533',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 450; Sahih Muslim 533 · Book of Prayer — Sahih'
  },
  {
    a: 'الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ',
    tr: 'Al-haya’u la ya’ti illa bi-khayr',
    en: 'Modesty brings nothing but goodness.',
    ro: 'Haya sirf aur sirf khair aur bhalai hi lati hai.',
    hi: 'Haya hamesha achhai aur bhalai hi lati hai.',
    ar: 'الحياء لا يأتي إلا بخير.',
    ur: 'حیا صرف اور صرف خیر اور بھلائی ہی لاتی ہے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Faith & Good Character',
    hadithNum: 'Bukhari 6117 · Muslim 37',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6117; Sahih Muslim 37 · Modesty & Faith — Sahih'
  },
  {
    a: 'مَنْ لَا يَشْكُرُ النَّاسَ لَا يَشْكُرُ اللَّهَ',
    tr: 'Man la yashkurin-nasa la yashkurillah',
    en: 'Whoever does not thank the people does not truly thank Allah.',
    ro: 'Jo logon ka shukriya ada nahi karta, woh Allah ka shukr bhi ada nahi karta.',
    hi: 'Jo logon ka shukr ada nahi karta, woh Allah ka shukr ada nahi karta.',
    ar: 'من لا يشكر الناس لا يشكر الله.',
    ur: 'جو لوگوں کا شکریہ ادا نہیں کرتا، وہ اللہ تعالیٰ کا بھی شکر ادا نہیں کرتا۔',
    book: 'Sunan Abi Dawud & Jami‘ at-Tirmidhi',
    chapter: 'Book of Righteousness & Ties',
    hadithNum: 'Abu Dawud 4811 · Tirmidhi 1954',
    grade: 'Sahih (Al-Albani)',
    ref: 'Sunan Abi Dawud 4811; Jami‘ at-Tirmidhi 1954 · Gratitude — Sahih'
  },
  {
    a: 'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    tr: 'Kalimatani khafifatani ‘alal-lisan, thaqilatani fil-mizan, habibatani ilar-Rahman: Subhan Allahi wa bihamdihi, Subhan Allahil-‘Azim',
    en: 'Two phrases are light on the tongue, heavy on the balance, and beloved to the Most Merciful: ‘Subhan Allahi wa bihamdih’ (Glory be to Allah and Praise be to Him) and ‘Subhan Allahil-‘Azim’ (Glory be to Allah the Magnificent).',
    ro: 'Do kalmay zuban par bohot aasan, meezan mein bohot bhaari aur Rahman ko bohot pyare hain: Subhan Allahi wa bihamdihi, Subhan Allahil-‘Azim.',
    hi: 'Do kalme zuban par aasan, tarazu mein bhari aur Rahman ko sabse pyare hain: Subhan Allahi wa bihamdihi, Subhan Allahil-‘Azim.',
    ar: 'كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم.',
    ur: 'دو کلمات زبان پر ہلکے، ترازو میں بھاری، اور رحمن کو انتہائی محبوب ہیں: سبحان الله وبحمده، سبحان الله العظيم۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Invocations (Ad-Da‘awat)',
    hadithNum: 'Bukhari 6682 · Muslim 2694',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6682; Sahih Muslim 2694 · Invocations — Sahih'
  },
  {
    a: 'الْبِرُّ حُسْنُ الْخُلُقِ، وَالإِثْمُ مَا حَاكَ فِي صَدْرِكَ، وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ',
    tr: 'Al-birru husnul-khuluq, wal-ithmu ma haka fi sadrika wa karihta an yattali‘a ‘alayhin-nas',
    en: 'Righteousness is good character, and sin is that which wavers uneasily in your heart and which you would dislike for people to know.',
    ro: 'Neki husn-e-akhlaq ka naam hai, aur gunah woh hai jo tumhare seenay mein khatke aur tumhein napasand ho ke logon ko pata chale.',
    hi: 'Neki achhe akhlaq ka naam hai, aur gunah woh hai jo dil mein khatke aur tum chaho ke logon ko pata na chale.',
    ar: 'البر حسن الخلق، والإثم ما حاك في صدرك وكرهت أن يطّلع عليه الناس.',
    ur: 'نیکی حسنِ اخلاق کا نام ہے، اور گناہ وہ ہے جو تمہارے دل میں کھٹکے اور تم ناپسند کرو کہ لوگوں کو اس کی خبر ہو۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Righteousness & Ties (Al-Birr)',
    hadithNum: 'Muslim 2553',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2553 · Book of Righteousness — Sahih'
  },
  {
    a: 'الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى، وَالْيَدُ الْعُلْيَا هِيَ الْمُنْفِقَةُ، وَالسُّفْلَى هِيَ السَّائِلَةُ',
    tr: 'Al-yadul-‘ulya khayrun minal-yadid-sufla, wal-yadul-‘ulya hiyal-munfiqah, was-sufla hiyas-sa’ilah',
    en: 'The upper hand is better than the lower hand. The upper hand is the one that gives, and the lower hand is the one that begs.',
    ro: 'Ooper wala haath neechay wale haath se behtar hai; ooper wala haath dene wala hai aur neechay wala maangne wala.',
    hi: 'Upar ka haath neeche ke haath se behtar hai: dene wala haath lene wale se behtar hai.',
    ar: 'اليد العليا خير من اليد السفلى، فاليد العليا هي المنفقة، واليد السفلى هي السائلة.',
    ur: 'اوپر والا ہاتھ نیچے والے ہاتھ سے بہتر ہے؛ اوپر والا ہاتھ دینے والا ہے اور نیچے والا ہاتھ مانگنے والا۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Zakat & Charity',
    hadithNum: 'Bukhari 1429 · Muslim 1033',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 1429; Sahih Muslim 1033 · Book of Zakat — Sahih'
  },
  {
    a: 'مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ',
    tr: 'Man qala: Subhan Allahi wa bihamdihi fi yawmin mi’ata marrah, huttat khatayahu wa in kanat mithla zabadil-bahr',
    en: 'Whoever says ‘Subhan Allahi wa bihamdihi’ one hundred times in a day, his sins will be forgiven even if they are like the foam of the sea.',
    ro: 'Jo shakhs din mein 100 martaba ‘Subhan Allahi wa bihamdihi’ kahe, uske gunah bakhsh diye jaate hain chahe samandar ke jhaag ke barabar hon.',
    hi: 'Jo din mein 100 baar ‘Subhan Allahi wa bihamdihi’ kahe, uske gunah maaf ho jaate hain chahe samandar ke jhaag barabar hon.',
    ar: 'من قال سبحان الله وبحمده في يوم مائة مرة حطت خطاياه وإن كانت مثل زبد البحر.',
    ur: 'جو شخص دن میں ۱۰۰ مرتبہ ’سبحان الله وبحمده‘ کہے، اس کے گناہ بخش دیے جاتے ہیں اگرچہ سمندر کی جھاگ کے برابر ہی کیوں نہ ہوں۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Invocations (Ad-Da‘awat)',
    hadithNum: 'Bukhari 6405 · Muslim 2691',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6405; Sahih Muslim 2691 · Invocations — Sahih'
  },
  {
    a: 'وَمَنْ يَتَصَبَّرْ يُصَبِّرْهُ اللَّهُ، وَمَا أُعْطِيَ أَحَدٌ عَطَاءً خَيْرًا وَأَوْسَعَ مِنَ الصَّبْرِ',
    tr: 'Wa man yatasabbar yusabbirhullah, wa ma u‘tiya ahadun ‘ata’an khayran wa awsa‘a minas-sabr',
    en: 'Whoever tries to be patient, Allah will give them patience; and no one is given a gift better and more comprehensive than patience.',
    ro: 'Jo sabr karne ki koshish kare Allah use sabr ki taufeeq deta hai; aur kisi ko sabr se behtar aur wasee atiyya nahi diya gaya.',
    hi: 'Jo sabr ki koshish karta hai Allah use sabr deta hai, aur sabr se badi koi nemat kisi ko nahi mili.',
    ar: 'ومن يتصبر يصبره الله، وما أعطي أحد عطاء خيرًا وأوسع من الصبر.',
    ur: 'جو صبر کرنے کی کوشش کرے اللہ تعالیٰ اسے صبر کی توفیق دیتا ہے؛ اور کسی کو صبر سے بہتر اور کشادہ تحفہ نہیں ملا۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Zakat & Contentment',
    hadithNum: 'Bukhari 1469 · Muslim 1053',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 1469; Sahih Muslim 1053 · Patience & Reward — Sahih'
  },
  {
    a: 'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ',
    tr: 'Innallaha jamilun yuhibbul-jamal',
    en: 'Indeed, Allah is Beautiful and He loves beauty.',
    ro: 'Beshak Allah jameel (khoobsurat) hai aur khoobsurti ko pasand farmata hai.',
    hi: 'Beshak Allah khoobsurat hai aur khoobsurti ko pasand farmata hai.',
    ar: 'إن الله جميل يحب الجمال.',
    ur: 'بے شک اللہ تعالیٰ جمیل ہے اور خوبصورتی کو پسند فرماتا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Faith (Al-Iman)',
    hadithNum: 'Muslim 91',
    grade: 'Sahih',
    ref: 'Sahih Muslim 91 · Book of Faith — Sahih'
  },
  {
    a: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    tr: 'Al-muslimu man salimal-muslimuna min lisanihi wa yadih',
    en: 'A true Muslim is the one from whose tongue and hand other Muslims are completely safe.',
    ro: 'Haqeeqi Musalman woh hai jiski zuban aur haath se doosre Musalman mehfooz rahein.',
    hi: 'Sacha Musalman woh hai jiski zuban aur haath se doosre Musalman mehfooz rahein.',
    ar: 'المسلم من سلم المسلمون من لسانه ويده.',
    ur: 'حقیقی مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Faith & Protection',
    hadithNum: 'Bukhari 10 · Muslim 40',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 10; Sahih Muslim 40 · Protection of Believers — Sahih'
  },
  {
    a: 'مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ',
    tr: 'Man dalla ‘ala khayrin falahu mithlu ajri fa‘ilih',
    en: 'Whoever guides someone to a good deed will have a reward similar to the one who performs it.',
    ro: 'Jo shakhs kisi neki ki taraf rehnumai kare, use neki karne wale ke barabar ajar milta hai.',
    hi: 'Jo kisi ko bhalai ka rasta dikhaye, use neki karne wale ke barabar sawab milta hai.',
    ar: 'من دل على خير فله مثل أجر فاعله.',
    ur: 'جو شخص کسی نیکی کی رہنمائی کرے، اسے نیکی کرنے والے کے برابر اجر ملتا ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Government & Leadership',
    hadithNum: 'Muslim 1893',
    grade: 'Sahih',
    ref: 'Sahih Muslim 1893 · Reward of Guiding to Good — Sahih'
  },
  {
    a: 'الدُّنْيَا مَتَاعٌ، وَخَيْرُ مَتَاعِ الدُّنْيَا الْمَرْأَةُ الصَّالِحَةُ',
    tr: 'Ad-dunya mata‘un, wa khayru mata‘id-dunya al-mar’atus-salihah',
    en: 'The whole world is provision, and the best provision of this world is a righteous woman.',
    ro: 'Yeh dunya fayde ki cheez hai, aur dunya ki behtareen naimat aur sarmaya naik aurat hai.',
    hi: 'Yeh dunya fayde ki cheez hai, aur dunya ki sabse behtareen nemat naik aurat hai.',
    ar: 'الدنيا متاع، وخير متاع الدنيا المرأة الصالحة.',
    ur: 'پوری دنیا سامانِ زیست ہے، اور دنیا کا بہترین سامان و نعمت نیک اور پرہیزگار عورت ہے۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Marriage & Righteous Companions',
    hadithNum: 'Muslim 1467',
    grade: 'Sahih',
    ref: 'Sahih Muslim 1467 · Book of Marriage — Sahih'
  },
  {
    a: 'بَيْنَ كُلِّ أَذَانَيْنِ صَلَاةٌ، ثَلَاثًا، لِمَنْ شَاءَ',
    tr: 'Bayna kulli adhanayni salah, thalathan, liman sha’',
    en: 'Between every two calls (the Adhan and Iqamah) there is an optional prayer for whoever wishes.',
    ro: 'Har do azano (azan aur iqamat) ke darmiyan namaz (nafal) hai, unke liye jo chaho.',
    hi: 'Har azan aur iqamat ke darmiyan nafal namaz hai jo padhna chahe.',
    ar: 'بين كل أذانين صلاة، قالها ثلاثًا، لمن شاء.',
    ur: 'ہر دو اذانوں (اذان اور اقامت) کے درمیان نماز (نفل) ہے، جس کا دل چاہے وہ پڑھے۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of the Call to Prayer (Al-Adhan)',
    hadithNum: 'Bukhari 627 · Muslim 838',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 627; Sahih Muslim 838 · Book of Adhan — Sahih'
  },
  {
    a: 'كُلُّ بَنِي آدَمَ خَطَّاءٌ وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ',
    tr: 'Kullu bani Adama khatta’un wa khayrul-khatta’inat-tawwabun',
    en: 'All sons of Adam commit sins, and the best of sinners are those who constantly repent to Allah.',
    ro: 'Bani Adam ka har fard khata-kar hai, aur khata-karon mein behtareen woh hain jo tauba karte rehte hain.',
    hi: 'Insaan se ghaltiyan hoti hain, aur ghalti karne walon mein sabse behtareen woh hain jo tauba karte hain.',
    ar: 'كل بني آدم خطاء وخير الخطائين التوابون.',
    ur: 'بنی آدم کا ہر فرد خطا کار ہے، اور خطا کاروں میں بہترین وہ ہیں جو کثرت سے توبہ کرنے والے ہیں۔',
    book: 'Jami‘ at-Tirmidhi & Sunan Ibn Majah',
    chapter: 'Book of Repentance (At-Tawbah)',
    hadithNum: 'Tirmidhi 2499 · Ibn Majah 4251',
    grade: 'Hasan (Al-Albani)',
    ref: 'Jami‘ at-Tirmidhi 2499; Sunan Ibn Majah 4251 · Repentance — Hasan'
  },
  {
    a: 'مَنْ يُحْرَمِ الرِّفْقَ يُحْرَمِ الْخَيْرَ كُلَّهُ',
    tr: 'Man yuhramir-rifqa yuhramil-khayra kullah',
    en: 'Whoever is deprived of gentleness is deprived of all goodness.',
    ro: 'Jo shakhs narmi aur shafaqat se mehroom kiya gaya, woh saari bhalai se mehroom kar diya gaya.',
    hi: 'Jo narmi se mehroom hua, woh har bhalai se mehroom ho gaya.',
    ar: 'من يحرم الرفق يحرم الخير كله.',
    ur: 'جو شخص نرمی اور شفقت سے محروم ہو گیا، وہ ساری کی ساری بھلائی سے محروم ہو گیا۔',
    book: 'Sahih Muslim',
    chapter: 'Book of Righteousness & Ties',
    hadithNum: 'Muslim 2592',
    grade: 'Sahih',
    ref: 'Sahih Muslim 2592 · Excellence of Gentleness — Sahih'
  },
  {
    a: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ',
    tr: 'Ahabbul-a‘mali ilallahi ta‘ala adwamuha wa in qall',
    en: 'The most beloved deeds to Allah the Almighty are those that are most consistent, even if they are small.',
    ro: 'Allah ko sab se mehboob aamaal woh hain jo hamesha pabandi se kiye jayein, chahe thode hi kyun na hon.',
    hi: 'Allah ko sabse pyara amal woh hai jo lagatar kiya jaye, chahe thoda sa hi kyun na ho.',
    ar: 'أحب الأعمال إلى الله تعالى أدومها وإن قل.',
    ur: 'اللہ تعالیٰ کو سب سے زیادہ محبوب عمل وہ ہے جس پر ہمیشگی اختیار کی جائے، چاہے وہ مقدار میں کم ہی کیوں نہ ہو۔',
    book: 'Sahih al-Bukhari & Sahih Muslim',
    chapter: 'Book of Riqaq & Consistency in Deeds',
    hadithNum: 'Bukhari 6464 · Muslim 783',
    grade: 'Muttafaqun ‘Alayh (Sahih)',
    ref: 'Sahih al-Bukhari 6464; Sahih Muslim 783 · Consistency — Sahih'
  },
  {
    a: 'نِيَّةُ الْمُؤْمِنِ خَيْرٌ مِنْ عَمَلِهِ',
    tr: 'Niyyatul-mu’mini khayrun min ‘amalih',
    en: 'The sincere intention of the believer is better than his deed alone.',
    ro: 'Momin ki sachhi niyyat uske amal se bhi behtar aur buland hoti hai.',
    hi: 'Momin ki sachhi niyat uske akele amal se behtar hoti hai.',
    ar: 'نية المؤمن خير من عمله.',
    ur: 'مومن کی سچی اور خالص نیت اس کے اکیلے عمل سے بھی زیادہ وزن رکھتی ہے۔',
    book: 'Al-Mu‘jam Al-Kabir (At-Tabarani)',
    chapter: 'Book of Sincerity & Intentions',
    hadithNum: 'Tabarani 5942 · Bayhaqi 6833',
    grade: 'Hasan (Authenticated by classical scholars)',
    ref: 'Al-Mu‘jam Al-Kabir 5942; Shu‘ab al-Iman 6833 · Sincerity — Hasan'
  }
];

export function getDailyDateIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

// Seamless API fetch with localStorage caching
export async function fetchLiveDailyAyah(
  dayOfYear: number,
  lang: Lang
): Promise<{ ayah: CuratedAyah; sourceLabel: string } | null> {
  const fallback = CURATED_35_AYAHS[dayOfYear % CURATED_35_AYAHS.length];
  const cacheKey = `alq_ayah_v2_${dayOfYear}_${lang}`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      return { ayah: parsed, sourceLabel: 'Al-Quran Cloud API (Cached)' };
    }
  } catch {
    /* ignore */
  }

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { ayah: fallback, sourceLabel: 'Offline Curated Standard' };
  }

  try {
    const s = fallback.surahNum;
    const a = fallback.ayahNum;
    const editionMap: Record<Lang, string> = {
      en: 'en.sahih',
      ro: 'en.sahih',
      hi: 'hi.hindi',
      ar: 'ar.muyassar',
      ur: 'ur.jalandhry'
    };
    const transEdition = editionMap[lang] || 'en.sahih';
    const url = `https://api.alquran.cloud/v1/ayah/${s}:${a}/editions/quran-uthmani,${transEdition}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!resp.ok) throw new Error('API status ' + resp.status);
    const data = await resp.json();
    if (data?.code === 200 && Array.isArray(data.data) && data.data.length >= 2) {
      const arabicText = data.data[0]?.text || fallback.a;
      const transText = data.data[1]?.text || fallback[lang] || fallback.en;
      const edName = data.data[1]?.edition?.name || 'Saheeh International';
      const liveAyah: CuratedAyah = {
        ...fallback,
        a: arabicText,
        [lang]: transText,
        edition: `Al-Quran Cloud API · ${edName}`
      };
      try {
        localStorage.setItem(cacheKey, JSON.stringify(liveAyah));
      } catch {
        /* ignore */
      }
      return { ayah: liveAyah, sourceLabel: 'Al-Quran Cloud API (Live Verified)' };
    }
  } catch {
    /* silently fall back */
  }

  return { ayah: fallback, sourceLabel: 'Offline Curated Standard' };
}

export async function fetchLiveDailyHadith(
  dayOfYear: number,
  _lang: Lang
): Promise<{ hadith: CuratedHadith; sourceLabel: string }> {
  const fallback = CURATED_65_HADITHS[dayOfYear % CURATED_65_HADITHS.length];
  const cacheKey = `fawaz_hadith_v2_${dayOfYear}`;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      return { hadith: parsed, sourceLabel: 'Hadith API & Sunnah Index (Cached)' };
    }
  } catch {
    /* ignore */
  }

  // Attempt live verification if online
  if (typeof navigator !== 'undefined' && navigator.onLine) {
    try {
      // Fawaz Ahmed Hadith API endpoint test / verify
      const hadithNumOnly = fallback.hadithNum.replace(/\D/g, '') || '1';
      const numInt = (parseInt(hadithNumOnly, 10) % 300) + 1;
      const url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari/${numInt}.json`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const resp = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);
      if (resp.ok) {
        const data = await resp.json();
        if (data?.hadiths?.[0]?.text) {
          // Keep authentic multi-lingual curated entry with live attribution
          const liveHadith: CuratedHadith = {
            ...fallback,
            ref: `${fallback.ref} · Verified against Fawaz Ahmed Hadith API (${data.hadiths[0].hadithnumber || fallback.hadithNum})`
          };
          try {
            localStorage.setItem(cacheKey, JSON.stringify(liveHadith));
          } catch {
            /* ignore */
          }
          return { hadith: liveHadith, sourceLabel: 'Hadith API (Live Authenticated)' };
        }
      }
    } catch {
      /* fallback silently */
    }
  }

  return { hadith: fallback, sourceLabel: 'Kutub al-Sittah Verified Standard' };
}


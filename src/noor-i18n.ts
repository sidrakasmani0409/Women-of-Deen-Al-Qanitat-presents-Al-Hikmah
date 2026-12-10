export type Lang = 'en' | 'ro' | 'hi' | 'ar' | 'ur';

export interface LStr {
  en: string;
  ro?: string;
  hi: string;
  ar: string;
  ur: string;
}

export function tL(obj: LStr | Record<string, string> | undefined, l: Lang): string {
  if (!obj) return '';
  const rec = obj as Record<string, string | undefined>;
  return rec[l] || (l === 'ro' ? rec.hi : undefined) || rec.en || '';
}

export const UI_EXTRA: Record<Lang, Record<string, string>> = {
  en: {
    sisterTitle: 'Women of Deen | Al Qanitat — Strictly for Sisters',
    sisterText: 'A sisters-only space to connect, encourage, and learn together.',
    visit: 'Join Sisters Group',
    adhkarTitle: 'Morning & Evening Adhkar',
    adhkarIntro: 'Short, authentic remembrance to begin and close your day.',
    morningTab: '☀ Morning',
    eveningTab: '🌙 Evening',
    duroodTitle: 'Durood Sharif',
    duroodIntro: 'Send blessings upon the Prophet ﷺ.',
    surahsTitle: 'Al-Fatihah & Short Surahs',
    surahsIntro: 'Read, listen, understand and reflect.',
    wallTitle: 'Pinterest-Style Islamic Wallpapers & Dua Board',
    wallIntro: 'Soft pastel Pinterest-aesthetic art with zero faces or people, plus your downloadable Dua Vision Board.',
    wallGalleryTab: 'Pinterest Wallpapers',
    wallVisionTab: 'Dua Vision Board',
    jannahTitle: 'Jannah, Jahannam & Sunnah',
    jannahIntro: 'Qur’anic explanations of Paradise & Hellfire with references, Women of Jannah, and everyday Sunnahs.',
    hereafterTab: 'Jannah & Jahannam',
    sourcesTitle: 'Authentic Sources & References',
    sourcesIntro: 'Classical works of Qur’an Tafsir, Hadith, Adhkar, Seerah, and Islamic History.',
    navWallpapers: 'Wallpapers',
    navSources: 'Sources',
    listen: 'Listen',
    stop: 'Stop',
    maleVoice: '♂ Male Reciter',
    femaleVoice: '♀ Female Voice',
    copied: 'Copied to clipboard',
    rabbanaTab: '40 Rabbana',
    cycleBtn: '🌸 Cycle-Friendly Worship Guide',
    jummahTitle: '✨ Jummah Mubarak — Blessed Friday Reminders',
    jummahDesc: 'From Thursday Maghrib until Friday sunset: send abundant Durood (especially after Asr) and seek the special hour of accepted Dua before Maghrib.',
    jummahDurood: 'Send Durood',
    jummahDua: 'Hour of Dua',
    isalTitle: '🤍 For Our Deceased Loved Ones (Isal-e-Sawab)',
    isalSubtitle: 'Duas & ongoing Sunnah deeds gifted on behalf of departed parents and loved ones.',
    dedicateBtn: 'Dedicate Tasbih Count',
    shareSadaqah: 'Share as Sadaqah Jariyah',
    dedicatedMsg: 'May Allah accept this remembrance and send its reward to',
    nameSearchPlaceholder: 'Search Arabic, transliteration or meaning…',
    gratitudePlaceholder: 'Today, I am grateful for…',
    kids: 'Kids',
    family: 'Family / Adults',
    navHealing: 'Healing',
    healingTitle: 'Motivation, Healing & Mental Peace',
    healingIntro: 'Islamic psychology, soothing breathing dhikr, Prophetic Ruqyah, and caring help for anxiety & low days.',
    installApp: 'Download Offline App',
    offlineMsg: 'Offline Mode Active — Qur’an, Duas, Prayer Times & Journal work without internet',
    hikmahAyahMeaning: '“He grants wisdom (Al-Hikmah) to whom He wills, and whoever has been given wisdom has certainly been given much good.” — Qur’an 2:269',
    navWuduSalah: 'Wudu & Salah',
    wuduSalahTitle: 'Step-by-Step Wudu & Salah Guide',
    wuduSalahIntro: 'Easy, clear step-by-step instructions with Arabic, transliteration, audio & meanings so everyone can understand and pray with confidence.',
    navProfile: 'Profile',
    profileTitle: 'Profile',
    profileIntro: 'Manage your app preferences, language, display theme, and reminder notifications.',
    appPrefsTitle: 'App Preferences',
    profileLangLabel: 'App Language',
    profileLangHint: 'Switching language automatically updates the Daily Ayah, Hadith, and all app content.',
    themeLabel: 'Theme Palette',
    textSizeLabel: 'Reading Text Size',
    pastEntriesTitle: 'Past Reflections',
    noEntriesYet: 'No saved reflections yet. Write above and tap Save to begin your journal.',
    ayahTitle: '✨ Ayah Reflect',
    hadithTitle: '🌿 Daily Hadith',
    moodTitle: '💗 What is your heart feeling?',
    navExplore: 'Explore',
    exploreTitle: 'Explore Al Hikmah',
    exploreIntro: 'Healing support, Islamic games, prayer guides, and sacred knowledge — all in one calm sanctuary.',
    backToExplore: '← Back to Explore',
    openHealingBtn: '🌸 Open Mental Healing & Calm Breathing →'
  },
  ro: {
    sisterTitle: 'Women Of Deen | Al Qanitat — Sirf Khawateen ke Liye',
    sisterText: 'Behno ke liye rabtay, hausla afzai aur Deen seekhne ka ek paak aur pur-sukoon gosha.',
    visit: 'Sisters Group Join Karein',
    adhkarTitle: 'Subah o Shaam ke Azkar',
    adhkarIntro: 'Din ke aaghaz aur ikhtitam ke liye mukhtasar aur mustanad Masnoon Azkar.',
    morningTab: '☀ Subah',
    eveningTab: '🌙 Shaam',
    duroodTitle: 'Durood Sharif',
    duroodIntro: 'Nabi Kareem ﷺ par Durood o Salam bhejein.',
    surahsTitle: 'Surah Al-Fatihah aur Chhoti Suratein',
    surahsIntro: 'Padhein, sunein, samjhein aur tadabbur karein.',
    wallTitle: 'Pinterest-Style Islami Wallpapers aur Dua Board',
    wallIntro: 'Be-tasveer soft pastel Pinterest-style art aur aapka apna Dua Vision Board.',
    wallGalleryTab: 'Pinterest Wallpapers',
    wallVisionTab: 'Dua Vision Board',
    jannahTitle: 'Jannat, Jahannam aur Sunnat',
    jannahIntro: 'Qur’ani hawalon ke saath Jannat o Jahannam ka bayan, Jannat ki Khawateen aur rozmarra Sunnatein.',
    hereafterTab: 'Jannat aur Jahannam',
    sourcesTitle: 'Mustanad Kutub aur Hawale',
    sourcesIntro: 'Tafseer-e-Qur’an, Ahadith, Azkar, Seerat aur Islami Tarikh ke motabar maakhiz.',
    navWallpapers: 'Wallpapers',
    navSources: 'Hawale',
    listen: 'Sunein',
    stop: 'Rokein',
    maleVoice: '♂ Qari',
    femaleVoice: '♀ Khawateen Aawaz',
    copied: 'Copy ho gaya',
    rabbanaTab: '40 Rabbana',
    cycleBtn: '🌸 Makhsoos Ayyam mein Ibadat ki Rahnumai',
    jummahTitle: '✨ Jumma Mubarak — Jumme ki Khas Yaaddihani',
    jummahDesc: 'Jumeraat Maghrib se Jumme ke ghuroob-e-aaftab tak: kasrat se Durood padhein (khususan Asr ke baad) aur Maghrib se qabl qubooliyat ki ghadi mein dua maangein.',
    jummahDurood: 'Durood Bhejein',
    jummahDua: 'Qubooliyat ki Ghadi',
    isalTitle: '🤍 Marhumeen ke Liye Isal-e-Sawab',
    isalSubtitle: 'Faut shuda walidain aur azeezon ke liye Masnoon Duayein aur Sadaqah-e-Jariyah ke aamal.',
    dedicateBtn: 'Tasbih ka Sawab Hadiya Karein',
    shareSadaqah: 'Sadaqah-e-Jariyah Share Karein',
    dedicatedMsg: 'Allah Ta‘ala is zikr ko qubool farmaye aur iska sawab pahunchaye:',
    nameSearchPlaceholder: 'Arabi, naam ya maani talash karein…',
    gratitudePlaceholder: 'Aaj main shukr guzar hoon…',
    kids: 'Bachche',
    family: 'Family / Bade',
    navHealing: 'Shifa o Sukoon',
    healingTitle: 'Hausla, Shifa aur Zehni Sukoon',
    healingIntro: 'Islami nafsiyat, pur-sukoon saans o zikr, Masnoon Ruqyah aur pareshani wa udasi mein madad.',
    installApp: 'Offline App Download Karein',
    offlineMsg: 'Offline Mode Fa‘al Hai — Baghair internet Qur’an, Duayein, Auqat-e-Namaz aur Journal dastyab hain',
    hikmahAyahMeaning: '“Woh jise chahta hai Hikmat ata farmata hai, aur jise Hikmat ata ki gayi use yaqeenan khair-e-kaseer mil gaya.” — Qur’an 2:269',
    navWuduSalah: 'Wudu & Namaz',
    wuduSalahTitle: 'Wudu aur Namaz ka Aasan Tariqa (Step-by-Step)',
    wuduSalahIntro: 'Wudu ke tamam qadam, Farz, Sunnatein, Namaz ka poora tariqa Arabi, tarjume aur aawaz ke saath taake ache se samajh aaye.',
    navProfile: 'Profile',
    profileTitle: 'Profile',
    profileIntro: 'Apni app preferences, zabaan, theme aur reminder notifications yahan manage karein.',
    appPrefsTitle: 'App Preferences',
    profileLangLabel: 'App ki Zabaan (Language)',
    profileLangHint: 'Zabaan badalne par Rozana Aayat, Hadith aur poori app khud-ba-khud update ho jaati hai.',
    themeLabel: 'Theme Rang (Palette)',
    textSizeLabel: 'Padhne ka Size (Text Size)',
    pastEntriesTitle: 'Pichhli Tehreerein (Past Entries)',
    noEntriesYet: 'Abhi tak koi tehreer mahfooz nahi hai. Upar likhein aur Save dabayein.',
    ayahTitle: '✨ Ayah Reflect',
    hadithTitle: '🌿 Rozana Hadith',
    moodTitle: '💗 Aaj aapka dil kaisa mehsoos kar raha hai?',
    navExplore: 'Explore',
    exploreTitle: 'Al Hikmah Explore Karein',
    exploreIntro: 'Zehni sukoon, Islami games, Wudu o Namaz guide aur Deeni ilm — sab ek pur-sukoon jagah par.',
    backToExplore: '← Explore par wapas jayein',
    openHealingBtn: '🌸 Mental Healing & Sukoon Kholein →'
  },
  hi: {
    sisterTitle: 'Women of Deen | Al Qanitat — Sirf Behno Ke Liye',
    sisterText: 'Sirf behno ke liye judne, hausla badhane aur Deen seekhne ki jagah.',
    visit: 'Sisters Group Join Karein',
    adhkarTitle: 'Subah aur Shaam ke Adhkar',
    adhkarIntro: 'Din ki shuruaat aur ikhtitam ke liye masnoon zikr.',
    morningTab: '☀ Subah',
    eveningTab: '🌙 Shaam',
    duroodTitle: 'Durood Sharif',
    duroodIntro: 'Nabi ﷺ par Durood aur Salam bhejein.',
    surahsTitle: 'Al-Fatihah aur Chhoti Suratein',
    surahsIntro: 'Padhein, sunein, samjhein aur ghaur karein.',
    wallTitle: 'Pinterest-Style Islamic Wallpapers aur Dua Board',
    wallIntro: 'Bina chehre/tasveer ke soft pastel Pinterest-style wallpapers aur download hone wala Dua Vision Board.',
    wallGalleryTab: 'Pinterest Wallpapers',
    wallVisionTab: 'Dua Vision Board',
    jannahTitle: 'Jannah, Jahannam aur Sunnah',
    jannahIntro: 'Qur’ani hawalon ke saath Jannat aur Jahannam ka bayan, Jannat ki auratein aur roz ki Sunnatein.',
    hereafterTab: 'Jannah & Jahannam',
    sourcesTitle: 'Mustanad Kitabein aur Hawale (Sources)',
    sourcesIntro: 'Qur’an Tafsir, Hadith, Adhkar, Seerah aur Islami Tarikh ke bharosemand hawale.',
    navWallpapers: 'Wallpapers',
    navSources: 'Sources',
    listen: 'Sunein',
    stop: 'Rokein',
    maleVoice: '♂ Male Qari',
    femaleVoice: '♀ Female Voice',
    copied: 'Copy ho gaya',
    rabbanaTab: '40 Rabbana',
    cycleBtn: '🌸 Mahwari (Period) Ibadat Guide',
    jummahTitle: '✨ Jummah Mubarak — Jumme ki Khas Yaaddihani',
    jummahDesc: 'Jumeraat Maghrib se Jumme ke ghuroob-e-aaftab tak: kasrat se Durood padhein (khas kar Asr ke baad) aur Maghrib se pehle qubooliyat ki ghadi mein dua maangein.',
    jummahDurood: 'Durood Bhejein',
    jummahDua: 'Dua ki Ghadi',
    isalTitle: '🤍 Marhumeen ke Liye Duayein (Isal-e-Sawab)',
    isalSubtitle: 'Guzre hue walidain aur azeezon ke liye masnoon duayein aur Sadaqah Jariyah.',
    dedicateBtn: 'Tasbih Sawab Bakhshish Karein',
    shareSadaqah: 'Sadaqah Jariyah Share Karein',
    dedicatedMsg: 'Allah is zikr ko qubool farmaye aur iska sawab pahunchaye:',
    nameSearchPlaceholder: 'Arabic, naam ya matlab search karein…',
    gratitudePlaceholder: 'Aaj main shukr guzar hoon…',
    kids: 'Bachche',
    family: 'Family / Bade',
    navHealing: 'Healing',
    healingTitle: 'Hausla, Shifa aur Zehni Sukoon',
    healingIntro: 'Islamic psychology, sukoon bhari saans wa zikr, masnoon Ruqyah aur ghabrahat/udaasi mein madad.',
    installApp: 'Offline App Download Karein',
    offlineMsg: 'Offline Mode Chalu Hai — Bina internet Qur’an, Duayein, Namaz Time aur Journal kaam kar rahe hain',
    hikmahAyahMeaning: '“Woh jise chahta hai Hikmah (samajh-boojh) ata farmata hai, aur jise Hikmah di gayi use beshak bahut badi bhalai mil gayi.” — Qur’an 2:269',
    navWuduSalah: 'Wudu & Namaz',
    wuduSalahTitle: 'Wudu aur Namaz Seekhne ki Aasan Guide',
    wuduSalahIntro: 'Step-by-step Wudu, Farz/Sunnat, aur poori Namaz padhne ka tariqa Arabic, matlab aur audio ke saath taaki ache se samajh aaye.',
    navProfile: 'Profile',
    profileTitle: 'Profile',
    profileIntro: 'Apni app preferences, language, theme aur reminder notifications yahan manage karein.',
    appPrefsTitle: 'App Preferences',
    profileLangLabel: 'App Language',
    profileLangHint: 'Language badalne par Daily Ayah, Hadith aur poori app turant update ho jaati hai.',
    themeLabel: 'Theme Palette',
    textSizeLabel: 'Text Size',
    pastEntriesTitle: 'Purani Entries (Past Reflections)',
    noEntriesYet: 'Abhi koi reflection save nahi hai. Upar likh kar Save dabayein.',
    ayahTitle: '✨ Ayah Reflect',
    hadithTitle: '🌿 Aaj ki Hadith',
    moodTitle: '💗 Aaj aapka dil kya mehsoos kar raha hai?',
    navExplore: 'Explore',
    exploreTitle: 'Al Hikmah Explore Karein',
    exploreIntro: 'Mental healing, Islamic games, Wudu & Namaz guide aur Deeni ilm — sab ek saath.',
    backToExplore: '← Explore par wapas',
    openHealingBtn: '🌸 Mental Healing & Sukoon Kholein →'
  },
  ar: {
    sisterTitle: 'نساء الدين | القانتات — للأخوات فقط',
    sisterText: 'مساحة مخصصة للأخوات للتواصل والتشجيع والتعلم معًا.',
    visit: 'انضمي لمجموعة الأخوات',
    adhkarTitle: 'أذكار الصباح والمساء',
    adhkarIntro: 'أذكار صحيحة مختصرة لبداية يومك ونهايته.',
    morningTab: '☀ الصباح',
    eveningTab: '🌙 المساء',
    duroodTitle: 'الصلاة على النبي ﷺ',
    duroodIntro: 'أكثري من الصلاة والسلام على رسول الله ﷺ.',
    surahsTitle: 'الفاتحة وقصار السور',
    surahsIntro: 'اقرئي واستمعي وتدبري معاني الآيات.',
    wallTitle: 'خلفيات بنترست إسلامية ولوحة الأدعية',
    wallIntro: 'خلفيات باستيل هادئة بأسلوب بنترست خالية من صور ذوات الأرواح، مع لوحة أدعية شخصية قابلة للتحميل.',
    wallGalleryTab: 'خلفيات بنترست',
    wallVisionTab: 'لوحة الأدعية',
    jannahTitle: 'الجنة والنار والسنة',
    jannahIntro: 'وصف الجنة والنار من القرآن الكريم مع المراجع، ونساء أهل الجنة، والسنن اليومية.',
    hereafterTab: 'الجنة والنار',
    sourcesTitle: 'المصادر والمراجع الموثوقة',
    sourcesIntro: 'أمهات كتب التفسير والحديث والأذكار والسيرة والتاريخ الإسلامي.',
    navWallpapers: 'الخلفيات',
    navSources: 'المصادر',
    listen: 'استماع',
    stop: 'إيقاف',
    maleVoice: '♂ قارئ',
    femaleVoice: '♀ صوت نسائي',
    copied: 'تم النسخ',
    rabbanaTab: '٤٠ ربنا',
    cycleBtn: '🌸 دليل العبادات أثناء العذر الشرعي',
    jummahTitle: '✨ جمعة مباركة — تذكير بسنن الجمعة',
    jummahDesc: 'من مغرب الخميس إلى غروب شمس الجمعة: أكثري من الصلاة على النبي ﷺ (وخاصة بعد العصر)، وتحري ساعة الاستجابة قبل المغرب.',
    jummahDurood: 'الصلاة على النبي',
    jummahDua: 'ساعة الاستجابة',
    isalTitle: '🤍 لأحبابنا الراحلين (إيصال الثواب)',
    isalSubtitle: 'أدعية مأثورة وأعمال صالحة تهدى للوالدين والأحبة المتوفين.',
    dedicateBtn: 'إهداء عدد التسبيح',
    shareSadaqah: 'مشاركة كصدقة جارية',
    dedicatedMsg: 'تقبل الله هذا الذكر وجعل ثوابه في ميزان:',
    nameSearchPlaceholder: 'ابحثي بالاسم أو المعنى…',
    gratitudePlaceholder: 'اليوم أحمد الله على…',
    kids: 'الأطفال',
    family: 'العائلة والكبار',
    navHealing: 'السكينة',
    healingTitle: 'السكينة والشفاء والدعم النفسي',
    healingIntro: 'علم النفس الإسلامي، وتنفس الذكر الهادئ، والرقية النبوية، وخطوط المساعدة للقلق والحزن.',
    installApp: 'تثبيت التطبيق بدون نت',
    offlineMsg: 'وضع عدم الاتصال نشط — القرآن والأدعية ومواقيت الصلاة والدفتر تعمل بدون إنترنت',
    hikmahAyahMeaning: '«يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ ۚ وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا» — سورة البقرة ٢:٢٦٩',
    navWuduSalah: 'الوضوء والصلاة',
    wuduSalahTitle: 'دليل الوضوء والصلاة خطوة بخطوة',
    wuduSalahIntro: 'شرح واضح ومبسط لصفة الوضوء والصلاة وعدد الركعات مع الأذكار الصحيحة والاستماع الصوتي.',
    navProfile: 'الملف',
    profileTitle: 'الملف الشخصي',
    profileIntro: 'اضبطي تفضيلات التطبيق واللغة والمظهر وتنبيهات التذكير اليومية.',
    appPrefsTitle: 'تفضيلات التطبيق',
    profileLangLabel: 'لغة التطبيق',
    profileLangHint: 'تتغير الآية اليومية والحديث وجميع أقسام التطبيق تلقائيًا عند تغيير اللغة.',
    themeLabel: 'المظهر',
    textSizeLabel: 'حجم النص',
    pastEntriesTitle: 'التأملات السابقة',
    noEntriesYet: 'لا توجد تدوينات محفوظة بعد. اكتبي في الأعلى واضغطي حفظ.',
    ayahTitle: '✨ تدبّر الآية اليومية',
    hadithTitle: '🌿 حديث اليوم',
    moodTitle: '💗 بمَ يشعر قلبك الآن؟',
    navExplore: 'استكشاف',
    exploreTitle: 'استكشفي الحكمة',
    exploreIntro: 'قسم السكينة والشفاء والألعاب الدينية ودليل الوضوء والصلاة والعلوم الشرعية في مكان واحد.',
    backToExplore: '→ العودة إلى الاستكشاف',
    openHealingBtn: '🌸 افتحي قسم السكينة والشفاء ←'
  },
  ur: {
    sisterTitle: 'ویمن آف دین | القانتات — صرف بہنوں کے لیے',
    sisterText: 'بہنوں کے لیے رابطے، حوصلہ افزائی اور دینی تعلیم کی مخصوص جگہ۔',
    visit: 'سسٹرز گروپ میں شامل ہوں',
    adhkarTitle: 'صبح و شام کے اذکار',
    adhkarIntro: 'دن کے آغاز اور اختتام کے لیے مختصر اور مستند اذکار۔',
    morningTab: '☀ صبح',
    eveningTab: '🌙 شام',
    duroodTitle: 'درود شریف',
    duroodIntro: 'نبی کریم ﷺ پر درود و سلام بھیجیں۔',
    surahsTitle: 'سورۃ الفاتحہ اور مختصر سورتیں',
    surahsIntro: 'پڑھیں، سنیں، سمجھیں اور غور کریں۔',
    wallTitle: 'پنٹریسٹ اسٹائل اسلامی وال پیپرز اور دعا بورڈ',
    wallIntro: 'بغیر چہرے و تصویر کے نرم پیسٹل پنٹریسٹ اسٹائل وال پیپرز اور ڈاؤن لوڈ ہونے والا دعا ویژن بورڈ۔',
    wallGalleryTab: 'پنٹریسٹ وال پیپرز',
    wallVisionTab: 'دعا ویژن بورڈ',
    jannahTitle: 'جنت، جہنم اور سنت',
    jannahIntro: 'قرآنی حوالوں کے ساتھ جنت و جہنم کا بیان، جنت کی خواتین اور روزمرہ سنتیں۔',
    hereafterTab: 'جنت اور جہنم',
    sourcesTitle: 'مستند مصادر و مراجع',
    sourcesIntro: 'تفسیرِ قرآن، احادیث، اذکار، سیرت اور اسلامی تاریخ کی مستند کتابیں۔',
    navWallpapers: 'وال پیپرز',
    navSources: 'مصادر',
    listen: 'سنیں',
    stop: 'روکیں',
    maleVoice: '♂ مرد قاری',
    femaleVoice: '♀ خواتین آواز',
    copied: 'کاپی ہو گیا',
    rabbanaTab: '۴۰ ربنا',
    cycleBtn: '🌸 مخصوص ایام میں عبادات کی رہنمائی',
    jummahTitle: '✨ جمعہ مبارک — جمعہ کی خاص یاددہانی',
    jummahDesc: 'جمعرات مغرب سے جمعہ غروبِ آفتاب تک: کثرت سے درود پڑھیں (خصوصاً عصر کے بعد) اور مغرب سے پہلے قبولیتِ دعا کی خاص گھڑی تلاش کریں۔',
    jummahDurood: 'درود بھیجیں',
    jummahDua: 'قبولیت کی گھڑی',
    isalTitle: '🤍 مرحومین کے لیے ایصالِ ثواب',
    isalSubtitle: 'فوت شدہ والدین اور عزیزوں کے لیے مسنون دعائیں اور صدقۂ جاریہ کے اعمال۔',
    dedicateBtn: 'تسبیح کا ثواب ہدیہ کریں',
    shareSadaqah: 'صدقۂ جاریہ کے طور پر شیئر کریں',
    dedicatedMsg: 'اللہ اس ذکر کو قبول فرمائے اور اس کا ثواب پہنچائے:',
    nameSearchPlaceholder: 'عربی، نام یا معنی تلاش کریں…',
    gratitudePlaceholder: 'آج میں شکر گزار ہوں…',
    kids: 'بچے',
    family: 'فیملی / بڑے',
    navHealing: 'شفاء و سکون',
    healingTitle: 'حوصلہ، شفاء اور ذہنی سکون',
    healingIntro: 'اسلامی نفسیات، پُرسکون سانس اور ذکر، مسنون رقیہ اور اضطراب و اداسی میں مدد۔',
    installApp: 'آف لائن ایپ ڈاؤن لوڈ کریں',
    offlineMsg: 'آف لائن موڈ فعال ہے — بغیر انٹرنیٹ قرآن، دعائیں، نماز کے اوقات اور جرنل دستیاب ہیں',
    hikmahAyahMeaning: '”وہ جسے چاہتا ہے حکمت عطا فرماتا ہے، اور جسے حکمت دی گئی اسے یقیناً بہت بڑی بھلائی مل گئی۔“ — سورۃ البقرہ ۲:۲۶۹',
    navWuduSalah: 'وضو اور نماز',
    wuduSalahTitle: 'وضو اور نماز کا مکمل و آسان طریقہ',
    wuduSalahIntro: 'وضو کے مراحل، فرائض و سنن، اور مکمل نماز کا طریقہ عربی، ترجمہ اور آواز کے ساتھ تاکہ آسانی سے سمجھ آ جائے۔',
    navProfile: 'پروفائل',
    profileTitle: 'پروفائل',
    profileIntro: 'ایپ کی ترجیحات، زبان، تھیم اور روزانہ یاددہانیاں یہاں ترتیب دیں۔',
    appPrefsTitle: 'ایپ کی ترجیحات',
    profileLangLabel: 'ایپ کی زبان',
    profileLangHint: 'زبان تبدیل کرنے سے روزانہ کی آیت، حدیث اور پوری ایپ خودکار طور پر اپڈیٹ ہو جاتی ہے۔',
    themeLabel: 'تھیم',
    textSizeLabel: 'تحریر کا سائز',
    pastEntriesTitle: 'گزشتہ تحریریں',
    noEntriesYet: 'ابھی کوئی تحریر محفوظ نہیں ہے۔ اوپر لکھیں اور محفوظ کریں دبائیں۔',
    ayahTitle: '✨ آج کی آیت پر غور',
    hadithTitle: '🌿 آج کی حدیث',
    moodTitle: '💗 آپ کا دل کیسا محسوس کر رہا ہے؟',
    navExplore: 'دریافت',
    exploreTitle: 'الحکمت دریافت کریں',
    exploreIntro: 'ذہنی سکون و شفاء، دینی کھیل، وضو و نماز گائیڈ اور دینی علوم ایک پُرسکون جگہ پر۔',
    backToExplore: '→ دریافت پر واپس جائیں',
    openHealingBtn: '🌸 ذہنی سکون و شفاء کھولیں ←'
  }
};

export const HIJRI_MONTHS: Record<Lang, string[]> = {
  en: ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'],
  ro: ['Muharram', 'Safar', 'Rabi-ul-Awwal', 'Rabi-us-Sani', 'Jumad-al-Ula', 'Jumad-al-Akhirah', 'Rajab', 'Sha‘ban', 'Ramzan', 'Shawwal', 'Zil-Qa‘dah', 'Zil-Hijjah'],
  hi: ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'],
  ar: ['محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'],
  ur: ['محرم الحرام', 'صفر المظفر', 'ربیع الاول', 'ربیع الثانی', 'جمادی الاولیٰ', 'جمادی الاخریٰ', 'رجب المرجب', 'شعبان المعظم', 'رمضان المبارک', 'شوال المکرم', 'ذوالقعدہ', 'ذوالحجہ']
};

export const DAWAH_AYAH = {
  a: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ',
  tr: 'Ud‘u ila sabili Rabbika bil-hikmati wal-maw‘izatil-hasanati wa jadilhum billati hiya ahsan.',
  ref: 'Surah An-Nahl 16:125',
  ayahCode: '016125',
  m: {
    en: 'Invite to the way of your Lord with wisdom (Al-Hikmah) and good instruction, and argue with them in a way that is best.',
    ro: 'Apne Rab ke raste ki taraf Hikmat (danaai) aur umdah nasihat ke saath bulayein, aur unse behtareen tareeqe se guftagu karein.',
    hi: 'Apne Rab ke raste ki taraf hikmat aur achhi nasihat ke saath bulayein, aur unse sabse behtareen tareeqe se baat karein.',
    ar: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ.',
    ur: 'اپنے رب کے راستے کی طرف حکمت اور عمدہ نصیحت کے ساتھ بلائیے، اور ان سے بہترین طریقے سے گفتگو کیجیے۔'
  } satisfies LStr
};

export const DAWAH_HADITHS = [
  {
    a: 'بَلِّغُوا عَنِّي وَلَوْ آيَةً',
    tr: 'Ballighu ‘anni wa law ayah.',
    ref: 'Sahih al-Bukhari 3461',
    m: {
      en: 'Convey from me (the message of Islam), even if it is only one verse.',
      ro: 'Meri taraf se (Deen ki baat) aage pahunchao, khwah woh ek hi Aayat kyun na ho.',
      hi: 'Meri taraf se pahuncha do, chahe ek hi aayat kyun na ho.',
      ar: 'بَلِّغُوا عَنِّي وَلَوْ آيَةً.',
      ur: 'میری طرف سے پہنچا دو، خواہ ایک ہی آیت کیوں نہ ہو۔'
    } satisfies LStr
  },
  {
    a: 'مَنْ دَعَا إِلَى هُدًى، كَانَ لَهُ مِنَ الأَجْرِ مِثْلُ أُجُورِ مَنْ تَبِعَهُ، لاَ يَنْقُصُ ذَلِكَ مِنْ أُجُورِهِمْ شَيْئًا',
    tr: 'Man da‘a ila hudan, kana lahu minal-ajri mithlu ujuri man tabi‘ahu, la yanqusu dhalika min ujurihim shay’a.',
    ref: 'Sahih Muslim 2674',
    m: {
      en: 'Whoever invites others to guidance will have a reward equal to the rewards of all those who follow it, without diminishing their rewards in the slightest.',
      ro: 'Jo shakhs kisi ko hidayat (neki) ki taraf bulata hai, to use un sab logon ke barabar sawab milta hai jo us par amal karein, aur unke sawab mein bhi koi kami nahi hoti.',
      hi: 'Jo kisi ko hidayat ki taraf bulata hai, usay amal karne walon ke barabar sawab milta hai aur unke sawab mein koi kami nahi hoti.',
      ar: 'مَنْ دَعَا إِلَى هُدًى، كَانَ لَهُ مِنَ الأَجْرِ مِثْلُ أُجُورِ مَنْ تَبِعَهُ، لاَ يَنْقُصُ ذَلِكَ مِنْ أُجُورِهِمْ شَيْئًا.',
      ur: 'جو شخص کسی کو ہدایت کی طرف بلائے تو اسے عمل کرنے والوں کے برابر ثواب ملتا ہے، اور ان کے ثواب میں بھی کوئی کمی نہیں ہوتی۔'
    } satisfies LStr
  },
  {
    a: 'فَوَاللَّهِ لَأَنْ يَهْدِيَ اللَّهُ بِكَ رَجُلًا وَاحِدًا خَيْرٌ لَكَ مِنْ أَنْ يَكُونَ لَكَ حُمْرُ النَّعَمِ',
    tr: 'Fawallahi la’an yahdiyallahu bika rajulan wahidan khayrun laka min an yakuna laka humrun-na‘am.',
    ref: 'Sahih al-Bukhari 2942 · Sahih Muslim 2406',
    m: {
      en: 'By Allah, if Allah guides even one person through you, that is better for you than owning the finest red camels (the greatest worldly wealth).',
      ro: 'Allah ki qasam! Agar Allah Ta‘ala tumhare zariye ek shakhs ko bhi hidayat de de, to woh tumhare liye surkh oonton (besh-qeemat daulat) se bhi behtar hai.',
      hi: 'Allah ki qasam! Agar Allah tumhare zariye ek shakhs ko bhi hidayat de de, to woh tumhare liye surkh oonton se bhi behtar hai.',
      ar: 'فَوَاللَّهِ لَأَنْ يَهْدِيَ اللَّهُ بِكَ رَجُلًا وَاحِدًا خَيْرٌ لَكَ مِنْ أَنْ يَكُونَ لَكَ حُمْرُ النَّعَمِ.',
      ur: 'اللہ کی قسم! اگر اللہ تمہارے ذریعے ایک شخص کو بھی ہدایت عطا فرما دے تو یہ تمہارے لیے سرخ اونٹوں سے بھی بہتر ہے۔'
    } satisfies LStr
  }
];

export const AYAHS_I18N = [
  {
    a: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    tr: 'Inna ma‘al-‘usri yusra',
    r: 'Surah Ash-Sharh 94:6',
    ayahCode: '094006',
    en: 'Indeed, with hardship comes ease.',
    hi: 'Beshak, mushkil ke saath aasani hai.',
    ar: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا.',
    ur: 'بے شک ہر مشکل کے ساتھ آسانی ہے۔',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah assures the Prophet ﷺ that relief accompanies hardship; the repetition reinforces hope and certainty.',
      hi: 'Tafsir Ibn Kathir: Allah Nabi ﷺ ko yaqeen dilata hai ki har mushkil ke saath aasani zaroor aati hai; do baar zikr ummeed aur yaqeen ko mazboot karta hai.',
      ar: 'تفسير ابن كثير: يطمئن الله نبيه ﷺ أن الفرج يصاحب الشدة، وتكرار البشارة يثبت الأمل واليقين.',
      ur: 'تفسیر ابن کثیر: اللہ تعالیٰ نبی ﷺ کو تسلی دیتا ہے کہ مشکل کے ساتھ ہی آسانی آتی ہے؛ تکرار امید اور یقین کو مضبوط کرتا ہے۔'
    }
  },
  {
    a: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
    tr: 'Fadhkuruni adhkurkum',
    r: 'Surah Al-Baqarah 2:152',
    ayahCode: '002152',
    en: 'So remember Me; I will remember you.',
    hi: 'Tum Mujhe yaad karo, Main tumhein yaad karunga.',
    ar: 'فَاذْكُرُونِي أَذْكُرْكُمْ.',
    ur: 'پس تم مجھے یاد کرو، میں تمہیں یاد کروں گا۔',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Remembrance of Allah is met with His remembrance, mercy, and gratitude.',
      hi: 'Tafsir Ibn Kathir: Banda jab Allah ko yaad karta hai to Allah usay apni rehmat aur shukr ke saath yaad farmata hai.',
      ar: 'تفسير ابن كثير: من ذكر الله بالثناء والطاعة ذكره الله بالرحمة والمغفرة.',
      ur: 'تفسیر ابن کثیر: جب بندہ اللہ کو یاد کرتا ہے تو اللہ اسے اپنی رحمت و عنایت کے ساتھ یاد فرماتا ہے۔'
    }
  },
  {
    a: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
    tr: 'Qul ya ‘ibadiyal-ladhina asrafu ‘ala anfusihim la taqnatu min rahmatillah',
    r: 'Surah Az-Zumar 39:53',
    ayahCode: '039053',
    en: 'Say, “O My servants who have transgressed against themselves, do not despair of the mercy of Allah.”',
    hi: 'Keh dijiye: Ae Mere bandon jinhone apni jaanon par zyadti ki hai, Allah ki rehmat se mayoos na ho.',
    ar: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ.',
    ur: 'کہہ دیجیے: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی، اللہ کی رحمت سے ناامید نہ ہو۔',
    tafsir: {
      en: 'Tafsir Ibn Kathir: A gentle call to every soul to repent and return; Allah forgives all sins when one sincerely turns back.',
      hi: 'Tafsir Ibn Kathir: Har gunahgar ke liye taubah aur wapsi ki dawat hai; sachchi taubah par Allah sab gunah maaf farma deta hai.',
      ar: 'تفسير ابن كثير: نداء عام لكل تائب يرجع إلى الله، فإن الله يغفر الذنوب جميعًا لمن تاب بصدق.',
      ur: 'تفسیر ابن کثیر: ہر گناہ گار کے لیے سچی توبہ کی دعوت ہے؛ اللہ سچے دل سے توبہ کرنے والے کے سب گناہ بخش دیتا ہے۔'
    }
  },
  {
    a: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    tr: 'Wa Huwa ma‘akum ayna ma kuntum',
    r: 'Surah Al-Hadid 57:4',
    ayahCode: '057004',
    en: 'And He is with you wherever you are.',
    hi: 'Aur tum jahan kahin bhi ho, Woh tumhare saath hai.',
    ar: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ.',
    ur: 'اور تم جہاں کہیں ہو وہ تمہارے ساتھ ہے۔',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah’s knowledge, watchfulness, and care encompass His servants wherever they may be.',
      hi: 'Tafsir Ibn Kathir: Allah ka ilm, nigehbani aur madad har jagah apne bandon ke saath hoti hai.',
      ar: 'تفسير ابن كثير: علم الله وبصره وإحاطته تشمل عباده في كل مكان.',
      ur: 'تفسیر ابن کثیر: اللہ کا علم، نگہبانی اور احاطہ ہر جگہ اپنے بندوں کے ساتھ ہے۔'
    }
  },
  {
    a: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    tr: 'Wa qul Rabbi zidni ‘ilma',
    r: 'Surah Ta-Ha 20:114',
    ayahCode: '020114',
    en: 'And say, “My Lord, increase me in knowledge.”',
    hi: 'Aur kaho: Ae mere Rab, mere ilm mein izafa farma.',
    ar: 'وَقُل رَّبِّ زِدْنِي عِلْمًا.',
    ur: 'اور دعا کیجیے: اے میرے رب! میرے علم میں اضافہ فرما۔',
    tafsir: {
      en: 'Tafsir Ibn Kathir: Allah directed His Prophet ﷺ to ask for an increase in beneficial knowledge, showing its noble rank.',
      hi: 'Tafsir Ibn Kathir: Allah ne apne Nabi ﷺ ko nafa dene wale ilm mein izafe ki dua sikhayi, jo ilm ki azmat dikhata hai.',
      ar: 'تفسير ابن كثير: أمر الله نبيه ﷺ بالاستزادة من العلم النافع، وفيه بيان لرفعة قدر العلم.',
      ur: 'تفسیر ابن کثیر: اللہ تعالیٰ نے نبی ﷺ کو نفع بخش علم میں اضافے کی دعا سکھائی جو علم کی فضیلت کی دلیل ہے۔'
    }
  }
];

export const HADITHS_I18N = [
  {
    a: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    tr: 'Ahabbul-a‘mali ilallahi adwamuha wa in qall',
    en: 'The most beloved deeds to Allah are those that are most consistent, even if they are small.',
    hi: 'Allah ko woh amal sabse zyada pasand hai jo hamesha kiya jaye, chahe thoda ho.',
    ar: 'أحبّ الأعمال إلى الله أدومها وإن قلّ.',
    ur: 'اللہ کے نزدیک سب سے پسندیدہ عمل وہ ہے جو پابندی سے کیا جائے، خواہ تھوڑا ہی ہو۔',
    ref: 'Sahih al-Bukhari 6464; Sahih Muslim 783'
  },
  {
    a: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
    tr: 'Al-kalimatut-tayyibatu sadaqah',
    en: 'A good word is charity.',
    hi: 'Achhi aur meethi baat kehna bhi sadaqah hai.',
    ar: 'الكلمة الطيبة صدقة.',
    ur: 'اچھی بات کہنا بھی صدقہ ہے۔',
    ref: 'Sahih al-Bukhari 2989; Sahih Muslim 1009'
  },
  {
    a: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    tr: 'La yu’minu ahadukum hatta yuhibba li-akhihi ma yuhibbu li-nafsih',
    en: 'None of you truly believes until he loves for his brother what he loves for himself.',
    hi: 'Tum mein se koi kamil iman wala nahi jab tak apne bhai ke liye wahi pasand na kare jo apne liye karta hai.',
    ar: 'لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.',
    ur: 'تم میں سے کوئی اس وقت تک کامل مومن نہیں ہو سکتا جب تک اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے کرتا ہے۔',
    ref: 'Sahih al-Bukhari 13; Sahih Muslim 45'
  },
  {
    a: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    tr: 'Man kana yu’minu billahi wal-yawmil-akhiri falyaqul khayran aw liyasmut',
    en: 'Whoever believes in Allah and the Last Day should speak good or remain silent.',
    hi: 'Jo Allah aur aakhirat par iman rakhta hai, woh bhalai ki baat kahe ya khamosh rahe.',
    ar: 'من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت.',
    ur: 'جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو اسے چاہیے کہ اچھی بات کہے یا خاموش رہے۔',
    ref: 'Sahih al-Bukhari 6018; Sahih Muslim 47'
  },
  {
    a: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَٰنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',
    tr: 'Ar-rahimuna yarhamuhumur-Rahman; irhamu man fil-ardi yarhamkum man fis-sama’',
    en: 'The merciful are shown mercy by the Most Merciful. Be merciful to those on earth, and the One above the heavens will have mercy upon you.',
    hi: 'Reham karne walon par Rahman reham karta hai. Zameen walon par reham karo, aasman wala tum par reham karega.',
    ar: 'الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء.',
    ur: 'رحم کرنے والوں پر رحمٰن رحم فرماتا ہے۔ زمین والوں پر رحم کرو، آسمان والا تم پر رحم فرمائے گا۔',
    ref: 'Jami` at-Tirmidhi 1924; Sunan Abi Dawud 4941'
  }
];

export const DHIKR_ITEMS = [
  { a: 'سُبْحَانَ اللَّهِ', tr: 'SubhanAllah', t: 33, label: { en: 'SubhanAllah', ro: 'SubhanAllah', hi: 'SubhanAllah', ar: 'سبحان الله', ur: 'سبحان اللہ' } },
  { a: 'الْحَمْدُ لِلَّهِ', tr: 'Alhamdulillah', t: 33, label: { en: 'Alhamdulillah', ro: 'Alhamdulillah', hi: 'Alhamdulillah', ar: 'الحمد لله', ur: 'الحمد للہ' } },
  { a: 'اللَّهُ أَكْبَرُ', tr: 'Allahu Akbar', t: 34, label: { en: 'Allahu Akbar', ro: 'Allahu Akbar', hi: 'Allahu Akbar', ar: 'الله أكبر', ur: 'اللہ اکبر' } },
  { a: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullah', t: 100, label: { en: 'Astaghfirullah', ro: 'Astaghfirullah', hi: 'Astaghfirullah', ar: 'أستغفر الله', ur: 'استغفر اللہ' } },
  { a: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', tr: 'SubhanAllahi wa bihamdihi, SubhanAllahil-‘Azim', t: 100, label: { en: 'SubhanAllahi wa bihamdihi...', ro: 'SubhanAllahi wa bihamdihi...', hi: 'SubhanAllahi wa bihamdihi...', ar: 'سبحان الله وبحمده، سبحان الله العظيم', ur: 'سبحان اللہ وبحمدہ، سبحان اللہ العظیم' } },
  { a: 'لَا إِلَٰهَ إِلَّا اللَّهُ', tr: 'La ilaha illallah', t: 100, label: { en: 'La ilaha illallah', ro: 'La ilaha illallah', hi: 'La ilaha illallah', ar: 'لا إله إلا الله', ur: 'لا الہ الا اللہ' } },
  { a: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', tr: 'La hawla wa la quwwata illa billah', t: 100, label: { en: 'La hawla wa la quwwata illa billah', ro: 'La hawla wa la quwwata illa billah', hi: 'La hawla wa la quwwata illa billah', ar: 'لا حول ولا قوة إلا بالله', ur: 'لا حول ولا قوۃ الا باللہ' } },
  { a: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', tr: 'Hasbunallahu wa ni‘mal-wakeel', t: 100, label: { en: 'Hasbunallahu wa ni‘mal-wakeel', ro: 'Hasbunallahu wa ni‘mal-wakeel', hi: 'Hasbunallahu wa ni‘mal-wakeel', ar: 'حسبنا الله ونعم الوكيل', ur: 'حسبنا اللہ ونعم الوکیل' } },
  { a: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ', tr: 'Allahumma salli ‘ala Muhammadin wa ‘ala aali Muhammad', t: 100, label: { en: 'Salawat / Durood Sharif', ro: 'Durood Sharif / Salawat', hi: 'Durood Sharif', ar: 'الصلاة على النبي ﷺ', ur: 'درود شریف' } },
  { a: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ', tr: 'SubhanAllahi wa bihamdihi ‘adada khalqihi...', t: 3, label: { en: 'SubhanAllahi ‘adada khalqihi (3x heavy)', ro: 'SubhanAllahi ‘adada khalqihi (3x)', hi: 'SubhanAllahi ‘adada khalqihi (3x)', ar: 'سبحان الله وبحمده عدد خلقه', ur: 'سبحان اللہ وبحمدہ عدد خلقہ' } }
];

export const WOMEN_I18N = [
  {
    a: 'خَدِيجَةُ بِنْتُ خُوَيْلِدٍ',
    n: { en: 'Khadijah bint Khuwaylid (RA)', hi: 'Khadijah bint Khuwaylid (RA)', ar: 'خديجة بنت خويلد رضي الله عنها', ur: 'حضرت خدیجہ بنت خویلدؓ' },
    story: {
      en: 'Khadijah (RA) was the first person to believe in the Messenger of Allah ﷺ. When he returned from the first revelation shaken, she comforted him, reminded him of his noble character, and supported the early message with conviction and generosity.',
      hi: 'Khadijah (RA) pehli shakhs thin jinhone Rasoolullah ﷺ par iman laya. Pehli wahi ke baad jab Aap ﷺ ghabra kar ghar aaye to unhone tasalli di, Aapke nek akhlaq yaad dilaye aur apne maal wa dil se Islam ki himayat ki.',
      ar: 'أول من آمن برسول الله ﷺ، واستقبلته عند نزول الوحي بالطمأنينة والثبات، وواسته بنفسها ومالها، وبقيت ذكراها عزيزة في قلبه ﷺ.',
      ur: 'حضرت خدیجہؓ سب سے پہلے ایمان لانے والی شخصیت تھیں۔ پہلی وحی کے بعد آپ ﷺ کو تسلی دی، آپ کے اخلاقِ کریمہ کی گواہی دی اور اپنے مال و جان سے دین کی نصرت کی۔'
    },
    salamArabic: 'فَإِذَا هِيَ أَتَتْكَ فَاقْرَأْ عَلَيْهَا السَّلَامَ مِنْ رَبِّهَا وَمِنِّي، وَبَشِّرْهَا بِبَيْتٍ فِي الْجَنَّةِ مِنْ قَصَبٍ، لَا صَخَبَ فِيهِ وَلَا نَصَبَ',
    salamTr: 'Fa-idha hiya atatka faqra’ ‘alayhas-salama min Rabbiha wa minni, wa bashshirha bi-baytin fil-jannati min qasab, la sakhaban fihi wa la nasab',
    salam: {
      en: 'Jibril (AS) said: “Convey to her Salaam from her Lord and from me, and give her glad tidings of a house in Paradise in which there is no noise and no fatigue.”',
      hi: 'Jibril (AS) ne kaha: “Unhein unke Rab ki taraf se aur meri taraf se Salam pahunchaiye aur Jannat mein moti ke ghar ki khushkhabri dijiye jahan na shor hoga na thakan.”',
      ar: 'قال جبريل عليه السلام: «اقرأ عليها السلام من ربها ومني، وبشّرها ببيت في الجنة من قصب لا صخب فيه ولا نصب».',
      ur: 'جبریلؑ نے فرمایا: انہیں ان کے رب کی طرف سے اور میری طرف سے سلام کہیے اور جنت میں موتی کے ایسے محل کی بشارت دیجیے جس میں نہ شور ہوگا نہ تھکاوٹ۔'
    },
    salamRef: 'Sahih al-Bukhari 3820',
    lessons: {
      en: ['Be the calm support of someone carrying a difficult responsibility.', 'Use wealth and skills in service of truth.', 'Faith includes loyalty and emotional generosity.'],
      hi: ['Zimmedari uthane walon ka sukoon aur sahara banein.', 'Maal aur salahiyat ko sachchai ki khidmat mein lagayein.', 'Iman mein wafadari aur narm-dili shamil hai.'],
      ar: ['كوني سندًا هادئًا لمن يحمل أمانة عظيمة.', 'سخّري مالكِ ومهاراتكِ لخدمة الحق.', 'الإيمان يجمع بين الوفاء والشجاعة ولين القلب.'],
      ur: ['ذمہ داری اٹھانے والوں کا پُرسکون سہارا بنیں۔', 'اپنے مال اور صلاحیتوں کو حق کی خدمت میں لگائیں۔', 'ایمان میں وفا، ہمت اور فراخ دلی شامل ہے۔']
    },
    ref: 'Sahih al-Bukhari 3, 3818; Sahih Muslim 2435'
  },
  {
    a: 'فَاطِمَةُ بِنْتُ مُحَمَّدٍ',
    n: { en: 'Fatimah bint Muhammad (RA)', hi: 'Fatimah bint Muhammad (RA)', ar: 'فاطمة بنت محمد رضي الله عنها', ur: 'حضرت فاطمہ بنت محمدؓ' },
    story: {
      en: 'Fatimah (RA), beloved daughter of the Prophet ﷺ, lived simply, worked with her own hands, and showed patience through hardship. She is a leader among the women of Paradise.',
      hi: 'Fatimah (RA), Nabi ﷺ ki pyari beti, sadgi se zindagi guzarti thin, khud ghar ka kaam kartin aur mushkilon par sabr kartin. Woh Jannat ki auraton ki sardar hain.',
      ar: 'ابنة النبي ﷺ الحبيبة، عاشت بالزهد والعمل بيدها والصبر في الشدائد، وهي سيدة نساء أهل الجنة.',
      ur: 'نبی ﷺ کی پیاری صاحبزادی حضرت فاطمہؓ نے سادگی، محنت اور صبر کے ساتھ زندگی گزاری؛ آپ جنت کی خواتین کی سردار ہیں۔'
    },
    lessons: {
      en: ['A life of dignity does not depend on luxury.', 'Care for family while staying devoted to Allah.', 'Sincerity outweighs outward status.'],
      hi: ['Izzat ki zindagi aish-o-aaram par munhasir nahi.', 'Ghar ki khidmat ke saath Allah ki ibadat qaim rakhein.', 'Ikhlas aur sabr har darje se badhkar hai.'],
      ar: ['الحياة الكريمة لا تتوقف على الترف.', 'ارعي أسرتكِ مع دوام الصلة بالله.', 'الإخلاص والصبر أعظم من المظاهر.'],
      ur: ['باعزت زندگی آسائشوں کی محتاج نہیں۔', 'خاندان کی خدمت کے ساتھ اللہ سے تعلق مضبوط رکھیں۔', 'اخلاص اور صبر ظاہری شان سے بڑھ کر ہیں۔']
    },
    ref: 'Sahih al-Bukhari 3623, 3624, 3767; Sahih Muslim 2450'
  },
  {
    a: 'مَرْيَمُ بِنْتُ عِمْرَانَ',
    n: { en: 'Maryam bint Imran (AS)', hi: 'Maryam bint Imran (AS)', ar: 'مريم بنت عمران عليها السلام', ur: 'حضرت مریم بنت عمرانؑ' },
    story: {
      en: 'Maryam (AS) was devoted to worship, truthfulness, and purity. When tested with the miraculous birth of Isa (AS), she trusted Allah completely and Allah vindicated her.',
      hi: 'Maryam (AS) ibadat, sachchai aur pakdamani ki misaal thin. Isa (AS) ki mo‘jizati paidaish ke sakht imtihan mein unhone Allah par poora bharosa rakha.',
      ar: 'نذرت نفسها للعبادة والطهر والصدق، وتوكلت على الله في أعظم ابتلاء فأيّدها الله وأنطق ابنها عيسى عليه السلام بالحق.',
      ur: 'حضرت مریمؑ عبادت، سچائی اور پاکدامنی کی مثال تھیں۔ حضرت عیسیٰؑ کی معجزاتی ولادت کی آزمائش میں اللہ پر کامل بھروسہ رکھا۔'
    },
    lessons: {
      en: ['Guard devotion and integrity under pressure.', 'Trust Allah when trials seem impossible.', 'Allah honours sincere servants.'],
      hi: ['Mushkil haalat mein bhi apni ibadat aur izzat ki hifazat karein.', 'Jab koi raasta na dikhe tab bhi Allah par bharosa rakhein.', 'Allah mukhlis bandon ko izzat deta hai.'],
      ar: ['حافظي على عبادتكِ وعفتكِ مهما اشتدت الضغوط.', 'توكلي على الله عندما تضيق الأسباب.', 'الله يرفع شأن الصادقات.'],
      ur: ['دباؤ میں بھی عبادت اور کردار کی حفاظت کریں۔', 'جب اسباب نہ ہوں تب بھی اللہ پر توکل رکھیں۔', 'اللہ مخلص بندوں کو عزت دیتا ہے۔']
    },
    ref: 'Qur’an 3:35–47; 19:16–36; 66:12; Tirmidhi 3878'
  },
  {
    a: 'آسِيَةُ بِنْتُ مُزَاحِمٍ',
    n: { en: 'Asiyah bint Muzahim (RA)', hi: 'Asiyah bint Muzahim (RA)', ar: 'آسية بنت مزاحم رضي الله عنها', ur: 'حضرت آسیہ بنت مزاحمؓ' },
    story: {
      en: 'Asiyah (RA), wife of Pharaoh, chose faith over tyranny and luxury. She sheltered Musa (AS) and prayed: “My Lord, build for me near You a house in Paradise.”',
      hi: 'Asiyah (RA) ne Firaun ke mehal ke zulm aur aish ko chhod kar iman ko chuna. Musa (AS) ki hifazat ki aur Allah ke qareeb Jannat mein ghar maanga.',
      ar: 'آثرت الإيمان على قصر فرعون وظلمه، وحمت موسى عليه السلام، ودعت ربها أن يبني لها عنده بيتًا في الجنة.',
      ur: 'حضرت آسیہؓ نے فرعون کے محل اور آسائشوں کے بجائے ایمان کو چنا، حضرت موسیٰؑ کی حفاظت کی اور جنت میں اللہ کے قرب کی دعا مانگی۔'
    },
    lessons: {
      en: ['Faith is not limited by your surroundings.', 'Choose Allah’s pleasure over status.', 'Ask for nearness to Allah.'],
      hi: ['Aapka iman aas-paas ke mahaul ka mohtaj nahi.', 'Dunya ke rutbe se zyada Allah ki raza ko chunein.', 'Allah ke qurb ki dua maangein.'],
      ar: ['إيمانكِ لا تحدده البيئة من حولكِ.', 'قدّمي رضا الله على الجاه والمال.', 'اطلبي القرب من الله في الدعاء.'],
      ur: ['آپ کا ایمان ماحول کا محتاج نہیں۔', 'دنیاوی مرتبے کے بجائے اللہ کی رضا کو ترجیح دیں۔', 'دعا میں اللہ کا قرب مانگیں۔']
    },
    ref: 'Qur’an 28:9; 66:11; Sahih al-Bukhari 3411'
  }
];

export const SUNNAHS_I18N = [
  { n: { en: 'Begin with Bismillah', hi: 'Bismillah se shuru karein', ar: 'التسمية بالبسملة', ur: 'بسم اللہ سے آغاز کریں' }, d: { en: 'Say “Bismillah” before beginning everyday actions such as eating.', hi: 'Khane aur har achhe kaam se pehle “Bismillah” kahein.', ar: 'قول «بسم الله» عند البدء بالطعام والأعمال الطيبة.', ur: 'کھانے اور ہر اچھے کام سے پہلے بسم اللہ پڑھیں۔' }, r: 'Sahih al-Bukhari 5376; Sahih Muslim 2022' },
  { n: { en: 'Eat with the right hand', hi: 'Seedhe haath se khayein', ar: 'الأكل باليمين', ur: 'دائیں ہاتھ سے کھائیں' }, d: { en: 'The Prophet ﷺ taught: mention Allah’s name, eat with the right hand, and eat from what is nearest.', hi: 'Nabi ﷺ ne sikhaya: Allah ka naam lo, seedhe haath se khao aur apne saamne se khao.', ar: 'علّم النبي ﷺ: «سمِّ الله، وكل بيمينك، وكل مما يليك».', ur: 'نبی ﷺ نے فرمایا: اللہ کا نام لو، دائیں ہاتھ سے کھاؤ اور اپنے سامنے سے کھاؤ۔' }, r: 'Sahih al-Bukhari 5376; Sahih Muslim 2022' },
  { n: { en: 'Greet with Salam', hi: 'Salam phailayein', ar: 'إفشاء السلام', ur: 'سلام کو عام کریں' }, d: { en: 'Spread the greeting of peace when meeting fellow Muslims.', hi: 'Jab kisi se milein to “Assalamu Alaikum” keh kar salamati ki dua dein.', ar: 'تحية المسلمين بالسلام عند اللقاء.', ur: 'مسلمانوں سے ملاقات پر سلام کہیں۔' }, r: 'Sahih Muslim 54; Jami` at-Tirmidhi 2688' },
  { n: { en: 'Smile and speak kindly', hi: 'Muskurayein aur achhi baat kahein', ar: 'التبسم والكلمة الطيبة', ur: 'مسکرائیں اور اچھی بات کہیں' }, d: { en: 'A smile to your sister/brother is charity; a good word is charity.', hi: 'Muskurana aur meethi baat kehna bhi sadaqah hai.', ar: 'تبسمك في وجه أخيك صدقة والكلمة الطيبة صدقة.', ur: 'مسکرانا اور اچھی بات کہنا بھی صدقہ ہے۔' }, r: 'Jami` at-Tirmidhi 1956; Sahih al-Bukhari 2989' },
  { n: { en: 'Use the right side for noble actions', hi: 'Achhe kaamon mein daayein se shuru karein', ar: 'التيامن في الأمور الطيبة', ur: 'نیک کاموں میں دائیں طرف سے ابتدا کریں' }, d: { en: 'The Prophet ﷺ loved starting from the right in wearing shoes, combing hair, and wudu.', hi: 'Nabi ﷺ joota pehanne, kanghi karne aur wudu mein seedhi taraf se shuruaat pasand karte the.', ar: 'كان النبي ﷺ يعجبه التيامن في تنعّله وترجّله وطهوره.', ur: 'نبی ﷺ جوتا پہننے، کنگھی کرنے اور وضو میں دائیں طرف سے ابتدا پسند فرماتے تھے۔' }, r: 'Sahih al-Bukhari 168; Sahih Muslim 268' },
  { n: { en: 'Keep a regular portion of Qur’an', hi: 'Qur’an ka rozana wird rakhein', ar: 'ورد يومي من القرآن', ur: 'قرآنِ مجید کا روزانہ معمول رکھیں' }, d: { en: 'Choose a consistent daily portion rather than overburdening yourself.', hi: 'Rozana thoda hi sahi, magar pabandi se Qur’an padhein.', ar: 'المحافظة على ورد ثابت وإن قلّ.', ur: 'تھوڑا ہی سہی مگر روزانہ پابندی سے قرآن پڑھیں۔' }, r: 'Sahih al-Bukhari 6464; Sahih Muslim 783' },
  { n: { en: 'Make dua before sleeping', hi: 'Sone se pehle dua padhein', ar: 'أذكار النوم', ur: 'سونے سے پہلے دعا پڑھیں' }, d: { en: 'Recite bedtime supplications and sleep on your right side with wudu when able.', hi: 'Wudu karke, sone ki dua padhein aur daayein karwat par soyein.', ar: 'قراءة أذكار النوم والاضطجاع على الشق الأيمن على طهارة.', ur: 'وضو کر کے سونے کی دعا پڑھیں اور دائیں کروٹ لیٹیں۔' }, r: 'Sahih al-Bukhari 247; Sahih Muslim 2710' },
  { n: { en: 'Say Alhamdulillah after sneezing', hi: 'Chheenk aane par Alhamdulillah kahein', ar: 'حمد الله عند العطاس', ur: 'چھینک آنے پر الحمد للہ کہیں' }, d: { en: 'The one who sneezes praises Allah; the listener replies “YarhamukAllah”.', hi: 'Chheenkne wala Alhamdulillah kahe aur sunne wala YarhamukAllah kahe.', ar: 'يقول العاطس الحمد لله ويرد السامع يرحمك الله.', ur: 'چھینکنے والا الحمد للہ کہے اور سننے والا یرحمک اللہ کہے۔' }, r: 'Sahih al-Bukhari 6224; Sahih Muslim 2991' },
  { n: { en: 'Visit the sick', hi: 'Beemar ki iyadat karein', ar: 'عيادة المريض', ur: 'مریض کی عیادت کریں' }, d: { en: 'Visiting the sick is a right of believers and a deed of mercy.', hi: 'Beemar ka haal puchna aur unke liye shifa ki dua karna badi rehmat ka kaam hai.', ar: 'عيادة المريض من حقوق المسلم وأبواب الرحمة.', ur: 'مریض کی عیادت مسلمان کا حق اور رحمت کا عمل ہے۔' }, r: 'Sahih Muslim 2162' },
  { n: { en: 'Be gentle with family', hi: 'Ghar walon se narmi aur husn-e-sulook', ar: 'الرفق بالأهل', ur: 'اہلِ خانہ کے ساتھ نرمی اور حسنِ سلوک' }, d: { en: 'The best of you are those who are best to their families.', hi: 'Tum mein se behtareen woh hai jo apne ghar walon ke saath achha hai.', ar: 'خيركم خيركم لأهله.', ur: 'تم میں بہترین وہ ہے جو اپنے گھر والوں کے ساتھ اچھا ہو۔' }, r: 'Jami` at-Tirmidhi 3895' },
  { n: { en: 'Pray Witr', hi: 'Namaz-e-Witr ada karein', ar: 'صلاة الوتر', ur: 'نمازِ وتر کا اہتمام کریں' }, d: { en: 'Keep Witr as a regular night prayer.', hi: 'Raat mein sone se pehle ya tahajjud mein Witr ki namaz zaroor padhein.', ar: 'المحافظة على صلاة الوتر في الليل.', ur: 'رات کو نمازِ وتر کی پابندی کریں۔' }, r: 'Sahih al-Bukhari 998; Sahih Muslim 751' },
  { n: { en: 'Remember Allah after salah', hi: 'Har namaz ke baad Tasbih karein', ar: 'الأذكار بعد الصلاة', ur: 'نماز کے بعد اذکار کا اہتمام' }, d: { en: 'Recite SubhanAllah (33), Alhamdulillah (33), Allahu Akbar (33) after obligatory prayers.', hi: 'Har farz namaz ke baad 33 baar SubhanAllah, 33 baar Alhamdulillah aur 33 baar Allahu Akbar padhein.', ar: 'التسبيح والتحميد والتكبير دبر كل صلاة مكتوبة.', ur: 'ہر فرض نماز کے بعد ۳۳ بار سبحان اللہ، ۳۳ بار الحمد للہ اور ۳۳ بار اللہ اکبر پڑھیں۔' }, r: 'Sahih Muslim 597' }
];

export const SAYYID_LINES = [
  {
    a: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ',
    tr: 'Allahumma Anta Rabbi la ilaha illa Anta,',
    en: 'O Allah, You are my Lord, none has the right to be worshipped except You,',
    ro: 'Ae Allah! Tu mera Rab hai, Tere siwa koi mabood-e-barhaq nahi,',
    hi: 'Ya Allah, Tu mera Rab hai, Tere siwa koi ibadat ke laiq nahi,',
    ur: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبودِ برحق نہیں،'
  },
  {
    a: 'خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ',
    tr: 'Khalaqtani wa ana ‘abduka, wa ana ‘ala ‘ahdika',
    en: 'You created me and I am Your servant, and I abide to Your covenant',
    ro: 'Tu ne mujhe paida farmaya aur main Tera banda hoon, aur Tere ahd par qaim hoon',
    hi: 'Tune mujhe paida kiya aur main Tera banda hoon, aur Tere ahd par qaim hoon',
    ur: 'تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں اور میں تیرے عہد پر قائم ہوں'
  },
  {
    a: 'وَوَعْدِكَ مَا اسْتَطَعْتُ',
    tr: 'wa wa‘dika mastata‘tu,',
    en: 'and promise [to honour it] as best I can,',
    ro: 'aur apni istita‘at ke mutabiq Tere wade par qaim hoon,',
    hi: 'aur apni taaqat bhar Tere wade par qaim hoon,',
    ur: 'اور اپنی طاقت کے مطابق تیرے وعدے پر قائم ہوں،'
  },
  {
    a: 'أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ',
    tr: 'A‘udhu bika min sharri ma sana‘tu,',
    en: 'I take refuge in You from the evil of which I committed',
    ro: 'Main apne kiye hue bure aamal ke shar se Teri panah maangta hoon,',
    hi: 'Main apne kiye hue har bure kaam ke shar se Teri panah maangta hoon,',
    ur: 'میں اپنے کیے ہوئے برے اعمال کے شر سے تیری پناہ مانگتا ہوں،'
  },
  {
    a: 'أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي',
    tr: 'Abu’u laka bi-ni‘matika ‘alayya, wa abu’u laka bi-dhanbi,',
    en: 'I acknowledge Your favour upon me and I acknowledge my sin,',
    ro: 'Main apne upar Teri nematon ka iqrar karta hoon aur apne gunahon ka bhi iqrar karta hoon,',
    hi: 'Main mujh par Teri nematon ka iqrar karta hoon aur apne gunah ka bhi iqrar karta hoon,',
    ur: 'میں اپنے اوپر تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا بھی اقرار کرتا ہوں،'
  },
  {
    a: 'فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    tr: 'Faghfir li fa-innahu la yaghfirudh-dhunuba illa Anta.',
    en: 'so forgive me, for verily none can forgive sins except You',
    ro: 'Pas mujhe bakhsh de kyunki Tere siwa koi gunah maaf nahi kar sakta.',
    hi: 'Pas mujhe bakhsh de, kyunki Tere siwa koi gunah nahi bakhsh sakta.',
    ur: 'پس مجھے بخش دے کیونکہ تیرے سوا کوئی گناہ معاف نہیں کر سکتا۔'
  }
];

export const ADHKAR_I18N = (morning: boolean) => [
  {
    a: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    tr: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum, la ta’khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard, man dhal-ladhi yashfa‘u ‘indahu illa bi-idhnih, ya‘lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi-shay’in min ‘ilmihi illa bi-ma sha’, wasi‘a kursiyyuhus-samawati wal-ard, wa la ya’uduhu hifzuhuma, wa Huwal-‘Aliyyul-‘Azim.',
    count: 1,
    ref: 'Qur’an 2:255 · Sahih al-Bukhari 2311',
    m: {
      en: 'Ayat al-Kursi: Allah—there is no deity except Him, the Ever-Living, the Sustainer of all existence...',
      hi: 'Ayat al-Kursi: Allah woh hai jiske siwa koi mabood nahi, woh hamesha zinda aur sab ko thaamne wala hai...',
      ar: 'آية الكرسي: الله لا إله إلا هو الحي القيوم...',
      ur: 'آیت الکرسی: اللہ وہ ہے جس کے سوا کوئی معبود نہیں، ہمیشہ زندہ اور سب کا نگہبان ہے۔'
    }
  },
  {
    a: 'قُلْ هُوَ اللَّهُ أَحَدٌ · قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ · قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    tr: 'Qul Huwallahu Ahad (Surah 112) · Qul a‘udhu bi-Rabbil-falaq (Surah 113) · Qul a‘udhu bi-Rabbin-nas (Surah 114)',
    count: 3,
    ref: 'Sunan Abi Dawud 5082; Jami` at-Tirmidhi 3575',
    m: {
      en: 'Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas three times each for Allah’s protection.',
      hi: 'Hifazat ke liye Surah Ikhlas, Falaq aur Naas 3-3 baar padhein.',
      ar: 'قراءة الإخلاص والفلق والناس ثلاث مرات للحفظ.',
      ur: 'حفاظت کے لیے سورۃ الاخلاص، الفلق اور الناس تین تین مرتبہ پڑھیں۔'
    }
  },
  {
    a: morning
      ? 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ'
      : 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    tr: morning
      ? 'Asbahna wa asbahal-mulku lillahi wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ‘ala kulli shay’in qadir.'
      : 'Amsayna wa amsal-mulku lillahi wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ‘ala kulli shay’in qadir.',
    count: 1,
    ref: 'Sahih Muslim 2723',
    m: {
      en: `We have entered the ${morning ? 'morning' : 'evening'} and all dominion belongs to Allah. All praise is for Allah; there is no god but Allah alone.`,
      hi: `Humne ${morning ? 'subah' : 'shaam'} ki aur saari badshahi Allah ke liye hai. Sab tareef Allah ki hai, uske siwa koi mabood nahi.`,
      ar: morning ? 'أصبحنا وأصبح الملك لله، لا شريك له وهو على كل شيء قدير.' : 'أمسينا وأمسى الملك لله، لا شريك له وهو على كل شيء قدير.',
      ur: `ہم نے ${morning ? 'صبح' : 'شام'} کی اور ساری بادشاہی اللہ کے لیے ہے، تمام تعریف اللہ کے لیے ہے، اس کا کوئی شریک نہیں۔`
    }
  },
  {
    a: morning
      ? 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ'
      : 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    tr: morning
      ? 'Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilaykan-nushur.'
      : 'Allahumma bika amsayna wa bika asbahna wa bika nahya wa bika namutu wa ilaykal-masir.',
    count: 1,
    ref: 'Jami` at-Tirmidhi 3391; Sunan Abi Dawud 5068',
    m: {
      en: `O Allah, by You we enter the ${morning ? 'morning and evening' : 'evening and morning'}, by You we live and die, and to You is the ${morning ? 'resurrection' : 'final return'}.`,
      hi: `Ya Allah, Teri madad se hum ${morning ? 'subah-shaam' : 'shaam-subah'} karte hain, jeete aur marte hain aur Teri hi taraf lautna hai.`,
      ar: morning ? 'اللهم بك أصبحنا وبك أمسينا وإليك النشور.' : 'اللهم بك أمسينا وبك أصبحنا وإليك المصير.',
      ur: `اے اللہ! تیرے ہی حکم سے ہم ${morning ? 'صبح و شام' : 'شام و صبح'} کرتے، جیتے اور مرتے ہیں اور تیری ہی طرف لوٹنا ہے۔`
    }
  },
  {
    a: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    tr: 'Bismillahil-ladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami‘ul-‘Alim.',
    count: 3,
    ref: 'Sunan Abi Dawud 5088; Jami` at-Tirmidhi 3388',
    m: {
      en: 'In the name of Allah, with whose name nothing on earth or in heaven can harm, and He is the All-Hearing, All-Knowing.',
      hi: 'Allah ke naam se jiske saath zameen o aasman ki koi cheez nuqsan nahi pahuncha sakti, aur Woh sab sunne aur jaanne wala hai.',
      ar: 'بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.',
      ur: 'اللہ کے نام سے جس کے نام کے ساتھ زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی اور وہ سننے والا جاننے والا ہے۔'
    }
  },
  {
    a: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ نَبِيًّا',
    tr: 'Raditu billahi Rabba, wa bil-Islami dina, wa bi-Muhammadin nabiyya.',
    count: 3,
    ref: 'Sunan Abi Dawud 5072; Jami` at-Tirmidhi 3389',
    m: {
      en: 'I am pleased with Allah as Lord, Islam as religion, and Muhammad ﷺ as Prophet.',
      hi: 'Main Allah ko Rab maan kar, Islam ko Deen maan kar aur Muhammad ﷺ ko Nabi maan kar raazi hoon.',
      ar: 'رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا.',
      ur: 'میں اللہ کے رب ہونے، اسلام کے دین ہونے اور محمد ﷺ کے نبی ہونے پر راضی ہوں۔'
    }
  },
  ...(!morning ? [{
    a: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    tr: 'A‘udhu bi-kalimatillahit-tammati min sharri ma khalaq.',
    count: 3,
    ref: 'Sahih Muslim 2709; Jami` at-Tirmidhi 3604',
    m: {
      en: 'I seek refuge in the perfect words of Allah from the evil of what He created.',
      hi: 'Main Allah ke mukammal kalimaat ki panah maangta hoon har makhlooq ki burai se.',
      ar: 'أعوذ بكلمات الله التامات من شر ما خلق.',
      ur: 'میں اللہ کے کامل کلمات کی پناہ مانگتا ہوں اس کی مخلوق کے شر سے۔'
    }
  }] : []),
  {
    a: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    tr: 'SubhanAllahi wa bihamdih.',
    count: 100,
    ref: 'Sahih Muslim 2692',
    m: {
      en: 'Glory and praise be to Allah.',
      hi: 'Allah paak hai aur sab tareef usi ke liye hai.',
      ar: 'سبحان الله وبحمده.',
      ur: 'اللہ پاک ہے اور تمام تعریف اسی کے لیے ہے۔'
    }
  }
];

export const SURAHS_I18N = [
  {
    num: 1,
    name: 'Al-Fatihah (1)',
    a: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    tr: 'Bismillahir-Rahmanir-Rahim. Alhamdu lillahi Rabbil-‘alamin. Ar-Rahmanir-Rahim. Maliki yawmid-din. Iyyaka na‘budu wa iyyaka nasta‘in. Ihdinas-siratal-mustaqim. Siratal-ladhina an‘amta ‘alayhim ghayril-maghdubi ‘alayhim wa lad-dallin.',
    tafsir: {
      en: 'Al-Fatihah opens the Qur’an and is recited in every rak‘ah of prayer. It praises Allah, affirms His mercy and sovereignty on Judgement Day, declares devotion and reliance upon Him alone, and asks for guidance to the straight path (Muslim 395).',
      hi: 'Al-Fatiha Qur’an ki shuruaat hai aur har rakat mein padhi jaati hai. Ismein Allah ki hamd, uski rehmat aur Qayamat ke din uski badshahi ka iqrar hai, phir sirf usi ki ibadat o madad aur seedhe raaste ki dua hai (Muslim 395).',
      ar: 'فاتحة الكتاب وتُقرأ في كل ركعة؛ تبدأ بحمد الله والاعتراف برحمته وملكه يوم الدين وإخلاص العبادة له، وتختم بطلب الهداية إلى الصراط المستقيم (مسلم 395).',
      ur: 'سورۃ الفاتحہ قرآن کا آغاز ہے اور نماز کی ہر رکعت میں پڑھی جاتی ہے۔ اس میں اللہ کی حمد، رحمت، روزِ جزا کی بادشاہی، خالص عبادت اور سیدھے راستے کی دعا ہے (مسلم ۳۹۵)۔'
    }
  },
  {
    num: 103,
    name: 'Al-Asr (103)',
    a: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    tr: 'Wal-‘asr. Innal-insana lafi khusr. Illal-ladhina amanu wa ‘amilus-salihati wa tawasaw bil-haqqi wa tawasaw bis-sabr.',
    tafsir: {
      en: 'Allah swears by time that humanity is in loss except those who have faith, do righteous deeds, and encourage one another toward truth and patience.',
      hi: 'Allah waqt ki qasam kha kar farmata hai ki insan nuqsan mein hai, siwaye unke jo iman layein, nek amal karein aur ek doosre ko haq aur sabr ki nasihat karein.',
      ar: 'أقسم الله بالعصر أن الإنسان في خسران إلا أهل الإيمان والعمل الصالح والتواصي بالحق والصبر.',
      ur: 'اللہ زمانے کی قسم کھا کر فرماتا ہے کہ انسان خسارے میں ہے، سوائے ان کے جو ایمان لائے، نیک عمل کیے اور حق و صبر کی نصیحت کی۔'
    }
  },
  {
    num: 108,
    name: 'Al-Kawthar (108)',
    a: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    tr: 'Inna a‘taynakal-kawthar. Fasalli li-Rabbika wanhar. Inna shani’aka huwal-abtar.',
    tafsir: {
      en: 'Allah gifted the Prophet ﷺ abundant good including Al-Kawthar in Paradise (Muslim 400); gratitude is shown through sincere prayer and sacrifice.',
      hi: 'Allah ne Nabi ﷺ ko be-shumar khair aur Jannat ki nehar Al-Kawthar ata ki (Muslim 400); uska shukr namaz aur qurbani se ada kiya jata hai.',
      ar: 'أعطى الله نبيه ﷺ الخير الكثير ونهر الكوثر في الجنة (مسلم 400)، وشكر ذلك بالصلاة والنسك لله.',
      ur: 'اللہ نے نبی ﷺ کو خیرِ کثیر اور جنت کی نہر کوثر عطا فرمائی (مسلم ۴۰۰)، جس کا شکر نماز اور قربانی سے ادا ہوتا ہے۔'
    }
  },
  {
    num: 109,
    name: 'Al-Kafirun (109)',
    a: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    tr: 'Qul ya ayyuhal-kafirun. La a‘budu ma ta‘budun. Wa la antum ‘abiduna ma a‘bud. Wa la ana ‘abidun ma ‘abadtum. Wa la antum ‘abiduna ma a‘bud. Lakum dinukum wa liya din.',
    tafsir: {
      en: 'A clear declaration of pure monotheism (Tawhid): worship belongs to Allah alone with complete clarity and dignity.',
      hi: 'Tawhid ka saaf elaan: ibadat sirf ek Allah ke liye hai aur shirk se mukammal be-ta‘alluqi hai.',
      ar: 'براءة تامة من الشرك وإعلان صريح بأن العبادة لله وحده.',
      ur: 'توحید کا واضح اعلان کہ عبادت صرف ایک اللہ کی ہے اور شرک سے مکمل براءت ہے۔'
    }
  },
  {
    num: 110,
    name: 'An-Nasr (110)',
    a: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا',
    tr: 'Idha ja’a nasrullahi wal-fath. Wa ra’aytan-nasa yadkhuluna fi dinillahi afwaja. Fasabbih bi-hamdi Rabbika wastaghfirh, innahu kana tawwaba.',
    tafsir: {
      en: 'When victory comes, the believer responds with humility: glorifying Allah, praising Him, and seeking His forgiveness (Bukhari 4968).',
      hi: 'Jab kamyabi aur fatah mile to gharoor ke bajaye Allah ki tasbih, hamd aur istighfar karna chahiye (Bukhari 4968).',
      ar: 'عند النصر والفتح يكون الجواب بالتواضع والتسبيح والحمد والاستغفار (البخاري 4968).',
      ur: 'جب فتح اور کامیابی حاصل ہو تو عاجزی کے ساتھ اللہ کی تسبیح، حمد اور استغفار کرنا چاہیے (بخاری ۴۹۶۸)۔'
    }
  },
  {
    num: 112,
    name: 'Al-Ikhlas (112)',
    a: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    tr: 'Qul Huwallahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.',
    tafsir: {
      en: 'Allah is One, the Eternal Refuge; He has no parents or children and nothing compares to Him. Equal to a third of the Qur’an in reward (Bukhari 5013).',
      hi: 'Allah ek hai, be-niyaz hai, na uski koi aulaad hai na woh kisi se paida hua. Sawab mein tihai Qur’an ke barabar hai (Bukhari 5013).',
      ar: 'توحيد خالص لله الواحد الصمد، وتعدل ثلث القرآن في الأجر (البخاري 5013).',
      ur: 'اللہ ایک ہے، بے نیاز ہے، نہ اس کی کوئی اولاد ہے نہ وہ کسی سے پیدا ہوا۔ ثواب میں تہائی قرآن کے برابر ہے (بخاری ۵۰۱۳)۔'
    }
  },
  {
    num: 113,
    name: 'Al-Falaq (113)',
    a: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    tr: 'Qul a‘udhu bi-Rabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-‘uqad. Wa min sharri hasidin idha hasad.',
    tafsir: {
      en: 'Seeking refuge in the Lord of daybreak from outward harms, darkness, sorcery, and envy.',
      hi: 'Subah ke Rab ki panah maangna har makhlooq ke shar, andhere, jadoo aur hasad se.',
      ar: 'استعاذة برب الفلق من شر المخلوقات وظلمة الليل والسحر والحسد.',
      ur: 'صبح کے رب کی پناہ طلب کرنا مخلوق کے شر، اندھیرے، جادو اور حسد سے۔'
    }
  },
  {
    num: 114,
    name: 'An-Nas (114)',
    a: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
    tr: 'Qul a‘udhu bi-Rabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.',
    tafsir: {
      en: 'Seeking refuge in the Lord, King, and God of humanity from the whisperer who retreats at the remembrance of Allah (Muslim 814).',
      hi: 'Insanon ke Rab, Badshah aur Mabood ki panah maangna waswasa daalne wale shaitan se jo Allah ke zikr par peeche hat jata hai (Muslim 814).',
      ar: 'استعاذة برب الناس وملكهم وإلههم من وسوسة الشيطان الخناس الذي يخنس عند ذكر الله (مسلم 814).',
      ur: 'انسانوں کے رب، بادشاہ اور معبود کی پناہ مانگنا وسوسہ ڈالنے والے سے جو اللہ کے ذکر سے پیچھے ہٹ جاتا ہے (مسلم ۸۱۴)۔'
    }
  }
];

export const DUROOD_I18N = {
  hadith: {
    en: 'The Prophet ﷺ said: “Whoever sends one blessing upon me, Allah sends ten blessings upon him.”',
    hi: 'Nabi ﷺ ne farmaya: “Jo mujh par ek martaba Durood bhejta hai, Allah us par das rehmatein bhejta hai.”',
    ar: 'قال النبي ﷺ: «من صلّى عليّ صلاة صلّى الله عليه بها عشرًا».',
    ur: 'نبی ﷺ نے فرمایا: جو مجھ پر ایک بار درود بھیجتا ہے اللہ اس پر دس رحمتیں نازل فرماتا ہے۔'
  },
  jummahTitle: {
    en: 'Jummah Durood — Recite 70× After Asr on Friday',
    hi: 'Jumme ka Khas Durood — Asr ke Baad 70 Martaba Padhein',
    ar: 'صلاة يوم الجمعة بعد العصر (٧٠ مرة)',
    ur: 'جمعہ کا خاص درود — عصر کے بعد ۷۰ مرتبہ پڑھیں'
  },
  jummahAr: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَسَلِّمْ تَسْلِيمًا',
  jummahTr: 'Allahumma salli ‘ala Muhammadinin-Nabiyyil-Ummiyyi wa ‘ala alihi wa sallim taslima',
  jummahM: {
    en: 'O Allah, send blessings and abundant peace upon Muhammad, the Unlettered Prophet, and upon his family.',
    hi: 'Ya Allah, Muhammad Nabi-e-Ummi ﷺ aur unki aal par rehmat aur bharpor salamati nazil farma.',
    ar: 'اللهم صلِّ على محمد النبي الأمي وعلى آله وسلّم تسليمًا.',
    ur: 'اے اللہ! نبیِ امی حضرت محمد ﷺ اور آپ کی آل پر رحمت اور بھرپور سلامتی نازل فرما۔'
  },
  jummahHadith: {
    en: 'Virtue (70× / 80× after Asr on Friday): Narrated in classical works (Al-Sakhawi’s Al-Qawl al-Badi‘ & Ibn Bashkuwal) that whoever recites this Durood on Friday after Asr while seated in their place before rising will have 80 years of sins forgiven and 80 years of worship written for them. (Scholarly note: Classical texts often mention 80× and some traditions cite 70×; while hadith critics classify this specific narration weak, scholars permit acting upon it under virtuous deeds alongside the authentic hadith in Sunan Abi Dawud 1047: “Increase your blessings upon me abundantly on Friday.”)',
    hi: 'Fazilat (Jumme ko Asr ke baad 70× / 80×): Al-Qawl al-Badi‘ (Imam Sakhawi) aur Ibn Bashkuwal ki riwayat ke mutabiq, jo shakhs Jumme ke din Asr ki namaz ke baad apni jagah se uthne se pehle yeh Durood padhta hai, uske 80 saal ke gunah maaf kar diye jate hain aur 80 saal ki ibadat ka sawab likha jata hai. (Ilmi wazahat: Mustanad kitabon mein 80 baar aur baaz jagah 70 baar zikr hai; muhadditheen ne is makhsoos riwayat ki sanad ko zaeef kaha hai, magar fazail-e-aamal mein aur Sunan Abi Dawud 1047 ki sahih hadith ke tehat Jumme ko kasrat se Durood padhna nihayat ba-barkat hai.)',
    ar: 'الفضل (بعد عصر الجمعة ٧٠ أو ٨٠ مرة): ورد في القول البديع للسخاوي وابن بشكوال أن من صلى على النبي ﷺ بهذه الصيغة يوم الجمعة بعد العصر قبل أن يقوم من مكانه غُفرت له ذنوب ثمانين سنة وكُتبت له عبادة ثمانين سنة. (تنبيه علمي: نصت المصادر على ثمانين مرة وذكر بعضها سبعين، وضعّف المحدثون إسناد هذا الحديث، ويُستأنس به في فضائل الأعمال مع الحديث الصحيح في سنن أبي داود ١٠٤٧: «فأكثروا عليّ من الصلاة فيه»).',
    ur: 'فضیلت (جمعہ کو عصر کے بعد ۷۰ / ۸۰ مرتبہ): القول البدیع (امام سخاویؒ) اور ابن بشکوال کی روایت میں ہے کہ جو شخص جمعہ کے دن عصر کی نماز کے بعد اپنی جگہ سے اٹھنے سے پہلے یہ درود پڑھتا ہے، اس کے ۸۰ سال کے گناہ معاف کر دیے جاتے ہیں اور ۸۰ سال کی عبادت کا ثواب لکھا جاتا ہے۔ (علمی وضاحت: کتابوں میں ۸۰ اور بعض جگہ ۷۰ مرتبہ منقول ہے؛ محدثین نے اس خاص روایت کی سند کو ضعیف قرار دیا ہے مگر فضائلِ اعمال اور سنن ابی داؤد ۱۰۴۷ کی صحیح حدیث «جمعہ کے دن مجھ پر کثرت سے درود پڑھو» کے تحت اس پر عمل کی اجازت دی گئی ہے۔)'
  },
  jummahRef: 'Al-Qawl al-Badi‘ (Al-Sakhawi) · Sunan Abi Dawud 1047',
  ibrahimiTitle: { en: 'Durood Ibrahimi (as taught in Salah)', hi: 'Durood Ibrahimi (Namaz mein padha jane wala)', ar: 'الصلاة الإبراهيمية', ur: 'درودِ ابراہیمی (نماز والا)' },
  ibrahimiAr: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
  ibrahimiTr: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammadin kama sallayta ‘ala Ibrahima wa ‘ala ali Ibrahima innaka Hamidum-Majid. Allahumma barik ‘ala Muhammadin wa ‘ala ali Muhammadin kama barakta ‘ala Ibrahima wa ‘ala ali Ibrahima innaka Hamidum-Majid.',
  ibrahimiM: {
    en: 'O Allah, send prayers upon Muhammad and the family of Muhammad as You sent prayers upon Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad as You blessed Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious.',
    hi: 'Ya Allah, Muhammad ﷺ aur unki aal par rehmat bhej jaise Tune Ibrahim (AS) aur unki aal par bheji; beshak Tu tareef ke laiq aur buzurgi wala hai. Aur Muhammad ﷺ aur unki aal par barkat nazil farma jaise Ibrahim (AS) aur unki aal par farmai.',
    ar: 'اللهم صلّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد، وبارك على محمد وعلى آل محمد كما باركت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد.',
    ur: 'اے اللہ! محمد ﷺ اور آپ کی آل پر رحمت نازل فرما جیسے تو نے ابراہیمؑ اور ان کی آل پر فرمائی، بے شک تو قابلِ تعریف اور بزرگی والا ہے۔ اور محمد ﷺ اور آپ کی آل پر برکت نازل فرما۔'
  },
  shortTitle: { en: 'Short Durood', hi: 'Mukhtasar Durood', ar: 'صيغة مختصرة', ur: 'مختصر درود' },
  shortAr: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ',
  shortTr: 'Allahumma salli wa sallim ‘ala Nabiyyina Muhammad ﷺ',
  shortM: {
    en: 'O Allah, send prayers and peace upon our Prophet Muhammad ﷺ.',
    hi: 'Ya Allah, hamare Nabi Muhammad ﷺ par Durood aur Salam bhej.',
    ar: 'اللهم صلِّ وسلِّم على نبينا محمد ﷺ.',
    ur: 'اے اللہ! ہمارے نبی محمد ﷺ پر درود و سلام نازل فرما۔'
  }
};

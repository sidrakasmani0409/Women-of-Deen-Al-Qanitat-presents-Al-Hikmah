import { tL, type Lang, type LStr } from './noor-i18n';

interface CityInfo {
  id: string;
  icon: string;
  ar: string;
  name: LStr;
  summary: LStr;
  facts: LStr[];
  clueQ: LStr;
  clueOpts: LStr[];
  clueAns: number;
  clueWhy: LStr;
}

const CITIES_DATA: CityInfo[] = [
  {
    id: 'makkah',
    icon: '🕋',
    ar: 'مَكَّةُ الْمُكَرَّمَةُ',
    name: { en: 'Makkah al-Mukarramah', hi: 'Makkah al-Mukarramah', ar: 'مكة المكرمة', ur: 'مکہ مکرمہ' },
    summary: {
      en: 'The holiest city in Islam, home to Masjid al-Haram and the Sacred Ka‘bah — the Qiblah Muslims face in every prayer.',
      hi: 'Islam ka sabse muqaddas shehar, jahan Masjid al-Haram aur Ka‘bah Sharif hai — jiski taraf rukh karke hum namaz padhte hain.',
      ar: 'أقدس مدن الإسلام، وفيها المسجد الحرام والكعبة المشرفة قبلة المسلمين في صلاتهم.',
      ur: 'اسلام کا سب سے مقدس شہر جہاں مسجدِ حرام اور خانۂ کعبہ واقع ہے جو تمام مسلمانوں کا قبلہ ہے۔'
    },
    facts: [
      { en: 'Prophet Ibrahim (AS) and his son Ismail (AS) raised the foundations of the Ka‘bah.', hi: 'Hazrat Ibrahim (AS) aur Ismail (AS) ne Ka‘bah ki buniyadein buland kin.', ar: 'رفع إبراهيم وإسماعيل عليهما السلام قواعد الكعبة المشرفة.', ur: 'حضرت ابراہیمؑ اور حضرت اسماعیلؑ نے خانۂ کعبہ کی بنیادیں بلند کیں۔' },
      { en: 'The blessed Well of Zamzam sprang forth for Hajar (AS) and baby Ismail (AS).', hi: 'Hajar (AS) aur nanhe Ismail (AS) ke liye Zamzam ka mubarak chashma nikla.', ar: 'فجّر الله بئر زمزم المباركة لهاجر وإسماعيل عليهما السلام.', ur: 'حضرت ہاجرہؑ اور ننھے اسماعیلؑ کے لیے زمزم کا مبارک چشمہ جاری ہوا۔' },
      { en: 'Prophet Muhammad ﷺ was born here and received the first revelation in Cave Hira.', hi: 'Nabi Muhammad ﷺ ki wiladat yahin hui aur Ghar-e-Hira mein pehli wahi aayi.', ar: 'وُلد فيها النبي ﷺ ونزل عليه الوحي الأول في غار حراء.', ur: 'نبی کریم ﷺ کی ولادت یہیں ہوئی اور غارِ حرا میں پہلی وحی نازل ہوئی۔' }
    ],
    clueQ: { en: 'City Puzzle: Which blessed spring in Makkah never runs dry?', hi: 'Paheli: Makkah ka woh mubarak chashma kaunsa hai?', ar: 'لغز: ما اسم البئر المباركة في مكة؟', ur: 'پہیلی: مکہ مکرمہ کے اس مبارک چشمے کا نام کیا ہے؟' },
    clueOpts: [
      { en: 'Well of Zamzam', hi: 'Zamzam ka Chashma', ar: 'بئر زمزم', ur: 'چشمۂ زمزم' },
      { en: 'River Euphrates', hi: 'Darya-e-Furat', ar: 'نهر الفرات', ur: 'دریائے فرات' },
      { en: 'Mount Uhud', hi: 'Uhud Pahad', ar: 'جبل أحد', ur: 'جبلِ احد' }
    ],
    clueAns: 0,
    clueWhy: { en: 'MashaAllah! Zamzam is the blessed well near the Ka‘bah.', hi: 'MashaAllah! Zamzam Ka‘bah ke paas ka mubarak chashma hai.', ar: 'أحسنتِ! بئر زمزم بجوار الكعبة المشرفة.', ur: 'ماشاءاللہ! زمزم خانۂ کعبہ کے قریب مبارک کنواں ہے۔' }
  },
  {
    id: 'madinah',
    icon: '🕌',
    ar: 'الْمَدِينَةُ الْمُنَوَّرَةُ',
    name: { en: 'Al-Madinah al-Munawwarah', hi: 'Madinah al-Munawwarah', ar: 'المدينة المنورة', ur: 'مدینہ منورہ' },
    summary: {
      en: 'The illuminated city that welcomed the Prophet ﷺ during the Hijrah, home to Masjid an-Nabawi and the Green Dome.',
      hi: 'Woh noorani shehar jahan Nabi ﷺ ne Hijrat farmayi, aur jahan Masjid-e-Nabawi aur Gumbad-e-Khazra hai.',
      ar: 'المدينة التي هاجر إليها النبي ﷺ وآواه الأنصار، وفيها المسجد النبوي والقبة الخضراء.',
      ur: 'وہ منور شہر جہاں نبی ﷺ نے ہجرت فرمائی، جہاں مسجدِ نبوی اور گنبدِ خضرا واقع ہیں۔'
    },
    facts: [
      { en: 'The Ansar welcomed the Muhajirun with open hearts, singing “Tala‘al-Badru ‘alayna”.', hi: 'Ansar ne Muhajireen ka khule dil se istaqbal kiya.', ar: 'استقبل الأنصار المهاجرين بالمحبة والإخاء.', ur: 'انصارِ مدینہ نے مہاجرین کا محبت اور ایثار سے استقبال کیا۔' },
      { en: 'Inside Masjid an-Nabawi lies Ar-Rawdah ash-Sharifah — “a garden from the gardens of Paradise” (Bukhari 1196).', hi: 'Masjid-e-Nabawi mein Riyaz-ul-Jannah hai jise Jannat ke baghon mein se ek bagh kaha gaya (Bukhari 1196).', ar: 'في المسجد النبوي الروضة الشريفة: «روضة من رياض الجنة» (البخاري ١١٩٦).', ur: 'مسجدِ نبوی میں ریاض الجنہ ہے جسے جنت کے باغوں میں سے ایک باغ قرار دیا گیا (بخاری ۱۱۹۶)۔' },
      { en: 'Masjid Quba, just outside Madinah, was the very first mosque built in Islam.', hi: 'Masjid-e-Quba Islam ki sabse pehli tamir shuda masjid hai.', ar: 'مسجد قباء أول مسجد أُسس على التقوى في الإسلام.', ur: 'مسجدِ قبا اسلام کی سب سے پہلی تعمیر شدہ مسجد ہے۔' }
    ],
    clueQ: { en: 'City Puzzle: What is the area between the Prophet’s ﷺ home and pulpit called?', hi: 'Paheli: Masjid-e-Nabawi mein Jannat ka bagh kise kehte hain?', ar: 'لغز: ما اسم المكان الذي وصفه النبي ﷺ بأنه روضة من رياض الجنة؟', ur: 'پہیلی: مسجدِ نبوی میں جنت کے باغ والی جگہ کو کیا کہتے ہیں؟' },
    clueOpts: [
      { en: 'Ar-Rawdah (Riyaz al-Jannah)', hi: 'Riyaz-ul-Jannah (Rawdah)', ar: 'الروضة الشريفة', ur: 'ریاض الجنہ (روضہ شریف)' },
      { en: 'Bayt al-Hikmah', hi: 'Bayt al-Hikmah', ar: 'بيت الحكمة', ur: 'بیت الحکمہ' },
      { en: 'Cave Hira', hi: 'Ghar-e-Hira', ar: 'غار حراء', ur: 'غارِ حرا' }
    ],
    clueAns: 0,
    clueWhy: { en: 'Correct! Ar-Rawdah is in Masjid an-Nabawi in Madinah.', hi: 'Bilkul sahi! Riyaz-ul-Jannah Masjid-e-Nabawi mein hai.', ar: 'صحيح! الروضة الشريفة في المسجد النبوي بالمدينة.', ur: 'بالکل درست! ریاض الجنہ مسجدِ نبوی میں واقع ہے۔' }
  },
  {
    id: 'alaqsa',
    icon: '🌿',
    ar: 'الْمَسْجِدُ الْأَقْصَى · الْقُدْسُ',
    name: { en: 'Al-Aqsa (Al-Quds / Jerusalem)', hi: 'Masjid al-Aqsa (Al-Quds)', ar: 'المسجد الأقصى (القدس)', ur: 'مسجدِ اقصیٰ (القدس)' },
    summary: {
      en: 'Islam’s first Qiblah and third holiest sanctuary, blessed by Allah in Qur’an 17:1 as the destination of Al-Isra wal-Mi‘raj.',
      hi: 'Islam ka pehla Qiblah aur teesra sabse muqaddas haram, jahan Nabi ﷺ Isra ki raat tashreef le gaye (Qur’an 17:1).',
      ar: 'أولى القبلتين وثالث الحرمين الشريفين، ومسرى النبي ﷺ الذي بارك الله حوله.',
      ur: 'مسلمانوں کا قبلۂ اول اور تیسرا مقدس حرم، جہاں نبی کریم ﷺ نے اسراء کی رات تمام انبیاء کی امامت فرمائی۔'
    },
    facts: [
      { en: 'Muslims prayed facing Al-Aqsa before the Qiblah was turned to Makkah.', hi: 'Makkah se pehle Musalman Masjid al-Aqsa ki taraf rukh karke namaz padhte the.', ar: 'كان المسلمون يتجهون نحو المسجد الأقصى في صلاتهم قبل تحويل القبلة.', ur: 'تحویلِ قبلہ سے پہلے مسلمان مسجدِ اقصیٰ کی طرف رخ کر کے نماز پڑھتے تھے۔' },
      { en: 'On the night of Al-Isra, Prophet Muhammad ﷺ led all the Prophets in prayer here.', hi: 'Shab-e-Isra ko Nabi ﷺ ne yahan tamam Ambiya ki imamat farmai.', ar: 'أمّ النبي ﷺ الأنبياء جميعًا في المسجد الأقصى ليلة الإسراء.', ur: 'شبِ اسراء میں نبی ﷺ نے یہاں تمام انبیائے کرامؑ کی امامت فرمائی۔' },
      { en: 'Al-Aqsa compound includes Al-Qibli Masjid and the golden Dome of the Rock (Qubbat as-Sakhrah) surrounded by olive trees.', hi: 'Al-Aqsa ke aihate mein Masjid Qibli aur sunehri Qubbat as-Sakhrah (Dome of the Rock) zaitoon ke darakhton ke beech hai.', ar: 'يضم المسجد الأقصى المبارك الجامع القبلي وقبة الصخرة المشرفة بين أشجار الزيتون.', ur: 'مسجدِ اقصیٰ کے احاطے میں جامع قبلی اور سنہری گنبدِ صخرہ زیتون کے درختوں کے درمیان واقع ہیں۔' }
    ],
    clueQ: { en: 'City Puzzle: Which blessed fruit tree famously grows in the courtyards of Al-Aqsa?', hi: 'Paheli: Masjid al-Aqsa ke aangan mein kaunsa mubarak darakht ugta hai?', ar: 'لغز: ما الشجرة المباركة المنتشرة في ساحات المسجد الأقصى؟', ur: 'پہیلی: مسجدِ اقصیٰ کے صحنوں میں کون سا مبارک درخت پایا جاتا ہے؟' },
    clueOpts: [
      { en: 'Olive tree (Zaytun)', hi: 'Zaitoon (Olive)', ar: 'شجرة الزيتون', ur: 'زیتون کا درخت' },
      { en: 'Pinecone', hi: 'Deodar', ar: 'شجر الصنوبر القطبي', ur: 'قطبی دیودار' },
      { en: 'Cactus', hi: 'Thorny cactus', ar: 'الصبار الصحراوي', ur: 'صحرائی کیکٹس' }
    ],
    clueAns: 0,
    clueWhy: { en: 'Yes! Olive trees flourish across the blessed courtyards of Al-Aqsa.', hi: 'Ji haan! Zaitoon ke darakht Al-Aqsa ki shaan hain.', ar: 'نعم! أشجار الزيتون المباركة تزين باحات الأقصى.', ur: 'جی ہاں! زیتون کے مبارک درخت مسجدِ اقصیٰ کے صحنوں کی زینت ہیں۔' }
  },
  {
    id: 'baghdad',
    icon: '📚',
    ar: 'بَغْدَادُ · مَدِينَةُ السَّلَامِ',
    name: { en: 'Baghdad (City of Peace)', hi: 'Baghdad (Madinat as-Salam)', ar: 'بغداد — مدينة السلام', ur: 'بغداد (مدینۃ السلام)' },
    summary: {
      en: 'Founded as Madinat as-Salam (City of Peace), Baghdad shone as the heart of Islamic scholarship, libraries, science, and fiqh.',
      hi: 'Baghdad ko “Madinat as-Salam” (Aman ka Shehar) kaha gaya; yeh Islami ilm, kitabon, science aur fiqh ka markaz tha.',
      ar: 'تأسست باسم مدينة السلام، وكانت منارة العلم والمكتبات والعلماء في الحضارة الإسلامية.',
      ur: 'بغداد کو مدینۃ السلام کہا جاتا ہے؛ یہ اسلامی علوم، کتب خانوں، سائنس اور فقہ کا عظیم مرکز رہا۔'
    },
    facts: [
      { en: 'Home to Bayt al-Hikmah (the House of Wisdom), where scholars studied astronomy, medicine, mathematics, and translation.', hi: 'Yahan mashhoor “Bayt al-Hikmah” (House of Wisdom) tha jahan ilm, tibb (medicine) aur hisab par kaam hota tha.', ar: 'احتضنت «بيت الحكمة» الذي ازدهرت فيه علوم الطب والفلك والرياضيات والترجمة.', ur: 'یہاں مشہور «بیت الحکمہ» قائم تھا جہاں طب، فلکیات اور ریاضی کے علوم پروان چڑھے۔' },
      { en: 'Great scholars like Imam Abu Hanifah and Imam Ahmad ibn Hanbal (rahimahumullah) taught in Baghdad.', hi: 'Imam Abu Hanifah aur Imam Ahmad ibn Hanbal jaise azeem ulama ne Baghdad mein ilm phailaya.', ar: 'عاش وعلّم فيها أئمة كبار مثل الإمام أبي حنيفة والإمام أحمد بن حنبل رحمهما الله.', ur: 'امام ابوحنیفہؒ اور امام احمد بن حنبلؒ جیسے عظیم ائمہ نے بغداد میں علمِ دین کی خدمت کی۔' },
      { en: 'Built along the Tigris River (Dijlah) in Iraq with circular city walls and four grand gates.', hi: 'Baghdad Darya-e-Dajlah (Tigris) ke kinare ek gol (round) shehar ke taur par basaya gaya tha.', ar: 'بُنيت على نهر دجلة بتصميم دائري فريد وسُميت مدينة السلام.', ur: 'بغداد دریائے دجلہ کے کنارے منفرد گول نقشے پر تعمیر کیا گیا تھا۔' }
    ],
    clueQ: { en: 'City Puzzle: What was the famous center of learning & library in historic Baghdad called?', hi: 'Paheli: Baghdad ki mashhoor library aur ilm ke markaz ka naam kya tha?', ar: 'لغز: ما اسم دار العلم والمكتبة الشهيرة في بغداد التاريخية؟', ur: 'پہیلی: تاریخی بغداد کے مشہور علمی مرکز اور کتب خانے کا کیا نام تھا؟' },
    clueOpts: [
      { en: 'Bayt al-Hikmah (House of Wisdom)', hi: 'Bayt al-Hikmah', ar: 'بيت الحكمة', ur: 'بیت الحکمہ' },
      { en: 'Masjid Quba', hi: 'Masjid Quba', ar: 'مسجد قباء', ur: 'مسجدِ قبا' },
      { en: 'Mount Arafah', hi: 'Jabal-e-Rahmat', ar: 'جبل عرفة', ur: 'جبلِ عرفات' }
    ],
    clueAns: 0,
    clueWhy: { en: 'MashaAllah! Bayt al-Hikmah made Baghdad a beacon of knowledge.', hi: 'MashaAllah! Bayt al-Hikmah ki wajah se Baghdad ilm ka noor bana.', ar: 'أحسنتِ! بيت الحكمة كان منارة العلم في بغداد.', ur: 'ماشاءاللہ! بیت الحکمہ بغداد کا عظیم علمی مرکز تھا۔' }
  },
  {
    id: 'karbala',
    icon: '🕊️',
    ar: 'كَرْبَلَاءُ',
    name: { en: 'Karbala', hi: 'Karbala', ar: 'كربلاء', ur: 'کربلا' },
    summary: {
      en: 'Historic city in Iraq near the Euphrates River, remembered across the Muslim world for the stand of Imam al-Husayn ibn Ali (RA) for truth and justice.',
      hi: 'Iraq mein Darya-e-Furat ke paas tarikh ka mashhoor maqam, jo Imam Husayn ibn Ali (RA) ki sachchai aur qurbani ke liye yaad kiya jata hai.',
      ar: 'مدينة تاريخية في العراق قرب الفرات، يرتبط اسمها بشجاعة الإمام الحسين بن علي رضي الله عنهما وثباته على الحق يوم عاشوراء (٦١ هـ).',
      ur: 'عراق میں دریائے فرات کے قریب تاریخی شہر، جو ۶۱ھ میں نواسۂ رسول حضرت امام حسینؓ کی حق گوئی اور قربانی کی یاد دلاتا ہے۔'
    },
    facts: [
      { en: 'Imam al-Husayn (RA), beloved grandson of the Prophet ﷺ and son of Ali & Fatimah (RA), stood for justice in 61 AH.', hi: 'Imam Husayn (RA), Nabi ﷺ ke nawase aur Ali wa Fatimah (RA) ke bete, 61 AH mein haq aur insaf par qaim rahe.', ar: 'الإمام الحسين رضي الله عنه، سبط النبي ﷺ وابن علي وفاطمة رضي الله عنهما، ثبت على الحق سنة ٦١ هـ.', ur: 'نواسۂ رسول حضرت امام حسینؓ نے ۶۱ھ میں حق اور انصاف کے لیے عظیم استقامت دکھائی۔' },
      { en: 'The event took place on the 10th of Muharram (Ashura), teaching believers courage, patience, and refusing injustice.', hi: 'Yeh waqia 10 Muharram (Ashura) ko pesh aaya, jo humein sabr, himmat aur zulm ke khilaf khade hone ka sabaq deta hai.', ar: 'وقعت الحادثة في العاشر من محرم (عاشوراء)، لتبقى درسًا في الصبر والشجاعة ورفض الظلم.', ur: 'یہ واقعہ ۱۰ محرم (عاشورہ) کو پیش آیا جو امت کو صبر، ہمت اور ظلم کے خلاف ڈٹ جانے کا درس دیتا ہے۔' },
      { en: 'Karbala sits near the Euphrates (Al-Furat) River in central Iraq.', hi: 'Karbala Darya-e-Furat ke qareeb Iraq mein waqai hai.', ar: 'تقع كربلاء في وسط العراق قرب نهر الفرات.', ur: 'کربلا وسطی عراق میں دریائے فرات کے قریب واقع ہے۔' }
    ],
    clueQ: { en: 'City Puzzle: On which Islamic date did Imam al-Husayn (RA) give his noble sacrifice at Karbala?', hi: 'Paheli: Karbala ka waqia Islami mahine ki kis tareekh ko hua?', ar: 'لغز: في أي يوم من شهر محرم وقعت حادثة كربلاء عام ٦١ هـ؟', ur: 'پہیلی: واقعۂ کربلا اسلامی مہینے کی کس تاریخ کو پیش آیا؟' },
    clueOpts: [
      { en: '10th of Muharram (Ashura)', hi: '10 Muharram (Ashura)', ar: 'العاشر من محرم (عاشوراء)', ur: '۱۰ محرم الحرام (عاشورہ)' },
      { en: '1st of Shawwal (Eid)', hi: '1 Shawwal (Eid)', ar: 'الأول من شوال', ur: 'یکم شوال' },
      { en: '12th of Rabi al-Awwal', hi: '12 Rabi al-Awwal', ar: '١٢ ربيع الأول', ur: '۱۲ ربیع الاول' }
    ],
    clueAns: 0,
    clueWhy: { en: 'Correct! On 10th Muharram (61 AH), Imam al-Husayn (RA) stood firmly for truth.', hi: 'Sahi jawab! 10 Muharram 61 AH ko Imam Husayn (RA) haq ke liye qaim rahe.', ar: 'صحيح! في العاشر من محرم سنة ٦١ هـ.', ur: 'درست! ۱۰ محرم ۶۱ھ کو امام حسینؓ نے حق پر استقامت اختیار فرمائی۔' }
  }
];

const CITY_MATCH_PAIRS = [
  { clue: { en: 'Contains the Holy Ka‘bah & Well of Zamzam', hi: 'Ka‘bah Sharif aur Zamzam ka chashma', ar: 'فيها الكعبة المشرفة وبئر زمزم', ur: 'خانۂ کعبہ اور چاہِ زمزم' }, city: { en: 'Makkah', hi: 'Makkah', ar: 'مكة', ur: 'مکہ' } },
  { clue: { en: 'Masjid an-Nabawi, Green Dome & Ar-Rawdah', hi: 'Masjid-e-Nabawi aur Riyaz-ul-Jannah', ar: 'المسجد النبوي والقبة الخضراء والروضة', ur: 'مسجدِ نبوی اور گنبدِ خضرا' }, city: { en: 'Madinah', hi: 'Madinah', ar: 'المدينة', ur: 'مدینہ' } },
  { clue: { en: 'First Qiblah of Islam & Night Journey (Isra)', hi: 'Islam ka pehla Qiblah aur Shab-e-Isra', ar: 'أولى القبلتين ومسرى النبي ﷺ', ur: 'قبلۂ اول اور معراج کا نقطۂ آغاز' }, city: { en: 'Al-Aqsa', hi: 'Al-Aqsa', ar: 'الأقصى', ur: 'مسجدِ اقصیٰ' } },
  { clue: { en: 'Madinat as-Salam & Bayt al-Hikmah library', hi: 'Madinat as-Salam aur Bayt al-Hikmah', ar: 'مدينة السلام وبيت الحكمة', ur: 'مدینۃ السلام اور بیت الحکمہ' }, city: { en: 'Baghdad', hi: 'Baghdad', ar: 'بغداد', ur: 'بغداد' } },
  { clue: { en: 'Euphrates River & Ashura stand of Imam Husayn (RA)', hi: 'Darya-e-Furat aur 10 Muharram ka waqia', ar: 'قرب الفرات وذكرى استشهاد الحسين رضي الله عنه', ur: 'دریائے فرات اور ۱۰ محرم کی یاد' }, city: { en: 'Karbala', hi: 'Karbala', ar: 'كربلاء', ur: 'کربلا' } }
];

const CITY_SCRAMBLES = [
  { w: 'MAKKAH', hint: { en: 'City of the Holy Ka‘bah and Cave Hira.', hi: 'Ka‘bah Sharif aur Ghar-e-Hira ka shehar.', ar: 'مدينة الكعبة وغار حراء.', ur: 'خانۂ کعبہ اور غارِ حرا کا شہر۔' } },
  { w: 'MADINAH', hint: { en: 'City of the Prophet’s Mosque and the Ansar.', hi: 'Masjid-e-Nabawi aur Ansar ka shehar.', ar: 'مدينة المسجد النبوي والأنصار.', ur: 'مسجدِ نبوی اور انصار کا شہر۔' } },
  { w: 'ALAQSA', hint: { en: 'Islam’s first Qiblah in Al-Quds.', hi: 'Al-Quds mein Islam ka pehla Qiblah.', ar: 'أولى القبلتين في القدس.', ur: 'القدس میں اسلام کا پہلا قبلہ۔' } },
  { w: 'BAGHDAD', hint: { en: 'Historic City of Peace along the Tigris.', hi: 'Darya-e-Dajlah ke kinare “Madinat as-Salam”.', ar: 'مدينة السلام على نهر دجلة.', ur: 'دریائے دجلہ کے کنارے مدینۃ السلام۔' } },
  { w: 'KARBALA', hint: { en: 'Historic Iraqi city linked to 10 Muharram & Imam Husayn (RA).', hi: 'Imam Husayn (RA) aur 10 Muharram se juda tarikh ka shehar.', ar: 'مدينة عراقية مرتبطة بذكرى عاشوراء.', ur: 'عراق کا تاریخی شہر جو ۱۰ محرم سے منسوب ہے۔' } },
  { w: 'ZAMZAM', hint: { en: 'Blessed water well in Makkah.', hi: 'Makkah ka mubarak paani ka chashma.', ar: 'البئر المباركة في مكة.', ur: 'مکہ کا بابرکت چشمہ۔' } },
  { w: 'HIKMAH', hint: { en: 'Bayt al-_____ was Baghdad’s famous House of Wisdom.', hi: 'Baghdad ka mashhoor ilm ka markaz: Bayt al-_____', ar: 'بيت الـ_____ في بغداد.', ur: 'بغداد کا مشہور علمی مرکز: بیت الـ_____' } }
];

const CITY_QUIZ = [
  { q: 'Which sacred city is home to Masjid al-Haram and the Ka‘bah?', o: ['Makkah', 'Baghdad', 'Madinah', 'Karbala'], a: 0, why: 'Makkah is home to Masjid al-Haram and the Ka‘bah.' },
  { q: 'Which city welcomed the Prophet ﷺ after the Hijrah from Makkah?', o: ['Madinah', 'Karbala', 'Baghdad', 'Taif'], a: 0, why: 'The Ansar of Madinah welcomed the Prophet ﷺ in 622 CE.' },
  { q: 'Which blessed masjid was the first Qiblah of Muslims?', o: ['Masjid al-Aqsa', 'Masjid Quba', 'Masjid Cordoba', 'Blue Mosque'], a: 0, why: 'Muslims prayed toward Masjid al-Aqsa before the Qiblah turned to Makkah.' },
  { q: 'Which city was called “Madinat as-Salam” (City of Peace) and hosted Bayt al-Hikmah?', o: ['Baghdad', 'Makkah', 'Madinah', 'Al-Quds'], a: 0, why: 'Baghdad flourished as Madinat as-Salam and the center of Bayt al-Hikmah.' },
  { q: 'In which city did Imam al-Husayn ibn Ali (RA) give his noble sacrifice on 10th Muharram?', o: ['Karbala', 'Madinah', 'Makkah', 'Damascus'], a: 0, why: 'Karbala in Iraq is remembered for Imam al-Husayn’s (RA) stand on 10th Muharram 61 AH.' },
  { q: 'Where is the very first mosque built in Islam (Masjid Quba) located?', o: ['Madinah', 'Baghdad', 'Karbala', 'Al-Quds'], a: 0, why: 'The Prophet ﷺ founded Masjid Quba upon arriving at the outskirts of Madinah.' }
];

const ASMA_QUIZ = [
  { ar: 'الرَّحْمَٰنُ', tr: 'Ar-Rahman', o: ['The Most Merciful', 'The King', 'The All-Hearing', 'The Patient'], a: 0, tip: 'Let mercy shape how you treat every soul.' },
  { ar: 'السَّلَامُ', tr: 'As-Salam', o: ['The Source of Peace', 'The Creator', 'The Judge', 'The Withholder'], a: 0, tip: 'Spread peace in words and actions.' },
  { ar: 'الرَّزَّاقُ', tr: 'Ar-Razzaq', o: ['The Provider', 'The Light', 'The Pardoner', 'The First'], a: 0, tip: 'Seek lawful provision and give generously.' },
  { ar: 'الْوَدُودُ', tr: 'Al-Wadud', o: ['The Most Loving', 'The Witness', 'The Subduer', 'The Gatherer'], a: 0, tip: 'Show sincere love through kindness and care.' },
  { ar: 'النُّورُ', tr: 'An-Nur', o: ['The Light', 'The Guide', 'The Trustee', 'The Restorer'], a: 0, tip: 'Ask Allah to illuminate your heart with guidance.' },
  { ar: 'الشَّكُورُ', tr: 'Ash-Shakur', o: ['The Appreciative', 'The Strong', 'The Watchful', 'The Opener'], a: 0, tip: 'Never belittle a small good deed — Allah appreciates it.' },
  { ar: 'الْعَفُوُّ', tr: 'Al-‘Afuww', o: ['The Pardoner', 'The Ever-Living', 'The Inheritor', 'The Just'], a: 0, tip: 'Ask Allah for pardon and learn to forgive others.' },
  { ar: 'الْحَفِيظُ', tr: 'Al-Hafiz', o: ['The Preserver & Protector', 'The Expander', 'The Enricher', 'The Originator'], a: 0, tip: 'Entrust your loved ones to Allah’s protection.' },
  { ar: 'اللَّطِيفُ', tr: 'Al-Latif', o: ['The Subtle & Gentle', 'The Magnificent', 'The Reckoner', 'The Last'], a: 0, tip: 'Notice Allah’s gentle care even in hidden details.' },
  { ar: 'الصَّبُورُ', tr: 'As-Sabur', o: ['The Patient', 'The Manifest', 'The Bestower', 'The Finder'], a: 0, tip: 'Practice calm perseverance through life’s seasons.' }
];

const ASMA_PAIRS = [
  { ar: 'الرَّحْمَٰنُ · Ar-Rahman', mean: 'The Most Merciful' },
  { ar: 'السَّلَامُ · As-Salam', mean: 'The Source of Peace' },
  { ar: 'الرَّزَّاقُ · Ar-Razzaq', mean: 'The Provider' },
  { ar: 'الْوَدُودُ · Al-Wadud', mean: 'The Most Loving' },
  { ar: 'النُّورُ · An-Nur', mean: 'The Light' },
  { ar: 'الْحَفِيظُ · Al-Hafiz', mean: 'The Preserver' }
];

const SAHABAH_QUIZ = [
  { q: 'Who was the very first person to believe in Prophet Muhammad ﷺ and comfort him after the first revelation?', o: ['Khadijah bint Khuwaylid (RA)', 'Aishah (RA)', 'Sawdah (RA)', 'Hafsah (RA)'], a: 0, why: 'Khadijah (RA) was the first believer and supported the Prophet ﷺ wholeheartedly.' },
  { q: 'Who accompanied the Prophet ﷺ in Cave Thawr during the Hijrah and was titled As-Siddiq?', o: ['Abu Bakr as-Siddiq (RA)', 'Umar ibn al-Khattab (RA)', 'Bilal (RA)', 'Salman al-Farisi (RA)'], a: 0, why: 'Abu Bakr (RA) stayed by the Prophet’s side in Cave Thawr and was the first Caliph.' },
  { q: 'Who was the first Mu’adhdhin (caller to prayer) in Islam, famous for his patience under persecution?', o: ['Bilal ibn Rabah (RA)', 'Zayd ibn Thabit (RA)', 'Abu Hurayrah (RA)', 'Mu‘adh ibn Jabal (RA)'], a: 0, why: 'Bilal (RA) remained steadfast saying “Ahad, Ahad” and became the Prophet’s mu’adhdhin.' },
  { q: 'Which companion suggested digging the defensive Trench (Khandaq) around Madinah?', o: ['Salman al-Farisi (RA)', 'Khalid ibn al-Walid (RA)', 'Uthman ibn Affan (RA)', 'Abu Ubaydah (RA)'], a: 0, why: 'Salman al-Farisi (RA) advised digging the trench in 5 AH.' },
  { q: 'Who was the young companion who slept in the Prophet’s ﷺ bed on the night of Hijrah?', o: ['Ali ibn Abi Talib (RA)', 'Hasan ibn Ali (RA)', 'Abdullah ibn Mas‘ud (RA)', 'Anas ibn Malik (RA)'], a: 0, why: 'Ali (RA) bravely took the Prophet’s place to return peoples’ trusts safely.' },
  { q: 'Which Mother of the Believers was a leading scholar of Hadith and Fiqh, teaching thousands?', o: ['Aishah bint Abi Bakr (RA)', 'Zaynab bint Jahsh (RA)', 'Maymunah (RA)', 'Juwayriyah (RA)'], a: 0, why: 'Aishah (RA) narrated over 2,200 hadiths and was consulted by senior companions.' },
  { q: 'Who was the first martyr (Shahidah) in Islam, showing immense courage in Makkah?', o: ['Sumayyah bint Khayyat (RA)', 'Asma bint Abi Bakr (RA)', 'Umm Ayman (RA)', 'Fatimah (RA)'], a: 0, why: 'Sumayyah (RA), mother of Ammar ibn Yasir (RA), was the first martyr of Islam.' },
  { q: 'Which companion was called “Dhat an-Nitaqayn” (She of the Two Belts) for bringing food to Cave Thawr?', o: ['Asma bint Abi Bakr (RA)', 'Fatimah (RA)', 'Hafsah (RA)', 'Umm Kulthum (RA)'], a: 0, why: 'Asma (RA) tore her waistband in two to tie the food for the Prophet ﷺ and her father Abu Bakr (RA).' },
  { q: 'Which companion led the committee that compiled the written Qur’an under Abu Bakr (RA) & Uthman (RA)?', o: ['Zayd ibn Thabit (RA)', 'Abu Dharr (RA)', 'Sa‘d ibn Abi Waqqas (RA)', 'Talhah (RA)'], a: 0, why: 'Zayd ibn Thabit (RA) was one of the Prophet’s primary scribes of revelation.' },
  { q: 'Who bought the Well of Rumah for the Muslims in Madinah and was called Dhun-Nurayn?', o: ['Uthman ibn Affan (RA)', 'Umar ibn al-Khattab (RA)', 'Abd ar-Rahman ibn Awf (RA)', 'Zubayr ibn al-Awwam (RA)'], a: 0, why: 'Uthman (RA) generously endowed the Well of Rumah for all residents of Madinah.' }
];

const SAHABAH_MATCH = [
  { person: 'Abu Bakr (RA)', deed: 'Companion in Cave Thawr · As-Siddiq' },
  { person: 'Khadijah (RA)', deed: 'First believer · Mother of Fatimah (RA)' },
  { person: 'Umar (RA)', deed: 'Al-Faruq · Initiated Hijri calendar' },
  { person: 'Bilal (RA)', deed: 'First Mu’adhdhin · Steadfast in Makkah' },
  { person: 'Asma bint Abi Bakr (RA)', deed: 'Brought food to Cave Thawr · Dhat an-Nitaqayn' },
  { person: 'Salman al-Farisi (RA)', deed: 'Suggested the Trench at Battle of Khandaq' }
];

export function initExtraGames(getLang: () => Lang) {
  const gtFound = document.querySelector('#games .tabs[style]') as HTMLElement | null;
  const gsFound = document.getElementById('games');
  if (!gtFound || !gsFound) return { refreshGames: () => {} };
  const gt: HTMLElement = gtFound;
  const gs: HTMLElement = gsFound;

  const extraTabs: { key: string; label: LStr; kids: boolean; adults: boolean }[] = [
    { key: 'cities', label: { en: '🕌 Sacred Cities', hi: '🕌 Muqaddas Shehar', ar: '🕌 المدن المباركة', ur: '🕌 مقدس شہر' }, kids: true, adults: true },
    { key: 'citymatch', label: { en: '🧩 City Match', hi: '🧩 Shehar Match', ar: '🧩 مطابقة المدن', ur: '🧩 شہر میچ پزل' }, kids: true, adults: false },
    { key: 'cityscramble', label: { en: '🔤 City Puzzle', hi: '🔤 Shehar Lafz', ar: '🔤 لغز المدن', ur: '🔤 شہر پہیلی' }, kids: true, adults: false },
    { key: 'cityquiz', label: { en: '❓ Cities Quiz', hi: '❓ Shehar Quiz', ar: '❓ مسابقة المدن', ur: '❓ شہروں کا کوئز' }, kids: true, adults: true },
    { key: 'asma', label: { en: '✨ Asma ul Husna', hi: '✨ Asma ul Husna', ar: '✨ أسماء الله الحسنى', ur: '✨ اسمائے حسنیٰ' }, kids: true, adults: true },
    { key: 'sahabah', label: { en: '🌟 Companions', hi: '🌟 Sahaba & Sahabiyat', ar: '🌟 الصحابة والصحابيات', ur: '🌟 صحابہ و صحابیاتؓ' }, kids: true, adults: true }
  ];

  extraTabs.forEach((tab) => {
    if (!document.getElementById(tab.key + 'Panel')) {
      const btn = document.createElement('button');
      btn.className = 'tab';
      btn.dataset.gkey = tab.key;
      btn.textContent = tL(tab.label, getLang());
      btn.setAttribute('onclick', `gameTab('${tab.key}',this)`);
      gt.appendChild(btn);

      const panel = document.createElement('div');
      panel.id = tab.key + 'Panel';
      panel.className = 'hidden';
      panel.innerHTML = `<div class="card ${tab.key === 'asma' ? 'pink' : tab.key === 'sahabah' ? 'lav' : 'sage'}" id="${tab.key}Box"></div>`;
      gs.appendChild(panel);
    }
  });

  // 1. Sacred Cities Info + Mini Clue Puzzle
  let activeCityIdx = 0;
  function renderCities() {
    const lang = getLang();
    const box = document.getElementById('citiesBox');
    if (!box) return;
    const c = CITIES_DATA[activeCityIdx];
    box.innerHTML = `
      <div class="city-pills">
        ${CITIES_DATA.map((x, i) => `<button class="city-btn ${i === activeCityIdx ? 'active' : ''}" data-cidx="${i}">${x.icon} ${tL(x.name, lang).split('(')[0].trim()}</button>`).join('')}
      </div>
      <div class="arabic" style="font-size:24px">${c.ar}</div>
      <h3 style="text-align:center;margin:2px 0 8px">${c.icon} ${tL(c.name, lang)}</h3>
      <p class="translation">${tL(c.summary, lang)}</p>
      <ul style="padding-left:18px;font-size:13px;line-height:1.6">
        ${c.facts.map((f) => `<li>${tL(f, lang)}</li>`).join('')}
      </ul>
      <div class="card pink" style="margin-top:12px">
        <b>🧩 ${tL(c.clueQ, lang)}</b>
        <div id="cityClueOpts" style="margin-top:8px">
          ${c.clueOpts.map((o, idx) => `<button class="quiz-option" data-copt="${idx}">${tL(o, lang)}</button>`).join('')}
        </div>
        <div class="ref" id="cityClueFb"></div>
      </div>
    `;
    box.querySelectorAll('[data-cidx]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCityIdx = Number((b as HTMLElement).dataset.cidx || 0);
        renderCities();
      });
    });
    const optsWrap = box.querySelector('#cityClueOpts');
    box.querySelectorAll('[data-copt]').forEach((b) => {
      b.addEventListener('click', () => {
        if ((optsWrap as HTMLElement)?.dataset.done) return;
        if (optsWrap) (optsWrap as HTMLElement).dataset.done = '1';
        const pick = Number((b as HTMLElement).dataset.copt);
        box.querySelectorAll('[data-copt]').forEach((x, j) => {
          (x as HTMLButtonElement).disabled = true;
          if (j === c.clueAns) x.classList.add('correct');
          else if (j === pick) x.classList.add('wrong');
        });
        const fb = document.getElementById('cityClueFb');
        if (fb) fb.textContent = tL(c.clueWhy, lang);
      });
    });
  }

  // 2. Generic 2-column match puzzle builder
  function renderMatchPuzzle(
    boxId: string,
    title: LStr,
    pairs: { left: string; right: string }[]
  ) {
    const lang = getLang();
    const box = document.getElementById(boxId);
    if (!box) return;
    const leftItems = pairs.map((p, i) => ({ i, text: p.left })).sort(() => Math.random() - 0.5);
    const rightItems = pairs.map((p, i) => ({ i, text: p.right })).sort(() => Math.random() - 0.5);
    let selLeft: number | null = null;
    const matched = new Set<number>();

    const draw = (msg = '') => {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <b>${tL(title, lang)}</b>
          <span class="subtle">${matched.size} / ${pairs.length}</span>
        </div>
        <p class="subtle" style="margin:0 0 8px">${msg || (lang === 'hi' || lang === 'ro' ? 'Bayein janib se isharah chunein aur dayein janib se sahi jawab jodein.' : 'Tap one card on the left, then its matching card on the right.')}</p>
        <div class="match-cols">
          <div id="${boxId}L">
            ${leftItems.map((x) => `<button class="match-item ${matched.has(x.i) ? 'done' : selLeft === x.i ? 'sel' : ''}" style="width:100%;margin-bottom:6px" data-li="${x.i}" ${matched.has(x.i) ? 'disabled' : ''}>${x.text}</button>`).join('')}
          </div>
          <div id="${boxId}R">
            ${rightItems.map((x) => `<button class="match-item ${matched.has(x.i) ? 'done' : ''}" style="width:100%;margin-bottom:6px" data-ri="${x.i}" ${matched.has(x.i) ? 'disabled' : ''}>${x.text}</button>`).join('')}
          </div>
        </div>
        <button class="btn outline" id="${boxId}Reset">${lang === 'hi' || lang === 'ro' ? 'Naya khel' : 'Shuffle again'}</button>
      `;
      box.querySelectorAll('[data-li]').forEach((b) => {
        b.addEventListener('click', () => {
          selLeft = Number((b as HTMLElement).dataset.li);
          draw();
        });
      });
      box.querySelectorAll('[data-ri]').forEach((b) => {
        b.addEventListener('click', () => {
          if (selLeft === null) return;
          const ri = Number((b as HTMLElement).dataset.ri);
          if (ri === selLeft) {
            matched.add(ri);
            selLeft = null;
            draw(matched.size === pairs.length ? '🎉 MashaAllah! All matched!' : '✓ MashaAllah, match!');
          } else {
            selLeft = null;
            draw('Try another pair — you’ve got this!');
          }
        });
      });
      document.getElementById(boxId + 'Reset')?.addEventListener('click', () => renderMatchPuzzle(boxId, title, pairs));
    };
    draw();
  }

  // 3. City Scramble
  let cityScrIdx = 0;
  function renderCityScramble() {
    const lang = getLang();
    const box = document.getElementById('cityscrambleBox');
    if (!box) return;
    const item = CITY_SCRAMBLES[cityScrIdx % CITY_SCRAMBLES.length];
    const chars = item.w.split('');
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    box.innerHTML = `
      <div class="subtle">Unscramble the Sacred City / Landmark</div>
      <div class="word">${chars.join('')}</div>
      <div class="subtle" style="text-align:center">${tL(item.hint, lang)}</div>
      <input id="cityScrInput" class="search" style="margin-top:12px;margin-bottom:0" placeholder="Type your answer…">
      <div class="actions">
        <button class="btn" id="cityScrCheck">Check</button>
        <button class="btn outline" id="cityScrNext">Next word</button>
      </div>
      <div class="ref" id="cityScrFb"></div>
    `;
    document.getElementById('cityScrCheck')?.addEventListener('click', () => {
      const val = ((document.getElementById('cityScrInput') as HTMLInputElement)?.value || '').trim().toUpperCase().replace(/\s+/g, '');
      const fb = document.getElementById('cityScrFb');
      if (fb) fb.textContent = val === item.w ? '🎉 MashaAllah! Correct!' : `Not quite — hint: starts with "${item.w[0]}".`;
    });
    document.getElementById('cityScrNext')?.addEventListener('click', () => {
      cityScrIdx++;
      renderCityScramble();
    });
  }

  // 4. Generic MCQ Builder
  function renderMcq(
    boxId: string,
    title: string,
    questions: { q: string; ar?: string; tr?: string; o: string[]; a: number; why: string }[]
  ) {
    const box = document.getElementById(boxId);
    if (!box) return;
    let idx = 0;
    let score = 0;
    const draw = () => {
      const item = questions[idx % questions.length];
      let done = false;
      const shuffled = item.o.map((text, origIdx) => ({ text, isAns: origIdx === item.a })).sort(() => Math.random() - 0.5);
      box.innerHTML = `
        <div class="subtle">⭐ Score: ${score} · ${(idx % questions.length) + 1} / ${questions.length}</div>
        <h3 style="margin:6px 0">${title}</h3>
        ${item.ar ? `<div class="arabic" style="font-size:28px">${item.ar}</div>` : ''}
        ${item.tr ? `<div class="translit">${item.tr}</div>` : ''}
        <p style="font-weight:600;margin:6px 0 10px">${item.q}</p>
        <div id="${boxId}Opts">
          ${shuffled.map((o, i) => `<button class="quiz-option" data-qi="${i}">${o.text}</button>`).join('')}
        </div>
        <div class="ref" id="${boxId}Fb"></div>
        <div class="actions"><button class="btn" id="${boxId}Next">Next</button></div>
      `;
      box.querySelectorAll('[data-qi]').forEach((b) => {
        b.addEventListener('click', () => {
          if (done) return;
          done = true;
          const pick = Number((b as HTMLElement).dataset.qi);
          const ok = shuffled[pick].isAns;
          if (ok) score++;
          box.querySelectorAll('[data-qi]').forEach((btn, j) => {
            (btn as HTMLButtonElement).disabled = true;
            if (shuffled[j].isAns) btn.classList.add('correct');
            else if (j === pick) btn.classList.add('wrong');
          });
          const fb = document.getElementById(boxId + 'Fb');
          if (fb) fb.textContent = (ok ? '✓ MashaAllah! ' : 'Learning moment: ') + item.why;
        });
      });
      document.getElementById(boxId + 'Next')?.addEventListener('click', () => {
        idx++;
        draw();
      });
    };
    draw();
  }

  // 5. Asma ul Husna combined Quiz + Match mode
  let asmaMode: 'quiz' | 'match' = 'quiz';
  function renderAsmaGame() {
    const box = document.getElementById('asmaBox');
    if (!box) return;
    box.innerHTML = `
      <div class="tabs" style="margin-bottom:10px">
        <button class="tab ${asmaMode === 'quiz' ? 'active' : ''}" id="asmaQBtn">✨ Meaning Quiz</button>
        <button class="tab ${asmaMode === 'match' ? 'active' : ''}" id="asmaMBtn">🧩 Match the Names</button>
      </div>
      <div id="asmaInner"></div>
    `;
    document.getElementById('asmaQBtn')?.addEventListener('click', () => {
      asmaMode = 'quiz';
      renderAsmaGame();
    });
    document.getElementById('asmaMBtn')?.addEventListener('click', () => {
      asmaMode = 'match';
      renderAsmaGame();
    });
    if (asmaMode === 'quiz') {
      renderMcq(
        'asmaInner',
        'What is the meaning of this Name of Allah?',
        ASMA_QUIZ.map((x) => ({ q: `Choose the meaning of ${x.tr}:`, ar: x.ar, o: x.o, a: x.a, why: x.tip }))
      );
    } else {
      renderMatchPuzzle(
        'asmaInner',
        { en: 'Match Allah’s Beautiful Name with its meaning', hi: 'Allah ke Naam ko uske matlab se milayein', ar: 'صلي الاسم بمعناه', ur: 'اسمائے حسنیٰ کو معنی سے ملائیں' },
        ASMA_PAIRS.map((x) => ({ left: x.ar, right: x.mean }))
      );
    }
  }

  // 6. Sahabah & Sahabiyat combined Quiz + Match mode
  let sahabahMode: 'quiz' | 'match' = 'quiz';
  function renderSahabahGame() {
    const box = document.getElementById('sahabahBox');
    if (!box) return;
    box.innerHTML = `
      <div class="tabs" style="margin-bottom:10px">
        <button class="tab ${sahabahMode === 'quiz' ? 'active' : ''}" id="sahQBtn">🌟 Companions Trivia</button>
        <button class="tab ${sahabahMode === 'match' ? 'active' : ''}" id="sahMBtn">🧩 Match Companion & Virtue</button>
      </div>
      <div id="sahInner"></div>
    `;
    document.getElementById('sahQBtn')?.addEventListener('click', () => {
      sahabahMode = 'quiz';
      renderSahabahGame();
    });
    document.getElementById('sahMBtn')?.addEventListener('click', () => {
      sahabahMode = 'match';
      renderSahabahGame();
    });
    if (sahabahMode === 'quiz') {
      renderMcq('sahInner', 'Companions of the Prophet ﷺ', SAHABAH_QUIZ);
    } else {
      renderMatchPuzzle(
        'sahInner',
        { en: 'Match each Companion with their legacy', hi: 'Sahabi / Sahabiyah ko unki pehchan se milayein', ar: 'صلي الصحابي بسيرته', ur: 'صحابہؓ کو ان کی خصوصیت سے ملائیں' },
        SAHABAH_MATCH.map((x) => ({ left: x.person, right: x.deed }))
      );
    }
  }

  // Patch gameTab & setLevel cleanly so both legacy and new games work together
  const allPanels = ['memory', 'quiz', 'scramble', 'truefalse', 'riddle', 'dhikr', 'timeline', 'titles', 'pillars', 'animals', 'cities', 'citymatch', 'cityscramble', 'cityquiz', 'asma', 'sahabah'];
  const kidsSet = ['cities', 'citymatch', 'cityscramble', 'cityquiz', 'asma', 'sahabah', 'memory', 'riddle', 'dhikr', 'pillars', 'animals'];
  const adultsSet = ['cities', 'cityquiz', 'asma', 'sahabah', 'memory', 'quiz', 'scramble', 'truefalse', 'timeline', 'titles'];

  const w = window as unknown as Record<string, any>;
  let currentLevel = 'kids';
  let currentGame = 'cities';

  w.gameTab = function (which: string, btn?: HTMLElement) {
    currentGame = which;
    document.querySelectorAll('#games > .tabs .tab').forEach((x) => x.classList.remove('active'));
    if (btn) btn.classList.add('active');
    allPanels.forEach((k) => {
      const el = document.getElementById(k + 'Panel');
      if (el) el.classList.toggle('hidden', k !== which);
    });
    if (which === 'quiz' && w.renderQuiz) w.renderQuiz();
    if (which === 'scramble' && w.newScramble) w.newScramble();
    if (which === 'truefalse' && w.startTF) w.startTF();
    if (which === 'riddle' && w.renderRiddle) w.renderRiddle();
    if (which === 'cities') renderCities();
    if (which === 'citymatch') {
      const lang = getLang();
      renderMatchPuzzle(
        'citymatchBox',
        { en: 'Match each Landmark or Fact to its Sacred City', ro: 'Har nishani ko uske Muqaddas Shehar se milayein', hi: 'Nishani ko uske Muqaddas Shehar se milayein', ar: 'صلي المعلم بالمدينة المباركة', ur: 'نشانی کو اس کے مقدس شہر سے ملائیں' },
        CITY_MATCH_PAIRS.map((p) => ({ left: tL(p.clue, lang), right: tL(p.city, lang) }))
      );
    }
    if (which === 'cityscramble') renderCityScramble();
    if (which === 'cityquiz') renderMcq('cityquizBox', 'Makkah, Madinah, Al-Aqsa, Baghdad & Karbala Quiz', CITY_QUIZ);
    if (which === 'asma') renderAsmaGame();
    if (which === 'sahabah') renderSahabahGame();
  };

  function filterGameTabs() {
    const lang = getLang();
    const set = currentLevel === 'kids' ? kidsSet : adultsSet;
    const gHead = document.getElementById('gHead');
    if (gHead) {
      gHead.textContent = currentLevel === 'kids'
        ? tL({ en: '👧 Kids & Sacred Cities Games', ro: '👧 Bachchon ke Deeni Khel', hi: '👧 Bachchon ke Games', ar: '👧 ألعاب الأطفال', ur: '👧 بچوں کے کھیل' }, lang)
        : tL({ en: '👩 Family & Adults Games', ro: '👩 Family aur Badon ke Khel', hi: '👩 Family aur Badon ke Games', ar: '👩 ألعاب العائلة', ur: '👩 فیملی اور بڑوں کے کھیل' }, lang);
    }
    // Update extra tab labels
    extraTabs.forEach((t) => {
      const b = gt.querySelector(`[data-gkey="${t.key}"]`);
      if (b) b.textContent = tL(t.label, lang);
    });

    let firstBtn: HTMLElement | null = null;
    let curVisible = false;
    Array.from(gt.children).forEach((child) => {
      const btn = child as HTMLElement;
      const m = (btn.getAttribute('onclick') || '').match(/'(\w+)'/);
      const k = m ? m[1] : btn.dataset.gkey || '';
      const on = set.includes(k);
      btn.classList.toggle('hidden', !on);
      if (on && !firstBtn) firstBtn = btn;
      if (on && k === currentGame) curVisible = true;
    });
    if (!curVisible && firstBtn) {
      (firstBtn as HTMLElement).click();
    } else {
      const activeBtn = Array.from(gt.children).find((b) => ((b.getAttribute('onclick') || '').match(/'(\w+)'/) || [])[1] === currentGame) as HTMLElement | undefined;
      w.gameTab(currentGame, activeBtn);
    }
  }

  w.setLevel = function (v: string) {
    currentLevel = v;
    document.getElementById('kidsBtn')?.classList.toggle('active', v === 'kids');
    document.getElementById('familyBtn')?.classList.toggle('active', v === 'family');
    if (w.newMemory) w.newMemory();
    if (w.newScramble) w.newScramble();
    filterGameTabs();
  };

  filterGameTabs();

  return { refreshGames: filterGameTabs };
}

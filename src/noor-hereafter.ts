import type { Lang, LStr } from './noor-i18n';

export interface HereafterCard {
  title: LStr;
  ayah?: string;
  tr?: string;
  body: LStr;
  ref: string;
}

export const JANNAH_JAHANNAM_DUAS = [
  {
    id: 'firdaus',
    title: {
      en: 'Dua for Jannatul Firdaus, Protection from Hellfire, Forgiveness & Allah’s Pleasure',
      hi: 'Jannatul Firdaus, Jahannam se Hifazat, Maghfirat aur Allah ki Raza ki Dua',
      ar: 'دعاء سؤال الجنة الفردوس والنجاة من النار والمغفرة والرضا',
      ur: 'جنت الفردوس، جہنم سے نجات، مغفرت اور اللہ کی رضا کی دعا'
    },
    a: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ الْفِرْدَوْسَ، وَأَعُوذُ بِكَ مِنَ النَّارِ، اللَّهُمَّ اغْفِرْ لَنَا ذُنُوبَنَا، وَارْضَ عَنَّا، وَأَدْخِلْنَا الْجَنَّةَ، وَنَجِّنَا مِنْ عَذَابِ النَّارِ',
    tr: 'Allahumma inni as’alukal-Jannatul-Firdaws, wa a‘udhu bika minan-nar. Allahummaghfir lana dhunubana, warda ‘anna, wa adkhilnal-Jannah, wa najjina min ‘adhabin-nar.',
    m: {
      en: 'O Allah, I ask You for Jannatul Firdaus and seek refuge in You from the Fire. O Allah, grant us Jannah, save us from the punishment of Hell, forgive all our sins, and be pleased with us.',
      hi: 'Ya Allah, main Tujhse Jannatul Firdaus maangti hoon aur Jahannam ki aag se Teri panah chahti hoon. Ya Allah, humein Jannat ata farma, dozakh ke azaab se bacha, hamare sab gunah maaf farma aur humse raazi ho ja.',
      ar: 'اللهم إني أسألك الجنة الفردوس وأعوذ بك من النار، اللهم اغفر لنا ذنوبنا، وارضَ عنّا، وأدخلنا الجنة، ونجّنا من عذاب النار.',
      ur: 'اے اللہ! میں تجھ سے جنت الفردوس کا سوال کرتی ہوں اور آگ سے تیری پناہ مانگتی ہوں۔ اے اللہ! ہمیں جنت عطا فرما، جہنم کے عذاب سے بچا، ہمارے تمام گناہ معاف فرما اور ہم سے راضی ہو جا۔'
    },
    ref: 'Sahih al-Bukhari 2790 (asking for al-Firdaus) · Sunan Abi Dawud 792 & Jami` at-Tirmidhi 2572 (asking for Paradise & refuge from the Fire) · Qur’an 2:201 & 3:16'
  },
  {
    id: 'ibadurrahman',
    title: {
      en: 'Qur’anic Dua for Protection from Jahannam',
      hi: 'Jahannam ke Azaab se Bachne ki Qur’ani Dua',
      ar: 'دعاء عباد الرحمن للوقاية من عذاب جهنم',
      ur: 'عذابِ جہنم سے پناہ کی قرآنی دعا'
    },
    a: 'رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا ۝ إِنَّهَا سَاءَتْ مُسْتَقَرًّا وَمُقَامًا',
    tr: 'Rabbanas-rif ‘anna ‘adhaba jahannama inna ‘adhabaha kana gharama. Innaha sa’at mustaqarran wa muqama.',
    m: {
      en: 'Our Lord, avert from us the punishment of Hell. Indeed, its punishment is ever adhering; indeed, it is evil as a settlement and residence.',
      hi: 'Ae hamare Rab, humse Jahannam ka azaab door rakh; beshak uska azaab bada hi sakht aur chimat jaane wala hai. Beshak woh thikane aur qayam ki badi buri jagah hai.',
      ar: 'ربنا اصرف عنا عذاب جهنم إن عذابها كان غرامًا، إنها ساءت مستقرًا ومقامًا.',
      ur: 'اے ہمارے رب! ہم سے جہنم کا عذاب پھیر دے، بے شک اس کا عذاب چمٹ جانے والا ہے؛ بے شک وہ ٹھہرنے اور رہنے کی بہت بری جگہ ہے۔'
    },
    ref: 'Qur’an 25:65–66 (Surah Al-Furqan)'
  }
];

export const JANNAH_QURAN: HereafterCard[] = [
  {
    title: {
      en: '1. Jannat al-Firdaus — The Highest Garden & Eternal Home',
      hi: '1. Jannatul Firdaus — Sabse Buland Jannat aur Hamesha ka Ghar',
      ar: '١. جنات الفردوس — أعلى الجنان ودار الخلود',
      ur: '۱. جنت الفردوس — سب سے بلند باغ اور ہمیشہ کا گھر'
    },
    ayah: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ كَانَتْ لَهُمْ جَنَّاتُ الْفِرْدَوْسِ نُزُلًا ۝ خَالِدِينَ فِيهَا لَا يَبْغُونَ عَنْهَا حِوَلًا',
    tr: 'Innal-ladhina amanu wa ‘amilus-salihati kanat lahum jannatul-firdawsi nuzula. Khalidina fiha la yabghuna ‘anha hiwala.',
    body: {
      en: 'Allah prepares Jannat al-Firdaus for believers who strive in faith, humility in prayer, charity, and integrity. They abide in it forever, never wishing to leave or exchange it, and the Prophet ﷺ advised us: “When you ask Allah, ask Him for al-Firdaus, for it is the highest and best part of Paradise.”',
      hi: 'Allah ne iman laane aur nek amal karne walon ke liye Jannat al-Firdaus tayyar rakhi hai jahan woh hamesha rahenge aur kabhi wahan se hatna nahi chahenge. Nabi ﷺ ne farmaya: jab Allah se maango to Jannat al-Firdaus maango.',
      ar: 'أعد الله جنات الفردوس للمؤمنين الصادقين خالدين فيها أبدًا، وأرشدنا النبي ﷺ أن نسأل الله الفردوس الأعلى.',
      ur: 'اللہ نے ایمان اور عملِ صالح والوں کے لیے جنت الفردوس تیار فرمائی ہے جہاں وہ ہمیشہ رہیں گے، اور نبی ﷺ نے فرمایا کہ جب مانگو تو فردوسِ اعلیٰ مانگو۔'
    },
    ref: 'Qur’an 18:107–108; 23:1–11 · Sahih al-Bukhari 2790'
  },
  {
    title: {
      en: '2. Rivers of Pure Water, Milk, Pure Drink & Clarified Honey',
      hi: '2. Paak Paani, Doodh, Sharab-e-Tahoor aur Saaf Shahad ki Nehrein',
      ar: '٢. أنهار من ماء غير آسن ولبن وعسل مصفى',
      ur: '۲. صاف پانی، دودھ، پاکیزہ مشروب اور خالص شہد کی نہریں'
    },
    ayah: 'فِيهَا أَنْهَارٌ مِّن مَّاءٍ غَيْرِ آسِنٍ وَأَنْهَارٌ مِّن لَّبَنٍ لَّمْ يَتَغَيَّرْ طَعْمُهُ وَأَنْهَارٌ مِّنْ خَمْرٍ لَّذَّةٍ لِّلشَّارِبِينَ وَأَنْهَارٌ مِّنْ عَسَلٍ مُّصَفًّى',
    tr: 'Fiha anharun min ma’in ghayri asin wa anharun min labanin lam yataghayyar ta‘muh wa anharun min khamrin ladhdhatin lish-sharibin wa anharun min ‘asalin musaffa.',
    body: {
      en: 'The Qur’an describes Jannah as gardens flowing with rivers of crystal-pure water, fresh milk whose taste never alters, pure drink causing neither intoxication nor harm, and pure honey, with every fruit imaginable and forgiveness from the Most Merciful.',
      hi: 'Qur’an mein Jannat ka zikr hai ki wahan behtareen saaf paani ki nehrein, aise doodh ki nehrein jiska zaiqa kabhi nahi badalta, lazzat bhari paak drink (bina nashe ke) aur saaf shahad ki nehrein hongi, har tarah ke phal aur Allah ki maghfirat hogi.',
      ar: 'وصف القرآن الكريم أنهار الجنة الأربعة: ماء صافٍ، ولبن لا يتغير طعمه، وشراب لذيذ بلا أذى، وعسل مصفى مع كل الثمرات.',
      ur: 'قرآن جنت کی چار نہروں کا ذکر فرماتا ہے: صاف پانی، نہ بدلنے والا دودھ، بے ضرر لذیذ مشروب اور خالص شہد، ساتھ ہر طرح کے پھل اور مغفرت۔'
    },
    ref: 'Qur’an 47:15 (Surah Muhammad)'
  },
  {
    title: {
      en: '3. No Grief, No Exhaustion, Pure Peace of Heart',
      hi: '3. Na Koi Gham, Na Thakan — Sirf Dil ka Sukoon',
      ar: '٣. زوال الحزن والتعب وحلول السكينة والسلام',
      ur: '۳. نہ کوئی غم، نہ تھکاوٹ — صرف دل کا سکون'
    },
    ayah: 'الْحَمْدُ لِلَّهِ الَّذِي أَذْهَبَ عَنَّا الْحَزَنَ ۖ إِنَّ رَبَّنَا لَغَفُورٌ شَكُورٌ',
    tr: 'Alhamdu lillahil-ladhi adhhaba ‘annal-hazan, inna Rabbana la-Ghafurun Shakur.',
    body: {
      en: 'Allah purifies believers’ hearts of all resentment and removes every trace of worry, grief, aging, illness, or fatigue. Angels greet them at every gate saying “Peace be upon you because you were patient,” and their Lord greets them directly with “Salam” (Peace).',
      hi: 'Allah Jannatiyon ke dilon se har ranjish aur gham door farma dega. Na wahan koi bimari hogi na thakan. Farishte darwazon se salam kahenge aur Allah khud unhein “Salam” kahega.',
      ar: 'ينزع الله ما في صدورهم من غل وحزن، فلا نصب فيها ولا تعب، وتحفهم الملائكة بالسلام ويسلم عليهم الرب الرحيم.',
      ur: 'اللہ جنتیوں کے دلوں سے ہر رنج اور غم دور فرما دے گا؛ نہ وہاں تھکاوٹ ہوگی نہ بیماری، فرشتے سلام کہیں گے اور ربِ رحیم کی طرف سے سلام ہوگا۔'
    },
    ref: 'Qur’an 15:47–48; 35:34–35; 13:23–24; 36:58'
  },
  {
    title: {
      en: '4. What No Eye Has Seen — & Allah’s Pleasure Above All',
      hi: '4. Woh Nemat Jo Kisi Aankh ne Nahi Dekhi — Aur Allah ki Raza',
      ar: '٤. ما لا عين رأت — ورضوان من الله أكبر',
      ur: '۴. وہ نعمتیں جو کسی آنکھ نے نہیں دیکھیں — اور اللہ کی رضا'
    },
    ayah: 'وَعَدَ اللَّهُ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا... وَرِضْوَانٌ مِّنَ اللَّهِ أَكْبَرُ',
    tr: 'Wa‘adallahul-mu’minina wal-mu’minati jannatin tajri min tahtihal-anharu khalidina fiha... wa ridwanun minallahi akbar.',
    body: {
      en: 'Allah promises believing women and men pleasant dwellings in Gardens of Eternity — and says: “And the pleasure of Allah (Ridwan) is greater still.” No soul can even imagine the delight hidden for them in Jannah, and righteous families are reunited together.',
      hi: 'Allah ne momin mardon aur momin auraton se hamesha rehne wali Jannaton ka wada kiya hai — aur farmaya ki Allah ki raza us sabse bhi badi nemat hai. Kisi ne woh sukoon dekha ya socha bhi nahi jo Allah ne chhupa rakha hai.',
      ar: 'وعد الله المؤمنين والمؤمنات مساكن طيبة في جنات عدن، وأعظم من كل ذلك رضوان الله تعالى واجتماع الأهل الصالحين.',
      ur: 'اللہ نے مومن مردوں اور عورتوں سے ہمیشگی کے باغات کا وعدہ فرمایا اور ان سب سے بڑھ کر اللہ کی خوشنودی ہے، اور نیک گھرانے آپس میں ملا دیے جائیں گے۔'
    },
    ref: 'Qur’an 9:72; 32:17; 52:21'
  }
];

export const JAHANNAM_QURAN: HereafterCard[] = [
  {
    title: {
      en: '1. Why the Qur’an Warns About Jahannam — Mercy That Calls Us Back',
      hi: '1. Qur’an Jahannam se Kyon Daraata Hai — Wapsi ki Rehmat',
      ar: '١. الحكمة من ذكر النار في القرآن — رحمة للتذكير والعودة',
      ur: '۱. قرآن میں جہنم کا تذکرہ کیوں — توبہ اور واپسی کی دعوت'
    },
    ayah: 'قُلْ إِنِّي أَخَافُ إِنْ عَصَيْتُ رَبِّي عَذَابَ يَوْمٍ عَظِيمٍ',
    tr: 'Qul inni akhafu in ‘asaytu Rabbi ‘adhaba yawmin ‘azim.',
    body: {
      en: 'The Qur’an speaks candidly about Jahannam not to make believers despair, but to awaken the heart while we are still alive and able to repent. Whoever turns back sincerely today, Allah welcomes them with complete forgiveness (Qur’an 39:53).',
      hi: 'Qur’an Jahannam ka zikr humein mayoos karne ke liye nahi, balki zindagi mein hi hoshyaar karne aur taubah ki taraf bulane ke liye karta hai. Jo aaj sachchi taubah kar le, Allah sab gunah bakhsh deta hai (39:53).',
      ar: 'ذكر الله النار في القرآن لردع القلوب الغافلة وإحياء الخوف الإيجابي الدافع للتوبة ما دام باب الرحمة مفتوحًا.',
      ur: 'قرآن جہنم کا ذکر مایوسی کے لیے نہیں بلکہ غفلت سے جگانے اور توبہ کی طرف بلانے کے لیے کرتا ہے؛ سچی توبہ پر اللہ سب گناہ معاف فرما دیتا ہے۔'
    },
    ref: 'Qur’an 6:15–16; 39:53–54'
  },
  {
    title: {
      en: '2. Guard Yourselves & Your Families from the Fire',
      hi: '2. Khud ko aur Apne Ghar Walon ko Aag se Bachayein',
      ar: '٢. قوا أنفسكم وأهليكم نارًا وقودها الناس والحجارة',
      ur: '۲. اپنے آپ کو اور اپنے گھر والوں کو آگ سے بچاؤ'
    },
    ayah: 'يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ',
    tr: 'Ya ayyuhal-ladhina amanu qu anfusakum wa ahlikum naran waquduhan-nasu wal-hijarah.',
    body: {
      en: 'Allah describes Jahannam as a blazing Fire fueled by stubborn rejecters and stones, guarded by stern angels who never disobey Allah’s command. Protecting ourselves and our families means nurturing faith, prayer, truthfulness, and care for others’ rights.',
      hi: 'Allah farmata hai: Ae iman walon, khud ko aur apne ghar walon ko us aag se bachao jiska indhan insan aur patthar hain. Khud ko bachane ka raasta iman, namaz, sachchai aur logon ke huqooq ada karna hai.',
      ar: 'أمر الله المؤمنين بحماية أنفسهم وأهليهم بالإيمان والعمل الصالح من نار شديدة الحر، وقودها الناس والحجارة، وعليها ملائكة غلاظ شداد.',
      ur: 'اللہ مومنوں کو حکم دیتا ہے کہ ایمان، نماز اور نیک اعمال کے ذریعے خود کو اور اپنے اہلِ خانہ کو اس آگ سے بچاؤ جس کا ایندھن انسان اور پتھر ہیں۔'
    },
    ref: 'Qur’an 66:6; 2:24; 104:5–9'
  },
  {
    title: {
      en: '3. The Gates of Jahannam & the Regret of Ignoring Guidance',
      hi: '3. Jahannam ke Darwaze aur Hidayat Thukrane ka Pachtawa',
      ar: '٣. أبواب جهنم وندم المعرضين عن الهداية',
      ur: '۳. جہنم کے دروازے اور ہدایت سے اعراض کا پچھتاوا'
    },
    ayah: 'وَقَالُوا لَوْ كُنَّا نَسْمَعُ أَوْ نَعْقِلُ مَا كُنَّا فِي أَصْحَابِ السَّعِيرِ',
    tr: 'Wa qalu law kunna nasma‘u aw na‘qilu ma kunna fi ashabis-sa‘ir.',
    body: {
      en: 'In Surah Al-Mulk and Az-Zumar, Allah records how keepers of Jahannam will ask every group arriving: “Did a warner not come to you?” They will confess: “If only we had listened or reasoned, we would not be among the companions of the Blaze.” Today, we still have the gift of listening and responding.',
      hi: 'Surah Mulk aur Surah Zumar mein zikr hai ki Jahannam ke darogha puchenge: kya tumhare paas koi darane wala nahi aaya tha? Woh kahenge: kaash hum sunte aur samajhte! Aaj hamare paas waqt hai ki hum Qur’an ko sunein aur amal karein.',
      ar: 'يسأل خزنة جهنم أهلها عند أبوابها السبعة: ألم يأتكم نذير؟ فيعترفون أنهم لم يستمعوا ولم يعقلوا آيات الله في الدنيا.',
      ur: 'سورۃ الملک اور الزمر میں آتا ہے کہ جہنم کے فرشتے پوچھیں گے: کیا تمہارے پاس کوئی ڈرانے والا نہ آیا تھا؟ وہ اعتراف کریں گے کہ کاش ہم سنتے اور سمجھتے!'
    },
    ref: 'Qur’an 67:6–11; 39:71–72; 15:43–44; 78:21–26'
  },
  {
    title: {
      en: '4. How to Seek Allah’s Protection from Hellfire Every Day',
      hi: '4. Rozana Jahannam se Bachne ke Masnoon Raaste',
      ar: '٤. أسباب النجاة من النار في القرآن والسنة',
      ur: '۴. جہنم سے نجات پانے کے قرآنی و مسنون اعمال'
    },
    body: {
      en: '• Pray sincerely for protection from the Fire every day (“Allahumma ajirni minan-nar” / “Rabbana qina ‘adhaban-nar” — Qur’an 2:201).\n• Guard the five daily prayers and seek forgiveness (Istighfar) often (Qur’an 3:16–17).\n• Give charity gently, even half a date or a kind word (Sahih al-Bukhari 1417).\n• Keep gentle character: the Prophet ﷺ said whoever is soft, gentle, and easy to deal with is forbidden to the Fire (Tirmidhi 2488).',
      hi: '• Rozana Jahannam se panah ki dua maangein (Qur’an 2:201; Tirmidhi 2572).\n• Paanch waqt ki namaz aur kasrat se Istighfar karein (Qur’an 3:16–17).\n• Sadaqah dein chahe ek khajoor ka aadha tukda ya meethi baat hi kyon na ho (Bukhari 1417).\n• Narm-mizaji ikhtiyar karein: Nabi ﷺ ne farmaya narm aur aasani karne wale par aag haram hai (Tirmidhi 2488).',
      ar: '• الإكثار من سؤال الله الجنة والاستعاذة من النار يوميًا (الترمذي ٢٥٧٢).\n• المحافظة على الصلوات والاستغفار الصادق (آل عمران ١٦-١٧).\n• الصدقة ولو بشق تمرة أو كلمة طيبة (البخاري ١٤١٧).\n• اللين والرفق وحسن الخلق، فالهيّن الليّن حرام على النار (الترمذي ٢٤٨٨).',
      ur: '• روزانہ جنت کا سوال اور جہنم سے پناہ کی دعا مانگیں (ترمذی ۲۵۷۲)۔\n• پانچوں نمازوں کی حفاظت اور کثرت سے استغفار کریں (آل عمران ۱۶-۱۷)۔\n• صدقہ دیں خواہ آدھی کھجور یا اچھی بات ہی ہو (بخاری ۱۴۱۷)۔\n• نرمی اور حسنِ اخلاق اپنائیں: نرم خو بندے پر آگ حرام ہے (ترمذی ۲۴۸۸)۔'
    },
    ref: 'Qur’an 2:201; 3:16–17 · Sahih al-Bukhari 1417 · Jami` at-Tirmidhi 2488, 2572'
  }
];

export interface RamadanStatus {
  inRamadan: boolean;
  ramadanDay: number;
  hijriYear: string;
  targetMs: number;
  estGregorian: string;
}

function getHijriPartsIST(date: Date): { day: number; month: number; year: string } {
  const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric'
  }).formatToParts(date);
  return {
    day: Number((parts.find((p) => p.type === 'day')?.value || '1').replace(/\D/g, '')),
    month: Number((parts.find((p) => p.type === 'month')?.value || '1').replace(/\D/g, '')),
    year: (parts.find((p) => p.type === 'year')?.value || '1448').replace(/\D/g, '')
  };
}

export function computeRamadanStatus(offsetDays: number, lang: Lang): RamadanStatus {
  const now = new Date();
  const shiftedNow = new Date(now.getTime() + offsetDays * 86400000);
  const cur = getHijriPartsIST(shiftedNow);
  const inRamadan = cur.month === 9;

  // Find target date: if in Ramadan -> 1 Shawwal (Eid); otherwise -> 1 Ramadan
  const targetMonth = inRamadan ? 10 : 9;
  let foundDate = new Date(now.getTime() + 60 * 86400000);
  let foundYear = cur.year;

  for (let i = 0; i <= 370; i++) {
    const cand = new Date(now.getTime() + i * 86400000);
    const shiftedCand = new Date(cand.getTime() + offsetDays * 86400000);
    const p = getHijriPartsIST(shiftedCand);
    if (p.month === targetMonth && p.day === 1) {
      foundDate = cand;
      foundYear = p.year;
      break;
    }
  }

  const ymd = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(foundDate);
  const targetMs = new Date(`${ymd}T00:00:00+05:30`).getTime();

  const gregLoc = lang === 'ar' ? 'ar' : lang === 'ur' ? 'ur-IN' : 'en-IN';
  const estGregorian = new Intl.DateTimeFormat(gregLoc, {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(foundDate);

  return {
    inRamadan,
    ramadanDay: cur.day,
    hijriYear: foundYear || cur.year,
    targetMs,
    estGregorian
  };
}

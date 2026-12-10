import type { Lang, LStr } from './noor-i18n';

export interface DualItem {
  title: LStr;
  a: string;
  tr: string;
  m: LStr;
  ref: string;
}

export const SEERAH_I18N: { title: LStr; body: LStr }[] = [
  {
    title: { en: '1. Birth and childhood', hi: '1. Wiladat aur bachpan', ar: '١. المولد والنشأة', ur: '۱۔ ولادت اور بچپن' },
    body: {
      en: 'Born on a Monday in Rabi‘ al-Awwal in the Year of the Elephant (c. 571 CE). His father Abdullah passed away before his birth; he was nursed by Halimah as-Sa‘diyyah, raised by his mother Aminah until age six, then his grandfather Abdul Muttalib, and then his uncle Abu Talib.',
      hi: 'Aam al-Feel (taqreeban 571 CE) mein Rabi al-Awwal ke Peer ke din wiladat hui. Walid Abdullah inteqal farma chuke the. Halimah Sa‘diyah ne doodh pilaya, 6 saal ki umr mein walida Aminah ka inteqal hua, phir dada Abdul Muttalib aur baad mein chacha Abu Talib ne parwarish ki.',
      ar: 'وُلد يوم الاثنين في ربيع الأول عام الفيل (نحو ٥٧١م). توفي أبوه عبد الله قبل ولادته، وأرضعته حليمة السعدية، وتوفيت أمه آمنة وهو في السادسة، ثم كفله جده عبد المطلب ثم عمه أبو طالب.',
      ur: 'عام الفیل (تقریباً ۵۷۱ء) میں ربیع الاول کے پیر کے دن ولادت ہوئی۔ والد عبداللہ ولادت سے پہلے وفات پا چکے تھے۔ حلیمہ سعدیہ نے رضاعت کی، چھ برس کی عمر میں والدہ آمنہ وفات پا گئیں، پھر دادا عبدالمطلب اور چچا ابو طالب نے کفالت کی۔'
    }
  },
  {
    title: { en: '2. Youth and character (Al-Amin)', hi: '2. Jawani aur Al-Amin ka laqab', ar: '٢. الشباب والأمانة', ur: '۲۔ جوانی اور الصادق الامین' },
    body: {
      en: 'Known across Makkah as As-Sadiq Al-Amin (the Truthful, the Trustworthy). He joined Hilf al-Fudul to defend the oppressed and wisely settled the dispute of placing the Black Stone (Hajar al-Aswad) at age 35.',
      hi: 'Makkah mein As-Sadiq aur Al-Amin ke naam se mashhoor the. Mazlumon ki madad ke liye Hilf al-Fudul mein hissa liya aur 35 saal ki umr mein Hajar-e-Aswad rakhne ka jhagda hikmat se hal kiya.',
      ar: 'عُرف بين قريش بالصادق الأمين، وشهد حلف الفضول لنصرة المظلوم، وحكّموه في وضع الحجر الأسود وهو في الخامسة والثلاثين.',
      ur: 'مکہ میں الصادق اور الامین کے لقب سے معروف تھے۔ مظلوموں کی مدد کے معاہدے حلف الفضول میں شریک رہے اور ۳۵ برس کی عمر میں حجرِ اسود نصب کرنے کا تنازع حکمت سے حل فرمایا۔'
    }
  },
  {
    title: { en: '3. Marriage to Khadijah (RA)', hi: '3. Khadijah (RA) se nikah', ar: '٣. الزواج من خديجة رضي الله عنها', ur: '۳۔ حضرت خدیجہؓ سے نکاح' },
    body: {
      en: 'At age 25 he married Khadijah bint Khuwaylid (RA). Their home was filled with devotion, trust, and steadfast companionship until her passing.',
      hi: '25 saal ki umr mein Khadijah bint Khuwaylid (RA) se nikah hua. Unka ghar mohabbat, bharose aur wafadari ki misaal tha.',
      ar: 'تزوج خديجة بنت خويلد رضي الله عنها وهو في الخامسة والعشرين، فكانت نعم السكن والزوجة الصالحة.',
      ur: '۲۵ برس کی عمر میں حضرت خدیجہ بنت خویلدؓ سے نکاح ہوا۔ آپ کا گھرانہ محبت، اعتماد اور وفاداری کی بہترین مثال تھا۔'
    }
  },
  {
    title: { en: '4. First revelation in Cave Hira', hi: '4. Ghar-e-Hira mein pehli wahi', ar: '٤. بدء الوحي في غار حراء', ur: '۴۔ غارِ حرا میں پہلی وحی' },
    body: {
      en: 'At age 40 during Ramadan, Jibril (AS) brought the first revelation: “Read in the name of your Lord who created” (Qur’an 96:1–5). Khadijah (RA) comforted him and stood firmly by him.',
      hi: '40 saal ki umr mein Ramadan mein Ghar-e-Hira mein Jibril (AS) pehli wahi laaye: “Iqra bismi Rabbika...” (96:1–5). Khadijah (RA) ne unhein tasalli di.',
      ar: 'في الأربعين من عمره في رمضان، نزل جبريل عليه السلام في غار حراء بقوله تعالى: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾.',
      ur: '۴۰ برس کی عمر میں رمضان کے مہینے میں غارِ حرا میں حضرت جبریلؑ پہلی وحی لے کر آئے: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ»۔ حضرت خدیجہؓ نے آپ ﷺ کو تسلی دی۔'
    }
  },
  {
    title: { en: '5. Secret & open call to Islam', hi: '5. Khufiya aur khuli dawat', ar: '٥. الدعوة السرية والجهرية', ur: '۵۔ خفیہ اور اعلانیہ دعوت' },
    body: {
      en: 'Three years of quiet da‘wah began with Khadijah, Ali, Zayd ibn Harithah, and Abu Bakr (RA). Then the Prophet ﷺ called Quraysh openly from Mount Safa, and the believers endured persecution with patience.',
      hi: '3 saal khufiya dawat chali jismein Khadijah, Ali, Zayd aur Abu Bakr (RA) ne iman laya. Phir Safa pahadi se khuli dawat di aur sahaba ne sabr se zulm saha.',
      ar: 'استمرت الدعوة السرية ثلاث سنوات، ثم جهر بالدعوة على جبل الصفا، وصبر المسلمون على الأذى بثبات.',
      ur: 'تین سال خفیہ دعوت جاری رہی جس میں حضرت خدیجہؓ، علیؓ، زیدؓ اور ابوبکرؓ ایمان لائے، پھر کوہِ صفا سے اعلانیہ دعوت دی گئی۔'
    }
  },
  {
    title: { en: '6. Abyssinia, boycott & Year of Sorrow', hi: '6. Habshah hijrat aur Aam al-Huzn', ar: '٦. الهجرة إلى الحبشة وعام الحزن', ur: '۶۔ ہجرتِ حبشہ اور عام الحزن' },
    body: {
      en: 'Early Muslims migrated to Abyssinia under the just Negus. After a three-year boycott in Makkah, both Abu Talib and Khadijah (RA) passed away in the 10th year of prophethood, followed by the trial of Ta’if.',
      hi: 'Kuch sahaba ne Habshah ki taraf hijrat ki. 3 saal ke boycott ke baad 10th saal mein Abu Talib aur Khadijah (RA) ka inteqal hua, aur Taif ka safar pesh aaya.',
      ar: 'هاجر المسلمون إلى الحبشة، ثم اشتد الحصار في الشعب، وفي العام العاشر توفي أبو طالب وخديجة رضي الله عنها، ثم كانت رحلة الطائف.',
      ur: 'مسلمانوں نے حبشہ ہجرت کی، پھر تین سالہ مقاطعہ رہا اور نبوت کے دسویں سال ابو طالب اور حضرت خدیجہؓ کا انتقال ہوا، اس کے بعد سفرِ طائف پیش آیا۔'
    }
  },
  {
    title: { en: '7. Al-Isra wal-Mi‘raj', hi: '7. Isra aur Mi‘raj', ar: '٧. الإسراء والمعراج', ur: '۷۔ اسراء اور معراج' },
    body: {
      en: 'Allah honoured His Messenger ﷺ with the night journey from Makkah to Masjid al-Aqsa and ascension through the heavens, where the five daily prayers were gifted.',
      hi: 'Allah ne Nabi ﷺ ko Makkah se Masjid al-Aqsa aur aasmanon ki sair karwai, jahan 5 waqt ki namaz farz hui.',
      ar: 'أسرى الله بنبيه ﷺ من المسجد الحرام إلى المسجد الأقصى ثم عُرج به إلى السماوات العلى حيث فُرضت الصلوات الخمس.',
      ur: 'اللہ نے نبی ﷺ کو مسجدِ حرام سے مسجدِ اقصیٰ تک رات میں سیر کرائی اور آسمانوں پر معراج عطا فرمائی جہاں پانچ نمازیں فرض ہوئیں۔'
    }
  },
  {
    title: { en: '8. Hijrah to Madinah (622 CE)', hi: '8. Madinah ki taraf Hijrat', ar: '٨. الهجرة إلى المدينة المنورة', ur: '۸۔ مدینہ منورہ کی طرف ہجرت' },
    body: {
      en: 'Accompanied by Abu Bakr (RA) through Cave Thawr, the Prophet ﷺ arrived in Madinah, built Masjid an-Nabawi, united Muhajirun and Ansar in brotherhood, and established a just community charter.',
      hi: 'Abu Bakr (RA) ke saath Ghar-e-Thawr se guzarte hue Madinah pahunche, Masjid-e-Nabawi tamir ki aur Muhajireen wa Ansar mein bhaichara qaim kiya.',
      ar: 'هاجر مع أبي بكر الصديق رضي الله عنه، وبنى المسجد النبوي، وآخى بين المهاجرين والأنصار، ووضع وثيقة المدينة.',
      ur: 'حضرت ابوبکرؓ کے ساتھ غارِ ثور سے ہوتے ہوئے مدینہ تشریف لائے، مسجدِ نبوی تعمیر کی اور مہاجرین و انصار میں مواخات قائم فرمائی۔'
    }
  },
  {
    title: { en: '9. Badr, Uhud, Trench & Hudaybiyyah', hi: '9. Badr, Uhud, Khandaq aur Hudaybiyyah', ar: '٩. بدر وأحد والخندق والحديبية', ur: '۹۔ بدر، احد، خندق اور حدیبیہ' },
    body: {
      en: 'From victory at Badr (2 AH), lessons of obedience at Uhud (3 AH), patience at the Trench (5 AH), to the peaceful Treaty of Hudaybiyyah (6 AH) which the Qur’an calls a clear victory (48:1).',
      hi: 'Badr (2 AH) ki fatah, Uhud (3 AH) ka sabaq, Khandaq (5 AH) ka sabr aur Sulah-e-Hudaybiyyah (6 AH) jise Qur’an ne khuli fatah kaha (48:1).',
      ar: 'من نصر بدر (٢ هـ) ودروس أحد (٣ هـ) وثبات الخندق (٥ هـ) إلى صلح الحديبية (٦ هـ) الذي سماه الله فتحًا مبينًا.',
      ur: 'غزوۂ بدر (۲ھ) کی فتح، احد (۳ھ) کا سبق، خندق (۵ھ) کا صبر اور صلحِ حدیبیہ (۶ھ) جسے قرآن نے فتحِ مبین قرار دیا۔'
    }
  },
  {
    title: { en: '10. Conquest of Makkah, Farewell Hajj & Passing', hi: '10. Fatah-e-Makkah, Hajjatul Wida aur Wisal', ar: '١٠. فتح مكة وحجة الوداع والوفاة', ur: '۱۰۔ فتح مکہ، حجۃ الوداع اور وصال' },
    body: {
      en: 'In 8 AH he entered Makkah peacefully with 10,000 companions, cleared the Ka‘bah of idols, and forgave Quraysh. In 10 AH he delivered the Farewell Sermon at Arafah, and in Rabi‘ al-Awwal 11 AH he passed away at age 63.',
      hi: '8 AH mein 10,000 sahaba ke saath Makkah fatah hua aur sab ko maaf kiya. 10 AH mein Hajjatul Wida ka khutba diya, aur 11 AH mein 63 saal ki umr mein wisal farmaya.',
      ar: 'فتح مكة عام ٨ هـ بعفوٍ عام، ثم خطب في حجة الوداع عام ١٠ هـ، وتوفي في ربيع الأول ١١ هـ عن ثلاث وستين سنة.',
      ur: '۸ھ میں دس ہزار صحابہ کے ساتھ مکہ فتح ہوا اور عام معافی کا اعلان فرمایا۔ ۱۰ھ میں حجۃ الوداع کا خطبہ دیا اور ۱۱ھ میں ۶۳ برس کی عمر میں وصال فرمایا۔'
    }
  }
];

export const WIVES_I18N: { title: LStr; body: LStr }[] = [
  { title: { en: '1. Khadijah bint Khuwaylid (RA)', hi: '1. Khadijah bint Khuwaylid (RA)', ar: '١. خديجة بنت خويلد رضي الله عنها', ur: '۱۔ حضرت خدیجہ بنت خویلدؓ' }, body: { en: 'First to believe, married 25 years, Mother of the Prophet’s children (except Ibrahim), comforted him at revelation.', hi: 'Pehli momina, Nabi ﷺ ki pehli biwi, har mushkil mein saath diya.', ar: 'أول من آمن، أم أولاد النبي ﷺ إلا إبراهيم، ونصرت الرسالة بمالها ونفسها.', ur: 'سب سے پہلے ایمان لائیں، حضرت ابراہیمؑ کے سوا تمام اولادِ نبوی کی والدہ اور دین کی سب سے بڑی معاون تھیں۔' } },
  { title: { en: '2. Sawdah bint Zam‘ah (RA)', hi: '2. Sawdah bint Zam‘ah (RA)', ar: '٢. سودة بنت زمعة رضي الله عنها', ur: '۲۔ حضرت سودہ بنت زمعہؓ' }, body: { en: 'Early Abyssinian migrant known for kindness, charity, and warmth.', hi: 'Habshah ki hijrat karne wali, nihayat narm-dil aur sakhi thin.', ar: 'من المهاجرات الأوليات، عُرفت بالخير والصدقة وطيب القلب.', ur: 'ابتدائی مہاجرات میں سے تھیں، سخاوت اور نرمی کے لیے مشہور تھیں۔' } },
  { title: { en: '3. Aishah bint Abi Bakr (RA)', hi: '3. Aishah bint Abi Bakr (RA)', ar: '٣. عائشة بنت أبي بكر رضي الله عنها', ur: '۳۔ حضرت عائشہ بنت ابی بکرؓ' }, body: { en: 'Great scholar of Hadith, Tafsir, and Fiqh who taught generations of companions and students.', hi: 'Hadith, Tafsir aur Fiqh ki azeem aalima, unhone hazaron masail ummat tak pahunchaye.', ar: 'عالمة الأمة وفقيهتها، روت الكثير من أحاديث النبي ﷺ وعلّمت الأجيال.', ur: 'حدیث، تفسیر اور فقہ کی عظیم عالمہ جن سے امت نے بے شمار دینی علوم سیکھے۔' } },
  { title: { en: '4. Hafsah bint Umar (RA)', hi: '4. Hafsah bint Umar (RA)', ar: '٤. حفصة بنت عمر رضي الله عنها', ur: '۴۔ حضرت حفصہ بنت عمرؓ' }, body: { en: 'Devoted worshipper and guardian of the first written compilation (Mushaf) of the Qur’an.', hi: 'Ibadat guzar thin aur Qur’an ka pehla likha hua nuskha unhi ke paas mehfooz raha.', ar: 'الصوّامة القوّامة، وحفظت النسخة الأولى المجموعة للقرآن الكريم.', ur: 'نہایت عبادت گزار تھیں اور قرآنِ مجید کا پہلا جمع شدہ نسخہ آپ ہی کے پاس محفوظ رہا۔' } },
  { title: { en: '5. Zaynab bint Khuzaymah (RA)', hi: '5. Zaynab bint Khuzaymah (RA)', ar: '٥. زينب بنت خزيمة رضي الله عنها', ur: '۵۔ حضرت زینب بنت خزیمہؓ' }, body: { en: 'Titled “Mother of the Poor” (Umm al-Masakin) for her endless generosity.', hi: 'Gharibon ki madad ki wajah se “Ummul Masakeen” kehlayin.', ar: 'لُقبت بأم المساكين لكثرة إحسانها وصدقتها.', ur: 'فقراء کی بے حد مدد کی وجہ سے ام المساکین کہلائیں۔' } },
  { title: { en: '6. Umm Salamah (RA)', hi: '6. Umm Salamah (RA)', ar: '٦. أم سلمة رضي الله عنها', ur: '۶۔ حضرت ام سلمہؓ' }, body: { en: 'Known for wisdom and sound counsel, especially advising the Prophet ﷺ at Hudaybiyyah.', hi: 'Hikmat aur danishmandi mein mashhoor; Sulah-e-Hudaybiyyah par behtareen mashwara diya.', ar: 'عُرفت بالحكمة والرأي السديد، وأشارت على النبي ﷺ يوم الحديبية.', ur: 'حکمت و دانائی کے لیے مشہور، صلحِ حدیبیہ کے موقع پر آپ ﷺ کو نہایت عمدہ مشورہ دیا۔' } },
  { title: { en: '7. Zaynab bint Jahsh (RA)', hi: '7. Zaynab bint Jahsh (RA)', ar: '٧. زينب بنت جحش رضي الله عنها', ur: '۷۔ حضرت زینب بنت جحشؓ' }, body: { en: 'Praised for crafting with her own hands and giving abundantly in charity.', hi: 'Apne haath se kaam karke ghareebon ko sadqah dene mein aage thin.', ar: 'كانت تعمل بيدها وتتصدق في سبيل الله بسخاء.', ur: 'اپنے ہاتھ سے کما کر صدقہ کرنے اور عبادت میں معروف تھیں۔' } },
  { title: { en: '8. Juwayriyah bint al-Harith (RA)', hi: '8. Juwayriyah bint al-Harith (RA)', ar: '٨. جويرية بنت الحارث رضي الله عنها', ur: '۸۔ حضرت جویریہ بنت الحارثؓ' }, body: { en: 'Her marriage brought freedom and guidance to hundreds of families of Banu al-Mustaliq.', hi: 'Unke nikah ki barkat se Banu Mustaliq ke saikdon log azaad hue aur Islam qubool kiya.', ar: 'كانت أعظم نساء قومها بركة، إذ أعتق المسلمون بسبب زواجها مئات الأسر.', ur: 'آپ کے نکاح کی برکت سے بنو مصطلق کے سینکڑوں قیدی آزاد ہوئے اور اسلام لائے۔' } },
  { title: { en: '9. Umm Habibah (RA)', hi: '9. Umm Habibah (RA)', ar: '٩. أم حبيبة رضي الله عنها', ur: '۹۔ حضرت ام حبیبہؓ' }, body: { en: 'Ramlah bint Abi Sufyan, steadfast in faith through migration and separation.', hi: 'Hijrat aur azmaishon ke bawajood iman par chattan ki tarah qaim rahin.', ar: 'ثبتت على إيمانها في الهجرة والغربة بثبات عظيم.', ur: 'ہجرت اور آزمائشوں کے باوجود ایمان پر مضبوطی سے قائم رہیں۔' } },
  { title: { en: '10. Safiyyah bint Huyayy (RA)', hi: '10. Safiyyah bint Huyayy (RA)', ar: '١٠. صفية بنت حيي رضي الله عنها', ur: '۱۰۔ حضرت صفیہ بنت حییؓ' }, body: { en: 'Dignified, patient, and gentle; the Prophet ﷺ defended her honour.', hi: 'Ba-waqar, sabr karne wali aur narm-mizaj thin.', ar: 'اتصفت بالحلم والوقار والصبر وحسن الخلق.', ur: 'باوقار، صابرہ اور نرم دل تھیں۔' } },
  { title: { en: '11. Maymunah bint al-Harith (RA)', hi: '11. Maymunah bint al-Harith (RA)', ar: '١١. ميمونة بنت الحارث رضي الله عنها', ur: '۱۱۔ حضرت میمونہ بنت الحارثؓ' }, body: { en: 'Devoted to maintaining family ties and deep piety; the last of the Mothers of the Believers married by the Prophet ﷺ.', hi: 'Silah-rehmi aur taqwa mein mashhoor; Azwaj-e-Mutahharat mein aakhri nikah unhi se hua.', ar: 'عُرفت بصلة الرحم والتقوى، وهي آخر من تزوجهن النبي ﷺ.', ur: 'صلہ رحمی اور تقویٰ کے لیے مشہور، ازواجِ مطہرات میں سب سے آخر میں آپ سے نکاح ہوا۔' } }
];

export const CALIPHS_I18N: { name: LStr; title: LStr; bio: LStr }[] = [
  {
    name: { en: 'Abu Bakr as-Siddiq (RA)', hi: 'Abu Bakr as-Siddiq (RA)', ar: 'أبو بكر الصديق رضي الله عنه', ur: 'حضرت ابوبکر صدیقؓ' },
    title: { en: 'As-Siddiq — The Truthful (11–13 AH)', hi: 'As-Siddiq — Sachche (11–13 AH)', ar: 'الصديق (١١–١٣ هـ)', ur: 'الصدیق (۱۱–۱۳ھ)' },
    bio: {
      en: 'Closest companion of the Prophet ﷺ in Cave Thawr and the Hijrah. Steadied the Ummah after the Prophet’s passing, upheld Zakah, and ordered the first compilation of the Qur’an.',
      hi: 'Ghar-e-Thawr aur Hijrat ke saathi. Nabi ﷺ ke wisal ke baad ummat ko sambhala aur Qur’an ko ek jagah jama karne ka hukm diya.',
      ar: 'رفيق الغار والهجرة، ثبت الأمة بعد وفاة النبي ﷺ وأمر بجمع القرآن الكريم.',
      ur: 'غارِ ثور اور ہجرت کے رفیق۔ وصالِ نبوی کے بعد امت کو سنبھالا اور قرآنِ مجید کو یکجا جمع کرنے کا حکم دیا۔'
    }
  },
  {
    name: { en: 'Umar ibn al-Khattab (RA)', hi: 'Umar ibn al-Khattab (RA)', ar: 'عمر بن الخطاب رضي الله عنه', ur: 'حضرت عمر فاروقؓ' },
    title: { en: 'Al-Faruq — Distinguisher of Truth (13–23 AH)', hi: 'Al-Faruq — Haq o Baatil mein farq karne wale (13–23 AH)', ar: 'الفاروق (١٣–٢٣ هـ)', ur: 'الفاروق (۱۳–۲۳ھ)' },
    bio: {
      en: 'Renowned for justice, humility, public welfare institutions, and initiating the Hijri calendar. Martyred during Fajr prayer in 23 AH.',
      hi: 'Insaf, saadgi aur awami khidmat ke liye mashhoor. Hijri calendar unhi ke daur mein shuru hua. 23 AH mein Fajr mein shaheed hue.',
      ar: 'اشتهر بالعدل والتواضع ووضع التاريخ الهجري، واستُشهد في صلاة الفجر سنة ٢٣ هـ.',
      ur: 'عدل و انصاف، سادگی اور عوامی فلاح کے لیے مشہور۔ ہجری تقویم کا آغاز فرمایا اور ۲۳ھ میں نمازِ فجر میں شہید ہوئے۔'
    }
  },
  {
    name: { en: 'Uthman ibn Affan (RA)', hi: 'Uthman ibn Affan (RA)', ar: 'عثمان بن عفان رضي الله عنه', ur: 'حضرت عثمان غنیؓ' },
    title: { en: 'Dhun-Nurayn — Possessor of Two Lights (23–35 AH)', hi: 'Dhun-Nurayn — Do Nooron wale (23–35 AH)', ar: 'ذو النورين (٢٣–٣٥ هـ)', ur: 'ذوالنورین (۲۳–۳۵ھ)' },
    bio: {
      en: 'Married two daughters of the Prophet ﷺ in succession. Famous for unmatched generosity (Well of Rumah, Tabuk army) and standardizing the written Qur’anic Mushaf.',
      hi: 'Nabi ﷺ ki do betiyon se nikah hua. Be-misal sakhawat aur Qur’an ki standard nakal (Mushaf-e-Uthmani) tayyar karwane ke liye mashhoor.',
      ar: 'تزوج ابنتي النبي ﷺ، واشتهر بالسخاء وجمع الناس على مصحف واحد.',
      ur: 'نبی ﷺ کی دو صاحبزادیوں سے یکے بعد دیگرے نکاح ہوا۔ بے مثال سخاوت اور مصحفِ عثمانی کی تدوین آپ کا عظیم کارنامہ ہے۔'
    }
  },
  {
    name: { en: 'Ali ibn Abi Talib (RA)', hi: 'Ali ibn Abi Talib (RA)', ar: 'علي بن أبي طالب رضي الله عنه', ur: 'حضرت علی المرتضیٰؓ' },
    title: { en: 'Abu Turab — Gate of Knowledge (35–40 AH)', hi: 'Abu Turab — Ilm o Bahaduri ke paikar (35–40 AH)', ar: 'أبو تراب (٣٥–٤٠ هـ)', ur: 'ابوتراب (۳۵–۴۰ھ)' },
    bio: {
      en: 'Cousin and son-in-law of the Prophet ﷺ, husband of Fatimah (RA), first youth to accept Islam, slept in the Prophet’s bed on the Hijrah night. Known for deep wisdom, eloquence, and justice.',
      hi: 'Nabi ﷺ ke chachazad bhai aur damad, Fatimah (RA) ke shauhar. Ilm, hikmat, bahaduri aur insaf ke liye mashhoor.',
      ar: 'ابن عم النبي ﷺ وصهره وزوج فاطمة رضي الله عنها، اشتهر بالعلم والشجاعة والعدل.',
      ur: 'نبی ﷺ کے چچازاد بھائی، داماد اور حضرت فاطمہؓ کے شوہر۔ علم، حکمت، شجاعت اور عدل کے لیے معروف۔'
    }
  }
];

export const CALIPHS_NOTE: LStr = {
  en: 'The Prophet ﷺ named Abu Bakr, Umar, Uthman, and Ali (RA) among the ten promised Paradise (Jami` at-Tirmidhi 3747; Sunan Abi Dawud 4649).',
  hi: 'Nabi ﷺ ne Abu Bakr, Umar, Uthman aur Ali (RA) ko un das sahaba mein shumar farmaya jinhein dunya mein Jannat ki basharat mili (Tirmidhi 3747).',
  ar: 'بشّر النبي ﷺ أبا بكر وعمر وعثمان وعليًا رضي الله عنهم بالجنة ضمن العشرة المبشرين (الترمذي ٣٧٤٧).',
  ur: 'نبی ﷺ نے حضرت ابوبکر، عمر، عثمان اور علیؓ کو ان دس صحابہ میں شمار فرمایا جنہیں دنیا میں جنت کی بشارت دی گئی (ترمذی ۳۷۴۷)۔'
};

export const DAILY_DUAS_I18N: DualItem[] = [
  {
    title: { en: 'On waking up', hi: 'Jaagne ki dua', ar: 'دعاء الاستيقاظ', ur: 'بیدار ہونے کی دعا' },
    a: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    tr: 'Alhamdu lillahil-ladhi ahyana ba‘da ma amatana wa ilayhin-nushur.',
    m: { en: 'All praise is for Allah who gave us life after causing us to die, and to Him is the resurrection.', hi: 'Sab tareef Allah ke liye hai jisne humein neend (maut) ke baad phir zinda kiya aur usi ki taraf lautna hai.', ar: 'الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.', ur: 'تمام تعریف اللہ کے لیے ہے جس نے ہمیں موت (نیند) کے بعد زندہ کیا اور اسی کی طرف اٹھنا ہے۔' },
    ref: 'Sahih al-Bukhari 6312'
  },
  {
    title: { en: 'Before eating', hi: 'Khane se pehle ki dua', ar: 'دعاء قبل الطعام', ur: 'کھانے سے پہلے کی دعا' },
    a: 'بِسْمِ اللَّهِ',
    tr: 'Bismillah.',
    m: { en: 'In the name of Allah.', hi: 'Allah ke naam se shuru.', ar: 'بسم الله.', ur: 'اللہ کے نام سے۔' },
    ref: 'Sahih al-Bukhari 5376'
  },
  {
    title: { en: 'After eating', hi: 'Khane ke baad ki dua', ar: 'دعاء بعد الطعام', ur: 'کھانے کے بعد کی دعا' },
    a: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    tr: 'Alhamdu lillahil-ladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.',
    m: { en: 'Praise be to Allah who fed me this and provided it without any might or power from me.', hi: 'Sab tareef Allah ke liye jisne mujhe yeh khilaya aur meri kisi taaqat ke baghair ata farmaya.', ar: 'الحمد لله الذي أطعمني هذا ورزقنيه من غير حول مني ولا قوة.', ur: 'تمام تعریف اللہ کے لیے جس نے مجھے یہ کھلایا اور میری کسی طاقت و قوت کے بغیر عطا فرمایا۔' },
    ref: 'Sunan Abi Dawud 4023; Jami` at-Tirmidhi 3458'
  },
  {
    title: { en: 'Leaving home', hi: 'Ghar se nikalne ki dua', ar: 'دعاء الخروج من المنزل', ur: 'گھر سے نکلنے کی دعا' },
    a: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    tr: 'Bismillahi tawakkaltu ‘alallahi, wa la hawla wa la quwwata illa billah.',
    m: { en: 'In the name of Allah; I place my trust in Allah; there is no might or power except with Allah.', hi: 'Allah ke naam se, maine Allah par bharosa kiya, aur neki karne ya burai se bachne ki taaqat sirf Allah se hai.', ar: 'بسم الله توكلت على الله ولا حول ولا قوة إلا بالله.', ur: 'اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور طاقت و قوت صرف اللہ ہی سے ہے۔' },
    ref: 'Sunan Abi Dawud 5095; Jami` at-Tirmidhi 3426'
  },
  {
    title: { en: 'Before sleeping', hi: 'Sone se pehle ki dua', ar: 'دعاء النوم', ur: 'سونے سے پہلے کی دعا' },
    a: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    tr: 'BismikAllahumma amutu wa ahya.',
    m: { en: 'In Your name, O Allah, I die and I live.', hi: 'Ae Allah, Tere hi naam ke saath main sota (marta) aur jaagta hoon.', ar: 'باسمك اللهم أموت وأحيا.', ur: 'اے اللہ! تیرے ہی نام کے ساتھ میں مرتا ہوں اور زندہ ہوتا ہوں۔' },
    ref: 'Sahih al-Bukhari 6324'
  },
  {
    title: { en: 'For parents (Qur’an 17:24)', hi: 'Walidain ke liye dua (Qur’an 17:24)', ar: 'دعاء للوالدين', ur: 'والدین کے لیے دعا' },
    a: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    tr: 'Rabbir-hamhuma kama rabbayani saghira.',
    m: { en: 'My Lord, have mercy upon them as they brought me up when I was small.', hi: 'Ae mere Rab, un dono par reham farma jaisa unhone bachpan mein meri parwarish ki.', ar: 'رب ارحمهما كما ربياني صغيرًا.', ur: 'اے میرے رب! ان دونوں پر رحم فرما جیسا انہوں نے بچپن میں میری پرورش کی۔' },
    ref: 'Qur’an 17:24'
  },
  {
    title: { en: 'Good in both worlds', hi: 'Dunya aur Aakhirat ki bhalai', ar: 'خيري الدنيا والآخرة', ur: 'دنیا و آخرت کی بھلائی' },
    a: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    tr: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar.',
    m: { en: 'Our Lord, give us good in this world and good in the Hereafter and protect us from the Fire.', hi: 'Ae hamare Rab, humein dunya mein bhi bhalai de, aakhirat mein bhi bhalai de aur aag ke azaab se bacha.', ar: 'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار.', ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما، آخرت میں بھی بھلائی دے اور آگ کے عذاب سے بچا۔' },
    ref: 'Qur’an 2:201'
  },
  {
    title: { en: 'For a steady heart', hi: 'Dil ki mazbooti ki dua', ar: 'ثبات القلب على الهداية', ur: 'دل کی ثابت قدمی کی دعا' },
    a: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ',
    tr: 'Rabbana la tuzigh qulubana ba‘da idh hadaytana wa hab lana min ladunka rahmah, innaka Antal-Wahhab.',
    m: { en: 'Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself.', hi: 'Ae hamare Rab, hidayat dene ke baad hamare dilon ko tedha na kar aur humein apni khaas rehmat ata farma.', ar: 'ربنا لا تزغ قلوبنا بعد إذ هديتنا وهب لنا من لدنك رحمة.', ur: 'اے ہمارے رب! ہدایت دینے کے بعد ہمارے دلوں کو ٹیڑھا نہ فرما اور ہمیں اپنے پاس سے رحمت عطا کر۔' },
    ref: 'Qur’an 3:8'
  }
];

export const PROPHETS_DUAS_I18N: DualItem[] = [
  {
    title: { en: 'Adam & Hawwa (AS)', hi: 'Adam aur Hawwa (AS)', ar: 'آدم وحواء عليهما السلام', ur: 'حضرت آدم و حواؑ' },
    a: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    tr: 'Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin.',
    m: { en: 'Our Lord, we have wronged ourselves; if You do not forgive us and have mercy on us, we will surely be among the losers.', hi: 'Ae hamare Rab, humne apni jaanon par zulm kiya; agar Tu humein maaf na kare aur reham na farmaye to hum nuqsan uthane walon mein ho jayenge.', ar: 'ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين.', ur: 'اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اگر تو ہمیں نہ بخشے اور رحم نہ فرمائے تو ہم نقصان اٹھانے والوں میں سے ہو جائیں گے۔' },
    ref: 'Qur’an 7:23'
  },
  {
    title: { en: 'Nuh (AS)', hi: 'Nuh (AS)', ar: 'نوح عليه السلام', ur: 'حضرت نوحؑ' },
    a: 'رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ',
    tr: 'Rabbighfir li wa li-walidayya wa li-man dakhala baytiya mu’minan wa lil-mu’minina wal-mu’minat.',
    m: { en: 'My Lord, forgive me, my parents, whoever enters my house as a believer, and the believing men and women.', hi: 'Ae mere Rab, mujhe, mere walidain ko, mere ghar mein iman ke saath aane walon ko aur tamam momin mardon aur auraton ko bakhsh de.', ar: 'رب اغفر لي ولوالدي ولمن دخل بيتي مؤمنًا وللمؤمنين والمؤمنات.', ur: 'اے میرے رب! مجھے، میرے والدین کو، میرے گھر میں ایمان کے ساتھ داخل ہونے والوں کو اور تمام مومن مردوں اور عورتوں کو بخش دے۔' },
    ref: 'Qur’an 71:28'
  },
  {
    title: { en: 'Ibrahim (AS)', hi: 'Ibrahim (AS)', ar: 'إبراهيم عليه السلام', ur: 'حضرت ابراہیمؑ' },
    a: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    tr: 'Rabbij‘alni muqimas-salati wa min dhurriyyati, Rabbana wa taqabbal du‘a’.',
    m: { en: 'My Lord, make me an establisher of prayer, and from my descendants. Our Lord, accept my supplication.', hi: 'Ae mere Rab, mujhe aur meri aulad ko namaz qaim karne wala bana, aur ae hamare Rab meri dua qubool farma.', ar: 'رب اجعلني مقيم الصلاة ومن ذريتي ربنا وتقبل دعاء.', ur: 'اے میرے رب! مجھے اور میری اولاد کو نماز قائم کرنے والا بنا اور ہماری دعا قبول فرما۔' },
    ref: 'Qur’an 14:40'
  },
  {
    title: { en: 'Yusuf (AS)', hi: 'Yusuf (AS)', ar: 'يوسف عليه السلام', ur: 'حضرت یوسفؑ' },
    a: 'فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
    tr: 'Fatiras-samawati wal-ardi Anta waliyyi fid-dunya wal-akhirah, tawaffani musliman wa alhiqni bis-salihin.',
    m: { en: 'Creator of the heavens and earth, You are my protector in this world and the Hereafter. Cause me to die a Muslim and join me with the righteous.', hi: 'Aasmano aur zameen ke paida karne wale, Tu dunya aur aakhirat mein mera kaarsaaz hai; mujhe Islam par maut de aur nekon mein mila de.', ar: 'فاطر السماوات والأرض أنت وليي في الدنيا والآخرة توفني مسلمًا وألحقني بالصالحين.', ur: 'آسمانوں اور زمین کے پیدا کرنے والے! تو دنیا و آخرت میں میرا ولی ہے، مجھے اسلام پر موت دے اور نیک لوگوں میں شامل فرما۔' },
    ref: 'Qur’an 12:101'
  },
  {
    title: { en: 'Ayyub (AS)', hi: 'Ayyub (AS)', ar: 'أيوب عليه السلام', ur: 'حضرت ایوبؑ' },
    a: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ',
    tr: 'Anni massaniyad-durru wa Anta arhamur-rahimin.',
    m: { en: 'Indeed, adversity has touched me, and You are the Most Merciful of the merciful.', hi: 'Beshak mujhe takleef pahunchi hai aur Tu sab reham karne walon se badh kar reham karne wala hai.', ar: 'أني مسني الضر وأنت أرحم الراحمين.', ur: 'بے شک مجھے تکلیف پہنچی ہے اور تو سب رحم کرنے والوں سے بڑھ کر رحم فرمانے والا ہے۔' },
    ref: 'Qur’an 21:83'
  },
  {
    title: { en: 'Yunus (AS)', hi: 'Yunus (AS)', ar: 'يونس عليه السلام', ur: 'حضرت یونسؑ' },
    a: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    tr: 'La ilaha illa Anta subhanaka inni kuntu minaz-zalimin.',
    m: { en: 'There is no deity except You; glory be to You; indeed I was among the wrongdoers.', hi: 'Tere siwa koi mabood nahi, Tu paak hai, beshak mujhse hi ghalti hui.', ar: 'لا إله إلا أنت سبحانك إني كنت من الظالمين.', ur: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصوروار تھا۔' },
    ref: 'Qur’an 21:87'
  },
  {
    title: { en: 'Musa (AS) — Ease & speech', hi: 'Musa (AS) — Aasani ki dua', ar: 'موسى عليه السلام', ur: 'حضرت موسیٰؑ — شرحِ صدر' },
    a: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
    tr: 'Rabbish-rah li sadri, wa yassir li amri, wahlul ‘uqdatan min lisani, yafqahu qawli.',
    m: { en: 'My Lord, expand for me my chest, ease for me my task, and untie the knot from my tongue so they understand my speech.', hi: 'Ae mere Rab, mera seena khol de, mera kaam aasan farma aur meri zuban ki girah khol de taaki log meri baat samjhein.', ar: 'رب اشرح لي صدري ويسر لي أمري واحلل عقدة من لساني يفقهوا قولي.', ur: 'اے میرے رب! میرا سینہ کھول دے، میرا کام آسان فرما اور میری زبان کی گرہ کھول دے تاکہ لوگ میری بات سمجھیں۔' },
    ref: 'Qur’an 20:25–28'
  },
  {
    title: { en: 'Musa (AS) — In need', hi: 'Musa (AS) — Khair ki dua', ar: 'موسى عليه السلام في الحاجة', ur: 'حضرت موسیٰؑ — خیر کی طلب' },
    a: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    tr: 'Rabbi inni lima anzalta ilayya min khayrin faqir.',
    m: { en: 'My Lord, indeed I am in need of whatever good You would send down to me.', hi: 'Ae mere Rab, jo bhi khair Tu meri taraf utare main uska mohtaj hoon.', ar: 'رب إني لما أنزلت إلي من خير فقير.', ur: 'اے میرے رب! تو جو بھی خیر میری طرف نازل فرمائے میں اس کا محتاج ہوں۔' },
    ref: 'Qur’an 28:24'
  },
  {
    title: { en: 'Zakariya (AS)', hi: 'Zakariya (AS)', ar: 'زكريا عليه السلام', ur: 'حضرت زکریاؑ' },
    a: 'رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ',
    tr: 'Rabbi la tadharni fardan wa Anta khayrul-warithin.',
    m: { en: 'My Lord, do not leave me alone, while You are the best of inheritors.', hi: 'Ae mere Rab, mujhe akela na chhod aur Tu sabse behtareen waris hai.', ar: 'رب لا تذرني فردًا وأنت خير الوارثين.', ur: 'اے میرے رب! مجھے اکیلا نہ چھوڑ اور تو سب سے بہتر وارث ہے۔' },
    ref: 'Qur’an 21:89'
  },
  {
    title: { en: 'Sulayman (AS)', hi: 'Sulayman (AS)', ar: 'سليمان عليه السلام', ur: 'حضرت سلیمانؑ' },
    a: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
    tr: 'Rabbi awzi‘ni an ashkura ni‘matakal-lati an‘amta ‘alayya wa ‘ala walidayya wa an a‘mala salihan tardahu wa adkhilni bi-rahmatika fi ‘ibadikas-salihin.',
    m: { en: 'My Lord, inspire me to be grateful for Your favour upon me and my parents, to do righteous deeds that please You, and admit me by Your mercy among Your righteous servants.', hi: 'Ae mere Rab, mujhe taufeeq de ki main Teri nematon ka shukr ada karun jo mujh par aur mere walidain par hain, aur aise nek amal karun jinse Tu raazi ho.', ar: 'رب أوزعني أن أشكر نعمتك التي أنعمت علي وعلى والدي وأن أعمل صالحًا ترضاه وأدخلني برحمتك في عبادك الصالحين.', ur: 'اے میرے رب! مجھے توفیق دے کہ میں تیری ان نعمتوں کا شکر ادا کروں جو تو نے مجھ پر اور میرے والدین پر کیں، اور ایسے نیک عمل کروں جن سے تو راضی ہو۔' },
    ref: 'Qur’an 27:19'
  },
  {
    title: { en: 'Prophet Muhammad ﷺ — For Knowledge', hi: 'Nabi Muhammad ﷺ — Ilm mein izafe ki dua', ar: 'النبي محمد ﷺ — طلب العلم', ur: 'نبی کریم ﷺ — علم میں اضافے کی دعا' },
    a: 'رَّبِّ زِدْنِي عِلْمًا',
    tr: 'Rabbi zidni ‘ilma.',
    m: { en: 'My Lord, increase me in knowledge.', hi: 'Ae mere Rab, mere ilm mein izafa farma.', ar: 'رب زدني علمًا.', ur: 'اے میرے رب! میرے علم میں اضافہ فرما۔' },
    ref: 'Qur’an 20:114'
  }
];

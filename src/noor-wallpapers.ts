/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { tL, type Lang, type LStr } from './noor-i18n';

export type WallCategory = 'all' | 'sacred' | 'flowers' | 'quotes';

interface WallpaperItem {
  id: string;
  cat: Exclude<WallCategory, 'all'>;
  src: string;
  title: LStr;
  sub: LStr;
  grad: string;
  verseAr?: string;
  verseTr?: string;
  verseEn?: string;
  caption?: string;
}

export const WALLPAPERS: WallpaperItem[] = [
  // ==========================================
  // 1. SACRED SANCTUARIES (Makkah, Madinah, Al-Aqsa, Baghdad, Karbala)
  // ==========================================
  {
    id: 'sacred_kaabah_dawn',
    cat: 'sacred',
    src: './src/assets/images/kaabah_dawn_wallpaper_1796830965938.jpg',
    title: { en: 'Makkah — Holy Ka‘bah at Dawn', hi: 'Makkah — Ka‘bah Sharif (Dawn Photo)', ar: 'مكة المكرمة — الكعبة المشرفة فجرًا', ur: 'مکہ مکرمہ — خانۂ کعبہ کی نورانی صبح' },
    sub: { en: 'Holy Ka‘bah at dawn', hi: 'Haram Sharif ka manzar', ar: 'المسجد الحرام', ur: 'حرمِ مکہ کا منظر' },
    grad: 'linear-gradient(160deg,#f7dce3,#e8d5cc)'
  },
  {
    id: 'sacred_makkah_arch',
    cat: 'sacred',
    src: './assets/aistudio/17e48d89e47f8f923cb053f767a4037f_73b13cd9.jpg',
    title: { en: 'Makkah — White Marble Archway', hi: 'Makkah — Sang-e-Marmar Mehrab', ar: 'مكة — أروقة الحرم المكي', ur: 'مکہ مکرمہ — سفید محراب' },
    sub: { en: 'Masjid al-Haram marble columns', hi: 'Masjid al-Haram sutoon', ar: 'المسجد الحرام', ur: 'مسجد الحرام کا ستون' },
    grad: 'linear-gradient(160deg,#d8dce0,#f4ead7)'
  },
  {
    id: 'sacred_makkah_twilight',
    cat: 'sacred',
    src: './assets/aistudio/df6f21505064dccceb2366019a7b9756_eaa66da6.jpg',
    title: { en: 'Masjid al-Haram Twilight Glow', hi: 'Masjid al-Haram Shaam', ar: 'المسجد الحرام وقت الغروب', ur: 'مسجد الحرام کی شام' },
    sub: { en: 'Golden sunset over the sanctuary', hi: 'Makkah ki shaam', ar: 'بيت الله الحرام', ur: 'حرمِ کعبہ' },
    grad: 'linear-gradient(160deg,#4c5870,#d8cfc4)'
  },
  {
    id: 'sacred_madinah_green_dome_dawn',
    cat: 'sacred',
    src: './src/assets/images/madinah_dome_wallpaper_1796830968318.jpg',
    title: { en: 'Madinah — The Green Dome', hi: 'Madinah — Gumbad-e-Khazra', ar: 'المدينة المنورة — القبة الخضراء', ur: 'مدینہ منورہ — گنبدِ خضرا' },
    sub: { en: 'Masjid an-Nabawi', hi: 'Masjid-e-Nabawi', ar: 'المسجد النبوي الشريف', ur: 'مسجدِ نبویؐ' },
    grad: 'linear-gradient(160deg,#dce8df,#f4ead7)'
  },
  {
    id: 'sacred_madinah_baqi_dome',
    cat: 'sacred',
    src: './assets/aistudio/183511fdde67cd60d344a1456300eac3_ac31e33a.jpg',
    title: { en: 'Madinah — Green Dome & Baqi', hi: 'Madinah — Gumbad-e-Khazra', ar: 'المدينة — القبة الخضراء', ur: 'مدینہ منورہ — گنبدِ خضرا' },
    sub: { en: 'Masjid an-Nabawi horizon', hi: 'Madinah manzar', ar: 'المسجد النبوي', ur: 'مدینہ منورہ' },
    grad: 'linear-gradient(160deg,#dce8df,#f4ead7)'
  },
  {
    id: 'sacred_madinah_sunset_skyline',
    cat: 'sacred',
    src: './assets/aistudio/49b0e53ff38e7e7d8100e036fac728bd_de32446f.jpg',
    title: { en: 'Madinah — Sunset Minarets', hi: 'Madinah — Minar', ar: 'المدينة — مآذن المسجد النبوي', ur: 'مدینہ منورہ — مینار' },
    sub: { en: 'Prophet’s Mosque skyline', hi: 'Madinah', ar: 'المسجد النبوي', ur: 'مسجدِ نبویؐ' },
    grad: 'linear-gradient(160deg,#f4e4e6,#e8d5cc)'
  },
  {
    id: 'sacred_baqi_cemetery',
    cat: 'sacred',
    src: './assets/aistudio/9902b417442b62aa38b6ad7cebe25b37_f068cedf.jpg',
    title: { en: 'Jannat al-Baqi & Green Dome', hi: 'Jannat al-Baqi', ar: 'بقيع الغرقد والقبة الخضراء', ur: 'جنت البقیع اور گنبدِ خضرا' },
    sub: { en: 'Madinah sacred horizon', hi: 'Madinah', ar: 'المدينة المنورة', ur: 'مدینہ' },
    grad: 'linear-gradient(160deg,#dce8df,#faf6f0)'
  },
  {
    id: 'sacred_rawdah_screen',
    cat: 'sacred',
    src: './assets/aistudio/14dae371db4a4678956468cef35f71f3_8560f019.jpg',
    title: { en: 'Rawdah Mubarak — Muwajahah', hi: 'Roza-e-Rasool ﷺ Jali', ar: 'المواجهة الشريفة والروضة النبوية', ur: 'روضۂ رسول ﷺ' },
    sub: { en: 'Masjid an-Nabawi sacred interior', hi: 'Roza-e-Rasool', ar: 'المسجد النبوي', ur: 'مسجدِ نبویؐ' },
    grad: 'linear-gradient(160deg,#e8ded2,#527560)'
  },
  {
    id: 'sacred_nabawi_chandelier',
    cat: 'sacred',
    src: './assets/aistudio/5d7573969d3425a519d281480f2e48c1_e0bbda0f.jpg',
    title: { en: 'Masjid an-Nabawi Interior', hi: 'Masjid-e-Nabawi', ar: 'ثريات المسجد النبوي', ur: 'مسجدِ نبویؐ' },
    sub: { en: 'Madinah sanctuary', hi: 'Madinah', ar: 'المدينة المنورة', ur: 'مدینہ منورہ' },
    grad: 'linear-gradient(160deg,#f4ead7,#d8e4dc)'
  },
  {
    id: 'sacred_nabawi_pillars_dome',
    cat: 'sacred',
    src: './assets/aistudio/bf2001208f71bef7ad8419cd82e9e4a8_b8a0d7f2.jpg',
    title: { en: 'Masjid an-Nabawi Arches', hi: 'Masjid-e-Nabawi Mehraab', ar: 'أقواس المسجد النبوي', ur: 'مسجدِ نبویؐ محراب' },
    sub: { en: 'Madinah architecture', hi: 'Madinah', ar: 'العمارة الإسلامية', ur: 'اسلامی فنِ تعمیر' },
    grad: 'linear-gradient(160deg,#dce8df,#fdf6f0)'
  },
  {
    id: 'sacred_nabawi_twin_arches',
    cat: 'sacred',
    src: './assets/aistudio/dd2373cf618d6c1267f96f6e46aa9496_b258575c.jpg',
    title: { en: 'Masjid an-Nabawi Columns', hi: 'Masjid-e-Nabawi Sutoon', ar: 'أعمدة المسجد النبوي', ur: 'مسجدِ نبویؐ ستون' },
    sub: { en: 'Madinah marble columns', hi: 'Madinah', ar: 'المسجد النبوي', ur: 'مدینہ منورہ' },
    grad: 'linear-gradient(160deg,#e9dcd6,#4d6b57)'
  },
  {
    id: 'sacred_nabawi_dome_plaque',
    cat: 'sacred',
    src: './assets/aistudio/f9933797e4082434f842ee57f5fd1aaf_ed1cd5f1.jpg',
    title: { en: 'Madinah — Green Dome Plaque', hi: 'Gumbad-e-Khazra', ar: 'القبة الخضراء والنقوش', ur: 'گنبدِ خضرا' },
    sub: { en: 'Masjid an-Nabawi', hi: 'Madinah', ar: 'المسجد النبوي', ur: 'مسجدِ نبویؐ' },
    grad: 'linear-gradient(160deg,#527560,#e8ded2)'
  },
  {
    id: 'sacred_madinah_sky_minaret',
    cat: 'sacred',
    src: './assets/aistudio/7fe50cdcfb65cd37066cdcd57e50d5da_7d88323f.jpg',
    title: { en: 'Madinah Minaret & Sky', hi: 'Madinah Minar', ar: 'مئذنة المسجد النبوي', ur: 'مدینہ منورہ مینار' },
    sub: { en: 'Prophet’s City morning', hi: 'Madinah', ar: 'المدينة المنورة', ur: 'مدینہ منورہ' },
    grad: 'linear-gradient(160deg,#89adc7,#53725c)'
  },
  {
    id: 'sacred_nabawi_calligraphy_49_2',
    cat: 'sacred',
    src: './assets/aistudio/38a08bd615bf71d7496978a611e6ad56_90403277.jpg',
    title: { en: 'Masjid an-Nabawi Calligraphy', hi: 'Masjid-e-Nabawi Naqsh', ar: 'نقوش المسجد النبوي', ur: 'مسجدِ نبویؐ خطاطی' },
    sub: { en: 'Madinah interior inscription', hi: 'Madinah', ar: 'المسجد النبوي', ur: 'مسجدِ نبویؐ' },
    grad: 'linear-gradient(160deg,#4c6b58,#d8c493)'
  },
  {
    id: 'sacred_nabawi_umbrellas',
    cat: 'sacred',
    src: './assets/aistudio/b9b671ab2175fc284ddef27f50a7994f_8055daae.jpg',
    title: { en: 'Masjid an-Nabawi Courtyard', hi: 'Masjid-e-Nabawi Sahan', ar: 'ساحات المسجد النبوي المظللة', ur: 'مسجدِ نبویؐ صحن' },
    sub: { en: 'Madinah shading umbrellas', hi: 'Madinah', ar: 'المدينة المنورة', ur: 'مدینہ منورہ' },
    grad: 'linear-gradient(160deg,#7ca3c2,#63795e)'
  },
  {
    id: 'sacred_alaqsa_dome_rock',
    cat: 'sacred',
    src: './assets/aistudio/daf691376335d1f6517e922fd98a7418_1b959eb1.jpg',
    title: { en: 'Al-Quds — Dome of the Rock', hi: 'Al-Quds — Qubbat as-Sakhrah', ar: 'القدس — قبة الصخرة المشرفة', ur: 'القدس الشریف — قبتہ الصخرہ' },
    sub: { en: 'Al-Aqsa sanctuary', hi: 'Al-Aqsa', ar: 'المسجد الأقصى', ur: 'مسجدِ اقصیٰ' },
    grad: 'linear-gradient(160deg,#f3ead1,#dde5dc)'
  },
  {
    id: 'sacred_alaqsa_golden_trees',
    cat: 'sacred',
    src: './src/assets/images/alaqsa_golden_wallpaper_1796830967651.jpg',
    title: { en: 'Al-Aqsa & Olive Trees', hi: 'Masjid al-Aqsa aur Zaitoon', ar: 'المسجد الأقصى وأشجار الزيتون', ur: 'مسجدِ اقصیٰ اور زیتون' },
    sub: { en: 'Al-Quds courtyard', hi: 'Al-Quds', ar: 'القدس الشريف', ur: 'القدس' },
    grad: 'linear-gradient(160deg,#f3ead1,#dde5dc)'
  },
  {
    id: 'sacred_baghdad_turquoise_dome',
    cat: 'sacred',
    src: './assets/aistudio/9b22c479534a7ea5d29ec44bfd953a82_a9ebfdee.jpg',
    title: { en: 'Baghdad — Historic Dome', hi: 'Baghdad — Tarikhi Gumbad', ar: 'بغداد — القبة التاريخية', ur: 'بغداد — تاریخی گنبد' },
    sub: { en: 'Historic Baghdad architecture', hi: 'Baghdad', ar: 'تراث بغداد', ur: 'بغداد' },
    grad: 'linear-gradient(160deg,#d8e8e6,#f4ead7)'
  },
  {
    id: 'sacred_baghdad_blue_mosaic',
    cat: 'sacred',
    src: './assets/aistudio/22aca7662071743de4a63963c59ce918_0a660464.jpg',
    title: { en: 'Baghdad — Blue Mosaic Dome', hi: 'Baghdad — Gumbad', ar: 'بغداد — القبة الزرقاء', ur: 'بغداد — نیلا گنبد' },
    sub: { en: 'Baghdad heritage', hi: 'Baghdad', ar: 'بغداد التاريخية', ur: 'بغداد' },
    grad: 'linear-gradient(160deg,#cfe0d5,#f4ead7)'
  },
  {
    id: 'sacred_baghdad_reflection',
    cat: 'sacred',
    src: './src/assets/images/baghdad_real_photo_1796834403455.jpg',
    title: { en: 'Baghdad Water Reflection', hi: 'Baghdad Masjid Aks', ar: 'جامع بغداد وانعكاس الماء', ur: 'بغداد کی مسجد کا عکس' },
    sub: { en: 'Baghdad heritage', hi: 'Baghdad', ar: 'تراث بغداد', ur: 'بغداد' },
    grad: 'linear-gradient(160deg,#d8e8e6,#f4ead7)'
  },
  {
    id: 'sacred_karbala_shrine',
    cat: 'sacred',
    src: './assets/aistudio/2d59cab80b210ba0426587ec8e3953b8_e760b76e.jpg',
    title: { en: 'Karbala — Golden Sanctuary', hi: 'Karbala — Sunehra Rauza', ar: 'كربلاء — الروضة المطهرة', ur: 'کربلا — مقدس روضہ' },
    sub: { en: 'Karbala twilight', hi: 'Karbala', ar: 'كربلاء المقدسة', ur: 'کربلا معلیٰ' },
    grad: 'linear-gradient(160deg,#eae6f2,#f7ead8)'
  },
  {
    id: 'sacred_karbala_marble',
    cat: 'sacred',
    src: './src/assets/images/karbala_real_photo_1796834403187.jpg',
    title: { en: 'Karbala Golden Dome', hi: 'Karbala Sharif', ar: 'كربلاء — الرواق الرخامي', ur: 'کربلا — سنگِ مرمر' },
    sub: { en: 'Karbala sacred twilight', hi: 'Karbala', ar: 'كربلاء', ur: 'کربلا' },
    grad: 'linear-gradient(160deg,#eae6f2,#f7ead8)'
  },
  {
    id: 'sacred_zarih_gold',
    cat: 'sacred',
    src: './assets/aistudio/24b510a1d1003c3a1d618c48e157be36_4bfe22e6.jpg',
    title: { en: 'Sacred Zarih & Gold Calligraphy', hi: 'Sunehri Jali', ar: 'الضريح الشريف والخط الذهبي', ur: 'سنہری جالیاں' },
    sub: { en: 'Sacred gold craftsmanship', hi: 'Sharif', ar: 'نقوش مباركة', ur: 'مبارک نقش' },
    grad: 'linear-gradient(160deg,#f7dce3,#e8d5cc)'
  },

  // ==========================================
  // 2. FLOWERS & PASTELS (Qur’anic Verses with Lovely Floral Backgrounds)
  // ==========================================
  {
    id: 'flower_ease_hardship',
    cat: 'flowers',
    src: './src/assets/images/floral_quran_pastel_1796844852154.jpg',
    title: { en: 'Blush Peonies — “With Hardship Comes Ease”', hi: 'Gulabi Phool — “Mushkil ke Sath Asani Hai”', ar: 'ورود وردية — ﴿إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾', ur: 'گلابی پھول — «مشکل کے ساتھ آسانی ہے»' },
    sub: { en: 'Surah Ash-Sharh 94:6 · Soft pastel peonies & eucalyptus', hi: 'Surah Ash-Sharh ki pyari aayat', ar: 'سورة الشرح ٦ · خلفية باستيل هادئة', ur: 'سورۃ الشرح کی آیت اور خوبصورت پھول' },
    grad: 'linear-gradient(160deg,#faecee,#ede1dc)',
    verseAr: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    verseTr: 'Fa inna ma‘al-‘usri yusra, inna ma‘al-‘usri yusra.',
    verseEn: '“Indeed, with hardship comes ease.” (Qur’an 94:5–6)'
  },
  {
    id: 'flower_peace_dhikr',
    cat: 'flowers',
    src: './src/assets/images/pastel_quran_petals_1796844906932.jpg',
    title: { en: 'Book & Chamomile — “Hearts Find Rest”', hi: 'Kitaab aur Chamomile — “Dilon ko Sukoon”', ar: 'صفحات الزهور — ﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾', ur: 'کتاب اور پھول — «دلوں کو سکون ذکر سے ملتا ہے»' },
    sub: { en: 'Surah Ar-Ra‘d 13:28 · Pressed petals, book & warm tea', hi: 'Dil ke sukoon ka qaul', ar: 'سورة الرعد ٢٨ · أجواء هادئة دافئة', ur: 'سورۃ الرعد کی تسلی بخش آیت' },
    grad: 'linear-gradient(160deg,#fdf6ec,#ebd8ca)',
    verseAr: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    verseTr: 'Ala bi-dhikrillahi tatma’innul-qulub.',
    verseEn: '“Unquestionably, by the remembrance of Allah hearts are assured.” (Qur’an 13:28)'
  },
  {
    id: 'flower_guided_light',
    cat: 'flowers',
    src: './src/assets/images/pinterest_flowers_photo_1796834404038.jpg',
    title: { en: 'Blush Roses — “He Found You Lost & Guided”', hi: 'Gulabi Roses — “Allah ne Rasta Dikhaya”', ar: 'ورود الصباح — ﴿وَوَجَدَكَ ضَالًّا فَهَدَىٰ﴾', ur: 'گلاب — «اللہ نے آپ کو تلاش میں پایا اور راستہ دکھایا»' },
    sub: { en: 'Surah Ad-Duha 93:7 · Sunlit chamomile & blush petals', hi: 'Surah Ad-Duha ki ummeed bhari aayat', ar: 'سورة الضحى ٧ · أمل ورحمة', ur: 'سورۃ الضحیٰ کی آیتِ رحمت' },
    grad: 'linear-gradient(160deg,#f8e4e9,#faf6f0)',
    verseAr: 'وَوَجَدَكَ ضَالًّا فَهَدَىٰ',
    verseTr: 'Wa wajadaka dallan fa-hada.',
    verseEn: '“And He found you lost and guided you.” (Qur’an 93:7)'
  },
  {
    id: 'flower_allah_with_you',
    cat: 'flowers',
    src: './src/assets/images/pinterest_moon_florals_1796833059572.jpg',
    title: { en: 'Crescent & Peonies — “He Is With You”', hi: 'Chand aur Peonies — “Allah Tumhare Sath Hai”', ar: 'هلال وزهور — ﴿وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ﴾', ur: 'ہلال اور پھول — «وہ تمہارے ساتھ ہے جہاں بھی تم ہو»' },
    sub: { en: 'Surah Al-Hadid 57:4 · Delicate watercolor crescent moon', hi: 'Surah Hadid 57:4 wallpaper', ar: 'سورة الحديد ٤ · أنس وقرب', ur: 'سورۃ الحدید کی آیتِ قربت' },
    grad: 'linear-gradient(160deg,#FAF6F0,#F8DCE4)',
    verseAr: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    verseTr: 'Wa Huwa ma‘akum ayna ma kuntum.',
    verseEn: '“And He is with you wherever you are.” (Qur’an 57:4)'
  },
  {
    id: 'flower_mercy_all',
    cat: 'flowers',
    src: './src/assets/images/pinterest_sabah_botanical_1796833061450.jpg',
    title: { en: 'Sage Botanical — “My Mercy Encompasses All”', hi: 'Sage Magnolia — “Meri Rehmat Har Cheez par Hai”', ar: 'زخرفة نباتية — ﴿وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ﴾', ur: 'سیج بوٹینیکل — «میری رحمت نے ہر چیز کو گھیر رکھا ہے»' },
    sub: { en: 'Surah Al-A‘raf 7:156 · Minimalist botanical art & gold frame', hi: 'Allah ki be-shumaar rehmat', ar: 'سورة الأعراف ١٥٦ · رحمة الله الواسعة', ur: 'سورۃ الاعراف کی آیتِ رحمت' },
    grad: 'linear-gradient(160deg,#cfe0d5,#faf6f0)',
    verseAr: 'وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ',
    verseTr: 'Wa rahmati wasi‘at kulla shay’.',
    verseEn: '“And My mercy encompasses all things.” (Qur’an 7:156)'
  },
  {
    id: 'flower_near_responsive',
    cat: 'flowers',
    src: './src/assets/images/pinterest_quran_flowers_1796833060899.jpg',
    title: { en: 'Lavender Cup — “My Lord Is Near & Responsive”', hi: 'Lavender aur Chai — “Mera Rab Qareeb Hai”', ar: 'الخزامى والصباح — ﴿إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ﴾', ur: 'لیونڈر اور چائے — «میرا رب قریب ہے اور دعا قبول کرتا ہے»' },
    sub: { en: 'Surah Hud 11:61 · Calming lavender sprigs and linen', hi: 'Rab ki qurbat aur dua ki qabooliyat', ar: 'سورة هود ٦١ · قرب واستجابة', ur: 'سورۃ ہود کی تسکین بخش آیت' },
    grad: 'linear-gradient(160deg,#dce8df,#f4ead7)',
    verseAr: 'إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ',
    verseTr: 'Inna Rabbi qaribun mujib.',
    verseEn: '“Indeed, my Lord is near and responsive.” (Qur’an 11:61)'
  },
  {
    id: 'flower_rabbana_taqabbal',
    cat: 'flowers',
    src: './src/assets/images/pinterest_kaabah_pastel_1796833060380.jpg',
    title: { en: 'Pastel Ka‘bah Florals — “Rabbana Taqabbal”', hi: 'Pastel Ka‘bah aur Phool — “Rabbana Taqabbal”', ar: 'الكعبة وزهور باستيل — ﴿رَبَّنَا تَقَبَّلْ مِنَّا﴾', ur: 'پیسٹل کعبہ اور پھول — «اے ہمارے رب! ہم سے قبول فرما»' },
    sub: { en: 'Surah Al-Baqarah 2:127 · Soft pink and gold Ka‘bah watercolor', hi: 'Qur’ani dua wallpaper', ar: 'سورة البقرة ١٢٧ · دعاء القبول', ur: 'سورۃ البقرہ کی مقبول دعا' },
    grad: 'linear-gradient(160deg,#f9edf2,#faf6f0)',
    verseAr: 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
    verseTr: 'Rabbana taqabbal minna; innaka Antas-Sami‘ul-‘Alim.',
    verseEn: '“Our Lord, accept from us; indeed You are the Hearing, the Knowing.” (Qur’an 2:127)'
  },
  {
    id: 'flower_ever_living',
    cat: 'flowers',
    src: './src/assets/images/pinterest_arch_pastel_1796833061310.jpg',
    title: { en: 'Pastel Arch — “Trust in the Ever-Living”', hi: 'Pastel Mehrab — “Zinda Rab par Tawakkal”', ar: 'قوس باستيل هادئ — ﴿وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ﴾', ur: 'پیسٹل محراب — «اس زندہ ہستی پر توکل کرو جسے کبھی موت نہیں»' },
    sub: { en: 'Surah Al-Furqan 25:58 · Soft blush arch and morning sun', hi: 'Tawakkul ki haseen aayat', ar: 'سورة الفرقان ٥٨ · توكل ويقين', ur: 'سورۃ الفرقان کی پرسکون آیت' },
    grad: 'linear-gradient(160deg,#faf0f3,#e8d9e2)',
    verseAr: 'وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ',
    verseTr: 'Wa tawakkal ‘alal-Hayyil-ladhi la yamut.',
    verseEn: '“And put your trust in the Ever-Living who dies not.” (Qur’an 25:58)'
  },

  // ==========================================
  // 3. SABR, SHUKR & TAWAKKUL QUOTES
  // ==========================================
  {
    id: 'quote_sabr',
    cat: 'quotes',
    src: './src/assets/images/sabr_quote_wallpaper_1796834404633.jpg',
    title: { en: 'Sabr — “Indeed, Allah Is With the Patient”', hi: 'Sabr — “Allah Sabr Karne Walon Ke Sath Hai”', ar: 'صبر — ﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾', ur: 'صبر — «یقیناً اللہ صبر کرنے والوں کے ساتھ ہے»' },
    sub: { en: 'Surah Al-Baqarah 2:153 · Pinterest blush linen typography', hi: 'Qur’ani Sabr quote lockscreen', ar: 'سورة البقرة ١٥٣ · خلفية الصبر', ur: 'قرآنی صبر کا وال پیپر' },
    grad: 'linear-gradient(160deg,#faf6f0,#f4dde3)',
    verseAr: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    verseTr: 'Innallaha ma‘as-sabirin.',
    verseEn: '“Indeed, Allah is with the patient.” (Qur’an 2:153)'
  },
  {
    id: 'quote_shukr',
    cat: 'quotes',
    src: './src/assets/images/shukr_quote_wallpaper_1796834404156.jpg',
    title: { en: 'Shukr — “If You Are Grateful, I Will Increase You”', hi: 'Shukr — “Shukr Karoge to Main Zyada Doonga”', ar: 'شكر — ﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾', ur: 'شکر — «اگر تم شکر کرو گے تو میں تمہیں اور زیادہ دوں گا»' },
    sub: { en: 'Surah Ibrahim 14:7 · Sage botanical gratitude lockscreen', hi: 'Shukr-e-Ilahi ka paigham', ar: 'سورة إبراهيم ٧ · خلفية الشكر', ur: 'شکرِ الٰہی کا دلکش قول' },
    grad: 'linear-gradient(160deg,#d8e4dc,#faf6f0)',
    verseAr: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    verseTr: 'La’in shakartum la-azidannakum.',
    verseEn: '“If you are grateful, I will surely increase you.” (Qur’an 14:7)'
  },
  {
    id: 'quote_tawakkul',
    cat: 'quotes',
    src: './src/assets/images/tawakkul_quote_wallpaper_1796834404798.jpg',
    title: { en: 'Tawakkul — “He Is Sufficient for Him”', hi: 'Tawakkul — “Allah Kafi Hai”', ar: 'توكل — ﴿وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾', ur: 'توکل — «جو اللہ پر بھروسہ کرے وہ اس کے لیے کافی ہے»' },
    sub: { en: 'Surah At-Talaq 65:3 · Warm blush parchment lockscreen', hi: 'Allah par bharosa aur yaqeen', ar: 'سورة الطلاق ٣ · خلفية التوكل', ur: 'توکل کا پرسکون وال پیپر' },
    grad: 'linear-gradient(160deg,#f4e4e6,#ede6dc)',
    verseAr: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    verseTr: 'Wa man yatawakkal ‘alallahi fahuwa hasbuh.',
    verseEn: '“And whoever relies upon Allah, He is sufficient for him.” (Qur’an 65:3)'
  },
  {
    id: 'quote_kiswah_dream',
    cat: 'quotes',
    src: './assets/aistudio/8a8fef5588d60fdcc7bd6b969d729b6e_d2399757.jpg',
    title: { en: 'Kiswah & Green Dome — Dream In sha Allah', hi: 'Kiswah aur Gumbad-e-Khazra — Dream', ar: 'الكسوة والقبة الخضراء — حلم يراود القلب', ur: 'غلافِ کعبہ اور گنبدِ خضرا کا خواب' },
    sub: { en: 'Makkah & Madinah split', hi: 'In sha Allah', ar: 'اللهم ارزقنا زيارة الحرمين', ur: 'ان شاء اللہ حرمین کی زیارت' },
    grad: 'linear-gradient(160deg,#1e1d1c,#445d4a)'
  },
  {
    id: 'quote_uhud_dua',
    cat: 'quotes',
    src: './assets/aistudio/f550f71473fff3e1f921441998230de2_33da68c9.jpg',
    title: { en: 'Mount Uhud & Madinah Dua', hi: 'Jabal-e-Uhud aur Dua', ar: 'جبل أحد ودعاء المدينة', ur: 'جبلِ احد اور مدینہ کی دعا' },
    sub: { en: 'Sahih al-Bukhari 1890', hi: 'Bukhari 1890', ar: 'صحيح البخاري ١٨٩٠', ur: 'صحیح البخاری' },
    grad: 'linear-gradient(160deg,#ede3db,#5c7563)'
  },
  {
    id: 'quote_diamond_hijab',
    cat: 'quotes',
    src: './assets/aistudio/f3ac9f9d75f474d1c98238d4e9b631a3_951fa359.jpg',
    title: { en: '“A Woman That Covers Is Like a Diamond”', hi: 'Haya aur Parda', ar: 'المرأة العفيفة كألماسة', ur: 'باپردہ خاتون ہیرے کی مانند' },
    sub: { en: 'Modest elegance & inner tranquility', hi: 'Haya', ar: 'العفة والحجاب', ur: 'حیا اور وقار' },
    grad: 'linear-gradient(160deg,#c5ccd4,#3a3d42)'
  },
  {
    id: 'quote_naat_remembrance',
    cat: 'quotes',
    src: './assets/aistudio/0470560d6fa6fbfe415457f33f437953_78237a6d.jpg',
    title: { en: 'Remembrance of the Prophet ﷺ', hi: 'Yaad-e-Nabi ﷺ', ar: 'ذكر النبي ﷺ', ur: 'ذكرِ رسول ﷺ' },
    sub: { en: 'Green Dome poetic remembrance', hi: 'Naat', ar: 'الصلاة والسلام عليك', ur: 'درود و سلام' },
    grad: 'linear-gradient(160deg,#bfd2df,#57755f)'
  },
  {
    id: 'quote_madinah_farewell',
    cat: 'quotes',
    src: './assets/aistudio/4ba91bf49d3e8aeb11a653c02854cdb8_e30db9c8.jpg',
    title: { en: 'Madinah Twilight Farewell', hi: 'Madinah Alvida', ar: 'وداع المدينة المنورة', ur: 'مدینہ الوداع' },
    sub: { en: 'Madinah twilight', hi: 'Madinah', ar: 'مدينة رسول الله', ur: 'مدینہ طیبہ' },
    grad: 'linear-gradient(160deg,#c9cdd6,#5d6760)'
  },
  {
    id: 'quote_madinah_palms',
    cat: 'quotes',
    src: './assets/aistudio/ba3145404df94994a6ccd78d788e8356_9acc6cd3.jpg',
    title: { en: 'Madinah Palms & Courtyard', hi: 'Madinah Palms', ar: 'أشجار النخيل في المدينة', ur: 'مدینہ کے کھجور کے درخت' },
    sub: { en: 'Madinah date palms', hi: 'Madinah', ar: 'مدينة المصطفى ﷺ', ur: 'مدینہ منورہ' },
    grad: 'linear-gradient(160deg,#d8c4ad,#4b5848)'
  },
  {
    id: 'quote_madinah_salam_sky',
    cat: 'quotes',
    src: './assets/aistudio/28b41bcc3653f0d701d16e3b1cf304f5_38f5f0e3.jpg',
    title: { en: 'Madinah Sky & Salutations', hi: 'Madinah Salam', ar: 'السلام على النبي ﷺ', ur: 'مدینہ سلام' },
    sub: { en: 'Madinah sky', hi: 'Madinah', ar: 'سماء المدينة المنورة', ur: 'مدینہ کا آسمان' },
    grad: 'linear-gradient(160deg,#8ca5b8,#3e6858)'
  }
];

const QUOTE_OVERLAYS = [
  { id: 'none', label: 'Default (Original Photo or Integrated Verse)', ar: '', sub: '' },
  { id: 'clean', label: 'Clean Photo Only (No Text / Pure Background)', ar: '', sub: '' },
  { id: 'sabr', label: 'Sabr: Innallaha ma‘as-sabirin (2:153)', ar: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', sub: 'Indeed, Allah is with the patient · Qur’an 2:153' },
  { id: 'shukr', label: 'Shukr: La’in shakartum la-azidannakum (14:7)', ar: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', sub: 'If you are grateful, I will increase you · Qur’an 14:7' },
  { id: 'tawakkul', label: 'Tawakkul: Wa man yatawakkal ‘alallah (65:3)', ar: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', sub: 'Whoever trusts in Allah, He is sufficient · Qur’an 65:3' },
  { id: 'hasbuna', label: 'Hasbunallahu wa ni‘mal-wakeel (3:173)', ar: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', sub: 'Allah is sufficient for us · Qur’an 3:173' },
  { id: 'yusra', label: 'Inna ma‘al-‘usri yusra (94:6)', ar: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', sub: 'With hardship comes ease · Qur’an 94:6' },
  { id: 'tatmainnu', label: 'Hearts Find Rest: Ala bi-dhikrillah (13:28)', ar: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', sub: 'In the remembrance of Allah hearts find rest · Qur’an 13:28' }
];

const VISION_CALLIGRAPHY = [
  { id: 'bismillah', label: 'Bismillahir-Rahmanir-Rahim', ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
  { id: 'taqabbal', label: 'Rabbana taqabbal minna (2:127)', ar: 'رَبَّنَا تَقَبَّلْ مِنَّا' },
  { id: 'hasbuna', label: 'Hasbunallahu wa ni‘mal-wakeel (3:173)', ar: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ' },
  { id: 'sabrshukr', label: 'Sabr & Shukr (صَبْرٌ وَشُكْرٌ)', ar: 'صَبْرٌ وَشُكْرٌ وَتَوَكُّلٌ' },
  { id: 'ilma', label: 'Rabbi zidni ‘ilma (20:114)', ar: 'رَّبِّ زِدْنِي عِلْمًا' },
  { id: 'mashallah', label: 'MashaAllah la quwwata illa billah', ar: 'مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ' },
  { id: 'qayyum', label: 'Ya Hayyu Ya Qayyum bi-rahmatika astaghith', ar: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ' },
  { id: 'alhamd', label: 'Alhamdulillah (1:2)', ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' }
];

const SUGGESTION_CHIPS = [
  'Hajj & Umrah with my family',
  'Khushu & calm in 5 daily Salah',
  'Memorising & living by the Qur’an',
  'Jannatul Firdaus & Husn al-Khatimah',
  'Cozy peaceful home full of Barakah',
  'Afiyah & long happy life for parents',
  'Matcha mornings, flowers & gratitude',
  'Righteous friends & Sadaqah Jariyah'
];

interface StickerDef {
  id: string;
  group: 'girly' | 'islamic';
  icon: string;
  label: string;
}

const STICKERS: StickerDef[] = [
  { id: 'bow', group: 'girly', icon: '🎀', label: 'Coquette Bow' },
  { id: 'blossom', group: 'girly', icon: '🌸', label: 'Cherry Blossom' },
  { id: 'butterfly', group: 'girly', icon: '🦋', label: 'Butterfly' },
  { id: 'sparkle', group: 'girly', icon: '✨', label: 'Soft Sparkles' },
  { id: 'heart', group: 'girly', icon: '🩷', label: 'Blush Heart' },
  { id: 'tea', group: 'girly', icon: '☕', label: 'Cozy Tea' },
  { id: 'crescent', group: 'islamic', icon: '☾', label: 'Gold Crescent' },
  { id: 'mosque', group: 'islamic', icon: '🕌', label: 'Masjid Dome' },
  { id: 'kaabah', group: 'islamic', icon: '🕋', label: 'Holy Ka‘bah' },
  { id: 'lantern', group: 'islamic', icon: '🏮', label: 'Lantern' },
  { id: 'tasbih', group: 'islamic', icon: '📿', label: 'Tasbih Beads' },
  { id: 'olive', group: 'islamic', icon: '🌿', label: 'Olive Leaves' }
];

const THEMES = [
  { id: 'coquette', name: 'Pinterest Coquette Blush', bg1: '#FCF2F5', bg2: '#F6E8EE', cardBg: 'rgba(255,255,255,0.86)', border: '#D4A5B5', gold: '#C6A76A', ink: '#46383E', accent: '#8E5A6C' },
  { id: 'sage', name: 'Sage & Olive Aesthetic', bg1: '#EFF5F0', bg2: '#FAF6F0', cardBg: 'rgba(255,255,255,0.88)', border: '#8FA998', gold: '#B69960', ink: '#333F37', accent: '#55735F' },
  { id: 'ivory', name: 'Warm Linen Parchment', bg1: '#FAF6F0', bg2: '#F3EAD9', cardBg: 'rgba(255,253,249,0.88)', border: '#C6A76A', gold: '#C6A76A', ink: '#403B3D', accent: '#8A6C3D' },
  { id: 'lavender', name: 'Dreamy Lavender Sky', bg1: '#F3EFFA', bg2: '#FAEBF2', cardBg: 'rgba(255,255,255,0.86)', border: '#A897C4', gold: '#C6A76A', ink: '#3B344A', accent: '#6C5A8B' }
];

export function initWallpapersAndVision(getLang: () => Lang, showToast: (msg: string) => void) {
  let quoteId = 'none';
  let wallCat: WallCategory = 'all';

  let previewModal: HTMLElement | null = document.getElementById('wallpaperPreviewModal');
  if (!previewModal) {
    previewModal = document.createElement('div');
    previewModal.id = 'wallpaperPreviewModal';
    previewModal.className = 'hidden';
    previewModal.style.cssText = 'position:fixed;inset:0;z-index:100;background:rgba(20,18,22,0.92);backdrop-filter:blur(16px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;animation:fade .2s ease';
    document.body.appendChild(previewModal);
  }

  function openFullscreenPreview(item: WallpaperItem) {
    if (!previewModal) return;
    previewModal.className = '';
    const lang = getLang();
    previewModal.innerHTML = `
      <div style="position:relative;max-width:480px;width:100%;max-height:85vh;display:flex;flex-direction:column;align-items:center;gap:14px">
        <button type="button" id="closePreview" class="btn soft" style="position:absolute;top:-10px;right:-10px;z-index:10;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;padding:0">✕</button>
        <div style="width:100%;aspect-ratio:9/16;max-height:65vh;border-radius:20px;overflow:hidden;background:${item.grad};box-shadow:0 12px 40px #0006">
          <img src="${item.src}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">
        </div>
        <div style="text-align:center;color:#fff">
          <h3 style="margin:0 0 4px;font-size:16px">${tL(item.title, lang)}</h3>
          <p class="subtle" style="color:#d8cec4;margin:0 0 10px">${tL(item.sub, lang)}</p>
          ${item.caption ? `<p style="color:#f3ead1;font-size:12.5px;font-style:italic;margin:0 0 10px">${item.caption}</p>` : ''}
          <button type="button" class="btn" id="previewDownloadBtn" style="background:var(--sage);width:100%;max-width:280px">⬇ Download High-Res Wallpaper</button>
        </div>
      </div>
    `;

    previewModal.querySelector('#closePreview')?.addEventListener('click', () => {
      previewModal!.className = 'hidden';
    });
    previewModal.onclick = (e) => {
      if (e.target === previewModal) previewModal!.className = 'hidden';
    };
    previewModal.querySelector('#previewDownloadBtn')?.addEventListener('click', () => {
      downloadWallpaper(item);
    });
  }

  async function downloadWallpaper(item: WallpaperItem) {
    const q = QUOTE_OVERLAYS.find((x) => x.id === quoteId) || QUOTE_OVERLAYS[0];
    let arText = '';
    let subText = '';

    if (q.id === 'clean') {
      const a = document.createElement('a');
      a.href = item.src;
      a.download = `al-hikmah-${item.id}-clean.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Clean wallpaper downloaded ✓');
      return;
    }

    if (q.id !== 'none' && q.ar) {
      arText = q.ar;
      subText = q.sub;
    } else if (q.id === 'none' && item.verseAr) {
      arText = item.verseAr;
      subText = item.verseEn || item.verseTr || '';
    }

    if (!arText) {
      const a = document.createElement('a');
      a.href = item.src;
      a.download = `al-hikmah-${item.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Wallpaper downloaded ✓');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);

      const grad = ctx.createLinearGradient(0, 1160, 0, 1880);
      grad.addColorStop(0, 'rgba(25, 20, 24, 0)');
      grad.addColorStop(0.3, 'rgba(25, 20, 24, 0.65)');
      grad.addColorStop(0.7, 'rgba(25, 20, 24, 0.85)');
      grad.addColorStop(1, 'rgba(25, 20, 24, 0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 1160, 1080, 760);

      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(340, 1490);
      ctx.lineTo(740, 1490);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFDFB';
      ctx.font = 'bold 54px Amiri, Georgia, serif';
      ctx.fillText(arText, 540, 1440, 960);

      ctx.font = '500 28px "DM Sans", sans-serif';
      ctx.fillStyle = '#F3E8D2';
      const words = subText.split(' ');
      let line = '';
      let curY = 1550;
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > 920 && n > 0) {
          ctx.fillText(line.trim(), 540, curY);
          line = words[n] + ' ';
          curY += 40;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line.trim(), 540, curY);

      ctx.font = '500 21px "DM Sans", sans-serif';
      ctx.fillStyle = 'rgba(255, 253, 251, 0.72)';
      ctx.fillText('Al Hikmah · Women of Deen | Al Qanitat', 540, 1830);

      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `al-hikmah-${item.id}-wallpaper.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Wallpaper downloaded ✓');
    };
    img.onerror = () => {
      const a = document.createElement('a');
      a.href = item.src;
      a.download = `al-hikmah-${item.id}.jpg`;
      a.click();
    };
    img.src = item.src;
  }

  function renderGallery() {
    const lang = getLang();
    const wrap = document.getElementById('wallGalleryPanel');
    if (!wrap) return;

    const total = WALLPAPERS.length;
    const cats: { id: WallCategory; label: LStr }[] = [
      { id: 'all', label: { en: `All (${total})`, hi: `Sab (${total})`, ar: `الكل (${total})`, ur: `تمام (${total})` } },
      { id: 'sacred', label: { en: 'Sacred Sanctuaries', hi: 'Sacred Sanctuaries', ar: 'المقدسات الإسلامية', ur: 'مقدس مقامات' } },
      { id: 'flowers', label: { en: 'Flowers & Pastels (Qur’anic)', hi: 'Phool & Pastels', ar: 'زهور وآيات قرآنية', ur: 'پھول اور قرآنی آیات' } },
      { id: 'quotes', label: { en: 'Sabr, Shukr & Tawakkul', hi: 'Sabr, Shukr, Tawakkul', ar: 'صبر وشكر وتوكل', ur: 'صبر، شکر، توکل' } }
    ];

    const list = wallCat === 'all' ? WALLPAPERS : WALLPAPERS.filter((w) => w.cat === wallCat);

    wrap.innerHTML = `
      <div class="card gold">
        <b>✨ ${lang === 'ro' ? 'Pinterest Wallpapers, Muqaddas Maqamat aur Phool' : lang === 'hi' ? 'Pinterest Wallpapers, Sacred Photos & Floral Verses' : lang === 'ar' ? 'خلفيات بنترست والأماكن المقدسة والزهور' : lang === 'ur' ? 'پنٹریسٹ وال پیپرز، مقدس مقامات اور پھول' : 'Pinterest-Style Wallpapers, Sacred Sanctuaries & Floral Verses'}</b>
        <p class="subtle" style="margin:6px 0 8px">${lang === 'ro' || lang === 'hi' ? 'Category muntakhab karein ya optional quote shamil karke download karein (100% be-chehra):' : 'Tap any wallpaper for full-screen preview or download pure lockscreens:'}</p>
        <div class="chip-row" style="margin-bottom:8px">
          ${cats.map((c) => `<button type="button" class="chip ${c.id === wallCat ? 'active' : ''}" data-wcat="${c.id}">${tL(c.label, lang)}</button>`).join('')}
        </div>
        <select id="wallQuoteSel" class="lang" style="max-width:100%;width:100%">
          ${QUOTE_OVERLAYS.map((q) => `<option value="${q.id}" ${q.id === quoteId ? 'selected' : ''}>${q.label}</option>`).join('')}
        </select>
      </div>
      <div class="wall-grid">
        ${list.map((w) => `
          <div class="wall-card">
            <div class="wall-thumb" style="background:${w.grad}" data-preview="${w.id}" title="Tap for Full-Screen Preview">
              <div class="wall-fallback"><span>☾</span><span>${tL(w.title, lang)}</span></div>
              <img src="${w.src}" alt="${w.title.en}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">
            </div>
            <div>
              <strong style="font-size:13px;display:block">${tL(w.title, lang)}</strong>
              <span class="subtle">${tL(w.sub, lang)}</span>
              ${w.caption ? `
                <div style="margin-top:4px;padding:4px 8px;background:rgba(212,175,55,0.08);border-left:2px solid #D4AF37;border-radius:4px;font-size:11.5px;color:#5a4852;font-weight:600">
                  ${w.caption}
                </div>
              ` : ''}
              ${w.verseEn ? `
                <div style="margin-top:4px;padding:4px 8px;background:rgba(212,175,55,0.08);border-left:2px solid #D4AF37;border-radius:4px;font-size:11px;color:#5a4852;font-style:italic">
                  ${w.verseEn}
                </div>
              ` : ''}
            </div>
            <div style="display:flex;gap:6px">
              <button class="btn outline" style="flex:1;padding:7px 4px;font-size:11px" data-prev="${w.id}">🔍 Preview</button>
              <button class="btn soft" style="flex:1;padding:7px 4px;font-size:11px" data-dlwall="${w.id}">⬇ Download</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    wrap.querySelectorAll('[data-wcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wallCat = ((btn as HTMLElement).dataset.wcat as WallCategory) || 'all';
        renderGallery();
      });
    });
    document.getElementById('wallQuoteSel')?.addEventListener('change', (e) => {
      quoteId = (e.target as HTMLSelectElement).value;
    });
    wrap.querySelectorAll('[data-dlwall]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.dlwall;
        const item = WALLPAPERS.find((x) => x.id === id);
        if (item) downloadWallpaper(item);
      });
    });
    wrap.querySelectorAll('[data-prev], [data-preview]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = (el as HTMLElement).dataset.prev || (el as HTMLElement).dataset.preview;
        const item = WALLPAPERS.find((x) => x.id === id);
        if (item) openFullscreenPreview(item);
      });
    });
  }

  interface VisionState {
    ownerName: string;
    title: string;
    subtitle: string;
    themeId: string;
    calligId: string;
    stickers: string[];
    duas: string[];
  }

  let vision: VisionState = {
    ownerName: 'My Heart’s Board',
    title: 'Dua & Dream Vision Board',
    subtitle: '1448 AH · Sabr, Shukr & Tawakkul',
    themeId: 'coquette',
    calligId: 'bismillah',
    stickers: ['bow', 'blossom', 'crescent', 'sparkle', 'mosque'],
    duas: [
      'Consistency & peace in my five daily Salah',
      'Hajj & Umrah with my loved ones, accepted',
      'Cozy barakah-filled home, flowers & warm tea',
      'Healing, Afiyah & bright smiles for parents',
      'Living by the Qur’an & Sadaqah Jariyah',
      'Jannatul Firdaus & Husn al-Khatimah'
    ]
  };
  try {
    const saved = localStorage.getItem('alq_vision_v2');
    if (saved) vision = { ...vision, ...JSON.parse(saved) };
  } catch { /* ignore */ }

  function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 4);
  }

  function drawRibbonBow(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(-20, -4, 18, 11, -0.3, 0, Math.PI * 2);
    ctx.ellipse(20, -4, 18, 11, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 2);
    ctx.lineTo(-15, 24);
    ctx.moveTo(4, 2);
    ctx.lineTo(15, 24);
    ctx.stroke();
    ctx.restore();
  }

  function drawVisionCanvas() {
    const canvas = document.getElementById('visionCanvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const theme = THEMES.find((t) => t.id === vision.themeId) || THEMES[0];
    const cal = VISION_CALLIGRAPHY.find((c) => c.id === vision.calligId) || VISION_CALLIGRAPHY[0];

    const W = 1080;
    const H = 1480;
    canvas.width = W;
    canvas.height = H;

    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, theme.bg1);
    g.addColorStop(1, theme.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (let sx = 90; sx < W; sx += 180) {
      for (let sy = 90; sy < H; sy += 210) {
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = theme.gold;
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, W - 104, H - 104);

    const activeStickers = vision.stickers.map((id) => STICKERS.find((s) => s.id === id)).filter(Boolean) as StickerDef[];
    if (vision.stickers.includes('bow')) {
      drawRibbonBow(ctx, 130, 118, '#DDA2B5');
      drawRibbonBow(ctx, W - 130, 118, '#DDA2B5');
    }

    if (vision.ownerName.trim()) {
      ctx.fillStyle = theme.cardBg;
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(W / 2 - 190, 84, 380, 44, 22);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.accent;
      ctx.font = 'bold 21px "DM Sans", sans-serif';
      ctx.fillText(`♡  ${vision.ownerName.trim()}  ♡`, W / 2, 113, 350);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 54px Amiri, serif';
    ctx.fillText(cal.ar, W / 2, 206, W - 180);

    ctx.fillStyle = theme.ink;
    ctx.font = 'bold 52px Amiri, Georgia, serif';
    ctx.fillText(vision.title || 'My Dua Vision Board', W / 2, 276, W - 150);

    ctx.fillStyle = '#75686C';
    ctx.font = '500 25px "DM Sans", sans-serif';
    ctx.fillText(vision.subtitle || '', W / 2, 322, W - 180);

    if (activeStickers.length > 0) {
      const strip = activeStickers.slice(0, 8).map((s) => s.icon).join('   ·   ');
      ctx.font = '32px "Apple Color Emoji", "Segoe UI Emoji", "DM Sans", sans-serif';
      ctx.fillText(strip, W / 2, 376, W - 160);
    }

    const items = vision.duas.filter((d) => d.trim().length > 0).slice(0, 8);
    const colGap = 24;
    const marginX = 82;
    const cardW = (W - marginX * 2 - colGap) / 2;
    const cardH = 178;
    const startY = 412;

    items.forEach((text, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = marginX + col * (cardW + colGap);
      const y = startY + row * (cardH + 22);

      ctx.fillStyle = 'rgba(120, 90, 102, 0.08)';
      ctx.beginPath();
      ctx.roundRect(x + 4, y + 6, cardW, cardH, 24);
      ctx.fill();

      ctx.fillStyle = theme.cardBg;
      ctx.strokeStyle = i % 2 === 0 ? theme.border : theme.gold;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 24);
      ctx.fill();
      ctx.stroke();

      const badgeIcon = activeStickers.length ? activeStickers[i % activeStickers.length].icon : '☾';
      ctx.fillStyle = theme.bg2;
      ctx.beginPath();
      ctx.roundRect(x + 18, y + 16, 46, 36, 12);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '22px "Apple Color Emoji", "Segoe UI Emoji", "DM Sans", sans-serif';
      ctx.fillText(badgeIcon, x + 41, y + 41);

      ctx.textAlign = 'right';
      ctx.fillStyle = theme.gold;
      ctx.font = 'bold 20px "DM Sans", sans-serif';
      ctx.fillText(`0${i + 1}`, x + cardW - 22, y + 40);

      ctx.textAlign = 'left';
      ctx.fillStyle = theme.ink;
      ctx.font = '600 24px "DM Sans", sans-serif';
      const lines = wrapLines(ctx, text.trim(), cardW - 44);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, x + 22, y + 84 + li * 29);
      });
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = 'italic 27px Amiri, Georgia, serif';
    ctx.fillText('“Call upon Me; I will respond to you.” — Qur’an 40:60', W / 2, H - 118);

    ctx.fillStyle = '#82787C';
    ctx.font = '500 20px "DM Sans", sans-serif';
    ctx.fillText('Al Hikmah · Women of Deen | Al Qanitat', W / 2, H - 76);
  }

  function renderVisionBoard() {
    const lang = getLang();
    const wrap = document.getElementById('wallVisionPanel');
    if (!wrap) return;

    const saveV = () => {
      try { localStorage.setItem('alq_vision_v2', JSON.stringify(vision)); } catch { /* ignore */ }
    };

    wrap.innerHTML = `
      <div class="card pink">
        <h3 style="margin:0 0 6px">🎀 ${lang === 'ro' ? 'Pinterest-Style Zati Dua aur Dream Vision Board' : lang === 'hi' ? 'Pinterest-Style Personal Dua & Dream Vision Board' : lang === 'ar' ? 'لوحة الأدعية والأحلام بأسلوب بنترست' : lang === 'ur' ? 'پنٹریسٹ اسٹائل ذاتی دعا ویژن بورڈ' : 'Pinterest-Style Personal Dua & Dream Vision Board'}</h3>
        <p class="subtle" style="margin:0 0 12px">${lang === 'ro' ? 'Apna naam likhein, stickers chunein, aur apni duayein wa pasandida khwahishat shamil karein.' : lang === 'hi' ? 'Apna naam likhein, girly & Islamic stickers chunein, aur apni duayein + pasandida cheezein add karein.' : 'Personalise with your name, girly & Islamic stickers, Arabic calligraphy, and your own duas & favourite things!'}</p>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
          <div>
            <label class="subtle" style="display:block;margin-bottom:4px">Your Name / Label</label>
            <input id="vbOwner" class="search" style="margin-bottom:0" placeholder="e.g. Ayesha’s Board" value="${vision.ownerName.replace(/"/g, '&quot;')}">
          </div>
          <div>
            <label class="subtle" style="display:block;margin-bottom:4px">Board Title</label>
            <input id="vbTitle" class="search" style="margin-bottom:0" value="${vision.title.replace(/"/g, '&quot;')}">
          </div>
        </div>

        <label class="subtle" style="display:block;margin-bottom:4px">Subtitle / Intention</label>
        <input id="vbSub" class="search" style="margin-bottom:10px" value="${vision.subtitle.replace(/"/g, '&quot;')}">

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
          <div>
            <label class="subtle" style="display:block;margin-bottom:4px">Aesthetic Theme</label>
            <select id="vbTheme" class="lang" style="max-width:100%;width:100%">
              ${THEMES.map((t) => `<option value="${t.id}" ${t.id === vision.themeId ? 'selected' : ''}>${t.name}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="subtle" style="display:block;margin-bottom:4px">Arabic Calligraphy Header</label>
            <select id="vbCal" class="lang" style="max-width:100%;width:100%">
              ${VISION_CALLIGRAPHY.map((c) => `<option value="${c.id}" ${c.id === vision.calligId ? 'selected' : ''}>${c.label}</option>`).join('')}
            </select>
          </div>
        </div>

        <label class="subtle" style="display:block;margin-bottom:4px">🎀 Girly Stickers (tap to toggle)</label>
        <div class="chip-row" style="margin-bottom:8px">
          ${STICKERS.filter((s) => s.group === 'girly').map((s) => `<button type="button" class="chip ${vision.stickers.includes(s.id) ? 'active' : ''}" data-stk="${s.id}">${s.icon} ${s.label}</button>`).join('')}
        </div>

        <label class="subtle" style="display:block;margin-bottom:4px">🕌 Islamic Stickers (tap to toggle)</label>
        <div class="chip-row" style="margin-bottom:10px">
          ${STICKERS.filter((s) => s.group === 'islamic').map((s) => `<button type="button" class="chip ${vision.stickers.includes(s.id) ? 'active' : ''}" data-stk="${s.id}">${s.icon} ${s.label}</button>`).join('')}
        </div>

        <label class="subtle" style="display:block;margin-bottom:4px">✨ Pinterest Inspiration Chips (tap to add)</label>
        <div class="chip-row" id="vbChips">
          ${SUGGESTION_CHIPS.map((g, idx) => `<button type="button" class="chip" data-gchip="${idx}">+ ${g}</button>`).join('')}
        </div>

        <label class="subtle" style="display:block;margin-bottom:4px">Add Your Own Dua or Favourite Thing (up to 8 cards)</label>
        <div style="display:flex;gap:6px;margin-bottom:10px">
          <input id="vbNewItem" class="search" style="margin-bottom:0;flex:1" placeholder="Type a dua, dream, or favourite aesthetic thing…">
          <button type="button" class="btn" id="vbAddBtn">+ Add</button>
        </div>

        <div id="vbItemsList">
          ${vision.duas.map((d, i) => `
            <div style="display:flex;gap:6px;margin-bottom:7px;align-items:center">
              <input class="search vb-dua-input" data-didx="${i}" style="margin-bottom:0;flex:1" placeholder="Pin ${i + 1}…" value="${d.replace(/"/g, '&quot;')}">
              <button type="button" class="btn soft" data-delpin="${i}" style="padding:9px 11px" aria-label="Remove item">✕</button>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card sage">
        <b style="display:block;text-align:center">Live Pinterest Collage Preview</b>
        <div class="vision-canvas-wrap">
          <canvas id="visionCanvas" width="1080" height="1480"></canvas>
        </div>
        <div class="actions" style="justify-content:center">
          <button class="btn" id="vbDownload">⬇ Download Vision Board (PNG)</button>
          <button class="btn soft" id="vbSave">Save Locally</button>
        </div>
      </div>
    `;

    const syncFromInputs = () => {
      vision.ownerName = (document.getElementById('vbOwner') as HTMLInputElement)?.value || '';
      vision.title = (document.getElementById('vbTitle') as HTMLInputElement)?.value || '';
      vision.subtitle = (document.getElementById('vbSub') as HTMLInputElement)?.value || '';
      vision.themeId = (document.getElementById('vbTheme') as HTMLSelectElement)?.value || 'coquette';
      vision.calligId = (document.getElementById('vbCal') as HTMLSelectElement)?.value || 'bismillah';
      vision.duas = Array.from(document.querySelectorAll('.vb-dua-input')).map((el) => (el as HTMLInputElement).value);
      saveV();
      drawVisionCanvas();
    };

    ['vbOwner', 'vbTitle', 'vbSub', 'vbTheme', 'vbCal'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', syncFromInputs);
      document.getElementById(id)?.addEventListener('change', syncFromInputs);
    });
    document.querySelectorAll('.vb-dua-input').forEach((el) => el.addEventListener('input', syncFromInputs));

    wrap.querySelectorAll('[data-stk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = (btn as HTMLElement).dataset.stk || '';
        if (vision.stickers.includes(sid)) {
          vision.stickers = vision.stickers.filter((x) => x !== sid);
        } else {
          vision.stickers.push(sid);
        }
        saveV();
        renderVisionBoard();
      });
    });

    wrap.querySelectorAll('[data-gchip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = SUGGESTION_CHIPS[Number((btn as HTMLElement).dataset.gchip)];
        if (vision.duas.length < 8) {
          vision.duas.push(text);
        } else {
          const emptyIdx = vision.duas.findIndex((x) => !x.trim());
          if (emptyIdx >= 0) vision.duas[emptyIdx] = text;
          else vision.duas[vision.duas.length - 1] = text;
        }
        saveV();
        renderVisionBoard();
      });
    });

    document.getElementById('vbAddBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('vbNewItem') as HTMLInputElement | null;
      const val = inp?.value.trim();
      if (!val) return;
      if (vision.duas.length >= 8) {
        const emptyIdx = vision.duas.findIndex((x) => !x.trim());
        if (emptyIdx >= 0) vision.duas[emptyIdx] = val;
        else showToast('Up to 8 pins fit cleanly — remove one to add another.');
      } else {
        vision.duas.push(val);
      }
      saveV();
      renderVisionBoard();
    });

    wrap.querySelectorAll('[data-delpin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number((btn as HTMLElement).dataset.delpin);
        vision.duas.splice(idx, 1);
        saveV();
        renderVisionBoard();
      });
    });

    document.getElementById('vbSave')?.addEventListener('click', () => {
      syncFromInputs();
      showToast('Dua Vision Board saved ✓');
    });

    document.getElementById('vbDownload')?.addEventListener('click', () => {
      syncFromInputs();
      const canvas = document.getElementById('visionCanvas') as HTMLCanvasElement | null;
      if (!canvas) return;
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'al-hikmah-dua-vision-board.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Vision Board downloaded ✓');
    });

    drawVisionCanvas();
  }

  return {
    renderWallpapers() {
      renderGallery();
      renderVisionBoard();
    }
  };
}

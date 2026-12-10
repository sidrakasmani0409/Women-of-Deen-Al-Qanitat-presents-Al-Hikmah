import type { Lang, LStr } from './noor-i18n';

// 1. Offline Astronomical Prayer Times for Mumbai, India (19.0760 N, 72.8777 E, IST +5.5)
export interface PrayerTimesResult {
  fajr: number;
  sunrise: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
}

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const sinD = (d: number) => Math.sin(d * D2R);
const cosD = (d: number) => Math.cos(d * D2R);
const tanD = (d: number) => Math.tan(d * D2R);
const asinD = (x: number) => Math.asin(Math.max(-1, Math.min(1, x))) * R2D;
const acosD = (x: number) => Math.acos(Math.max(-1, Math.min(1, x))) * R2D;
const atan2D = (y: number, x: number) => Math.atan2(y, x) * R2D;

function fixAngle(a: number) {
  return a - 360 * Math.floor(a / 360);
}
function fixHour(h: number) {
  return h - 24 * Math.floor(h / 24);
}

export function computeMumbaiPrayerTimes(date: Date, asrJuristic: 'hanafi' | 'shafi'): PrayerTimesResult {
  const lat = 19.076;
  const lon = 72.8777;
  const tz = 5.5;

  const ymd = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
  const [yy, mm, dd] = ymd.split('-').map(Number);

  let Y = yy;
  let M = mm;
  if (M <= 2) {
    Y -= 1;
    M += 12;
  }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const jd = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + dd + B - 1524.5;

  const sunPos = (jDay: number) => {
    const D = jDay - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * sinD(g) + 0.020 * sinD(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = atan2D(cosD(e) * sinD(L), cosD(L)) / 15;
    const decl = asinD(sinD(e) * sinD(L));
    const eqt = q / 15 - fixHour(RA);
    return { decl, eqt };
  };

  const midDay = (tHour: number) => {
    const { eqt } = sunPos(jd - tz / 24 + tHour / 24);
    return fixHour(12 - eqt);
  };

  const sunAngleTime = (angle: number, tHour: number, ccw: boolean) => {
    const { decl } = sunPos(jd - tz / 24 + tHour / 24);
    const noon = midDay(tHour);
    const num = -sinD(angle) - sinD(decl) * sinD(lat);
    const den = cosD(decl) * cosD(lat);
    const t = acosD(num / den) / 15;
    return noon + (ccw ? -t : t);
  };

  const asrTime = (factor: number, tHour: number) => {
    const { decl } = sunPos(jd - tz / 24 + tHour / 24);
    const angle = -Math.atan(1 / (factor + tanD(Math.abs(lat - decl)))) * R2D;
    return sunAngleTime(angle, tHour, false);
  };

  // Iterative pass for accuracy
  const lngDiff = tz * 15 - lon; // shift from timezone meridian
  const adj = (h: number) => fixHour(h + lngDiff / 15);

  const fajrH = adj(sunAngleTime(18, 5, true));
  const sunriseH = adj(sunAngleTime(0.833, 6, true));
  const dhuhrH = adj(midDay(12) + 2 / 60); // 2 min precaution
  const asrH = adj(asrTime(asrJuristic === 'hanafi' ? 2 : 1, 15));
  const maghribH = adj(sunAngleTime(0.833, 18, false) + 1 / 60);
  const ishaH = adj(sunAngleTime(18, 19.5, false));

  const baseMid = new Date(`${ymd}T00:00:00+05:30`).getTime();
  return {
    fajr: baseMid + fajrH * 3600000,
    sunrise: baseMid + sunriseH * 3600000,
    dhuhr: baseMid + dhuhrH * 3600000,
    asr: baseMid + asrH * 3600000,
    maghrib: baseMid + maghribH * 3600000,
    isha: baseMid + ishaH * 3600000
  };
}

export function formatTimeIST(ms: number): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(new Date(ms));
}

// Qiblah Bearing for Mumbai (toward Kaaba 21.4225 N, 39.8262 E)
export function getMumbaiQiblahBearing(): number {
  const lat1 = 19.076 * D2R;
  const lon1 = 72.8777 * D2R;
  const lat2 = 21.4225 * D2R;
  const lon2 = 39.8262 * D2R;
  const dLon = lon2 - lon1;
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  return (Math.atan2(y, x) * R2D + 360) % 360;
}

// 2. Short Wudu, Salah & Istikhara Guide (Concise Summary)
// 2. Comprehensive Wudu, Tayammum, Ghusl, Salah & Istikhara Guide
export const QUICK_IBADAH_GUIDE = {
  title: {
    en: '💧 Quick Guide: Wudu, Tayammum, Ghusl, Salah & Istikhara',
    ro: '💧 Mukhtasar Rehnumai: Wudu, Tayammum, Ghusl, Namaz aur Istikhara',
    hi: '💧 Mukhtasar Guide: Wudu, Tayammum, Ghusl, Namaz aur Istikhara',
    ar: '💧 دليل الطهارة والصلاة: الوضوء والتيمم والغسل والاستخارة',
    ur: '💧 مختصر رہنمائی: وضو، تیمم، غسل، نماز اور استخارہ'
  },
  wuduSteps: {
    en: [
      '1. Intention (Niyyah) & Bismillah: Make intention in heart to purify yourself for Allah’s sake and recite “Bismillah”.',
      '2. Hands: Wash both hands thoroughly up to the wrists 3 times, ensuring water passes between fingers.',
      '3. Mouth & Nose: Rinse mouth with water 3 times and clean nostrils by sniffing water gently and blowing it out with left hand 3 times.',
      '4. Face: Wash the entire face 3 times, from normal hairline to below the chin and from ear to ear.',
      '5. Arms: Wash forearms including elbows 3 times, starting with the right arm first, then the left arm.',
      '6. Masah (Head & Ears): Wipe wet palms over hair from front to back of head and return 1 time; then wipe inside and back of ears with index fingers and thumbs 1 time.',
      '7. Feet: Wash both feet thoroughly up to and including ankles 3 times, starting with the right foot, passing pinky finger between toes.',
      '• Post-Wudu Dua: “Ash-hadu alla ilaha illallah wahdahu la sharika lah, wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh. Allahummaj‘alni minat-tawwabina waj‘alni minal-mutatahhirin.” (Tirmidhi 55)'
    ],
    ro: [
      '1. Niyyat aur Bismillah: Dil mein Allah ki raza ke liye paaki ki niyyat karein aur “Bismillah” kahein.',
      '2. Dono Haath: Dono haath kalaiyon tak 3 baar achhi tarah dhoye aur ungliyon ka khilal karein.',
      '3. Kulli aur Naak: Daayein haath se 3 baar kulli karein aur 3 baar naak mein paani daal kar baayein haath se saaf karein.',
      '4. Poora Chehra: Peshani ke baalon se thori ke neeche tak aur ek kaan ki lau se doosre tak poora chehra 3 baar dhoye.',
      '5. Kohniyon Samet Haath: Pehle daaya hath kohni samet 3 baar dhoye, phir baaya hath kohni samet 3 baar dhoye.',
      '6. Sar aur Kaan ka Masah: Bheegay haathon se sar ka masah aage se peeche 1 baar karein aur ungliyon se kaano ka masah karein.',
      '7. Takhno Samet Paon: Pehle daaya paon takhno tak 3 baar dhoye, phir baaya paon 3 baar dhoye aur ungliyon ka khilal karein.',
      '• Wudu ke Baad ki Dua: “Ash-hadu alla ilaha illallah wahdahu la sharika lah, wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh. Allahummaj‘alni minat-tawwabina waj‘alni minal-mutatahhirin.” (Tirmidhi 55)'
    ],
    hi: [
      '1. Niyyat aur Bismillah: Dil mein wudu ki niyyat karein aur “Bismillah” padhein.',
      '2. Haath Dhona: Dono haath kalaiyon tak 3 baar dhoye aur ungliyon ka khilal karein.',
      '3. Kulli aur Naak: 3 baar kulli karein aur 3 baar naak saaf karein.',
      '4. Chehra: Poora chehra peshani se thodi tak aur dono kaano ke darmiyan 3 baar dhoye.',
      '5. Baazu Dhona: Pehle daayein phir baayein baazu kohni samet 3 baar dhoye.',
      '6. Masah: Bheege haathon se sar aur kaano ka masah 1 baar karein.',
      '7. Paon Dhona: Pehle daaya phir baaya paon takhno samet 3 baar dhoye.',
      '• Wudu ke Baad ki Dua: Kalima-e-Shahadat aur “Allahummaj‘alni minat-tawwabina waj‘alni minal-mutatahhirin” padhein (Tirmidhi 55).'
    ],
    ar: [
      '١. النية والتسمية: استحضار نية الطهارة في القلب وقول «بسم الله».',
      '٢. غسل الكفين: غسل الكفين إلى الرسغين ثلاث مرات مع تخليل الأصابع.',
      '٣. المضمضة والاستنشاق: المضمضة بالماء ثلاثًا والاستنثار باليد اليسرى ثلاثًا.',
      '٤. غسل الوجه: غسل كامل الوجه من منابت الشعر إلى أسفل الذقن ومن الأذن إلى الأذن ثلاثًا.',
      '٥. غسل اليدين: غسل اليدين مع المرفقين ثلاثًا، البدء باليمنى ثم اليسرى.',
      '٦. مسح الرأس والأذنين: مسح الرأس ذهابًا وإيابًا مرة واحدة ومسح باطن وظاهر الأذنين.',
      '٧. غسل الرجلين: غسل القدمين مع الكعبين ثلاثًا مع تخليل الأصابع، البدء باليمنى.',
      '• دعاء ما بعد الوضوء: «أشهد أن لا إله إلا الله وحده لا شريك له وأشهد أن محمدًا عبده ورسوله، اللهم اجعلني من التوابين واجعلني من المتطهرين» (الترمذي ٥٥).'
    ],
    ur: [
      '۱. نیت اور بسم اللہ: دل میں پاکی کی نیت کریں اور «بسم اللہ» پڑھیں۔',
      '۲. دونوں ہاتھ: کلائیوں سمیت دونوں ہاتھ ۳ بار دھوئیں اور انگلیوں کا خلال کریں۔',
      '۳. کلی اور ناک: ۳ بار کلی کریں اور ۳ بار ناک میں پانی ڈال کر بائیں ہاتھ سے صاف کریں۔',
      '۴. چہرہ دھونا: پیشانی کے بالوں سے ٹھوڑی کے نیچے تک اور کان کی لو سے دوسرے کان تک ۳ بار دھوئیں۔',
      '۵. کہنیوں سمیت بازو: پہلے دایاں بازو کہنی سمیت ۳ بار، پھر بایاں بازو ۳ بار دھوئیں۔',
      '۶. سر اور کان کا مسح: بھیگے ہاتھوں سے سر کا مسح ۱ بار کریں اور کانوں کے اندر اور باہر مسح کریں۔',
      '۷. ٹخنوں سمیت پاؤں: پہلے دایاں پاؤں ٹخنوں سمیت ۳ بار، پھر بایاں پاؤں ۳ بار دھوئیں۔',
      '• وضو کے بعد کی دعا: کلمہ شہادت اور «اللهم اجعلني من التوابين واجعلني من المتطهرين» پڑھیں (ترمذی ۵۵)۔'
    ]
  },
  tayammumSteps: {
    en: [
      'When Permitted: When clean water is unavailable, or using water causes severe illness or harm, or intense cold without heating means, or while traveling without sufficient water (Qur’an 4:43 & 5:6).',
      'What to Use: Clean earth, natural unpainted stone, dry sand, or clean dust on a natural surface.',
      'Step 1 — Intention & Bismillah: Sincerity in heart to purify yourself for Salah, and say “Bismillah”.',
      'Step 2 — Striking the Earth: Strike the clean earth or stone lightly once with both palms spread open.',
      'Step 3 — Blow Off Excess: Lift hands and blow gently onto your palms to remove excess dust.',
      'Step 4 — Wipe the Face: Wipe your entire face once with both hands.',
      'Step 5 — Wipe the Hands/Arms: Wipe the back of your right hand and forearm with the left palm, then the back of your left hand and forearm with the right palm (1 time). (Sahih al-Bukhari 338; Sahih Muslim 368).'
    ],
    ro: [
      'Kab Jaiz Hai: Jab wudu ke liye paani na mile, ya bimari/zakhm ki wajah se paani nuqsan-deh ho, ya shadid sardi ho aur garam karne ka zariya na ho (Surah Al-Ma’idah 5:6).',
      'Kis Cheez Se Karein: Paak mitti, paak pathar, sukhi ret ya mitti lagi hui deewar se.',
      'Qadam 1 — Niyyat aur Bismillah: Dil mein namaz ki paaki ki niyyat karein aur “Bismillah” kahein.',
      'Qadam 2 — Mitti Par Haath Maarna: Dono haathon ki hatheliyon ko paak mitti ya pathar par ek baar aahista se maarein.',
      'Qadam 3 — Mitti Jhaadna: Haathon ko utha kar halki phoonk maarein taake zyada gard jhad jaye.',
      'Qadam 4 — Chehre ka Masah: Dono haathon se poore chehre par ek martaba masah karein.',
      'Qadam 5 — Haathon ka Masah: Baayein haath se daayein haath aur baazu par, aur daayein haath se baayein baazu par masah karein (Bukhari 338; Muslim 368).'
    ],
    hi: [
      'Kab Jaiz Hai: Jab paani dhoondhne par na mile, ya bimari mein paani nuqsan kare, ya sakht sardi ho (Qur’an 5:6).',
      'Kis Cheez Se Karein: Paak mitti, pathar ya ret se.',
      'Step 1: Dil mein paaki ki niyyat karein aur “Bismillah” kahein.',
      'Step 2: Dono hatheliyan paak mitti par ek baar maarein.',
      'Step 3: Hatheliyon par aahista phoonk maar kar zyada mitti jhaad lein.',
      'Step 4: Poore chehre par ek baar haath pherein.',
      'Step 5: Pehle daayein haath/baazu phir baayein haath/baazu par masah karein (Bukhari 338).'
    ],
    ar: [
      'مشروعيته: عند عدم وجود الماء، أو تعذر استعماله لمرض أو جرح، أو برد شديد يخشى منه الضرر (النساء ٤٣، المائدة ٦).',
      'بماذا يتيمم: بالصعيد الطيب الطاهر؛ كالتراب النقي أو الحجر الطبيعي أو الرمل.',
      'الخطوة ١ — النية والتسمية: استحضار نية استباحة الصلاة وقول «بسم الله».',
      'الخطوة ٢ — ضرب الأرض: ضرب الصعيد الطاهر باليدين مفرجتي الأصابع ضربة واحدة.',
      'الخطوة ٣ — النفخ: النفخ الخفيف في الكفين لتخفيف الغبار.',
      'الخطوة ٤ — مسح الوجه: مسح كامل الوجه باليدين مرة واحدة.',
      'الخطوة ٥ — مسح اليدين: مسح ظاهر الكف اليمنى باليسرى، ثم ظاهر الكف اليسرى باليمنى (البخاري ٣٣٨، مسلم ٣٦٨).'
    ],
    ur: [
      'تیمم کب جائز ہے: جب وضو کے لیے پانی میسر نہ ہو، یا بیماری اور زخم کی وجہ سے پانی نقصان دہ ہو، یا شدید سردی میں پانی گرم کرنے کا ذریعہ نہ ہو (سورۃ المائدہ ۶)۔',
      'کس چیز سے کریں: پاک مٹی، پتھر، ریت یا مٹی والی دیوار سے۔',
      'قدم ۱ — نیت اور بسم اللہ: دل میں نماز کی پاکی کی نیت کریں اور «بسم اللہ» کہیں۔',
      'قدم ۲ — مٹی پر ہاتھ مارنا: دونوں کھلی ہتھیلیاں پاک مٹی یا پتھر پر ایک بار نرمی سے ماریں۔',
      'قدم ۳ — گرد جھاڑنا: ہاتھوں کو اٹھا کر ہلکی پھونک ماریں تاکہ اضافی گرد اڑ جائے۔',
      'قدم ۴ — چہرے کا مسح: دونوں ہاتھوں سے پورے چہرے کا ایک بار مسح کریں۔',
      'قدم ۵ — ہاتھوں کا مسح: بائیں ہتھیلی سے دائیں ہاتھ اور کہنی/بازو پر، اور دائیں سے بائیں پر مسح کریں (بخاری ۳۳۸؛ مسلم ۳۶۸)۔'
    ]
  },
  ghuslSteps: {
    en: [
      '1. Intention in heart to remove major ritual impurity (Janabah/menses) & say Bismillah.',
      '2. Wash hands 3× and wash private parts thoroughly.',
      '3. Perform complete Wudu (washing feet can be delayed until the end).',
      '4. Pour water over head 3× ensuring it reaches scalp roots, then wash whole body ensuring no dry spots remain (right side then left).'
    ],
    ro: [
      '1. Niyyat aur Bismillah: Dil mein ghusl-e-janabat ya haiz se paaki ki niyyat karein aur Bismillah kahein.',
      '2. Dono haath 3 baar dhoye aur najasat ko saaf karein.',
      '3. Mukammal wudu karein (paon aakhir mein bhi dho sakte hain).',
      '4. Sar par 3 baar paani daalein taake baalon ki jadhon tak pahuchein, phir poore jism par paani bahaayein (pehle daaya hissa phir baaya).'
    ],
    hi: [
      '1. Dil mein Ghusl ki niyyat karein aur Bismillah padhein.',
      '2. Dono haath aur najasat wali jagah saaf karein.',
      '3. Mukammal wudu karein.',
      '4. Sar par 3 baar paani daalein aur poore jism par paani bahaayein taake koi jagah sookhi na rahe.'
    ],
    ar: [
      '١. النية في القلب لرفع الحدث الأكبر والتسمية.',
      '٢. غسل اليدين ثلاثًا وغسل الفرج وإزالة النجاسة.',
      '٣. الوضوء الكامل كوضوء الصلاة.',
      '٤. إفاضة الماء على الرأس ثلاث مرات حتى يصل لأصول الشعر، ثم غسل سائر الجسد، بالبدء بالشق الأيمن ثم الأيسر.'
    ],
    ur: [
      '۱. دل میں غسل کی نیت کریں اور بسم اللہ کہیں۔',
      '۲. دونوں ہاتھ ۳ بار دھوئیں اور نجاست والی جگہ کو دھو لیں۔',
      '۳. نماز کی طرح مکمل وضو کریں۔',
      '۴. سر پر ۳ بار پانی ڈالیں تاکہ بالوں کی جڑوں تک پہنچے، پھر پورے جسم پر پانی بہائیں (پہلے دائیں طرف پھر بائیں طرف)۔'
    ]
  },
  salahChart: {
    en: [
      'Fajr: 2 Sunnah Mu’akkadah + 2 Fard',
      'Dhuhr: 4 Sunnah Mu’akkadah + 4 Fard + 2 Sunnah + (2 Nafl optional)',
      'Asr: (4 Sunnah Ghayr-Mu’akkadah optional) + 4 Fard',
      'Maghrib: 3 Fard + 2 Sunnah Mu’akkadah + (2 Nafl optional)',
      'Isha: 4 Fard + 2 Sunnah Mu’akkadah + 3 Witr Wajib + (2 Nafl optional)'
    ],
    ro: [
      'Fajr: 2 Sunnat-e-Mu’akkadah + 2 Farz',
      'Zuhr: 4 Sunnat-e-Mu’akkadah + 4 Farz + 2 Sunnat + 2 Nafl',
      'Asr: 4 Farz (aur 4 Sunnat ghayr-mu’akkadah mustahabb)',
      'Maghrib: 3 Farz + 2 Sunnat-e-Mu’akkadah + 2 Nafl',
      'Isha: 4 Farz + 2 Sunnat-e-Mu’akkadah + 3 Witr Wajib + 2 Nafl'
    ],
    hi: [
      'Fajr: 2 Sunnat + 2 Farz',
      'Zuhr: 4 Sunnat + 4 Farz + 2 Sunnat + 2 Nafl',
      'Asr: 4 Farz',
      'Maghrib: 3 Farz + 2 Sunnat + 2 Nafl',
      'Isha: 4 Farz + 2 Sunnat + 3 Witr + 2 Nafl'
    ],
    ar: [
      'الفجر: ٢ سنة مؤكدة + ٢ فرض',
      'الظهر: ٤ سنة قبلية + ٤ فرض + ٢ سنة بعدية',
      'العصر: ٤ فرض',
      'المغرب: ٣ فرض + ٢ سنة بعدية',
      'العشاء: ٤ فرض + ٢ سنة بعدية + ٣ وتر'
    ],
    ur: [
      'فجر: ۲ سنتِ مؤکدہ + ۲ فرض',
      'ظہر: ۴ سنتِ مؤکدہ + ۴ فرض + ۲ سنت + ۲ نفل',
      'عصر: ۴ فرض',
      'مغرب: ۳ فرض + ۲ سنتِ مؤکدہ + ۲ نفل',
      'عشاء: ۴ فرض + ۲ سنتِ مؤکدہ + ۳ وتر واجب + ۲ نفل'
    ]
  },
  istikharaAr: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ',
  istikharaTr: 'Allahumma inni astakhiruka bi-‘ilmika wa astaqdiruka bi-qudratika wa as’aluka min fadlikal-‘azim, fa-innaka taqdiru wa la aqdiru, wa ta‘lamu wa la a‘lamu, wa Anta ‘Allamul-ghuyub.',
  istikharaM: {
    en: 'O Allah, I seek Your guidance by Your knowledge and seek strength by Your power, and ask You of Your great bounty; for You have power and I do not, You know and I do not, and You are the Knower of the unseen. (Then mention your matter · Sahih al-Bukhari 1162)',
    ro: 'Ya Allah, main Tere ilm se khair maangti hoon aur Teri qudrat se taaqat maangti hoon, aur Tere bade fazl ka sawal karti hoon; beshak Tu qudrat rakhta hai aur mujhe qudrat nahi, Tu jaanta hai aur main nahi jaanti, aur Tu ghaib ka jaanne wala hai. (Bukhari 1162)',
    hi: 'Ya Allah, main Tere ilm se khair maangti hoon aur Teri qudrat se taaqat maangti hoon, aur Tere bade fazl ka sawal karti hoon; beshak Tu qudrat rakhta hai aur mujhe qudrat nahi, Tu jaanta hai aur main nahi jaanti, aur Tu ghaib ka jaanne wala hai. (Bukhari 1162)',
    ar: 'اللهم إني أستخيرك بعلمك وأستقدرك بقدرتك وأسألك من فضلك العظيم، فإنك تقدر ولا أقدر وتعلم ولا أعلم وأنت علام الغيوب (البخاري ١١٦٢).',
    ur: 'اے اللہ! میں تیرے علم کے ذریعے تجھ سے بھلائی طلب کرتی ہوں اور تیری قدرت سے طاقت مانگتی ہوں اور تیرے عظیم فضل کا سوال کرتی ہوں، بے شک تو قدرت رکھتا ہے اور میں نہیں، تو جانتا ہے اور میں نہیں جانتی اور تو غیبوں کا جاننے والا ہے (بخاری ۱۱۶۲)۔'
  }
};

// 3. Last 10 Nights / Ramadan Prep Checklist
export const LAST_TEN_NIGHTS: LStr[] = [
  { en: 'Pray Isha & Fajr in time (light of the whole night)', hi: 'Isha aur Fajr waqt par ada karein', ar: 'أداء العشاء والفجر في وقتهما', ur: 'عشاء اور فجر وقت پر ادا کریں' },
  { en: 'Recite: اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي (Tirmidhi 3513)', hi: 'Dua padhein: Allahumma innaka ‘Afuwwun tuhibbul-‘afwa fa‘fu ‘anni', ar: 'اللهم إنك عفو تحب العفو فاعفُ عني', ur: 'دعا پڑھیں: اللهم إنك عفو تحب العفو فاعف عني' },
  { en: 'Give quiet daily Sadaqah (even small)', hi: 'Rozana thoda hi sahi, chhupa kar Sadaqah dein', ar: 'صدقة يومية ولو يسيرة', ur: 'روزانہ تھوڑا سا ہی سہی، صدقہ دیں' },
  { en: 'Read Qur’an & make heartfelt personal Duas before Suhoor/Fajr', hi: 'Tahajjud / Sehri ke waqt dil se dua aur Qur’an padhein', ar: 'تلاوة القرآن والدعاء في الثلث الأخير', ur: 'تہجد و سحری کے وقت قرآن اور دل سے دعا کریں' }
];

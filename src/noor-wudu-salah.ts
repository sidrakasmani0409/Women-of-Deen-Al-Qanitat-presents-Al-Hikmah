/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { tL, type Lang, type LStr } from './noor-i18n';
import { QUICK_IBADAH_GUIDE } from './noor-prayer-qaza';

type GuideSection = 'wudu' | 'salah' | 'rakaat' | 'tayam';

interface WuduStepCard {
  step: number;
  icon: string;
  count: LStr;
  tag: LStr;
  isFard: boolean;
  title: LStr;
  desc: LStr;
  tip?: LStr;
}

interface SalahPostureStep {
  step: number;
  posture: LStr;
  when: LStr;
  how: LStr;
  arabic?: string;
  tr?: string;
  meaning?: LStr;
  repeat?: LStr;
}

const WUDU_STEP_CARDS: WuduStepCard[] = [
  {
    step: 1,
    icon: '🤍',
    count: { en: 'Heart + 1×', ro: 'Dil + 1×', hi: 'Dil + 1×', ar: 'بالقلب', ur: 'دل + ۱ بار' },
    tag: { en: 'Niyyah & Bismillah', ro: 'Niyyat aur Bismillah', hi: 'Niyyat aur Bismillah', ar: 'النية والتسمية', ur: 'نیت اور بسم اللہ' },
    isFard: false,
    title: {
      en: '1. Make Intention (Niyyah) & Say Bismillah',
      ro: '1. Dil Mein Niyyat Karein aur “Bismillah” Kahein',
      hi: '1. Dil Mein Niyyat Karein aur “Bismillah” Padhein',
      ar: '١. النية في القلب وقول «بسم الله»',
      ur: '۱. دل میں نیت کریں اور «بسم اللہ» پڑھیں'
    },
    desc: {
      en: 'Intend silently in your heart that you are making Wudu to purify yourself for Allah and Salah. Then say “Bismillah” before touching the water.',
      ro: 'Dil mein yeh pakka irada karein ke aap Allah ki raza aur Namaz ke liye paaki hasil kar rahe hain (zuban se alfaz kehna zaroori nahi). Phir paani kholne se pehle “Bismillah” padhein.',
      hi: 'Dil mein irada karein ki aap Namaz aur paaki ke liye Wudu kar rahe hain. Phir paani chhoone se pehle “Bismillah” bolein.',
      ar: 'استحضر في قلبك نية الوضوء للطهارة والصلاة، ثم قل «بسم الله» قبل البدء.',
      ur: 'دل میں اللہ کی رضا اور نماز کی پاکی کی نیت کریں، پھر پانی لینے سے پہلے «بسم اللہ» کہیں۔'
    }
  },
  {
    step: 2,
    icon: '🤲',
    count: { en: '3 Times', ro: '3 Baar', hi: '3 Baar', ar: '٣ مرات', ur: '۳ بار' },
    tag: { en: 'Sunnah', ro: 'Sunnat', hi: 'Sunnat', ar: 'سنة', ur: 'سنت' },
    isFard: false,
    title: {
      en: '2. Wash Both Hands Up to the Wrists',
      ro: '2. Dono Haath Kalaiyon (Wrists) Tak Dhoyein',
      hi: '2. Dono Haath Kalaiyon Tak Dhoyein',
      ar: '٢. غسل الكفين إلى الرسغين',
      ur: '۲. دونوں ہاتھ کلائیوں تک دھوئیں'
    },
    desc: {
      en: 'Start with the right hand, then left. Wash both palms, backs of hands, and pass your fingers between each other (Khilal) 3 times so no spot stays dry.',
      ro: 'Pehle daaya haath phir baaya haath kalaiyon tak 3 baar achhi tarah dhoyein. Dono haathon ki ungliyon ko ek doosre mein daal kar khilal karein taake beech mein paani pahunch jaye.',
      hi: 'Pehle daaya phir baaya haath kalaiyon tak 3 baar dhoyein aur ungliyon ke beech (khilal) achhe se saaf karein.',
      ar: 'اغسل كفيك إلى الرسغين ثلاث مرات مع تخليل ما بين الأصابع، بالبدء باليمنى.',
      ur: 'پہلے دایاں اور پھر بایاں ہاتھ کلائیوں تک ۳ بار دھوئیں اور انگلیوں کا خلال کریں۔'
    }
  },
  {
    step: 3,
    icon: '💧',
    count: { en: '3 Times', ro: '3 Baar', hi: '3 Baar', ar: '٣ مرات', ur: '۳ بار' },
    tag: { en: 'Sunnah', ro: 'Sunnat', hi: 'Sunnat', ar: 'سنة', ur: 'سنت' },
    isFard: false,
    title: {
      en: '3. Rinse Mouth (Kulli) & Clean Nose',
      ro: '3. Kulli Karein aur Naak Saaf Karein',
      hi: '3. Kulli Karein aur Naak Saaf Karein',
      ar: '٣. المضمضة والاستنشاق',
      ur: '۳. کلی کریں اور ناک میں پانی ڈالیں'
    },
    desc: {
      en: 'Take water in your right hand, swirl it thoroughly in your mouth and spit it out (3×). Then sniff water gently into the nostrils from your right palm and blow it out using your left hand (3×).',
      ro: 'Daayein haath se paani le kar achhi tarah kulli karein (3 baar). Phir daayein haath se halke se naak ke narm hisse tak paani chadhaayein aur baayein haath ki chhoti ungli se naak saaf karein (3 baar).',
      hi: 'Daayein haath se 3 baar achhe se kulli karein. Phir 3 baar naak mein halka paani daal kar baayein haath se saaf karein.',
      ar: 'تمضمض ثلاث مرات باليد اليمنى، ثم استنشق الماء برفق واستنثر باليد اليسرى ثلاثًا.',
      ur: 'دائیں ہاتھ سے ۳ بار اچھی طرح کلی کریں، پھر دائیں ہاتھ سے ناک میں نرم حصے تک پانی چڑھائیں اور بائیں ہاتھ سے صاف کریں (۳ بار)۔'
    },
    tip: {
      en: 'Fasting tip: Rinse gently and do not inhale water deep into the nose or gargle deeply while fasting.',
      ro: 'Roza ki halat mein: Gharara na karein aur naak mein gehrai tak paani na chadhaayein.',
      hi: 'Roze mein: Halka kulli aur naak saaf karein, gala ya gehrai tak paani na le jaayein.',
      ar: 'تنبيه للصائم: لا تبالغ في المضمضة والاستنشاق أثناء الصيام.',
      ur: 'روزے کی حالت میں: غرارہ نہ کریں اور ناک میں اوپر تک پانی نہ چڑھائیں۔'
    }
  },
  {
    step: 4,
    icon: '✨',
    count: { en: '3 Times', ro: '3 Baar', hi: '3 Baar', ar: '٣ مرات', ur: '۳ بار' },
    tag: { en: 'Fard (Obligatory)', ro: 'Farz (Zaroori)', hi: 'Farz (Zaroori)', ar: 'فرض', ur: 'فرض' },
    isFard: true,
    title: {
      en: '4. Wash Your Entire Face',
      ro: '4. Poora Chehra Dhoyein (Farz)',
      hi: '4. Poora Chehra Dhoyein (Farz)',
      ar: '٤. غسل الوجه كاملًا',
      ur: '۴. پورا چہرہ دھوئیں (فرض)'
    },
    desc: {
      en: 'Wash the whole face 3 times: vertically from the top of the forehead (hairline) down to below the chin, and horizontally from one ear lobe to the other ear lobe.',
      ro: 'Peshani ke baal ugne ki jagah se thori (chin) ke neeche tak, aur ek kaan ki lau se doosre kaan ki lau tak poora chehra 3 baar dhoyein. Aankhon ke konon aur bhawon ke neeche bhi paani pahunche.',
      hi: 'Peshani ke baal se thodi ke neeche tak aur ek kaan se doosre kaan tak poora chehra 3 baar achhe se dhoyein.',
      ar: 'اغسل كامل الوجه ثلاث مرات: من منابت شعر الرأس إلى أسفل الذقن طولًا، ومن الأذن إلى الأذن عرضًا.',
      ur: 'پیشانی کے بالوں سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان کی لو تک پورا چہرہ ۳ بار دھوئیں۔'
    }
  },
  {
    step: 5,
    icon: '💪',
    count: { en: '3× Each', ro: '3-3 Baar', hi: '3-3 Baar', ar: '٣ مرات لكل ذراع', ur: '۳-۳ بار' },
    tag: { en: 'Fard (Obligatory)', ro: 'Farz (Zaroori)', hi: 'Farz (Zaroori)', ar: 'فرض', ur: 'فرض' },
    isFard: true,
    title: {
      en: '5. Wash Both Arms Including Elbows',
      ro: '5. Kohniyon Samet Dono Baazu Dhoyein (Farz)',
      hi: '5. Kohniyon Samet Dono Haath Dhoyein (Farz)',
      ar: '٥. غسل اليدين مع المرفقين',
      ur: '۵. کہنیوں سمیت دونوں بازو دھوئیں (فرض)'
    },
    desc: {
      en: 'Wash your right hand & forearm from fingertips up to and INCLUDING the entire elbow 3 times. Then do the same for your left arm 3 times.',
      ro: 'Pehle daaya haath ungliyon ke siron se le kar kohni (elbow) samet 3 baar dhoyein (kohni ka poora hissa geela hona zaroori hai). Phir baaya baazu bhi kohni samet 3 baar dhoyein.',
      hi: 'Pehle daaya haath ungliyon se kohni ke poori tarah upar tak 3 baar dhoyein, phir baaya haath kohni samet 3 baar dhoyein.',
      ar: 'اغسل الذراع اليمنى من أطراف الأصابع شاملةً المرفق كاملًا ثلاث مرات، ثم اليسرى ثلاث مرات.',
      ur: 'پہلے دایاں ہاتھ انگلیوں سے کہنی سمیت ۳ بار دھوئیں (کہنی سمیت)، پھر بایاں بازو ۳ بار دھوئیں۔'
    },
    tip: {
      en: 'Note: Remove tight rings, watches, or bangles slightly so water reaches beneath them.',
      ro: 'Zaroori baat: Ghadi, angoothi ya choodiyan thoda hila lein taake unke neeche ki jild sookhi na rahe.',
      hi: 'Dhyaan dein: Watch, ring ya bangles hila lein taake neeche paani pahunch jaye.',
      ar: 'تنبيه: حرّك الخاتم أو الساعة ليصل الماء تحتهما.',
      ur: 'نوٹ: گھڑی، انگوٹھی یا چوڑیاں حرکت دیں تاکہ نیچے پانی پہنچ جائے۔'
    }
  },
  {
    step: 6,
    icon: '😌',
    count: { en: '1 Time', ro: '1 Baar', hi: '1 Baar', ar: 'مرة واحدة', ur: '۱ بار' },
    tag: { en: 'Fard (Head) + Sunnah (Ears)', ro: 'Sar ka Masah Farz hai', hi: 'Sar ka Masah Farz hai', ar: 'فرض (الرأس)', ur: 'سر کا مسح فرض ہے' },
    isFard: true,
    title: {
      en: '6. Wipe Head (Masah) & Ears',
      ro: '6. Sar aur Kaano ka Masah Karein',
      hi: '6. Sar aur Kaano ka Masah Karein',
      ar: '٦. مسح الرأس والأذنين',
      ur: '۶. سر اور کانوں کا مسح کریں'
    },
    desc: {
      en: 'Wet your hands (don’t pour water on your head). Gently wipe wet palms over your head from the front hairline to the nape of the neck and back again once. Then wipe inside the ears with index fingers and behind the ears with thumbs.',
      ro: 'Haathon ko paani se geela karein aur aage peshani se peeche guddi tak aur wapas aage tak 1 baar poore sar ka masah karein. Phir shahadat ki ungliyon se kaano ke andar aur angoothon se kaano ke peeche masah karein.',
      hi: 'Haath bheego kar sar par aage se peeche aur wapas aage ek baar haath pherein, phir ungliyon se kaano ke andar aur peeche masah karein.',
      ar: 'بلّل يديك وامسح رأسك من مقدمه إلى مؤخره ثم ردهما مرة واحدة، وامسح داخل الأذنين بالسبابتين وخلفهما بالإبهامين.',
      ur: 'ہاتھوں کو تر کر کے پیشانی سے گدی تک سر کا مسح ۱ بار کریں، پھر شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے پیچھے مسح کریں۔'
    }
  },
  {
    step: 7,
    icon: '🦶',
    count: { en: '3× Each', ro: '3-3 Baar', hi: '3-3 Baar', ar: '٣ مرات لكل قدم', ur: '۳-۳ بار' },
    tag: { en: 'Fard (Obligatory)', ro: 'Farz (Zaroori)', hi: 'Farz (Zaroori)', ar: 'فرض', ur: 'فرض' },
    isFard: true,
    title: {
      en: '7. Wash Both Feet Up to the Ankles',
      ro: '7. Takhno (Ankles) Samet Dono Paon Dhoyein (Farz)',
      hi: '7. Takhno Samet Dono Pair Dhoyein (Farz)',
      ar: '٧. غسل القدمين مع الكعبين',
      ur: '۷. ٹخنوں سمیت دونوں پاؤں دھوئیں (فرض)'
    },
    desc: {
      en: 'Wash your right foot thoroughly up to and INCLUDING the ankle bones 3 times, rubbing the heel and passing the little finger between the toes. Then repeat with the left foot 3 times.',
      ro: 'Pehle daaya paon takhno (ankle bones) samet 3 baar achhi tarah dhoyein. Aidiyan (heels) na sookhein aur baayein haath ki chhoti ungli se paon ki ungliyon ka khilal karein. Phir baaya paon 3 baar dhoyein.',
      hi: 'Pehle daaya pair takhno (ankles) ke upar tak 3 baar dhoyein, aidi aur ungliyon ke beech bhi dhoyein. Phir baaya pair 3 baar dhoyein.',
      ar: 'اغسل القدم اليمنى مع الكعبين ثلاث مرات متأكدًا من غسل العقبين وتخليل الأصابع، ثم اليسرى ثلاث مرات.',
      ur: 'پہلے دایاں پاؤں ٹخنوں سمیت ۳ بار دھوئیں، ایڑیاں خشک نہ رہیں اور انگلیوں کا خلال کریں، پھر بایاں پاؤں ۳ بار دھوئیں۔'
    }
  }
];

const WUDU_BREAKERS: LStr[] = [
  {
    en: 'Natural discharge from private parts (urine, stool, or passing wind/gas).',
    ro: 'Peshab, pakhana aana ya hawa (gas) kharij hona.',
    hi: 'Toilet jaana ya hawa (gas) nikalna.',
    ar: 'الخارج من السبيلين (البول، الغائط، أو الريح).',
    ur: 'پیشاب، پاخانہ آنا یا ہوا خارج ہونا۔'
  },
  {
    en: 'Deep sleep where you lose awareness of your surroundings (lying down / leaning deeply).',
    ro: 'Gehri neend so jaana (let kar ya sahara le kar jisme hosh na rahe).',
    hi: 'Gehri neend mein so jaana.',
    ar: 'النوم المستغرق الذي يزيل الإدراك.',
    ur: 'گہری نیند سو جانا جس سے ہوش نہ رہے۔'
  },
  {
    en: 'Fainting, unconsciousness, or intoxication.',
    ro: 'Behosh ho jaana ya aql zail ho jaana.',
    hi: 'Behosh ho jaana.',
    ar: 'الإغماء أو زوال العقل.',
    ur: 'بے ہوش ہو جانا یا ہوش و حواس کھو دینا۔'
  },
  {
    en: 'Flowing blood/pus or mouthful vomiting (in Hanafi fiqh).',
    ro: 'Jism se khoon ya peep beh kar nikalna, ya munh bhar qai (vomit) aana.',
    hi: 'Zakhm se behne wala khoon ya munh bhar ulti aana.',
    ar: 'خروج الدم السائل أو القيء الكثير (عند الحنفية)، أو مس الفرج مباشرة بلا حائل.',
    ur: 'جسم سے بہتا ہوا خون یا پیپ نکلنا، یا منہ بھر قے آنا (فقہ حنفی)۔'
  }
];

const SALAH_PREREQS: { title: LStr; desc: LStr }[] = [
  {
    title: { en: '1. Cleanliness (Taharah)', ro: '1. Paaki (Taharah)', hi: '1. Paaki', ar: '١. الطهارة', ur: '۱. پاکی' },
    desc: {
      en: 'You have Wudu, and your body, clothes, and prayer spot/mat are clean.',
      ro: 'Aap ba-wudu hon, aur jism, kapde aur namaz ki jagah/janamaz paak ho.',
      hi: 'Wudu ho aur jism, kapde aur namaz ki jagah saaf aur paak ho.',
      ar: 'طهارة البدن والثوب ومكان الصلاة مع الوضوء.',
      ur: 'باوضو ہوں اور جسم، کپڑے اور نماز کی جگہ پاک ہو۔'
    }
  },
  {
    title: { en: '2. Prayer Time & Qiblah', ro: '2. Namaz ka Waqt aur Qiblah', hi: '2. Waqt aur Qiblah', ar: '٢. الوقت والقبلة', ur: '۲. وقت اور قبلہ' },
    desc: {
      en: 'Ensure the prayer time has started and face toward the Ka‘bah (Qiblah).',
      ro: 'Namaz ka waqt shuru ho chuka ho aur Qiblah (Ka‘bah) ki taraf rukh karein.',
      hi: 'Namaz ka waqt ho aur Ka‘bah (Qiblah) ki taraf muh karein.',
      ar: 'دخول وقت الصلاة واستقبال القبلة.',
      ur: 'نماز کا وقت داخل ہو چکا ہو اور قبلہ کی طرف رخ کریں۔'
    }
  },
  {
    title: { en: '3. Proper Covering (Satr)', ro: '3. Satr Dhankna', hi: '3. Satr Dhankna', ar: '٣. ستر العورة', ur: '۳. ستر ڈھانپنا' },
    desc: {
      en: 'Women cover everything except face and hands (and feet per Hanafi fiqh); men cover navel to knees.',
      ro: 'Khawateen chehre aur hatheliyon (aur Hanafi fiqh mein paon) ke ilawa poora jism dhankein; mard naaf se ghutno ke neeche tak.',
      hi: 'Auratein chehre aur haath-pair ke alawa poora jism aur sar dhankein; mard naaf se ghutno tak.',
      ar: 'للمرأة ستر جميع بدنها إلا الوجه والكفين، وللرجل ما بين السرة والركبة.',
      ur: 'خواتین چہرے اور ہتھیلیوں (اور فقہ حنفی میں پاؤں) کے علاوہ پورا جسم ڈھانپیں؛ مرد ناف سے گھٹنوں تک۔'
    }
  },
  {
    title: { en: '4. Intention (Niyyah)', ro: '4. Dil ki Niyyat', hi: '4. Niyyat', ar: '٤. النية', ur: '۴. نیت' },
    desc: {
      en: 'Intend in your heart which prayer you are praying (e.g., 2 Fard of Fajr) for Allah alone.',
      ro: 'Dil mein irada karein ke kaun si namaz padh rahe hain (maslan: 2 Farz Fajr Allah ke liye).',
      hi: 'Dil mein irada karein ki kaun si namaz padh rahe hain (jaise 2 Farz Fajr).',
      ar: 'استحضار نية الصلاة المحددة في القلب خالصة لله.',
      ur: 'دل میں نیت کریں کہ کون سی نماز ادا کر رہے ہیں (مثلاً ۲ فرض فجر)۔'
    }
  }
];

const SALAH_STEPS: SalahPostureStep[] = [
  {
    step: 1,
    posture: { en: 'Step 1 · Standing & Takbir (Qiyam)', ro: 'Qadam 1 · Qiyam aur Takbir-e-Tahrimah', hi: 'Step 1 · Khade Hona aur Takbir', ar: '١. القيام وتكبيرة الإحرام', ur: '۱. قیام اور تکبیرِ تحریمہ' },
    when: { en: 'Start of Prayer', ro: 'Namaz ka Aaghaz', hi: 'Shuruaat', ar: 'بداية الصلاة', ur: 'نماز کا آغاز' },
    how: {
      en: 'Stand facing Qiblah, look toward the place of Sujood. Raise both hands up to shoulders/ears, say “Allahu Akbar”, then fold your right hand over your left hand (women place hands over chest; men below navel or on chest per Sunnah).',
      ro: 'Qiblah rukh khade hon, nazar sajde ki jagah par rakhein. Haath utha kar “Allahu Akbar” kahein aur haath baandh lein (khawateen seene par daaya haath baayein par rakhein).',
      hi: 'Qiblah ki taraf khade ho kar haath uthaayein, “Allahu Akbar” bolein aur haath baandh lein (behnein seene par haath rakhein).',
      ar: 'قف مستقبل القبلة ناظرًا لموضع السجود، ارفع يديك حذو منكبيك أو أذنيك وقل «الله أكبر»، ثم ضع اليمنى على اليسرى على الصدر.',
      ur: 'قبلہ رخ کھڑے ہوں، نظر سجدے کی جگہ پر رکھیں، ہاتھ اٹھا کر «اللہ اکبر» کہیں اور دایاں ہاتھ بائیں پر باندھ لیں۔'
    },
    arabic: 'اللَّهُ أَكْبَرُ',
    tr: 'Allahu Akbar',
    meaning: { en: 'Allah is the Greatest.', ro: 'Allah sabse Bada hai.', hi: 'Allah sabse Bada hai.', ar: 'الله أعظم من كل شيء.', ur: 'اللہ سب سے بڑا ہے۔' }
  },
  {
    step: 2,
    posture: { en: 'Step 2 · Opening Dua (Sana)', ro: 'Qadam 2 · Sana (Shuru ki Dua)', hi: 'Step 2 · Sana', ar: '٢. دعاء الاستفتاح', ur: '۲. ثناء (دعائے استفتاح)' },
    when: { en: 'Raka‘at 1 only (quietly)', ro: 'Sirf Pehli Rak‘at mein (aahista)', hi: 'Sirf 1st Rakat mein', ar: 'في الركعة الأولى سرًا', ur: 'صرف پہلی رکعت میں' },
    how: {
      en: 'Recite Sana silently before Qur’an recitation.',
      ro: 'Tilawat shuru karne se pehle dil mein aahista Sana padhein.',
      hi: 'Fatiha se pehle dheeme se Sana padhein.',
      ar: 'اقرأ دعاء الاستفتاح سرًا قبل التعوذ والفاتحة.',
      ur: 'قراءت شروع کرنے سے پہلے آہستہ ثناء پڑھیں۔'
    },
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَىٰ جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ',
    tr: 'Subhanakallahumma wa bihamdika, wa tabarakasmuka, wa ta‘ala jadduka, wa la ilaha ghayruk.',
    meaning: {
      en: 'Glory be to You, O Allah, and praise be to You; blessed is Your Name, exalted is Your majesty, and there is none worthy of worship beside You. (Abu Dawud 776)',
      ro: 'Ae Allah! Tu paak hai aur Teri hi tareef hai, Tera naam barkat wala hai, Teri shaan buland hai aur Tere siwa koi mabood nahi.',
      hi: 'Ya Allah! Tu paak hai, Teri hi tareef hai, Tera naam barkat wala aur shaan unchi hai, Tere siwa koi ibadat ke laayaq nahi.',
      ar: 'سبحانك اللهم وبحمدك وتبارك اسمك وتعالى جدك ولا إله غيرك (أبو داود ٧٧٦).',
      ur: 'اے اللہ! تو پاک ہے اور تیری ہی تعریف ہے، تیرا نام برکت والا اور تیری شان بلند ہے، تیرے سوا کوئی معبود نہیں۔'
    }
  },
  {
    step: 3,
    posture: { en: 'Step 3 · Surah Al-Fatihah & Short Surah', ro: 'Qadam 3 · Ta‘awwuz, Bismillah, Surah Fatiha aur Chhoti Surat', hi: 'Step 3 · Al-Fatiha aur Surat', ar: '٣. الفاتحة وما تيسر من القرآن', ur: '۳. سورۃ الفاتحہ اور کوئی سورت' },
    when: { en: 'Fatihah in EVERY Raka‘at · Extra Surah in Raka‘at 1 & 2', ro: 'Fatiha har Rak‘at mein · Surat pehli 2 Rak‘aton mein', hi: 'Fatiha har rakat mein · Surah sirf 1 aur 2 mein', ar: 'الفاتحة في كل ركعة وسورة في الأولى والثانية', ur: 'فاتحہ ہر رکعت میں · سورت پہلی دو رکعتوں میں' },
    how: {
      en: 'Say “A‘udhu billahi minash-shaytanir-rajim” and “Bismillahir-Rahmanir-Rahim”, recite Surah Al-Fatihah, and say “Ameen”. In Raka‘at 1 and 2, recite any short Surah (e.g., Al-Ikhlas or Al-Asr). In Raka‘at 3 and 4 of Fard prayers, recite only Al-Fatihah.',
      ro: '“A‘udhu billah” aur “Bismillah” ke baad Surah Al-Fatihah padhein aur “Ameen” kahein. Pehli aur doosri rak‘at mein Fatiha ke baad koi chhoti Surat (jaise Qul Huwallahu Ahad) padhein. 3rd aur 4th Farz rak‘at mein sirf Surah Fatiha padhein.',
      hi: 'Surah Al-Fatiha padh kar “Ameen” kahein. 1st aur 2nd rakat mein ek chhoti Surah bhi padhein (jaise Surah Ikhlas). 3rd/4th Farz rakat mein sirf Al-Fatiha padhein.',
      ar: 'تعوذ وسمِّ ثم اقرأ الفاتحة وقل «آمين»، واقرأ بعدها سورة قصيرة في الركعتين الأولى والثانية فقط.',
      ur: 'تعوذ و تسمیہ کے بعد سورۃ الفاتحہ پڑھیں اور «آمین» کہیں۔ پہلی دو رکعتوں میں اس کے بعد کوئی سورت (مثلاً سورۃ الاخلاص) پڑھیں۔ فرض کی تیسری چوتھی رکعت میں صرف الفاتحہ پڑھیں۔'
    },
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    tr: 'Qul Huwallahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakullahu kufuwan ahad.',
    meaning: {
      en: 'Example short surah — Surah Al-Ikhlas (112): Say, He is Allah, [who is] One… (See Surahs tab for full Al-Fatihah & 7 short surahs with audio.)',
      ro: 'Misaal ke liye chhoti Surat — Surah Al-Ikhlas (112). Poori Al-Fatiha aur 7 Suratein “Surahs” tab mein aawaz ke saath maujood hain.',
      hi: 'Example chhoti surah — Surah Al-Ikhlas (112). Poori Fatiha aur surahs “Surahs” tab mein dekh sakte hain.',
      ar: 'مثال سورة قصيرة: سورة الإخلاص (١١٢). الفاتحة وقصار السور كاملة في تبويب السور.',
      ur: 'مثال کے طور پر مختصر سورت: سورۃ الاخلاص۔ مکمل الفاتحہ اور سورتیں «Surahs» ٹیب میں موجود ہیں۔'
    }
  },
  {
    step: 4,
    posture: { en: 'Step 4 · Ruku (Bowing)', ro: 'Qadam 4 · Ruku (Jhukna)', hi: 'Step 4 · Ruku', ar: '٤. الركوع', ur: '۴. رکوع' },
    when: { en: 'Every Raka‘at', ro: 'Har Rak‘at mein', hi: 'Har Rakat mein', ar: 'في كل ركعة', ur: 'ہر رکعت میں' },
    how: {
      en: 'Say “Allahu Akbar”, bow down cleanly with your back level and hands resting on your knees (women keep elbows tucked comfortably near sides). Calmly say the Ruku tasbih 3 times.',
      ro: '“Allahu Akbar” kehte hue kamar seedhi rakh kar jhukein aur ghutno par haath rakhein (khawateen kohniyan pehluon se mila kar rakhein). Sukoon se 3 baar tasbih padhein.',
      hi: '“Allahu Akbar” bol kar jhukein aur haath ghutno par rakhein. Aaram se 3 baar Ruku ki tasbih padhein.',
      ar: 'كبّر واركع مع استواء الظهر ووضع اليدين على الركبتين، وسبّح ثلاث مرات.',
      ur: '«اللہ اکبر» کہہ کر کمر سیدھی رکھتے ہوئے جھکیں، گھٹنوں پر ہاتھ رکھیں اور ۳ بار تسبیح پڑھیں۔'
    },
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    tr: 'Subhana Rabbiyal-‘Azim',
    repeat: { en: '3× (minimum 1×)', ro: '3 baar', hi: '3 baar', ar: '٣ مرات', ur: '۳ بار' },
    meaning: { en: 'Glory be to my Lord, the Most Great.', ro: 'Paak hai mera Rab jo Azmat wala hai.', hi: 'Paak hai mera Rab jo sabse Bada aur Azmat wala hai.', ar: 'سبحان ربي العظيم.', ur: 'پاک ہے میرا رب عظمت والا۔' }
  },
  {
    step: 5,
    posture: { en: 'Step 5 · Standing Up from Ruku (Qawmah)', ro: 'Qadam 5 · Ruku se Seedha Khada Hona (Qawmah)', hi: 'Step 5 · Ruku se Khade Hona', ar: '٥. الاعتدال من الركوع', ur: '۵. رکوع سے کھڑا ہونا (قومہ)' },
    when: { en: 'Every Raka‘at', ro: 'Har Rak‘at mein', hi: 'Har Rakat mein', ar: 'في كل ركعة', ur: 'ہر رکعت میں' },
    how: {
      en: 'Rise completely upright from Ruku saying “Sami‘Allahu liman hamidah”, pause briefly standing straight, and say “Rabbana wa lakal-hamd”. (If praying behind an Imam, say only “Rabbana wa lakal-hamd”.)',
      ro: 'Ruku se seedhe khade hote hue “Sami‘Allahu liman hamidah” kahein, phir poora seedha khade ho kar “Rabbana wa lakal-hamd” kahein (Imam ke peeche sirf Rabbana wa lakal-hamd kahein).',
      hi: 'Seedhe khade hote hue “Sami‘Allahu liman hamidah” bolein, phir ruk kar “Rabbana wa lakal-hamd” kahein.',
      ar: 'ارفع رأسك قائلًا «سمع الله لمن حمده» حتى تستوي قائمًا، ثم قل «ربنا ولك الحمد».',
      ur: 'رکوع سے سیدھے کھڑے ہوتے ہوئے «سمع اللہ لمن حمدہ» کہیں، پھر سیدھے کھڑے ہو کر «ربنا ولک الحمد» کہیں۔'
    },
    arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ',
    tr: 'Sami‘Allahu liman hamidah. Rabbana wa lakal-hamd.',
    meaning: {
      en: 'Allah hears whoever praises Him. Our Lord, to You belongs all praise.',
      ro: 'Allah ne uski baat sun li jisne Uski tareef ki. Ae hamare Rab, Tamam tareefein Tere hi liye hain.',
      hi: 'Allah ne sun liya jisne Uski tareef ki. Ae Rab, sab tareef Tere liye hai.',
      ar: 'سمع الله لمن حمده، ربنا ولك الحمد.',
      ur: 'اللہ نے اس کی سن لی جس نے اس کی تعریف کی۔ اے ہمارے رب! سب تعریف تیرے لیے ہے۔'
    }
  },
  {
    step: 6,
    posture: { en: 'Step 6 · Two Prostrations (Sajdah & Sitting)', ro: 'Qadam 6 · Do Sajde aur Darmiyan Baithna (Jalsah)', hi: 'Step 6 · Do Sajde aur Beech Mein Baithna', ar: '٦. السجود والجلوس بين السجدتين', ur: '۶. دو سجدے اور درمیان کا جلسہ' },
    when: { en: '2 Sajdahs in Every Raka‘at', ro: 'Har Rak‘at mein 2 Sajde', hi: 'Har Rakat mein 2 Sajde', ar: 'سجدتان في كل ركعة', ur: 'ہر رکعت میں ۲ سجدے' },
    how: {
      en: 'Say “Allahu Akbar” and go into Sajdah with 7 parts touching the mat: forehead & nose, both palms, both knees, and toes facing Qiblah. Say “Subhana Rabbiyal-A‘la” 3×. Then say “Allahu Akbar”, sit calmly for a moment saying “Rabbighfir li” (2×), then say “Allahu Akbar” and do the 2nd Sajdah the same way.',
      ro: '“Allahu Akbar” kehte hue Sajde mein jaayein: peshaani + naak, dono hatheliyan, dono ghutne aur paon ki ungliyan zameen par hon. 3 baar “Subhana Rabbiyal-A‘la” padhein. Phir “Allahu Akbar” keh kar baithein aur “Rabbighfir li” (2 baar) padhein, phir “Allahu Akbar” keh kar doosra Sajda karein.',
      hi: '“Allahu Akbar” bol kar Sajde mein jaayein (mathe + naak, haath, ghutne aur pair ki ungliyan zameen par). 3 baar “Subhana Rabbiyal-A‘la” padhein. Phir baith kar “Rabbighfir li” padhein aur phir doosra Sajda karein.',
      ar: 'كبّر واسجد على الأعضاء السبعة (الجبهة والأنف، الكفين، الركبتين، وأطراف القدمين) وقل «سبحان ربي الأعلى» ثلاثًا، ثم اجلس مطمئنًا وقل «رب اغفر لي»، ثم اسجد السجدة الثانية.',
      ur: '«اللہ اکبر» کہہ کر ۷ اعضاء (پیشانی و ناک، دونوں ہتھیلیاں، دونوں گھٹنے، پاؤں کی انگلیاں) زمین پر رکھ کر سجدہ کریں اور ۳ بار «سبحان ربي الأعلى» پڑھیں۔ پھر «اللہ اکبر» کہہ کر بیٹھیں، «رب اغفر لي» پڑھیں اور اسی طرح دوسرا سجدہ کریں۔'
    },
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ ۝ رَبِّ اغْفِرْ لِي',
    tr: 'Subhana Rabbiyal-A‘la (3×) · Rabbighfir li (2× between sajdahs)',
    meaning: {
      en: 'Glory be to my Lord, the Most High. · My Lord, forgive me.',
      ro: 'Paak hai mera Rab jo sabse Buland hai. · Ae mere Rab, mujhe bakhsh de.',
      hi: 'Paak hai mera Rab jo sabse Uncha hai. · Ae Rab, mujhe maaf farma.',
      ar: 'سبحان ربي الأعلى · رب اغفر لي.',
      ur: 'پاک ہے میرا رب سب سے بلند۔ · اے میرے رب! مجھے بخش دے۔'
    }
  },
  {
    step: 7,
    posture: { en: 'Step 7 · Sitting (Tashahhud) after 2 Raka‘at', ro: 'Qadam 7 · Doosri Rak‘at ke Baad Baithna (At-Tahiyyat)', hi: 'Step 7 · 2 Rakat ke Baad Tashahhud', ar: '٧. التشهد بعد الركعتين', ur: '۷. دو رکعت کے بعد تشہد (التحیات)' },
    when: { en: 'After Raka‘at 2 (and Final Sitting)', ro: '2nd aur Aakhiri Rak‘at mein', hi: '2nd aur Last Rakat mein', ar: 'في الركعة الثانية والأخيرة', ur: 'دوسری اور آخری رکعت میں' },
    how: {
      en: 'After the 2nd Sajdah of Raka‘at 2, sit calmly (right hand on right thigh, left on left) and recite At-Tahiyyat. Raise your right index finger at “Ash-hadu alla ilaha illallah”. If it is a 3 or 4 raka‘at prayer, stop here in the middle sitting, say “Allahu Akbar”, and stand up for Raka‘at 3.',
      ro: 'Doosri rak‘at ke doosre sajde ke baad itminan se baithein aur At-Tahiyyat padhein (“Ash-hadu alla ilaha” par shahadat ki ungli utha kar “illallah” par jhuka lein). Agar 3 ya 4 rak‘at ki namaz ho to bas yahin tak padh kar “Allahu Akbar” kehte hue 3rd rak‘at ke liye khade ho jaayein.',
      hi: '2nd rakat ke 2nd sajde ke baad baith kar At-Tahiyyat padhein. Agar 3 ya 4 rakat wali namaz hai to iske baad “Allahu Akbar” bol kar 3rd rakat ke liye khade ho jaayein.',
      ar: 'بعد السجدة الثانية في الركعة الثانية اجلس واقرأ التحيات مشيرًا بالسبابة عند الشهادة. وإن كانت الصلاة ثلاثية أو رباعية قم للركعة الثالثة.',
      ur: 'دوسری رکعت کے دوسرے سجدے کے بعد بیٹھ کر التحیات پڑھیں (شہادت پر انگلی سے اشارہ کریں)۔ اگر نماز ۳ یا ۴ رکعت کی ہو تو یہاں سے «اللہ اکبر» کہہ کر تیسری رکعت کے لیے کھڑے ہو جائیں۔'
    },
    arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    tr: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu ‘alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin. Ash-hadu alla ilaha illallahu wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh.',
    meaning: {
      en: 'All compliments, prayers, and pure words are for Allah. Peace be upon you, O Prophet, and Allah’s mercy and blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that none has the right to be worshipped except Allah, and I bear witness that Muhammad is His servant and Messenger. (Bukhari 831)',
      ro: 'Tamam qawli, badani aur maali ibadatein Allah ke liye hain. Ae Nabi ﷺ! Aap par salam aur Allah ki rehmat aur barkatein hon. Hum par aur Allah ke nek bandon par salam ho. Main gawahi deti/deta hoon ke Allah ke siwa koi mabood nahi aur Muhammad ﷺ Uske bande aur Rasool hain.',
      hi: 'Sab ibadatein Allah ke liye hain. Ae Nabi ﷺ, aap par salamti aur Allah ki rehmat wa barkat ho. Hum par aur Allah ke nek bandon par salamti ho. Main gawahi deta/deti hoon ki Allah ke siwa koi mabood nahi aur Muhammad ﷺ Uske bande aur Rasool hain.',
      ar: 'التحيات لله والصلوات والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله وأشهد أن محمدًا عبده ورسوله (البخاري ٨٣١).',
      ur: 'تمام قولی، بدنی اور مالی عبادتیں اللہ کے لیے ہیں۔ اے نبی ﷺ آپ پر سلام، رحمت اور برکتیں ہوں۔ ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔ میں گواہی دیتا/دیتی ہوں کہ اللہ کے سوا کوئی معبود نہیں اور محمد ﷺ اس کے بندے اور رسول ہیں۔'
    }
  },
  {
    step: 8,
    posture: { en: 'Step 8 · Final Sitting: Durood-e-Ibrahimi, Dua & Salam', ro: 'Qadam 8 · Aakhiri Baithak: Durood Sharif, Dua aur Salam', hi: 'Step 8 · Last Baithak: Durood, Dua aur Salam', ar: '٨. التشهد الأخير والصلاة الإبراهيمية والسلام', ur: '۸. قعدۂ اخیرہ: درود ابراہیمی، دعا اور سلام' },
    when: { en: 'Final Raka‘at (2nd, 3rd or 4th)', ro: 'Namaz ki Aakhiri Rak‘at mein', hi: 'Aakhiri Rakat mein', ar: 'في آخر ركعة من الصلاة', ur: 'نماز کی آخری رکعت میں' },
    how: {
      en: 'In the final sitting, after At-Tahiyyat, recite Durood-e-Ibrahimi, then a Qur’anic or Masnoon Dua (e.g., “Rabbana atina fid-dunya hasanatan...”). Finish the Salah by turning your face to the right saying “Assalamu ‘alaykum wa rahmatullah”, then to the left saying “Assalamu ‘alaykum wa rahmatullah”.',
      ro: 'Aakhiri baithak mein At-Tahiyyat ke baad Durood-e-Ibrahimi padhein, phir Dua-e-Masurah (jaise “Rabbana atina fid-dunya...”) padhein. Aakhir mein pehle daayein kandhe ki taraf chehra pher kar “Assalamu ‘alaykum wa rahmatullah” kahein, phir baayein taraf chehra pher kar yahi kahein.',
      hi: 'Last baithak mein At-Tahiyyat ke baad Durood-e-Ibrahimi aur ek dua (jaise “Rabbana atina...”) padhein. Phir pehle right side aur phir left side munh ghumaa kar “Assalamu ‘alaykum wa rahmatullah” bol kar namaz poori karein.',
      ar: 'في التشهد الأخير اقرأ بعد التحيات الصلاة الإبراهيمية ثم الدعاء، ثم سلّم عن يمينك «السلام عليكم ورحمة الله» وعن يسارك كذلك.',
      ur: 'آخری قعدے میں التحیات کے بعد درود ابراہیمی اور دعائے ماثورہ (مثلاً «ربنا آتنا فی الدنیا...») پڑھیں، پھر دائیں اور بائیں طرف رخ کر کے «السلام علیکم ورحمۃ اللہ» کہہ کر نماز مکمل کریں۔'
    },
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ · السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    tr: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad... (full Durood Ibrahimi in Durood tab) · Assalamu ‘alaykum wa rahmatullah.',
    meaning: {
      en: 'Peace and mercy of Allah be upon you (ending Salah). Afterward say Astaghfirullah (3×), SubhanAllah (33×), Alhamdulillah (33×), Allahu Akbar (34×), and Ayat al-Kursi.',
      ro: 'Namaz ke baad: 3 baar Astaghfirullah, Tasbih-e-Fatimah (33× SubhanAllah, 33× Alhamdulillah, 34× Allahu Akbar) aur Ayat-ul-Kursi padhein.',
      hi: 'Namaz ke baad: 3 baar Astaghfirullah, 33× SubhanAllah, 33× Alhamdulillah, 34× Allahu Akbar aur Ayat-ul-Kursi padhein.',
      ar: 'بعد السلام: استغفر الله ثلاثًا، اللهم أنت السلام ومنك السلام، ثم سبّح ٣٣ واحمد ٣٣ وكبّر ٣٤ واقرأ آية الكرسي.',
      ur: 'سلام کے بعد: ۳ بار استغفراللہ، تسبیحِ فاطمہ (۳۳ بار سبحان اللہ، ۳۳ بار الحمدللہ، ۳۴ بار اللہ اکبر) اور آیۃ الکرسی پڑھیں۔'
    }
  }
];

export function initWuduSalahGuide(
  getLang: () => Lang,
  wireAudioBar: (container: Element | null, id: string, opts: { arabic: string; ayahCode?: string; surahNum?: number }) => void
) {
  let activeSubTab: GuideSection = 'wudu';

  function renderWuduSalahPage() {
    const box = document.getElementById('wuduSalahBody');
    if (!box) return;
    const l = getLang();

    const tabLabels: Record<GuideSection, LStr> = {
      wudu: { en: '💧 Wudu (7 Steps)', ro: '💧 Wudu (7 Qadam)', hi: '💧 Wudu Guide', ar: '💧 الوضوء (٧ خطوات)', ur: '💧 وضو (۷ مراحل)' },
      salah: { en: '🕌 How to Pray Salah', ro: '🕌 Namaz ka Tariqa', hi: '🕌 Namaz Guide', ar: '🕌 صفة الصلاة', ur: '🕌 نماز کا طریقہ' },
      rakaat: { en: '📊 Raka‘at & Istikhara', ro: '📊 Rak‘at Chart', hi: '📊 Rakat Chart', ar: '📊 عدد الركعات', ur: '📊 رکعات اور استخارہ' },
      tayam: { en: '🏜️ Tayammum & Ghusl', ro: '🏜️ Tayammum & Ghusl', hi: '🏜️ Tayammum & Ghusl', ar: '🏜️ التيمم والغسل', ur: '🏜️ تیمم اور غسل' }
    };

    let bodyHtml = '';

    if (activeSubTab === 'wudu') {
      const fardSummaryTitle: LStr = {
        en: '⚡ Quick Memory: 4 Fard (Compulsory) Acts of Wudu (Qur’an 5:6)',
        ro: '⚡ Yaad Rakhne ki Baat: Wudu ke 4 Farz (Surah Al-Ma’idah 5:6)',
        hi: '⚡ Yaad Rakhein: Wudu ke 4 Farz (Qur’an 5:6)',
        ar: '⚡ فرائض الوضوء الأربعة (سورة المائدة ٥:٦)',
        ur: '⚡ یاد رکھیں: وضو کے ۴ فرائض (سورۃ المائدہ ۵:۶)'
      };
      const fardSummaryBody: LStr = {
        en: '1) Washing the entire face · 2) Washing both arms including elbows · 3) Wiping (Masah) of the head · 4) Washing both feet including ankles. (The remaining steps like Bismillah, 3× washes, rinsing mouth/nose, and ears are beloved Sunnahs for complete reward.)',
        ro: '1) Poora chehra dhona · 2) Kohniyon samet dono haath dhona · 3) Sar ka masah karna · 4) Takhno samet dono paon dhona. (Baqi cheezein jaise Bismillah, 3 baar dhona, kulli, naak aur kaano ka masah Sunnat-e-Mu’akkadah hain jinse poora sawab milta hai.)',
        hi: '1) Poora chehra dhona · 2) Kohni samet dono baazu dhona · 3) Sar ka masah · 4) Takhno samet dono pair dhona. Baqi qadam Sunnat hain.',
        ar: '١) غسل الوجه · ٢) غسل اليدين مع المرفقين · ٣) مسح الرأس · ٤) غسل الرجلين مع الكعبين. وبقية الخطوات سنن مؤكدة.',
        ur: '۱) پورا چہرہ دھونا · ۲) کہنیوں سمیت دونوں ہاتھ دھونا · ۳) سر کا مسح کرنا · ۴) ٹخنوں سمیت دونوں پاؤں دھونا۔ باقی اعمال سنت ہیں۔'
      };

      bodyHtml = `
        <div class="card gold">
          <strong style="font-size:14px;color:#5c4529">${tL(fardSummaryTitle, l)}</strong>
          <p class="translation" style="margin:6px 0 0">${tL(fardSummaryBody, l)}</p>
        </div>

        ${WUDU_STEP_CARDS.map(
          (s) => `
          <div class="card ${s.isFard ? 'sage' : 'pink'}" style="padding:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
              <strong style="font-size:14.5px;color:var(--ink)">${s.icon} ${tL(s.title, l)}</strong>
              <span class="subtle" style="font-weight:700;color:${s.isFard ? '#2f5c40' : '#795463'}">${tL(s.tag, l)} · ${tL(s.count, l)}</span>
            </div>
            <p class="translation" style="margin:0">${tL(s.desc, l)}</p>
            ${s.tip ? `<div class="ref" style="margin-top:8px;color:#624f56;background:rgba(255,255,255,0.65);padding:7px 10px;border-radius:10px;border:1px solid var(--line)">💡 ${tL(s.tip, l)}</div>` : ''}
          </div>
        `
        ).join('')}

        <div class="card lav">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14.5px;color:#4a3f59">🤲 ${tL({ en: 'Dua After Completing Wudu', ro: 'Wudu Ke Baad Ki Dua', hi: 'Wudu Ke Baad Ki Dua', ar: 'دعاء بعد الوضوء', ur: 'وضو کے بعد کی دعا' }, l)}</strong>
            <span class="subtle">Sahih Muslim 234 · Tirmidhi 55</span>
          </div>
          <div class="ar-s" style="font-size:21px;margin:8px 0">أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ ۝ اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ</div>
          <div class="translit">Ash-hadu alla ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh. Allahummaj‘alni minat-tawwabina waj‘alni minal-mutatahhirin.</div>
          <p class="translation">${tL({
            en: 'I bear witness that there is none worthy of worship except Allah alone without partner, and Muhammad is His servant and Messenger. O Allah, make me among those who turn in repentance and those who purify themselves.',
            ro: 'Main gawahi deti/deta hoon ke Allah ke siwa koi mabood nahi, Woh akela hai Uska koi shareek nahi, aur Muhammad ﷺ Uske bande aur Rasool hain. Ae Allah, mujhe taubah karne walon aur paak rehne walon mein shaamil farma.',
            hi: 'Main gawahi deta/deti hoon ki Allah ke siwa koi mabood nahi aur Muhammad ﷺ Uske bande aur Rasool hain. Ya Allah, mujhe taubah karne walon aur paak rehne walon mein bana de.',
            ar: 'أشهد أن لا إله إلا الله وحده لا شريك له وأشهد أن محمدًا عبده ورسوله، اللهم اجعلني من التوابين واجعلني من المتطهرين.',
            ur: 'میں گواہی دیتا/دیتی ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اور محمد ﷺ اس کے بندے اور رسول ہیں۔ اے اللہ! مجھے توبہ کرنے والوں اور پاک رہنے والوں میں شامل فرما۔'
          }, l)}</p>
          <div id="wsWuduDuaAudio"></div>
        </div>

        <div class="card gold">
          <strong style="font-size:14.5px;color:#5c4529">⚠️ ${tL({ en: 'What Breaks Wudu (Nawaqid al-Wudu)', ro: 'Wudu Kin Cheezon Se Toot Jata Hai', hi: 'Wudu Kin Baaton Se Tootta Hai', ar: 'نواقض الوضوء', ur: 'وضو کن چیزوں سے ٹوٹتا ہے' }, l)}</strong>
          <ul style="padding-left:18px;margin:8px 0 0;font-size:13px;line-height:1.7">
            ${WUDU_BREAKERS.map((b) => `<li style="margin-bottom:5px">${tL(b, l)}</li>`).join('')}
          </ul>
        </div>
      `;
    } else if (activeSubTab === 'salah') {
      bodyHtml = `
        <div class="card gold">
          <strong style="font-size:14.5px;color:#5c4529">✨ ${tL({ en: 'Before You Begin Salah (4 Essentials)', ro: 'Namaz Shuru Karne Se Pehle (4 Zaroori Shartein)', hi: 'Namaz Se Pehle 4 Zaroori Baatein', ar: 'شروط الصلاة الأربعة قبل التكبير', ur: 'نماز سے پہلے ۴ ضروری شرائط' }, l)}</strong>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin-top:10px">
            ${SALAH_PREREQS.map(
              (p) => `
              <div style="background:var(--white);border:1px solid var(--line);border-radius:13px;padding:10px">
                <strong style="font-size:13px;color:#5c4529">${tL(p.title, l)}</strong>
                <div class="subtle" style="margin-top:4px;font-size:12px;line-height:1.5;color:#4a4044">${tL(p.desc, l)}</div>
              </div>
            `
            ).join('')}
          </div>
        </div>

        ${SALAH_STEPS.map(
          (st, idx) => `
          <div class="card ${['pink', 'lav', 'sage', 'gold'][idx % 4]}" style="padding:15px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
              <strong style="font-size:14.5px;color:var(--ink)">${tL(st.posture, l)}</strong>
              <span class="subtle" style="font-weight:700">${tL(st.when, l)}${st.repeat ? ` · ${tL(st.repeat, l)}` : ''}</span>
            </div>
            <p class="translation" style="margin:0 0 8px">${tL(st.how, l)}</p>
            ${
              st.arabic
                ? `
              <div style="background:rgba(255,255,255,0.78);border:1px solid var(--line);border-radius:14px;padding:10px 12px">
                <div class="ar-s" style="font-size:21px;margin:2px 0 4px">${st.arabic}</div>
                ${st.tr ? `<div class="translit" style="margin:2px 0 6px">${st.tr}</div>` : ''}
                ${st.meaning ? `<div style="font-size:12.5px;line-height:1.55;color:#4a4044">${tL(st.meaning, l)}</div>` : ''}
                <div id="wsSalahAudio${st.step}"></div>
              </div>
            `
                : ''
            }
          </div>
        `
        ).join('')}

        <div class="card sage">
          <strong style="font-size:14.5px;color:#2f593e">🧭 ${tL({
            en: 'How 2, 3 & 4 Raka‘at Prayers Differ (Simple Summary)',
            ro: '2, 3 aur 4 Rak‘at Wali Namaz Ka Farq (Aasan Khulasa)',
            hi: '2, 3 aur 4 Rakat Namaz Kaise Padhein (Simple Summary)',
            ar: 'الفرق بين الصلاة الثنائية والثلاثية والرباعية',
            ur: '۲، ۳ اور ۴ رکعت نماز کا آسان خلاصہ'
          }, l)}</strong>
          <ul style="padding-left:18px;margin:8px 0 0;font-size:13px;line-height:1.7">
            <li><b>2 Raka‘at (e.g., Fajr / Sunnah):</b> Follow Steps 1–7, then continue Step 8 (Durood + Dua + Salam) right after At-Tahiyyat in the 2nd raka‘at.</li>
            <li><b>3 Raka‘at (e.g., Maghrib Fard):</b> Stop after At-Tahiyyat in Raka‘at 2, stand up saying “Allahu Akbar”, pray Raka‘at 3 (Fatihah only + Ruku + 2 Sajdahs), then do final sitting (Step 8) + Salam.</li>
            <li><b>4 Raka‘at (e.g., Dhuhr, Asr, Isha Fard):</b> Stop after At-Tahiyyat in Raka‘at 2, stand up for Raka‘at 3 &amp; 4 (Fatihah only in Fard + Ruku + 2 Sajdahs), then after Raka‘at 4 do final sitting (Step 8) + Salam.</li>
          </ul>
        </div>
      `;
    } else if (activeSubTab === 'rakaat') {
      const rows = [
        { name: 'Fajr', pre: '2 Sunnah', fard: '2 Fard', post: '—', total: '4 Raka‘at' },
        { name: 'Dhuhr', pre: '4 Sunnah', fard: '4 Fard', post: '2 Sunnah · 2 Nafl', total: '12 (or 10)' },
        { name: 'Asr', pre: '(4 Sunnah opt.)', fard: '4 Fard', post: '—', total: '4 Fard (+4)' },
        { name: 'Maghrib', pre: '—', fard: '3 Fard', post: '2 Sunnah · 2 Nafl', total: '7 (or 5)' },
        { name: 'Isha', pre: '(4 Sunnah opt.)', fard: '4 Fard', post: '2 Sunnah · 3 Witr · 2 Nafl', total: '9–17' },
        { name: 'Jummah (Fri)', pre: '4 Sunnah', fard: '2 Fard (w/ Imam)', post: '4 + 2 Sunnah', total: '14 (Women at home pray 4 Dhuhr)' }
      ];
      bodyHtml = `
        <div class="card lav">
          <strong style="font-size:14.5px;color:#4a3f59">📊 ${tL({
            en: 'Daily 5 Salah & Jummah Raka‘at Breakdown',
            ro: 'Pancho Namazon aur Jumma ki Rak‘at ka Chart',
            hi: '5 Waqt Namaz aur Jummah ki Rakat Chart',
            ar: 'جدول ركعات الصلوات الخمس والجمعة',
            ur: 'پانچوں نمازوں اور جمعہ کی رکعات کا چارٹ'
          }, l)}</strong>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
            ${rows
              .map(
                (r) => `
              <div style="background:var(--white);border:1px solid var(--line);border-radius:14px;padding:10px 12px">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <strong style="font-size:14px;color:var(--ink)">${r.name}</strong>
                  <span class="subtle" style="font-weight:700;color:#4c6857">${r.total}</span>
                </div>
                <div class="subtle" style="margin-top:4px;font-size:12px;color:#4f4549;line-height:1.5">
                  Before: <b>${r.pre}</b> · Fard: <b>${r.fard}</b> · After: <b>${r.post}</b>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card gold">
          <strong style="font-size:14.5px;color:#5c4529">🤲 Dua al-Istikhara (Seeking Allah’s Guidance)</strong>
          <p class="translation" style="margin:6px 0 8px">
            ${tL({
              en: 'Pray 2 voluntary (Nafl) raka‘at, praise Allah, send Durood upon the Prophet ﷺ, then recite this dua and ask Allah clearly for what is best in your matter.',
              ro: '2 rak‘at Nafl namaz padh kar Allah ki hamd aur Durood padhein, phir yeh dua padh kar apni haajat/masle mein khair maangein.',
              hi: '2 rakat Nafl padh kar Allah ki tareef aur Durood padhein, phir yeh dua padh kar Allah se sahi faisla maangein.',
              ar: 'صلِّ ركعتين نافلة من غير الفريضة ثم ادعُ بهذا الدعاء واذكر حاجتك.',
              ur: '۲ رکعت نفل پڑھ کر اللہ کی حمد و درود پڑھیں، پھر یہ دعا پڑھ کر اپنے معاملے میں خیر مانگیں۔'
            }, l)}
          </p>
          <div class="ar-s" style="font-size:21px;margin:6px 0">${QUICK_IBADAH_GUIDE.istikharaAr}</div>
          <div class="translit">${QUICK_IBADAH_GUIDE.istikharaTr}</div>
          <p class="translation">${tL(QUICK_IBADAH_GUIDE.istikharaM, l)}</p>
          <div id="wsIstikharaAudio"></div>
        </div>
      `;
    } else {
      const rawTayam = (QUICK_IBADAH_GUIDE.tayammumSteps as any)[l] || QUICK_IBADAH_GUIDE.tayammumSteps.en;
      const rawGhusl = (QUICK_IBADAH_GUIDE.ghuslSteps as any)[l] || QUICK_IBADAH_GUIDE.ghuslSteps.en;

      bodyHtml = `
        <div class="card gold">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
            <strong style="color:#785a2b;font-size:14.5px">🏜️ Tayammum (Dry Ablution Without Water)</strong>
            <span class="subtle">Qur’an 5:6 · Bukhari 338</span>
          </div>
          <ol style="padding-left:18px;margin:0;font-size:13px;line-height:1.7;color:#3c3539">
            ${(rawTayam as string[]).map((step) => `<li style="margin-bottom:6px">${step}</li>`).join('')}
          </ol>
        </div>

        <div class="card lav">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
            <strong style="color:#524566;font-size:14.5px">🚿 Ghusl (Full Ritual Bath)</strong>
            <span class="subtle">Purification After Menses / Janabah</span>
          </div>
          <ul style="padding-left:18px;margin:0;font-size:13px;line-height:1.7;color:#3c3539">
            ${(rawGhusl as string[]).map((step) => `<li style="margin-bottom:6px">${step}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    const tabsHtml = (['wudu', 'salah', 'rakaat', 'tayam'] as GuideSection[])
      .map(
        (key) => `
        <button type="button" class="tab ${activeSubTab === key ? 'active' : ''}" data-ws-tab="${key}" style="min-height:40px;white-space:nowrap">
          ${tL(tabLabels[key], l)}
        </button>
      `
      )
      .join('');

    box.innerHTML = `
      <div class="tabs" style="flex-wrap:wrap;gap:5px;margin-bottom:14px" role="tablist" aria-label="Wudu and Salah sections">
        ${tabsHtml}
      </div>
      <div>${bodyHtml}</div>
    `;

    box.querySelectorAll('[data-ws-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = ((btn as HTMLElement).dataset.wsTab || 'wudu') as GuideSection;
        if (next !== activeSubTab) {
          activeSubTab = next;
          renderWuduSalahPage();
        }
      });
    });

    if (activeSubTab === 'wudu') {
      wireAudioBar(
        document.getElementById('wsWuduDuaAudio'),
        'ws-wudu-dua',
        { arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ' }
      );
    } else if (activeSubTab === 'salah') {
      SALAH_STEPS.forEach((st) => {
        if (st.arabic) {
          wireAudioBar(document.getElementById(`wsSalahAudio${st.step}`), `ws-salah-${st.step}`, { arabic: st.arabic });
        }
      });
    } else if (activeSubTab === 'rakaat') {
      wireAudioBar(document.getElementById('wsIstikharaAudio'), 'ws-istikhara', { arabic: QUICK_IBADAH_GUIDE.istikharaAr });
    }
  }

  function openSection(sec: GuideSection) {
    activeSubTab = sec;
    renderWuduSalahPage();
  }

  return {
    renderWuduSalahPage,
    openSection
  };
}

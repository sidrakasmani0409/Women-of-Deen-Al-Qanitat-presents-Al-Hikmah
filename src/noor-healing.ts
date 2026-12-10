import type { Lang, LStr } from './noor-i18n';

export interface HealingItem {
  title: LStr;
  body: LStr;
  ref: string;
}

export const ISLAMIC_PSYCH_CARDS: HealingItem[] = [
  {
    title: {
      en: 'Feeling Anxious or Depressed Does NOT Mean Weak Iman',
      hi: 'Udaasi ya Ghabrahat Kamzor Iman ki Nishani Nahi Hai',
      ar: 'القلق والحزن لا يعنيان ضعف الإيمان',
      ur: 'اضطراب یا اداسی کمزور ایمان کی علامت نہیں'
    },
    body: {
      en: 'Even Allah’s noblest Prophets felt deep grief and overwhelm: Prophet Ya‘qub (AS) wept in sorrow over Yusuf (AS) until his eyes turned white while remaining deeply faithful (Qur’an 12:84–86). Prophet Yunus (AS) felt crushed in darkness and called out “La ilaha illa Anta” (21:87). Pain is human — your tears are heard by Al-Latif, the Most Gentle.',
      hi: 'Allah ke sabse nek Nabiyon par bhi gehra gham aaya: Yaqub (AS) apne bete ki judaai mein itna roye ki aankhon ki roshni chali gayi, phir bhi unka iman mazboot tha (12:84-86). Yunus (AS) ne ghabrahat ke andhere mein Allah ko pukara (21:87). Dard aur thakan insani fitrat hai — Al-Latif aapke har aansoo ko sunta hai.',
      ar: 'مرّ أنبياء الله بأشد لحظات الحزن والضيق؛ فبكى يعقوب عليه السلام حتى ابيضت عيناه مع كمال صبره وإيمانه (يوسف ٨٤-٨٦)، ونادى يونس في الظلمات (الأنبياء ٨٧). الألم النفسي تجربة إنسانية والله اللطيف يسمعكِ.',
      ur: 'اللہ کے جلیل القدر انبیاءؑ پر بھی گہرا غم آیا: حضرت یعقوبؑ بیٹے کی جدائی میں روتے رہے یہاں تک کہ آنکھیں سفید ہو گئیں مگر ایمان کامل رہا (۱۲:۸۴-۸۶)۔ حضرت یونسؑ نے تاریکی میں اللہ کو پکارا (۲۱:۸۷)۔ تکلیف انسانی فطرت ہے اور اللہ اللطیف آپ کے ہر آنسو کو جانتا ہے۔'
    },
    ref: 'Qur’an 12:84–86 · 21:87 · Surah Ad-Duha 93:1–11'
  },
  {
    title: {
      en: 'Your Lord Has Neither Forsaken You Nor Is He Displeased',
      hi: 'Aapke Rab ne Na Aapko Chhoda Hai, Na Woh Aapse Naaraaz Hai',
      ar: 'ما ودّعكِ ربكِ وما قلى',
      ur: 'تمہارے رب نے نہ تمہیں چھوڑا ہے اور نہ وہ ناراض ہے'
    },
    body: {
      en: 'During a quiet pause in revelation when the Prophet ﷺ felt deeply distressed, Allah revealed Surah Ad-Duha: “Your Lord has not left you, nor has He hated you. And surely what comes after will be better for you than what came before.” (Qur’an 93:3–5). Darkness and quiet seasons are never abandonment — Allah is preparing your healing and relief.',
      hi: 'Jab wahi kuch din ruki aur Nabi ﷺ ghamgeen hue, to Allah ne Surah Ad-Duha nazil farmai: “Tere Rab ne na tujhe chhoda hai, na woh naaraaz hua hai, aur aane wala kal pehle se behtar hoga.” (93:3-5). Mushkil aur khamoshi ka daur hamesha ke liye nahi hota.',
      ar: 'عندما اشتد الحزن على النبي ﷺ أنزل الله سورة الضحى مواساةً لقلبه: ﴿مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى ۝ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ﴾. فترات الضيق ليست خذلانًا بل تمهيد للفرج.',
      ur: 'جب وحی میں وقفے سے نبی ﷺ غمگین ہوئے تو اللہ نے سورۃ الضحیٰ نازل فرمائی: «تمہارے رب نے نہ تمہیں چھوڑا اور نہ وہ بیزار ہوا، اور یقیناً آنے والا وقت پہلے سے بہتر ہوگا» (۹۳:۳-۵)۔'
    },
    ref: 'Qur’an 93:3–5 · 94:5–6'
  },
  {
    title: {
      en: 'Seeking Therapy, Medicine & Community Care Is Prophetic Sunnah',
      hi: 'Ilaj, Counselling aur Madad Maangna Sunnat Hai',
      ar: 'طلب العلاج النفسي والدوائي من السنة النبوية',
      ur: 'علاج، کونسلنگ اور مدد لینا سنتِ نبوی ﷺ ہے'
    },
    body: {
      en: 'The Prophet ﷺ taught: “Seek medical treatment, O servants of Allah, for Allah has not sent down a disease without sending down its cure.” (Sahih Muslim 2204; Abu Dawud 3855). And to a worried companion: “Tie your camel first, then put your trust in Allah.” (Tirmidhi 2517). Real Tawakkul pairs Dua and Dhikr with counselling, medical care, rest, and letting loved ones support you.',
      hi: 'Nabi ﷺ ne farmaya: “Ae Allah ke bandon, ilaj karwaya karo, kyunki Allah ne koi bimari aisi nahi utari jiski dawa na utari ho.” (Muslim 2204). Aur sikhaya: pehle oont baandho phir Allah par tawakkal karo (Tirmidhi 2517). Sachcha Tawakkal yeh hai ki aap Dua ke saath doctor, therapy aur apno ki madad bhi lein.',
      ar: 'قال النبي ﷺ: «تداووا عباد الله، فإن الله لم يضع داءً إلا وضع له شفاءً» (مسلم ٢٢٠٤)، وقال: «اعقلها وتوكل» (الترمذي ٢٥١٧). التوكل الصادق يجمع بين الدعاء والأخذ بأسباب العلاج والدعم النفسي.',
      ur: 'نبی ﷺ نے فرمایا: «اے اللہ کے بندو! علاج کرایا کرو کیونکہ اللہ نے کوئی بیماری ایسی نہیں اتاری جس کی شفا نہ رکھی ہو» (مسلم ۲۲۰۴)، اور فرمایا: «پہلے اونٹ باندھو پھر توکل کرو» (ترمذی ۲۵۱۷)۔ دعا کے ساتھ علاج اور مشورہ لینا عین سنت ہے۔'
    },
    ref: 'Sahih Muslim 2204 · Sunan Abi Dawud 3855 · Tirmidhi 2517'
  }
];

export interface HealingActivity {
  title: LStr;
  desc: LStr;
  steps: LStr[];
}

export const ANXIETY_DEPRESSION_ACTIVITIES: HealingActivity[] = [
  {
    title: {
      en: '1. The 4-4-6 Prophetic Grounding & Breath Reset',
      hi: '1. 4-4-6 Saans aur Grounding Exercise',
      ar: '١. تقنية التنفس والهدوء العميق',
      ur: '۱. سانس کی مشق اور گہرا سکون'
    },
    desc: {
      en: 'When panic or racing thoughts hit, reset your nervous system using slow rhythmic breathing combined with remembrance of Allah.',
      hi: 'Jab ghabrahat ya zyada sochein aayein, apne nervous system ko dheemi saans aur Zikr ke zariye pursuqoon karein.',
      ar: 'عند الشعور بالهلع أو تسارع دقات القلب، أعد ضبط جهازك العصبي بالتنفس العميق والذكر.',
      ur: 'گھبراہٹ یا اضطراب کے وقت گہری سانس اور ذکر کے ذریعے دل کو مطمئن کریں۔'
    },
    steps: [
      { en: 'Inhale gently through your nose for 4 seconds while thinking “SubhanAllah”.', hi: '4 second mein naak se saans lein (SubhanAllah sochte hue).', ar: 'خذ زفيرًا هادئًا لـ ٤ ثوانٍ مع ذكر سبحان الله.', ur: '۴ سیکنڈ تک ناک سے سانس لیں (سبحان اللہ سوچتے ہوئے)۔' },
      { en: 'Hold your breath softly for 4 seconds while thinking “Alhamdulillah”.', hi: '4 second saans rokein (Alhamdulillah sochte hue).', ar: 'احبس النفس لـ ٤ ثوانٍ مع ذكر الحمد لله.', ur: '۴ سیکنڈ سانس روکے رکھیں (الحمد للہ سوچتے ہوئے)۔' },
      { en: 'Exhale slowly through your mouth for 6 seconds while thinking “HasbunAllah”.', hi: '6 second mein mooh se ahista saans bahar nikalein (HasbunAllah sochte hue).', ar: 'أخرج الزفير ببطء لـ ٦ ثوانٍ مع ذكر حسبنا الله.', ur: '۶ سیکنڈ میں منہ سے آہستہ سانس باہر نکالیں (حسبنا اللہ سوچتے ہوئے)۔' }
    ]
  },
  {
    title: {
      en: '2. The 5-4-3-2-1 Sensory Grounding Technique',
      hi: '2. 5-4-3-2-1 Sensory Grounding Tariqa',
      ar: '٢. تقنية التركيز الحسي لتبديد القلق',
      ur: '۲. حسی توجہ اور پریشانی دور کرنے کی تکنیک'
    },
    desc: {
      en: 'Bring your soaring mind back to the present moment by noticing physical surroundings created by Allah.',
      hi: 'Apne dhyan ko current moment mein laane ke liye Allah ki banayi 5 cheezein dekhein.',
      ar: 'أعد عقلك إلى اللحظة الحاضرة بملاحظة ما حولك.',
      ur: 'اپنے ذہن کو موجودہ لمحے میں لانے کے لیے اپنے اردگرد کی چیزوں پر توجہ دیں۔'
    },
    steps: [
      { en: 'Name 5 things you can see around you (e.g. a plant, the sky, a Quran).', hi: '5 cheezein dekhein jo aapko nazar aa rahi hain.', ar: 'سمّ ٥ أشياء ترها حولك.', ur: '۵ چیزیں دیکھیں جو آپ کو نظر آرہی ہیں۔' },
      { en: 'Touch 4 things you can feel (e.g. soft clothes, warm water, prayer mat).', hi: '4 cheezein chhuyein jinka ehsas ho raha ho.', ar: 'المس ٤ أشياء تشعر بملمسها.', ur: '۴ چیزیں چھوئیں جن کا آپ کو لمس محسوس ہو۔' },
      { en: 'Identify 3 sounds you can hear (e.g. birds chirping, gentle recitation, clock).', hi: '3 aawazein sunein jo aapko sunai de rahi hon.', ar: 'اسمع ٣ أصوات محيطة بك.', ur: '۳ آوازیں سنیں جو آپ کے آس پاس ہوں۔' },
      { en: 'Notice 2 things you can smell (e.g. attar, tea, fresh air).', hi: '2 khushboo ya mehak mehsoos karein.', ar: 'شمّ رائحتين طيبتين.', ur: '۲ خوشبوئیں یا مہک محسوس کریں۔' },
      { en: 'Taste 1 thing (e.g. a sip of water or dates).', hi: '1 cheez ka zaika mehsoos karein (jaise paani ya khajoor).', ar: 'تذوق شيئًا واحدًا (كالماء أو التمر).', ur: '۱ چیز کا ذائقہ محسوس کریں (جیسے پانی کا گھونٹ)۔' }
    ]
  },
  {
    title: {
      en: '3. Gentle Movement, Sunlight & Hydration',
      hi: '3. Halki Walk, Dhoop aur Paani ka Istemaal',
      ar: '٣. الحركة الخفيفة وشرب الماء والهواء الطلق',
      ur: '۳. ہلکی چہل قدمی، تازہ ہوا اور پانی کا استعمال'
    },
    desc: {
      en: 'Depression often makes us withdraw. Physical micro-steps release natural endorphins and ease heaviness.',
      hi: 'Udaasi mein aamtaur par insaan akela rehne lagta hai. Halki walk aur paani peene se dimag fresh hota hai.',
      ar: 'الاكتئاب يدفعنا للعزلة، لكن الخطوات الجسدية البسيطة تساعد في تخفيف العبء النفسي.',
      ur: 'اوداسی یا کمزوری کے وقت ہلکی چہل قدمی اور تازہ پانی دماغ اور جسم کو تقویت دیتا ہے۔'
    },
    steps: [
      { en: 'Step outside for 10 minutes of morning sunlight and fresh air.', hi: 'Subah ki dhoop mein 10 minute ke liye baahar chalein.', ar: 'امشِ لمدة ١٠ دقائق في ضوء الشمس الصباحي.', ur: 'صبح کی ہلکی دھوپ اور تازہ ہوا میں ۱۰ منٹ چہل قدمی کریں۔' },
      { en: 'Drink a full glass of cold water mindfully, reciting Bismillah.', hi: 'Bismillah padh kar ek glass thanda paani piyein.', ar: 'اشرب كوبًا من الماء البارد بوعي مع البسملة.', ur: 'بسم الله پڑھ کر ایک گلاس پانی سکون سے پییں۔' },
      { en: 'Do 5 minutes of gentle stretching or a short walk around your home.', hi: 'Ghar ke andar ya baahar 5 minute halki stretching karein.', ar: 'قم ببعض التمدد الخفيف لمدة ٥ دقائق.', ur: 'گھر کے اندر یا باہر ۵ منٹ ہلکی ورزش یا چہل قدمی کریں۔' }
    ]
  },
  {
    title: {
      en: '4. Journaling Your Worries & Gratitude',
      hi: '4. Apni Fiqrein aur Shukr Diary mein Likhein',
      ar: '٤. كتابة الهموم ومذكرة الشكر والامتنان',
      ur: '۴. اپنے خیالات اور شکر گزاری کو ڈائری میں لکھیں'
    },
    desc: {
      en: 'Externalizing looping thoughts onto paper removes their overwhelming grip on your heart.',
      hi: 'Apne dil ki baat ya gham ko kaghaz par likhne se dil ka bojh halka ho jata hai.',
      ar: 'تفريغ الأفكار المزعجة على الورق يقلل من تأثيرها الثقيل على قلبك.',
      ur: 'پریشان کن خیالات کو کاغذ پر لکھنے سے دل کا بوجھ بہت حد تک ہلکا ہو جاتا ہے۔'
    },
    steps: [
      { en: 'Write down everything making you anxious without judgment.', hi: 'Jo bhi pareshani hai use be-khof likh daalein.', ar: 'اكتب كل ما يزعجك دون لوم لنفسك.', ur: 'جو بھی پریشانی یا وسوسہ ہو اسے کاغذ پر اتار لیں۔' },
      { en: 'Write 3 small blessings you experienced today (Alhamdulillah).', hi: 'Aaj ki 3 choti neematein likhein jin par aap Alhamdulillah kahein.', ar: 'اذكر ٣ نُعم بسيطة حظيت بها اليوم.', ur: 'آج کی ۳ چھوٹی نعمتیں لکھیں جن پر آپ کا دل شکر گزار ہو۔' },
      { en: 'Conclude by handing your worries over to Allah through sincere Dua.', hi: 'Aakhir mein apni sabhi fikar Allah ke hawale karke dua maang lein.', ar: 'اختم بالتوكل على الله ودعائه بصدق.', ur: 'آخر میں اپنی تمام مشکلات اللہ کے سپرد کر کے دعا مانگ لیں۔' }
    ]
  }
];

export const HEALING_RUQYAH_DUAS = [
  {
    title: {
      en: 'Dua for Relief from Anxiety, Grief & Overwhelm',
      hi: 'Ghabrahat, Tension aur Gham se Sukoon ki Dua',
      ar: 'دعاء الكرب والهم والحزن',
      ur: 'پریشانی، غم اور گھبراہٹ سے نجات کی دعا'
    },
    a: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    tr: 'Allahumma inni a‘udhu bika minal-hammi wal-hazan, wal-‘ajzi wal-kasal, wal-bukhli wal-jubn, wa dala‘id-dayni wa ghalabatir-rijal.',
    m: {
      en: 'O Allah, I seek refuge in You from anxiety and sorrow, from helplessness and laziness, from miserliness and cowardice, and from being overwhelmed by debt and the oppression of others.',
      hi: 'Ya Allah, main pareshani aur gham, be-basi aur susti, kanjoosi aur buzdili, aur qarz wa logon ke dabao se Teri panah maangti hoon.',
      ar: 'اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل، والبخل والجبن، وضلع الدين وغلبة الرجال.',
      ur: 'اے اللہ! میں تیری پناہ مانگتی ہوں غم و فکر سے، عاجزی اور سستی سے، بخل اور بزدلی سے، قرض کے بوجھ اور لوگوں کے غلبے سے۔'
    },
    ref: 'Sahih al-Bukhari 6369'
  },
  {
    title: {
      en: 'Calling Upon the Ever-Living When Heart Feels Heavy',
      hi: 'Jab Dil Bohat Bhari Lage — Madad aur Rahat ki Dua',
      ar: 'دعاء الاستغاثة برحمة الحي القيوم',
      ur: 'جب دل بوجھل ہو — رحمت و اصلاحِ حال کی دعا'
    },
    a: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    tr: 'Ya Hayyu Ya Qayyum bi-rahmatika astaghith, aslih li sha’ni kullahu, wa la takilni ila nafsi tarfata ‘ayn.',
    m: {
      en: 'O Ever-Living, O Sustainer of all, in Your mercy I seek relief! Rectify all of my affairs and do not leave me to myself even for the blink of an eye.',
      hi: 'Ae Hamesha Zinda aur Sabko Thaamne wale! Main Teri rehmat se madad maangti hoon; mere saare haalat durust farma de aur palak jhapkne bhar ko bhi mujhe mere nafs ke hawale na kar.',
      ar: 'يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.',
      ur: 'اے زندہ و قائم رہنے والے! تیری رحمت کے واسطے سے مدد مانگتی ہوں؛ میرے تمام معاملات سنوار دے اور پلک جھپکنے کے برابر بھی مجھے میرے نفس کے سپرد نہ فرما۔'
    },
    ref: 'Sunan al-Kubra (An-Nasa’i 10330); Mustadrak al-Hakim'
  },
  {
    title: {
      en: 'Prophetic Ruqyah for Illness, Pain & Inner Peace',
      hi: 'Shifa aur Dil-o-Jism ki Hifazat ki Masnoon Ruqyah',
      ar: 'الرقية النبوية للشفاء والسكينة',
      ur: 'شفا اور قلبی و جسمانی سکون کے لیے مسنون رقیہ'
    },
    a: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    tr: 'Allahumma Rabban-nas adhhibil-bas, ishfi wa Antash-Shafi, la shifa’a illa shifa’uk, shifa’an la yughadiru saqama.',
    m: {
      en: 'O Allah, Lord of mankind, remove the affliction and heal, for You are the Healer. There is no healing except Your healing—a healing that leaves no trace of illness behind.',
      hi: 'Ya Allah, insanon ke Rab, is takleef ko door farma aur shifa de, Tu hi shifa dene wala hai; Teri shifa ke siwa koi shifa nahi—aisi shifa jo koi bimari baqi na chhode.',
      ar: 'اللهم رب الناس أذهب البأس، اشفِ وأنت الشافي، لا شفاء إلا شفاؤك، شفاءً لا يغادر سقمًا.',
      ur: 'اے اللہ، انسانوں کے رب! تکلیف دور فرما اور شفا عطا فرما، تو ہی شفا دینے والا ہے؛ تیری شفا کے سوا کوئی شفا نہیں، ایسی شفا جو کوئی بیماری باقی نہ چھوڑے۔'
    },
    ref: 'Sahih al-Bukhari 5743 · Plus Al-Fatihah (Bukhari 5736) & Three Quls'
  },
  {
    title: {
      en: 'Protection Ruqyah from Harm & Fear',
      hi: 'Har Dar aur Shar se Hifazat ki Ruqyah',
      ar: 'التحصين بكلمات الله التامات',
      ur: 'ہر خوف اور نقصان سے حفاظت کی دعا'
    },
    a: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ ۝ بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ',
    tr: 'A‘udhu bi-kalimatillahit-tammati min sharri ma khalaq. Bismillahi arqika min kulli shay’in yu’dhik.',
    m: {
      en: 'I seek refuge in the perfect words of Allah from the evil of what He created. In the name of Allah I perform Ruqyah upon you from everything that harms you.',
      hi: 'Main Allah ke mukammal kalimaat ki panah maangti hoon har makhlooq ke shar se. Allah ke naam se har takleef dene wali cheez se hifazat ki dua karti hoon.',
      ar: 'أعوذ بكلمات الله التامات من شر ما خلق. بسم الله أرقيك من كل شيء يؤذيك.',
      ur: 'میں اللہ کے کامل کلمات کی پناہ مانگتی ہوں ہر مخلوق کے شر سے۔ اللہ کے نام سے ہر تکلیف دینے والی چیز سے دم کرتی ہوں۔'
    },
    ref: 'Sahih Muslim 2709 & 2186'
  }
];

export const MOTIVATION_REMINDERS: LStr[] = [
  {
    en: 'Take one small step today: Allah does not burden any soul beyond what it can bear (Qur’an 2:286). A two-minute prayer, a whispered Astaghfirullah, or simply getting out of bed with Bismillah is noticed by Him.',
    hi: 'Aaj bas ek chhota qadam uthayein: Allah kisi jaan par uski taaqat se zyada bojh nahi daalta (2:286). Do minute ki dua ya Bismillah keh kar uthna bhi Allah ke haan qeemti hai.',
    ar: 'ابدئي بخطوة صغيرة اليوم: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾. ركعتان هادئتان أو استغفار خفيف لهما شأن عظيم عند الله.',
    ur: 'آج صرف ایک چھوٹا قدم اٹھائیں: اللہ کسی جان پر اس کی طاقت سے زیادہ بوجھ نہیں ڈالتا (۲:۲۸۶)۔ ہلکا سا استغفار یا بسم اللہ کہہ کر اٹھنا بھی اللہ کے نزدیک قیمتی ہے۔'
  },
  {
    en: 'Slow progress is still progress: “The most beloved deeds to Allah are those done consistently, even if small.” (Sahih al-Bukhari 6464). Be gentle with yourself while healing.',
    hi: 'Aahista chalna bhi aage badhna hai: Allah ko woh amal sabse zyada pasand hai jo pabandi se ho chahe thoda ho (Bukhari 6464). Apne aap par narmi karein.',
    ar: 'الاستمرار اليسير أحب إلى الله: «أحب الأعمال إلى الله أدومها وإن قلّ». ترفّقي بنفسكِ في رحلة التعافي.',
    ur: 'آہستہ مگر مستقل قدم بھی کامیابی ہے: «اللہ کو سب سے پسندیدہ عمل وہ ہے جو پابندی سے ہو اگرچہ تھوڑا ہو» (بخاری ۶۴۶۴)۔'
  },
  {
    en: 'Your hidden struggles carry reward: “No fatigue, illness, sorrow, sadness, hurt, or distress befalls a believer—even a thorn prick—except that Allah expiates sins because of it.” (Sahih al-Bukhari 5641).',
    hi: 'Aapka chhupa hua dard bekaar nahi jata: Momin ko jo bhi thakan, gham, pareshani ya kaanta bhi chubhta hai, Allah uske badle gunah mita deta hai (Bukhari 5641).',
    ar: 'تعبكِ الخفي مأجور: «ما يصيب المسلم من نصب ولا وصب ولا هم ولا حزن... إلا كفّر الله بها من خطاياه» (البخاري ٥٦٤١).',
    ur: 'آپ کی پوشیدہ تکلیف رائیگاں نہیں جاتی: «مومن کو جو بھی تھکاوٹ، غم یا پریشانی پہنچتی ہے اللہ اس کے بدلے گناہ معاف فرما دیتا ہے» (بخاری ۵۶۴۱)۔'
  }
];

export interface TherapistContact {
  title: string;
  subtitle: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappHref: string;
  instagramHandle: string;
  instagramHref: string;
  address: string;
  mapsHref: string;
}

export const THERAPIST_SUPPORT: TherapistContact = {
  title: 'Tahoor Shamim Gubitra — Muslim Therapist (~Calmer House.Of.Peace)',
  subtitle: 'Faith-sensitive therapy & emotional support for everyone and families',
  phoneDisplay: '+91 70457 33915',
  phoneTel: 'tel:+917045733915',
  whatsappHref: 'https://wa.me/917045733915',
  instagramHandle: '@calmer.houseofpeace',
  instagramHref: 'https://www.instagram.com/calmer.houseofpeace/?utm_source=ig_web_button_share_sheet',
  address: 'Shop B-5, Diamond Sagar Apt, Near Markaz Restaurant, Jogeshwari West, Mumbai 400104',
  mapsHref: 'https://maps.google.com/?q=Shop+B-5+Diamond+Sagar+Apt+Near+Markaz+Restaurant+Jogeshwari+West+Mumbai+400104'
};

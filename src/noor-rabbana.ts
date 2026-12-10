import type { LStr } from './noor-i18n';

export type RabbanaCat = 'all' | 'forgiveness' | 'guidance' | 'family' | 'mercy' | 'protection';

export interface RabbanaDua {
  id: number;
  cat: Exclude<RabbanaCat, 'all'>;
  a: string;
  tr: string;
  m: LStr;
  ref: string;
}

export const RABBANA_40: RabbanaDua[] = [
  { id: 1, cat: 'mercy', a: 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ', tr: 'Rabbana taqabbal minna innaka Antas-Sami‘ul-‘Alim', m: { en: 'Our Lord, accept this from us; indeed You are the Hearing, the Knowing.', hi: 'Ae hamare Rab, humse yeh qabool farma; beshak Tu sab sunne aur jaanne wala hai.', ar: 'ربنا تقبل منا إنك أنت السميع العليم.', ur: 'اے ہمارے رب! ہم سے یہ قبول فرما، بے شک تو سب سننے اور جاننے والا ہے۔' }, ref: 'Qur’an 2:127' },
  { id: 2, cat: 'guidance', a: 'رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَا أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا', tr: 'Rabbana waj‘alna muslimayni laka wa min dhurriyyatina ummatan muslimatan laka wa arina manasikana wa tub ‘alayna', m: { en: 'Our Lord, make us Muslims in submission to You and from our descendants a Muslim nation, show us our rites, and accept our repentance.', hi: 'Ae hamare Rab, humein apna farmabardar bana aur hamari aulad se apni farmabardar ummat utha aur hamari taubah qabool farma.', ar: 'ربنا واجعلنا مسلمين لك ومن ذريتنا أمة مسلمة لك وأرنا مناسكنا وتب علينا.', ur: 'اے ہمارے رب! ہمیں اپنا فرمانبردار بنا اور ہماری اولاد سے فرمانبردار امت پیدا فرما اور ہماری توبہ قبول کر۔' }, ref: 'Qur’an 2:128' },
  { id: 3, cat: 'mercy', a: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', tr: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar', m: { en: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the Fire.', hi: 'Ae hamare Rab, humein dunya mein bhalai de, aakhirat mein bhalai de aur aag ke azaab se bacha.', ar: 'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار.', ur: 'اے ہمارے رب! ہمیں دنیا میں بھلائی دے اور آخرت میں بھی بھلائی دے اور دوزخ کے عذاب سے بچا۔' }, ref: 'Qur’an 2:201' },
  { id: 4, cat: 'protection', a: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ', tr: 'Rabbana afrigh ‘alayna sabran wa thabbit aqdamana wansurna ‘alal-qawmil-kafirin', m: { en: 'Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.', hi: 'Ae hamare Rab, hum par sabr daal de, hamare qadam jama de aur haq par madad farma.', ar: 'ربنا أفرغ علينا صبرًا وثبت أقدامنا وانصرنا على القوم الكافرين.', ur: 'اے ہمارے رب! ہم پر صبر کی بارش فرما، ہمارے قدم جما دے اور ہماری مدد فرما۔' }, ref: 'Qur’an 2:250' },
  { id: 5, cat: 'forgiveness', a: 'رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا', tr: 'Rabbana la tu’akhidhna in nasina aw akhta’na', m: { en: 'Our Lord, do not impose blame upon us if we forget or err.', hi: 'Ae hamare Rab, agar hum bhool jayein ya ghalti kar baithein to humari pakad na farmana.', ar: 'ربنا لا تؤاخذنا إن نسينا أو أخطأنا.', ur: 'اے ہمارے رب! اگر ہم بھول جائیں یا خطا کر بیٹھیں تو ہماری گرفت نہ فرما۔' }, ref: 'Qur’an 2:286' },
  { id: 6, cat: 'protection', a: 'رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا', tr: 'Rabbana wa la tahmil ‘alayna isran kama hamaltahu ‘alal-ladhina min qablina', m: { en: 'Our Lord, lay not upon us a burden like that which You laid upon those before us.', hi: 'Ae hamare Rab, hum par woh bhoj na daal jo humse pehle logon par daala gaya.', ar: 'ربنا ولا تحمل علينا إصرًا كما حملته على الذين من قبلنا.', ur: 'اے ہمارے رب! ہم پر وہ بھاری بوجھ نہ ڈال جو ہم سے پہلے لوگوں پر ڈالا گیا۔' }, ref: 'Qur’an 2:286' },
  { id: 7, cat: 'forgiveness', a: 'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا', tr: 'Rabbana wa la tuhammilna ma la taqata lana bih, wa‘fu ‘anna waghfir lana warhamna', m: { en: 'Our Lord, burden us not with what we have no ability to bear. Pardon us, forgive us, and have mercy upon us.', hi: 'Ae hamare Rab, hum par itna bojh na daal jo hum utha na sakein; humein maaf farma, bakhsh de aur reham kar.', ar: 'ربنا ولا تحملنا ما لا طاقة لنا به واعف عنا واغفر لنا وارحمنا.', ur: 'اے ہمارے رب! ہم پر ہماری طاقت سے زیادہ بوجھ نہ ڈال، ہمیں معاف کر، بخش دے اور رحم فرما۔' }, ref: 'Qur’an 2:286' },
  { id: 8, cat: 'guidance', a: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ', tr: 'Rabbana la tuzigh qulubana ba‘da idh hadaytana wa hab lana min ladunka rahmah', m: { en: 'Our Lord, let not our hearts deviate after You have guided us and grant us mercy from Yourself.', hi: 'Ae hamare Rab, hidayat ke baad hamare dilon ko na bhatka aur apni rehmat ata farma.', ar: 'ربنا لا تزغ قلوبنا بعد إذ هديتنا وهب لنا من لدنك رحمة.', ur: 'اے ہمارے رب! ہدایت کے بعد ہمارے دلوں کو نہ پھیر اور اپنے پاس سے رحمت عطا فرما۔' }, ref: 'Qur’an 3:8' },
  { id: 9, cat: 'guidance', a: 'رَبَّنَا إِنَّكَ جَامِعُ النَّاسِ لِيَوْمٍ لَّا رَيْبَ فِيهِ', tr: 'Rabbana innaka jami‘un-nasi li-yawmin la rayba fih', m: { en: 'Our Lord, surely You will gather the people for a Day about which there is no doubt.', hi: 'Ae hamare Rab, beshak Tu logon ko us din jama karega jismein koi shak nahi.', ar: 'ربنا إنك جامع الناس ليوم لا ريب فيه.', ur: 'اے ہمارے رب! بے شک تو لوگوں کو اس دن جمع کرنے والا ہے جس میں کوئی شک نہیں۔' }, ref: 'Qur’an 3:9' },
  { id: 10, cat: 'forgiveness', a: 'رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ', tr: 'Rabbana innana amanna faghfir lana dhunubana wa qina ‘adhaban-nar', m: { en: 'Our Lord, indeed we have believed, so forgive us our sins and protect us from the Fire.', hi: 'Ae hamare Rab, hum iman le aaye, hamare gunah bakhsh de aur humein jahannam se bacha.', ar: 'ربنا إننا آمنا فاغفر لنا ذنوبنا وقنا عذاب النار.', ur: 'اے ہمارے رب! ہم ایمان لے آئے، ہمارے گناہ بخش دے اور ہمیں آگ کے عذاب سے بچا۔' }, ref: 'Qur’an 3:16' },
  { id: 11, cat: 'guidance', a: 'رَبَّنَا آمَنَّا بِمَا أَنزَلْتَ وَاتَّبَعْنَا الرَّسُولَ فَاكْتُبْنَا مَعَ الشَّاهِدِينَ', tr: 'Rabbana amanna bima anzalta wattaba‘nar-Rasula faktubna ma‘ash-shahidin', m: { en: 'Our Lord, we have believed in what You revealed and followed the Messenger, so register us among the witnesses.', hi: 'Ae hamare Rab, jo Tune nazil kiya hum us par iman laaye aur Rasool ki pairwi ki, humein gawahon mein likh le.', ar: 'ربنا آمنا بما أنزلت واتبعنا الرسول فاكتبنا مع الشاهدين.', ur: 'اے ہمارے رب! جو تو نے نازل فرمایا ہم اس پر ایمان لائے اور رسول کی پیروی کی، پس ہمیں گواہوں میں لکھ لے۔' }, ref: 'Qur’an 3:53' },
  { id: 12, cat: 'forgiveness', a: 'رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ', tr: 'Rabbanaghfir lana dhunubana wa israfana fi amrina wa thabbit aqdamana wansurna ‘alal-qawmil-kafirin', m: { en: 'Our Lord, forgive us our sins and excesses in our affairs, plant firmly our feet, and give us victory.', hi: 'Ae hamare Rab, hamare gunah aur ziyadtiyan maaf kar, hamare qadam jama de aur madad farma.', ar: 'ربنا اغفر لنا ذنوبنا وإسرافنا في أمرنا وثبت أقدامنا وانصرنا.', ur: 'اے ہمارے رب! ہمارے گناہ اور ہماری زیادتیاں معاف فرما، ہمارے قدم جما دے اور ہماری مدد فرما۔' }, ref: 'Qur’an 3:147' },
  { id: 13, cat: 'protection', a: 'رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ', tr: 'Rabbana ma khalaqta hadha batilan subhanaka faqina ‘adhaban-nar', m: { en: 'Our Lord, You did not create this aimlessly; exalted are You; then protect us from the Fire.', hi: 'Ae hamare Rab, Tune yeh sab be-maqsad paida nahi kiya; Tu paak hai, humein aag ke azaab se bacha.', ar: 'ربنا ما خلقت هذا باطلًا سبحانك فقنا عذاب النار.', ur: 'اے ہمارے رب! تو نے یہ سب بیکار پیدا نہیں کیا، تو پاک ہے، ہمیں آگ کے عذاب سے بچا۔' }, ref: 'Qur’an 3:191' },
  { id: 14, cat: 'protection', a: 'رَبَّنَا إِنَّكَ مَن تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ ۖ وَمَا لِلظَّالِمِينَ مِنْ أَنصَارٍ', tr: 'Rabbana innaka man tudkhilin-nara faqad akhzaytah, wa ma lizzalimina min ansar', m: { en: 'Our Lord, indeed whoever You admit to the Fire—You have disgraced him, and for the wrongdoers there are no helpers.', hi: 'Ae hamare Rab, jise Tune aag mein dala use ruswa kiya, aur zalimon ka koi madadgar nahi.', ar: 'ربنا إنك من تدخل النار فقد أخزيته وما للظالمين من أنصار.', ur: 'اے ہمارے رب! جسے تو نے آگ میں داخل کیا اسے رسوا کر دیا، اور ظالموں کا کوئی مددگار نہیں۔' }, ref: 'Qur’an 3:192' },
  { id: 15, cat: 'forgiveness', a: 'رَّبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ', tr: 'Rabbana innana sami‘na munadiyan yunadi lil-imani an aminu bi-Rabbikum fa’amanna, Rabbana faghfir lana dhunubana wa kaffir ‘anna sayyi’atina wa tawaffana ma‘al-abrar', m: { en: 'Our Lord, we heard a caller calling to faith and believed. Forgive our sins, remove our misdeeds, and cause us to die with the righteous.', hi: 'Ae hamare Rab, humne iman ki pukar suni aur iman le aaye; hamare gunah maaf farma aur nekon ke saath maut de.', ar: 'ربنا إننا سمعنا مناديًا ينادي للإيمان فآمنا، فاغفر لنا ذنوبنا وكفّر عنا سيئاتنا وتوفنا مع الأبرار.', ur: 'اے ہمارے رب! ہم نے ایمان کے منادی کو سنا اور ایمان لائے، ہمارے گناہ بخش دے، برائیاں مٹا دے اور نیکوں کے ساتھ وفات عطا فرما۔' }, ref: 'Qur’an 3:193' },
  { id: 16, cat: 'mercy', a: 'رَبَّنَا وَآتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ ۗ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ', tr: 'Rabbana wa atina ma wa‘attana ‘ala rusulika wa la tukhzina yawmal-qiyamah', m: { en: 'Our Lord, grant us what You promised us through Your messengers and do not disgrace us on the Day of Resurrection.', hi: 'Ae hamare Rab, jo wada Tune apne rasoolon ke zariye kiya woh ata farma aur Qayamat ke din humein ruswa na kar.', ar: 'ربنا وآتنا ما وعدتنا على رسلك ولا تخزنا يوم القيامة.', ur: 'اے ہمارے رب! جو وعدہ تو نے اپنے رسولوں کے ذریعے فرمایا وہ ہمیں عطا کر اور قیامت کے دن ہمیں رسوا نہ فرما۔' }, ref: 'Qur’an 3:194' },
  { id: 17, cat: 'guidance', a: 'رَبَّنَا آمَنَّا فَاكْتُبْنَا مَعَ الشَّاهِدِينَ', tr: 'Rabbana amanna faktubna ma‘ash-shahidin', m: { en: 'Our Lord, we have believed, so register us among the witnesses.', hi: 'Ae hamare Rab, hum iman laye, pas humein gawahi dene walon mein likh le.', ar: 'ربنا آمنا فاكتبنا مع الشاهدين.', ur: 'اے ہمارے رب! ہم ایمان لے آئے پس ہمیں گواہوں کے ساتھ لکھ لے۔' }, ref: 'Qur’an 5:83' },
  { id: 18, cat: 'mercy', a: 'رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَآخِرِنَا وَآيَةً مِّنكَ ۖ وَارْزُقْنَا وَأَنتَ خَيْرُ الرَّازِقِينَ', tr: 'Rabbana anzil ‘alayna ma’idatan minas-sama’i... warzuqna wa Anta khayrur-raziqin', m: { en: 'Our Lord, send down to us a table spread from heaven... and provide for us, for You are the best of providers.', hi: 'Ae hamare Rab, humein rizq ata farma, beshak Tu sabse behtareen rizq dene wala hai.', ar: 'ربنا أنزل علينا مائدة من السماء... وارزقنا وأنت خير الرازقين.', ur: 'اے ہمارے رب! ہمیں رزق عطا فرما اور تو سب سے بہتر رزق دینے والا ہے۔' }, ref: 'Qur’an 5:114' },
  { id: 19, cat: 'forgiveness', a: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ', tr: 'Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin', m: { en: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.', hi: 'Ae hamare Rab, humne apni jaanon par zulm kiya, agar Tu humein maaf na kare aur reham na kare to hum khasare mein honge.', ar: 'ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين.', ur: 'اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اگر تو ہمیں معاف نہ کرے اور رحم نہ فرمائے تو ہم خسارہ پانے والوں میں ہو جائیں گے۔' }, ref: 'Qur’an 7:23' },
  { id: 20, cat: 'protection', a: 'رَبَّنَا لَا تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ', tr: 'Rabbana la taj‘alna ma‘al-qawmiz-zalimin', m: { en: 'Our Lord, do not place us with the wrongdoing people.', hi: 'Ae hamare Rab, humein zalimon ke saath shamil na farma.', ar: 'ربنا لا تجعلنا مع القوم الظالمين.', ur: 'اے ہمارے رب! ہمیں ظالم لوگوں کے ساتھ شامل نہ فرما۔' }, ref: 'Qur’an 7:47' },
  { id: 21, cat: 'guidance', a: 'رَبَّنَا افْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِالْحَقِّ وَأَنتَ خَيْرُ الْفَاتِحِينَ', tr: 'Rabbanaf-tah baynana wa bayna qawmina bil-haqqi wa Anta khayrul-fatihin', m: { en: 'Our Lord, decide between us and our people in truth, and You are the best of those who give decision.', hi: 'Ae hamare Rab, hamare aur hamari qaum ke darmiyan haq ke saath faisla farma, Tu sabse behtareen faisla karne wala hai.', ar: 'ربنا افتح بيننا وبين قومنا بالحق وأنت خير الفاتحين.', ur: 'اے ہمارے رب! ہمارے اور ہماری قوم کے درمیان حق کے ساتھ فیصلہ فرما، تو سب سے بہتر فیصلہ کرنے والا ہے۔' }, ref: 'Qur’an 7:89' },
  { id: 22, cat: 'protection', a: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ', tr: 'Rabbana afrigh ‘alayna sabran wa tawaffana muslimin', m: { en: 'Our Lord, pour upon us patience and let us die as Muslims in submission to You.', hi: 'Ae hamare Rab, hum par sabr ata farma aur humein Islam ki haalat mein maut de.', ar: 'ربنا أفرغ علينا صبرًا وتوفنا مسلمين.', ur: 'اے ہمارے رب! ہم پر صبر نازل فرما اور ہمیں اسلام کی حالت میں وفات عطا کر۔' }, ref: 'Qur’an 7:126' },
  { id: 23, cat: 'protection', a: 'رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ ۝ وَنَجِّنَا بِرَحْمَتِكَ مِنَ الْقَوْمِ الْكَافِرِينَ', tr: 'Rabbana la taj‘alna fitnatan lil-qawmiz-zalimin, wa najjina bi-rahmatika minal-qawmil-kafirin', m: { en: 'Our Lord, make us not a trial for the wrongdoing people, and save us by Your mercy from those who disbelieve.', hi: 'Ae hamare Rab, humein zalimon ke liye aazmaish na bana aur apni rehmat se humein nijaat de.', ar: 'ربنا لا تجعلنا فتنة للقوم الظالمين ونجنا برحمتك من القوم الكافرين.', ur: 'اے ہمارے رب! ہمیں ظالم لوگوں کے لیے آزمائش نہ بنا اور اپنی رحمت سے نجات عطا فرما۔' }, ref: 'Qur’an 10:85–86' },
  { id: 24, cat: 'guidance', a: 'رَبَّنَا إِنَّكَ تَعْلَمُ مَا نُخْفِي وَمَا نُعْلِنُ ۗ وَمَا يَخْفَىٰ عَلَى اللَّهِ مِن شَيْءٍ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ', tr: 'Rabbana innaka ta‘lamu ma nukhfi wa ma nu‘lin', m: { en: 'Our Lord, indeed You know what we conceal and what we declare, and nothing is hidden from Allah.', hi: 'Ae hamare Rab, Tu woh sab jaanta hai jo hum chhupate hain aur jo zahir karte hain.', ar: 'ربنا إنك تعلم ما نخفي وما نعلن وما يخفى على الله من شيء.', ur: 'اے ہمارے رب! تو جانتا ہے جو ہم چھپاتے ہیں اور جو ظاہر کرتے ہیں، اور اللہ سے کوئی چیز مخفی نہیں۔' }, ref: 'Qur’an 14:38' },
  { id: 25, cat: 'family', a: 'رَبَّنَا وَتَقَبَّلْ دُعَاءِ', tr: 'Rabbana wa taqabbal du‘a’', m: { en: 'Our Lord, and accept my supplication.', hi: 'Ae hamare Rab, meri dua qubool farma.', ar: 'ربنا وتقبل دعاء.', ur: 'اے ہمارے رب! میری دعا قبول فرما۔' }, ref: 'Qur’an 14:40' },
  { id: 26, cat: 'family', a: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ', tr: 'Rabbanaghfir li wa li-walidayya wa lil-mu’minina yawma yaqumul-hisab', m: { en: 'Our Lord, forgive me and my parents and the believers the Day the account is established.', hi: 'Ae hamare Rab, hisab ke din mujhe, mere walidain ko aur tamam mominon ko bakhsh de.', ar: 'ربنا اغفر لي ولوالدي وللمؤمنين يوم يقوم الحساب.', ur: 'اے ہمارے رب! حساب قائم ہونے کے دن مجھے، میرے والدین کو اور تمام مومنوں کو بخش دے۔' }, ref: 'Qur’an 14:41' },
  { id: 27, cat: 'mercy', a: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا', tr: 'Rabbana atina min ladunka rahmatan wa hayyi’ lana min amrina rashada', m: { en: 'Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.', hi: 'Ae hamare Rab, humein apni khaas rehmat de aur hamare kaam mein bhalai aur seedha raasta aasan farma.', ar: 'ربنا آتنا من لدنك رحمة وهيئ لنا من أمرنا رشدًا.', ur: 'اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے معاملے میں بھلائی و ہدایت کے اسباب مہیا فرما۔' }, ref: 'Qur’an 18:10' },
  { id: 28, cat: 'protection', a: 'رَبَّنَا إِنَّنَا نَخَافُ أَن يَفْرُطَ عَلَيْنَا أَوْ أَن يَطْغَىٰ', tr: 'Rabbana innana nakhafu an yafruta ‘alayna aw an yatgha', m: { en: 'Our Lord, indeed we are afraid that he will hasten punishment against us or transgress.', hi: 'Ae hamare Rab, humein dar hai ki woh hum par zyadti ya sarkashi na kare (Musa aur Harun AS ki dua).', ar: 'ربنا إننا نخاف أن يفرط علينا أو أن يطغى.', ur: 'اے ہمارے رب! ہمیں خوف ہے کہ وہ ہم پر زیادتی یا سرکشی نہ کرے۔' }, ref: 'Qur’an 20:45' },
  { id: 29, cat: 'forgiveness', a: 'رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ', tr: 'Rabbana amanna faghfir lana warhamna wa Anta khayrur-rahimin', m: { en: 'Our Lord, we have believed, so forgive us and have mercy upon us, and You are the best of the merciful.', hi: 'Ae hamare Rab, hum iman laye, humein bakhsh de aur reham farma, Tu sabse behtar reham karne wala hai.', ar: 'ربنا آمنا فاغفر لنا وارحمنا وأنت خير الراحمين.', ur: 'اے ہمارے رب! ہم ایمان لے آئے پس ہمیں بخش دے اور رحم فرما اور تو سب سے بہتر رحم فرمانے والا ہے۔' }, ref: 'Qur’an 23:109' },
  { id: 30, cat: 'protection', a: 'رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا', tr: 'Rabbanas-rif ‘anna ‘adhaba jahannama inna ‘adhabaha kana gharama', m: { en: 'Our Lord, avert from us the punishment of Hell; indeed its punishment is ever adhering.', hi: 'Ae hamare Rab, humse jahannam ka azaab door farma, beshak uska azaab chipak jane wala hai.', ar: 'ربنا اصرف عنا عذاب جهنم إن عذابها كان غرامًا.', ur: 'اے ہمارے رب! ہم سے جہنم کا عذاب دور فرما، بے شک اس کا عذاب بڑا سخت اور چمٹنے والا ہے۔' }, ref: 'Qur’an 25:65' },
  { id: 31, cat: 'family', a: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا', tr: 'Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yunin waj‘alna lil-muttaqina imama', m: { en: 'Our Lord, grant us from among our wives/spouses and offspring comfort to our eyes and make us an example for the righteous.', hi: 'Ae hamare Rab, humein hamare shauhar/biwi aur aulad se aankhon ki thandak ata farma aur humein muttaqiyon ka imam bana.', ar: 'ربنا هب لنا من أزواجنا وذرياتنا قرة أعين واجعلنا للمتقين إمامًا.', ur: 'اے ہمارے رب! ہمیں ہماری بیویوں/ازواج اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا امام بنا۔' }, ref: 'Qur’an 25:74' },
  { id: 32, cat: 'mercy', a: 'رَبَّنَا لَغَفُورٌ شَكُورٌ', tr: 'Rabbana la-Ghafurun Shakur', m: { en: 'Indeed, our Lord is Forgiving and Appreciative (praised by the dwellers of Paradise).', hi: 'Beshak hamara Rab bada bakhshne wala aur qadr karne wala hai.', ar: 'إن ربنا لغفور شكور.', ur: 'بے شک ہمارا رب بخشنے والا اور قدر فرمانے والا ہے۔' }, ref: 'Qur’an 35:34' },
  { id: 33, cat: 'mercy', a: 'رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَّحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ', tr: 'Rabbana wasi‘ta kulla shay’in rahmatan wa ‘ilman faghfir lilladhina tabu wattaba‘u sabilak', m: { en: 'Our Lord, You have encompassed all things in mercy and knowledge, so forgive those who have repented and followed Your way.', hi: 'Ae hamare Rab, Teri rehmat aur ilm har cheez par chhaya hua hai; taubah karne walon ko maaf farma aur azaab se bacha.', ar: 'ربنا وسعت كل شيء رحمة وعلمًا فاغفر للذين تابوا واتبعوا سبيلك وقهم عذاب الجحيم.', ur: 'اے ہمارے رب! تیری رحمت اور علم ہر چیز پر محیط ہے، پس توبہ کرنے والوں اور تیرے راستے کی پیروی کرنے والوں کو بخش دے۔' }, ref: 'Qur’an 40:7' },
  { id: 34, cat: 'family', a: 'رَبَّنَا وَأَدْخِلْهُمْ جَنَّاتِ عَدْنٍ الَّتِي وَعَدتَّهُمْ وَمَن صَلَحَ مِنْ آبَائِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ', tr: 'Rabbana wa adkhilhum jannati ‘adninil-lati wa‘attahum wa man salaha min aba’ihim wa azwajihim wa dhurriyyatihim', m: { en: 'Our Lord, admit them to gardens of perpetual residence which You promised them and whoever was righteous among their fathers, spouses, and offspring.', hi: 'Ae hamare Rab, unhein aur unke nek walidain, azwaj aur aulad ko hamesha rehne wali jannaton mein dakhil farma.', ar: 'ربنا وأدخلهم جنات عدن التي وعدتهم ومن صلح من آبائهم وأزواجهم وذرياتهم.', ur: 'اے ہمارے رب! انہیں اور ان کے نیک والدین، ازواج اور اولاد کو ہمیشگی کی جنتوں میں داخل فرما۔' }, ref: 'Qur’an 40:8' },
  { id: 35, cat: 'protection', a: 'رَبَّنَا اكْشِفْ عَنَّا الْعَذَابَ إِنَّا مُؤْمِنُونَ', tr: 'Rabbanak-shif ‘annal-‘adhaba inna mu’minun', m: { en: 'Our Lord, remove from us the torment; indeed, we are believers.', hi: 'Ae hamare Rab, hum par se musibat aur azaab hata de, hum iman lane wale hain.', ar: 'ربنا اكشف عنا العذاب إنا مؤمنون.', ur: 'اے ہمارے رب! ہم سے عذاب دور فرما، بے شک ہم ایمان لانے والے ہیں۔' }, ref: 'Qur’an 44:12' },
  { id: 36, cat: 'family', a: 'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا', tr: 'Rabbanaghfir lana wa li-ikhwaninal-ladhina sabaquna bil-imani wa la taj‘al fi qulubina ghillan lilladhina amanu', m: { en: 'Our Lord, forgive us and our brothers who preceded us in faith and put not in our hearts any resentment toward the believers.', hi: 'Ae hamare Rab, humein aur humse pehle guzre hue momin bhai-behnon ko bakhsh de, aur hamare dilon mein kisi momin ke liye keena na rakh.', ar: 'ربنا اغفر لنا ولإخواننا الذين سبقونا بالإيمان ولا تجعل في قلوبنا غلًا للذين آمنوا.', ur: 'اے ہمارے رب! ہمیں اور ہمارے ان بھائیوں کو بخش دے جو ایمان میں ہم سے سبقت لے گئے، اور ہمارے دلوں میں ایمان والوں کے لیے کوئی کینہ نہ رکھ۔' }, ref: 'Qur’an 59:10' },
  { id: 37, cat: 'guidance', a: 'رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ', tr: 'Rabbana ‘alayka tawakkalna wa ilayka anabna wa ilaykal-masir', m: { en: 'Our Lord, upon You we have relied, to You we have turned, and to You is the destination.', hi: 'Ae hamare Rab, humne Tujhi par bharosa kiya, Teri hi taraf ruju kiya aur Tujhi tak laut kar aana hai.', ar: 'ربنا عليك توكلنا وإليك أنبنا وإليك المصير.', ur: 'اے ہمارے رب! ہم نے تجھی پر بھروسہ کیا، تیری ہی طرف رجوع کیا اور تیری ہی طرف لوٹ کر جانا ہے۔' }, ref: 'Qur’an 60:4' },
  { id: 38, cat: 'protection', a: 'رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا وَاغْفِرْ لَنَا رَبَّنَا ۖ إِنَّكَ أَنتَ الْعَزِيزُ الْحَكِيمُ', tr: 'Rabbana la taj‘alna fitnatan lilladhina kafaru waghfir lana Rabbana innaka Antal-‘Azizul-Hakim', m: { en: 'Our Lord, make us not an object of torment for the disbelievers and forgive us, our Lord. You are the Exalted in Might, the Wise.', hi: 'Ae hamare Rab, humein munkiron ke liye aazmaish na bana aur humein bakhsh de, Tu ghalib aur hikmat wala hai.', ar: 'ربنا لا تجعلنا فتنة للذين كفروا واغفر لنا ربنا إنك أنت العزيز الحكيم.', ur: 'اے ہمارے رب! ہمیں کافروں کے لیے آزمائش نہ بنا اور ہمیں معاف فرما، تو غالب اور حکمت والا ہے۔' }, ref: 'Qur’an 60:5' },
  { id: 39, cat: 'forgiveness', a: 'رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', tr: 'Rabbana atmim lana nurana waghfir lana innaka ‘ala kulli shay’in qadir', m: { en: 'Our Lord, perfect for us our light and forgive us. Indeed, You are over all things competent.', hi: 'Ae hamare Rab, hamara noor hamare liye mukammal farma aur humein bakhsh de; Tu har cheez par qadir hai.', ar: 'ربنا أتمم لنا نورنا واغفر لنا إنك على كل شيء قدير.', ur: 'اے ہمارے رب! ہمارے لیے ہمارا نور پورا فرما اور ہمیں بخش دے، بے شک تو ہر چیز پر قادر ہے۔' }, ref: 'Qur’an 66:8' },
  { id: 40, cat: 'mercy', a: 'رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ', tr: 'Rabbib-ni li ‘indaka baytan fil-jannah (Dua of Asiyah RA)', m: { en: 'My Lord, build for me near You a house in Paradise (and deliver me from wrongdoing).', hi: 'Ae mere Rab, mere liye Apne paas Jannat mein ek ghar bana de (Asiyah RA ki dua).', ar: 'رب ابن لي عندك بيتًا في الجنة.', ur: 'اے میرے رب! میرے لیے اپنے پاس جنت میں ایک گھر بنا دے (حضرت آسیہؓ کی دعا)۔' }, ref: 'Qur’an 66:11' }
];

export const ISAL_DUAS = [
  {
    a: 'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا',
    tr: 'Allahummaghfir li-hayyina wa mayyitina wa shahidina wa gha’ibina wa saghirina wa kabirina wa dhakarina wa unthana.',
    m: {
      en: 'O Allah, forgive our living and our dead, those present and those absent, our young and our old, our males and our females.',
      hi: 'Ya Allah, hamare zinda aur faut shuda, maujood aur ghaib, chhote aur bade, mard aur aurat sab ki maghfirat farma.',
      ar: 'اللهم اغفر لحينا وميتنا وشاهدنا وغائبنا وصغيرنا وكبيرنا وذكرنا وأنثانا.',
      ur: 'اے اللہ! ہمارے زندہ اور فوت شدہ، حاضر اور غائب، چھوٹے اور بڑے، مرد اور عورت سب کو بخش دے۔'
    },
    ref: 'Sunan Abi Dawud 3201; Jami` at-Tirmidhi 1024'
  },
  {
    a: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    tr: 'Rabbanaghfir li wa li-walidayya wa lil-mu’minina yawma yaqumul-hisab.',
    m: {
      en: 'Our Lord, forgive me and my parents and the believers the Day the account is established.',
      hi: 'Ae hamare Rab, hisab ke din mujhe, mere walidain ko aur tamam mominon ko maaf farma.',
      ar: 'ربنا اغفر لي ولوالدي وللمؤمنين يوم يقوم الحساب.',
      ur: 'اے ہمارے رب! حساب کے دن مجھے، میرے والدین کو اور تمام مومنوں کو بخش دے۔'
    },
    ref: 'Qur’an 14:41'
  },
  {
    a: 'اللَّهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ وَأَكْرِمْ نُزُلَهُمْ وَوَسِّعْ مُدْخَلَهُمْ',
    tr: 'Allahummaghfir lahum warhamhum wa ‘afihim wa‘fu ‘anhum wa akrim nuzulahum wa wassi‘ mudkhalahum.',
    m: {
      en: 'O Allah, forgive them, have mercy on them, pardon them, honour their resting place, and expand their entrance.',
      hi: 'Ya Allah, unki maghfirat farma, un par reham kar, unhein maaf kar, unki mehmaani izzat wali bana aur unki qabr ko kushada farma.',
      ar: 'اللهم اغفر لهم وارحمهم وعافهم واعف عنهم وأكرم نزلهم ووسع مدخلهم.',
      ur: 'اے اللہ! ان کی مغفرت فرما، ان پر رحم فرما، انہیں معاف فرما، ان کی مہمانی مکرم بنا اور ان کی قبر کشادہ فرما۔'
    },
    ref: 'Sahih Muslim 963 (adapted plural)'
  }
];

export const ISAL_DEEDS: LStr[] = [
  { en: 'Continuous charity (Sadaqah Jariyah — water, mosque, trees)', hi: 'Sadaqah Jariyah (paani, masjid, darakht)', ar: 'صدقة جارية (سقيا ماء، مسجد، غرس)', ur: 'صدقۂ جاریہ (پانی، مسجد، درخت)' },
  { en: 'Sharing beneficial Islamic knowledge', hi: 'Nafa dene wala Islami ilm phailana', ar: 'نشر علم نافع ينتفع به', ur: 'نفع بخش دینی علم پھیلانا' },
  { en: 'Righteous dua for deceased parents & loved ones', hi: 'Walidain aur marhumeen ke liye nek dua', ar: 'دعاء ولد صالح للوالدين والأحبة', ur: 'والدین اور مرحومین کے لیے صالح دعا' },
  { en: 'Feeding the hungry & giving water', hi: 'Kisi bhooke ko khana aur pyaase ko paani pilana', ar: 'إطعام الطعام وسقيا الماء', ur: 'بھوکوں کو کھانا کھلانا اور پانی پلانا' },
  { en: 'Sharing Qur’an, Mushaf, or Dhikr reminders', hi: 'Qur’an, Mushaf ya zikr ki yaaddihani share karna', ar: 'توريث مصحف أو نشر الذكر وتلاوة القرآن', ur: 'قرآنِ مجید یا ذکر کی ترغیب پھیلانا' }
];

export const CYCLE_WORSHIP_GUIDE: { title: LStr; items: LStr[] } = {
  title: {
    en: 'Sisters’ Worship Guide During Monthly Cycle',
    hi: 'Mahwari (Period) ke Dauraan Ibadat Guide',
    ar: 'دليل عبادات الأخت المسلمة أثناء الحيض',
    ur: 'مخصوص ایام میں بہنوں کی عبادات کی رہنمائی'
  },
  items: [
    {
      en: 'Abundant Dhikr & Tasbih: SubhanAllah, Alhamdulillah, Allahu Akbar, La ilaha illallah — tongues moist with remembrance.',
      hi: 'Kasrat se Zikr aur Tasbih: SubhanAllah, Alhamdulillah, Allahu Akbar, La ilaha illallah padhte rahein.',
      ar: 'الإكثار من الذكر والتسبيح والتحميد والتهليل والتكبير في كل وقت.',
      ur: 'کثرت سے ذکر و تسبیح: سبحان اللہ، الحمد للہ، اللہ اکبر اور لا الہ الا اللہ پڑھتی رہیں۔'
    },
    {
      en: 'Sincere Istighfar & Sayyidul Istighfar: seek forgiveness morning and evening.',
      hi: 'Dil se Istighfar aur Sayyidul Istighfar: subah aur shaam maafi maangein.',
      ar: 'الاستغفار والتوبة الصادقة وسيد الاستغفار صباحًا ومساءً.',
      ur: 'سچے دل سے استغفار اور صبح و شام سید الاستغفار کا اہتمام کریں۔'
    },
    {
      en: 'Heartfelt Dua: especially in the last third of the night, between Adhan & Iqamah, and on Friday.',
      hi: 'Dil se Dua: Tahajjud ke waqt, Adhan aur Iqamah ke beech aur Jumme ki ghadi mein dua karein.',
      ar: 'الدعاء والمناجاة في الثلث الأخير من الليل وساعة الاستجابة يوم الجمعة.',
      ur: 'تہجد کے وقت، اذان و اقامت کے درمیان اور جمعہ کی قبولیت کی گھڑی میں دل سے دعا کریں۔'
    },
    {
      en: 'Listening to Qur’an & reflecting on Tafsir (audio recitation & meanings bring calm to the heart).',
      hi: 'Qur’an tilawat sunna aur Tafsir/tarjuma par ghaur karna (is se dil ko sukoon milta hai).',
      ar: 'الاستماع لتلاوة القرآن الكريم وتدبر معانيه وتفسيره.',
      ur: 'قرآنِ مجید کی تلاوت سننا اور تفسیر و معانی پر غور و تدبر کرنا۔'
    },
    {
      en: 'Durood Sharif: sending abundant blessings upon the Prophet ﷺ.',
      hi: 'Durood Sharif: Nabi ﷺ par kasrat se Durood aur Salam bhejein.',
      ar: 'الإكثار من الصلاة والسلام على النبي ﷺ.',
      ur: 'درود شریف: نبی اکرم ﷺ پر کثرت سے درود و سلام بھیجنا۔'
    },
    {
      en: 'Sadaqah, Gratitude (Shukr), & Serving Family: kindness, charity, and patience are immense acts of worship.',
      hi: 'Sadaqah, Shukr aur Ghar ki Khidmat: narmi, muskurahat aur khidmat bhi badi ibadat hai.',
      ar: 'الصدقة والشكر وبر الوالدين وخدمة الأسرة والكلمة الطيبة.',
      ur: 'صدقہ، شکر گزاری، حسنِ اخلاق اور اہلِ خانہ کی خدمت بھی عظیم عبادت ہے۔'
    }
  ]
};

export interface SourceCategory {
  title: LStr;
  desc: LStr;
  items: { name: string; author?: string; url?: string }[];
}

export const SOURCES_DATA: SourceCategory[] = [
  {
    title: {
      en: 'Public Digital APIs & Audio Services',
      hi: 'Digital APIs aur Audio Recitations',
      ar: 'واجهات برمجة التطبيقات وخدمات التلاوة الصوتية',
      ur: 'عوامی ڈیجیٹل APIs اور صوتی تلاوت'
    },
    desc: {
      en: 'Open, verified public educational web services utilized for 24-hour dynamic Ayah rotations, Hadith text indexing, EveryAyah audio streams, and prayer times calculations.',
      hi: '24-ghante ki dynamic Ayah rotation, Hadith indexing, EveryAyah audio streams aur namaz ke auqat ke liye mustanad educational public APIs.',
      ar: 'خدمات ويب تعليمية عامة وموثقة لتدوير الآيات اليومية وفهرسة الأحاديث والتلاوات الصوتية ومواقيت الصلاة.',
      ur: '۲۴ گھنٹے کی خودکار گردش، حدیث انڈیکسنگ، صوتی تلاوت اور اوقاتِ نماز کے لیے مستند و محفوظ تعلیمی APIs۔'
    },
    items: [
      {
        name: 'Al-Quran Cloud API (Uthmani Text, Tafsir & Multi-Language Editions)',
        url: 'https://api.alquran.cloud'
      },
      {
        name: 'Fawaz Ahmed Hadith API (Kutub al-Sittah Open Digital Index)',
        url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1'
      },
      {
        name: 'EveryAyah.com Audio API (High-Fidelity Qur’anic Recitations)',
        url: 'https://everyayah.com'
      },
      {
        name: 'Aladhan Global Islamic Astronomical API (Prayer Times & Hijri Calendar)',
        url: 'https://aladhan.com'
      },
      {
        name: 'Quran.com Global Community Platform (Script, Tafsir & Verse Verification)',
        url: 'https://quran.com'
      },
      {
        name: 'Sunnah.com Hadith Database (Classical Hadith Indexing & Chapter Verification)',
        url: 'https://sunnah.com'
      }
    ]
  },
  {
    title: {
      en: 'Holy Qur’an & Translation Editions',
      hi: 'Qur’an Majeed aur Mustanad Tarajim',
      ar: 'القرآن الكريم وترجمات معانيه المعتمدة',
      ur: 'قرآنِ مجید اور مستند تراجم'
    },
    desc: {
      en: 'Authentic Arabic text according to the King Fahd Holy Qur’an Printing Complex (Madinah Uthmani script) paired with renowned orthodox Sunni translations in English, Urdu, Hindi, Roman Urdu, and Arabic commentary.',
      hi: 'Madinah Uthmani rasm-ul-khat ke mutabiq arbi matn aur mustanad tarajim (Saheeh International, Jalandhry, Maulana Farooq Khan).',
      ar: 'النص القرآني الموثق برسم المصحف العثماني (مجمع الملك فهد لطباعة المصحف الشريف) مع أمهات الترجمات المعتمدة.',
      ur: 'مجمع الملک فہد مدینہ منورہ کے رسم الخط کے مطابق قرآنی متن اور جید علمائے کرام کے مستند تراجم۔'
    },
    items: [
      { name: 'The Noble Qur’an — King Fahd Complex Madinah Uthmani Script', url: 'https://quran.com' },
      { name: 'Saheeh International Translation (English) — Emily Assami, Mary Kennedy, Amatullah Bantley', url: 'https://quran.com' },
      { name: 'Fateh Muhammad Jalandhry Translation (Urdu) — Classical Scholarly Translation', url: 'https://quran.com' },
      { name: 'Maulana Muhammad Farooq Khan & Suhel Farooq Khan Translation (Hindi)', url: 'https://quran.com' },
      { name: 'Al-Mukhtasar fi Tafsir al-Qur’an al-Kareem (Arabic Commentary)', url: 'https://quran.com' }
    ]
  },
  {
    title: {
      en: 'Classical Qur’anic Exegesis (Tafsir)',
      hi: 'Mustanad Classical Tafaseer',
      ar: 'أمهات كتب التفسير القرآني',
      ur: 'مستند کتبِ تفسیر'
    },
    desc: {
      en: 'All concise verse reflections and theological context throughout the app are based directly on classical exegesis by prominent Sunni scholars.',
      hi: 'Tamam aayaton ke mukhtasar noot aur mafhoom mustanad classical tafaseer se maakhuz hain.',
      ar: 'ملاحظات التدبر وسياق الآيات مستخلصة من أمهات التفاسير السنية المعتمدة لدى جمهور الأمة.',
      ur: 'تمام قرآنی آیات کی تفسیری جھلکیاں اور نکات مستند تفاسیر سے لیے گئے ہیں۔'
    },
    items: [
      { name: 'Tafsir al-Qur’an al-‘Azim — Al-Hafiz Ismail Ibn Kathir (d. 774 AH)', url: 'https://quran.com' },
      { name: 'Taysir al-Karim ar-Rahman fi Tafsir Kalam al-Mannan — Sheikh Abdur-Rahman As-Sa‘di (d. 1376 AH)', url: 'https://quran.com' },
      { name: 'Ma‘ariful Qur’an — Mufti Muhammad Shafi (Grand Mufti of Pakistan)', url: 'https://quran.com' },
      { name: 'Tafsir al-Jalalayn — Jalal ad-Din al-Mahalli & Jalal ad-Din as-Suyuti', url: 'https://quran.com' }
    ]
  },
  {
    title: {
      en: 'Authentic Hadith Collections (Kutub al-Sittah & Sunnah)',
      hi: 'Mustanad Kutub-e-Hadith',
      ar: 'كتب الحديث النبوي الشريف (الصحاح والسنن)',
      ur: 'کتبِ احادیث (صحاح ستہ و دیگر مستند ذخائر)'
    },
    desc: {
      en: 'Every single Hadith featured in Al Hikmah App is verified against original collections with precise book, chapter, Hadith number, and authenticity grading (Sahih or Hasan).',
      hi: 'Har Hadith kitab, baab, hadith number aur sanad ki darja-bandi (Sahih / Hasan) ke sath mustanad hai.',
      ar: 'جميع الأحاديث النبوية مخرجة وموثقة بأرقامها وأبوابها من المجاميع الستة وصحيحة السند.',
      ur: 'ایپ میں شامل ہر حدیث کتاب، باب، حدیث نمبر اور صحت کی تصدیق (صحیح یا حسن) کے ساتھ درج ہے۔'
    },
    items: [
      { name: 'Sahih al-Bukhari — Imam Muhammad ibn Ismail al-Bukhari (d. 256 AH)', url: 'https://sunnah.com/bukhari' },
      { name: 'Sahih Muslim — Imam Muslim ibn al-Hajjaj an-Naysaburi (d. 261 AH)', url: 'https://sunnah.com/muslim' },
      { name: 'Jami‘ at-Tirmidhi — Imam Muhammad ibn Isa at-Tirmidhi (d. 279 AH)', url: 'https://sunnah.com/tirmidhi' },
      { name: 'Sunan Abi Dawud — Imam Abu Dawud Sulayman ibn al-Ash‘ath (d. 275 AH)', url: 'https://sunnah.com/abudawud' },
      { name: 'Sunan an-Nasa’i (Al-Mujtaba) — Imam Ahmad ibn Shu‘ayb an-Nasa’i (d. 303 AH)', url: 'https://sunnah.com/nasai' },
      { name: 'Sunan Ibn Majah — Imam Muhammad ibn Majah al-Qazwini (d. 273 AH)', url: 'https://sunnah.com/ibnmajah' },
      { name: 'Riyad as-Salihin (Gardens of the Righteous) — Imam Yahya ibn Sharaf an-Nawawi (d. 676 AH)', url: 'https://sunnah.com/riyadussalihin' },
      { name: 'Al-Adab Al-Mufrad (Islamic Etiquette) — Imam al-Bukhari', url: 'https://sunnah.com/adab' },
      { name: 'Al-Mustadrak ‘ala as-Sahihayn — Imam al-Hakim an-Naysaburi (d. 405 AH)' }
    ]
  },
  {
    title: {
      en: 'Masnoon Adhkar, Duas & Prophetic Ruqyah',
      hi: 'Masnoon Azkar, Duayein aur Ruqyah',
      ar: 'الأذكار المأثورة والأدعية والرقية الشرعية',
      ur: 'مسنون اذکار، دعائیں اور شرعی رقیہ'
    },
    desc: {
      en: 'Daily morning & evening remembrances, emotional healing duas, and Salah supplications sourced from verified prophetic traditions.',
      hi: 'Subah o shaam ke azkar, pareshani ke waqt ki duayein aur Hisn al-Muslim ke masnoon alfaaz.',
      ar: 'أذكار الصباح والمساء وأدعية الحزن والقلق والرقية الشرعية مستخلصة من السنة النبوية الثابتة.',
      ur: 'صبح و شام کے اذکار، قلبی سکون کی دعائیں اور مستند مسنون کلمات۔'
    },
    items: [
      { name: 'Hisn al-Muslim (Fortress of the Muslim) — Sheikh Sa‘id bin Ali bin Wahf Al-Qahtani', url: 'https://sunnah.com/hisn' },
      { name: '40 Rabbana Duas directly from the Holy Qur’an', url: 'https://quran.com' },
      { name: 'Prophetic Ruqyah & Isti‘adhah traditions recorded in Sahih al-Bukhari & Muslim' }
    ]
  },
  {
    title: {
      en: 'Prophetic Seerah & Rightly-Guided Caliphs',
      hi: 'Seerat-un-Nabi ﷺ aur Khulafa-e-Rashidin',
      ar: 'السيرة النبوية العطرة والتاريخ الإسلامي',
      ur: 'سیرتِ رسول ﷺ اور خلفائے راشدین'
    },
    desc: {
      en: 'Prophetic milestones, the Mothers of the Believers, and biographies of the Rightly-Guided Caliphs compiled from award-winning orthodox historical works.',
      hi: 'Nabi kareem ﷺ ki seerat aur azwaj-e-mutahharat ka zikr Ar-Raheeq Al-Makhtum se liya gaya hai.',
      ar: 'محطات السيرة النبوية وسير أمهات المؤمنين والخلفاء الراشدين مستفادة من المراجع التاريخية المعتمدة.',
      ur: 'حیاتِ طیبہ ﷺ، ازواجِ مطہراتؓ اور خلفائے راشدینؓ کے سوانح مستند تاریخی کتب سے ماخوذ ہیں۔'
    },
    items: [
      { name: 'Ar-Raheeq Al-Makhtum (The Sealed Nectar) — Safi-ur-Rahman al-Mubarakpuri' },
      { name: 'Al-Bidayah wan-Nihayah — Al-Hafiz Ibn Kathir' },
      { name: 'Tarikh al-Khulafa — Imam Jalaluddin as-Suyuti' }
    ]
  }
];


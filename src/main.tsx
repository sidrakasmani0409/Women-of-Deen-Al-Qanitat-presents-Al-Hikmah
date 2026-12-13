import {
  ADHKAR_I18N,
  AYAHS_I18N,
  DAWAH_AYAH,
  DAWAH_HADITHS,
  DHIKR_ITEMS,
  DUROOD_I18N,
  HADITHS_I18N,
  HIJRI_MONTHS,
  SAYYID_LINES,
  SUNNAHS_I18N,
  SURAHS_I18N,
  UI_EXTRA,
  WOMEN_I18N,
  tL,
  type Lang,
  type LStr
} from './noor-i18n';
import {
  CALIPHS_I18N,
  CALIPHS_NOTE,
  DAILY_DUAS_I18N,
  PROPHETS_DUAS_I18N,
  SEERAH_I18N,
  WIVES_I18N
} from './noor-seerah-duas';
import {
  CYCLE_WORSHIP_GUIDE,
  ISAL_DEEDS,
  ISAL_DUAS,
  RABBANA_40,
  SOURCES_DATA,
  type RabbanaCat
} from './noor-rabbana';
import { initExtraGames } from './noor-games';
import { initWallpapersAndVision } from './noor-wallpapers';
import { initStreakAndNotifications } from './noor-streak-notify';
import { initWuduSalahGuide } from './noor-wudu-salah';
import {
  computeRamadanStatus,
  JAHANNAM_QURAN,
  JANNAH_JAHANNAM_DUAS,
  JANNAH_QURAN
} from './noor-hereafter';
import {
  computeMumbaiPrayerTimes,
  formatTimeIST,
  getMumbaiQiblahBearing,
  LAST_TEN_NIGHTS,
  QUICK_IBADAH_GUIDE
} from './noor-prayer-qaza';
import {
  ALLAH_99_NAMES,
  ASMA_UL_HUSNA_AYAHS,
  HADITH_99_NAMES,
  type NameWithDua,
  type AsmaAyah
} from './noor-names-duas';

import {
  ANXIETY_DEPRESSION_ACTIVITIES,
  HEALING_RUQYAH_DUAS,
  ISLAMIC_PSYCH_CARDS,
  MOTIVATION_REMINDERS,
  THERAPIST_SUPPORT
} from './noor-healing';
import {
  CURATED_35_AYAHS,
  CURATED_65_HADITHS,
  getDailyDateIndex,
  fetchLiveDailyAyah,
  fetchLiveDailyHadith,
  type CuratedAyah,
  type CuratedHadith
} from './noor-daily-data';
import { registerSW } from 'virtual:pwa-register';

const W = window as unknown as Record<string, any>;
const $ = (id: string) => document.getElementById(id);

function getLang(): Lang {
  const sel = $('language') as HTMLSelectElement | null;
  const v = sel?.value || 'en';
  return (v === 'ro' || v === 'hi' || v === 'ar' || v === 'ur' ? v : 'en') as Lang;
}

function ui(key: string): string {
  const l = getLang();
  return UI_EXTRA[l]?.[key] || UI_EXTRA.en[key] || key;
}

function pickL(obj: LStr | Record<string, string>): string {
  return tL(obj, getLang());
}

function pickArr(obj: { en: string[]; ro?: string[]; hi: string[]; ar: string[]; ur: string[] }): string[] {
  const l = getLang();
  return (l === 'ro' ? obj.ro || obj.hi : obj[l as keyof typeof obj]) || obj.en;
}

// Non-blocking toast feedback
let toastTimer: number | undefined;
function showToast(msg: string) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 2600);
}

// Upgraded WhatsApp-ready share & clipboard copy
function buildShareMessage(ar: string, tr: string, meaning: string, ref: string, extraNote = ''): string {
  const parts = ['✨ *Women Of Deen | Al Qanitat presents — Al Hikmah App*'];
  if (ar) parts.push('', ar);
  if (tr) parts.push('', `_${tr}_`);
  if (meaning) parts.push('', meaning);
  if (extraNote) parts.push('', extraNote);
  if (ref) parts.push('', `📖 Source: ${ref}`);
  parts.push('', '🤍 Shared from Al Hikmah App (Sadaqah Jariyah)');
  return parts.join('\n');
}

async function copyMessage(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(ui('copied') + ' ✓');
  } catch {
    showToast('Copy ready — select and copy text.');
  }
}

async function shareMessage(text: string) {
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Al Hikmah App | Women Of Deen — Al Qanitat', text });
      return;
    } catch {
      /* fallback to clipboard + WhatsApp toast */
    }
  }
  await copyMessage(text);
}

// 1. Hijri Date Fix for Mumbai, India (Default -1 day offset)
function getHijriOffset(): number {
  try {
    const raw = localStorage.getItem('alq_hoff');
    if (raw === null) return -1;
    const n = Number(raw);
    return Number.isNaN(n) ? -1 : Math.max(-3, Math.min(3, n));
  } catch {
    return -1;
  }
}

W.hOff = (d: number) => {
  const o = Math.max(-3, Math.min(3, getHijriOffset() + d));
  try {
    localStorage.setItem('alq_hoff', String(o));
  } catch { /* ignore */ }
  W.hijri();
  renderRamadanCountdown();
};

W.hijri = function () {
  const l = getLang();
  const o = getHijriOffset();
  const now = new Date();
  const hDate = new Date(now.getTime() + o * 86400000);
  // Hinglish uses Roman English script ('en-IN'), never Devanagari ('hi-IN')
  const gregLoc = l === 'ar' ? 'ar' : l === 'ur' ? 'ur-IN' : 'en-IN';
  let gText = '';
  try {
    gText = new Intl.DateTimeFormat(gregLoc, {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(now);
  } catch {
    gText = now.toDateString();
  }

  let hijriText = '';
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      timeZone: 'Asia/Kolkata',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    }).formatToParts(hDate);
    const dayNum = (parts.find((p) => p.type === 'day')?.value || '').replace(/\D/g, '');
    const monthIdx = Math.max(0, Math.min(11, Number((parts.find((p) => p.type === 'month')?.value || '1').replace(/\D/g, '')) - 1));
    const yearNum = (parts.find((p) => p.type === 'year')?.value || '').replace(/\D/g, '');
    const monthName = HIJRI_MONTHS[l][monthIdx] || HIJRI_MONTHS.en[monthIdx];
    const cityLabel = l === 'ar' ? 'مومباي' : l === 'ur' ? 'ممبئی' : 'Mumbai';
    const era = l === 'ar' ? 'هـ' : l === 'ur' ? 'ھ' : 'AH';
    hijriText = `${dayNum} ${monthName} ${yearNum} ${era} · ${cityLabel}`;
  } catch {
    hijriText = 'Hijri · Mumbai';
  }

  const diffFromDefault = o - -1;
  const offNote = diffFromDefault !== 0 ? ` (${diffFromDefault > 0 ? '+' : ''}${diffFromDefault}d)` : '';
  const el = $('hijriDate');
  if (el) {
    el.innerHTML = `${gText}<br>☾ ${hijriText} <button class="btn outline" style="padding:2px 8px;margin-left:4px" onclick="hOff(-1)" aria-label="Hijri date one day earlier" title="Adjust moon sighting −1 day">−</button><button class="btn outline" style="padding:2px 8px" onclick="hOff(1)" aria-label="Hijri date one day later" title="Adjust moon sighting +1 day">+</button>${offNote}`;
  }
};

// 2. Dual-Voice Audio Recitation Engine (Male / Female Toggle)
type VoiceMode = 'male' | 'female';
let voiceMode: VoiceMode = 'male';
try {
  const savedV = localStorage.getItem('alq_voice');
  if (savedV === 'female' || savedV === 'male') voiceMode = savedV;
} catch { /* ignore */ }

let activeAudioEl: HTMLAudioElement | null = null;
let activePlayId: string | null = null;

function stopAllAudio() {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  activePlayId = null;
  document.querySelectorAll('.audio-play').forEach((btn) => {
    btn.classList.remove('playing');
    const lbl = btn.querySelector('.ap-lbl');
    if (lbl) lbl.textContent = ui('listen');
    const ico = btn.querySelector('.ap-ico');
    if (ico) ico.textContent = '▶';
  });
}

function setVoiceMode(mode: VoiceMode) {
  voiceMode = mode;
  try {
    localStorage.setItem('alq_voice', mode);
  } catch { /* ignore */ }
  document.querySelectorAll('.voice-btn').forEach((b) => {
    b.classList.toggle('active', (b as HTMLElement).dataset.vmode === mode);
  });
  if (activePlayId) stopAllAudio();
}

function speakArabic(text: string, id: string, onEnd: () => void) {
  if (!('speechSynthesis' in window)) {
    showToast('Audio playback not supported in this browser.');
    onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ar-SA';

  const voices = window.speechSynthesis.getVoices();
  const arVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));
  const femaleHints = ['laila', 'salma', 'noor', 'hoda', 'zariyah', 'amina', 'fatima', 'mariam', 'rana', 'female', 'woman'];
  const maleHints = ['maged', 'tarik', 'naayf', 'hamid', 'hamed', 'male', 'man'];

  if (arVoices.length > 0) {
    let picked: SpeechSynthesisVoice | undefined;
    if (voiceMode === 'female') {
      picked = arVoices.find((v) => femaleHints.some((h) => v.name.toLowerCase().includes(h)))
        || arVoices.find((v) => !maleHints.some((h) => v.name.toLowerCase().includes(h)));
      utter.pitch = 1.18;
      utter.rate = 0.88;
    } else {
      picked = arVoices.find((v) => maleHints.some((h) => v.name.toLowerCase().includes(h)))
        || arVoices[0];
      utter.pitch = 0.9;
      utter.rate = 0.86;
    }
    if (picked) utter.voice = picked;
  } else {
    utter.pitch = voiceMode === 'female' ? 1.18 : 0.9;
    utter.rate = 0.86;
  }

  utter.onend = () => {
    if (activePlayId === id) onEnd();
  };
  utter.onerror = () => {
    if (activePlayId === id) onEnd();
  };
  window.speechSynthesis.speak(utter);
}

function playAudioItem(id: string, opts: { arabic: string; ayahCode?: string; surahNum?: number }) {
  if (activePlayId === id) {
    stopAllAudio();
    return;
  }
  stopAllAudio();
  activePlayId = id;

  const btn = document.querySelector(`[data-audio-id="${id}"]`) as HTMLElement | null;
  if (btn) {
    btn.classList.add('playing');
    const lbl = btn.querySelector('.ap-lbl');
    if (lbl) lbl.textContent = ui('stop');
    const ico = btn.querySelector('.ap-ico');
    if (ico) ico.textContent = '■';
  }

  const streamUrl = voiceMode === 'male'
    ? opts.ayahCode
      ? `https://everyayah.com/data/Alafasy_128kbps/${opts.ayahCode}.mp3`
      : opts.surahNum
        ? `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${opts.surahNum}.mp3`
        : null
    : null;

  if (streamUrl) {
    const audio = new Audio(streamUrl);
    activeAudioEl = audio;
    audio.onended = () => stopAllAudio();
    audio.onerror = () => {
      activeAudioEl = null;
      speakArabic(opts.arabic, id, stopAllAudio);
    };
    audio.play().catch(() => {
      activeAudioEl = null;
      speakArabic(opts.arabic, id, stopAllAudio);
    });
  } else {
    speakArabic(opts.arabic, id, stopAllAudio);
  }
}

function createAudioBarHTML(id: string): string {
  return `
    <div class="audio-bar">
      <button type="button" class="audio-play" data-audio-id="${id}">
        <span class="ap-ico">▶</span> <span class="ap-lbl">${ui('listen')}</span>
      </button>
      <div class="voice-switch" role="group" aria-label="Reciter voice">
        <button type="button" class="voice-btn ${voiceMode === 'male' ? 'active' : ''}" data-vmode="male">${ui('maleVoice')}</button>
        <button type="button" class="voice-btn ${voiceMode === 'female' ? 'active' : ''}" data-vmode="female">${ui('femaleVoice')}</button>
      </div>
    </div>
  `;
}

function wireAudioBar(container: Element | null, id: string, opts: { arabic: string; ayahCode?: string; surahNum?: number }) {
  if (!container) return;
  container.innerHTML = createAudioBarHTML(id);
  container.querySelector(`[data-audio-id="${id}"]`)?.addEventListener('click', () => playAudioItem(id, opts));
  container.querySelectorAll('.voice-btn').forEach((vb) => {
    vb.addEventListener('click', () => setVoiceMode(((vb as HTMLElement).dataset.vmode as VoiceMode) || 'male'));
  });
}

// 3. Jummah Banner (Thursday Maghrib through Friday Sunset IST)
function isJummahWindow(): boolean {
  try {
    const istStr = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
    const d = new Date(istStr);
    const day = d.getDay(); // 4 = Thu, 5 = Fri
    const mins = d.getHours() * 60 + d.getMinutes();
    if (day === 4 && mins >= 18 * 60) return true;
    if (day === 5 && mins <= 18 * 60 + 20) return true;
  } catch { /* ignore */ }
  return false;
}

function renderJummahBanner() {
  const box = $('jummahBanner');
  if (!box) return;
  if (!isJummahWindow()) {
    box.innerHTML = '';
    return;
  }
  box.innerHTML = `
    <div class="jummah-banner">
      <h3>${ui('jummahTitle')}</h3>
      <p class="translation" style="margin:0">${ui('jummahDesc')}</p>
      <div class="actions">
        <button class="btn soft" id="jmDurood">${ui('jummahDurood')}</button>
        <button class="btn cream" id="jmDua">${ui('jummahDua')}</button>
      </div>
    </div>
  `;
  $('jmDurood')?.addEventListener('click', () => {
    const nav = document.querySelector('.navbtn[data-page="durood"]') as HTMLElement | null;
    W.showPage('durood', nav);
  });
  $('jmDua')?.addEventListener('click', () => {
    const nav = document.querySelector('.navbtn[data-page="duas"]') as HTMLElement | null;
    W.showPage('duas', nav);
  });
}

// 3b. Ramadan Countdown Timer (synced with Mumbai Hijri offset)
let ramadanTimerId: number | undefined;
function renderRamadanCountdown() {
  const box = $('ramadanCountdownBox');
  if (!box) return;
  const l = getLang();
  const status = computeRamadanStatus(getHijriOffset(), l);

  const lblDays: LStr = { en: 'Days', ro: 'Din', hi: 'Din', ar: 'أيام', ur: 'دن' };
  const lblHrs: LStr = { en: 'Hours', ro: 'Ghante', hi: 'Ghante', ar: 'ساعات', ur: 'گھنٹے' };
  const lblMins: LStr = { en: 'Mins', ro: 'Minute', hi: 'Minute', ar: 'دقائق', ur: 'منٹ' };
  const lblSecs: LStr = { en: 'Secs', ro: 'Second', hi: 'Second', ar: 'ثوانٍ', ur: 'سیکنڈ' };

  const titleStr = status.inRamadan
    ? pickL({
        en: `🌙 Ramadan Mubarak — Day ${status.ramadanDay} of ${status.hijriYear} AH`,
        ro: `🌙 Ramzan Mubarak — ${status.ramadanDay} Ramzan ${status.hijriYear} AH`,
        hi: `🌙 Ramadan Mubarak — ${status.ramadanDay} Ramadan ${status.hijriYear} AH`,
        ar: `🌙 رمضان مبارك — اليوم ${status.ramadanDay} من رمضان ${status.hijriYear} هـ`,
        ur: `🌙 رمضان مبارک — ${status.ramadanDay} رمضان ${status.hijriYear} ھ`
      })
    : pickL({
        en: `🌙 Ramadan ${status.hijriYear} AH Countdown`,
        ro: `🌙 Ramzan-ul-Mubarak ${status.hijriYear} AH Countdown`,
        hi: `🌙 Ramadan ${status.hijriYear} AH Countdown`,
        ar: `🌙 العد التنازلي لرمضان ${status.hijriYear} هـ`,
        ur: `🌙 رمضان المبارک ${status.hijriYear} ھ کا کاؤنٹ ڈاؤن`
      });

  const subStr = status.inRamadan
    ? pickL({
        en: `Countdown to Eid al-Fitr (1 Shawwal) · Est. ${status.estGregorian}`,
        ro: `Eid-ul-Fitr (Yakum Shawwal) ka countdown · Taqriban ${status.estGregorian}`,
        hi: `Eid al-Fitr (1 Shawwal) ka countdown · Taqriban ${status.estGregorian}`,
        ar: `العد التنازلي لعيد الفطر (١ شوال) · تقريبًا ${status.estGregorian}`,
        ur: `عید الفطر (یکم شوال) کا کاؤنٹ ڈاؤن · تقریباً ${status.estGregorian}`
      })
    : pickL({
        en: `1 Ramadan ${status.hijriYear} AH · Est. ${status.estGregorian} (Mumbai · subject to moon sighting)`,
        ro: `Yakum Ramzan ${status.hijriYear} AH · Taqriban ${status.estGregorian} (Chaand ki royat ke mutabiq)`,
        hi: `1 Ramadan ${status.hijriYear} AH · Taqriban ${status.estGregorian} (Mumbai · chaand dekhne par)`,
        ar: `١ رمضان ${status.hijriYear} هـ · تقريبًا ${status.estGregorian} (بحسب رؤية الهلال)`,
        ur: `یکم رمضان ${status.hijriYear} ھ · تقریباً ${status.estGregorian} (چاند کی رویت کے مطابق)`
      });

  const duaLine: LStr = {
    en: '“O Allah, let us reach Ramadan.”',
    ro: '“Ae Allah! Humein Ramzan tak pahuncha de aur ismein barkat ata farma.”',
    hi: '“Ya Allah, humein Ramadan tak pahuncha de.”',
    ar: '«اللهم بلّغنا رمضان وبارك لنا فيه».',
    ur: '«اے اللہ! ہمیں رمضان تک پہنچا دے۔»'
  };

  box.innerHTML = `
    <div class="ramadan-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap">
        <div>
          <strong style="font-size:15px;color:#624856">${titleStr}</strong>
          <div class="subtle" style="margin-top:2px">${subStr}</div>
        </div>
      </div>
      <div class="rc-grid">
        <div class="rc-cell"><div class="rc-num" id="rcDays">--</div><div class="rc-lbl">${pickL(lblDays)}</div></div>
        <div class="rc-cell"><div class="rc-num" id="rcHours">--</div><div class="rc-lbl">${pickL(lblHrs)}</div></div>
        <div class="rc-cell"><div class="rc-num" id="rcMins">--</div><div class="rc-lbl">${pickL(lblMins)}</div></div>
        <div class="rc-cell"><div class="rc-num" id="rcSecs">--</div><div class="rc-lbl">${pickL(lblSecs)}</div></div>
      </div>
      <div class="ar-s" style="font-size:20px;margin:2px 0">اللَّهُمَّ بَلِّغْنَا رَمَضَانَ</div>
      <div class="translit" style="margin:2px 0 4px">Allahumma ballighna Ramadan · ${pickL(duaLine)}</div>
      <div id="ramadanDuaAudio"></div>
    </div>
  `;

  wireAudioBar($('ramadanDuaAudio'), 'ramadan-prep-dua', { arabic: 'اللَّهُمَّ بَلِّغْنَا رَمَضَانَ' });

  const updateTick = () => {
    const diff = Math.max(0, status.targetMs - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if ($('rcDays')) $('rcDays')!.textContent = String(d);
    if ($('rcHours')) $('rcHours')!.textContent = String(h).padStart(2, '0');
    if ($('rcMins')) $('rcMins')!.textContent = String(m).padStart(2, '0');
    if ($('rcSecs')) $('rcSecs')!.textContent = String(s).padStart(2, '0');
  };
  updateTick();
  window.clearInterval(ramadanTimerId);
  ramadanTimerId = window.setInterval(updateTick, 1000);
}

// 4. Home Section + Isal-e-Sawab (Automatic 24-Hour Calendar Day Rotation)
const initialDayOfYear = getDailyDateIndex();
let activeDailyAyah: CuratedAyah = CURATED_35_AYAHS[initialDayOfYear % CURATED_35_AYAHS.length];
let activeDailyHadith: CuratedHadith = CURATED_65_HADITHS[initialDayOfYear % CURATED_65_HADITHS.length];
let curAyah = initialDayOfYear % CURATED_35_AYAHS.length;
let curHadith = initialDayOfYear % CURATED_65_HADITHS.length;

W.nextAyah = function () {
  streakNotifyCtrl?.recordActivity('quran', true);
  renderEnhancedHome();
};
W.nextHadith = function () {
  streakNotifyCtrl?.recordActivity('quran', true);
  renderEnhancedHome();
};

function renderIsalSawab() {
  const box = $('isalSawabBox');
  if (!box) return;
  const l = getLang();
  let savedName = '';
  let savedChecks: boolean[] = [];
  let dedicatedTotal = 0;
  try {
    savedName = localStorage.getItem('alq_isal_name') || '';
    savedChecks = JSON.parse(localStorage.getItem('alq_isal_deeds') || '[]');
    dedicatedTotal = Number(localStorage.getItem('alq_isal_count') || 0);
  } catch { /* ignore */ }

  box.innerHTML = `
    <div class="section-head"><h3>${ui('isalTitle')}</h3><span class="subtle">${dedicatedTotal ? `🤍 ${dedicatedTotal} dedicated` : ''}</span></div>
    <div class="card lav">
      <p class="translation" style="margin-top:0">${ui('isalSubtitle')}</p>
      ${ISAL_DUAS.map((d, idx) => `
        <div class="card ${idx % 2 ? 'pink' : 'sage'}" style="margin-bottom:10px">
          <div class="arabic">${d.a}</div>
          <div class="translit">${d.tr}</div>
          <p class="translation">${pickL(d.m)}</p>
          <div class="ref">${d.ref}</div>
          <div id="isalAudio${idx}"></div>
        </div>
      `).join('')}
      <b style="display:block;margin:8px 0 6px;font-size:13px">${pickL({ en: 'Sunnah Deeds That Benefit the Deceased:', ro: 'Masnoon Aamal jo Marhumeen ko Faida Pahunchate Hain:', hi: 'Sunnah Aamal jo Marhumeen ko Faida Dete Hain:', ar: 'أعمال ينتفع بها الميت:', ur: 'مرحومین کو فائدہ پہنچانے والے اعمال:' })}</b>
      <div class="checklist" style="grid-template-columns:1fr">
        ${ISAL_DEEDS.map((deed, i) => `
          <label class="checkline">
            <input type="checkbox" class="isal-check" data-ichi="${i}" ${savedChecks[i] ? 'checked' : ''}>
            <span>${pickL(deed)}</span>
          </label>
        `).join('')}
      </div>
      <div style="margin-top:12px">
        <input id="isalNameInput" class="search" style="margin-bottom:8px" placeholder="${l === 'ro' || l === 'hi' ? 'Marhum / Marhumah ka naam (optional)…' : 'Loved one’s name (optional)…'}" value="${savedName.replace(/"/g, '&quot;')}">
        <div class="actions" style="margin-top:4px">
          <button class="btn" id="isalDedicateBtn">${ui('dedicateBtn')}</button>
          <button class="btn soft" id="isalShareBtn">${ui('shareSadaqah')}</button>
        </div>
      </div>
    </div>
  `;

  ISAL_DUAS.forEach((d, idx) => {
    wireAudioBar($(`isalAudio${idx}`), `isal-${idx}`, { arabic: d.a });
  });

  box.querySelectorAll('.isal-check').forEach((chk) => {
    chk.addEventListener('change', () => {
      const checks = Array.from(box.querySelectorAll('.isal-check')).map((el) => (el as HTMLInputElement).checked);
      try { localStorage.setItem('alq_isal_deeds', JSON.stringify(checks)); } catch { /* ignore */ }
    });
  });

  $('isalNameInput')?.addEventListener('input', (e) => {
    try { localStorage.setItem('alq_isal_name', (e.target as HTMLInputElement).value); } catch { /* ignore */ }
  });

  $('isalDedicateBtn')?.addEventListener('click', () => {
    const tasbihCount = Number($('tasbihCount')?.textContent || 0);
    const add = tasbihCount > 0 ? tasbihCount : 33;
    const nextTotal = dedicatedTotal + add;
    const person = ($('isalNameInput') as HTMLInputElement | null)?.value.trim() || 'our departed parents & loved ones';
    try { localStorage.setItem('alq_isal_count', String(nextTotal)); } catch { /* ignore */ }
    showToast(`${ui('dedicatedMsg')} ${person} (+${add})`);
    renderIsalSawab();
  });

  $('isalShareBtn')?.addEventListener('click', () => {
    const person = ($('isalNameInput') as HTMLInputElement | null)?.value.trim();
    const d = ISAL_DUAS[0];
    const extra = person ? `🤍 Dedicated as Sadaqah Jariyah on behalf of: ${person}` : '🤍 Dedicated as Sadaqah Jariyah for our departed parents & loved ones';
    shareMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref, extra));
  });
}

// 3c. Mumbai Prayer Times, Next-Prayer Countdown & Qiblah Compass (100% Offline)
let prayerTimerId: number | undefined;
function getAsrMethod(): 'hanafi' | 'shafi' {
  try {
    return localStorage.getItem('alq_asr_method') === 'shafi' ? 'shafi' : 'hanafi';
  } catch {
    return 'hanafi';
  }
}

function renderPrayerTimes() {
  const box = $('prayerTimesBox');
  if (!box) return;
  const l = getLang();
  const method = getAsrMethod();
  const now = new Date();
  const times = computeMumbaiPrayerTimes(now, method);
  const qiblahDeg = getMumbaiQiblahBearing().toFixed(1);

  const slots: { key: keyof typeof times; label: LStr; isPrayer: boolean }[] = [
    { key: 'fajr', label: { en: 'Fajr', ro: 'Fajr', hi: 'Fajr', ar: 'الفجر', ur: 'فجر' }, isPrayer: true },
    { key: 'sunrise', label: { en: 'Sunrise', ro: 'Tulu-e-Aaftab', hi: 'Tuloo', ar: 'الشروق', ur: 'طلوع' }, isPrayer: false },
    { key: 'dhuhr', label: { en: 'Dhuhr', ro: 'Zuhr', hi: 'Zuhr', ar: 'الظهر', ur: 'ظہر' }, isPrayer: true },
    { key: 'asr', label: { en: 'Asr', ro: 'Asr', hi: 'Asr', ar: 'العصر', ur: 'عصر' }, isPrayer: true },
    { key: 'maghrib', label: { en: 'Maghrib', ro: 'Maghrib', hi: 'Maghrib', ar: 'المغرب', ur: 'مغرب' }, isPrayer: true },
    { key: 'isha', label: { en: 'Isha', ro: 'Isha', hi: 'Isha', ar: 'العشاء', ur: 'عشاء' }, isPrayer: true }
  ];

  const nowMs = Date.now();
  let nextSlot = slots.find((s) => s.isPrayer && times[s.key] > nowMs);
  let nextMs = nextSlot ? times[nextSlot.key] : 0;
  if (!nextSlot) {
    const tomorrow = computeMumbaiPrayerTimes(new Date(nowMs + 86400000), method);
    nextSlot = slots[0];
    nextMs = tomorrow.fajr;
  }

  const headTitle: LStr = {
    en: '🕌 Mumbai Salah Times & Qiblah',
    ro: '🕌 Mumbai Auqat-e-Namaz aur Qiblah',
    hi: '🕌 Mumbai Namaz Timings aur Qiblah',
    ar: '🕌 مواقيت الصلاة في مومباي والقبلة',
    ur: '🕌 ممبئی اوقاتِ نماز اور قبلہ'
  };

  box.innerHTML = `
    <div class="card sage">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div>
          <strong style="font-size:14.5px;color:#3d5747">${pickL(headTitle)}</strong>
          <div class="subtle" id="nextPrayerCountdown">Loading next prayer…</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn soft" id="prayerAlertsJumpBtn" style="padding:5px 10px;font-size:11.5px;min-height:34px;white-space:nowrap">🔔 Salah Alerts</button>
          <div class="voice-switch" role="group" aria-label="Asr juristic method">
            <button type="button" class="voice-btn ${method === 'hanafi' ? 'active' : ''}" data-asr="hanafi">Hanafi</button>
            <button type="button" class="voice-btn ${method === 'shafi' ? 'active' : ''}" data-asr="shafi">Shafi‘i</button>
          </div>
        </div>
      </div>
      <div class="prayer-grid">
        ${slots.map((s) => `
          <div class="prayer-cell ${nextSlot?.key === s.key ? 'next' : ''}">
            <b>${pickL(s.label)}</b>
            <span>${formatTimeIST(times[s.key])}</span>
          </div>
        `).join('')}
      </div>
      <div class="qiblah-bar">
        <div>
          <strong style="font-size:12.5px">🧭 Qiblah Direction (Mumbai)</strong>
          <div class="subtle">${qiblahDeg}° West-Northwest (WNW) toward Makkah</div>
        </div>
        <div class="compass-ring" title="${qiblahDeg}° WNW">
          <div class="compass-needle" style="transform:rotate(${qiblahDeg}deg)">▲</div>
          <span style="font-size:9px;color:var(--muted);margin-top:16px">N</span>
        </div>
      </div>
    </div>
  `;

  $('prayerAlertsJumpBtn')?.addEventListener('click', () => {
    streakNotifyCtrl?.openNotifications();
  });

  box.querySelectorAll('[data-asr]').forEach((b) => {
    b.addEventListener('click', () => {
      const m = (b as HTMLElement).dataset.asr === 'shafi' ? 'shafi' : 'hanafi';
      try { localStorage.setItem('alq_asr_method', m); } catch { /* ignore */ }
      renderPrayerTimes();
    });
  });

  const tickNext = () => {
    const el = $('nextPrayerCountdown');
    if (!el || !nextSlot) return;
    const diff = Math.max(0, nextMs - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pName = pickL(nextSlot.label);
    el.textContent = l === 'hi' || l === 'ro'
      ? `Agli Namaz: ${pName} · ${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s baqi`
      : l === 'ar'
        ? `الصلاة القادمة: ${pName} بعد ${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
        : l === 'ur'
          ? `اگلی نماز: ${pName} · ${h} گھنٹے ${String(m).padStart(2, '0')} منٹ ${String(s).padStart(2, '0')} سیکنڈ باقی`
          : `Next: ${pName} in ${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  };
  tickNext();
  window.clearInterval(prayerTimerId);
  prayerTimerId = window.setInterval(tickNext, 1000);
}

let curDawahHadith = 0;

function renderDawahFront() {
  const box = $('dawahFrontBox');
  if (!box) return;

  const secTitle = pickL({
    en: '🌿 Deen Da‘wah — Call with Wisdom',
    ro: '🌿 Da‘wat-e-Deen — Hikmat ke Saath Bulana',
    hi: '🌿 Deen Da‘wah — Hikmat ke Saath Dawat',
    ar: '🌿 الدعوة إلى الله بالحكمة',
    ur: '🌿 دعوتِ دین — حکمت کے ساتھ بلانا'
  });
  const ayLabel = pickL({
    en: 'Qur’an on Da‘wah',
    ro: 'Da‘wat-e-Deen ki Aayat',
    hi: 'Da‘wah ki Aayat',
    ar: 'آية الدعوة إلى الله',
    ur: 'دعوتِ دین کی آیت'
  });
  const hadLabel = pickL({
    en: 'Hadith on Da‘wah',
    ro: 'Da‘wat-e-Deen ki Hadith',
    hi: 'Da‘wah ki Hadith',
    ar: 'حديث في فضل الدعوة',
    ur: 'دعوتِ دین کی حدیث'
  });

  const dh = DAWAH_HADITHS[curDawahHadith];

  box.innerHTML = `
    <div class="section-head" style="margin-top:8px">
      <h3>${secTitle}</h3>
      <span class="subtle">${curDawahHadith + 1} / ${DAWAH_HADITHS.length}</span>
    </div>
    <div class="card gold">
      <div class="subtle" style="font-weight:700;margin-bottom:4px">📖 ${ayLabel}</div>
      <div class="arabic" style="font-size:23px">${DAWAH_AYAH.a}</div>
      <div class="translit">${DAWAH_AYAH.tr}</div>
      <div class="translation">${pickL(DAWAH_AYAH.m)}</div>
      <div class="ref">${DAWAH_AYAH.ref}</div>
      <div id="dawahAyahAudio"></div>
      <div class="actions">
        <button type="button" class="btn soft" id="dawahAyahShare">${ui('share')}</button>
        <button type="button" class="btn outline" id="dawahAyahCopy">${ui('copy')}</button>
      </div>
    </div>
    <div class="card lav">
      <div class="subtle" style="font-weight:700;margin-bottom:4px">🌿 ${hadLabel}</div>
      <div class="arabic" style="font-size:23px">${dh.a}</div>
      <div class="translit">${dh.tr}</div>
      <div class="hadith-text">${pickL(dh.m)}</div>
      <div class="ref">${dh.ref}</div>
      <div id="dawahHadithAudio"></div>
      <div class="actions">
        <button type="button" class="btn" id="dawahHadithNext">${ui('another')}</button>
        <button type="button" class="btn soft" id="dawahHadithShare">${ui('share')}</button>
        <button type="button" class="btn outline" id="dawahHadithCopy">${ui('copy')}</button>
      </div>
    </div>
  `;

  wireAudioBar($('dawahAyahAudio'), 'dawah-ayah-16-125', { arabic: DAWAH_AYAH.a, ayahCode: DAWAH_AYAH.ayahCode });
  wireAudioBar($('dawahHadithAudio'), `dawah-hadith-${curDawahHadith}`, { arabic: dh.a });

  $('dawahAyahShare')?.addEventListener('click', () => {
    shareMessage(buildShareMessage(DAWAH_AYAH.a, DAWAH_AYAH.tr, pickL(DAWAH_AYAH.m), DAWAH_AYAH.ref));
  });
  $('dawahAyahCopy')?.addEventListener('click', () => {
    copyMessage(buildShareMessage(DAWAH_AYAH.a, DAWAH_AYAH.tr, pickL(DAWAH_AYAH.m), DAWAH_AYAH.ref));
  });
  $('dawahHadithNext')?.addEventListener('click', () => {
    curDawahHadith = (curDawahHadith + 1) % DAWAH_HADITHS.length;
    renderDawahFront();
  });
  $('dawahHadithShare')?.addEventListener('click', () => {
    shareMessage(buildShareMessage(dh.a, dh.tr, pickL(dh.m), dh.ref));
  });
  $('dawahHadithCopy')?.addEventListener('click', () => {
    copyMessage(buildShareMessage(dh.a, dh.tr, pickL(dh.m), dh.ref));
  });
}

function renderEnhancedHome() {
  renderJummahBanner();
  renderRamadanCountdown();
  renderPrayerTimes();

  const l = getLang();
  const dayIdx = getDailyDateIndex();

  // Automatic 24-hour rotation using calendar day of the year
  activeDailyAyah = CURATED_35_AYAHS[dayIdx % CURATED_35_AYAHS.length];
  activeDailyHadith = CURATED_65_HADITHS[dayIdx % CURATED_65_HADITHS.length];

  // 1. Ayah Reflect
  if ($('ayahArabic')) $('ayahArabic')!.textContent = activeDailyAyah.a;
  if ($('ayahTranslit')) $('ayahTranslit')!.textContent = activeDailyAyah.tr;
  if ($('ayahMeaning')) $('ayahMeaning')!.textContent = activeDailyAyah[l] || activeDailyAyah.en;
  
  if ($('ayahRef')) {
    $('ayahRef')!.innerHTML = `
      <div style="font-weight:600;color:var(--text);margin-bottom:2px">
        📖 ${activeDailyAyah.surahName} (${activeDailyAyah.surahNum}:${activeDailyAyah.ayahNum})
      </div>
      <div class="subtle" style="font-size:12px">
        Translation Edition: ${activeDailyAyah.edition}
      </div>
    `;
  }

  if ($('ayahTafsir')) {
    const tafsirText = activeDailyAyah.tafsir[l] || activeDailyAyah.tafsir.en;
    $('ayahTafsir')!.innerHTML = `
      <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(184,115,138,0.25)">
        <div style="font-weight:600;color:#8a4d65;margin-bottom:2px">📚 Tafsir Excerpt</div>
        <p style="margin:2px 0 4px;font-size:13px;line-height:1.55;color:var(--text)">${tafsirText}</p>
        <div class="subtle" style="font-size:11.5px">Source: ${activeDailyAyah.tafsirSource}</div>
      </div>
    `;
  }

  wireAudioBar($('ayahAudio'), 'daily-ayah', {
    arabic: activeDailyAyah.a,
    ayahCode: activeDailyAyah.ayahCode,
    surahNum: activeDailyAyah.surahNum
  });

  // 2. Daily Hadith
  if ($('hadithArabic')) $('hadithArabic')!.textContent = activeDailyHadith.a;
  if ($('hadithTranslit')) $('hadithTranslit')!.textContent = activeDailyHadith.tr;
  if ($('hadithText')) $('hadithText')!.textContent = activeDailyHadith[l] || activeDailyHadith.en;

  if ($('hadithRef')) {
    $('hadithRef')!.innerHTML = `
      <div style="font-weight:600;color:var(--text);margin-bottom:2px">
        📖 ${activeDailyHadith.book} · ${activeDailyHadith.chapter}
      </div>
      <div class="subtle" style="font-size:12px;margin-top:2px">
        Hadith: ${activeDailyHadith.hadithNum} · Grade: <strong style="color:#4a7a58">${activeDailyHadith.grade}</strong>
      </div>
    `;
  }

  wireAudioBar($('hadithAudio'), 'daily-hadith', { arabic: activeDailyHadith.a });

  // Asynchronous Public API hydration (api.alquran.cloud and Hadith API)
  fetchLiveDailyAyah(dayIdx, l).then((res) => {
    if (res && res.ayah) {
      activeDailyAyah = res.ayah;
      if ($('ayahArabic')) $('ayahArabic')!.textContent = res.ayah.a;
      if ($('ayahMeaning')) $('ayahMeaning')!.textContent = res.ayah[l] || res.ayah.en;
      if ($('ayahRef')) {
        $('ayahRef')!.innerHTML = `
          <div style="font-weight:600;color:var(--text);margin-bottom:2px">
            📖 ${res.ayah.surahName} (${res.ayah.surahNum}:${res.ayah.ayahNum})
          </div>
          <div class="subtle" style="font-size:12px">
            Translation Edition: ${res.ayah.edition} · ${res.sourceLabel}
          </div>
        `;
      }
    }
  }).catch(() => {});

  fetchLiveDailyHadith(dayIdx, l).then((res) => {
    if (res && res.hadith) {
      activeDailyHadith = res.hadith;
      if ($('hadithRef')) {
        $('hadithRef')!.innerHTML = `
          <div style="font-weight:600;color:var(--text);margin-bottom:2px">
            📖 ${res.hadith.book} · ${res.hadith.chapter}
          </div>
          <div class="subtle" style="font-size:12px;margin-top:2px">
            Hadith: ${res.hadith.hadithNum} · Grade: <strong style="color:#4a7a58">${res.hadith.grade}</strong>
          </div>
        `;
      }
    }
  }).catch(() => {});

  renderDhikrBulletList();
  renderIsalSawab();
}

// Wire mood dua audio + Mental Healing shortcut when Anxious or Sad is tapped
function syncMoodHealingButton() {
  const btn = $('moodHealingBtn') as HTMLButtonElement | null;
  if (!btn) return;
  const ar = $('duaArabic')?.textContent || '';
  const needsHealing = ar.includes('حَسْبُنَا اللَّهُ') || ar.includes('لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ');
  btn.textContent = ui('openHealingBtn');
  btn.classList.toggle('hidden', !needsHealing);
}

function wireMoodObserver() {
  const box = $('moodButtons');
  if (box) {
    box.addEventListener('click', () => {
      window.setTimeout(() => {
        const ar = $('duaArabic')?.textContent || '';
        if (ar) wireAudioBar($('duaAudio'), 'mood-dua', { arabic: ar });
        syncMoodHealingButton();
      }, 20);
    });
  }
  $('moodHealingBtn')?.addEventListener('click', () => {
    if (typeof W.showPage === 'function') {
      W.showPage('healing');
    }
  });
}

const EXPLORE_SUBPAGES = new Set([
  'healing',
  'games',
  'wuduSalah',
  'names',
  'duas',
  'durood',
  'surahs',
  'jannah',
  'seerah',
  'caliphs',
  'wallpapers',
  'sources'
]);

function ensureExploreBackBars() {
  const label = ui('backToExplore');
  EXPLORE_SUBPAGES.forEach((pageId) => {
    const sec = $(pageId);
    if (!sec) return;
    let bar = sec.querySelector('.explore-back-bar') as HTMLElement | null;
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'explore-back-bar';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'explore-back-btn';
      btn.addEventListener('click', () => {
        if (typeof W.showPage === 'function') W.showPage('explore');
      });
      bar.appendChild(btn);
      sec.insertBefore(bar, sec.firstChild);
    }
    const btn = bar.querySelector('.explore-back-btn');
    if (btn) btn.textContent = label;
  });
}

function renderExplorePage() {
  const box = $('exploreBody');
  if (!box) return;

  interface ExploreCardDef {
    page: string;
    icon: string;
    tone: 'pink' | 'sage' | 'lav' | 'gold';
    title: LStr;
    desc: LStr;
    cta: LStr;
  }

  const featuredCards: ExploreCardDef[] = [
    {
      page: 'healing',
      icon: '🌸❤️‍🩹',
      tone: 'pink',
      title: {
        en: 'Mental Healing & Peace',
        ro: 'Zehni Sukoon aur Shifa',
        hi: 'Mental Healing & Sukoon',
        ar: 'السكينة والشفاء النفسي',
        ur: 'ذہنی سکون اور شفاء'
      },
      desc: {
        en: 'Islamic psychology, calm 4-4-6 breathing dhikr, Prophetic Ruqyah & caring support for low or anxious days.',
        ro: 'Islami nafsiyat, pur-sukoon saans o zikr, Masnoon Ruqyah aur ghabrahat/udasi mein madad.',
        hi: 'Islamic psychology, calm breathing zikr, masnoon Ruqyah aur ghabrahat mein madad.',
        ar: 'علم النفس الإسلامي، وتنفس الذكر الهادئ، والرقية النبوية، والدعم للقلق والحزن.',
        ur: 'اسلامی نفسیات، پُرسکون سانس و ذکر، مسنون رقیہ اور اضطراب و اداسی میں سہارا۔'
      },
      cta: {
        en: 'Open Healing Sanctuary →',
        ro: 'Healing Sanctuary Kholein →',
        hi: 'Healing Kholein →',
        ar: 'افتحي السكينة ←',
        ur: 'شفاء و سکون کھولیں ←'
      }
    },
    {
      page: 'games',
      icon: '🎮',
      tone: 'sage',
      title: {
        en: 'Islamic & Deen Games',
        ro: 'Deeni aur Family Games',
        hi: 'Islamic & Deen Games',
        ar: 'الألعاب الدينية والعائلية',
        ur: 'دینی اور فیملی کھیل'
      },
      desc: {
        en: 'Kids & family trivia, Legacy Match, Sunnah scramble, Seerah timeline, riddles & Dhikr sprint.',
        ro: 'Bachon aur family ke liye Trivia, Memory, Scramble, Seerah timeline aur Deeni paheliyan.',
        hi: 'Kids & family trivia, Memory, Scramble, Seerah timeline aur Deeni paheliyan.',
        ar: 'مسابقات للأطفال والعائلة، مطابقة الذاكرة، ترتيب السيرة وألغاز دينية.',
        ur: 'بچوں اور فیملی کے لیے سوالات، میموری، ترتیبِ سیرت اور دینی پہیلیاں۔'
      },
      cta: {
        en: 'Play Deen Games →',
        ro: 'Deen Games Khelein →',
        hi: 'Games Khelein →',
        ar: 'العبوا الآن ←',
        ur: 'دینی کھیل کھیلیں ←'
      }
    }
  ];

  const gridCards: ExploreCardDef[] = [
    {
      page: 'wuduSalah',
      icon: '💧',
      tone: 'sage',
      title: {
        en: 'Wudu & Salah Guide',
        ro: 'Wudu aur Namaz Guide',
        hi: 'Wudu & Namaz Guide',
        ar: 'دليل الوضوء والصلاة',
        ur: 'وضو اور نماز گائیڈ'
      },
      desc: {
        en: 'Step-by-step Wudu, Salah, Ghusl & Mumbai prayer times',
        ro: 'Aasan Wudu, Namaz, Ghusl aur auqat-e-namaz',
        hi: 'Aasan Wudu, Namaz, Ghusl aur prayer timings',
        ar: 'شرح الوضوء والصلاة والغسل ومواقيت الصلاة',
        ur: 'وضو، نماز، غسل اور اوقاتِ نماز کا مکمل طریقہ'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'names',
      icon: 'الله',
      tone: 'gold',
      title: {
        en: 'Asma ul Husna',
        ro: 'Asma-ul-Husna (99 Naam)',
        hi: '99 Names of Allah',
        ar: 'أسماء الله الحسنى',
        ur: 'اسمائے حسنیٰ (۹۹ نام)'
      },
      desc: {
        en: '99 Names with meanings, Qur’an ayahs & personal duas',
        ro: '99 Naam maani, Qur’ani aayat aur duaon ke saath',
        hi: '99 Naam matlab, ayahs aur duas ke saath',
        ar: '٩٩ اسمًا مع المعاني والآيات والأدعية',
        ur: '۹۹ نام، معانی، آیات اور مسنون دعاؤں کے ساتھ'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'duas',
      icon: '🤲',
      tone: 'pink',
      title: {
        en: 'Duas & 40 Rabbana',
        ro: 'Duayein aur 40 Rabbana',
        hi: 'Duas aur 40 Rabbana',
        ar: 'الأدعية و٤٠ ربنا',
        ur: 'دعائیں اور ۴۰ ربنا'
      },
      desc: {
        en: 'Daily duas, Prophets’ duas, 40 Rabbana & Isal-e-Sawab',
        ro: 'Rozmarra, Anbiya ki duayein, 40 Rabbana aur Isal-e-Sawab',
        hi: 'Daily, Anbiya ki duayein, 40 Rabbana aur Isal-e-Sawab',
        ar: 'أدعية يومية، أدعية الأنبياء، ٤٠ ربنا وإهداء الثواب',
        ur: 'روزمرہ دعائیں، انبیاء کی دعائیں، ۴۰ ربنا اور ایصالِ ثواب'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'durood',
      icon: 'ﷺ',
      tone: 'lav',
      title: {
        en: 'Durood Sharif',
        ro: 'Durood Sharif',
        hi: 'Durood Sharif',
        ar: 'الصلاة على النبي ﷺ',
        ur: 'درود شریف'
      },
      desc: {
        en: 'Salawat, Jummah reminders & live Durood counter',
        ro: 'Durood-e-Ibrahimi, Jummah yaaddihani aur counter',
        hi: 'Durood-e-Ibrahimi, Jummah reminder aur counter',
        ar: 'صيغ الصلاة على النبي وفضل الجمعة والعدّاد',
        ur: 'درودِ ابراہیمی، جمعہ یاددہانی اور کاؤنٹر'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'surahs',
      icon: '📖',
      tone: 'gold',
      title: {
        en: 'Short Surahs & Khatam',
        ro: 'Chhoti Suratein aur Khatam',
        hi: 'Short Surahs & Khatam',
        ar: 'قصار السور والختمة',
        ur: 'مختصر سورتیں اور ختم'
      },
      desc: {
        en: 'Al-Fatihah, Qul surahs with tafsir, audio & Juz tracker',
        ro: 'Surah Al-Fatihah, tafsir, audio aur 30 Parah tracker',
        hi: 'Al-Fatihah, tafsir, audio aur 30 Juz tracker',
        ar: 'الفاتحة وقصار السور بالتفسير والتلاوة ومتابعة الختمة',
        ur: 'سورۃ الفاتحہ، مختصر سورتیں، تفسیر اور ۳۰ پارہ ٹریکر'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'jannah',
      icon: '✿',
      tone: 'pink',
      title: {
        en: 'Jannah & Sunnah',
        ro: 'Jannat aur Sunnatein',
        hi: 'Jannah & Sunnah',
        ar: 'الجنة والسنة',
        ur: 'جنت اور سنتیں'
      },
      desc: {
        en: 'Women of Jannah, Hereafter reflections & daily Sunnahs',
        ro: 'Jannat ki Khawateen, Akhirat aur rozmarra Sunnatein',
        hi: 'Jannah ki auratein, Akhirat aur roz ki Sunnatein',
        ar: 'نساء أهل الجنة ووصف الجنة والنار والسنن اليومية',
        ur: 'جنت کی خواتین، آخرت کا تذکرہ اور روزمرہ سنتیں'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'seerah',
      icon: '🕋',
      tone: 'sage',
      title: {
        en: 'Seerah & Wives',
        ro: 'Seerat aur Azwaj (RA)',
        hi: 'Seerah & Azwaj (RA)',
        ar: 'السيرة وأمهات المؤمنين',
        ur: 'سیرت اور امہات المؤمنینؓ'
      },
      desc: {
        en: 'Life of the Prophet ﷺ & Mothers of the Believers',
        ro: 'Hayaat-e-Tayyibah ﷺ aur Ummahat-ul-Momineen',
        hi: 'Nabi ﷺ ki zindagi aur Azwaj-e-Mutahharat',
        ar: 'مختصر السيرة النبوية وسير أمهات المؤمنين',
        ur: 'سیرتِ نبوی ﷺ اور ازواجِ مطہراتؓ'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'caliphs',
      icon: '🛡',
      tone: 'lav',
      title: {
        en: 'Four Caliphs (RA)',
        ro: 'Chaar Khulafa (RA)',
        hi: 'Four Caliphs (RA)',
        ar: 'الخلفاء الراشدون',
        ur: 'خلفائے راشدینؓ'
      },
      desc: {
        en: 'Abu Bakr, Umar, Uthman & Ali (RA) — lives and legacy',
        ro: 'Hazrat Abu Bakr, Umar, Uthman aur Ali (RA) ke waqiat',
        hi: 'Abu Bakr, Umar, Uthman aur Ali (RA) ki zindagi',
        ar: 'سير أبو بكر وعمر وعثمان وعلي رضي الله عنهم',
        ur: 'ابوبکر، عمر، عثمان اور علی رضی اللہ عنہم کی حیات'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'wallpapers',
      icon: '🖼',
      tone: 'pink',
      title: {
        en: 'Wallpapers & Board',
        ro: 'Wallpapers aur Dua Board',
        hi: 'Wallpapers & Dua Board',
        ar: 'الخلفيات ولوحة الأدعية',
        ur: 'وال پیپرز اور دعا بورڈ'
      },
      desc: {
        en: 'Face-free pastel Islamic art & downloadable Dua Board',
        ro: 'Be-tasveer pastel art aur download hone wala Dua Board',
        hi: 'Bina chehre ke pastel art aur Dua Vision Board',
        ar: 'خلفيات باستيل خالية من الصور ولوحة أدعية قابلة للتحميل',
        ur: 'بغیر تصویر پیسٹل آرٹ اور ڈاؤن لوڈ ہونے والا دعا بورڈ'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    },
    {
      page: 'sources',
      icon: '📚',
      tone: 'gold',
      title: {
        en: 'Authentic Sources',
        ro: 'Mustanad Hawale',
        hi: 'Authentic Sources',
        ar: 'المصادر الموثوقة',
        ur: 'مستند مصادر'
      },
      desc: {
        en: 'Classical Tafsir, Sahih Hadith, Hisn al-Muslim & references',
        ro: 'Tafseer, Sahih Ahadith aur Hisn-ul-Muslim ke hawale',
        hi: 'Tafsir, Sahih Hadith aur Hisn al-Muslim references',
        ar: 'كتب التفسير والصحيحين وحصن المسلم والمراجع',
        ur: 'تفسیر، صحاح ستہ اور حصن المسلم کے مستند حوالے'
      },
      cta: { en: 'Open →', ro: 'Kholein →', hi: 'Kholein →', ar: 'فتح ←', ur: 'کھولیں ←' }
    }
  ];

  const renderCard = (c: ExploreCardDef, featured: boolean) => `
    <button type="button" class="explore-card ${c.tone}${featured ? ' featured' : ''}" data-explore-target="${c.page}">
      <div style="display:flex;align-items:flex-start;gap:12px;width:100%">
        <span class="explore-ico-wrap" ${c.icon === 'الله' ? 'style="font-family:Amiri,serif;font-weight:700;font-size:21px"' : ''}>${c.icon}</span>
        <div style="flex:1;min-width:0">
          <div class="explore-card-title">${pickL(c.title)}</div>
          <div class="explore-card-desc" style="margin-top:4px">${pickL(c.desc)}</div>
        </div>
      </div>
      <div class="explore-card-link">${pickL(c.cta)}</div>
    </button>
  `;

  const featHeading: LStr = {
    en: 'Featured Sanctuary Spaces',
    ro: 'Khas Goshe (Featured)',
    hi: 'Featured Sections',
    ar: 'أقسام مميزة',
    ur: 'نمایاں گوشے'
  };
  const allHeading: LStr = {
    en: 'All Guides & Knowledge',
    ro: 'Tamam Guides aur Ilmi Sections',
    hi: 'All Guides & Knowledge',
    ar: 'جميع الأدلة والمعرفة',
    ur: 'تمام گائیڈز اور دینی علوم'
  };

  box.innerHTML = `
    <div class="section-head" style="margin-top:4px"><h3>✨ ${pickL(featHeading)}</h3></div>
    <div class="explore-featured-grid">
      ${featuredCards.map((c) => renderCard(c, true)).join('')}
    </div>
    <div class="section-head"><h3>🌿 ${pickL(allHeading)}</h3></div>
    <div class="explore-grid">
      ${gridCards.map((c) => renderCard(c, false)).join('')}
    </div>
  `;

  box.querySelectorAll('[data-explore-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = (btn as HTMLElement).dataset.exploreTarget;
      if (target && typeof W.showPage === 'function') {
        W.showPage(target);
      }
    });
  });
}

// Bullet-type Dhikr List & Interactive Counter (No dropdown)
let activeDhikrIdx = 0;
let dhikrCounts: Record<number, number> = {};
try {
  dhikrCounts = JSON.parse(localStorage.getItem('alq_dhikr') || '{}');
} catch (e) {
  dhikrCounts = {};
}

function saveDhikrCounts() {
  try {
    localStorage.setItem('alq_dhikr', JSON.stringify(dhikrCounts));
  } catch (e) {}
}

function updateActiveDhikrDisplay() {
  const item = DHIKR_ITEMS[activeDhikrIdx] || DHIKR_ITEMS[0];
  const count = dhikrCounts[activeDhikrIdx] || 0;
  if ($('dhikrAr')) $('dhikrAr')!.textContent = item.a;
  if ($('dhikrTr')) $('dhikrTr')!.textContent = item.tr;
  if ($('tasbihCount')) $('tasbihCount')!.textContent = String(count);
  if ($('dhikrTarget')) $('dhikrTarget')!.textContent = `Suggested: ${item.t}×`;

  const sel = $('dhikrSel') as HTMLSelectElement | null;
  if (sel) sel.value = String(activeDhikrIdx);
}

function renderDhikrBulletList() {
  const container = $('dhikrBulletList');
  if (!container) return;

  try {
    dhikrCounts = JSON.parse(localStorage.getItem('alq_dhikr') || '{}');
  } catch (e) {}

  container.innerHTML = DHIKR_ITEMS.map((item, idx) => {
    const isActive = idx === activeDhikrIdx;
    const cnt = dhikrCounts[idx] || 0;
    const localizedLabel = pickL(item.label) || item.tr;
    return `
      <div class="dhikr-bullet-item ${isActive ? 'active' : ''}" data-didx="${idx}" role="button" tabindex="0" aria-label="Select and count ${item.tr}">
        <div class="dhikr-bullet-left">
          <span class="dhikr-bullet-dot">${isActive ? '●' : '•'}</span>
          <div>
            <div class="dhikr-bullet-title">${localizedLabel}</div>
            <div class="dhikr-bullet-ar">${item.a}</div>
          </div>
        </div>
        <div class="dhikr-bullet-meta">
          <span class="subtle">${item.t}×</span>
          <span class="dhikr-count-badge" id="dhikrBadge-${idx}">${cnt}</span>
          <button class="btn soft" data-dinc="${idx}" style="padding:4px 9px;font-size:11px;border-radius:10px" title="Tap to count ＋1">＋1</button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.dhikr-bullet-item').forEach((el) => {
    el.addEventListener('click', (e) => {
      const incBtn = (e.target as HTMLElement).closest('[data-dinc]');
      const idx = Number((el as HTMLElement).dataset.didx || 0);
      activeDhikrIdx = idx;
      if (incBtn) {
        dhikrCounts[idx] = (dhikrCounts[idx] || 0) + 1;
        saveDhikrCounts();
        streakNotifyCtrl?.recordActivity('dhikr', true);
      }
      updateActiveDhikrDisplay();
      renderDhikrBulletList();
    });
  });

  updateActiveDhikrDisplay();
}

W.pickDhikr = function () {
  const sel = $('dhikrSel') as HTMLSelectElement | null;
  if (sel) activeDhikrIdx = Number(sel.value || 0);
  updateActiveDhikrDisplay();
  renderDhikrBulletList();
};

W.countTasbih = function () {
  dhikrCounts[activeDhikrIdx] = (dhikrCounts[activeDhikrIdx] || 0) + 1;
  saveDhikrCounts();
  streakNotifyCtrl?.recordActivity('dhikr', true);
  updateActiveDhikrDisplay();
  const badge = $(`dhikrBadge-${activeDhikrIdx}`);
  if (badge) badge.textContent = String(dhikrCounts[activeDhikrIdx]);
  document.querySelectorAll('.dhikr-bullet-item').forEach((item) => {
    const isCur = (item as HTMLElement).dataset.didx === String(activeDhikrIdx);
    item.classList.toggle('active', isCur);
    const dot = item.querySelector('.dhikr-bullet-dot');
    if (dot) dot.textContent = isCur ? '●' : '•';
  });
};

W.resetTasbih = function () {
  dhikrCounts[activeDhikrIdx] = 0;
  saveDhikrCounts();
  updateActiveDhikrDisplay();
  const badge = $(`dhikrBadge-${activeDhikrIdx}`);
  if (badge) badge.textContent = '0';
};


// Override copyText / shareText with WhatsApp-ready messages and toast with exact citations
W.copyText = function (kind: string) {
  if (kind === 'ayah') {
    const l = getLang();
    const meaning = activeDailyAyah[l] || activeDailyAyah.en;
    const ref = `📖 ${activeDailyAyah.surahName} (${activeDailyAyah.surahNum}:${activeDailyAyah.ayahNum}) · Edition: ${activeDailyAyah.edition}`;
    const tafsir = `📚 Tafsir Ibn Kathir: ${activeDailyAyah.tafsir[l] || activeDailyAyah.tafsir.en} (Source: ${activeDailyAyah.tafsirSource})`;
    copyMessage(buildShareMessage(activeDailyAyah.a, activeDailyAyah.tr, meaning, ref, tafsir));
  } else if (kind === 'hadith') {
    const l = getLang();
    const text = activeDailyHadith[l] || activeDailyHadith.en;
    const ref = `📖 ${activeDailyHadith.book} · ${activeDailyHadith.chapter} (${activeDailyHadith.hadithNum}) — Grade: ${activeDailyHadith.grade}`;
    copyMessage(buildShareMessage(activeDailyHadith.a, activeDailyHadith.tr, text, ref));
  } else {
    const ar = $('duaArabic')?.textContent || '';
    const tr = $('duaTranslit')?.textContent || '';
    const m = $('duaMeaning')?.textContent || '';
    const r = $('duaRef')?.textContent || '';
    copyMessage(buildShareMessage(ar, tr, m, r));
  }
};

W.shareText = function (kind: string) {
  if (kind === 'ayah') {
    const l = getLang();
    const meaning = activeDailyAyah[l] || activeDailyAyah.en;
    const ref = `📖 ${activeDailyAyah.surahName} (${activeDailyAyah.surahNum}:${activeDailyAyah.ayahNum}) · Edition: ${activeDailyAyah.edition}`;
    const tafsir = `📚 Tafsir Ibn Kathir: ${activeDailyAyah.tafsir[l] || activeDailyAyah.tafsir.en} (Source: ${activeDailyAyah.tafsirSource})`;
    shareMessage(buildShareMessage(activeDailyAyah.a, activeDailyAyah.tr, meaning, ref, tafsir));
  } else if (kind === 'hadith') {
    const l = getLang();
    const text = activeDailyHadith[l] || activeDailyHadith.en;
    const ref = `📖 ${activeDailyHadith.book} · ${activeDailyHadith.chapter} (${activeDailyHadith.hadithNum}) — Grade: ${activeDailyHadith.grade}`;
    shareMessage(buildShareMessage(activeDailyHadith.a, activeDailyHadith.tr, text, ref));
  } else {
    const ar = $('duaArabic')?.textContent || '';
    const tr = $('duaTranslit')?.textContent || '';
    const m = $('duaMeaning')?.textContent || '';
    const r = $('duaRef')?.textContent || '';
    shareMessage(buildShareMessage(ar, tr, m, r));
  }
};

W.copyCreator = function () {
  const ar = 'اللَّهُمَّ بَارِكْ لِمَنْ سَاهَمَ فِي هَذَا الْعَمَلِ، وَاجْعَلْهُ نُورًا وَنَفْعًا وَصَدَقَةً جَارِيَةً';
  const tr = 'Allahumma barik liman sahama fi hadhal-‘amal, waj‘alhu nuran wa naf‘an wa sadaqatan jariyah.';
  const m = $('creatorMeaning')?.textContent || '';
  copyMessage(buildShareMessage(ar, tr, m, 'Al Hikmah App'));
};

W.shareCreator = function () {
  const ar = 'اللَّهُمَّ بَارِكْ لِمَنْ سَاهَمَ فِي هَذَا الْعَمَلِ، وَاجْعَلْهُ نُورًا وَنَفْعًا وَصَدَقَةً جَارِيَةً';
  const tr = 'Allahumma barik liman sahama fi hadhal-‘amal, waj‘alhu nuran wa naf‘an wa sadaqatan jariyah.';
  const m = $('creatorMeaning')?.textContent || '';
  shareMessage(buildShareMessage(ar, tr, m, 'Al Hikmah App'));
};

// 5. Women of Jannah & Sunnahs (Multi-language)
W.renderWomen = function () {
  const wp = $('womenPanel');
  if (wp) {
    wp.innerHTML = WOMEN_I18N.map((w, i) => `
      <article class="card story ${i % 2 ? 'lav' : 'pink'}">
        <div class="arabic">${w.a}</div>
        <h4>${pickL(w.n)}</h4>
        <p>${pickL(w.story)}</p>
        ${w.salam ? `
          <div class="card gold">
            <b>🌿 ${pickL({ en: 'A special greeting from Allah', ro: 'Allah Ta‘ala ki Janib se Khas Salam', hi: 'Allah ki taraf se Salam', ar: 'تحية خاصة من الله', ur: 'اللہ کی طرف سے سلام' })}</b>
            <div class="arabic">${w.salamArabic}</div>
            <div class="translit">${w.salamTr}</div>
            <p>${pickL(w.salam)}</p>
            <div class="ref">${w.salamRef} · <a href="https://sunnah.com/bukhari:3820" target="_blank" rel="noopener">Sunnah.com</a></div>
          </div>
        ` : ''}
        <b>${pickL({ en: 'Lessons to carry', ro: 'Hasil-e-Sabaq', hi: 'Seekhne ke nukaat', ar: 'دروس مستفادة', ur: 'حاصلِ سبق' })}</b>
        <ul>${pickArr(w.lessons).map((x) => `<li>${x}</li>`).join('')}</ul>
        <div class="ref">${w.ref}</div>
      </article>
    `).join('');
  }
  W.renderHereafter();
  W.renderSunnah();
};

W.jannahTab = function (which: string, btn?: HTMLElement) {
  document.querySelectorAll('#jannah .tab').forEach((x) => x.classList.remove('active'));
  if (btn) btn.classList.add('active');
  $('womenPanel')?.classList.toggle('hidden', which !== 'women');
  $('hereafterPanel')?.classList.toggle('hidden', which !== 'hereafter');
  $('sunnahPanel')?.classList.toggle('hidden', which !== 'sunnah');
};

W.renderHereafter = function () {
  const hp = $('hereafterPanel');
  if (!hp) return;

  const duaSectionHead: LStr = {
    en: '🤲 Essential Dua: Jannatul Firdaus, Protection from Hellfire & Allah’s Pleasure',
    ro: '🤲 Jame‘ Dua: Jannatul Firdaus, Jahannam se Najaat, Maghfirat aur Allah ki Raza',
    hi: '🤲 Khas Dua: Jannatul Firdaus, Jahannam se Bachao, Maghfirat aur Allah ki Raza',
    ar: '🤲 الدعاء الجامع: سؤال الفردوس الأعلى والنجاة من النار والمغفرة والرضا',
    ur: '🤲 جامع دعا: جنت الفردوس، جہنم سے نجات، مغفرت اور اللہ کی رضا'
  };
  const jannahHead: LStr = {
    en: '🌿 Jannah (Paradise) as Described in the Qur’an',
    ro: '🌿 Qur’an-e-Majeed mein Jannat ka Bayan',
    hi: '🌿 Qur’an mein Jannah (Paradise) ka Bayan',
    ar: '🌿 الجنة في القرآن الكريم',
    ur: '🌿 قرآنِ مجید میں جنت کا بیان'
  };
  const jahannamHead: LStr = {
    en: '🔥 Jahannam (Hellfire) as Explained in the Qur’an',
    ro: '🔥 Qur’an-e-Majeed mein Jahannam ka Bayan aur Tanbih',
    hi: '🔥 Qur’an mein Jahannam (Hellfire) ki Yaaddihani',
    ar: '🔥 النار وتحذيرات القرآن الكريم',
    ur: '🔥 قرآنِ مجید میں جہنم کا بیان اور تنبیہ'
  };

  hp.innerHTML = `
    <div class="section-head" style="margin-top:4px"><h3>${pickL(duaSectionHead)}</h3></div>
    ${JANNAH_JAHANNAM_DUAS.map((d, i) => `
      <div class="card ${i === 0 ? 'gold' : 'lav'}">
        <h3 style="margin-top:0">${pickL(d.title)}</h3>
        <div class="ar-s">${d.a}</div>
        <div class="translit">${d.tr}</div>
        <p class="translation">${pickL(d.m)}</p>
        <div id="hrDuaAudio${i}"></div>
        <div class="actions">
          <button class="btn soft" data-hrshare="${i}">${ui('share')}</button>
          <button class="btn outline" data-hrcopy="${i}">${ui('copy')}</button>
        </div>
        <div class="ref">${d.ref}</div>
      </div>
    `).join('')}

    <div class="section-head"><h3>${pickL(jannahHead)}</h3></div>
    ${JANNAH_QURAN.map((item, i) => `
      <article class="card ${i % 2 ? 'pink' : 'sage'} story">
        <h4>${pickL(item.title)}</h4>
        ${item.ayah ? `<div class="ar-s">${item.ayah}</div>` : ''}
        ${item.tr ? `<div class="translit">${item.tr}</div>` : ''}
        <p class="translation">${pickL(item.body)}</p>
        <div class="ref">${item.ref}</div>
      </article>
    `).join('')}

    <div class="section-head"><h3>${pickL(jahannamHead)}</h3></div>
    ${JAHANNAM_QURAN.map((item, i) => `
      <article class="card ${i % 2 ? 'gold' : 'lav'} story">
        <h4>${pickL(item.title)}</h4>
        ${item.ayah ? `<div class="ar-s">${item.ayah}</div>` : ''}
        ${item.tr ? `<div class="translit">${item.tr}</div>` : ''}
        <p class="translation" style="white-space:pre-line">${pickL(item.body)}</p>
        <div class="ref">${item.ref}</div>
      </article>
    `).join('')}
  `;

  JANNAH_JAHANNAM_DUAS.forEach((d, i) => {
    wireAudioBar($(`hrDuaAudio${i}`), `hr-dua-${i}`, { arabic: d.a });
    hp.querySelector(`[data-hrshare="${i}"]`)?.addEventListener('click', () => {
      shareMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
    });
    hp.querySelector(`[data-hrcopy="${i}"]`)?.addEventListener('click', () => {
      copyMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
    });
  });
};

W.renderSunnah = function () {
  const sp = $('sunnahPanel');
  if (!sp) return;
  sp.innerHTML = SUNNAHS_I18N.map((s) => `
    <article class="card story">
      <h4>${pickL(s.n)}</h4>
      <p>${pickL(s.d)}</p>
      <div class="ref">${s.r}</div>
    </article>
  `).join('');
};

// 6. Journal & Cycle-Friendly Worship Guide
let cycleOpen = false;
function renderCycleGuide() {
  const box = $('cycleGuideBox');
  if (!box) return;
  const l = getLang();
  box.innerHTML = `
    <div class="card gold">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div>
          <strong style="font-size:14px">${pickL(CYCLE_WORSHIP_GUIDE.title)}</strong>
          <div class="subtle">${l === 'ro' || l === 'hi' ? 'Makhsoos ayyam mein bhi Allah Ta‘ala ke qareeb rehne ke masnoon aamal.' : 'Supportive acts of high-reward worship during your monthly cycle.'}</div>
        </div>
        <button type="button" class="btn soft" id="cycleToggleBtn">${ui('cycleBtn')}</button>
      </div>
      <div id="cycleItems" class="${cycleOpen ? '' : 'hidden'}" style="margin-top:12px">
        <ul style="padding-left:18px;margin:0;font-size:13px;line-height:1.65">
          ${CYCLE_WORSHIP_GUIDE.items.map((item) => `<li style="margin-bottom:6px">${pickL(item)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  $('cycleToggleBtn')?.addEventListener('click', () => {
    cycleOpen = !cycleOpen;
    $('cycleItems')?.classList.toggle('hidden', !cycleOpen);
  });
}

const HABITS_I18N: LStr[] = [
  { en: 'Fajr', ro: 'Fajr', hi: 'Fajr', ar: 'الفجر', ur: 'فجر' },
  { en: 'Dhuhr', ro: 'Zuhr', hi: 'Zuhr', ar: 'الظهر', ur: 'ظہر' },
  { en: 'Asr', ro: 'Asr', hi: 'Asr', ar: 'العصر', ur: 'عصر' },
  { en: 'Maghrib', ro: 'Maghrib', hi: 'Maghrib', ar: 'المغرب', ur: 'مغرب' },
  { en: 'Isha', ro: 'Isha', hi: 'Isha', ar: 'العشاء', ur: 'عشاء' },
  { en: 'Qur’an', ro: 'Tilawat-e-Qur’an', hi: 'Qur’an', ar: 'القرآن', ur: 'قرآن' },
  { en: 'Morning adhkar', ro: 'Subah ke Azkar', hi: 'Subah ke adhkar', ar: 'أذكار الصباح', ur: 'صبح کے اذکار' },
  { en: 'Evening adhkar', ro: 'Shaam ke Azkar', hi: 'Shaam ke adhkar', ar: 'أذكار المساء', ur: 'شام کے اذکار' },
  { en: 'Kindness / sadaqah', ro: 'Sadaqah aur Husn-e-Akhlaq', hi: 'Narmi / Sadaqah', ar: 'الصدقة واللطف', ur: 'صدقہ و حسنِ اخلاق' },
  { en: 'Witr', ro: 'Namaz-e-Witr', hi: 'Witr', ar: 'الوتر', ur: 'وتر' }
];

function renderQazaRozaTracker() {
  const box = $('qazaRozaBox');
  if (!box) return;
  const l = getLang();
  let count = 0;
  let note = '';
  try {
    const raw = JSON.parse(localStorage.getItem('alq_qaza_roza') || '{}');
    count = Math.max(0, Number(raw.count || 0));
    note = String(raw.note || '');
  } catch { /* ignore */ }

  const saveQaza = (nextCount: number, nextNote: string) => {
    try {
      localStorage.setItem('alq_qaza_roza', JSON.stringify({ count: Math.max(0, nextCount), note: nextNote }));
    } catch { /* ignore */ }
  };

  const titleMap: LStr = {
    en: '🌙 Missed Fasts (Qaza-e-Roza) Tracker',
    ro: '🌙 Qaza Rozon ka Hisab (Qaza-e-Roza)',
    hi: '🌙 Chhute Hue Roze (Qaza-e-Roza) Tracker',
    ar: '🌙 متابعة قضاء صيام رمضان',
    ur: '🌙 قضا روزوں کا حساب'
  };

  box.innerHTML = `
    <div class="card gold">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div>
          <strong style="font-size:14.5px">${pickL(titleMap)}</strong>
          <div class="subtle">${l === 'ro' || l === 'hi' ? 'Ramzan ya safar/uzr ke chhute hue roze private rakhein.' : 'Track missed Ramadan fasts (cycle, travel or illness) privately on this device.'}</div>
        </div>
        <div class="count" id="qazaCountDisp" style="font-size:28px">${count}</div>
      </div>
      <div class="actions">
        <button type="button" class="btn" id="qazaDoneBtn">−1 Completed</button>
        <button type="button" class="btn soft" id="qazaAddBtn">+1 Missed</button>
      </div>
      <input id="qazaNoteInput" class="search" style="margin-top:10px;margin-bottom:0" placeholder="${l === 'ro' || l === 'hi' ? 'Note (jaise: Ramzan 1447 ke 5 roze)…' : 'Optional note (e.g. Ramadan 1447 days)…'}" value="${note.replace(/"/g, '&quot;')}">
    </div>
  `;

  $('qazaDoneBtn')?.addEventListener('click', () => {
    if (count <= 0) {
      showToast('All caught up — MashaAllah ✓');
      return;
    }
    const next = count - 1;
    saveQaza(next, ($('qazaNoteInput') as HTMLInputElement | null)?.value || note);
    showToast(next === 0 ? 'All Qaza fasts completed — MashaAllah! ✓' : `1 Qaza fast completed (${next} left) ✓`);
    renderQazaRozaTracker();
  });

  $('qazaAddBtn')?.addEventListener('click', () => {
    const next = count + 1;
    saveQaza(next, ($('qazaNoteInput') as HTMLInputElement | null)?.value || note);
    renderQazaRozaTracker();
  });

  $('qazaNoteInput')?.addEventListener('input', (e) => {
    saveQaza(count, (e.target as HTMLInputElement).value);
  });
}

// Quick Purification & Salah Guide (Wudu & Tayammum on Home Screen)
let currentIbadahTab: 'wudu' | 'tayam' | 'ghusl' | 'salah' = 'wudu';

W.setIbadahTab = function (tab: 'wudu' | 'tayam' | 'ghusl' | 'salah') {
  currentIbadahTab = tab;
  renderQuickIbadahGuide();
};

function renderQuickIbadahGuide() {
  const box = $('quickIbadahBox');
  if (!box) return;

  const l = getLang();

  const titleText = {
    en: '💧 Quick Guide: Wudu & Tayammum',
    ro: '💧 Mukhtasar Rehnumai: Wudu aur Tayammum',
    hi: '💧 Mukhtasar Guide: Wudu aur Tayammum',
    ar: '💧 دليل الطهارة الميسر: الوضوء والتيمم',
    ur: '💧 پاکی کی مختصر رہنمائی: وضو اور تیمم'
  };

  const wuduList = pickArr(QUICK_IBADAH_GUIDE.wuduSteps);
  const tayamList = pickArr(QUICK_IBADAH_GUIDE.tayammumSteps);
  const ghuslList = pickArr(QUICK_IBADAH_GUIDE.ghuslSteps);
  const salahList = pickArr(QUICK_IBADAH_GUIDE.salahChart);

  let tabContent = '';

  if (currentIbadahTab === 'wudu') {
    tabContent = `
      <div style="background:var(--white);border:1px solid var(--line);border-radius:14px;padding:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="color:#2f5f40;font-size:14px">💧 How to Perform Wudu (Ablution)</strong>
          <span class="subtle">7 Steps + Sunnah Dua</span>
        </div>
        <ol style="padding-left:18px;margin:0;font-size:12.5px;line-height:1.75;color:#3c3539">
          ${wuduList.map((step) => `<li style="margin-bottom:6px">${step}</li>`).join('')}
        </ol>
      </div>
    `;
  } else if (currentIbadahTab === 'tayam') {
    tabContent = `
      <div style="background:var(--white);border:1px solid var(--line);border-radius:14px;padding:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="color:#785a2b;font-size:14px">🏜️ How to Perform Tayammum (Dry Ablution)</strong>
          <span class="subtle">Bukhari 338; Muslim 368</span>
        </div>
        <div style="background:#fcf8ef;border:1px solid #ebd9b5;border-radius:11px;padding:9px 12px;margin-bottom:10px;font-size:12px;color:#6b522a;line-height:1.55">
          <b>Qur’anic Authority (Surah Al-Ma’idah 5:6 &amp; An-Nisa 4:43):</b> When clean water is unavailable, or water causes severe harm/illness, or in extreme cold, Allah provides Tayammum with clean earth, stone, or sand as a pure substitute for Salah.
        </div>
        <ol style="padding-left:18px;margin:0;font-size:12.5px;line-height:1.75;color:#3c3539">
          ${tayamList.map((step) => `<li style="margin-bottom:6px">${step}</li>`).join('')}
        </ol>
      </div>
    `;
  } else if (currentIbadahTab === 'ghusl') {
    tabContent = `
      <div style="background:var(--white);border:1px solid var(--line);border-radius:14px;padding:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="color:#524566;font-size:14px">🚿 Ghusl (Full Ritual Purification)</strong>
          <span class="subtle">Purification Essentials</span>
        </div>
        <ul style="padding-left:18px;margin:0;font-size:12.5px;line-height:1.75;color:#3c3539">
          ${ghuslList.map((step) => `<li style="margin-bottom:6px">${step}</li>`).join('')}
        </ul>
      </div>
    `;
  } else {
    tabContent = `
      <div style="background:var(--white);border:1px solid var(--line);border-radius:14px;padding:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="color:#7a5866;font-size:14px">🕌 Daily 5 Salah Raka'at Breakdown</strong>
          <span class="subtle">Sunnah · Fard · Witr</span>
        </div>
        <ul style="padding-left:18px;margin:0 0 12px;font-size:12.5px;line-height:1.75;color:#3c3539">
          ${salahList.map((step) => `<li style="margin-bottom:6px">${step}</li>`).join('')}
        </ul>
        <div class="card gold" style="margin-bottom:0">
          <div class="subtle" style="font-weight:700;margin-bottom:4px">Dua al-Istikhara (Sahih al-Bukhari 1162)</div>
          <div class="ar-s" style="font-size:20px">${QUICK_IBADAH_GUIDE.istikharaAr}</div>
          <div class="translit">${QUICK_IBADAH_GUIDE.istikharaTr}</div>
          <p class="translation">${pickL(QUICK_IBADAH_GUIDE.istikharaM)}</p>
          <div id="istikharaAudio"></div>
        </div>
      </div>
    `;
  }

  box.innerHTML = `
    <div class="card lav" style="margin-top:14px;margin-bottom:14px">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <div>
          <h3 style="margin:0;font-size:15px;color:#453a47">${tL(titleText, l)}</h3>
          <div class="subtle" style="margin-top:2px">Step-by-step guidance directly from Qur’an &amp; Sahih Hadith</div>
        </div>
        <div class="tabs" style="margin:0;background:#ede7f6;padding:3px;border-radius:12px;gap:3px">
          <button class="tab ${currentIbadahTab === 'wudu' ? 'active' : ''}" onclick="window.setIbadahTab('wudu')">💧 Wudu</button>
          <button class="tab ${currentIbadahTab === 'tayam' ? 'active' : ''}" onclick="window.setIbadahTab('tayam')">🏜️ Tayammum</button>
          <button class="tab ${currentIbadahTab === 'ghusl' ? 'active' : ''}" onclick="window.setIbadahTab('ghusl')">🚿 Ghusl</button>
          <button class="tab ${currentIbadahTab === 'salah' ? 'active' : ''}" onclick="window.setIbadahTab('salah')">🕌 Salah</button>
        </div>
      </div>
      <div id="ibadahTabContent">
        ${tabContent}
      </div>
      <div class="actions" style="margin-top:12px">
        <button type="button" class="btn" id="openFullWuduGuideBtn" style="min-height:40px">💧 Full Wudu Step-by-Step Guide →</button>
        <button type="button" class="btn soft" id="openFullSalahGuideBtn" style="min-height:40px">🕌 Full How to Pray Salah Guide →</button>
      </div>
    </div>
  `;

  $('openFullWuduGuideBtn')?.addEventListener('click', () => {
    wuduSalahCtrl.openSection('wudu');
    const nav = document.querySelector('.navbtn[data-page="wuduSalah"]') as HTMLElement | null;
    if (typeof W.showPage === 'function') W.showPage('wuduSalah', nav);
  });
  $('openFullSalahGuideBtn')?.addEventListener('click', () => {
    wuduSalahCtrl.openSection('salah');
    const nav = document.querySelector('.navbtn[data-page="wuduSalah"]') as HTMLElement | null;
    if (typeof W.showPage === 'function') W.showPage('wuduSalah', nav);
  });

  if (currentIbadahTab === 'salah') {
    wireAudioBar($('istikharaAudio'), 'istikhara-dua', { arabic: QUICK_IBADAH_GUIDE.istikharaAr });
  }
}

// 4 Asma ul Husna Ayahs & Authentic Hadith
let activeAsmaAyahTab: number | 'all' = 0;

function renderAsmaAyahs() {
  const container = $('asmaAyahsBox');
  if (!container) return;

  const currentL = getLang();

  const tabs = [
    { label: "7:180 (Al-A'raf)", id: 0 },
    { label: '17:110 (Al-Isra)', id: 1 },
    { label: '20:8 (Ta-Ha)', id: 2 },
    { label: '59:24 (Al-Hashr)', id: 3 },
    { label: '📜 99 Names Hadith', id: 4 },
    { label: 'View All', id: 'all' as const }
  ];

  const headerTitle = {
    en: '📖 Qur’anic Foundation of Al-Asma’ al-Husna & Authentic Hadith',
    ro: '📖 Asma-ul-Husna ki Qur’ani Aayaat aur Sahih Hadith',
    hi: '📖 Asma-ul-Husna ki Qur’ani Aayaat aur Sahih Hadith',
    ar: '📖 آيات الأسماء الحسنى والحديث النبوي الصحيح',
    ur: '📖 اسمائے حسنیٰ کی قرآنی آیات اور صحیح حدیثِ مبارکہ'
  };

  const headerSubtitle = {
    en: 'The 4 Qur’anic verses commanding us to call upon Allah by His Most Beautiful Names, and the Prophetic glad tidings of Jannah.',
    ro: '4 Qur’ani aayat jo humein Allah ke khoobsurat naamon se pukarne ka hukum deti hain, aur Jannat ki bashaarat wali Hadith.',
    hi: '4 Qur’ani aayat jo humein Allah ke khoobsurat naamon se pukarne ka hukum deti hain, aur Jannat ki bashaarat wali Hadith.',
    ar: 'الآيات القرآنية الأربع الآمرة بدعاء الله بأسمائه الحسنى، والبشارة النبوية بدخول الجنة لمن أحصاها.',
    ur: 'چار قرآنی آیات جن میں اللہ کو اس کے پاکیزہ ناموں سے پکارنے کا حکم دیا گیا ہے، اور ۹۹ ناموں کے حوالے سے رسول اللہ ﷺ کی بشارت۔'
  };

  const renderSingleAyah = (v: AsmaAyah, idx: number) => {
    return `
      <div class="asma-ayah-item">
        <div class="asma-ayah-header">
          <span class="asma-ayah-badge">${v.surah} (${v.ref})</span>
          <span class="subtle">Verse ${idx + 1} of 4</span>
        </div>
        <div class="arabic" style="font-size:24px;line-height:1.9;margin:8px 0;color:#3b2d35">${v.ar}</div>
        <div class="translit" style="font-size:12.5px;color:#705864;margin-bottom:8px">${v.tr}</div>
        
        <div style="background:#fffcfc;border:1px solid #f2e2e8;border-radius:12px;padding:10px;margin-bottom:8px">
          <div style="font-size:13px;line-height:1.6;color:#33292e;margin-bottom:6px">
            <strong>English:</strong> “${v.en}”
          </div>
          <div style="font-size:12.5px;line-height:1.6;color:#5a3c48;margin-bottom:6px">
            <strong>Roman Urdu:</strong> “${v.ro}”
          </div>
          <div style="font-size:13.5px;line-height:1.8;color:#2c2227;direction:rtl;font-family:'Noto Nastaliq Urdu',Amiri,serif">
            <strong>اردو:</strong> «${v.ur}»
          </div>
        </div>
        <div class="actions" style="margin-top:6px">
          <button class="btn soft" onclick="window.copyAsmaAyah(${idx})" style="padding:5px 10px;font-size:11px;border-radius:10px">📋 Copy Verse</button>
          <button class="btn outline" onclick="window.shareAsmaAyah(${idx})" style="padding:5px 10px;font-size:11px;border-radius:10px">📲 Share</button>
        </div>
      </div>
    `;
  };

  const renderHadithCard = () => {
    const h = HADITH_99_NAMES;
    const note = currentL === 'ur' ? h.meaningNote.ur : currentL === 'ro' ? h.meaningNote.ro : h.meaningNote.en;
    return `
      <div class="asma-ayah-item" style="border-left:4px solid var(--gold);background:#fcfaf5">
        <div class="asma-ayah-header">
          <span class="asma-ayah-badge" style="background:#fcefd4;color:#7e5b22">Authentic Hadith · ${h.ref}</span>
          <span class="subtle">Glad Tidings of Paradise</span>
        </div>
        <div class="arabic" style="font-size:24px;line-height:1.9;margin:8px 0;color:#453723">${h.ar}</div>
        <div class="translit" style="font-size:12.5px;color:#6b5d4a;margin-bottom:8px">${h.tr}</div>
        
        <div style="background:#ffffff;border:1px solid #ebd9c3;border-radius:12px;padding:10px;margin-bottom:8px">
          <div style="font-size:13px;line-height:1.6;color:#33292e;margin-bottom:6px">
            <strong>English:</strong> “${h.en}”
          </div>
          <div style="font-size:12.5px;line-height:1.6;color:#5a3c48;margin-bottom:6px">
            <strong>Roman Urdu:</strong> “${h.ro}”
          </div>
          <div style="font-size:13.5px;line-height:1.8;color:#2c2227;direction:rtl;font-family:'Noto Nastaliq Urdu',Amiri,serif">
            <strong>اردو:</strong> «${h.ur}»
          </div>
        </div>

        <div style="background:#f7f2ea;border-radius:11px;padding:9px 12px;font-size:12px;color:#63523e;line-height:1.55;margin-bottom:8px">
          <b>💎 Meaning of “Ahsaha” (أحصاها):</b> ${note}
        </div>

        <div class="actions" style="margin-top:6px">
          <button class="btn soft" onclick="window.copyAsmaHadith()" style="padding:5px 10px;font-size:11px;border-radius:10px">📋 Copy Hadith</button>
          <button class="btn outline" onclick="window.shareAsmaHadith()" style="padding:5px 10px;font-size:11px;border-radius:10px">📲 Share</button>
        </div>
      </div>
    `;
  };

  let contentHtml = '';
  if (activeAsmaAyahTab === 'all') {
    contentHtml = ASMA_UL_HUSNA_AYAHS.map((v, i) => renderSingleAyah(v, i)).join('') + renderHadithCard();
  } else if (activeAsmaAyahTab === 4) {
    contentHtml = renderHadithCard();
  } else {
    contentHtml = renderSingleAyah(ASMA_UL_HUSNA_AYAHS[activeAsmaAyahTab], activeAsmaAyahTab);
  }

  container.innerHTML = `
    <div class="asma-ayahs-card">
      <h3 style="margin:0 0 4px;font-size:15px;color:#5a414e">${tL(headerTitle, currentL)}</h3>
      <p style="margin:0 0 10px;font-size:12px;color:#78656f">${tL(headerSubtitle, currentL)}</p>
      
      <div class="tabs" style="flex-wrap:wrap;margin-bottom:12px;gap:5px;background:#f3e9ec">
        ${tabs.map((tab) => `
          <button class="tab ${activeAsmaAyahTab === tab.id ? 'active' : ''}" data-atab="${tab.id}" style="font-size:11px;padding:6px 9px">
            ${tab.label}
          </button>
        `).join('')}
      </div>

      <div id="asmaAyahsTabBody">
        ${contentHtml}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-atab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = (btn as HTMLElement).dataset.atab;
      activeAsmaAyahTab = val === 'all' ? 'all' : Number(val);
      renderAsmaAyahs();
    });
  });
}

// 99 Names of Allah with Personalized Duas
W.renderNames = function () {
  const grid = $('namesGrid');
  if (!grid) return;

  const currentL = getLang();
  const searchInput = $('nameSearch') as HTMLInputElement | null;
  const q = (searchInput?.value || '').toLowerCase().trim();

  const filtered = ALLAH_99_NAMES.filter((item) => {
    if (!q) return true;
    const searchable = [
      String(item.id),
      item.ar,
      item.tr,
      item.enMeaning,
      item.roMeaning,
      item.urMeaning,
      item.arMeaning,
      item.reflection,
      item.duaEn,
      item.duaRo
    ].join(' ').toLowerCase();
    return searchable.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = '<p class="subtle" style="grid-column:1/-1;text-align:center;padding:24px">No matching Names found. Try another keyword or transliteration.</p>';
    return;
  }

  grid.innerHTML = filtered.map((item) => {
    let localizedMeaning = item.enMeaning;
    if (currentL === 'ro') localizedMeaning = item.roMeaning;
    else if (currentL === 'ur' || currentL === 'hi') localizedMeaning = item.urMeaning;
    else if (currentL === 'ar') localizedMeaning = item.arMeaning;

    return `
      <article class="card name-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="name-no">${String(item.id).padStart(2, '0')} / 99</span>
          <span class="subtle" style="font-weight:600">Asma ul Husna</span>
        </div>
        <div class="arabic" style="font-size:30px;margin:6px 0 2px;color:#3d2f36">${item.ar}</div>
        <h4 style="font-size:15px;margin:2px 0 6px;color:#7a5866;text-align:center">${item.tr}</h4>
        
        <div style="text-align:center;font-size:12.5px;color:#554c4f;line-height:1.5;margin-bottom:8px">
          <b style="color:#4a3b42">${localizedMeaning}</b>
          <div class="subtle" style="margin-top:2px">EN: ${item.enMeaning} · RO: ${item.roMeaning}</div>
        </div>

        <div style="font-size:11.5px;color:#6b5d63;font-style:italic;margin-bottom:8px;padding:6px 8px;background:#faf5f2;border-radius:10px;text-align:center">
          ♡ ${item.reflection}
        </div>

        <!-- Dedicated Dua Section to ask Allah by this Name -->
        <div class="name-dua-box">
          <div class="name-dua-badge">🤲 Dua by this Name | Is Ism se Dua</div>
          <div class="name-dua-text">
            <strong>English:</strong> “${item.duaEn}”
          </div>
          <div class="name-dua-text" style="margin-bottom:0">
            <strong>Roman Urdu:</strong> “${item.duaRo}”
          </div>
          <div class="name-dua-actions">
            <button class="btn soft" onclick="window.copyNameDua(${item.id})" style="padding:5px 10px;font-size:11px;border-radius:10px">📋 Copy Dua</button>
            <button class="btn outline" onclick="window.shareNameDua(${item.id})" style="padding:5px 10px;font-size:11px;border-radius:10px">📲 Share</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
};

(window as any).renderNamesEnhanced = W.renderNames;

W.copyNameDua = function (id: number) {
  const item = ALLAH_99_NAMES.find((x) => x.id === id);
  if (!item) return;
  const msg = `🤲 Dua by Allah's Name #${item.id}: ${item.ar} (${item.tr} - ${item.enMeaning} / ${item.roMeaning})\n\n• English: “${item.duaEn}”\n• Roman Urdu: “${item.duaRo}”\n\nAl Hikmah App · Women of Deen | Al Qanitat`;
  copyMessage(msg);
};

W.shareNameDua = function (id: number) {
  const item = ALLAH_99_NAMES.find((x) => x.id === id);
  if (!item) return;
  const msg = `🤲 Dua by Allah's Name #${item.id}: ${item.ar} (${item.tr} - ${item.enMeaning} / ${item.roMeaning})\n\n• English: “${item.duaEn}”\n• Roman Urdu: “${item.duaRo}”\n\nAl Hikmah App · Women of Deen | Al Qanitat`;
  shareMessage(msg);
};

W.copyAsmaAyah = function (idx: number) {
  const v = ASMA_UL_HUSNA_AYAHS[idx];
  if (!v) return;
  const msg = `📖 Qur’anic Ayah on Al-Asma’ al-Husna: ${v.surah} (${v.ref})\n\n${v.ar}\n\n${v.tr}\n\n• English: “${v.en}”\n• Roman Urdu: “${v.ro}”\n• اردو: «${v.ur}»\n\nAl Hikmah App · Women of Deen`;
  copyMessage(msg);
};

W.shareAsmaAyah = function (idx: number) {
  const v = ASMA_UL_HUSNA_AYAHS[idx];
  if (!v) return;
  const msg = `📖 Qur’anic Ayah on Al-Asma’ al-Husna: ${v.surah} (${v.ref})\n\n${v.ar}\n\n${v.tr}\n\n• English: “${v.en}”\n• Roman Urdu: “${v.ro}”\n• اردو: «${v.ur}»\n\nAl Hikmah App · Women of Deen`;
  shareMessage(msg);
};

W.copyAsmaHadith = function () {
  const h = HADITH_99_NAMES;
  const msg = `🌿 Hadith on the 99 Names of Allah (${h.ref})\n\n${h.ar}\n\n${h.tr}\n\n• English: “${h.en}”\n• Roman Urdu: “${h.ro}”\n• اردو: «${h.ur}»\n\nAl Hikmah App · Women of Deen`;
  copyMessage(msg);
};

W.shareAsmaHadith = function () {
  const h = HADITH_99_NAMES;
  const msg = `🌿 Hadith on the 99 Names of Allah (${h.ref})\n\n${h.ar}\n\n${h.tr}\n\n• English: “${h.en}”\n• Roman Urdu: “${h.ro}”\n• اردو: «${h.ur}»\n\nAl Hikmah App · Women of Deen`;
  shareMessage(msg);
};

interface StoredJournalEntry {
  date?: string;
  gratitude?: string;
  habits?: boolean[];
}

function renderPastJournalEntries() {
  const container = $('journalPastEntries');
  if (!container) return;
  container.innerHTML = '';

  let entries: StoredJournalEntry[] = [];
  try {
    const raw = JSON.parse(localStorage.getItem('alq_journal') || '{}') as Record<string, StoredJournalEntry>;
    entries = Object.keys(raw)
      .map((dateKey) => ({
        date: raw[dateKey]?.date || dateKey,
        gratitude: String(raw[dateKey]?.gratitude || '').trim(),
        habits: Array.isArray(raw[dateKey]?.habits) ? raw[dateKey].habits : []
      }))
      .filter((e) => e.gratitude.length > 0 || (e.habits && e.habits.some(Boolean)))
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  } catch {
    entries = [];
  }

  if (!entries.length) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card';
    const p = document.createElement('p');
    p.className = 'subtle';
    p.style.margin = '0';
    p.textContent = ui('noEntriesYet');
    emptyCard.appendChild(p);
    container.appendChild(emptyCard);
    return;
  }

  entries.slice(0, 15).forEach((entry, idx) => {
    const card = document.createElement('div');
    card.className = `card ${idx % 2 === 0 ? 'lav' : 'gold'}`;

    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.style.gap = '8px';
    header.style.marginBottom = '6px';

    const dateEl = document.createElement('strong');
    dateEl.style.fontSize = '12.5px';
    dateEl.style.color = '#6b4d5a';
    dateEl.textContent = entry.date || '';

    const habitsDone = (entry.habits || []).filter(Boolean).length;
    const habitMeta = document.createElement('span');
    habitMeta.className = 'subtle';
    habitMeta.textContent = habitsDone > 0 ? `${habitsDone}/${HABITS_I18N.length} habits ✓` : '';

    header.appendChild(dateEl);
    header.appendChild(habitMeta);
    card.appendChild(header);

    if (entry.gratitude) {
      const bodyEl = document.createElement('p');
      bodyEl.className = 'translation';
      bodyEl.style.margin = '0';
      bodyEl.style.whiteSpace = 'pre-wrap';
      bodyEl.textContent = entry.gratitude;
      card.appendChild(bodyEl);
    }

    container.appendChild(card);
  });
}

W.renderJournal = function () {
  const list = $('habitList');
  if (list) {
    list.innerHTML = HABITS_I18N.map((h, i) => `<label class="checkline"><input type="checkbox" data-habit="${i}"><span>${pickL(h)}</span></label>`).join('');
  }
  const gText = $('gratitudeText') as HTMLTextAreaElement | null;
  if (gText) gText.placeholder = ui('gratitudePlaceholder');
  if (W.loadJournal) W.loadJournal();
  renderPastJournalEntries();
  renderQazaRozaTracker();
  renderCycleGuide();
  wireAudioBar($('creatorAudio'), 'creator-dua', {
    arabic: 'اللَّهُمَّ بَارِكْ لِمَنْ سَاهَمَ فِي هَذَا الْعَمَلِ، وَاجْعَلْهُ نُورًا وَنَفْعًا وَصَدَقَةً جَارِيَةً'
  });
};


// 7. Adhkar, Durood, Surahs, Seerah, Caliphs, Duas + 40 Rabbana
let currentAdhMode: 'm' | 'e' = 'm';
let adhCounts: Record<number, number> = {};

W.adhTab = function (w: 'm' | 'e', btn?: HTMLElement) {
  currentAdhMode = w;
  if (btn) {
    document.querySelectorAll('#adhkar .tab').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
  }
  adhCounts = {};
  renderAdhkarList();
};

function renderAdhkarList() {
  const list = ADHKAR_I18N(currentAdhMode === 'm');
  const box = $('adhList');
  if (!box) return;
  box.innerHTML = list.map((x, i) => `
    <div class="card ${i % 2 ? 'lav' : 'pink'}" data-adh-card="${i}">
      <div class="ar-s">${x.a}</div>
      <div class="translit">${x.tr}</div>
      <p class="translation">${pickL(x.m)}</p>
      <div id="adhAudio${i}"></div>
      <div class="actions">
        <button class="tap" data-adhtap="${i}">Tap · 0/${x.count}</button>
        <button class="btn outline" data-adhshare="${i}">${ui('share')}</button>
      </div>
      <div class="ref">${x.ref}</div>
    </div>
  `).join('');

  list.forEach((x, i) => {
    wireAudioBar($(`adhAudio${i}`), `adh-${currentAdhMode}-${i}`, { arabic: x.a });
    box.querySelector(`[data-adhtap="${i}"]`)?.addEventListener('click', (e) => {
      adhCounts[i] = Math.min((adhCounts[i] || 0) + 1, x.count);
      (e.currentTarget as HTMLElement).textContent = `Tap · ${adhCounts[i]}/${x.count}${adhCounts[i] === x.count ? ' ✓' : ''}`;
      streakNotifyCtrl?.recordActivity('dhikr', true);
    });
    box.querySelector(`[data-adhshare="${i}"]`)?.addEventListener('click', () => {
      shareMessage(buildShareMessage(x.a, x.tr, pickL(x.m), x.ref));
    });
  });
}

function renderDuroodSection() {
  const box = $('duroodBody');
  if (!box) return;
  let jmCount = 0;
  try {
    jmCount = Number(localStorage.getItem('alq_jummah_durood') || 0);
  } catch { /* ignore */ }

  box.innerHTML = `
    <div class="card gold">
      <div class="subtle" style="font-weight:700;margin-bottom:4px">📖 Surah Al-Ahzab 33:56</div>
      <div class="arabic" style="font-size:24px">إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا</div>
      <div class="translit">Innallaha wa mala'ikatahu yusalluna 'alan-nabi; ya ayyuhalladhina amanu sallu 'alaihi wa sallimu taslima.</div>
      <div class="translation">${pickL({
        en: '“Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace.”',
        ro: '“Beshak Allah aur Uske farishte Nabi ﷺ par durood bhejte hain. Ae iman walo! Tum bhi un par durood bhejo aur khoob salamati bhejo.”',
        hi: '“Beshak Allah aur Uske farishte Nabi par durood bhejte hain. Ae iman walo! Tum bhi un par durood bhejo aur khoob salamati bhejo.”',
        ar: '«إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلَّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا».',
        ur: '”بے شک اللہ اور اس کے فرشتے نبی پر درود بھیجتے ہیں۔ اے ایمان والو! تم بھی ان پر درود بھیجو اور خوب سلامتی بھیجو۔“'
      })}</div>
      <div class="ref">Surah Al-Ahzab 33:56</div>
      <div id="duroodAyahAudio"></div>
      <div class="actions">
        <button type="button" class="btn soft" id="duroodAyahShare">${ui('share')}</button>
        <button type="button" class="btn outline" id="duroodAyahCopy">${ui('copy')}</button>
      </div>
    </div>
    <div class="card pink">
      <div class="hadith-text">${pickL(DUROOD_I18N.hadith)}</div>
      <div class="ref">Sahih Muslim 408 · Qur’an 33:56</div>
    </div>
    <div class="card gold">
      <h3 style="margin:0 0 6px;font-size:15px">🌙 ${pickL(DUROOD_I18N.jummahTitle)}</h3>
      <div class="ar-s">${DUROOD_I18N.jummahAr}</div>
      <div class="translit">${DUROOD_I18N.jummahTr}</div>
      <p class="translation">${pickL(DUROOD_I18N.jummahM)}</p>
      <div id="duroodAudioJummah"></div>
      <div class="actions">
        <button class="tap" id="jmDuroodTap">Tap · ${jmCount}/70${jmCount >= 70 ? ' ✓' : ''}</button>
        <button class="btn outline" id="jmDuroodReset">${ui('reset')}</button>
        <button class="btn soft" id="duroodShareJummah">${ui('share')}</button>
      </div>
      <div class="card sage" style="margin-top:10px;margin-bottom:0">
        <div class="hadith-text">${pickL(DUROOD_I18N.jummahHadith)}</div>
        <div class="ref">${DUROOD_I18N.jummahRef}</div>
      </div>
    </div>
    <div class="card lav">
      <div class="subtle">${pickL(DUROOD_I18N.ibrahimiTitle)}</div>
      <div class="ar-s">${DUROOD_I18N.ibrahimiAr}</div>
      <div class="translit">${DUROOD_I18N.ibrahimiTr}</div>
      <p class="translation">${pickL(DUROOD_I18N.ibrahimiM)}</p>
      <div id="duroodAudio1"></div>
      <div class="actions">
        <button class="btn soft" id="duroodShare1">${ui('share')}</button>
      </div>
      <div class="ref">Sahih al-Bukhari 3370</div>
    </div>
    <div class="card pink">
      <div class="subtle">${pickL(DUROOD_I18N.shortTitle)}</div>
      <div class="ar-s">${DUROOD_I18N.shortAr}</div>
      <div class="translit">${DUROOD_I18N.shortTr}</div>
      <div class="translation">${pickL(DUROOD_I18N.shortM)}</div>
      <div id="duroodAudio2"></div>
    </div>
  `;
  wireAudioBar($('duroodAyahAudio'), 'surah-ahzab-33-56', { arabic: 'إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا', ayahCode: '033056' });
  $('duroodAyahShare')?.addEventListener('click', () => {
    shareMessage(buildShareMessage(
      'إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا',
      "Innallaha wa mala'ikatahu yusalluna 'alan-nabi; ya ayyuhalladhina amanu sallu 'alaihi wa sallimu taslima.",
      '“Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace.”',
      'Surah Al-Ahzab 33:56'
    ));
  });
  $('duroodAyahCopy')?.addEventListener('click', () => {
    copyMessage(buildShareMessage(
      'إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا',
      "Innallaha wa mala'ikatahu yusalluna 'alan-nabi; ya ayyuhalladhina amanu sallu 'alaihi wa sallimu taslima.",
      '“Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace.”',
      'Surah Al-Ahzab 33:56'
    ));
  });
  wireAudioBar($('duroodAudioJummah'), 'durood-jummah', { arabic: DUROOD_I18N.jummahAr });
  wireAudioBar($('duroodAudio1'), 'durood-ibrahimi', { arabic: DUROOD_I18N.ibrahimiAr });
  wireAudioBar($('duroodAudio2'), 'durood-short', { arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ' });

  $('jmDuroodTap')?.addEventListener('click', (e) => {
    jmCount += 1;
    try { localStorage.setItem('alq_jummah_durood', String(jmCount)); } catch { /* ignore */ }
    (e.currentTarget as HTMLElement).textContent = `Tap · ${jmCount}/70${jmCount >= 70 ? ' ✓' : ''}`;
    streakNotifyCtrl?.recordActivity('dhikr', true);
    if (jmCount === 70) showToast('MashaAllah — 70× Jummah Durood complete ✓');
    if (jmCount === 80) showToast('MashaAllah — 80× Jummah Durood complete ✓');
  });
  $('jmDuroodReset')?.addEventListener('click', () => {
    jmCount = 0;
    try { localStorage.setItem('alq_jummah_durood', '0'); } catch { /* ignore */ }
    const btn = $('jmDuroodTap');
    if (btn) btn.textContent = 'Tap · 0/70';
  });
  $('duroodShareJummah')?.addEventListener('click', () => {
    shareMessage(buildShareMessage(DUROOD_I18N.jummahAr, DUROOD_I18N.jummahTr, pickL(DUROOD_I18N.jummahM), DUROOD_I18N.jummahRef));
  });
  $('duroodShare1')?.addEventListener('click', () => {
    shareMessage(buildShareMessage(DUROOD_I18N.ibrahimiAr, DUROOD_I18N.ibrahimiTr, pickL(DUROOD_I18N.ibrahimiM), 'Sahih al-Bukhari 3370'));
  });
}

function renderSurahsSection() {
  const fatihah = SURAHS_I18N[0];
  const fBox = $('fatihah');
  if (fBox) {
    fBox.innerHTML = `
      <div class="card pink">
        <h3>${fatihah.name}</h3>
        <div class="ar-s">${fatihah.a}</div>
        <div class="translit">${fatihah.tr}</div>
        <p class="translation">${pickL(fatihah.tafsir)}</p>
        <div id="surahAudio1"></div>
      </div>
    `;
    wireAudioBar($('surahAudio1'), 'surah-1', { arabic: fatihah.a, surahNum: 1 });
  }

  const listBox = $('surahList');
  if (listBox) {
    const rest = SURAHS_I18N.slice(1);
    listBox.innerHTML = rest.map((s, i) => `
      <div class="card ${['sage', 'lav', 'gold', 'pink'][i % 4]}">
        <h3>${s.name}</h3>
        <div class="ar-s">${s.a}</div>
        <div class="translit">${s.tr}</div>
        <p class="translation">${pickL(s.tafsir)}</p>
        <div id="surahAudio${s.num}"></div>
      </div>
    `).join('');
    rest.forEach((s) => {
      wireAudioBar($(`surahAudio${s.num}`), `surah-${s.num}`, { arabic: s.a, surahNum: s.num });
    });
  }
  renderKhatamBox();
}

function renderKhatamBox() {
  const box = $('khatamBox');
  if (!box) return;
  let juzDone: boolean[] = Array(30).fill(false);
  let lastTen: boolean[] = Array(LAST_TEN_NIGHTS.length).fill(false);
  try {
    const rawJ = JSON.parse(localStorage.getItem('alq_khatam_juz') || '[]');
    if (Array.isArray(rawJ) && rawJ.length === 30) juzDone = rawJ.map(Boolean);
    const rawT = JSON.parse(localStorage.getItem('alq_last10') || '[]');
    if (Array.isArray(rawT)) lastTen = rawT.map(Boolean);
  } catch { /* ignore */ }

  const completed = juzDone.filter(Boolean).length;
  const titleStr: LStr = {
    en: '📖 30-Juz Qur’an Khatam Tracker',
    ro: '📖 30-Paare Khatm-e-Qur’an Tracker',
    hi: '📖 30-Para Qur’an Khatam Tracker',
    ar: '📖 متابعة ختمة القرآن (٣٠ جزءًا)',
    ur: '📖 ۳۰ پارے ختمِ قرآن ٹریکر'
  };
  const nightTitle: LStr = {
    en: '✨ Last 10 Nights & Laylatul Qadr Prep',
    ro: '✨ Aakhiri Ashra aur Shab-e-Qadr ki Taiyari',
    hi: '✨ Aakhiri 10 Raatein aur Shab-e-Qadr Taiyari',
    ar: '✨ العشر الأواخر وليلة القدر',
    ur: '✨ آخری دس راتیں اور شبِ قدر کی تیاری'
  };

  box.innerHTML = `
    <div class="section-head"><h3>${pickL(titleStr)}</h3><span class="subtle">${completed} / 30 Juz</span></div>
    <div class="card lav">
      <div class="juz-grid">
        ${juzDone.map((done, idx) => `<button type="button" class="juz-btn ${done ? 'done' : ''}" data-juz="${idx}">Juz ${idx + 1}${done ? ' ✓' : ''}</button>`).join('')}
      </div>
      <div class="actions">
        <button type="button" class="btn outline" id="resetKhatamBtn">${ui('reset')}</button>
      </div>
    </div>
    <div class="card gold">
      <h3 style="margin:0 0 8px;font-size:15px">${pickL(nightTitle)}</h3>
      <div class="checklist" style="grid-template-columns:1fr">
        ${LAST_TEN_NIGHTS.map((item, idx) => `
          <label class="checkline">
            <input type="checkbox" class="last10-chk" data-l10="${idx}" ${lastTen[idx] ? 'checked' : ''}>
            <span>${pickL(item)}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `;

  box.querySelectorAll('[data-juz]').forEach((b) => {
    b.addEventListener('click', () => {
      const idx = Number((b as HTMLElement).dataset.juz);
      juzDone[idx] = !juzDone[idx];
      try { localStorage.setItem('alq_khatam_juz', JSON.stringify(juzDone)); } catch { /* ignore */ }
      if (juzDone.every(Boolean)) showToast('MashaAllah! Complete 30-Juz Qur’an Khatam recorded! 🤲');
      renderKhatamBox();
    });
  });

  $('resetKhatamBtn')?.addEventListener('click', () => {
    juzDone = Array(30).fill(false);
    try { localStorage.setItem('alq_khatam_juz', JSON.stringify(juzDone)); } catch { /* ignore */ }
    renderKhatamBox();
  });

  box.querySelectorAll('.last10-chk').forEach((chk) => {
    chk.addEventListener('change', () => {
      const arr = Array.from(box.querySelectorAll('.last10-chk')).map((el) => (el as HTMLInputElement).checked);
      try { localStorage.setItem('alq_last10', JSON.stringify(arr)); } catch { /* ignore */ }
    });
  });
}

let rabCat: RabbanaCat = 'all';
let rabQuery = '';

function renderRabbana40() {
  const l = getLang();
  const box = $('duasRabbana');
  if (!box) return;
  const cats: { id: RabbanaCat; label: LStr }[] = [
    { id: 'all', label: { en: 'All (40)', ro: 'Tamam (40)', hi: 'Sab (40)', ar: 'الكل (٤٠)', ur: 'سب (۴۰)' } },
    { id: 'forgiveness', label: { en: 'Forgiveness', ro: 'Maghfirat', hi: 'Maghfirat', ar: 'المغفرة', ur: 'مغفرت' } },
    { id: 'guidance', label: { en: 'Guidance', ro: 'Hidayat', hi: 'Hidayat', ar: 'الهداية', ur: 'ہدایت' } },
    { id: 'family', label: { en: 'Family', ro: 'Khandan / Ahl-o-Ayal', hi: 'Family', ar: 'الأسرة', ur: 'خاندان' } },
    { id: 'mercy', label: { en: 'Mercy', ro: 'Rehmat', hi: 'Rehmat', ar: 'الرحمة', ur: 'رحمت' } },
    { id: 'protection', label: { en: 'Protection', ro: 'Hifazat', hi: 'Hifazat', ar: 'الحفظ', ur: 'حفاظت' } }
  ];

  const filtered = RABBANA_40.filter((d) => {
    const catOk = rabCat === 'all' || d.cat === rabCat;
    const q = rabQuery.toLowerCase().trim();
    const qOk = !q || d.a.includes(q) || d.tr.toLowerCase().includes(q) || pickL(d.m).toLowerCase().includes(q) || d.ref.toLowerCase().includes(q);
    return catOk && qOk;
  });

  box.innerHTML = `
    <input id="rabSearch" class="search" type="search" placeholder="${l === 'ro' || l === 'hi' ? '40 Rabbana mein talash karein…' : 'Search 40 Rabbana duas…'}" value="${rabQuery.replace(/"/g, '&quot;')}">
    <div class="chip-row">
      ${cats.map((c) => `<button type="button" class="chip ${c.id === rabCat ? 'active' : ''}" data-rcat="${c.id}">${pickL(c.label)}</button>`).join('')}
    </div>
    <div id="rabList">
      ${filtered.map((d, i) => `
        <div class="card ${['pink', 'lav', 'sage', 'gold'][i % 4]}">
          <div class="subtle">#${d.id} · ${d.ref}</div>
          <div class="ar-s">${d.a}</div>
          <div class="translit">${d.tr}</div>
          <p class="translation">${pickL(d.m)}</p>
          <div id="rabAudio${d.id}"></div>
          <div class="actions">
            <button class="btn soft" data-rabshare="${d.id}">${ui('share')}</button>
            <button class="btn outline" data-rabcopy="${d.id}">${ui('copy')}</button>
          </div>
        </div>
      `).join('') || '<p class="subtle">No matching Rabbana duas found.</p>'}
    </div>
  `;

  $('rabSearch')?.addEventListener('input', (e) => {
    rabQuery = (e.target as HTMLInputElement).value;
    renderRabbana40();
    const inp = $('rabSearch') as HTMLInputElement | null;
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  });
  box.querySelectorAll('[data-rcat]').forEach((b) => {
    b.addEventListener('click', () => {
      rabCat = ((b as HTMLElement).dataset.rcat as RabbanaCat) || 'all';
      renderRabbana40();
    });
  });

  filtered.forEach((d) => {
    wireAudioBar($(`rabAudio${d.id}`), `rab-${d.id}`, { arabic: d.a });
    box.querySelector(`[data-rabshare="${d.id}"]`)?.addEventListener('click', () => {
      shareMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
    });
    box.querySelector(`[data-rabcopy="${d.id}"]`)?.addEventListener('click', () => {
      copyMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
    });
  });
}

function renderSourcesPage() {
  const box = $('sourcesBody');
  if (!box) return;
  const l = getLang();

  box.innerHTML = `
    <div class="card sage" style="margin-bottom:14px">
      <h3 style="margin:0 0 6px">📖 Scholarly Authenticity &amp; References</h3>
      <p class="translation" style="margin:0 0 8px;font-size:13.5px">
        Every Qur’anic Ayah, Tafsir Ibn Kathir reflection, Masnoon Dua, and prophetic Hadith featured in <strong>Al Hikmah App</strong> (Women Of Deen | Al Qanitat) is referenced directly from classical sunni commentaries and reputable open public APIs.
      </p>
      <div class="subtle" style="font-size:12px;line-height:1.6">
        Click any verified link below to view the original Arabic manuscripts, English/Urdu translations, and scholarly chapter indices on Quran.com and Sunnah.com.
      </div>
    </div>
  ` + SOURCES_DATA.map((cat, idx) => `
    <div class="card ${['pink', 'sage', 'lav', 'gold'][idx % 4]}" style="margin-bottom:12px">
      <h3 style="margin:0 0 6px">${pickL(cat.title)}</h3>
      <p class="translation" style="margin-top:0;margin-bottom:10px;font-size:13px">${pickL(cat.desc)}</p>
      <ul style="padding-left:18px;margin:0;font-size:13px;line-height:1.75">
        ${cat.items.map((it) => `
          <li style="margin-bottom:4px">
            <strong>${it.name}</strong>
            ${it.url ? ` <a class="src-link" href="${it.url}" target="_blank" rel="noopener" style="font-size:12px;display:inline-block;margin-left:4px;color:#7a5866;font-weight:600;text-decoration:underline">${it.url.replace('https://', '')} ↗</a>` : ''}
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('') + `
    <div class="card gold" style="margin-bottom:12px;border:1px solid #d4c19c">
      <h3 style="margin:0 0 6px">🛡️ Google Play Store &amp; Community Verification Notice</h3>
      <p class="translation" style="margin:0 0 8px;font-size:13px;line-height:1.6">
        <strong>Non-Commercial Spiritual Education:</strong> Al Hikmah App does not host ads, collect telemetry, or broker personal information. All prayers, journal reflections, and dhikr counts remain private on the user’s local device storage.
      </p>
      <div class="subtle" style="font-size:12px;line-height:1.6">
        Public APIs used (<code>api.alquran.cloud</code>, <code>everyayah.com</code>, and <code>hadith-api</code>) are utilized in strict adherence to their free open educational licensing.
      </div>
    </div>

    <div class="card lav" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <div>
        <h3 style="margin:0 0 4px">🔒 Privacy Policy &amp; Data Protection</h3>
        <div class="subtle">Al Hikmah App by Women Of Deen | Al Qanitat — how your local notes &amp; dhikr data stay private.</div>
      </div>
      <a class="btn soft" href="./privacy-policy" id="openPrivacyFromSources">Read Privacy Policy</a>
    </div>
  `;

  $('openPrivacyFromSources')?.addEventListener('click', (e) => {
    e.preventDefault();
    openPrivacyPolicyPage(true);
  });
}

function getAppBasePath(): string {
  return window.location.pathname.replace(/\/privacy-policy\/?$/, '/').replace(/\/?$/, '/');
}

function isPrivacyPath(): boolean {
  return window.location.pathname.replace(/\/+$/, '').endsWith('/privacy-policy');
}

function openPrivacyPolicyPage(pushUrl = true) {
  if (pushUrl && !isPrivacyPath()) {
    window.history.pushState({ page: 'privacy' }, '', getAppBasePath() + 'privacy-policy');
  }
  if (typeof W.showPage === 'function') {
    W.showPage('privacy');
  }
}

function renderPrivacyPage() {
  const box = $('privacyBody');
  if (!box) return;
  box.innerHTML = `
    <div style="margin-bottom:12px">
      <button type="button" class="btn" id="privacyBackHomeBtn">← Back to Al Hikmah App</button>
    </div>

    <div class="card pink">
      <h3 style="margin:0 0 6px">1. Our Commitment to Your Privacy</h3>
      <p class="translation" style="margin:0">
        <strong>Al Hikmah App</strong> is created by <strong>Women Of Deen | Al Qanitat</strong> as a peaceful, private spiritual companion. We honor and protect your personal privacy completely.
      </p>
    </div>

    <div class="card sage">
      <h3 style="margin:0 0 6px">2. Data Stored Locally on Your Device</h3>
      <p class="translation" style="margin:0 0 8px">
        Al Hikmah App saves your progress and preferences strictly in your browser’s local storage (<code>localStorage</code>) and offline app cache on your own device:
      </p>
      <ul style="padding-left:18px;margin:0;font-size:13.5px;line-height:1.7">
        <li><strong>Qalb Journal Entries:</strong> Your personal gratitude notes and Salah &amp; Sunnah habit check-ins.</li>
        <li><strong>Dhikr &amp; Worship Counters:</strong> Tasbih counts, Durood Sharif counts, Khatam progress, and Qaza Salah/Roza records.</li>
        <li><strong>Daily Streak &amp; Reminder Preferences:</strong> Your daily check-in streak, recent activity calendar, and optional Salah, daily reminder, and Deen game alert settings.</li>
        <li><strong>Language &amp; App Preferences:</strong> Selected language (English, Roman Urdu, Hinglish, Arabic, or Urdu), Hijri offset, prayer city selection, and Dua Vision Board designs.</li>
      </ul>
    </div>

    <div class="card lav">
      <h3 style="margin:0 0 6px">3. Zero Tracking, Zero Ads &amp; Data Safety</h3>
      <p class="translation" style="margin:0">
        Your personal reflections, journal entries, and worship counts <strong>never leave your device</strong>. Al Hikmah App requires no account sign-in, collects zero personal identifiers, GPS location, camera, contacts, or advertising IDs, and <strong>never sells or shares data</strong> with third parties or ad networks.
      </p>
    </div>

    <div class="card pink">
      <h3 style="margin:0 0 6px">4. Children &amp; Family Privacy</h3>
      <p class="translation" style="margin:0">
        Including our <strong>Kids mode</strong> in Deen Games, Al Hikmah App collects <strong>zero personal information</strong> from children or adults, shows zero third-party ads, and contains no social chat or unmoderated feeds.
      </p>
    </div>

    <div class="card gold">
      <h3 style="margin:0 0 6px">5. Permissions, Offline Cache &amp; Your Control</h3>
      <p class="translation" style="margin:0 0 8px">
        Notifications are strictly optional and run locally only for reminders you enable. Static pages, fonts, and wallpapers are cached offline via Service Worker so core features work without internet.
      </p>
      <p class="translation" style="margin:0 0 10px">
        You remain in complete control and can delete all local journal entries, counters, streaks, and settings anytime below or via Android App Storage settings.
      </p>
      <div class="actions" style="margin-top:8px">
        <button type="button" class="btn soft" id="privacyClearDataBtn">Clear All Local App Data</button>
      </div>
      <div class="ref" id="privacyClearStatus"></div>
    </div>

    <div class="footer-note">Effective Date: December 2026 · Al Hikmah App · Women Of Deen | Al Qanitat</div>
  `;

  let clearArmed = false;
  let clearArmTimer = 0;
  $('privacyClearDataBtn')?.addEventListener('click', () => {
    const btn = $('privacyClearDataBtn') as HTMLButtonElement | null;
    const status = $('privacyClearStatus');
    if (!clearArmed) {
      clearArmed = true;
      if (btn) btn.textContent = 'Tap again to confirm permanent reset';
      if (status) status.textContent = 'This removes local journal notes, counters, streaks & settings on this device.';
      window.clearTimeout(clearArmTimer);
      clearArmTimer = window.setTimeout(() => {
        if (!clearArmed) return;
        clearArmed = false;
        if (btn) btn.textContent = 'Clear All Local App Data';
        if (status) status.textContent = '';
      }, 5000);
      return;
    }
    clearArmed = false;
    window.clearTimeout(clearArmTimer);
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith('alq_')) localStorage.removeItem(k);
      });
      if (btn) {
        btn.textContent = 'Local App Data Cleared ✓';
        btn.disabled = true;
      }
      if (status) status.textContent = 'All on-device data removed. Restarting fresh view…';
      showToast('All local Al Hikmah data cleared ✓');
      window.setTimeout(() => window.location.reload(), 900);
    } catch {
      if (status) status.textContent = 'Unable to clear local storage in this browser context.';
    }
  });

  $('privacyBackHomeBtn')?.addEventListener('click', () => {
    if (isPrivacyPath()) {
      window.history.pushState({ page: 'home' }, '', getAppBasePath());
    }
    if (typeof W.showPage === 'function') {
      W.showPage('home', undefined, { skipHistory: true });
    }
  });
}

// 8. Dedicated Motivation, Healing & Islamic Psychology Tab + 4-4-6 Breathing Dhikr
let breatheTimerId: number | undefined;
let breatheActive = false;

function stopBreathing() {
  breatheActive = false;
  window.clearInterval(breatheTimerId);
  const orb = $('breatheOrb');
  if (orb) {
    orb.className = 'breathe-orb';
    orb.innerHTML = '<span>Begin</span><small style="font-size:11px;opacity:.9">4-4-6</small>';
  }
  const btn = $('breatheToggleBtn');
  if (btn) btn.textContent = 'Start Calm Breathing Dhikr';
}

function startBreathing() {
  breatheActive = true;
  let tick = 0; // 14s total cycle: 0..3 inhale (4s), 4..7 hold (4s), 8..13 exhale (6s)
  const step = () => {
    const orb = $('breatheOrb');
    const guide = $('breatheGuideText');
    if (!orb || !breatheActive) {
      window.clearInterval(breatheTimerId);
      return;
    }
    const pos = tick % 14;
    if (pos < 4) {
      orb.className = 'breathe-orb inhale';
      orb.innerHTML = `<span>Inhale · ${4 - pos}s</span><small style="font-size:11px">SubhanAllah</small>`;
      if (guide) guide.textContent = 'Breathe in gently through your nose… “SubhanAllah”';
    } else if (pos < 8) {
      orb.className = 'breathe-orb hold';
      orb.innerHTML = `<span>Hold · ${8 - pos}s</span><small style="font-size:11px">Alhamdulillah</small>`;
      if (guide) guide.textContent = 'Hold softly with presence… “Alhamdulillah”';
    } else {
      orb.className = 'breathe-orb exhale';
      orb.innerHTML = `<span>Exhale · ${14 - pos}s</span><small style="font-size:11px">HasbunAllah</small>`;
      if (guide) guide.textContent = 'Let go slowly with a long exhale… “HasbunAllah”';
    }
    tick += 1;
  };
  step();
  window.clearInterval(breatheTimerId);
  breatheTimerId = window.setInterval(step, 1000);
}

function renderHealingPage() {
  const box = $('healingBody');
  if (!box) return;
  stopBreathing();

  const psychHead: LStr = {
    en: '🧠 Islamic Psychology & Gentle Understanding',
    ro: '🧠 Islami Nafsiyat aur Qalbi Tasalli',
    hi: '🧠 Islamic Psychology aur Dil ki Tasalli',
    ar: '🧠 علم النفس الإسلامي والسكينة',
    ur: '🧠 اسلامی نفسیات اور قلبی تسلی'
  };
  const ruqyahHead: LStr = {
    en: '🌿 Prophetic Ruqyah & Anxiety Relief Duas',
    ro: '🌿 Masnoon Ruqyah aur Pareshani wa Ghabrahat ki Duayein',
    hi: '🌿 Masnoon Ruqyah aur Ghabrahat ki Duayein',
    ar: '🌿 الرقية الشرعية وأدعية الكرب',
    ur: '🌿 مسنون رقیہ اور گھبراہٹ کی دعائیں'
  };
  const motHead: LStr = {
    en: '✨ Gentle Motivation for Heavy Days',
    ro: '✨ Bojh-bharay Dinon ke Liye Narm Hausla',
    hi: '✨ Udaas Dinon ke Liye Narm Hausla',
    ar: '✨ رسائل أمل وتحفيز للأيام الصعبة',
    ur: '✨ بوجھل دنوں کے لیے حوصلہ افزا پیغامات'
  };
  const helpHead: LStr = {
    en: '🌸❤️‍🩹 Muslim Therapist Support (Reaching Out Is Brave)',
    ro: '🌸❤️‍🩹 Muslim Therapist Support (Madad Maangna Himmat Hai)',
    hi: '🌸❤️‍🩹 Muslim Therapist Madad (Madad Maangna Himmat Hai)',
    ar: '🌸❤️‍🩹 دعم نفسي إسلامي متخصص',
    ur: '🌸❤️‍🩹 مسلم تھراپسٹ سے رابطہ (مدد لینا ہمت ہے)'
  };

  box.innerHTML = `
    <div class="breathe-box" style="margin-bottom:14px">
      <strong style="font-size:14.5px;color:#3f5b4a">🫧 Calm Grounding: 4-4-6 Breathing with Dhikr</strong>
      <div class="subtle" id="breatheGuideText" style="margin-top:4px">Settle panic or a racing heart in one slow minute with dhikr.</div>
      <div class="breathe-orb" id="breatheOrb"><span>Begin</span><small style="font-size:11px;opacity:.9">4-4-6</small></div>
      <button type="button" class="btn" id="breatheToggleBtn">Start Calm Breathing Dhikr</button>
    </div>

    <div class="section-head"><h3>${pickL(psychHead)}</h3></div>
    ${ISLAMIC_PSYCH_CARDS.map((c, i) => `
      <article class="card ${['pink', 'lav', 'sage'][i % 3]} story">
        <h4>${pickL(c.title)}</h4>
        <p class="translation">${pickL(c.body)}</p>
        <div class="ref">${c.ref}</div>
      </article>
    `).join('')}

    <div class="section-head"><h3>🌱 Practical Activities & Steps to Overcome Anxiety & Depression</h3></div>
    ${ANXIETY_DEPRESSION_ACTIVITIES.map((act, i) => `
      <div class="card ${['sage', 'lav', 'pink', 'gold'][i % 4]}">
        <h4 style="margin-top:0">${pickL(act.title)}</h4>
        <p class="translation" style="margin-bottom:8px">${pickL(act.desc)}</p>
        <ul style="padding-left:18px;margin:0;font-size:13px;line-height:1.65">
          ${act.steps.map((st) => `<li style="margin-bottom:5px">${pickL(st)}</li>`).join('')}
        </ul>
      </div>
    `).join('')}

    <div class="section-head"><h3>${pickL(ruqyahHead)}</h3></div>
    ${HEALING_RUQYAH_DUAS.map((d, i) => `
      <div class="card ${['gold', 'sage', 'pink', 'lav'][i % 4]}">
        <h3 style="margin-top:0">${pickL(d.title)}</h3>
        <div class="ar-s">${d.a}</div>
        <div class="translit">${d.tr}</div>
        <p class="translation">${pickL(d.m)}</p>
        <div id="healAudio${i}"></div>
        <div class="actions">
          <button type="button" class="btn soft" data-hlshare="${i}">${ui('share')}</button>
          <button type="button" class="btn outline" data-hlcopy="${i}">${ui('copy')}</button>
        </div>
        <div class="ref">${d.ref}</div>
      </div>
    `).join('')}

    <div class="section-head"><h3>${pickL(motHead)}</h3></div>
    ${MOTIVATION_REMINDERS.map((m, i) => `
      <div class="card ${i % 2 ? 'sage' : 'pink'}">
        <p class="translation" style="margin:0">${pickL(m)}</p>
      </div>
    `).join('')}

    <div class="section-head"><h3>${pickL(helpHead)}</h3></div>
    <div class="card lav">
      <p class="translation" style="margin-top:0">If anxiety, panic, hopelessness, or depression feels heavy, please reach out for Islamic &amp; compassionate therapy support:</p>
      <div class="helpline-card">
        <div>
          <strong style="font-size:14px">${THERAPIST_SUPPORT.title}</strong>
          <div class="subtle" style="margin-top:2px">${THERAPIST_SUPPORT.subtitle}</div>
        </div>
      </div>
      <div class="helpline-card">
        <div>
          <strong style="font-size:13px">📞 Phone / WhatsApp</strong>
          <div class="subtle">${THERAPIST_SUPPORT.phoneDisplay}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <a class="btn" href="${THERAPIST_SUPPORT.phoneTel}">Call ↗</a>
          <a class="btn soft" href="${THERAPIST_SUPPORT.whatsappHref}" target="_blank" rel="noopener">WhatsApp ↗</a>
        </div>
      </div>
      <div class="helpline-card">
        <div>
          <strong style="font-size:13px">📸 Instagram</strong>
          <div class="subtle">${THERAPIST_SUPPORT.instagramHandle}</div>
        </div>
        <a class="btn soft" href="${THERAPIST_SUPPORT.instagramHref}" target="_blank" rel="noopener">Open Instagram ↗</a>
      </div>
      <div class="helpline-card" style="margin-bottom:0">
        <div>
          <strong style="font-size:13px">📍 Clinic Location</strong>
          <div class="subtle">${THERAPIST_SUPPORT.address}</div>
        </div>
        <a class="btn outline" href="${THERAPIST_SUPPORT.mapsHref}" target="_blank" rel="noopener">Directions ↗</a>
      </div>
    </div>
  `;

  $('breatheToggleBtn')?.addEventListener('click', () => {
    if (breatheActive) {
      stopBreathing();
    } else {
      startBreathing();
      const btn = $('breatheToggleBtn');
      if (btn) btn.textContent = 'Pause Breathing';
    }
  });

  HEALING_RUQYAH_DUAS.forEach((d, i) => {
    wireAudioBar($(`healAudio${i}`), `heal-dua-${i}`, { arabic: d.a });
    box.querySelector(`[data-hlshare="${i}"]`)?.addEventListener('click', () => {
      shareMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
    });
    box.querySelector(`[data-hlcopy="${i}"]`)?.addEventListener('click', () => {
      copyMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
    });
  });
}

const wallpapersCtrl = initWallpapersAndVision(getLang, showToast);
const gamesCtrl = initExtraGames(getLang);
const wuduSalahCtrl = initWuduSalahGuide(getLang, wireAudioBar);
const streakNotifyCtrl = initStreakAndNotifications(getLang, showToast, (page) => {
  const nav = document.querySelector(`.navbtn[data-page="${page}"]`) as HTMLElement | null;
  if (typeof W.showPage === 'function') W.showPage(page, nav);
});

W.renderNew = function () {
  const l = getLang();

  // Sayyidul Istighfar (exact 6-line text & formatting matching Image 2)
  const sayyidBox = $('sayyid');
  if (sayyidBox) {
    const fullAr = SAYYID_LINES.map((x) => x.a).join(' ');
    const fullTr = SAYYID_LINES.map((x) => x.tr).join(' ');
    const hadithText: LStr = {
      en: 'If somebody recites it during the day with firm faith in it, and dies on the same day before the evening, he will be from the people of Paradise; and if somebody recites it at night with firm faith in it, and dies before the morning, he will be from the people of Paradise.',
      ro: 'Jo shakhs ise din mein pukhta yaqeen ke saath padhe aur shaam se pehle inteqal kar jaye, woh Jannatiyon mein se hoga; aur jo raat mein yaqeen ke saath padhe aur subah se qabl inteqal kar jaye, woh bhi Jannatiyon mein se hoga.',
      hi: 'Jo shakhs ise din mein pakke yaqeen ke saath padhe aur shaam se pehle faut ho jaye, to woh Jannatiyon mein se hai; aur jo raat mein yaqeen ke saath padhe aur subah se pehle faut ho jaye, woh bhi Jannatiyon mein se hai.',
      ar: 'مَنْ قَالَهَا مِنَ النَّهَارِ مُوقِنًا بِهَا فَمَاتَ مِنْ يَوْمِهِ قَبْلَ أَنْ يُمْسِيَ فَهُوَ مِنْ أَهْلِ الْجَنَّةِ، وَمَنْ قَالَهَا مِنَ اللَّيْلِ وَهُوَ مُوقِنٌ بِهَا فَمَاتَ قَبْلَ أَنْ يُصْبِحَ فَهُوَ مِنْ أَهْلِ الْجَنَّةِ',
      ur: 'جو شخص اسے دن میں پختہ یقین کے ساتھ پڑھے اور شام سے پہلے فوت ہو جائے تو وہ جنتیوں میں سے ہے، اور جو رات کو یقین کے ساتھ پڑھے اور صبح سے پہلے فوت ہو جائے تو وہ بھی جنتیوں میں سے ہے۔'
    };
    const title: LStr = {
      en: 'Sayyidul Istighfar: The Best Dua for Allah’s Forgiveness',
      ro: 'Sayyidul Istighfar: Maghfirat ki Sabse Behtareen Dua',
      hi: 'Sayyidul Istighfar: Maafi ki Sabse Behtareen Dua',
      ar: 'سيد الاستغفار: أفضل دعاء للمغفرة',
      ur: 'سید الاستغفار: مغفرت کی سب سے بہترین دعا'
    };
    const reciteSub: LStr = {
      en: 'Recite once in the Morning and once in the Evening',
      ro: 'Subah ek martaba aur Shaam ek martaba padhein',
      hi: 'Subah ek baar aur Shaam ek baar padhein',
      ar: 'تُقال مرة في الصباح ومرة في المساء',
      ur: 'صبح ایک بار اور شام ایک بار پڑھیں'
    };

    const linesHtml = SAYYID_LINES.map((line) => {
      const lineMeaning = l === 'ar' ? '' : pickL(line);
      return `
        <div class="sayyid-line">
          <div class="ar-s">${line.a}</div>
          <div class="tr-line">${line.tr}</div>
          ${lineMeaning ? `<div class="en-line">${lineMeaning}</div>` : ''}
        </div>
      `;
    }).join('');

    sayyidBox.innerHTML = `
      <div class="card gold">
        <h3 style="text-align:center;margin:0 0 4px;color:#6b4560">${pickL(title)}</h3>
        <div class="subtle" style="text-align:center;font-weight:600;margin-bottom:10px">${pickL(reciteSub)}</div>
        <div>${linesHtml}</div>
        <div id="sayyidAudio"></div>
        <div class="actions">
          <button class="btn soft" id="sayyidShareBtn">${ui('share')}</button>
          <button class="btn outline" id="sayyidCopyBtn">${ui('copy')}</button>
        </div>
        <div class="card sage" style="margin-top:10px;margin-bottom:0">
          <div class="hadith-text" style="font-style:italic">${pickL(hadithText)}</div>
          <div class="ref" style="text-align:center;font-weight:600">[Sahih al-Bukhari 6306]</div>
        </div>
      </div>
    `;
    wireAudioBar($('sayyidAudio'), 'sayyidul-istighfar', { arabic: fullAr });
    const fullMean = SAYYID_LINES.map((x) => pickL(x)).join(' ');
    $('sayyidShareBtn')?.addEventListener('click', () => {
      shareMessage(buildShareMessage(fullAr, fullTr, fullMean, 'Sahih al-Bukhari 6306'));
    });
    $('sayyidCopyBtn')?.addEventListener('click', () => {
      copyMessage(buildShareMessage(fullAr, fullTr, fullMean, 'Sahih al-Bukhari 6306'));
    });
  }

  renderAdhkarList();
  renderDuroodSection();
  renderSurahsSection();

  const duroodHeadEl = document.querySelector('#durood .hero h2');
  if (duroodHeadEl) {
    duroodHeadEl.innerHTML = 'ﷺ Durood Sharif';
  }

  // Seerah & Wives
  const seerahHead: LStr = { en: 'Seerah of the Prophet ﷺ', ro: 'Seerat-un-Nabi ﷺ', hi: 'Nabi ﷺ ki Seerat', ar: 'السيرة النبوية', ur: 'سیرتِ نبی ﷺ' };
  const seerahSub: LStr = { en: 'Summarized from Ar-Raheeq Al-Makhtum (The Sealed Nectar).', ro: 'Ar-Raheeq Al-Makhtum (The Sealed Nectar) se makhuz mukhtasar khulasa.', hi: 'Ar-Raheeq Al-Makhtum (The Sealed Nectar) se mukhtasar khulasa.', ar: 'ملخص من كتاب الرحيق المختوم.', ur: 'الرحیق المختوم سے ماخوذ مختصر سیرت۔' };
  const wivesTab: LStr = { en: 'Mothers of the Believers', ro: 'Azwaj-e-Mutahharat (Ummahat-ul-Momineen)', hi: 'Azwaj-e-Mutahharat', ar: 'أمهات المؤمنين', ur: 'ازواجِ مطہراتؓ' };
  if ($('seerahH')) $('seerahH')!.textContent = pickL(seerahHead);
  if ($('seerahP')) $('seerahP')!.textContent = pickL(seerahSub);
  if ($('stL')) $('stL')!.textContent = pickL(seerahHead);
  if ($('stW')) $('stW')!.textContent = pickL(wivesTab);

  if ($('seerahLife')) {
    $('seerahLife')!.innerHTML = SEERAH_I18N.map((x, i) => `
      <details class="card ${['pink', 'lav', 'sage', 'gold'][i % 4]}">
        <summary><b>${pickL(x.title)}</b></summary>
        <p class="translation">${pickL(x.body)}</p>
      </details>
    `).join('');
  }
  if ($('seerahWives')) {
    $('seerahWives')!.innerHTML = WIVES_I18N.map((x, i) => `
      <details class="card ${i % 2 ? 'lav' : 'pink'}">
        <summary><b>${pickL(x.title)}</b></summary>
        <p class="translation">${pickL(x.body)}</p>
      </details>
    `).join('');
  }

  // Caliphs
  const calHead: LStr = { en: 'The Four Rightly-Guided Caliphs', ro: 'Chaar Khulafa-e-Rashidin (RA)', hi: 'Chaar Khulafa-e-Rashidin', ar: 'الخلفاء الراشدون الأربعة', ur: 'چار خلفائے راشدینؓ' };
  const calSub: LStr = { en: 'Their lives and legacy in brief.', ro: 'Unki hayaat aur khidmat ka mukhtasar tazkirah.', hi: 'Unki zindagi aur khidmat ka mukhtasar bayan.', ar: 'نبذة عن سيرتهم ومناقبهم.', ur: 'ان کی حیات و خدمات کا مختصر تذکرہ۔' };
  if ($('calH')) $('calH')!.textContent = pickL(calHead);
  if ($('calP')) $('calP')!.textContent = pickL(calSub);
  if ($('calList')) {
    $('calList')!.innerHTML = CALIPHS_I18N.map((c, i) => `
      <div class="card ${['pink', 'sage', 'lav', 'gold'][i % 4]}">
        <h3>${pickL(c.name)}</h3>
        <div class="subtle">${pickL(c.title)}</div>
        <p class="translation">${pickL(c.bio)}</p>
      </div>
    `).join('') + `<p class="ref">${pickL(CALIPHS_NOTE)}</p>`;
  }

  // Duas (Daily, Prophets, 40 Rabbana, Isal-e-Sawab)
  const duasHead: LStr = { en: 'Daily Duas, Prophets’ Duas, 40 Rabbana & Isal-e-Sawab', ro: 'Masnoon Duayein, Anbiya (AS) ki Duayein, 40 Rabbana aur Isal-e-Sawab', hi: 'Masnoon Duayein, Anbiya ki Duayein, 40 Rabbana aur Isal-e-Sawab', ar: 'الأدعية اليومية وأدعية الأنبياء و٤٠ ربنا وإهداء الثواب', ur: 'مسنون دعائیں، انبیاءؑ کی دعائیں، ۴۰ ربنا اور ایصالِ ثواب' };
  const duasSub: LStr = { en: 'Qur’anic and prophetic supplications, 40 Rabbana, and Isal-e-Sawab for loved ones.', ro: 'Qur’ani aur Masnoon duayein, 40 Rabbana, aur Marhumeen ke liye Isal-e-Sawab.', hi: 'Qur’ani aur masnoon duayein, 40 Rabbana, aur Isal-e-Sawab.', ar: 'أدعية قرآنية ونبوية و٤٠ ربنا وإهداء الثواب للأحباب.', ur: 'قرآنی و مسنون دعائیں، ۴۰ ربنا اور مرحومین کے لیے ایصالِ ثواب۔' };
  if ($('duasH')) $('duasH')!.textContent = pickL(duasHead);
  if ($('duasP')) $('duasP')!.textContent = pickL(duasSub);
  if ($('dtD')) $('dtD')!.textContent = pickL({ en: 'Daily Duas', ro: 'Rozmarra Duayein', hi: 'Rozana Duayein', ar: 'أدعية يومية', ur: 'روزانہ دعائیں' });
  if ($('dtP')) $('dtP')!.textContent = pickL({ en: 'Duas of Prophets', ro: 'Anbiya (AS) ki Duayein', hi: 'Anbiya ki Duayein', ar: 'أدعية الأنبياء', ur: 'انبیاءؑ کی دعائیں' });
  if ($('dtR')) $('dtR')!.textContent = ui('rabbanaTab');
  if ($('dtI')) $('dtI')!.textContent = pickL({ en: '🤍 Isal-e-Sawab', ro: '🤍 Isal-e-Sawab', hi: '🤍 Isal-e-Sawab', ar: '🤍 إهداء الثواب', ur: '🤍 ایصالِ ثواب' });

  const renderDualCards = (targetId: string, items: typeof DAILY_DUAS_I18N, prefix: string) => {
    const box = $(targetId);
    if (!box) return;
    box.innerHTML = items.map((d, i) => `
      <div class="card ${['pink', 'lav', 'sage', 'gold'][i % 4]}">
        <h3>${pickL(d.title)}</h3>
        <div class="ar-s">${d.a}</div>
        <div class="translit">${d.tr}</div>
        <p class="translation">${pickL(d.m)}</p>
        <div id="${prefix}Aud${i}"></div>
        <div class="actions">
          <button class="btn soft" data-dshare="${prefix}-${i}">${ui('share')}</button>
          <button class="btn outline" data-dcopy="${prefix}-${i}">${ui('copy')}</button>
        </div>
        <div class="ref">${d.ref}</div>
      </div>
    `).join('');
    items.forEach((d, i) => {
      wireAudioBar($(`${prefix}Aud${i}`), `${prefix}-${i}`, { arabic: d.a });
      box.querySelector(`[data-dshare="${prefix}-${i}"]`)?.addEventListener('click', () => {
        shareMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
      });
      box.querySelector(`[data-dcopy="${prefix}-${i}"]`)?.addEventListener('click', () => {
        copyMessage(buildShareMessage(d.a, d.tr, pickL(d.m), d.ref));
      });
    });
  };

  renderDualCards('duasDaily', DAILY_DUAS_I18N, 'dd');
  renderDualCards('duasProphets', PROPHETS_DUAS_I18N, 'pd');
  renderRabbana40();

  // Refresh UI_EXTRA [data-i] keys
  document.querySelectorAll('[data-i]').forEach((el) => {
    const k = (el as HTMLElement).dataset.i;
    if (k && UI_EXTRA[l]?.[k]) el.textContent = UI_EXTRA[l][k];
  });
  const searchEl = $('nameSearch') as HTMLInputElement | null;
  if (searchEl) searchEl.placeholder = ui('nameSearchPlaceholder');

  renderEnhancedHome();
  syncMoodHealingButton();
  renderExplorePage();
  ensureExploreBackBars();
  renderDhikrBulletList();
  renderAsmaAyahs();
  if (W.renderNames) W.renderNames();
  W.renderHereafter();
  renderHealingPage();
  wallpapersCtrl.renderWallpapers();
  wuduSalahCtrl.renderWuduSalahPage();
  renderSourcesPage();
  renderPrivacyPage();
  gamesCtrl.refreshGames();
  streakNotifyCtrl.renderAll();
  W.hijri();
  renderPwaInstallBar();
  updateOnlineStatus();
};

// Wrap setLanguage so everything re-renders cleanly on language switch and persists selection
const baseSetLang = W.setLanguage;
W.setLanguage = function (v: string) {
  try {
    localStorage.setItem('alq_lang', v);
  } catch { /* ignore */ }
  const sel = $('language') as HTMLSelectElement | null;
  if (sel && sel.value !== v) sel.value = v;
  if (baseSetLang) baseSetLang(v);
  W.renderNew();
};

// Offline PWA Registration, Install Prompt & Connectivity Indicator
let deferredPrompt: any = null;

function isStandaloneMode(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
}

function isIOSDevice(): boolean {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function renderPwaInstallBar() {
  const bar = $('pwaBar');
  if (!bar) return;
  if (isStandaloneMode()) {
    bar.innerHTML = '';
    return;
  }
  bar.innerHTML = `
    <div class="pwa-install-bar">
      <span>📲 <b>Offline Ready:</b> Save Al Hikmah App to your phone</span>
      <button type="button" class="btn soft" id="pwaInstallBtn" style="padding:6px 11px;font-size:11.5px">${ui('installApp')}</button>
    </div>
    <div id="iosInstallGuide" class="card gold hidden" style="margin:8px 0 0;padding:10px 12px;font-size:12px">
      <b>Install for Offline Use:</b> In Safari/Chrome, tap the browser menu (<b>Share ⎋</b> on iOS or <b>⋮</b> on Android) and choose <b>“Add to Home Screen” / “Install app”</b>.
      <button type="button" class="btn outline" id="closeIosGuide" style="margin-left:8px;padding:3px 9px;font-size:11px">Close</button>
    </div>
  `;

  $('closeIosGuide')?.addEventListener('click', () => {
    $('iosInstallGuide')?.classList.add('hidden');
  });

  $('pwaInstallBtn')?.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const res = await deferredPrompt.userChoice;
        if (res.outcome === 'accepted') {
          showToast('Installing Al Hikmah App for offline use ✓');
          deferredPrompt = null;
        }
      } catch { /* ignore */ }
      return;
    }
    if (isIOSDevice()) {
      $('iosInstallGuide')?.classList.remove('hidden');
    } else {
      $('iosInstallGuide')?.classList.remove('hidden');
      showToast('Use browser menu ⋮ → Install app / Add to Home Screen');
    }
  });
}

function updateOnlineStatus() {
  const banner = $('offlineBanner');
  if (!banner) return;
  banner.textContent = ui('offlineMsg');
  banner.classList.toggle('hidden', navigator.onLine);
}

window.addEventListener('beforeinstallprompt', (e: Event) => {
  e.preventDefault();
  deferredPrompt = e;
  renderPwaInstallBar();
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  renderPwaInstallBar();
  showToast('Al Hikmah App installed offline ✓');
});

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

if (import.meta.env.DEV) {
  if ('serviceWorker' in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker
      .getRegistrations()
      .then(async (regs) => {
        let unregistered = false;
        for (const reg of regs) {
          const ok = await reg.unregister().catch(() => false);
          if (ok) unregistered = true;
        }
        if ('caches' in window) {
          const keys = await caches.keys().catch(() => [] as string[]);
          await Promise.all(
            keys
              .filter((k) => k.includes('workbox') || k.includes('precache') || k.includes('vite') || k.includes('al-hikmah'))
              .map((k) => caches.delete(k).catch(() => false))
          );
        }
        const reloadKey = 'alq_dev_sw_cleaned_v1';
        if ((hadController || unregistered) && !sessionStorage.getItem(reloadKey)) {
          sessionStorage.setItem(reloadKey, '1');
          window.location.reload();
        }
      })
      .catch(() => {});
  }
} else {
  const hadController = 'serviceWorker' in navigator && Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.addEventListener('message', (event) => {
      const msg = event.data as { type?: string; page?: string } | null;
      if (msg?.type === 'navigate' && msg.page && document.getElementById(msg.page) && typeof W.showPage === 'function') {
        W.showPage(msg.page);
      }
    });
  }
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      updateSW(true);
    },
    onRegisteredSW(_swUrl, reg) {
      if (reg) {
        reg.update().catch(() => {});
        const regAny = reg as ServiceWorkerRegistration & {
          periodicSync?: { register: (tag: string, opts: { minInterval: number }) => Promise<void> };
          sync?: { register: (tag: string) => Promise<void> };
        };
        if (regAny.periodicSync?.register) {
          regAny.periodicSync.register('al-hikmah-daily-refresh', { minInterval: 24 * 60 * 60 * 1000 }).catch(() => {});
        }
        if (regAny.sync?.register) {
          regAny.sync.register('al-hikmah-sync').catch(() => {});
        }
      }
    },
    onOfflineReady() {
      showToast('Al Hikmah App cached — works offline ✓');
    }
  });
}

// Keep URL and Android TWA hardware Back-button history clean across tabs & subpages
let currentActivePage = 'home';
let isHandlingPopState = false;
const baseShowPage = W.showPage;
if (typeof baseShowPage === 'function') {
  W.showPage = function (id: string, btn?: HTMLElement, opts?: { skipHistory?: boolean }) {
    baseShowPage(id, btn);
    if (id === 'explore') {
      renderExplorePage();
    }
    const navTarget = EXPLORE_SUBPAGES.has(id) ? 'explore' : id === 'privacy' ? 'profile' : id;
    document.querySelectorAll('.navbtn').forEach((b) => {
      b.classList.toggle('active', (b as HTMLElement).dataset.page === navTarget);
    });
    const wasPrivacy = isPrivacyPath();
    if (id !== 'privacy' && wasPrivacy) {
      window.history.replaceState({ page: id }, '', getAppBasePath());
    } else if (!isHandlingPopState && !opts?.skipHistory && id !== currentActivePage && id !== 'privacy') {
      window.history.pushState({ page: id }, '');
    }
    currentActivePage = id;
  };
}

$('privacyFooterLink')?.addEventListener('click', (e) => {
  e.preventDefault();
  openPrivacyPolicyPage(true);
});

$('openPrivacyFromProfile')?.addEventListener('click', (e) => {
  e.preventDefault();
  openPrivacyPolicyPage(true);
});

$('openSourcesFromProfile')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (typeof W.showPage === 'function') {
    W.showPage('sources');
  }
});

window.addEventListener('popstate', (event) => {
  isHandlingPopState = true;
  try {
    if (isPrivacyPath()) {
      openPrivacyPolicyPage(false);
    } else if (typeof W.showPage === 'function') {
      const statePage = (event.state as { page?: string } | null)?.page;
      const targetPage = statePage && document.getElementById(statePage) ? statePage : 'home';
      W.showPage(targetPage, undefined, { skipHistory: true });
    }
  } finally {
    isHandlingPopState = false;
  }
});

// Track daily streak activities across Durood, Journal, and Games
const baseTapDurood = W.tapDurood;
if (typeof baseTapDurood === 'function') {
  W.tapDurood = function () {
    baseTapDurood();
    streakNotifyCtrl.recordActivity('dhikr', true);
  };
}

const baseSaveJournal = W.saveJournal;
if (typeof baseSaveJournal === 'function') {
  W.saveJournal = function () {
    baseSaveJournal();
    renderPastJournalEntries();
    streakNotifyCtrl.recordActivity('journal', false);
    showToast('Reflection saved ✓');
  };
}

document.getElementById('games')?.addEventListener('click', (e) => {
  const target = e.target as HTMLElement | null;
  if (!target) return;
  if (target.closest('.quiz-option, .memory-card, .match-item, .count-btn, .city-btn, #cScrCheck, #scramblePanel .btn:not(.outline), #truefalsePanel .btn:not(.outline)')) {
    streakNotifyCtrl.recordActivity('games', false);
  }
});

// Restore persisted app language, theme palette, and reading text size before initial render
function applyThemePreference(theme: string) {
  const valid = theme === 'emerald' || theme === 'gold' ? theme : 'pastel';
  document.body.classList.remove('theme-emerald', 'theme-gold');
  if (valid === 'emerald') document.body.classList.add('theme-emerald');
  if (valid === 'gold') document.body.classList.add('theme-gold');
  try {
    localStorage.setItem('alq_theme', valid);
  } catch { /* ignore */ }
  document.querySelectorAll('#themeSelector [data-theme]').forEach((btn) => {
    btn.classList.toggle('active', (btn as HTMLElement).dataset.theme === valid);
  });
}

function applyTextSizePreference(size: string) {
  const valid = size === 'large' ? 'large' : 'normal';
  document.body.classList.toggle('text-large', valid === 'large');
  try {
    localStorage.setItem('alq_text_size', valid);
  } catch { /* ignore */ }
  document.querySelectorAll('#textSizeSelector [data-tsize]').forEach((btn) => {
    btn.classList.toggle('active', (btn as HTMLElement).dataset.tsize === valid);
  });
}

$('themeSelector')?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement | null)?.closest('[data-theme]') as HTMLElement | null;
  if (!btn) return;
  applyThemePreference(btn.dataset.theme || 'pastel');
  showToast('Theme updated ✓');
});

$('textSizeSelector')?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement | null)?.closest('[data-tsize]') as HTMLElement | null;
  if (!btn) return;
  applyTextSizePreference(btn.dataset.tsize || 'normal');
  showToast('Text size updated ✓');
});

try {
  const savedLang = localStorage.getItem('alq_lang');
  const sel = $('language') as HTMLSelectElement | null;
  if (sel && savedLang && ['en', 'ro', 'hi', 'ar', 'ur'].includes(savedLang)) {
    sel.value = savedLang;
  }
  applyThemePreference(localStorage.getItem('alq_theme') || 'pastel');
  applyTextSizePreference(localStorage.getItem('alq_text_size') || 'normal');
} catch { /* ignore */ }

// Initial run
wireMoodObserver();
W.setLanguage(getLang());
renderPwaInstallBar();
updateOnlineStatus();
if (isPrivacyPath()) {
  window.history.replaceState({ page: 'privacy' }, '', window.location.href);
  openPrivacyPolicyPage(false);
} else {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page') || '';
  const cleanedPage = rawPage.replace(/^web\+alhikmah:\/{0,2}/i, '').replace(/\/+$/, '');
  let initialPage = 'home';
  if (cleanedPage && document.getElementById(cleanedPage) && typeof W.showPage === 'function') {
    initialPage = cleanedPage;
    W.showPage(cleanedPage, undefined, { skipHistory: true });
  }
  const sharedParts = [params.get('share_title'), params.get('share_text'), params.get('share_url')]
    .map((s) => (s || '').trim())
    .filter(Boolean);
  if (sharedParts.length > 0) {
    initialPage = 'journal';
    if (typeof W.showPage === 'function') W.showPage('journal', undefined, { skipHistory: true });
    const ta = $('gratitudeText') as HTMLTextAreaElement | null;
    if (ta) {
      const existing = ta.value.trim();
      ta.value = existing ? `${existing}\n\n${sharedParts.join('\n')}` : sharedParts.join('\n');
      showToast('Shared reflection added to Qalb Journal ✓');
    }
  }
  window.history.replaceState({ page: initialPage }, '', window.location.href);
}

// Handle OS file_handlers launches (.txt / .md) into Qalb Journal
const wLaunchQueue = (window as unknown as { launchQueue?: { setConsumer: (cb: (params: { files?: Array<{ getFile: () => Promise<File> }> }) => void) => void } }).launchQueue;
if (wLaunchQueue?.setConsumer) {
  wLaunchQueue.setConsumer(async (launchParams) => {
    const fileHandle = launchParams?.files?.[0];
    if (!fileHandle) return;
    try {
      const file = await fileHandle.getFile();
      const text = await file.text();
      if (typeof W.showPage === 'function') W.showPage('journal');
      const ta = $('gratitudeText') as HTMLTextAreaElement | null;
      if (ta && text.trim()) {
        const existing = ta.value.trim();
        ta.value = existing ? `${existing}\n\n${text.trim()}` : text.trim();
        showToast(`Opened "${file.name}" in Qalb Journal ✓`);
      }
    } catch { /* ignore unreadable file */ }
  });
}

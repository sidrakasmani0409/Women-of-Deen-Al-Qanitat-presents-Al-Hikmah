/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { tL, type Lang, type LStr } from './noor-i18n';
import { computeMumbaiPrayerTimes, formatTimeIST } from './noor-prayer-qaza';

export type ActivityKind = 'visit' | 'dhikr' | 'games' | 'journal' | 'quran';
export type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

interface StreakState {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  history: string[];
  todayDate: string;
  todayActions: Record<ActivityKind, boolean>;
}

interface NotifyPrefs {
  salahEnabled: boolean;
  salahLeadMins: 0 | 5 | 10 | 15;
  salahPrayers: Record<PrayerKey, boolean>;
  dailyEnabled: boolean;
  dailyTime: string;
  eveningEnabled: boolean;
  eveningTime: string;
  gamesEnabled: boolean;
  gamesTime: string;
}

const STREAK_KEY = 'alq_streak_v1';
const NOTIFY_PREFS_KEY = 'alq_notify_prefs_v1';
const NOTIFY_SENT_KEY = 'alq_notify_sent_v1';

function getLocalYmd(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function emptyTodayActions(): Record<ActivityKind, boolean> {
  return { visit: false, dhikr: false, games: false, journal: false, quran: false };
}

function loadStreakState(): StreakState {
  const today = getLocalYmd();
  const yesterday = getLocalYmd(new Date(Date.now() - 86400000));
  const fallback: StreakState = {
    currentStreak: 0,
    bestStreak: 0,
    lastActiveDate: '',
    history: [],
    todayDate: today,
    todayActions: emptyTodayActions()
  };

  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StreakState>;
    const history = Array.isArray(parsed.history) ? parsed.history.filter((x) => typeof x === 'string') : [];
    const lastActiveDate = typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : '';
    let currentStreak = Math.max(0, Number(parsed.currentStreak || 0));
    const bestStreak = Math.max(currentStreak, Number(parsed.bestStreak || 0));

    // Preserve streak only if active today or yesterday
    if (lastActiveDate && lastActiveDate !== today && lastActiveDate !== yesterday) {
      currentStreak = 0;
    }

    const todayActions =
      parsed.todayDate === today && parsed.todayActions
        ? { ...emptyTodayActions(), ...parsed.todayActions }
        : emptyTodayActions();

    return {
      currentStreak,
      bestStreak,
      lastActiveDate,
      history: history.slice(-60),
      todayDate: today,
      todayActions
    };
  } catch {
    return fallback;
  }
}

function saveStreakState(state: StreakState) {
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function defaultNotifyPrefs(): NotifyPrefs {
  return {
    salahEnabled: false,
    salahLeadMins: 5,
    salahPrayers: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true },
    dailyEnabled: false,
    dailyTime: '08:00',
    eveningEnabled: false,
    eveningTime: '18:30',
    gamesEnabled: false,
    gamesTime: '16:30'
  };
}

function loadNotifyPrefs(): NotifyPrefs {
  const def = defaultNotifyPrefs();
  try {
    const raw = localStorage.getItem(NOTIFY_PREFS_KEY);
    if (!raw) return def;
    const p = JSON.parse(raw) as Partial<NotifyPrefs>;
    const lead = p.salahLeadMins === 0 || p.salahLeadMins === 5 || p.salahLeadMins === 10 || p.salahLeadMins === 15 ? p.salahLeadMins : def.salahLeadMins;
    return {
      salahEnabled: Boolean(p.salahEnabled),
      salahLeadMins: lead,
      salahPrayers: { ...def.salahPrayers, ...(p.salahPrayers || {}) },
      dailyEnabled: Boolean(p.dailyEnabled),
      dailyTime: typeof p.dailyTime === 'string' && /^\d{2}:\d{2}$/.test(p.dailyTime) ? p.dailyTime : def.dailyTime,
      eveningEnabled: Boolean(p.eveningEnabled),
      eveningTime: typeof p.eveningTime === 'string' && /^\d{2}:\d{2}$/.test(p.eveningTime) ? p.eveningTime : def.eveningTime,
      gamesEnabled: Boolean(p.gamesEnabled),
      gamesTime: typeof p.gamesTime === 'string' && /^\d{2}:\d{2}$/.test(p.gamesTime) ? p.gamesTime : def.gamesTime
    };
  } catch {
    return def;
  }
}

function saveNotifyPrefs(prefs: NotifyPrefs) {
  try {
    localStorage.setItem(NOTIFY_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* ignore */
  }
}

function loadSentMap(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(NOTIFY_SENT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function markNotificationSent(key: string) {
  const todayPrefix = getLocalYmd();
  const prev = loadSentMap();
  const pruned: Record<string, boolean> = {};
  Object.keys(prev).forEach((k) => {
    if (k.startsWith(todayPrefix)) pruned[k] = true;
  });
  pruned[key] = true;
  try {
    localStorage.setItem(NOTIFY_SENT_KEY, JSON.stringify(pruned));
  } catch {
    /* ignore */
  }
}

function getAsrMethod(): 'hanafi' | 'shafi' {
  try {
    return localStorage.getItem('alq_asr_method') === 'shafi' ? 'shafi' : 'hanafi';
  } catch {
    return 'hanafi';
  }
}

function parseTodayTimeMs(hhmm: string): number {
  const [hh, mm] = hhmm.split(':').map(Number);
  const d = new Date();
  d.setHours(Number.isFinite(hh) ? hh : 8, Number.isFinite(mm) ? mm : 0, 0, 0);
  return d.getTime();
}

export function initStreakAndNotifications(
  getLang: () => Lang,
  showToast: (msg: string) => void,
  navigateTo: (page: string) => void
) {
  let schedulerId: number | undefined;
  let notifyExpanded = true;

  function recordActivity(kind: ActivityKind, silent = false) {
    const today = getLocalYmd();
    const yesterday = getLocalYmd(new Date(Date.now() - 86400000));
    const state = loadStreakState();

    const wasNewDay = state.lastActiveDate !== today;
    if (wasNewDay) {
      state.currentStreak = state.lastActiveDate === yesterday ? state.currentStreak + 1 : 1;
      state.bestStreak = Math.max(state.bestStreak, state.currentStreak);
      state.lastActiveDate = today;
      if (!state.history.includes(today)) {
        state.history.push(today);
        state.history = state.history.slice(-60);
      }
    }

    const firstOfKindToday = !state.todayActions[kind];
    state.todayActions[kind] = true;
    saveStreakState(state);

    renderTopQuickBar();
    renderStreakHome();
    renderGamesStreak();

    if (!silent && wasNewDay && state.currentStreak >= 1) {
      const lang = getLang();
      const msg =
        lang === 'ur'
          ? `ماشاءاللہ! آپ کا روزانہ سلسلہ: ${state.currentStreak} دن`
          : lang === 'ar'
            ? `ما شاء الله! سلسلة متابعتك اليومية: ${state.currentStreak} يوم`
            : `MashaAllah! Daily streak: ${state.currentStreak} day${state.currentStreak === 1 ? '' : 's'}`;
      showToast(msg);
    } else if (!silent && firstOfKindToday && kind === 'games') {
      showToast('Deen Games logged for today’s streak ✓');
    }
  }

  function showInAppAlertBanner(title: string, body: string, targetPage?: string) {
    const box = document.getElementById('inAppNotifyContainer');
    if (!box) {
      showToast(`${title} — ${body}`);
      return;
    }
    box.innerHTML = `
      <div class="notify-live-banner" role="alert">
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:700;color:#4a3942">${title}</div>
          <div style="font-size:12px;color:#5f5258;margin-top:2px;line-height:1.45">${body}</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-shrink:0">
          ${targetPage ? `<button type="button" class="btn" id="inAppAlertOpenBtn" style="padding:6px 11px;font-size:11.5px;min-height:36px">Open</button>` : ''}
          <button type="button" class="btn outline" id="inAppAlertCloseBtn" style="padding:6px 10px;font-size:11.5px;min-height:36px" aria-label="Dismiss reminder">Dismiss</button>
        </div>
      </div>
    `;
    document.getElementById('inAppAlertOpenBtn')?.addEventListener('click', () => {
      if (targetPage) navigateTo(targetPage);
      box.innerHTML = '';
    });
    document.getElementById('inAppAlertCloseBtn')?.addEventListener('click', () => {
      box.innerHTML = '';
    });
  }

  async function dispatchNotification(title: string, body: string, tag: string, targetPage?: string) {
    showInAppAlertBanner(title, body, targetPage);

    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, {
            body,
            icon: './pwa-192x192.png',
            badge: './pwa-192x192.png',
            tag,
            data: { page: targetPage || 'home' }
          });
          return;
        }
      }
      new Notification(title, {
        body,
        icon: './pwa-192x192.png',
        tag
      });
    } catch {
      /* Notification API blocked in iframe/preview; in-app banner already displayed */
    }
  }

  async function requestNotificationAccess(): Promise<NotificationPermission | 'unsupported'> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Browser notifications unavailable here — in-app alerts remain active ✓');
      return 'unsupported';
    }
    try {
      const res = await Notification.requestPermission();
      renderNotificationsPanel();
      if (res === 'granted') {
        showToast('Notifications enabled ✓');
      } else if (res === 'denied') {
        showToast('Browser alerts blocked — in-app reminders will still appear');
      }
      return res;
    } catch {
      showToast('In-app reminders enabled ✓');
      return 'unsupported';
    }
  }

  function checkScheduledNotifications() {
    const prefs = loadNotifyPrefs();
    const sent = loadSentMap();
    const today = getLocalYmd();
    const nowMs = Date.now();
    const state = loadStreakState();

    // 1. Salah Times Alerts (5-minute catchup window)
    if (prefs.salahEnabled) {
      const times = computeMumbaiPrayerTimes(new Date(), getAsrMethod());
      const prayerNames: { key: PrayerKey; label: string }[] = [
        { key: 'fajr', label: 'Fajr' },
        { key: 'dhuhr', label: 'Dhuhr' },
        { key: 'asr', label: 'Asr' },
        { key: 'maghrib', label: 'Maghrib' },
        { key: 'isha', label: 'Isha' }
      ];
      prayerNames.forEach((p) => {
        if (!prefs.salahPrayers[p.key]) return;
        const prayerMs = times[p.key];
        const alertMs = prayerMs - prefs.salahLeadMins * 60000;
        const sentKey = `${today}:salah:${p.key}`;
        if (!sent[sentKey] && nowMs >= alertMs && nowMs <= alertMs + 5 * 60000) {
          markNotificationSent(sentKey);
          const timeStr = formatTimeIST(prayerMs);
          const body =
            prefs.salahLeadMins === 0
              ? `It is time for ${p.label} Salah (${timeStr} IST).`
              : `${p.label} Salah is in ${prefs.salahLeadMins} minutes (${timeStr} IST).`;
          void dispatchNotification(`🕌 ${p.label} Prayer Reminder`, body, `alhikmah-salah-${p.key}`, 'wuduSalah');
        }
      });
    }

    // 2. Morning Daily Reminder (10-minute window)
    if (prefs.dailyEnabled) {
      const targetMs = parseTodayTimeMs(prefs.dailyTime);
      const sentKey = `${today}:daily:morning`;
      if (!sent[sentKey] && nowMs >= targetMs && nowMs <= targetMs + 10 * 60000) {
        markNotificationSent(sentKey);
        const streakTxt = state.currentStreak > 0 ? `Your streak is ${state.currentStreak} day${state.currentStreak === 1 ? '' : 's'}. ` : '';
        void dispatchNotification(
          '☀️ Daily Al Hikmah Reminder',
          `${streakTxt}Read today’s Ayah, Morning Adhkar, and begin with Bismillah.`,
          'alhikmah-daily-morning',
          'adhkar'
        );
      }
    }

    // 3. Evening Adhkar Reminder (10-minute window)
    if (prefs.eveningEnabled) {
      const targetMs = parseTodayTimeMs(prefs.eveningTime);
      const sentKey = `${today}:daily:evening`;
      if (!sent[sentKey] && nowMs >= targetMs && nowMs <= targetMs + 10 * 60000) {
        markNotificationSent(sentKey);
        void dispatchNotification(
          '🌙 Evening Adhkar & Reflection',
          'Take two peaceful minutes for Evening Adhkar, Sayyidul Istighfar, and Qalb Journal.',
          'alhikmah-daily-evening',
          'adhkar'
        );
      }
    }

    // 4. Deen Games Reminder (10-minute window)
    if (prefs.gamesEnabled) {
      const targetMs = parseTodayTimeMs(prefs.gamesTime);
      const sentKey = `${today}:games`;
      if (!sent[sentKey] && nowMs >= targetMs && nowMs <= targetMs + 10 * 60000) {
        markNotificationSent(sentKey);
        const body = state.todayActions.games
          ? `MashaAllah, you already played today! Jump back in anytime to keep your ${state.currentStreak}-day streak glowing.`
          : `Keep your ${Math.max(1, state.currentStreak)}-day streak growing with a quick Sacred Cities puzzle or Asma Trivia round.`;
        void dispatchNotification('🎮 Deen Games Reminder', body, 'alhikmah-games', 'games');
      }
    }
  }

  function buildLast7Days(): { ymd: string; letter: string; dayNum: string; active: boolean; isToday: boolean }[] {
    const state = loadStreakState();
    const today = getLocalYmd();
    const out: { ymd: string; letter: string; dayNum: string; active: boolean; isToday: boolean }[] = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(Date.now() - offset * 86400000);
      const ymd = getLocalYmd(d);
      const letter = d.toLocaleDateString('en-US', { weekday: 'narrow' });
      const dayNum = String(d.getDate());
      out.push({
        ymd,
        letter,
        dayNum,
        active: state.history.includes(ymd),
        isToday: ymd === today
      });
    }
    return out;
  }

  function openStreak() {
    navigateTo('journal');
    window.setTimeout(() => {
      document.getElementById('streakHomeBox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function openNotifications() {
    notifyExpanded = true;
    renderNotificationsPanel();
    navigateTo('profile');
    window.setTimeout(() => {
      document.getElementById('notificationsHomeBox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function renderTopQuickBar() {
    const bar = document.getElementById('topStreakNotifyBar');
    if (!bar) return;
    const state = loadStreakState();
    const prefs = loadNotifyPrefs();
    const activeCount = [prefs.salahEnabled, prefs.dailyEnabled || prefs.eveningEnabled, prefs.gamesEnabled].filter(Boolean).length;

    bar.innerHTML = `
      <div class="quick-streak-strip">
        <button type="button" class="quick-streak-stat" id="topQuickStreakBtn" title="View Daily Streak & Habits">
          <span>🔥 Daily Streak: ${state.currentStreak} day${state.currentStreak === 1 ? '' : 's'}</span>
          <span class="subtle" style="font-weight:500">· Best ${state.bestStreak}</span>
        </button>
        <button type="button" class="quick-notify-btn" id="topQuickNotifyBtn">
          <span>🔔 ${activeCount > 0 ? `Reminders On (${activeCount}/3)` : 'Salah, Daily & Games Alerts'}</span>
        </button>
      </div>
    `;

    document.getElementById('topQuickStreakBtn')?.addEventListener('click', openStreak);
    document.getElementById('topQuickNotifyBtn')?.addEventListener('click', openNotifications);
  }

  function renderStreakHome() {
    const box = document.getElementById('streakHomeBox');
    if (!box) return;
    const lang = getLang();
    const state = loadStreakState();
    const days = buildLast7Days();
    const prefs = loadNotifyPrefs();
    const anyNotifyOn = prefs.salahEnabled || prefs.dailyEnabled || prefs.eveningEnabled || prefs.gamesEnabled;

    const titleTxt: LStr = {
      en: 'Daily Streak & Rhythm',
      ro: 'Rozana Tasalsul (Daily Streak)',
      hi: 'Daily Streak aur Rozana Aamal',
      ar: 'سلسلة المتابعة اليومية',
      ur: 'روزانہ تسلسل (ڈیلی اسٹریك)'
    };

    const completedCount = (['visit', 'dhikr', 'games', 'journal'] as ActivityKind[]).filter((k) => state.todayActions[k]).length;

    box.innerHTML = `
      <div class="card gold" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-size:15px;font-weight:700;color:#5c4529">${tL(titleTxt, lang)}</div>
            <div class="subtle" style="margin-top:2px;font-variant-numeric:tabular-nums">
              Best: ${state.bestStreak} day${state.bestStreak === 1 ? '' : 's'} · Today: ${completedCount}/4 habits
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:26px;font-weight:700;color:#6f5228;line-height:1.1;font-variant-numeric:tabular-nums">
              ${state.currentStreak} <span style="font-size:13px;font-weight:600">day${state.currentStreak === 1 ? '' : 's'}</span>
            </div>
            <div class="subtle">${state.lastActiveDate === state.todayDate ? 'Checked in today ✓' : 'Tap any activity to check in'}</div>
          </div>
        </div>

        <div class="streak-week-strip" aria-label="Last 7 days activity">
          ${days.map((d) => `
            <div class="streak-day-cell ${d.active ? 'active' : ''} ${d.isToday ? 'today' : ''}">
              <span class="streak-day-lbl">${d.letter}</span>
              <span class="streak-day-dot">${d.active ? '✓' : d.dayNum}</span>
            </div>
          `).join('')}
        </div>

        <div class="streak-milestones">
          <span class="${state.todayActions.visit ? 'done' : ''}">${state.todayActions.visit ? '✓' : '○'} Check-in</span>
          <span aria-hidden="true">·</span>
          <span class="${state.todayActions.dhikr ? 'done' : ''}">${state.todayActions.dhikr ? '✓' : '○'} Dhikr</span>
          <span aria-hidden="true">·</span>
          <span class="${state.todayActions.games ? 'done' : ''}">${state.todayActions.games ? '✓' : '○'} Deen Game</span>
          <span aria-hidden="true">·</span>
          <span class="${state.todayActions.journal ? 'done' : ''}">${state.todayActions.journal ? '✓' : '○'} Journal</span>
        </div>

        <div class="actions" style="margin-top:10px;justify-content:space-between;align-items:center">
          <button type="button" class="btn soft" id="streakJumpNotifyBtn" style="min-height:40px">
            ${anyNotifyOn ? '🔔 Manage Reminders' : '🔔 Set Salah, Daily & Game Alerts'}
          </button>
          <button type="button" class="btn outline" id="streakPlayGameBtn" style="min-height:40px">
            Play Deen Game →
          </button>
        </div>
      </div>
    `;

    document.getElementById('streakJumpNotifyBtn')?.addEventListener('click', () => {
      openNotifications();
    });

    document.getElementById('streakPlayGameBtn')?.addEventListener('click', () => {
      navigateTo('games');
    });
  }

  function renderGamesStreak() {
    const box = document.getElementById('gamesStreakBox');
    if (!box) return;
    const state = loadStreakState();
    const prefs = loadNotifyPrefs();
    box.innerHTML = `
      <div class="card sage" style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div>
          <div style="font-size:14px;font-weight:700;color:#34503e;font-variant-numeric:tabular-nums">
            Daily Streak: ${state.currentStreak} day${state.currentStreak === 1 ? '' : 's'} · Best: ${state.bestStreak}
          </div>
          <div class="subtle" style="margin-top:2px">
            ${state.todayActions.games ? 'Today’s Deen Game check-in completed ✓' : 'Answer a question or match pairs below to complete today’s game goal'}
          </div>
        </div>
        <button type="button" class="btn ${prefs.gamesEnabled ? 'soft' : ''}" id="gamesQuickNotifyBtn" style="min-height:40px">
          ${prefs.gamesEnabled ? `🔔 Game Alert: ${prefs.gamesTime}` : '🔔 Enable Daily Game Reminder'}
        </button>
      </div>
    `;

    document.getElementById('gamesQuickNotifyBtn')?.addEventListener('click', async () => {
      const cur = loadNotifyPrefs();
      if (!cur.gamesEnabled) {
        await requestNotificationAccess();
        cur.gamesEnabled = true;
        saveNotifyPrefs(cur);
        showToast(`Daily Game reminder set for ${cur.gamesTime} ✓`);
      } else {
        cur.gamesEnabled = false;
        saveNotifyPrefs(cur);
        showToast('Daily Game reminder turned off');
      }
      renderGamesStreak();
      renderNotificationsPanel();
      renderStreakHome();
      renderTopQuickBar();
    });
  }

  function renderNotificationsPanel() {
    const box = document.getElementById('notificationsHomeBox');
    if (!box) return;
    const prefs = loadNotifyPrefs();
    const perm = typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported';
    const activeCount = [prefs.salahEnabled, prefs.dailyEnabled || prefs.eveningEnabled, prefs.gamesEnabled].filter(Boolean).length;

    const permLabel =
      perm === 'granted'
        ? 'Browser & PWA notifications allowed'
        : perm === 'denied'
          ? 'Browser alerts blocked (in-app reminders active)'
          : perm === 'unsupported'
            ? 'In-app reminders active'
            : 'Tap Allow Alerts for device notifications';

    box.innerHTML = `
      <div class="card lav" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <strong style="font-size:15px;color:#4a3f59">🔔 Notifications</strong>
            <div class="subtle" style="margin-top:2px">
              ${activeCount}/3 categories active · ${permLabel}
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${perm === 'default' ? `<button type="button" class="btn" id="allowNotifyPermBtn" style="min-height:40px">Allow Alerts</button>` : ''}
            <button type="button" class="btn soft" id="toggleNotifyBodyBtn" style="min-height:40px">
              ${notifyExpanded ? 'Hide Details' : 'Show Alerts'}
            </button>
          </div>
        </div>

        <div id="notifySettingsBody" class="${notifyExpanded ? '' : 'hidden'}" style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
          <!-- 1. Salah Times Notifications -->
          <div class="notify-row-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div>
                <strong style="font-size:13.5px">🕌 Salah Time Alerts</strong>
                <div class="subtle">Notifies before or at Mumbai prayer times</div>
              </div>
              <label class="notify-switch">
                <input type="checkbox" id="chkSalahNotify" ${prefs.salahEnabled ? 'checked' : ''}>
                <span>${prefs.salahEnabled ? 'On' : 'Off'}</span>
              </label>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
              <label style="font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px">
                Alert timing:
                <select id="selSalahLead" class="lang" style="max-width:none;padding:6px 10px">
                  <option value="0" ${prefs.salahLeadMins === 0 ? 'selected' : ''}>At prayer time</option>
                  <option value="5" ${prefs.salahLeadMins === 5 ? 'selected' : ''}>5 min before</option>
                  <option value="10" ${prefs.salahLeadMins === 10 ? 'selected' : ''}>10 min before</option>
                  <option value="15" ${prefs.salahLeadMins === 15 ? 'selected' : ''}>15 min before</option>
                </select>
              </label>
              <button type="button" class="btn outline" id="testSalahNotifyBtn" style="min-height:38px;padding:6px 10px">Test Salah Alert</button>
            </div>
            <div class="notify-prayer-checks">
              ${(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as PrayerKey[])
                .map(
                  (pk) => `
                  <label class="checkline" style="padding:7px 9px">
                    <input type="checkbox" data-sp="${pk}" ${prefs.salahPrayers[pk] ? 'checked' : ''}>
                    <span style="text-transform:capitalize">${pk}</span>
                  </label>
                `
                )
                .join('')}
            </div>
          </div>

          <!-- 2. Daily Reminders (Morning & Evening) -->
          <div class="notify-row-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div>
                <strong style="font-size:13.5px">☀️ Daily Ayah &amp; Hadith &amp; Evening Adhkar</strong>
                <div class="subtle">Saved automatically to your device</div>
              </div>
              <button type="button" class="btn outline" id="testDailyNotifyBtn" style="min-height:38px;padding:6px 10px">Test Daily Alert</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <label class="notify-switch">
                  <input type="checkbox" id="chkDailyMorning" ${prefs.dailyEnabled ? 'checked' : ''}>
                  <span>Daily Ayah &amp; Hadith reminders</span>
                </label>
                <input type="time" id="timeDailyMorning" class="lang" style="max-width:120px" value="${prefs.dailyTime}" aria-label="Morning reminder time">
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <label class="notify-switch">
                  <input type="checkbox" id="chkDailyEvening" ${prefs.eveningEnabled ? 'checked' : ''}>
                  <span>Evening Adhkar &amp; Journal reminders</span>
                </label>
                <input type="time" id="timeDailyEvening" class="lang" style="max-width:120px" value="${prefs.eveningTime}" aria-label="Evening reminder time">
              </div>
            </div>
          </div>

          <!-- 3. Deen Games Reminders -->
          <div class="notify-row-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div>
                <strong style="font-size:13.5px">🎮 Deen Games &amp; Family Trivia Reminder</strong>
                <div class="subtle">Daily nudge for Kids &amp; Family puzzles and streak protection</div>
              </div>
              <label class="notify-switch">
                <input type="checkbox" id="chkGamesNotify" ${prefs.gamesEnabled ? 'checked' : ''}>
                <span>${prefs.gamesEnabled ? 'On' : 'Off'}</span>
              </label>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
              <label style="font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px">
                Reminder time:
                <input type="time" id="timeGamesNotify" class="lang" style="max-width:120px" value="${prefs.gamesTime}" aria-label="Deen games reminder time">
              </label>
              <button type="button" class="btn outline" id="testGamesNotifyBtn" style="min-height:38px;padding:6px 10px">Test Game Alert</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('allowNotifyPermBtn')?.addEventListener('click', () => {
      void requestNotificationAccess();
    });

    document.getElementById('toggleNotifyBodyBtn')?.addEventListener('click', () => {
      notifyExpanded = !notifyExpanded;
      renderNotificationsPanel();
    });

    document.getElementById('chkSalahNotify')?.addEventListener('change', async (e) => {
      const next = (e.target as HTMLInputElement).checked;
      if (next && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const p = loadNotifyPrefs();
      p.salahEnabled = next;
      saveNotifyPrefs(p);
      renderNotificationsPanel();
      renderStreakHome();
      renderTopQuickBar();
      showToast(next ? 'Salah alerts enabled ✓' : 'Salah alerts paused');
    });

    document.getElementById('selSalahLead')?.addEventListener('change', (e) => {
      const val = Number((e.target as HTMLSelectElement).value);
      const p = loadNotifyPrefs();
      p.salahLeadMins = val === 0 || val === 10 || val === 15 ? val : 5;
      saveNotifyPrefs(p);
      showToast('Salah alert timing saved ✓');
    });

    box.querySelectorAll('[data-sp]').forEach((el) => {
      el.addEventListener('change', () => {
        const pk = (el as HTMLElement).dataset.sp as PrayerKey;
        const p = loadNotifyPrefs();
        p.salahPrayers[pk] = (el as HTMLInputElement).checked;
        saveNotifyPrefs(p);
      });
    });

    document.getElementById('chkDailyMorning')?.addEventListener('change', async (e) => {
      const next = (e.target as HTMLInputElement).checked;
      if (next && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const p = loadNotifyPrefs();
      p.dailyEnabled = next;
      saveNotifyPrefs(p);
      renderNotificationsPanel();
      renderStreakHome();
      renderTopQuickBar();
      showToast(next ? `Morning reminder set for ${p.dailyTime} ✓` : 'Morning reminder paused');
    });

    document.getElementById('timeDailyMorning')?.addEventListener('change', (e) => {
      const p = loadNotifyPrefs();
      p.dailyTime = (e.target as HTMLInputElement).value || '08:00';
      saveNotifyPrefs(p);
      showToast(`Morning reminder updated to ${p.dailyTime} ✓`);
    });

    document.getElementById('chkDailyEvening')?.addEventListener('change', async (e) => {
      const next = (e.target as HTMLInputElement).checked;
      if (next && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const p = loadNotifyPrefs();
      p.eveningEnabled = next;
      saveNotifyPrefs(p);
      renderNotificationsPanel();
      renderStreakHome();
      renderTopQuickBar();
      showToast(next ? `Evening reminder set for ${p.eveningTime} ✓` : 'Evening reminder paused');
    });

    document.getElementById('timeDailyEvening')?.addEventListener('change', (e) => {
      const p = loadNotifyPrefs();
      p.eveningTime = (e.target as HTMLInputElement).value || '18:30';
      saveNotifyPrefs(p);
      showToast(`Evening reminder updated to ${p.eveningTime} ✓`);
    });

    document.getElementById('chkGamesNotify')?.addEventListener('change', async (e) => {
      const next = (e.target as HTMLInputElement).checked;
      if (next && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const p = loadNotifyPrefs();
      p.gamesEnabled = next;
      saveNotifyPrefs(p);
      renderNotificationsPanel();
      renderGamesStreak();
      renderStreakHome();
      renderTopQuickBar();
      showToast(next ? `Games reminder set for ${p.gamesTime} ✓` : 'Games reminder paused');
    });

    document.getElementById('timeGamesNotify')?.addEventListener('change', (e) => {
      const p = loadNotifyPrefs();
      p.gamesTime = (e.target as HTMLInputElement).value || '16:30';
      saveNotifyPrefs(p);
      renderGamesStreak();
      showToast(`Games reminder updated to ${p.gamesTime} ✓`);
    });

    document.getElementById('testSalahNotifyBtn')?.addEventListener('click', async () => {
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const times = computeMumbaiPrayerTimes(new Date(), getAsrMethod());
      const slots: { key: PrayerKey; name: string }[] = [
        { key: 'fajr', name: 'Fajr' },
        { key: 'dhuhr', name: 'Dhuhr' },
        { key: 'asr', name: 'Asr' },
        { key: 'maghrib', name: 'Maghrib' },
        { key: 'isha', name: 'Isha' }
      ];
      const next = slots.find((s) => times[s.key] > Date.now()) || slots[0];
      void dispatchNotification(
        `🕌 Next Salah: ${next.name}`,
        `Upcoming ${next.name} prayer time is ${formatTimeIST(times[next.key])} IST.`,
        'alhikmah-test-salah',
        'wuduSalah'
      );
    });

    document.getElementById('testDailyNotifyBtn')?.addEventListener('click', async () => {
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const st = loadStreakState();
      void dispatchNotification(
        '☀️ Daily Reminder · Al Hikmah',
        `Assalamu Alaikum! Current streak: ${st.currentStreak} day${st.currentStreak === 1 ? '' : 's'}. Reflect on today’s Ayah & Adhkar.`,
        'alhikmah-test-daily',
        'adhkar'
      );
    });

    document.getElementById('testGamesNotifyBtn')?.addEventListener('click', async () => {
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        await requestNotificationAccess();
      }
      const st = loadStreakState();
      void dispatchNotification(
        '🎮 Deen Games Reminder',
        `Ready for a quick Sacred Cities puzzle or Asma Trivia? Protect your ${st.currentStreak}-day streak!`,
        'alhikmah-test-games',
        'games'
      );
    });
  }

  function startScheduler() {
    window.clearInterval(schedulerId);
    checkScheduledNotifications();
    schedulerId = window.setInterval(checkScheduledNotifications, 20000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        recordActivity('visit', true);
        checkScheduledNotifications();
      }
    });
  }

  function renderAll() {
    renderTopQuickBar();
    renderStreakHome();
    renderGamesStreak();
    renderNotificationsPanel();
  }

  // Record today's opening visit silently
  recordActivity('visit', true);
  startScheduler();

  return {
    recordActivity,
    renderAll,
    renderTopQuickBar,
    renderStreakHome,
    renderGamesStreak,
    renderNotificationsPanel,
    openNotifications,
    openStreak
  };
}

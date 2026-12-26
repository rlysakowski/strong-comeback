import { DEFAULT_EXERCISES, DEFAULT_WEEKLY_PLAN, CATEGORIES, LOCATIONS, EQUIPMENT, getBandOption } from './data/exercises.js';
import { getExerciseGuide } from './data/guides.js';
import { vault } from './vault.js';
import { cloudSync } from './cloudSync.js';

export const ACHILLES_LIGHTS = {
  green:  { id: 'green',  emoji: '🟢', label: 'OK (bez wpływu)', short: 'OK', color: '#10B981' },
  orange: { id: 'orange', emoji: '🟠', label: 'Ostrożnie (uwaga)', short: 'Ostrożnie', color: '#F59E0B' },
  red:    { id: 'red',    emoji: '🔴', label: 'Rezygnujemy', short: 'Stop', color: '#F43F5E' }
};

export const EASE_LEVELS = {
  easy:     { id: 'easy',     emoji: '😎', label: 'Łatwe' },
  ok:       { id: 'ok',       emoji: '👍', label: 'W sam raz' },
  hard:     { id: 'hard',     emoji: '💪', label: 'Wymagające' },
  too_hard: { id: 'too_hard', emoji: '🥵', label: 'Za ciężkie' }
};

export const MOTIVATION_SCALE = [
  { val: 0, emoji: '😴', label: 'Najchętniej bym odpuścił' },
  { val: 1, emoji: '😑', label: 'Bardzo mi się nie chce' },
  { val: 2, emoji: '😐', label: 'Lekki opór przed startem' },
  { val: 3, emoji: '🙂', label: 'W porządku, mogę zacząć' },
  { val: 4, emoji: '💪', label: 'Mam ochotę na trening' },
  { val: 5, emoji: '🔥', label: 'Nie mogę się doczekać!' }
];

export const ENERGY_ANIMALS = [
  { val: 0, emoji: '🪫', name: 'Rezerwa 5%',   desc: 'Tryb przetrwania, brak paliwa' },
  { val: 1, emoji: '🔋', name: 'Słaba 25%',    desc: 'Zmęczenie, robimy wersję light' },
  { val: 2, emoji: '🔋', name: 'Połowa 50%',   desc: 'Średnia energia, spokojne tempo' },
  { val: 3, emoji: '⚡', name: 'Sprawny 75%',  desc: 'Normalny, solidny dzień' },
  { val: 4, emoji: '⚡', name: 'Pełna 90%',    desc: 'Dużo siły i świetna gotowość' },
  { val: 5, emoji: '💥', name: 'Overdrive',    desc: '100%+ — nadmiar mocy!' }
];

export const SATISFACTION_SCALE = [
  { val: 0, emoji: '😞', label: 'Żałuję, że ćwiczyłem' },
  { val: 1, emoji: '😕', label: 'Słabo to dziś wyszło' },
  { val: 2, emoji: '😐', label: 'Taki sobie trening' },
  { val: 3, emoji: '🙂', label: 'Dobrze, że się ruszyłem' },
  { val: 4, emoji: '😄', label: 'Bardzo udany trening!' },
  { val: 5, emoji: '🏆', label: 'Jestem bardzo zadowolony!' }
];

// Realne konfiguracje wagowe regulowanego kettlebella (Decathlon: 12 kg baza + odważniki 2 kg, oraz rozłożona góra ~8 kg)
export const KB_WEIGHT_OPTIONS = [
  { kg: 8,  label: '8 kg (góra — rozłożony)' },
  { kg: 12, label: '12 kg (baza pusta)' },
  { kg: 14, label: '14 kg (baza + 2 kg)' },
  { kg: 16, label: '16 kg (baza + 2×2 kg)' },
  { kg: 18, label: '18 kg (baza + 3×2 kg)' },
  { kg: 20, label: '20 kg (maks. zestaw)' }
];

export function normalizePl(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .trim();
}
import {
  getLevelFromXp,
  getHeroTitle,
  getStatLevel,
  evaluateAchievements,
  evaluateWeeklyQuests
} from './data/rpg.js';

const STORAGE_KEY = 'zelazny_powrot_state_v1';

export function getTodayStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getStartOfWeekStr(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; // poniedziałek jako początek tygodnia
  d.setDate(d.getDate() + diff);
  return getTodayStr(d);
}

export function daysBetween(dateStrA, dateStrB) {
  const a = new Date(dateStrA + 'T00:00:00');
  const b = new Date(dateStrB + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

export const APP_VERSION = '2.7';

function createInitialState() {
  return {
    version: 10,
    migrations: {
      sundayActiveRecoveryV1: true,
      warmupPlanV2: true,
      v2Upgrades: true,
      v21ComplementaryPack: true,
      v22NoKuddaAccessories: true,
      v23KuddaBandPicker: true,
      v24MuscleMapAndTweaks: true,
      v26ThuFriKbSwap: true,
      v27RestDayAndCleanAudit: true
    },
    profile: {
      heroName: 'Wojownik',
      age: 54,
      heightCm: 191,
      surgeryDate: '2026-11-14',
      currentPhase: 1,
      soundEnabled: true,
      soundVolume: 'loud',
      prepLeadSec: 5,
      autoChainTimedSets: true,
      keepScreenAwake: true,
      fontScale: 'lg',
      rehabBannerDismissed: false,
      lastBackupAt: null
    },
    exercises: structuredClone(DEFAULT_EXERCISES),
    weeklyPlan: structuredClone(DEFAULT_WEEKLY_PLAN),
    workoutLogs: [],
    activeSession: null
  };
}

class Store {
  constructor() {
    this.listeners = new Set();
    this.state = this.load();
  }

  hydrateAndMigrate(parsed) {
    const base = createInitialState();
    const merged = {
      ...base,
      ...parsed,
      migrations: { ...(parsed.migrations || {}) },
      profile: { ...base.profile, ...(parsed.profile || {}) },
      weeklyPlan: parsed.weeklyPlan || base.weeklyPlan,
      workoutLogs: Array.isArray(parsed.workoutLogs) ? parsed.workoutLogs : [],
      activeSession: parsed.activeSession || null
    };
    if (!Array.isArray(parsed.exercises) || parsed.exercises.length === 0) {
      merged.exercises = base.exercises;
    } else {
      const existingIds = new Set(merged.exercises.map(e => e.id));
      DEFAULT_EXERCISES.forEach(defEx => {
        if (!existingIds.has(defEx.id)) {
          merged.exercises.push(structuredClone(defEx));
        }
      });
    }

    if (!merged.migrations.sundayActiveRecoveryV1) {
      if (!merged.weeklyPlan[0] || merged.weeklyPlan[0].exercises.length === 0) {
        merged.weeklyPlan[0] = structuredClone(DEFAULT_WEEKLY_PLAN[0]);
      }
      ['ex-pushups-3pt', 'ex-plank-3pt'].forEach(id => {
        const cur = merged.exercises.find(e => e.id === id);
        const def = DEFAULT_EXERCISES.find(e => e.id === id);
        if (cur && def) {
          cur.name = def.name;
          cur.safetyNote = def.safetyNote;
          cur.instructions = def.instructions;
        }
      });
      merged.migrations.sundayActiveRecoveryV1 = true;
    }

    // Jednorazowa migracja v1.9: ułożenie rozgrzewki przed siłą + dodanie Kobry, Sfinksa i Pozycji Dziecka
    if (!merged.migrations.warmupPlanV2) {
      merged.weeklyPlan = structuredClone(DEFAULT_WEEKLY_PLAN);
      ['ex-figure-4', 'ex-clamshells'].forEach(id => {
        const cur = merged.exercises.find(e => e.id === id);
        const def = DEFAULT_EXERCISES.find(e => e.id === id);
        if (cur && def) {
          cur.safetyNote = def.safetyNote;
          cur.instructions = def.instructions;
        }
      });
      merged.migrations.warmupPlanV2 = true;
    }

    // Jednorazowa migracja v2.0: usunięcie 10 kg, Kobra/Sfinks łatwe do wyszukania, Dziecko 1×90s, P/L powtórzenia, parametr przytrzymania (holdSec)
    if (!merged.migrations.v2Upgrades) {
      merged.exercises.forEach(cur => {
        const def = DEFAULT_EXERCISES.find(d => d.id === cur.id);
        if (cur.defaultWeightKg === 10) cur.defaultWeightKg = 12;
        if (def) {
          if (def.aliases) cur.aliases = def.aliases;
          if (def.bilateralReps) cur.bilateralReps = true;
          if (def.defaultHoldSec && cur.defaultHoldSec == null) cur.defaultHoldSec = def.defaultHoldSec;
          if (def.defaultRelaxSec && cur.defaultRelaxSec == null) cur.defaultRelaxSec = def.defaultRelaxSec;
        }
        if (cur.id === 'ex-sphinx' && def) cur.name = def.name;
        if (cur.id === 'ex-cobra' && def) cur.name = def.name;
        if (cur.id === 'ex-childs-pose' && def) {
          cur.name = def.name;
          cur.defaultSets = 1;
          cur.defaultDurationSec = 90;
          cur.instructions = def.instructions;
        }
      });
      merged.migrations.v2Upgrades = true;
    }

    // Jednorazowa migracja v2.1: 36 komplementarnych ćwiczeń (4FIZJO + KUDDA + Cross-Ed + Faza 2)
    // oraz plan 35 min z podziałem na Gabinet (KB) / Salon (krzesła + gumy) i pulą bonusów
    if (!merged.migrations.v21ComplementaryPack) {
      merged.exercises.forEach(cur => {
        const def = DEFAULT_EXERCISES.find(d => d.id === cur.id);
        if (!def) return;
        if (def.recommendedResistance) cur.recommendedResistance = def.recommendedResistance;
        if (def.entryCriteria) cur.entryCriteria = def.entryCriteria;
        if (def.redFlags) cur.redFlags = def.redFlags;
        if (def.aliases) cur.aliases = def.aliases;
        if (def.type === 'time') cur.bilateralReps = false;
      });
      merged.weeklyPlan = structuredClone(DEFAULT_WEEKLY_PLAN);
      if (merged.activeSession && !merged.activeSession.started) {
        merged.activeSession = null;
      }
      merged.migrations.v21ComplementaryPack = true;
    }

    // Jednorazowa migracja v2.2: plan bez gum KUDDA 208 (w drodze) i bez niskiego krzesła,
    // dokładne tagi akcesoriów (taboret, kanapa, ściana, poduszka, 4FIZJO)
    if (!merged.migrations.v22NoKuddaAccessories) {
      merged.exercises.forEach(cur => {
        const def = DEFAULT_EXERCISES.find(d => d.id === cur.id);
        if (!def) return;
        cur.equipment = structuredClone(def.equipment || []);
        if (def.recommendedResistance) cur.recommendedResistance = def.recommendedResistance;
        if (cur.id === 'ex-c1-seated-thoracic-ext') {
          cur.active = false;
          cur.name = def.name;
        }
        if (cur.id === 'ex-c1-band-lat-pulldown' || cur.id === 'ex-c1-serratus-punch' || cur.id === 'ex-hamstring-safe') {
          cur.name = def.name;
        }
      });
      merged.weeklyPlan = structuredClone(DEFAULT_WEEKLY_PLAN);
      if (merged.activeSession && !merged.activeSession.started) {
        merged.activeSession = null;
      }
      merged.migrations.v22NoKuddaAccessories = true;
    }

    // Jednorazowa migracja v2.3: włączenie KUDDA 208 cm (dotarły!) + wybór koloru gumy (4FIZJO / KUDDA)
    if (!merged.migrations.v23KuddaBandPicker) {
      merged.exercises.forEach(cur => {
        const def = DEFAULT_EXERCISES.find(d => d.id === cur.id);
        if (!def) return;
        cur.equipment = structuredClone(def.equipment || []);
        if (def.defaultBand && !cur.defaultBand) cur.defaultBand = def.defaultBand;
        if (def.recommendedResistance) cur.recommendedResistance = def.recommendedResistance;
        if (cur.id === 'ex-c1-band-lat-pulldown') cur.name = def.name;
      });
      merged.weeklyPlan = structuredClone(DEFAULT_WEEKLY_PLAN);
      if (merged.activeSession && !merged.activeSession.started) {
        merged.activeSession = null;
      }
      merged.migrations.v23KuddaBandPicker = true;
    }

    // Jednorazowa migracja v2.4: mapa mięśni dla wszystkich 79 ćwiczeń, zamiana Wall Slides + McGill bez karku, progresja gum po wtorku
    if (!merged.migrations.v24MuscleMapAndTweaks) {
      const calf = merged.exercises.find(e => e.id === 'ex-c1-leg-cross-band-calf-press');
      if (calf && (!calf.defaultBand || calf.defaultBand === 'kudda_red')) calf.defaultBand = 'kudda_black';
      const lat = merged.exercises.find(e => e.id === 'ex-c1-band-lat-pulldown');
      if (lat && (!lat.defaultBand || lat.defaultBand === 'mini_blue')) lat.defaultBand = 'mini_yellow';
      merged.weeklyPlan[2] = structuredClone(DEFAULT_WEEKLY_PLAN[2]);
      merged.weeklyPlan[3] = structuredClone(DEFAULT_WEEKLY_PLAN[3]);
      if (merged.activeSession && !merged.activeSession.started) {
        merged.activeSession = null;
      }
      merged.migrations.v24MuscleMapAndTweaks = true;
    }

    // Jednorazowa migracja v2.6: przeniesienie Kettlebella z czwartku na piątek, czwartek w Salonie bez KB i bez kotwy,
    // progresja gum po środzie (23.12) oraz zamiana Wall Angels w środę na Shoulder Dislocates
    if (!merged.migrations.v26ThuFriKbSwap) {
      const abd = merged.exercises.find(e => e.id === 'ex-c1-leg-hooklying-band-abd');
      if (abd && (!abd.defaultBand || abd.defaultBand === 'mini_blue' || abd.defaultBand === 'mini_yellow')) {
        abd.defaultBand = 'mini_green';
      }
      const flex = merged.exercises.find(e => e.id === 'ex-c1-leg-seated-hip-flex');
      if (flex && (!flex.defaultBand || flex.defaultBand === 'mini_red' || flex.defaultBand === 'mini_blue')) {
        flex.defaultBand = 'mini_yellow';
      }
      const ham = merged.exercises.find(e => e.id === 'ex-c1-leg-cross-band-ham-curl');
      if (ham && (!ham.defaultBand || ham.defaultBand === 'kudda_yellow' || ham.defaultBand === 'kudda_red')) {
        ham.defaultBand = 'kudda_black';
      }
      merged.weeklyPlan[3] = structuredClone(DEFAULT_WEEKLY_PLAN[3]);
      merged.weeklyPlan[4] = structuredClone(DEFAULT_WEEKLY_PLAN[4]);
      merged.weeklyPlan[5] = structuredClone(DEFAULT_WEEKLY_PLAN[5]);
      if (merged.activeSession && !merged.activeSession.started) {
        merged.activeSession = null;
      }
      merged.migrations.v26ThuFriKbSwap = true;
    }

    // Jednorazowa migracja v2.7: audyt ćwiczeń (usunięcie stojących/kotwowych/bolących bark), sobota bez KB, wpis Rest Day 2026-12-25
    if (!merged.migrations.v27RestDayAndCleanAudit) {
      const toDisable = new Set([
        'ex-c1-band-chest-press',
        'ex-band-knee-ext',
        'ex-c1-leg-thomas-hip-flexor',
        'ex-shoulder-dislocates',
        'ex-c1-band-woodchop',
        'ex-c1-band-triceps-pushdown',
        'ex-c1-mini-band-wall-slides',
        'ex-c1-seated-wall-angels',
        'ex-c1-mcgill-curlup'
      ]);
      merged.exercises.forEach(ex => {
        if (toDisable.has(ex.id)) ex.active = false;
      });
      merged.weeklyPlan = structuredClone(DEFAULT_WEEKLY_PLAN);
      if (merged.workoutLogs.length > 0 && !merged.workoutLogs.some(l => l.date === '2026-12-25')) {
        merged.workoutLogs.push({
          id: 'rest-2026-12-25',
          date: '2026-12-25',
          completedAt: '2026-12-25T18:00:00.000Z',
          isRestDay: true,
          location: 'rest',
          title: 'Dzień Odpoczynku (Rest Day)',
          durationMinutes: 0,
          achillesLight: 'green',
          achillesPain: 0,
          rpe: null,
          preMotivation: null,
          preEnergy: null,
          postSatisfaction: null,
          willpowerBonus: 0,
          bonusCount: 0,
          bonusXp: 0,
          notes: 'Święta — regeneracja',
          totalSets: 0,
          totalReps: 0,
          totalTimeSec: 0,
          totalTonnageKg: 0,
          xpEarned: 0,
          statXp: { STR: 0, VIT: 0, REC: 0, AGI: 0, WIL: 0 },
          entries: []
        });
        merged.workoutLogs.sort((a, b) => String(b.date).localeCompare(String(a.date)));
      }
      if (merged.activeSession && !merged.activeSession.started) {
        merged.activeSession = null;
      }
      merged.migrations.v27RestDayAndCleanAudit = true;
    }
    return merged;
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const merged = this.hydrateAndMigrate(parsed);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch {}
        return merged;
      }
      // Fallback: spróbuj odzyskać z lokalnej kopii shadow
      const shadow = vault.readShadowSync();
      if (shadow && Array.isArray(shadow.exercises)) {
        const recovered = this.hydrateAndMigrate(shadow);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(recovered)); } catch {}
        return recovered;
      }
      return createInitialState();
    } catch {
      const shadow = vault.readShadowSync();
      if (shadow && Array.isArray(shadow.exercises)) {
        return this.hydrateAndMigrate(shadow);
      }
      return createInitialState();
    }
  }

  // Wywoływane przy starcie aplikacji: prosi iOS o trwałą pamięć i w razie czego odzyskuje z IndexedDB
  async initVaultRecovery() {
    await vault.requestPersistentStorage();
    const idbState = await vault.readLatestFromIdb();
    const curLogs = this.state.workoutLogs.length;
    const idbLogs = Array.isArray(idbState?.workoutLogs) ? idbState.workoutLogs.length : 0;

    if (idbState && curLogs === 0 && idbLogs > 0) {
      this.state = this.hydrateAndMigrate(idbState);
      this.save();
      return { recovered: true, workouts: idbLogs };
    }

    // Zsynchronizuj bieżący stan do sejfu IndexedDB
    await vault.mirrorSave(this.state);
    return { recovered: false, workouts: curLogs };
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.warn('Nie udało się zapisać stanu w localStorage:', err);
    }
    // Równoległy zapis do sejfu (shadow + IndexedDB)
    vault.mirrorSave(this.state);
    this.notify();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach(fn => {
      try { fn(this.state); } catch (e) { console.error(e); }
    });
  }

  // =========================================================================
  // PROFIL
  // =========================================================================
  updateProfile(patch) {
    this.state.profile = { ...this.state.profile, ...patch };
    this.save();
  }

  getDaysSinceSurgery() {
    return Math.max(0, daysBetween(this.state.profile.surgeryDate, getTodayStr()));
  }

  // =========================================================================
  // BAZA ĆWICZEŃ
  // =========================================================================
  getExercises() {
    return this.state.exercises;
  }

  getActiveExercises() {
    return this.state.exercises.filter(e => e.active);
  }

  getExercise(id) {
    return this.state.exercises.find(e => e.id === id) || null;
  }

  toggleExerciseActive(id) {
    const ex = this.getExercise(id);
    if (!ex) return;
    ex.active = !ex.active;
    this.save();
  }

  setPhaseActive(phaseNum, isActive) {
    this.state.exercises.forEach(ex => {
      if (ex.phase === phaseNum) ex.active = isActive;
    });
    if (isActive && phaseNum > this.state.profile.currentPhase) {
      this.state.profile.currentPhase = phaseNum;
    }
    this.save();
  }

  saveExercise(data) {
    if (data.id) {
      const idx = this.state.exercises.findIndex(e => e.id === data.id);
      if (idx !== -1) {
        this.state.exercises[idx] = { ...this.state.exercises[idx], ...data };
        this.save();
        return this.state.exercises[idx];
      }
    }
    const newEx = {
      id: 'ex-custom-' + Date.now().toString(36),
      name: data.name.trim(),
      category: data.category || 'core',
      phase: Number(data.phase) || 1,
      active: data.active !== false,
      equipment: Array.isArray(data.equipment) && data.equipment.length ? data.equipment : ['mat'],
      type: data.type || 'reps',
      defaultSets: Math.max(1, Number(data.defaultSets) || 3),
      defaultReps: Math.max(0, Number(data.defaultReps) || 10),
      defaultDurationSec: Math.max(0, Number(data.defaultDurationSec) || 30),
      defaultWeightKg: Math.max(0, Number(data.defaultWeightKg) || 0),
      defaultRestSec: Math.max(5, Number(data.defaultRestSec) || 60),
      unitNote: data.unitNote || (data.type === 'time' ? 'sek.' : 'powt.'),
      safetyNote: data.safetyNote || 'Własne ćwiczenie — upewnij się, że nie obciąża lewej stopy i nie powoduje bólu Achillesa.',
      instructions: data.instructions || '',
      isCustom: true
    };
    this.state.exercises.unshift(newEx);
    this.save();
    return newEx;
  }

  deleteExercise(id) {
    this.state.exercises = this.state.exercises.filter(e => e.id !== id);
    Object.values(this.state.weeklyPlan).forEach(day => {
      day.exercises = day.exercises.filter(eid => eid !== id);
    });
    if (this.state.activeSession) {
      this.state.activeSession.items = this.state.activeSession.items.filter(it => it.exerciseId !== id);
    }
    this.save();
  }

  // =========================================================================
  // PLAN TYGODNIOWY
  // =========================================================================
  getDayPlan(dayId) {
    const def = DEFAULT_WEEKLY_PLAN[dayId] || { location: 'salon', title: 'Dzień treningowy', exercises: [], bonusExercises: [] };
    const plan = this.state.weeklyPlan[dayId];
    if (!plan) return { ...def, exercises: [...def.exercises], bonusExercises: [...(def.bonusExercises || [])] };
    if (!plan.location) plan.location = def.location || 'salon';
    if (!Array.isArray(plan.bonusExercises)) plan.bonusExercises = [...(def.bonusExercises || [])];
    return plan;
  }

  setDayLocation(dayId, location) {
    const plan = this.getDayPlan(dayId);
    plan.location = location === 'gabinet' ? 'gabinet' : 'salon';
    this.state.weeklyPlan[dayId] = plan;
    this.save();
  }

  setDayTitle(dayId, title) {
    if (!this.state.weeklyPlan[dayId]) {
      this.state.weeklyPlan[dayId] = { title, exercises: [] };
    } else {
      this.state.weeklyPlan[dayId].title = title;
    }
    this.save();
  }

  addExerciseToDay(dayId, exId) {
    const day = this.getDayPlan(dayId);
    if (!day.exercises.includes(exId)) {
      day.exercises.push(exId);
      this.save();
    }
  }

  removeExerciseFromDay(dayId, exId) {
    const day = this.getDayPlan(dayId);
    day.exercises = day.exercises.filter(id => id !== exId);
    this.save();
  }

  moveExerciseInDay(dayId, index, delta) {
    const day = this.getDayPlan(dayId);
    const target = index + delta;
    if (target < 0 || target >= day.exercises.length) return;
    const arr = day.exercises;
    [arr[index], arr[target]] = [arr[target], arr[index]];
    this.save();
  }

  // =========================================================================
  // KALKULATOR WORKLOADU I CZASU TRWANIA (Per ćwiczenie + cały dzień)
  // =========================================================================
  estimateExerciseDuration(ex, setList = null, restSecOverride = null) {
    if (!ex) return { perSetWorkSec: 0, workSec: 0, restSecTotal: 0, totalSec: 0, sides: 1 };
    const guide = getExerciseGuide(ex);
    const sides = guide.sides || 1;
    const restSec = restSecOverride ?? ex.defaultRestSec ?? 60;
    const setsArr = setList || Array.from({ length: ex.defaultSets }, (_, i) => ({
      reps: ex.defaultSetTargets && ex.defaultSetTargets[i] != null ? ex.defaultSetTargets[i] : ex.defaultReps,
      durationSec: ex.defaultDurationSec,
      weightKg: ex.defaultWeightKg
    }));

    let workSec = 0;
    let restSecTotal = 0;
    setsArr.forEach((s, idx) => {
      if (ex.type === 'time') {
        const sec = Number(s.durationSec) || 20;
        workSec += sec * sides + (sides === 2 ? 6 : 0);
      } else {
        const reps = Number(s.reps) || 10;
        workSec += Math.round(reps * (guide.secPerRep || 3.5) * sides);
      }
      if (idx < setsArr.length - 1) {
        restSecTotal += restSec;
      }
    });

    const perSetWorkSec = setsArr.length > 0 ? Math.round(workSec / setsArr.length) : 0;
    return {
      setsCount: setsArr.length,
      sides,
      restSec,
      perSetWorkSec,
      workSec: Math.round(workSec),
      restSecTotal: Math.round(restSecTotal),
      totalSec: Math.round(workSec + restSecTotal)
    };
  }

  calculateWorkloadForExerciseList(items) {
    // items: array of { exercise, setsCount, reps, durationSec, weightKg, restSec, setList? }
    let totalSets = 0;
    let totalReps = 0;
    let totalTimeSec = 0;
    let totalTonnageKg = 0;
    let estimatedWorkSec = 0;
    let estimatedRestSec = 0;
    let estimatedTransitionSec = 0;
    let estimatedXp = 0;
    const categorySets = {
      rehab_leg: 0,
      core: 0,
      upper_push: 0,
      upper_pull: 0,
      mobility: 0
    };

    items.forEach((item, exIdx) => {
      const ex = item.exercise;
      if (!ex) return;
      const setsArr = item.setList || Array.from({ length: item.setsCount || ex.defaultSets }, (_, i) => ({
        reps: ex.defaultSetTargets && ex.defaultSetTargets[i] != null ? ex.defaultSetTargets[i] : (item.reps ?? ex.defaultReps),
        durationSec: item.durationSec ?? ex.defaultDurationSec,
        weightKg: item.weightKg ?? ex.defaultWeightKg
      }));
      const restSec = item.restSec ?? ex.defaultRestSec ?? 60;
      const dur = this.estimateExerciseDuration(ex, setsArr, restSec);
      estimatedWorkSec += dur.workSec;
      estimatedRestSec += dur.restSecTotal;
      if (exIdx < items.length - 1) estimatedTransitionSec += 45;

      setsArr.forEach(s => {
        totalSets += 1;
        if (categorySets[ex.category] != null) {
          categorySets[ex.category] += 1;
        }
        if (ex.type === 'time') {
          const sec = Number(s.durationSec) || 20;
          totalTimeSec += sec * dur.sides;
          estimatedXp += Math.round(12 + sec * 0.25);
        } else if (ex.type === 'weight_reps') {
          const reps = Number(s.reps) || 8;
          const wt = Number(s.weightKg) || 8;
          totalReps += reps * dur.sides;
          totalTonnageKg += reps * wt * dur.sides;
          estimatedXp += Math.round(15 + reps * 0.8 + wt * 0.6);
        } else {
          const reps = Number(s.reps) || 10;
          totalReps += reps * dur.sides;
          estimatedXp += Math.round(12 + reps * 0.7);
        }
      });
    });

    const totalSecAll = estimatedWorkSec + estimatedRestSec + estimatedTransitionSec;
    const estimatedMinutes = items.length === 0 ? 0 : Math.max(5, Math.round(totalSecAll / 60));
    const workMinutes = Math.round(estimatedWorkSec / 60);
    const restMinutes = Math.round((estimatedRestSec + estimatedTransitionSec) / 60);
    // Premia za ukończenie całej sesji
    if (items.length > 0) estimatedXp += 40;

    // Wynik obciążenia (Workload Score 0..100)
    const rawScore = totalSets * 3.8 + (totalTonnageKg / 120) + (totalTimeSec / 45);
    const workloadScore = Math.min(100, Math.round(rawScore));

    let intensityLabel = 'Dzień Regeneracji';
    let intensityColor = '#94A3B8';
    if (totalSets > 0 && workloadScore < 35) {
      intensityLabel = 'Lekki • Mobilność / Rehab';
      intensityColor = '#10B981';
    } else if (workloadScore >= 35 && workloadScore < 65) {
      intensityLabel = 'Umiarkowany • Odrdzewianie';
      intensityColor = '#38BDF8';
    } else if (workloadScore >= 65 && workloadScore < 85) {
      intensityLabel = 'Solidny Trening';
      intensityColor = '#F59E0B';
    } else if (workloadScore >= 85) {
      intensityLabel = 'Wysoki Workload — Pilnuj Techniki';
      intensityColor = '#F43F5E';
    }

    return {
      exerciseCount: items.length,
      totalSets,
      totalReps,
      totalTimeSec,
      totalTonnageKg: Math.round(totalTonnageKg),
      estimatedMinutes,
      workMinutes,
      restMinutes,
      estimatedWorkSec,
      estimatedRestSec,
      estimatedTransitionSec,
      estimatedXp,
      categorySets,
      workloadScore,
      intensityLabel,
      intensityColor
    };
  }

  calculateDayWorkload(dayId) {
    const day = this.getDayPlan(dayId);
    const items = day.exercises
      .map(id => this.getExercise(id))
      .filter(Boolean)
      .map(exercise => ({ exercise }));
    return this.calculateWorkloadForExerciseList(items);
  }

  // Zwraca listę wymaganych akcesoriów na trening (pomijając oczywistą karimatę i masę ciała!)
  getRequiredAccessories(exercisesList) {
    const list = (exercisesList || []).filter(Boolean);
    const eqSet = new Set();
    const kbWeights = [];
    const miniColors = new Set();
    const kuddaColors = new Set();

    list.forEach(ex => {
      (ex.equipment || []).forEach(k => {
        if (k !== 'mat' && k !== 'none') eqSet.add(k);
      });
      if ((ex.equipment || []).includes('kb')) {
        const w = Number(ex.defaultWeightKg) || 8;
        kbWeights.push(w);
      }
      if ((ex.equipment || []).includes('mini_band') && ex.recommendedResistance) {
        const low = ex.recommendedResistance.toLowerCase();
        if (low.includes('czerwon') && low.includes('4fizjo')) miniColors.add('czerwona');
        if (low.includes('niebiesk')) miniColors.add('niebieska');
        if ((low.includes('żółt') || low.includes('zolt')) && low.includes('4fizjo')) miniColors.add('żółta');
      }
      if ((ex.equipment || []).includes('power_band')) {
        const b = getBandOption(ex.defaultBand);
        if (b && b.set === 'power') {
          kuddaColors.add(b.label.split(' ')[1].toLowerCase());
        } else if (ex.recommendedResistance) {
          const low = ex.recommendedResistance.toLowerCase();
          if (low.includes('żółt') || low.includes('zolt')) kuddaColors.add('żółta');
          if (low.includes('czerwon')) kuddaColors.add('czerwona');
        }
      }
    });

    const out = [];
    if (eqSet.has('kb')) {
      const minW = kbWeights.length ? Math.min(...kbWeights) : 8;
      const maxW = kbWeights.length ? Math.max(...kbWeights) : 12;
      const wTxt = minW === maxW ? `${minW} kg` : `${minW}–${maxW} kg`;
      out.push(`🏋️ Kettlebell (${wTxt})`);
    }
    if (eqSet.has('mini_band')) {
      const colTxt = miniColors.size > 0 ? ` (${[...miniColors].join('/')})` : '';
      out.push(`🔴 4FIZJO Mini${colTxt}`);
    }
    if (eqSet.has('power_band')) {
      const colTxt = kuddaColors.size > 0 ? ` (${[...kuddaColors].join('/')})` : '';
      out.push(`🟡 KUDDA 208${colTxt}`);
    }
    if (eqSet.has('band')) out.push('🎗️ Długa guma');
    if (eqSet.has('stool')) out.push('🪑 Taboret');
    if (eqSet.has('chair')) out.push('🪑 Zwykłe krzesło');
    if (eqSet.has('sofa')) out.push('🛋️ Kanapa / łóżko');
    if (eqSet.has('wall')) out.push('🧱 Ściana');
    if (eqSet.has('pillow')) out.push('🧣 Poduszka / ręcznik');

    if (out.length === 0) {
      out.push('✨ Brak akcesoriów (sama masa ciała)');
    }
    return out;
  }

  // =========================================================================
  // AKTYWNA SESJA DZISIEJSZEGO TRENINGU
  // =========================================================================
  buildSessionItem(ex) {
    const sets = Array.from({ length: ex.defaultSets }, (_, i) => {
      const baseReps = ex.type !== 'time'
        ? (ex.defaultSetTargets && ex.defaultSetTargets[i] != null ? ex.defaultSetTargets[i] : ex.defaultReps)
        : 0;
      const baseW = ex.type === 'weight_reps' ? (ex.defaultWeightKg === 10 ? 12 : ex.defaultWeightKg) : 0;
      return {
        reps: baseReps,
        repsR: ex.bilateralReps ? baseReps : undefined,
        repsL: ex.bilateralReps ? baseReps : undefined,
        durationSec: ex.type === 'time' ? ex.defaultDurationSec : 0,
        weightKg: baseW,
        done: false
      };
    });
    return {
      exerciseId: ex.id,
      restSec: ex.defaultRestSec,
      originalRestSec: ex.defaultRestSec,
      restPromptDismissed: false,
      holdSec: ex.defaultHoldSec || 0,
      relaxSec: ex.defaultRelaxSec || 0,
      holdPromptDismissed: false,
      bandUsed: ex.defaultBand || '',
      ease: null,              // 'easy' | 'ok' | 'hard' | 'too_hard'
      achillesLight: 'green',  // domyślnie zielone (0 wpływu)
      note: '',
      customWeightKg: 0,
      sets
    };
  }

  updateSessionHold(exId, newHoldSec) {
    const session = this.ensureTodaySession();
    const item = session.items.find(i => i.exerciseId === exId);
    if (!item) return null;
    const clamped = Math.max(0, Math.min(30, Math.round(newHoldSec)));
    item.holdSec = clamped;
    const ex = this.getExercise(exId);
    item.holdPromptDismissed = Boolean(ex && clamped === (ex.defaultHoldSec || 0));
    this.save();
    return item;
  }

  dismissHoldPromptForToday(exId) {
    const session = this.ensureTodaySession();
    const item = session.items.find(i => i.exerciseId === exId);
    if (!item) return;
    item.holdPromptDismissed = true;
    this.save();
  }

  saveHoldPermanently(exId, holdSec) {
    const ex = this.getExercise(exId);
    if (!ex) return;
    ex.defaultHoldSec = Math.max(0, Math.min(30, Math.round(holdSec)));
    const session = this.state.activeSession;
    if (session) {
      const item = session.items.find(i => i.exerciseId === exId);
      if (item) {
        item.holdSec = ex.defaultHoldSec;
        item.holdPromptDismissed = true;
      }
    }
    this.save();
  }

  updateSessionExerciseFeedback(exId, patch) {
    const session = this.ensureTodaySession();
    const item = session.items.find(i => i.exerciseId === exId);
    if (!item) return null;
    Object.assign(item, patch);
    this.save();
    return item;
  }

  ensureTodaySession(forceDayId = null) {
    const todayStr = getTodayStr();
    const dayId = forceDayId !== null ? forceDayId : new Date().getDay();
    if (
      this.state.activeSession &&
      this.state.activeSession.date === todayStr &&
      forceDayId === null
    ) {
      // Usuń ewentualne usunięte ćwiczenia i uzupełnij nowe pola v2.0/v2.1
      const dayPlan = this.getDayPlan(this.state.activeSession.sourceDayId ?? dayId);
      if (!this.state.activeSession.location) {
        this.state.activeSession.location = dayPlan.location || 'salon';
      }
      if (!Array.isArray(this.state.activeSession.bonusExercises)) {
        this.state.activeSession.bonusExercises = [...(dayPlan.bonusExercises || [])];
      }
      this.state.activeSession.items = this.state.activeSession.items.filter(it => this.getExercise(it.exerciseId));
      this.state.activeSession.items.forEach(it => {
        const ex = this.getExercise(it.exerciseId);
        if (!ex) return;
        if (it.holdSec === undefined && ex.defaultHoldSec) it.holdSec = ex.defaultHoldSec;
        if (it.relaxSec === undefined && ex.defaultRelaxSec) it.relaxSec = ex.defaultRelaxSec;
        if (it.bandUsed === undefined && ex.defaultBand) it.bandUsed = ex.defaultBand;
        it.sets.forEach(s => {
          if (ex.type === 'weight_reps' && Number(s.weightKg) === 10) s.weightKg = 12;
          if (ex.bilateralReps) {
            if (s.repsR === undefined) s.repsR = Number(s.reps) || ex.defaultReps;
            if (s.repsL === undefined) s.repsL = Number(s.reps) || ex.defaultReps;
          }
        });
      });
      return this.state.activeSession;
    }

    const plan = this.getDayPlan(dayId);
    const items = plan.exercises
      .map(id => this.getExercise(id))
      .filter(ex => ex && ex.active)
      .map(ex => this.buildSessionItem(ex));

    this.state.activeSession = {
      date: todayStr,
      sourceDayId: dayId,
      location: plan.location || 'salon',
      title: plan.title,
      bonusExercises: [...(plan.bonusExercises || [])],
      started: false,
      startedAt: null,
      preMotivation: null,
      preEnergy: null,
      items
    };
    this.save();
    return this.state.activeSession;
  }

  startTodaySession({ preMotivation = 3, preEnergy = 3 } = {}) {
    const session = this.ensureTodaySession();
    session.started = true;
    session.startedAt = Date.now();
    session.preMotivation = Number(preMotivation);
    session.preEnergy = Number(preEnergy);
    this.save();
    return session;
  }

  resetTodaySessionFromDay(dayId) {
    return this.ensureTodaySession(dayId);
  }

  addExerciseToTodaySession(exId, { isBonus = false } = {}) {
    const session = this.ensureTodaySession();
    const ex = this.getExercise(exId);
    if (!ex) return;
    if (session.items.some(it => it.exerciseId === exId)) return;
    const item = this.buildSessionItem(ex);
    item.isBonus = Boolean(isBonus);
    session.items.push(item);
    this.save();
  }

  removeExerciseFromTodaySession(exId) {
    const session = this.ensureTodaySession();
    session.items = session.items.filter(it => it.exerciseId !== exId);
    this.save();
  }

  updateSessionRest(exId, newRestSec) {
    const session = this.ensureTodaySession();
    const item = session.items.find(it => it.exerciseId === exId);
    if (!item) return null;
    const clamped = Math.max(5, Math.min(600, Math.round(newRestSec)));
    item.restSec = clamped;
    const ex = this.getExercise(exId);
    item.restPromptDismissed = (ex && clamped === ex.defaultRestSec);
    this.save();
    return item;
  }

  dismissRestPromptForToday(exId) {
    const session = this.ensureTodaySession();
    const item = session.items.find(it => it.exerciseId === exId);
    if (!item) return;
    item.restPromptDismissed = true;
    this.save();
  }

  saveRestPermanently(exId, restSec) {
    const ex = this.getExercise(exId);
    if (!ex) return;
    ex.defaultRestSec = Math.max(5, Math.min(600, Math.round(restSec)));
    const session = this.state.activeSession;
    if (session) {
      const item = session.items.find(it => it.exerciseId === exId);
      if (item) {
        item.restSec = ex.defaultRestSec;
        item.originalRestSec = ex.defaultRestSec;
        item.restPromptDismissed = true;
      }
    }
    this.save();
  }

  updateSessionSet(exId, setIdx, patch) {
    const session = this.ensureTodaySession();
    const item = session.items.find(it => it.exerciseId === exId);
    if (!item || !item.sets[setIdx]) return null;
    if (patch.done) {
      if (!session.firstSetAt) session.firstSetAt = Date.now();
      if (!session.started) {
        session.started = true;
        session.startedAt = session.startedAt || Date.now();
      }
    }
    item.sets[setIdx] = { ...item.sets[setIdx], ...patch };
    // Jeśli ćwiczenie ma osobne powtórzenia P/L, utrzymuj średnie reps dla kompatybilności
    const s = item.sets[setIdx];
    if (patch.repsR !== undefined || patch.repsL !== undefined) {
      const rR = Number(s.repsR ?? s.reps) || 0;
      const rL = Number(s.repsL ?? s.reps) || 0;
      s.repsR = rR;
      s.repsL = rL;
      s.reps = Math.round((rR + rL) / 2);
    }
    this.save();
    return item.sets[setIdx];
  }

  addSetToSessionExercise(exId) {
    const session = this.ensureTodaySession();
    const item = session.items.find(it => it.exerciseId === exId);
    if (!item) return;
    const last = item.sets[item.sets.length - 1] || { reps: 10, durationSec: 30, weightKg: 8 };
    item.sets.push({
      reps: last.reps,
      repsR: last.repsR,
      repsL: last.repsL,
      durationSec: last.durationSec,
      weightKg: last.weightKg,
      done: false
    });
    this.save();
  }

  removeSetFromSessionExercise(exId) {
    const session = this.ensureTodaySession();
    const item = session.items.find(it => it.exerciseId === exId);
    if (!item || item.sets.length <= 1) return;
    item.sets.pop();
    this.save();
  }

  // Wykrywa wszystkie zmiany w dzisiejszym treningu względem ustawień domyślnych
  // (czas przerwy, liczba serii, powtórzenia, czas, ciężar) do pytania "Zapisać na stałe?"
  getSessionPermanentChangeCandidates() {
    const session = this.state.activeSession;
    if (!session) return [];
    const diffs = [];

    session.items.forEach(item => {
      const ex = this.getExercise(item.exerciseId);
      if (!ex) return;
      const doneSets = item.sets.filter(s => s.done);
      const holdChanged = (ex.defaultHoldSec || 0) > 0 && (item.holdSec || 0) !== (ex.defaultHoldSec || 0);
      if (doneSets.length === 0 && item.restSec === ex.defaultRestSec && !holdChanged) return;

      const changes = [];
      const patch = {};

      if (item.restSec !== ex.defaultRestSec) {
        changes.push({ label: 'Przerwa', from: `${ex.defaultRestSec}s`, to: `${item.restSec}s` });
        patch.defaultRestSec = item.restSec;
      }

      if (holdChanged) {
        changes.push({ label: 'Przytrzymanie', from: `${ex.defaultHoldSec}s`, to: `${item.holdSec}s` });
        patch.defaultHoldSec = item.holdSec;
      }

      if (item.bandUsed && item.bandUsed !== (ex.defaultBand || '')) {
        const fromB = getBandOption(ex.defaultBand)?.label || 'brak';
        const toB = getBandOption(item.bandUsed)?.label || 'Bez gumy';
        changes.push({ label: 'Guma', from: fromB, to: toB });
        patch.defaultBand = item.bandUsed === 'none' ? '' : item.bandUsed;
      }

      if (doneSets.length > 0) {
        if (doneSets.length !== ex.defaultSets) {
          changes.push({ label: 'Serie', from: `${ex.defaultSets}`, to: `${doneSets.length}` });
          patch.defaultSets = doneSets.length;
        }
        if (ex.type === 'weight_reps') {
          const maxW = Math.max(...doneSets.map(s => Number(s.weightKg) || 0));
          if (maxW > 0 && maxW !== ex.defaultWeightKg) {
            changes.push({ label: 'Ciężar KB', from: `${ex.defaultWeightKg} kg`, to: `${maxW} kg` });
            patch.defaultWeightKg = maxW;
          }
        }
        if (ex.type === 'reps' || ex.type === 'weight_reps') {
          const repsList = doneSets.map(s => Number(s.reps) || 0);
          const avgReps = Math.round(repsList.reduce((a, b) => a + b, 0) / repsList.length);
          const prevTargets = ex.defaultSetTargets
            ? ex.defaultSetTargets.join('/')
            : String(ex.defaultReps);
          const allSame = repsList.every(r => r === repsList[0]);
          const newTargetsStr = allSame ? String(repsList[0]) : repsList.join('/');
          if (newTargetsStr !== prevTargets) {
            changes.push({ label: 'Powtórzenia', from: prevTargets, to: newTargetsStr });
            patch.defaultReps = avgReps;
            patch.defaultSetTargets = allSame ? null : repsList;
          }
        } else if (ex.type === 'time') {
          const avgSec = Math.round(doneSets.reduce((a, s) => a + (Number(s.durationSec) || 0), 0) / doneSets.length);
          if (avgSec > 0 && avgSec !== ex.defaultDurationSec) {
            changes.push({ label: 'Czas serii', from: `${ex.defaultDurationSec}s`, to: `${avgSec}s` });
            patch.defaultDurationSec = avgSec;
          }
        }
      }

      if (changes.length > 0) {
        diffs.push({
          exerciseId: ex.id,
          exerciseName: ex.name,
          changes,
          patch
        });
      }
    });

    return diffs;
  }

  applyPermanentPatch(exerciseId, patch) {
    const ex = this.getExercise(exerciseId);
    if (!ex) return;
    Object.assign(ex, patch);
    if (patch.defaultSetTargets === null) {
      delete ex.defaultSetTargets;
    }
    this.save();
  }

  // Zakończenie i zapis treningu do historii + naliczenie RPG XP + auto-sync do chmury GitHub
  completeTodaySession({
    achillesLight = null,
    achillesPain = null,
    rpe = 6,
    postSatisfaction = 4,
    notes = '',
    permanentExerciseIds = [],
    deactivateRedIds = []
  } = {}) {
    const session = this.state.activeSession;
    if (!session) return null;

    // Zapisz wybrane trwałe zmiany
    const candidates = this.getSessionPermanentChangeCandidates();
    candidates.forEach(c => {
      if (permanentExerciseIds.includes(c.exerciseId)) {
        this.applyPermanentPatch(c.exerciseId, c.patch);
      }
    });

    // Opcjonalnie ukryj ćwiczenia oznaczone czerwonym światełkiem (rezygnujemy na razie)
    deactivateRedIds.forEach(eid => {
      const ex = this.getExercise(eid);
      if (ex) ex.active = false;
    });

    const completedEntries = [];
    const statXp = { STR: 0, VIT: 0, REC: 0, AGI: 0, WIL: 35 };
    let totalSets = 0;
    let totalReps = 0;
    let totalTimeSec = 0;
    let totalTonnageKg = 0;
    let totalXp = 40;
    let worstLight = 'green';

    session.items.forEach(item => {
      const ex = this.getExercise(item.exerciseId);
      if (!ex) return;
      const doneSets = item.sets.filter(s => s.done);
      if (doneSets.length === 0 && !item.note && item.achillesLight === 'green') return;

      const light = item.achillesLight || 'green';
      if (light === 'red') worstLight = 'red';
      else if (light === 'orange' && worstLight === 'green') worstLight = 'orange';

      const cat = CATEGORIES[ex.category];
      const statKey = cat ? cat.stat : 'STR';
      let exXp = 0;
      const fallbackWeight = Number(item.customWeightKg) || 0;

      doneSets.forEach(s => {
        totalSets += 1;
        const wt = Number(s.weightKg) || fallbackWeight;
        const setRepsTotal = (s.repsR != null && s.repsL != null)
          ? (Number(s.repsR) || 0) + (Number(s.repsL) || 0)
          : (Number(s.reps) || 0);
        if (ex.type === 'time') {
          const sec = Number(s.durationSec) || 0;
          totalTimeSec += sec;
          exXp += Math.round(12 + sec * 0.25);
        } else if (ex.type === 'weight_reps' || wt > 0) {
          totalReps += setRepsTotal;
          totalTonnageKg += setRepsTotal * wt;
          exXp += Math.round(15 + setRepsTotal * 0.5 + wt * 0.6);
        } else {
          totalReps += setRepsTotal;
          exXp += Math.round(12 + setRepsTotal * 0.7);
        }
      });

      totalXp += exXp;
      statXp[statKey] = (statXp[statKey] || 0) + exXp;

      const maxWeightUsed = Math.max(fallbackWeight, ...doneSets.map(s => Number(s.weightKg) || 0));

      completedEntries.push({
        exerciseId: ex.id,
        exerciseName: ex.name,
        category: ex.category,
        type: ex.type,
        isBonus: Boolean(item.isBonus),
        restSec: item.restSec,
        holdSec: item.holdSec || 0,
        bandUsed: item.bandUsed && item.bandUsed !== 'none' ? item.bandUsed : '',
        ease: item.ease || null,
        achillesLight: light,
        note: (item.note || '').trim(),
        weightKg: maxWeightUsed,
        sets: doneSets.map(s => ({
          reps: Number(s.reps) || 0,
          ...(s.repsR != null ? { repsR: Number(s.repsR) || 0 } : {}),
          ...(s.repsL != null ? { repsL: Number(s.repsL) || 0 } : {}),
          durationSec: Number(s.durationSec) || 0,
          weightKg: Number(s.weightKg) || fallbackWeight
        }))
      });
    });

    if (completedEntries.length === 0) return null;

    // Premia za ukończone ćwiczenia bonusowe (+25 XP WIL za każdy ukończony bonus z puli dnia!)
    const bonusCount = completedEntries.filter(e => e.isBonus && (e.sets || []).length > 0).length;
    const bonusXp = bonusCount * 25;
    if (bonusXp > 0) {
      totalXp += bonusXp;
      statXp.WIL += bonusXp;
    }

    const finalLight = achillesLight || worstLight || 'green';
    const mappedPain = achillesPain !== null
      ? Number(achillesPain)
      : (finalLight === 'red' ? 5 : finalLight === 'orange' ? 2 : 0);

    const beforeLevel = this.getRpgSummary().levelInfo.level;

    const plannedCount = session.items.length;
    const completionRatio = plannedCount > 0 ? completedEntries.length / plannedCount : 1;
    if (completionRatio >= 0.9) {
      totalXp += 35;
      statXp.WIL += 25;
    }
    if (finalLight === 'green') {
      statXp.REC += 15;
    }
    // Bonus RPG „Zwycięstwo Woli” (+30 XP WIL) za ukończenie treningu mimo niskiej ochoty (≤ 2/5)!
    const preMotivation = session.preMotivation != null ? Number(session.preMotivation) : null;
    const preEnergy = session.preEnergy != null ? Number(session.preEnergy) : null;
    const willpowerBonus = (preMotivation !== null && preMotivation <= 2) ? 30 : 0;
    if (willpowerBonus > 0) {
      totalXp += willpowerBonus;
      statXp.WIL += willpowerBonus;
    }

    // Mierzymy czas od kliknięcia START (lub 1. odhaczonej serii)
    const startTs = session.startedAt || session.firstSetAt || Date.now();
    const rawMin = Math.round((Date.now() - startTs) / 60000);
    const estMin = Math.max(5, Math.round(totalSets * 1.8));
    const durationMinutes = (rawMin >= 2 && rawMin <= 150) ? rawMin : estMin;

    const log = {
      id: 'log-' + Date.now().toString(36),
      date: session.date,
      completedAt: new Date().toISOString(),
      location: session.location || 'salon',
      title: session.title,
      durationMinutes,
      achillesLight: finalLight,
      achillesPain: mappedPain,
      rpe: Number(rpe),
      preMotivation,
      preEnergy,
      postSatisfaction: postSatisfaction != null ? Number(postSatisfaction) : null,
      willpowerBonus,
      bonusCount,
      bonusXp,
      notes: notes.trim(),
      totalSets,
      totalReps,
      totalTimeSec,
      totalTonnageKg: Math.round(totalTonnageKg),
      xpEarned: totalXp,
      statXp,
      entries: completedEntries
    };

    this.state.workoutLogs.unshift(log);
    this.state.activeSession = null;
    this.save();

    // Automatyczna synchronizacja w tle do prywatnego GitHuba (jeśli włączona)
    cloudSync.pushSavegame(this.state, `workout-${log.date}`).catch(() => {});

    const afterSummary = this.getRpgSummary();
    return {
      log,
      leveledUp: afterSummary.levelInfo.level > beforeLevel,
      newLevel: afterSummary.levelInfo.level,
      newTitle: afterSummary.heroTitle.title
    };
  }

  // Edycja już zapisanego treningu (np. dzisiejszego!) — oceny per ćwiczenie, światełka, ciężar KB, psychologia, notatki
  updateWorkoutLog(logId, {
    durationMinutes,
    rpe,
    preMotivation,
    preEnergy,
    postSatisfaction,
    notes,
    entriesPatch = [],
    addExerciseId = null,
    deactivateRed = false
  } = {}) {
    const log = this.state.workoutLogs.find(l => l.id === logId);
    if (!log) return null;

    if (durationMinutes != null) log.durationMinutes = Math.max(1, Number(durationMinutes) || log.durationMinutes);
    if (rpe != null) log.rpe = Number(rpe);
    if (preMotivation !== undefined) log.preMotivation = preMotivation === null || preMotivation === '' ? null : Number(preMotivation);
    if (preEnergy !== undefined) log.preEnergy = preEnergy === null || preEnergy === '' ? null : Number(preEnergy);
    if (postSatisfaction !== undefined) log.postSatisfaction = postSatisfaction === null || postSatisfaction === '' ? null : Number(postSatisfaction);
    if (notes != null) log.notes = String(notes).trim();

    entriesPatch.forEach(ep => {
      const entry = log.entries[ep.index];
      if (!entry) return;
      if (ep.ease !== undefined) entry.ease = ep.ease || null;
      if (ep.achillesLight) entry.achillesLight = ep.achillesLight;
      if (ep.note !== undefined) entry.note = String(ep.note).trim();
      if (ep.bandUsed !== undefined) entry.bandUsed = ep.bandUsed && ep.bandUsed !== 'none' ? ep.bandUsed : '';
      if (ep.weightKg !== undefined) {
        const w = Math.max(0, Number(ep.weightKg) || 0);
        entry.weightKg = w;
        if (w > 0 && Array.isArray(entry.sets)) {
          entry.sets.forEach(s => { s.weightKg = w; });
        }
      }
      if (deactivateRed && entry.achillesLight === 'red') {
        const ex = this.getExercise(entry.exerciseId);
        if (ex) ex.active = false;
      }
    });

    // Opcjonalnie dopisz pominięte ćwiczenie (np. pompki) do zapisanego treningu
    if (addExerciseId) {
      const ex = this.getExercise(addExerciseId);
      if (ex && !log.entries.some(e => e.exerciseId === ex.id)) {
        const sets = Array.from({ length: ex.defaultSets }, (_, i) => ({
          reps: ex.type !== 'time' ? (ex.defaultSetTargets?.[i] ?? ex.defaultReps) : 0,
          durationSec: ex.type === 'time' ? ex.defaultDurationSec : 0,
          weightKg: ex.type === 'weight_reps' ? ex.defaultWeightKg : 0
        }));
        log.entries.push({
          exerciseId: ex.id,
          exerciseName: ex.name,
          category: ex.category,
          type: ex.type,
          restSec: ex.defaultRestSec,
          ease: 'ok',
          achillesLight: 'green',
          note: '',
          weightKg: ex.type === 'weight_reps' ? ex.defaultWeightKg : 0,
          sets
        });
      }
    }

    // Przelicz łączny tonaż, serie, powtórzenia oraz ogólne światełko Achillesa
    let sets = 0, reps = 0, timeSec = 0, tonnage = 0;
    let worstLight = 'green';
    log.entries.forEach(en => {
      const l = en.achillesLight || 'green';
      if (l === 'red') worstLight = 'red';
      else if (l === 'orange' && worstLight === 'green') worstLight = 'orange';
      (en.sets || []).forEach(s => {
        sets += 1;
        const setRepsTotal = (s.repsR != null && s.repsL != null)
          ? (Number(s.repsR) || 0) + (Number(s.repsL) || 0)
          : (Number(s.reps) || 0);
        reps += setRepsTotal;
        timeSec += Number(s.durationSec) || 0;
        const w = Number(s.weightKg) || Number(en.weightKg) || 0;
        tonnage += setRepsTotal * w;
      });
    });
    log.totalSets = sets;
    log.totalReps = reps;
    log.totalTimeSec = timeSec;
    log.totalTonnageKg = Math.round(tonnage);
    log.achillesLight = worstLight;
    log.achillesPain = worstLight === 'red' ? 5 : worstLight === 'orange' ? 2 : 0;

    this.save();
    cloudSync.pushSavegame(this.state, `edit-log-${log.date}`).catch(() => {});
    return log;
  }

  // Oznacz wybrany dzień (domyślnie dziś) jako Dzień Odpoczynku (Rest Day) — zachowuje serię!
  logRestDay({ date = getTodayStr(), note = '' } = {}) {
    const cleanNote = String(note || '').trim();
    const existing = this.state.workoutLogs.find(l => l.date === date && l.isRestDay);
    if (existing) {
      existing.notes = cleanNote;
      existing.completedAt = new Date().toISOString();
    } else {
      const restLog = {
        id: 'rest-' + date + '-' + Date.now().toString(36),
        date,
        completedAt: new Date().toISOString(),
        isRestDay: true,
        location: 'rest',
        title: 'Dzień Odpoczynku (Rest Day)',
        durationMinutes: 0,
        achillesLight: 'green',
        achillesPain: 0,
        rpe: null,
        preMotivation: null,
        preEnergy: null,
        postSatisfaction: null,
        willpowerBonus: 0,
        bonusCount: 0,
        bonusXp: 0,
        notes: cleanNote,
        totalSets: 0,
        totalReps: 0,
        totalTimeSec: 0,
        totalTonnageKg: 0,
        xpEarned: 0,
        statXp: { STR: 0, VIT: 0, REC: 0, AGI: 0, WIL: 0 },
        entries: []
      };
      this.state.workoutLogs.push(restLog);
      this.state.workoutLogs.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    }
    if (date === getTodayStr()) {
      this.state.activeSession = null;
    }
    this.save();
    cloudSync.pushSavegame(this.state, `rest-day-${date}`).catch(() => {});
    return true;
  }

  removeRestDay(dateOrId) {
    const before = this.state.workoutLogs.length;
    this.state.workoutLogs = this.state.workoutLogs.filter(
      l => !(l.isRestDay && (l.id === dateOrId || l.date === dateOrId))
    );
    if (this.state.workoutLogs.length !== before) {
      this.save();
      cloudSync.pushSavegame(this.state, `undo-rest-${dateOrId}`).catch(() => {});
      return true;
    }
    return false;
  }

  // Korelacje Psychologii i Energii (Ochota PRZED vs Zadowolenie PO + Skala Zwierząt Siły)
  getWellbeingCorrelations() {
    const logs = this.state.workoutLogs.filter(l => !l.isRestDay);
    const withMot = logs.filter(l => l.preMotivation != null);
    const withSat = logs.filter(l => l.postSatisfaction != null);
    const withBoth = logs.filter(l => l.preMotivation != null && l.postSatisfaction != null);
    const withEnergy = logs.filter(l => l.preEnergy != null);

    const avg = arr => arr.length ? Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10 : null;
    const avgMotivation = avg(withMot.map(l => l.preMotivation));
    const avgSatisfaction = avg(withSat.map(l => l.postSatisfaction));
    const avgDelta = withBoth.length
      ? Math.round((withBoth.reduce((a, l) => a + (l.postSatisfaction - l.preMotivation), 0) / withBoth.length) * 10) / 10
      : null;

    const lowMotLogs = withBoth.filter(l => l.preMotivation <= 2);
    const lowMotSatAvg = avg(lowMotLogs.map(l => l.postSatisfaction));

    const avgEnergy = avg(withEnergy.map(l => l.preEnergy));
    const lowEnergyLogs = withEnergy.filter(l => l.preEnergy <= 2);
    const highEnergyLogs = withEnergy.filter(l => l.preEnergy >= 3);
    const lowEnergyAvgSets = avg(lowEnergyLogs.map(l => l.totalSets || 0));
    const highEnergyAvgSets = avg(highEnergyLogs.map(l => l.totalSets || 0));

    // Rozkład zwierząt (0..5)
    const animalCounts = ENERGY_ANIMALS.map(a => ({
      ...a,
      count: withEnergy.filter(l => l.preEnergy === a.val).length
    }));

    let insight = 'Oceń swoją ochotę i siłę przy kolejnych treningach (lub uzupełnij ostatnie sesje poniżej), a zobaczysz tutaj korelację między nastawieniem, energią i zadowoleniem!';
    if (lowMotLogs.length > 0 && lowMotSatAvg >= 3.5) {
      insight = `Efekt Przełamania: nawet gdy przed startem masz słabą ochotę (≤2/5), po treningu oceniasz zadowolenie średnio na ${lowMotSatAvg}/5! Wystarczy nacisnąć START — reszta dzieje się sama.`;
    } else if (avgDelta !== null && avgDelta > 0) {
      insight = `Trening systematycznie podnosi Twój nastrój średnio o +${avgDelta} pkt (z ${avgMotivation}/5 przed startem do ${avgSatisfaction}/5 po zakończeniu)!`;
    } else if (withEnergy.length >= 2) {
      const avgAn = ENERGY_ANIMALS[Math.round(avgEnergy)] || ENERGY_ANIMALS[3];
      insight = `Twoja średnia bateria przed treningiem to ${avgAn.emoji} ${avgAn.name} (${avgEnergy}/5). W dni wysokiej energii (75–100%) możesz śmiało dokładać ciężar KB, a przy niskim poziomie (5–25%) trzymaj spokojną technikę!`;
    }

    return {
      ratedCount: Math.max(withMot.length, withSat.length, withEnergy.length),
      avgMotivation,
      avgSatisfaction,
      avgDelta,
      lowMotCount: lowMotLogs.length,
      lowMotSatAvg,
      avgEnergy,
      lowEnergyAvgSets,
      highEnergyAvgSets,
      animalCounts,
      insight
    };
  }

  buildCoachReport() {
    const rpg = this.getRpgSummary();
    const p = this.state.profile;
    const lines = [
      `# Raport Strong Comeback (${getTodayStr()})`,
      `Bohater: ${p.heroName} | Lvl ${rpg.levelInfo.level} (${rpg.totalXp} XP) | Seria: ${rpg.metrics.currentStreak} dni | Dzień ${this.getDaysSinceSurgery()} po zabiegu | Faza ${p.currentPhase}`,
      ''
    ];
    const recent = this.state.workoutLogs.slice(0, 5);
    if (recent.length === 0) {
      lines.push('Brak ukończonych treningów.');
    } else {
      lines.push('## Ostatnie treningi:');
      recent.forEach(log => {
        const lightObj = ACHILLES_LIGHTS[log.achillesLight || (log.achillesPain >= 3 ? 'red' : log.achillesPain >= 1 ? 'orange' : 'green')];
        const locObj = log.location && LOCATIONS[log.location] ? ` [${LOCATIONS[log.location].name}]` : '';
        const bonusSummary = log.bonusCount > 0 ? `, bonusy: +${log.bonusCount} (+${log.bonusXp || log.bonusCount * 25} XP)` : '';
        lines.push(`### ${log.date}${locObj} — ${log.title} (${log.durationMinutes} min, RPE ${log.rpe}/10, Achilles: ${lightObj.emoji} ${lightObj.short}${bonusSummary})`);
        if (log.notes) lines.push(`Notatka ogólna: "${log.notes}"`);
        (log.entries || []).forEach(en => {
          const eLight = ACHILLES_LIGHTS[en.achillesLight || 'green'];
          const easeObj = en.ease ? EASE_LEVELS[en.ease] : null;
          const setsStr = (en.sets || []).map(s => {
            if (en.type === 'time') return `${s.durationSec}s`;
            const repLabel = (s.repsR != null && s.repsL != null && s.repsR !== s.repsL)
              ? `${s.repsR}P/${s.repsL}L`
              : `${s.repsR ?? s.reps}`;
            return s.weightKg > 0 ? `${repLabel}×${s.weightKg}kg` : repLabel;
          }).join('/');
          const holdStr = en.holdSec > 0 ? `, przytrzymanie ${en.holdSec}s` : '';
          const bonusTag = en.isBonus ? ' ⭐BONUS' : '';
          const bandObj = getBandOption(en.bandUsed);
          const bandStr = bandObj ? ` | Guma: ${bandObj.emoji} ${bandObj.label}` : '';
          const kbStr = en.weightKg > 0 ? ` | KB: ${en.weightKg}kg` : '';
          const easeStr = easeObj ? ` | ${easeObj.emoji} ${easeObj.label}` : '';
          const noteStr = en.note ? ` | Uwaga: "${en.note}"` : '';
          lines.push(`- ${en.exerciseName}${bonusTag}: ${setsStr} (przerwa ${en.restSec}s${holdStr})${kbStr}${bandStr}${easeStr} | Achilles: ${eLight.emoji}${noteStr}`);
        });
        lines.push('');
      });
    }
    return lines.join('\n');
  }

  getTodayCompletedLogs() {
    const today = getTodayStr();
    return this.state.workoutLogs.filter(l => l.date === today);
  }

  // Ostatni wynik dla danego ćwiczenia (do podglądu podczas treningu)
  getLastPerformance(exerciseId) {
    for (const log of this.state.workoutLogs) {
      const entry = log.entries.find(e => e.exerciseId === exerciseId);
      if (entry) {
        return {
          date: log.date,
          restSec: entry.restSec,
          holdSec: entry.holdSec || 0,
          bandUsed: entry.bandUsed || '',
          sets: entry.sets,
          type: entry.type,
          rpe: log.rpe,
          achillesPain: log.achillesPain
        };
      }
    }
    return null;
  }

  // =========================================================================
  // METRYKI, SERIE (STREAK), DASHBOARD & RPG
  // =========================================================================
  computeStreaks() {
    const uniqueDates = [...new Set(this.state.workoutLogs.map(l => l.date))].sort();
    if (uniqueDates.length === 0) return { currentStreak: 0, bestStreak: 0 };

    // Najlepsza seria historyczna
    let best = 1;
    let run = 1;
    for (let i = 1; i < uniqueDates.length; i++) {
      const diff = daysBetween(uniqueDates[i - 1], uniqueDates[i]);
      if (diff === 1) {
        run += 1;
        if (run > best) best = run;
      } else {
        run = 1;
      }
    }

    // Aktualna seria (liczy się jeśli ostatni trening był dziś lub wczoraj)
    const today = getTodayStr();
    const lastDate = uniqueDates[uniqueDates.length - 1];
    const gapFromToday = daysBetween(lastDate, today);
    let current = 0;
    if (gapFromToday <= 1) {
      current = 1;
      for (let i = uniqueDates.length - 2; i >= 0; i--) {
        if (daysBetween(uniqueDates[i], uniqueDates[i + 1]) === 1) {
          current += 1;
        } else {
          break;
        }
      }
    }

    return { currentStreak: current, bestStreak: best };
  }

  getRpgSummary() {
    const allLogs = this.state.workoutLogs;
    const logs = allLogs.filter(l => !l.isRestDay);
    const restDaysCount = allLogs.filter(l => l.isRestDay).length;
    const { currentStreak, bestStreak } = this.computeStreaks();
    const weekStart = getStartOfWeekStr();

    const statXpTotals = { STR: 0, VIT: 0, REC: 0, AGI: 0, WIL: 0 };
    let baseXp = 0;
    let totalSets = 0;
    let totalReps = 0;
    let totalTimeSec = 0;
    let totalTonnageKg = 0;
    let totalPushups = 0;
    let rehabLegSets = 0;
    let coreSets = 0;
    let mobilitySets = 0;
    let painFreeWorkouts = 0;

    const weekMetrics = {
      workouts: 0,
      rehabLegSets: 0,
      coreSets: 0,
      upperSets: 0,
      mobilitySets: 0,
      totalSets: 0,
      xp: 0
    };

    const categorySetsAll = {
      rehab_leg: 0,
      core: 0,
      upper_push: 0,
      upper_pull: 0,
      mobility: 0
    };

    logs.forEach(log => {
      baseXp += log.xpEarned || 0;
      totalSets += log.totalSets || 0;
      totalReps += log.totalReps || 0;
      totalTimeSec += log.totalTimeSec || 0;
      totalTonnageKg += log.totalTonnageKg || 0;
      if ((log.achillesPain ?? 0) <= 1) painFreeWorkouts += 1;

      if (log.statXp) {
        Object.keys(statXpTotals).forEach(k => {
          statXpTotals[k] += log.statXp[k] || 0;
        });
      }

      const inThisWeek = log.date >= weekStart;
      if (inThisWeek) {
        weekMetrics.workouts += 1;
        weekMetrics.totalSets += log.totalSets || 0;
        weekMetrics.xp += log.xpEarned || 0;
      }

      (log.entries || []).forEach(entry => {
        const sCount = entry.sets ? entry.sets.length : 0;
        if (categorySetsAll[entry.category] != null) {
          categorySetsAll[entry.category] += sCount;
        }
        if (entry.exerciseId === 'ex-pushups-3pt') {
          totalPushups += entry.sets.reduce((a, s) => a + (s.reps || 0), 0);
        }
        if (entry.category === 'rehab_leg') {
          rehabLegSets += sCount;
          if (inThisWeek) weekMetrics.rehabLegSets += sCount;
        }
        if (entry.category === 'core') {
          coreSets += sCount;
          if (inThisWeek) weekMetrics.coreSets += sCount;
        }
        if (entry.category === 'upper_push' || entry.category === 'upper_pull') {
          if (inThisWeek) weekMetrics.upperSets += sCount;
        }
        if (entry.category === 'mobility') {
          mobilitySets += sCount;
          if (inThisWeek) weekMetrics.mobilitySets += sCount;
        }
      });
    });

    const metrics = {
      totalWorkouts: logs.length,
      restDaysCount,
      currentStreak,
      bestStreak,
      totalSets,
      totalReps,
      totalTimeSec,
      totalTonnageKg,
      totalPushups,
      rehabLegSets,
      coreSets,
      mobilitySets,
      painFreeWorkouts,
      categorySetsAll
    };

    const achievements = evaluateAchievements(metrics);
    const achievementXp = achievements.filter(a => a.unlocked).reduce((a, b) => a + b.xpReward, 0);
    const weeklyQuests = evaluateWeeklyQuests(weekMetrics);
    const weeklyQuestXp = weeklyQuests.filter(q => q.current >= q.target).reduce((a, q) => a + q.xp, 0);

    // Bonus dyscypliny za serię
    statXpTotals.WIL += currentStreak * 20;

    const totalXp = baseXp + achievementXp + weeklyQuestXp;
    const levelInfo = getLevelFromXp(totalXp);
    const heroTitle = getHeroTitle(levelInfo.level);

    const stats = {};
    Object.keys(statXpTotals).forEach(k => {
      stats[k] = getStatLevel(statXpTotals[k]);
    });

    return {
      totalXp,
      levelInfo,
      heroTitle,
      stats,
      metrics,
      weekMetrics,
      achievements,
      weeklyQuests
    };
  }

  // =========================================================================
  // SILNIK PROGRESJI I REKOMENDACJI ("Zrzucanie rdzy" + Progres obciążeń)
  // =========================================================================
  getProgressionSuggestions() {
    const suggestions = [];
    const logs = this.state.workoutLogs.filter(l => !l.isRestDay);

    // 1. Sprawdź światełka Achillesa z ostatnich 2 sesji
    const recentRedLog = logs.slice(0, 2).find(l => l.achillesLight === 'red' || (l.achillesPain || 0) >= 3);
    if (recentRedLog) {
      suggestions.push({
        type: 'warning',
        icon: '🔴',
        title: 'Czerwone światło Achillesa — ostrożność!',
        text: 'W ostatnich treningach pojawił się wyraźny sygnał ostrzegawczy. Pomiń problematyczne ćwiczenia nogi, zostań przy górze ciała na siedząco i skonsultuj stan ścięgna z lekarzem.'
      });
    } else {
      const recentOrange = logs.slice(0, 2).flatMap(l => (l.entries || []).filter(e => e.achillesLight === 'orange'));
      if (recentOrange.length > 0) {
        suggestions.push({
          type: 'balance',
          icon: '🟠',
          title: `Ostrożnie przy: ${recentOrange[0].exerciseName}`,
          text: recentOrange[0].note
            ? `Twoja uwaga: „${recentOrange[0].note}” — przy kolejnym podejściu zmniejsz zakres lub nacisk na but.`
            : 'Oznaczyłeś to ćwiczenie na pomarańczowo — kolejnym razem wykonaj je delikatniej i bez nacisku na but.'
        });
      }
    }

    // 2. Jeśli brak treningów jeszcze — startowa wskazówka
    if (logs.length === 0) {
      suggestions.push({
        type: 'starter',
        icon: '🚀',
        title: 'Plan na pierwsze 7 dni: Zrzucanie rdzy',
        text: 'Nie goń rekordu pierwszego dnia. Zacznij od dzisiejszego planu, pilnuj techniki bez obciążania lewej stopy i obserwuj czasy przerw. Po 2 sesjach aplikacja sama zaproponuje progresję!'
      });
      return suggestions;
    }

    // 3. Analiza per ćwiczenie (ostatnie 2 wykonania)
    const exHistory = new Map();
    logs.forEach(log => {
      (log.entries || []).forEach(entry => {
        if (!exHistory.has(entry.exerciseId)) exHistory.set(entry.exerciseId, []);
        exHistory.get(entry.exerciseId).push({
          ...entry,
          rpe: log.rpe,
          achillesPain: log.achillesPain,
          date: log.date
        });
      });
    });

    exHistory.forEach((hist, exId) => {
      if (hist.length < 2) return;
      const ex = this.getExercise(exId);
      if (!ex || !ex.active) return;
      const [last, prev] = hist;
      if ((last.achillesPain || 0) > 1) return; // nie progresuj jeśli był ból

      if (ex.type === 'weight_reps' && last.rpe <= 7 && prev.rpe <= 7) {
        const minRepsLast = Math.min(...last.sets.map(s => s.reps));
        const maxWeightLast = Math.max(...last.sets.map(s => s.weightKg));
        if (minRepsLast >= 12 && maxWeightLast < 20) {
          suggestions.push({
            type: 'progress',
            icon: '⬆️',
            exerciseId: ex.id,
            title: `${ex.name}: Czas na +2 kg!`,
            text: `W 2 ostatnich sesjach bez problemu zrobiłeś ≥12 powt. z ${maxWeightLast} kg. Podnieś regulowany kettlebell na ${Math.min(20, maxWeightLast + 2)} kg (zacznij od 8 powt.).`
          });
        } else if (minRepsLast >= ex.defaultReps) {
          suggestions.push({
            type: 'progress',
            icon: '📈',
            exerciseId: ex.id,
            title: `${ex.name}: Dodaj +1–2 powtórzenia`,
            text: `Stabilne wykonanie z ${maxWeightLast} kg przy RPE ${last.rpe}/10. Spróbuj dołożyć +2 powt. w ostatniej serii lub skrócić przerwę o 10s.`
          });
        }
      } else if (ex.type === 'reps' && last.rpe <= 7 && prev.rpe <= 7) {
        const sumLast = last.sets.reduce((a, s) => a + s.reps, 0);
        const sumPrev = prev.sets.reduce((a, s) => a + s.reps, 0);
        if (sumLast >= sumPrev && last.sets.length >= ex.defaultSets) {
          suggestions.push({
            type: 'progress',
            icon: '📈',
            exerciseId: ex.id,
            title: `${ex.name}: Gotowy na progres`,
            text: `Ostatnio ${last.sets.map(s => s.reps).join('/')} (przerwa ${last.restSec}s). Następnym razem dodaj +1–2 powtórzenia w 2. i 3. serii albo skróć przerwę o 10–15s!`
          });
        }
      } else if (ex.type === 'time' && last.rpe <= 7) {
        const avgSec = Math.round(last.sets.reduce((a, s) => a + s.durationSec, 0) / last.sets.length);
        if (avgSec >= ex.defaultDurationSec) {
          suggestions.push({
            type: 'progress',
            icon: '⏱️',
            exerciseId: ex.id,
            title: `${ex.name}: Wydłuż o +5–10 sek.`,
            text: `Utrzymałeś docelowy czas ${avgSec}s w spokoju. Spróbuj kolejnym razem ${avgSec + 5}–${avgSec + 10}s przy idealnej pozycji lędźwi.`
          });
        }
      }
    });

    // 4. Sprawdź balans Core i Lewej Nogi
    const rpg = this.getRpgSummary();
    if (logs.length >= 3 && rpg.metrics.rehabLegSets < logs.length * 2) {
      suggestions.push({
        type: 'balance',
        icon: '🌿',
        title: 'Więcej uwagi dla lewej nogi',
        text: 'Pamiętaj o izometrii uda (Quad Sets) i unoszeniu prostej nogi (SLR) — to najskuteczniejsza tarcza przeciw zanikowi mięśni w bucie.'
      });
    }

    return suggestions.slice(0, 5);
  }

  // Dane do wykresu tygodniowego (ostatnie 7 dni) i heatmapy (ostatnie 28 dni)
  getActivityHistory(days = 28) {
    const map = new Map();
    this.state.workoutLogs.forEach(log => {
      const cur = map.get(log.date) || { sets: 0, xp: 0, workouts: 0, tonnage: 0, pain: 0, isRestDay: false };
      if (log.isRestDay) {
        cur.isRestDay = true;
      } else {
        cur.sets += log.totalSets || 0;
        cur.xp += log.xpEarned || 0;
        cur.workouts += 1;
        cur.tonnage += log.totalTonnageKg || 0;
        cur.pain = Math.max(cur.pain, log.achillesPain || 0);
      }
      map.set(log.date, cur);
    });

    const out = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = getTodayStr(d);
      const val = map.get(key) || { sets: 0, xp: 0, workouts: 0, tonnage: 0, pain: 0, isRestDay: false };
      out.push({
        date: key,
        dayNum: d.getDate(),
        weekday: ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'][d.getDay()],
        ...val
      });
    }
    return out;
  }

  // =========================================================================
  // EKSPORT / IMPORT BACKUPU SAVEGAME (Plik JSON + Kod ZP1)
  // =========================================================================
  markBackupDone() {
    this.state.profile.lastBackupAt = new Date().toISOString();
    this.save();
  }

  exportJson() {
    return JSON.stringify(this.state, null, 2);
  }

  exportSaveCode() {
    return vault.encodeSaveCode(this.state);
  }

  importJson(rawStr) {
    const parsed = JSON.parse(rawStr);
    if (!parsed || !Array.isArray(parsed.exercises) || !parsed.weeklyPlan) {
      throw new Error('Nieprawidłowy plik kopii zapasowej.');
    }
    this.state = this.hydrateAndMigrate(parsed);
    this.save();
  }

  importSaveCode(codeStr) {
    const parsed = vault.decodeSaveCode(codeStr);
    if (!parsed || !Array.isArray(parsed.exercises) || !parsed.weeklyPlan) {
      throw new Error('Nieprawidłowe dane Savegame.');
    }
    this.state = this.hydrateAndMigrate(parsed);
    this.save();
  }

  resetAll() {
    this.state = createInitialState();
    this.save();
  }
}

export const store = new Store();

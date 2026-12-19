// System RPG — Żelazny Powrót
// Motywacja poprzez rozwój postaci, atrybuty, misje tygodniowe, rozdziały kampanii i odznaki.

export const RPG_STATS = {
  STR: { id: 'STR', name: 'Siła',        desc: 'Klatka, ramiona, plecy i kettlebell', color: '#F59E0B', icon: '⚔️' },
  VIT: { id: 'VIT', name: 'Rdzeń (Core)',desc: 'Brzuch, lędźwia i stabilizacja',      color: '#38BDF8', icon: '🛡️' },
  REC: { id: 'REC', name: 'Regeneracja', desc: 'Lewa noga i odbudowa po urazie',      color: '#10B981', icon: '🌿' },
  AGI: { id: 'AGI', name: 'Zwinność',    desc: 'Rozciąganie i mobilność ciała',       color: '#A78BFA', icon: '💨' },
  WIL: { id: 'WIL', name: 'Dyscyplina',  desc: 'Regularność, plan i seria dni',       color: '#F43F5E', icon: '🔥' }
};

export const HERO_TITLES = [
  { minLevel: 1,  title: 'Zardzewiały Wędrowiec',   subtitle: 'Początek drogi — zrzucanie rdzy' },
  { minLevel: 2,  title: 'Budzący Się Wojownik',    subtitle: 'Pierwsze iskry w kuźni' },
  { minLevel: 4,  title: 'Kowal Fundamentu',        subtitle: 'Budujesz pancerz od podstaw' },
  { minLevel: 6,  title: 'Strażnik Ścięgna',        subtitle: 'Cierpliwość i mądra siła' },
  { minLevel: 9,  title: 'Żelazny Weteran',         subtitle: 'Regularność staje się nawykiem' },
  { minLevel: 12, title: 'Mistrz Odporności',       subtitle: 'Core i górna partia ze stali' },
  { minLevel: 16, title: 'Niezłomny Tytan',         subtitle: 'Powrót silniejszy niż przed urazem' },
  { minLevel: 20, title: 'Legenda Żelaznego Powrotu', subtitle: 'Pełna moc i żelazna wola' }
];

export const REHAB_CHAPTERS = [
  {
    phase: 1,
    roman: 'I',
    title: 'Rozdział I: Odrdzewianie',
    subtitle: 'But ortopedyczny • ZERO obciążania lewej stopy',
    goal: 'Zbuduj nawyk, wzmocnij górę ciała, brzuch i chroń mięśnie lewej nogi bez ruszania ścięgna.',
    unlockHint: 'Aktywny od startu'
  },
  {
    phase: 2,
    roman: 'II',
    title: 'Rozdział II: Przebudzenie Ścięgna',
    subtitle: 'Po USG i wyraźnej zgodzie lekarza / fizjo',
    goal: 'Delikatne ruchy stawu skokowego i pierwsze bezpieczne napięcia łydki pod okiem specjalisty.',
    unlockHint: 'Odblokuj w zakładce Baza, gdy lekarz da zielone światło'
  },
  {
    phase: 3,
    roman: 'III',
    title: 'Rozdział III: Powrót na Dwie Nogi',
    subtitle: 'Obciążanie i odbudowa siły bez buta',
    goal: 'Wspięcia z obciążeniem, przysiady, martwy ciąg z kettlebellem i pełna symetria nóg.',
    unlockHint: 'Odblokuj po przejściu do pełnego chodu bez buta'
  },
  {
    phase: 4,
    roman: 'IV',
    title: 'Rozdział IV: Pełna Moc',
    subtitle: 'Powrót do pełnej sprawności i dynamiki',
    goal: 'Wspięcia jednonóż, Kettlebell Swings i powrót do formy lepszej niż przed 14.11.2026!',
    unlockHint: 'Finał kampanii rehabilitacyjnej'
  }
];

// Próg XP potrzebny do osiągnięcia danego poziomu (łagodna krzywa na start!)
// Lvl 1: 0, Lvl 2: 200, Lvl 3: 480, Lvl 4: 840, Lvl 5: 1280 ...
export function xpForLevel(level) {
  if (level <= 1) return 0;
  let total = 0;
  for (let l = 1; l < level; l++) {
    total += Math.round(160 + l * 65 + Math.pow(l - 1, 1.35) * 25);
  }
  return total;
}

export function getLevelFromXp(xp) {
  let level = 1;
  while (xp >= xpForLevel(level + 1) && level < 50) {
    level++;
  }
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const progress = Math.min(1, Math.max(0, (xp - currentLevelXp) / (nextLevelXp - currentLevelXp)));
  return {
    level,
    currentLevelXp,
    nextLevelXp,
    xpIntoLevel: xp - currentLevelXp,
    xpNeeded: nextLevelXp - currentLevelXp,
    progress
  };
}

export function getHeroTitle(level) {
  let current = HERO_TITLES[0];
  for (const t of HERO_TITLES) {
    if (level >= t.minLevel) current = t;
  }
  return current;
}

// Obliczanie poziomów 5 atrybutów (skala 1..99, każdy poziom atrybutu to rosnące XP)
export function getStatLevel(statXp) {
  let lvl = 1;
  let threshold = 0;
  while (lvl < 99) {
    const step = Math.round(60 + lvl * 28);
    if (statXp < threshold + step) {
      return {
        level: lvl,
        xp: statXp,
        xpInto: statXp - threshold,
        xpNeed: step,
        progress: (statXp - threshold) / step
      };
    }
    threshold += step;
    lvl++;
  }
  return { level: 99, xp: statXp, xpInto: 0, xpNeed: 1, progress: 1 };
}

// Obliczanie osiągnięć / odznak na podstawie historii treningów
export function evaluateAchievements(metrics) {
  const list = [
    {
      id: 'first-spark',
      name: 'Pierwsza Iskra',
      desc: 'Ukończ pierwszy zaplanowany trening i zrzuć pierwszą warstwę rdzy.',
      icon: '🔥',
      xpReward: 50,
      unlocked: metrics.totalWorkouts >= 1,
      progressText: `${Math.min(metrics.totalWorkouts, 1)}/1`
    },
    {
      id: 'streak-3',
      name: 'Rytm Kuźni',
      desc: 'Utrzymaj serię 3 dni treningowych z rzędu.',
      icon: '⚡',
      xpReward: 100,
      unlocked: metrics.bestStreak >= 3,
      progressText: `${Math.min(metrics.bestStreak, 3)}/3 dni`
    },
    {
      id: 'streak-7',
      name: 'Żelazny Tydzień',
      desc: '7 aktywnych dni w serii — nawyk został wykuty.',
      icon: '🏆',
      xpReward: 200,
      unlocked: metrics.bestStreak >= 7,
      progressText: `${Math.min(metrics.bestStreak, 7)}/7 dni`
    },
    {
      id: 'pushup-100',
      name: 'Sto Pompek',
      desc: 'Wykonaj łącznie 100 pompek (w bucie ortopedycznym).',
      icon: '💪',
      xpReward: 100,
      unlocked: metrics.totalPushups >= 100,
      progressText: `${Math.min(metrics.totalPushups, 100)}/100`
    },
    {
      id: 'leg-guardian',
      name: 'Strażnik Mięśni Nogi',
      desc: 'Wykonaj łącznie 30 serii ćwiczeń chroniących lewą nogę.',
      icon: '🌿',
      xpReward: 120,
      unlocked: metrics.rehabLegSets >= 30,
      progressText: `${Math.min(metrics.rehabLegSets, 30)}/30 serii`
    },
    {
      id: 'iron-core',
      name: 'Żelazny Rdzeń',
      desc: 'Wykonaj łącznie 25 serii ćwiczeń na brzuch i plecy (Core).',
      icon: '🛡️',
      xpReward: 120,
      unlocked: metrics.coreSets >= 25,
      progressText: `${Math.min(metrics.coreSets, 25)}/25 serii`
    },
    {
      id: 'kb-ton',
      name: 'Tona Żeliwa',
      desc: 'Przerzuć łącznie 1 000 kg kettlebellem w bezpiecznych pozycjach.',
      icon: '🏋️',
      xpReward: 150,
      unlocked: metrics.totalTonnageKg >= 1000,
      progressText: `${Math.min(Math.round(metrics.totalTonnageKg), 1000)}/1000 kg`
    },
    {
      id: 'mobility-flow',
      name: 'Elastyczna Stal',
      desc: 'Ukończ 15 serii ćwiczeń rozciągających i mobilności.',
      icon: '💨',
      xpReward: 100,
      unlocked: metrics.mobilitySets >= 15,
      progressText: `${Math.min(metrics.mobilitySets, 15)}/15 serii`
    },
    {
      id: 'safe-achilles',
      name: 'Mądry Strateg',
      desc: 'Ukończ 5 treningów z oceną bólu Achillesa 0–1/10.',
      icon: '🩺',
      xpReward: 150,
      unlocked: metrics.painFreeWorkouts >= 5,
      progressText: `${Math.min(metrics.painFreeWorkouts, 5)}/5`
    },
    {
      id: 'workouts-15',
      name: 'Weteran Powrotu',
      desc: 'Ukończ 15 pełnych sesji treningowych.',
      icon: '👑',
      xpReward: 250,
      unlocked: metrics.totalWorkouts >= 15,
      progressText: `${Math.min(metrics.totalWorkouts, 15)}/15`
    }
  ];
  return list;
}

// Misje tygodniowe (odnawiają się co tydzień od poniedziałku)
export function evaluateWeeklyQuests(weekMetrics) {
  return [
    {
      id: 'wq-sessions',
      title: 'Regularność Wojownika',
      desc: 'Ukończ 4 sesje treningowe w tym tygodniu',
      current: weekMetrics.workouts,
      target: 4,
      unit: 'sesji',
      xp: 150,
      stat: 'WIL'
    },
    {
      id: 'wq-leg',
      title: 'Obrona Mięśni Lewej Nogi',
      desc: 'Wykonaj 12 serii ćwiczeń na nogę / biodro',
      current: weekMetrics.rehabLegSets,
      target: 12,
      unit: 'serii',
      xp: 120,
      stat: 'REC'
    },
    {
      id: 'wq-core',
      title: 'Pancerz dla Kręgosłupa',
      desc: 'Wykonaj 12 serii ćwiczeń na Core (brzuch i plecy)',
      current: weekMetrics.coreSets,
      target: 12,
      unit: 'serii',
      xp: 120,
      stat: 'VIT'
    },
    {
      id: 'wq-upper',
      title: 'Kuźnia Siły',
      desc: 'Wykonaj 15 serii na klatkę, plecy lub ramiona',
      current: weekMetrics.upperSets,
      target: 15,
      unit: 'serii',
      xp: 120,
      stat: 'STR'
    },
    {
      id: 'wq-mobility',
      title: 'Zrzucanie Sztywności',
      desc: 'Wykonaj 8 serii mobilności i rozciągania',
      current: weekMetrics.mobilitySets,
      target: 8,
      unit: 'serii',
      xp: 90,
      stat: 'AGI'
    }
  ];
}

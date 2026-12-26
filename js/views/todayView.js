import {
  store,
  ACHILLES_LIGHTS,
  EASE_LEVELS,
  MOTIVATION_SCALE,
  ENERGY_ANIMALS,
  SATISFACTION_SCALE,
  KB_WEIGHT_OPTIONS,
  normalizePl
} from '../store.js';
import {
  CATEGORIES,
  DAY_NAMES,
  LOCATIONS,
  MINI_BAND_OPTIONS,
  POWER_BAND_OPTIONS,
  getBandOption
} from '../data/exercises.js';
import { RPG_STATS } from '../data/rpg.js';
import { getExerciseMuscles } from '../data/muscles.js';
import { sound } from '../audio.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatSec(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}m ${String(r).padStart(2, '0')}s` : `${s}s`;
}

function formatLastPerf(perf) {
  if (!perf) return 'Pierwsze wykonanie — ustawiamy bazę';
  const holdSuffix = perf.holdSec > 0 ? ` • przytrzymanie ${perf.holdSec}s` : '';
  const bandObj = getBandOption(perf.bandUsed);
  const bandSuffix = bandObj ? ` • ${bandObj.emoji} ${bandObj.label}` : '';
  if (perf.type === 'time') {
    const vals = perf.sets.map(s => `${s.durationSec}s`).join(', ');
    return `Ostatnio (${perf.date.slice(5)}): ${vals}${bandSuffix} • przerwa ${perf.restSec}s`;
  }
  const repTxt = s => (s.repsR != null && s.repsL != null && s.repsR !== s.repsL)
    ? `${s.repsR}P/${s.repsL}L`
    : `${s.repsR ?? s.reps}`;
  if (perf.type === 'weight_reps') {
    const vals = perf.sets.map(s => `${repTxt(s)}×${s.weightKg}kg`).join(', ');
    return `Ostatnio (${perf.date.slice(5)}): ${vals} • przerwa ${perf.restSec}s${holdSuffix}`;
  }
  const vals = perf.sets.map(s => repTxt(s)).join(', ');
  return `Ostatnio (${perf.date.slice(5)}): ${vals} powt.${bandSuffix}${holdSuffix} • przerwa ${perf.restSec}s`;
}

export function renderTodayView(container, app) {
  const rpg = store.getRpgSummary();
  const profile = store.state.profile;
  const daysPostOp = store.getDaysSinceSurgery();
  const todayLogs = store.getTodayCompletedLogs();

  // Jeśli jest już sesja albo dziś nic jeszcze nie ukończono, załaduj dzisiejszą sesję
  const hasActiveDraft = Boolean(store.state.activeSession);
  const showCompletedBannerOnly = todayLogs.length > 0 && !hasActiveDraft;
  const session = showCompletedBannerOnly ? null : store.ensureTodaySession();

  let html = '';

  // 1. Kompaktowy pasek bohatera
  html += `
    <div class="hero-mini-bar card">
      <div class="hero-mini-top">
        <div class="hero-mini-id">
          <div class="lvl-badge">LVL ${rpg.levelInfo.level}</div>
          <div>
            <div class="hero-mini-name">${escapeHtml(profile.heroName)} <span class="muted">• ${escapeHtml(rpg.heroTitle.title)}</span></div>
            <div class="hero-mini-sub">Dzień <strong>${daysPostOp}</strong> po szyciu Achillesa (14.11.2026) • Faza ${profile.currentPhase}</div>
          </div>
        </div>
        <div class="hero-mini-right">
          <div class="streak-pill" title="Aktualna seria dni">
            🔥 ${rpg.metrics.currentStreak}
          </div>
          <button type="button" class="btn-settings-ico" data-action="open-settings" title="Ustawienia i Chmura" aria-label="Ustawienia i Chmura">⚙️</button>
        </div>
      </div>
      <div class="xp-bar-wrap">
        <div class="xp-bar-fill" style="width:${Math.round(rpg.levelInfo.progress * 100)}%"></div>
      </div>
      <div class="xp-bar-meta">
        <span>${rpg.totalXp} XP łącznie</span>
        <span>${rpg.levelInfo.xpIntoLevel} / ${rpg.levelInfo.xpNeeded} XP do Lvl ${rpg.levelInfo.level + 1}</span>
      </div>
    </div>
  `;

  // 2. Alert bezpieczeństwa Achillesa (można zwinąć po przeczytaniu)
  if (!profile.rehabBannerDismissed) {
    html += `
      <div class="safety-banner">
        <div class="safety-banner-head">
          <span>🩺 <strong>Zasada bezpieczeństwa — Faza 1 (But NWB)</strong></span>
          <button class="btn-icon-sm" data-action="dismiss-banner" aria-label="Zamknij">✕</button>
        </div>
        <p>
          Przy podejrzeniu ponownego naderwania <strong>nie obciążaj bezpośrednio lewej stopy</strong> i <strong>ZERO rozciągania łydki/Achillesa</strong>.
          W pompkach i desce ciężar przenoś głównie na prawą nogę (podeszwa buta tylko jako lekkie podparcie bez napinania łydki).
          Każdy ból ścięgna to sygnał STOP i konsultacji USG.
        </p>
      </div>
    `;
  }

  // 3. Jeśli dziś trening już ukończony lub oznaczony jako Rest Day (i nie otwarto nowego)
  if (showCompletedBannerOnly) {
    const lastLog = todayLogs[0];
    if (lastLog.isRestDay) {
      html += `
        <div class="card completed-today-card rest-day-card">
          <div class="completed-icon">🛌</div>
          <h2>Dziś: Dzień Odpoczynku</h2>
          <p class="muted">Świadoma regeneracja to część powrotu po szyciu Achillesa. Twoja seria 🔥 <strong>${rpg.metrics.currentStreak} dni</strong> jest zachowana!</p>
          ${lastLog.notes ? `<div class="history-note" style="margin-top:10px; text-align:left">Notatka: „${escapeHtml(lastLog.notes)}”</div>` : ''}
          <div class="btn-row" style="margin-top:16px">
            <button class="btn btn-secondary" data-action="undo-rest-day" data-date="${lastLog.date}">↩️ Cofnij Rest Day (wróć do treningu)</button>
            <button class="btn btn-ghost" data-nav="dashboard">📊 Postęp</button>
          </div>
        </div>
      `;
      container.innerHTML = html;
      bindTodayEvents(container, app, null);
      return;
    }

    const logLight = ACHILLES_LIGHTS[lastLog.achillesLight || (lastLog.achillesPain >= 3 ? 'red' : lastLog.achillesPain >= 1 ? 'orange' : 'green')];
    html += `
      <div class="card completed-today-card">
        <div class="completed-icon">🏆</div>
        <h2>Dzisiejsza misja wykonana!</h2>
        <p class="muted">${escapeHtml(lastLog.title)} • +${lastLog.xpEarned} XP</p>
        <div class="workload-grid" style="margin-top:12px">
          <div class="wl-stat"><span class="wl-val">${lastLog.totalSets}</span><span class="wl-lbl">Serii</span></div>
          <div class="wl-stat"><span class="wl-val">${lastLog.totalReps}</span><span class="wl-lbl">Powt.</span></div>
          <div class="wl-stat"><span class="wl-val">${lastLog.totalTonnageKg} kg</span><span class="wl-lbl">Tonaż KB</span></div>
          <div class="wl-stat"><span class="wl-val">${logLight.emoji} ${logLight.short}</span><span class="wl-lbl">Achilles</span></div>
        </div>
        <div class="btn-row" style="margin-top:16px">
          <button class="btn btn-primary" data-nav="dashboard">✏️ Oceń ćwiczenia / Postęp</button>
          <button class="btn btn-secondary" data-action="start-extra-session">➕ Dodatkowa sesja dziś</button>
        </div>
      </div>
    `;
    container.innerHTML = html;
    bindTodayEvents(container, app, null);
    return;
  }

  // 4. Oblicz Workload na dziś
  const workloadItems = session.items
    .map(it => {
      const ex = store.getExercise(it.exerciseId);
      if (!ex) return null;
      return { exercise: ex, setList: it.sets, restSec: it.restSec };
    })
    .filter(Boolean);

  const wl = store.calculateWorkloadForExerciseList(workloadItems);
  const doneSetsCount = session.items.reduce((acc, it) => acc + it.sets.filter(s => s.done).length, 0);
  const progressPct = wl.totalSets > 0 ? Math.round((doneSetsCount / wl.totalSets) * 100) : 0;
  const loc = LOCATIONS[session.location] || LOCATIONS.salon;
  const existingSessionIds = new Set(session.items.map(i => i.exerciseId));
  const availBonusCount = (session.bonusExercises || [])
    .filter(id => !existingSessionIds.has(id) && store.getExercise(id)?.active)
    .length;
  const reqAccessories = store.getRequiredAccessories(workloadItems.map(w => w.exercise));

  // Karta Workloadu Dnia (zwija się automatycznie po kliknięciu START, by ćwiczenia były od razu u góry)
  const workloadExpanded = !session.started || Boolean(app.uiState.openWorkloadDetails);
  html += `
    <div class="card workload-card ${session.started && !workloadExpanded ? 'workload-compact' : ''}">
      <div class="card-header-row">
        <div>
          <div class="eyebrow">DZISIEJSZY PLAN • ${DAY_NAMES.find(d => d.id === session.sourceDayId)?.full || ''}</div>
          <h2 class="day-title">${escapeHtml(session.title)}</h2>
        </div>
        <div class="btn-row" style="gap:6px; flex-wrap:nowrap">
          ${session.started ? `
            <button class="btn btn-ghost btn-xs" data-action="toggle-workload-details">${workloadExpanded ? '▴ Zwiń' : '▾ Szczegóły'}</button>
          ` : `
            <button class="btn btn-ghost btn-sm" data-action="pick-day-plan">Zmień dzień</button>
          `}
        </div>
      </div>

      ${workloadExpanded ? `
        <div class="location-banner loc-${loc.id}">
          <div class="loc-banner-title">${loc.icon} Miejsce: <strong>${loc.name}</strong></div>
          <div class="acc-strip">
            <span class="acc-label">🧰 Akcesoria:</span>
            ${reqAccessories.map(a => `<span class="acc-pill">${escapeHtml(a)}</span>`).join('')}
          </div>
        </div>

        <div class="workload-badge-row">
          <span class="intensity-pill" style="border-color:${wl.intensityColor}; color:${wl.intensityColor}">
            ● ${wl.intensityLabel} (${wl.workloadScore}/100)
          </span>
          <span class="xp-pill">+${wl.estimatedXp} XP</span>
        </div>

        <div class="workload-grid">
          <div class="wl-stat">
            <span class="wl-val">${doneSetsCount}/${wl.totalSets}</span>
            <span class="wl-lbl">Serii</span>
          </div>
          <div class="wl-stat">
            <span class="wl-val">~${wl.estimatedMinutes}m</span>
            <span class="wl-lbl">Czas (z przerw.)</span>
          </div>
          <div class="wl-stat">
            <span class="wl-val">${wl.totalReps}</span>
            <span class="wl-lbl">Powtórzeń</span>
          </div>
          <div class="wl-stat">
            <span class="wl-val">${wl.totalTonnageKg > 0 ? wl.totalTonnageKg + ' kg' : formatSec(wl.totalTimeSec)}</span>
            <span class="wl-lbl">${wl.totalTonnageKg > 0 ? 'Tonaż KB' : 'Izometria'}</span>
          </div>
        </div>

        <div class="cat-pills">
          ${Object.entries(wl.categorySets)
            .filter(([, cnt]) => cnt > 0)
            .map(([catId, cnt]) => {
              const c = CATEGORIES[catId];
              return `<span class="cat-pill" style="--cat-c:${c.color}">${c.short}: ${cnt} ser.</span>`;
            }).join('')}
        </div>
      ` : ''}

      <div class="session-progress-wrap">
        <div class="session-progress-bar" style="width:${progressPct}%"></div>
      </div>

      ${session.items.length > 0 ? (
        session.started ? `
          <div class="session-active-strip">
            <span>🟢 <strong>${doneSetsCount}/${wl.totalSets} serii</strong> (${progressPct}%) • ${loc.icon} ${loc.name}${profile.keepScreenAwake !== false ? ' • 💡' : ''}</span>
            <span class="session-mood-chips">
              ${session.preMotivation != null ? `<span>${MOTIVATION_SCALE[session.preMotivation]?.emoji || ''} ${session.preMotivation}/5</span>` : ''}
              ${session.preEnergy != null ? `<span>${ENERGY_ANIMALS[session.preEnergy]?.emoji || ''}</span>` : ''}
            </span>
          </div>
          ${workloadExpanded ? `
            <div class="btn-row" style="margin-top:10px">
              <button class="btn btn-ghost btn-xs" data-action="pick-day-plan">📅 Zmień dzień</button>
              <button class="btn btn-ghost btn-xs" data-action="mark-rest-day">🛌 Zamień na Rest Day</button>
            </div>
          ` : ''}
        ` : `
          <button class="btn btn-start-cycle btn-lg btn-block" style="margin-top:14px" data-action="start-session">
            ▶ START TRENINGU (Check-in & start czasu)
          </button>
          <button class="btn btn-ghost btn-sm btn-block" style="margin-top:8px" data-action="mark-rest-day">
            🛌 Zamień dziś na Rest Day (dzień odpoczynku)
          </button>
        `
      ) : ''}
    </div>
  `;

  // 5. Dzień wolny / pusta lista
  if (session.items.length === 0) {
    html += `
      <div class="card empty-state">
        <div class="empty-icon">🌿</div>
        <h3>Dzień Regeneracji</h3>
        <p class="muted">Ścięgno i mięśnie rosną podczas odpoczynku. Jeśli jednak czujesz energię, możesz dodać lekką mobilność lub załadować inny dzień planu.</p>
        <div class="btn-row" style="margin-top:14px">
          <button class="btn btn-primary" data-action="add-today-exercise">➕ Dodaj ćwiczenie na dziś</button>
          <button class="btn btn-secondary" data-action="pick-day-plan">📅 Wczytaj inny dzień</button>
        </div>
      </div>
    `;
  } else {
    // 6. Lista kart ćwiczeń na dziś
    html += `<div class="exercise-run-list">`;
    session.items.forEach((item, idx) => {
      const ex = store.getExercise(item.exerciseId);
      if (!ex) return;
      const cat = CATEGORIES[ex.category] || CATEGORIES.core;
      const stat = RPG_STATS[cat.stat] || RPG_STATS.STR;
      const lastPerf = store.getLastPerformance(ex.id);
      const allDone = item.sets.length > 0 && item.sets.every(s => s.done);
      const restChanged = item.restSec !== ex.defaultRestSec;
      const showRestPrompt = restChanged && !item.restPromptDismissed;
      const hasHold = ex.type !== 'time' && ((item.holdSec || 0) > 0 || (ex.defaultHoldSec || 0) > 0);
      const curHoldSec = item.holdSec ?? ex.defaultHoldSec ?? 0;
      const holdChanged = hasHold && curHoldSec !== (ex.defaultHoldSec || 0);
      const showHoldPrompt = holdChanged && !item.holdPromptDismissed;
      const dur = store.estimateExerciseDuration(ex, item.sets, item.restSec);
      const durMin = Math.max(1, Math.round(dur.totalSec / 60));
      const isWarmup = idx < 2 && ex.category === 'mobility';
      const isCooldown = idx >= session.items.length - 2 && idx >= 2 && ex.category === 'mobility';

      const doneExSets = item.sets.filter(s => s.done).length;
      const isInfoOpen = Boolean(app.uiState.openInfo?.has(ex.id));
      const isGearOpen = Boolean(app.uiState.openGear?.has(ex.id));
      const isFeedbackOpen = Boolean(app.uiState.openFeedback?.has(ex.id));
      const hasMiniBand = (ex.equipment || []).includes('mini_band');
      const hasPowerBand = (ex.equipment || []).includes('power_band') || (ex.equipment || []).includes('band');
      const hasBandGear = hasMiniBand || hasPowerBand;
      const hasKbGear = ex.type === 'weight_reps';
      const curBandId = item.bandUsed || ex.defaultBand || 'none';
      const curBandObj = getBandOption(curBandId);
      const curKbKg = item.sets.length ? (Number(item.sets[0].weightKg) === 10 ? 12 : Number(item.sets[0].weightKg)) : 8;
      const gearChipLabel = hasKbGear
        ? `🏋️ ${curKbKg === 8 ? '8 kg (góra)' : curKbKg + ' kg'}`
        : (curBandObj ? `${curBandObj.emoji} ${curBandObj.short}` : (hasMiniBand ? '🔴 Wybierz 4FIZJO' : '🟡 Wybierz KUDDA'));

      const curLight = ACHILLES_LIGHTS[item.achillesLight || 'green'] || ACHILLES_LIGHTS.green;
      const curEase = item.ease ? EASE_LEVELS[item.ease] : null;
      const fbSummaryParts = [`${curLight.emoji} ${curLight.short}`];
      if (curEase) fbSummaryParts.push(`${curEase.emoji} ${curEase.label}`);
      if (item.note) fbSummaryParts.push('📝');

      html += `
        <div class="card ex-run-card ${allDone ? 'is-completed' : ''}" data-ex-id="${ex.id}" style="--cat-c:${cat.color}">
          <div class="ex-run-head ex-run-head-compact">
            <div class="ex-run-title-block">
              <div class="ex-meta-tags">
                <span class="tag-idx">#${idx + 1}</span>
                <span class="tag-cat">${doneExSets}/${item.sets.length} ser. • ~${durMin}m</span>
                ${item.isBonus ? '<span class="tag-bonus">⭐ Bonus</span>' : ''}
                ${isWarmup && !item.isBonus ? '<span class="tag-warmup">🔥 Rozgrzewka</span>' : ''}
                ${isCooldown && !item.isBonus ? '<span class="tag-cooldown">🌿 Wyciszenie</span>' : ''}
              </div>
              <h3 class="ex-run-name ex-name-link" data-action="open-guide" data-ex-id="${ex.id}">${escapeHtml(ex.name)}</h3>
            </div>
            <div class="ex-run-head-actions">
              <button class="btn-guide-pill" data-action="open-guide" data-ex-id="${ex.id}" title="Otwórz pełny opis i film">📖 Opis</button>
              <button class="btn-icon-sm" data-action="remove-today-ex" data-ex-id="${ex.id}" title="Usuń z dziś">✕</button>
            </div>
          </div>

          <!-- Kompaktowy pasek narzędziowy: wszystko poza seriami schowane pod 1-klikowymi przełącznikami -->
          <div class="ex-compact-bar">
            <button type="button" class="compact-toggle-pill ${isInfoOpen ? 'active' : ''}" data-action="toggle-ex-info" data-ex-id="${ex.id}">
              ℹ️ Info &amp; Przerwa ${formatSec(item.restSec)} ${isInfoOpen ? '▴' : '▾'}
            </button>
            <button type="button" class="compact-toggle-pill chip-accent-soft" data-action="start-rest-now" data-ex-id="${ex.id}" title="Uruchom stoper przerwy">
              ▶ ${formatSec(item.restSec)}
            </button>
            ${hasHold && curHoldSec > 0 ? `
              <button type="button" class="compact-toggle-pill chip-pacer-soft" data-action="start-pacer-next" data-ex-id="${ex.id}" title="Start serii z pikaczem">
                ▶ Pikacz ${curHoldSec}s
              </button>
            ` : ''}
            ${(hasBandGear || hasKbGear) ? `
              <button type="button" class="compact-toggle-pill ${isGearOpen ? 'active' : ''}" data-action="toggle-ex-gear" data-ex-id="${ex.id}">
                ${escapeHtml(gearChipLabel)} ${isGearOpen ? '▴' : '▾'}
              </button>
            ` : ''}
          </div>

          <!-- Chowana sekcja górna: Wskazówki, mięśnie, historia, edycja przerwy i przytrzymania -->
          ${isInfoOpen ? `
            <div class="ex-collapsible-drawer">
              <div class="ex-last-perf">${escapeHtml(formatLastPerf(lastPerf))}</div>
              <div class="ex-feel-mini">🧬 <strong>Czujesz:</strong> ${escapeHtml(getExerciseMuscles(ex).feel)}</div>
              ${ex.recommendedResistance ? `<div class="ex-resist-mini">🎯 ${escapeHtml(ex.recommendedResistance)}</div>` : ''}

              <div class="rest-control-bar" style="margin-top:8px">
                <div class="rest-control-left">
                  <span class="rest-label">⏱ Przerwa:</span>
                  <strong class="rest-val ${restChanged ? 'changed' : ''}">${formatSec(item.restSec)}</strong>
                  ${restChanged ? `<span class="rest-orig">(domyślna: ${formatSec(ex.defaultRestSec)})</span>` : ''}
                </div>
                <div class="rest-control-btns">
                  <button class="chip-btn" data-action="adj-rest" data-ex-id="${ex.id}" data-delta="-15">−15s</button>
                  <button class="chip-btn" data-action="adj-rest" data-ex-id="${ex.id}" data-delta="15">+15s</button>
                  <button class="chip-btn" data-action="edit-rest" data-ex-id="${ex.id}">Edytuj</button>
                </div>
              </div>

              ${hasHold ? `
                <div class="rest-control-bar hold-control-bar">
                  <div class="rest-control-left">
                    <span class="rest-label">⏳ Przytrzymanie:</span>
                    <strong class="rest-val ${holdChanged ? 'changed' : ''}">${curHoldSec}s</strong>
                    ${holdChanged ? `<span class="rest-orig">(domyślnie: ${ex.defaultHoldSec}s)</span>` : ''}
                  </div>
                  <div class="rest-control-btns">
                    <button class="chip-btn" data-action="adj-hold" data-ex-id="${ex.id}" data-delta="-1">−1s</button>
                    <button class="chip-btn" data-action="adj-hold" data-ex-id="${ex.id}" data-delta="1">+1s</button>
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}

          ${showRestPrompt ? `
            <div class="permanent-prompt-box">
              <div class="permanent-prompt-text">
                ⚡ Zmieniono przerwę <strong>${formatSec(ex.defaultRestSec)} → ${formatSec(item.restSec)}</strong>. Zmienić na stałe do kolejnych treningów?
              </div>
              <div class="permanent-prompt-actions">
                <button class="btn btn-xs btn-ghost" data-action="rest-only-today" data-ex-id="${ex.id}">Tylko na dziś</button>
                <button class="btn btn-xs btn-primary" data-action="rest-save-perm" data-ex-id="${ex.id}">Zmień na stałe</button>
              </div>
            </div>
          ` : ''}

          ${showHoldPrompt ? `
            <div class="permanent-prompt-box">
              <div class="permanent-prompt-text">
                ⚡ Zmieniono przytrzymanie <strong>${ex.defaultHoldSec}s → ${curHoldSec}s</strong>. Zapisać na stałe?
              </div>
              <div class="permanent-prompt-actions">
                <button class="btn btn-xs btn-ghost" data-action="hold-only-today" data-ex-id="${ex.id}">Tylko na dziś</button>
                <button class="btn btn-xs btn-primary" data-action="hold-save-perm" data-ex-id="${ex.id}">Zmień na stałe</button>
              </div>
            </div>
          ` : ''}

          <!-- Chowany wybór gumy / kettlebella -->
          ${isGearOpen ? `
            <div class="ex-collapsible-drawer">
              ${hasMiniBand ? `
                <div class="kb-quick-bar" style="margin-top:0">
                  <span class="fb-lbl">🔴 Guma 4FIZJO Mini (60 cm):</span>
                  <div class="fb-pills">
                    ${MINI_BAND_OPTIONS.map(opt => {
                      const activeB = curBandId === opt.id;
                      return `<button type="button" class="fb-pill ${activeB ? 'active' : ''}" data-action="set-band" data-ex-id="${ex.id}" data-band="${opt.id}">${opt.emoji} ${opt.short}</button>`;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
              ${hasPowerBand ? `
                <div class="kb-quick-bar" style="margin-top:${hasMiniBand ? '8px' : '0'}">
                  <span class="fb-lbl">🟡 Guma KUDDA Power Band (208 cm):</span>
                  <div class="fb-pills">
                    ${POWER_BAND_OPTIONS.map(opt => {
                      const activeB = curBandId === opt.id;
                      return `<button type="button" class="fb-pill ${activeB ? 'active' : ''}" data-action="set-band" data-ex-id="${ex.id}" data-band="${opt.id}">${opt.emoji} ${opt.short}</button>`;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
              ${hasKbGear ? `
                <div class="kb-quick-bar" style="margin-top:0">
                  <span class="fb-lbl">🏋️ Kettlebell (dla wszystkich serii):</span>
                  <div class="fb-pills">
                    ${KB_WEIGHT_OPTIONS.map(opt => {
                      const activeW = item.sets.length && item.sets.every(s => (Number(s.weightKg) === 10 ? 12 : Number(s.weightKg)) === opt.kg);
                      return `<button type="button" class="fb-pill ${activeW ? 'active' : ''}" data-action="set-all-kb" data-ex-id="${ex.id}" data-kg="${opt.kg}">${opt.kg === 8 ? '8 kg (góra)' : opt.kg + ' kg'}</button>`;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Serie — ZAWSZE od razu widoczne bez przewijania -->
          <div class="sets-table">
            <div class="sets-header">
              <span>Seria</span>
              ${ex.type === 'weight_reps' ? '<span>Kettlebell</span>' : ''}
              <span>${ex.type === 'time' ? 'Czas (sek.)' : (ex.bilateralReps ? 'Prawa / Lewa' : escapeHtml(ex.unitNote || 'Powtórzenia'))}</span>
              <span>Gotowe</span>
            </div>
            ${item.sets.map((s, sIdx) => {
              const cleanKg = Number(s.weightKg) === 10 ? 12 : Number(s.weightKg);
              const valR = s.repsR ?? s.reps;
              const valL = s.repsL ?? s.reps;
              return `
              <div class="set-row ${s.done ? 'done' : ''}">
                <span class="set-num">${sIdx + 1}</span>
                ${ex.type === 'weight_reps' ? `
                  <select class="kb-select" data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="weightKg">
                    ${KB_WEIGHT_OPTIONS.map(opt => `<option value="${opt.kg}" ${cleanKg === opt.kg ? 'selected' : ''}>${opt.kg === 8 ? '8kg (góra)' : opt.kg + ' kg'}</option>`).join('')}
                  </select>
                ` : ''}

                ${ex.type === 'time' ? `
                  <div class="time-set-cell">
                    <div class="num-stepper">
                      <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="durationSec" data-delta="-5">−</button>
                      <input type="number" inputmode="numeric" class="set-input" value="${s.durationSec}" min="5" max="600"
                        data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="durationSec">
                      <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="durationSec" data-delta="5">+</button>
                    </div>
                    <button class="btn-timer-mini" data-action="start-work-timer" data-ex-id="${ex.id}" data-set="${sIdx}" data-sec="${s.durationSec}" title="Odlicz czas serii">⏱</button>
                  </div>
                ` : ex.bilateralReps ? `
                  <div class="bilateral-reps-cell">
                    <label class="pl-box" title="Prawa strona">
                      <span class="pl-tag pl-r">P</span>
                      <input type="number" inputmode="numeric" class="pl-input" value="${valR}" min="0" max="200"
                        data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="repsR">
                    </label>
                    <label class="pl-box" title="Lewa strona">
                      <span class="pl-tag pl-l">L</span>
                      <input type="number" inputmode="numeric" class="pl-input" value="${valL}" min="0" max="200"
                        data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="repsL">
                    </label>
                    ${hasHold && curHoldSec > 0 ? `<button class="btn-timer-mini" data-action="start-pacer-timer" data-ex-id="${ex.id}" data-set="${sIdx}" title="Pikacz: ${curHoldSec}s przytrzymania">⏱</button>` : ''}
                  </div>
                ` : `
                  <div class="time-set-cell">
                    <div class="num-stepper">
                      <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="reps" data-delta="-1">−</button>
                      <input type="number" inputmode="numeric" class="set-input" value="${s.reps}" min="0" max="200"
                        data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="reps">
                      <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="reps" data-delta="1">+</button>
                    </div>
                    ${hasHold && curHoldSec > 0 ? `<button class="btn-timer-mini" data-action="start-pacer-timer" data-ex-id="${ex.id}" data-set="${sIdx}" title="Pikacz: odlicza powtórzenia i ${curHoldSec}s przytrzymania">⏱</button>` : ''}
                  </div>
                `}

                <button class="btn-check-set ${s.done ? 'checked' : ''}"
                  data-action="toggle-set-done" data-ex-id="${ex.id}" data-set="${sIdx}">
                  ${s.done ? '✓' : ''}
                </button>
              </div>
            `}).join('')}
          </div>

          <div class="ex-run-foot">
            <div class="ex-run-foot-left">
              <button class="btn-link" data-action="add-set" data-ex-id="${ex.id}">+ Seria</button>
              ${item.sets.length > 1 ? `<button class="btn-link danger" data-action="remove-set" data-ex-id="${ex.id}">− Seria</button>` : ''}
            </div>
            <button type="button" class="compact-toggle-pill ${isFeedbackOpen ? 'active' : ''} ${(item.achillesLight && item.achillesLight !== 'green') ? 'light-' + item.achillesLight : ''}"
              data-action="toggle-ex-feedback" data-ex-id="${ex.id}">
              ${fbSummaryParts.join(' • ')} • Ocena ${isFeedbackOpen ? '▴' : '▾'}
            </button>
          </div>

          <!-- Chowana ocena ćwiczenia: Łatwość + Światełka Achillesa + Uwaga -->
          ${isFeedbackOpen ? `
            <div class="ex-feedback-box">
              <div class="fb-row">
                <span class="fb-lbl">Łatwość:</span>
                <div class="fb-pills">
                  ${Object.values(EASE_LEVELS).map(lv => `
                    <button type="button" class="fb-pill ${item.ease === lv.id ? 'active' : ''}"
                      data-action="set-ease" data-ex-id="${ex.id}" data-ease="${lv.id}">${lv.emoji} ${lv.label}</button>
                  `).join('')}
                </div>
              </div>

              <div class="fb-row" style="margin-top:8px">
                <span class="fb-lbl">Achilles:</span>
                <div class="fb-pills">
                  ${Object.values(ACHILLES_LIGHTS).map(lt => `
                    <button type="button" class="fb-pill light-${lt.id} ${(item.achillesLight || 'green') === lt.id ? 'active' : ''}"
                      data-action="set-light" data-ex-id="${ex.id}" data-light="${lt.id}">${lt.emoji} ${lt.short}</button>
                  `).join('')}
                </div>
              </div>

              <div style="margin-top:8px">
                <input type="text" class="text-input ex-note-input" data-action="input-ex-note" data-ex-id="${ex.id}"
                  value="${escapeHtml(item.note || '')}"
                  placeholder="Uwaga do ćwiczenia (np. ból barku, nacisk w bucie, guma)..." />
              </div>
            </div>
          ` : ''}
        </div>
      `;
    });
    html += `</div>`;

    // 7. Przyciski dolne (Dodaj ćwiczenia z kontrolowanej puli + Zakończ trening)
    html += `
      <div class="today-bottom-actions">
        <button class="btn btn-secondary btn-block" data-action="add-today-exercise">
          ➕ Dodaj ćwiczenia${availBonusCount > 0 ? ` (${availBonusCount} polecane na dziś • +25 XP)` : ''}
        </button>
        <button class="btn btn-primary btn-lg btn-block" data-action="finish-workout" ${doneSetsCount === 0 ? 'disabled' : ''}>
          ⚔️ Zakończ trening (${doneSetsCount}/${wl.totalSets} serii)
        </button>
      </div>
    `;
  }

  container.innerHTML = html;
  bindTodayEvents(container, app, session);
}

function bindTodayEvents(container, app, session) {
  container.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => app.navigate(btn.dataset.nav));
  });

  container.onclick = e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    sound.unlock();
    const action = el.dataset.action;
    const exId = el.dataset.exId;

    if (action === 'dismiss-banner') {
      store.updateProfile({ rehabBannerDismissed: true });
      return;
    }

    if (action === 'open-settings') {
      app.openSettings('Wróć do Dziś');
      return;
    }

    if (action === 'start-extra-session') {
      store.ensureTodaySession(new Date().getDay());
      return;
    }

    if (action === 'start-session') {
      openStartSessionModal(app);
      return;
    }

    if (action === 'mark-rest-day') {
      openRestDayModal(app);
      return;
    }

    if (action === 'undo-rest-day') {
      const dateStr = el.dataset.date;
      store.removeRestDay(dateStr);
      app.toast('Cofnięto Rest Day — wracamy do planu na dziś!');
      return;
    }

    if (action === 'toggle-workload-details') {
      app.uiState.openWorkloadDetails = !app.uiState.openWorkloadDetails;
      app.render();
      return;
    }

    if (action === 'toggle-ex-info') {
      if (!app.uiState.openInfo) app.uiState.openInfo = new Set();
      if (app.uiState.openInfo.has(exId)) app.uiState.openInfo.delete(exId);
      else app.uiState.openInfo.add(exId);
      app.render();
      return;
    }

    if (action === 'toggle-ex-gear') {
      if (!app.uiState.openGear) app.uiState.openGear = new Set();
      if (app.uiState.openGear.has(exId)) app.uiState.openGear.delete(exId);
      else app.uiState.openGear.add(exId);
      app.render();
      return;
    }

    if (action === 'toggle-ex-feedback') {
      if (!app.uiState.openFeedback) app.uiState.openFeedback = new Set();
      if (app.uiState.openFeedback.has(exId)) app.uiState.openFeedback.delete(exId);
      else app.uiState.openFeedback.add(exId);
      app.render();
      return;
    }

    if (action === 'open-guide') {
      app.openExerciseDetail(exId, 'Wróć do treningu');
      return;
    }

    if (action === 'remove-today-ex') {
      store.removeExerciseFromTodaySession(exId);
      return;
    }

    if (action === 'adj-rest') {
      const delta = Number(el.dataset.delta);
      const item = session?.items.find(i => i.exerciseId === exId);
      if (item) store.updateSessionRest(exId, item.restSec + delta);
      return;
    }

    if (action === 'edit-rest') {
      const item = session?.items.find(i => i.exerciseId === exId);
      const ex = store.getExercise(exId);
      if (!item || !ex) return;
      openEditRestModal(app, ex, item.restSec);
      return;
    }

    if (action === 'rest-only-today') {
      store.dismissRestPromptForToday(exId);
      app.toast('Zmieniona przerwa obowiązuje tylko na dziś.');
      return;
    }

    if (action === 'rest-save-perm') {
      const item = session?.items.find(i => i.exerciseId === exId);
      if (item) {
        store.saveRestPermanently(exId, item.restSec);
        app.toast(`Zapisano przerwę ${formatSec(item.restSec)} na stałe!`);
      }
      return;
    }

    if (action === 'adj-hold') {
      const delta = Number(el.dataset.delta);
      const item = session?.items.find(i => i.exerciseId === exId);
      const ex = store.getExercise(exId);
      if (item) {
        const cur = item.holdSec ?? ex?.defaultHoldSec ?? 0;
        store.updateSessionHold(exId, cur + delta);
      }
      return;
    }

    if (action === 'hold-only-today') {
      store.dismissHoldPromptForToday(exId);
      app.toast('Czas przytrzymania zmieniony tylko na dziś.');
      return;
    }

    if (action === 'hold-save-perm') {
      const item = session?.items.find(i => i.exerciseId === exId);
      if (item) {
        store.saveHoldPermanently(exId, item.holdSec);
        app.toast(`Zapisano przytrzymanie ${item.holdSec}s na stałe!`);
      }
      return;
    }

    if (action === 'start-pacer-timer') {
      const setIdx = Number(el.dataset.set);
      app.startGuidedRepSet(exId, setIdx, 1);
      return;
    }

    if (action === 'start-pacer-next') {
      const item = session?.items.find(i => i.exerciseId === exId);
      if (!item || !item.sets.length) return;
      const nextIdx = item.sets.findIndex(s => !s.done);
      app.startGuidedRepSet(exId, nextIdx === -1 ? 0 : nextIdx, 1);
      return;
    }

    if (action === 'start-rest-now') {
      const item = session?.items.find(i => i.exerciseId === exId);
      const ex = store.getExercise(exId);
      if (item && ex) {
        app.startTimer({
          mode: 'rest',
          label: `Przerwa: ${ex.name}`,
          seconds: item.restSec,
          exerciseId: ex.id
        });
      }
      return;
    }

    if (action === 'start-work-timer') {
      const setIdx = Number(el.dataset.set);
      app.startTimedExerciseSet(exId, setIdx);
      return;
    }

    if (action === 'step-set') {
      const setIdx = Number(el.dataset.set);
      const field = el.dataset.field;
      const delta = Number(el.dataset.delta);
      const item = session?.items.find(i => i.exerciseId === exId);
      if (!item || !item.sets[setIdx]) return;
      const cur = Number(item.sets[setIdx][field]) || 0;
      const next = Math.max(field === 'durationSec' ? 5 : 0, cur + delta);
      store.updateSessionSet(exId, setIdx, { [field]: next });
      return;
    }

    if (action === 'toggle-set-done') {
      const setIdx = Number(el.dataset.set);
      const item = session?.items.find(i => i.exerciseId === exId);
      const ex = store.getExercise(exId);
      if (!item || !ex || !item.sets[setIdx]) return;
      const nowDone = !item.sets[setIdx].done;
      store.updateSessionSet(exId, setIdx, { done: nowDone });
      if (nowDone) {
        sound.playSetDone();
        const remainingSets = item.sets.some((s, i) => i !== setIdx && !s.done);
        if (remainingSets) {
          app.startTimer({
            mode: 'rest',
            label: `Przerwa: ${ex.name}`,
            seconds: item.restSec,
            exerciseId: ex.id
          });
        } else {
          app.toast(`✓ ${ex.name} ukończone!`);
        }
      }
      return;
    }

    if (action === 'add-set') {
      store.addSetToSessionExercise(exId);
      return;
    }

    if (action === 'remove-set') {
      store.removeSetFromSessionExercise(exId);
      return;
    }

    if (action === 'set-all-kb') {
      const kg = Number(el.dataset.kg) || 8;
      const item = session?.items.find(i => i.exerciseId === exId);
      if (item) {
        item.sets.forEach((_, idx) => store.updateSessionSet(exId, idx, { weightKg: kg }));
      }
      return;
    }

    if (action === 'set-band') {
      const bandId = el.dataset.band || 'none';
      store.updateSessionExerciseFeedback(exId, { bandUsed: bandId });
      return;
    }

    if (action === 'set-ease') {
      const item = session?.items.find(i => i.exerciseId === exId);
      const val = el.dataset.ease;
      store.updateSessionExerciseFeedback(exId, { ease: item?.ease === val ? null : val });
      return;
    }

    if (action === 'set-light') {
      const val = el.dataset.light;
      store.updateSessionExerciseFeedback(exId, { achillesLight: val });
      if (val !== 'green') {
        if (!app.uiState.openNotes) app.uiState.openNotes = new Set();
        app.uiState.openNotes.add(exId);
      }
      return;
    }

    if (action === 'toggle-ex-note') {
      if (!app.uiState.openNotes) app.uiState.openNotes = new Set();
      if (app.uiState.openNotes.has(exId)) app.uiState.openNotes.delete(exId);
      else app.uiState.openNotes.add(exId);
      app.render();
      return;
    }

    if (action === 'add-today-exercise') {
      openAddExerciseToTodayModal(app, session);
      return;
    }

    if (action === 'pick-day-plan') {
      openPickDayPlanModal(app);
      return;
    }

    if (action === 'finish-workout') {
      openFinishWorkoutModal(app);
      return;
    }
  };

  // Bezpośrednia edycja liczb i wyborów KB w polach input/select oraz uwag per ćwiczenie
  container.querySelectorAll('[data-action="input-set"]').forEach(inp => {
    inp.addEventListener('change', () => {
      const exId = inp.dataset.exId;
      const setIdx = Number(inp.dataset.set);
      const field = inp.dataset.field;
      const val = Math.max(0, Number(inp.value) || 0);
      store.updateSessionSet(exId, setIdx, { [field]: val });
    });
  });

  container.querySelectorAll('input[data-action="input-ex-note"]').forEach(inp => {
    inp.addEventListener('change', () => {
      store.updateSessionExerciseFeedback(inp.dataset.exId, { note: inp.value });
    });
  });
}

// Modal: precyzyjna edycja czasu przerwy dla konkretnego ćwiczenia + wybór "Tylko dziś / Na stałe"
function openEditRestModal(app, ex, currentRestSec) {
  const presets = [20, 30, 45, 60, 75, 90, 120, 150];
  app.openModal({
    title: `Przerwa — ${ex.name}`,
    bodyHtml: `
      <p class="muted" style="margin-bottom:12px">Domyślna przerwa tego ćwiczenia: <strong>${formatSec(ex.defaultRestSec)}</strong>.</p>
      <div class="preset-chips">
        ${presets.map(p => `
          <button type="button" class="preset-chip ${p === currentRestSec ? 'active' : ''}" data-preset="${p}">${formatSec(p)}</button>
        `).join('')}
      </div>
      <label class="field-label" style="margin-top:14px">Własny czas przerwy (sekundy)</label>
      <input type="number" inputmode="numeric" id="modalRestInput" class="text-input" value="${currentRestSec}" min="5" max="600" />
      <div class="modal-actions-col" style="margin-top:16px">
        <button class="btn btn-primary btn-block" id="btnRestPerm">💾 Zmień na stałe (do kolejnych treningów)</button>
        <button class="btn btn-secondary btn-block" id="btnRestToday">📅 Ustaw tylko na dziś</button>
      </div>
    `,
    onBind(modalEl, close) {
      const input = modalEl.querySelector('#modalRestInput');
      modalEl.querySelectorAll('[data-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          input.value = btn.dataset.preset;
          modalEl.querySelectorAll('[data-preset]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
      modalEl.querySelector('#btnRestToday').addEventListener('click', () => {
        const val = Math.max(5, Number(input.value) || 60);
        store.updateSessionRest(ex.id, val);
        store.dismissRestPromptForToday(ex.id);
        close();
        app.toast(`Ustawiono ${formatSec(val)} tylko na dziś.`);
      });
      modalEl.querySelector('#btnRestPerm').addEventListener('click', () => {
        const val = Math.max(5, Number(input.value) || 60);
        store.saveRestPermanently(ex.id, val);
        close();
        app.toast(`Zapisano ${formatSec(val)} jako domyślną przerwę!`);
      });
    }
  });
}

// Modal: kontrolowana pula ćwiczeń bonusowych dopasowana do dzisiejszego miejsca (Gabinet / Salon) + opcjonalnie pełna baza
function openAddExerciseToTodayModal(app, session) {
  const existingIds = new Set((session?.items || []).map(i => i.exerciseId));
  const loc = LOCATIONS[session?.location] || LOCATIONS.salon;
  const bonusIds = (session?.bonusExercises || []).filter(id => !existingIds.has(id));
  const bonusList = bonusIds
    .map(id => store.getExercise(id))
    .filter(ex => ex && ex.active);
  const bonusSet = new Set(bonusList.map(e => e.id));

  const otherActive = store.getActiveExercises().filter(e => !existingIds.has(e.id) && !bonusSet.has(e.id));
  const catOrder = ['upper_push', 'upper_pull', 'core', 'rehab_leg', 'mobility'];

  const renderBonusCards = bonusList.map(ex => {
    const cat = CATEGORIES[ex.category] || CATEGORIES.core;
    const dur = store.estimateExerciseDuration(ex);
    const durMin = Math.max(1, Math.round(dur.totalSec / 60));
    return `
      <button type="button" class="picker-item picker-bonus-item" data-pick-ex="${ex.id}" data-is-bonus="1">
        <div style="flex:1; min-width:0">
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:3px">
            <span class="tag-bonus">⭐ Bonus +25 XP</span>
            <span class="tag-cat" style="color:${cat.color}">${cat.short}</span>
            <span class="tag-idx">+~${durMin} min</span>
          </div>
          <div class="picker-name">${escapeHtml(ex.name)}</div>
          <div class="picker-sub">${ex.defaultSets} ser.${ex.type === 'weight_reps' ? ` • ${ex.defaultWeightKg}kg` : ''} • przerwa ${ex.defaultRestSec}s</div>
          ${ex.recommendedResistance ? `<div class="picker-resist">🎯 ${escapeHtml(ex.recommendedResistance)}</div>` : ''}
        </div>
        <span class="picker-plus">+</span>
      </button>
    `;
  }).join('');

  const groupedOtherHtml = catOrder.map(catId => {
    const items = otherActive.filter(e => e.category === catId);
    if (items.length === 0) return '';
    const cat = CATEGORIES[catId];
    return `
      <div class="picker-group" data-group="${catId}">
        <div class="picker-group-head" style="color:${cat.color}">${cat.label} (${items.length})</div>
        ${items.map(ex => `
          <button type="button" class="picker-item" data-pick-ex="${ex.id}" data-is-bonus="0" data-search="${escapeHtml(normalizePl(ex.name + ' ' + (ex.aliases || '') + ' ' + cat.label))}">
            <div>
              <div class="picker-name">${escapeHtml(ex.name)}</div>
              <div class="picker-sub">${ex.defaultSets} ser.${ex.type === 'weight_reps' ? ` • ${ex.defaultWeightKg}kg` : ''} • przerwa ${ex.defaultRestSec}s</div>
            </div>
            <span class="picker-plus">+</span>
          </button>
        `).join('')}
      </div>
    `;
  }).join('');

  app.openModal({
    title: `➕ Dodaj ćwiczenia — ${loc.icon} ${loc.name}`,
    bodyHtml: `
      <div class="bonus-intro-box">
        <strong>Masz dziś więcej czasu i energii?</strong> Poniżej masz <strong>kontrolowaną pulę</strong> dopasowaną do pokoju <strong>${loc.name}</strong> (bez noszenia sprzętu!). Za każdy ukończony bonus wpada <strong>+25 XP (WIL)</strong>, a po treningu widzę, co wykorzystałeś, żeby dopasować kolejny dzień.
      </div>

      <div class="picker-list" style="margin-top:10px">
        ${bonusList.length > 0
          ? renderBonusCards
          : '<p class="muted" style="text-align:center; padding:10px 0">Wszystkie zaplanowane bonusy na dziś zostały już dodane! 🔥</p>'}
      </div>

      ${otherActive.length > 0 ? `
        <div style="margin-top:14px; border-top:1px solid var(--border); padding-top:12px">
          <button type="button" class="btn btn-ghost btn-sm btn-block" id="btnToggleAllActive">
            🔍 Inne ćwiczenie z pełnej bazy (${otherActive.length})
          </button>
          <div id="allActiveWrap" style="display:none; margin-top:10px">
            <input type="search" id="todayExSearch" class="text-input" placeholder="Szukaj np. kobra, sfinks, pompki..." style="margin-bottom:10px" />
            <div class="picker-list" id="todayExPickerList">${groupedOtherHtml}</div>
          </div>
        </div>
      ` : ''}
    `,
    onBind(modalEl, close) {
      const toggleBtn = modalEl.querySelector('#btnToggleAllActive');
      const allWrap = modalEl.querySelector('#allActiveWrap');
      if (toggleBtn && allWrap) {
        toggleBtn.addEventListener('click', () => {
          const open = allWrap.style.display !== 'none';
          allWrap.style.display = open ? 'none' : 'block';
          toggleBtn.textContent = open
            ? `🔍 Inne ćwiczenie z pełnej bazy (${otherActive.length})`
            : '▲ Ukryj pełną bazę';
        });
      }

      const search = modalEl.querySelector('#todayExSearch');
      if (search) {
        search.addEventListener('input', () => {
          const q = normalizePl(search.value);
          modalEl.querySelectorAll('.picker-group').forEach(grp => {
            let vis = 0;
            grp.querySelectorAll('.picker-item').forEach(item => {
              const match = !q || item.dataset.search.includes(q);
              item.style.display = match ? '' : 'none';
              if (match) vis++;
            });
            grp.style.display = vis > 0 ? '' : 'none';
          });
        });
      }

      modalEl.querySelectorAll('[data-pick-ex]').forEach(btn => {
        btn.addEventListener('click', () => {
          const isBonus = btn.dataset.isBonus === '1';
          store.addExerciseToTodaySession(btn.dataset.pickEx, { isBonus });
          close();
          app.toast(isBonus ? '⭐ Dodano bonusowe ćwiczenie (+25 XP po wykonaniu)!' : 'Dodano ćwiczenie na dziś!');
        });
      });
    }
  });
}

// Modal: załaduj inny dzień planu na dziś
function openPickDayPlanModal(app) {
  app.openModal({
    title: 'Wczytaj plan innego dnia',
    bodyHtml: `
      <p class="muted" style="margin-bottom:12px">Wybierz dzień z planu tygodniowego (z oznaczeniem miejsca: <strong>🖥️ Gabinet</strong> = KB, <strong>🛋️ Salon</strong> = krzesła + gumy):</p>
      <div class="picker-list">
        ${DAY_NAMES.map(d => {
          const plan = store.getDayPlan(d.id);
          const wl = store.calculateDayWorkload(d.id);
          const loc = LOCATIONS[plan.location] || LOCATIONS.salon;
          const acc = store.getRequiredAccessories(plan.exercises.map(id => store.getExercise(id)));
          return `
            <button type="button" class="picker-item" data-load-day="${d.id}">
              <div>
                <div class="picker-name">${d.full} <span class="loc-mini-pill loc-${loc.id}">${loc.icon} ${loc.name}</span></div>
                <div class="picker-sub">${escapeHtml(plan.title)}</div>
                <div class="picker-sub">${wl.exerciseCount} ćw. • ~${wl.estimatedMinutes} min • +${(plan.bonusExercises || []).length} bonusy</div>
                <div class="picker-resist">🧰 ${escapeHtml(acc.join(' • '))}</div>
              </div>
              <span class="picker-plus">→</span>
            </button>
          `;
        }).join('')}
      </div>
    `,
    onBind(modalEl, close) {
      modalEl.querySelectorAll('[data-load-day]').forEach(btn => {
        btn.addEventListener('click', () => {
          const dayId = Number(btn.dataset.loadDay);
          store.resetTodaySessionFromDay(dayId);
          close();
          app.toast('Załadowano wybrany dzień na dziś!');
        });
      });
    }
  });
}

// Modal: START TRENINGU — Check-in przed startem (Ochota 0–5 + Siła/Zwierzęta 0–5)
function openStartSessionModal(app) {
  app.openModal({
    title: '▶ Start Treningu — Check-in',
    bodyHtml: `
      <div class="finish-section">
        <label class="field-label">🔥 Jaką masz dziś ochotę do ćwiczeń? (0–5)</label>
        <div class="scale-6-grid" id="motScale">
          ${MOTIVATION_SCALE.map(m => `
            <button type="button" class="mood-btn ${m.val === 3 ? 'active' : ''}" data-mot="${m.val}">
              <span class="mood-ico">${m.emoji}</span>
              <span class="mood-num">${m.val}</span>
            </button>
          `).join('')}
        </div>
        <div id="motDesc" class="mood-desc-box">🙂 <strong>3/5</strong> — W porządku, mogę zacząć</div>
      </div>

      <div class="finish-section">
        <label class="field-label">⚡ Twój poziom siły i energii dzisiaj (0–5)</label>
        <div class="animal-grid" id="energyScale">
          ${ENERGY_ANIMALS.map(a => `
            <button type="button" class="animal-btn ${a.val === 3 ? 'active' : ''}" data-energy="${a.val}">
              <span class="animal-ico">${a.emoji}</span>
              <span class="animal-name">${a.name}</span>
              <span class="animal-val">${a.val}/5</span>
            </button>
          `).join('')}
        </div>
        <div id="energyDesc" class="mood-desc-box">⚡ <strong>Sprawny 75% (3/5)</strong> — Normalny, solidny dzień</div>
      </div>

      <button class="btn btn-start-cycle btn-lg btn-block" id="btnConfirmStart">⚔️ START — Zaczynamy trening!</button>
    `,
    onBind(modalEl, close) {
      let mot = 3;
      let energy = 3;
      const motDesc = modalEl.querySelector('#motDesc');
      const energyDesc = modalEl.querySelector('#energyDesc');

      modalEl.querySelectorAll('[data-mot]').forEach(btn => {
        btn.addEventListener('click', () => {
          mot = Number(btn.dataset.mot);
          modalEl.querySelectorAll('[data-mot]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const m = MOTIVATION_SCALE[mot];
          motDesc.innerHTML = `${m.emoji} <strong>${m.val}/5</strong> — ${m.label}${mot <= 2 ? ' <span style="color:#FBBF24">(+30 XP Zwycięstwo Woli po ukończeniu!)</span>' : ''}`;
        });
      });

      modalEl.querySelectorAll('[data-energy]').forEach(btn => {
        btn.addEventListener('click', () => {
          energy = Number(btn.dataset.energy);
          modalEl.querySelectorAll('[data-energy]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const a = ENERGY_ANIMALS[energy];
          energyDesc.innerHTML = `${a.emoji} <strong>${a.name} (${a.val}/5)</strong> — ${a.desc}`;
        });
      });

      modalEl.querySelector('#btnConfirmStart').addEventListener('click', () => {
        sound.unlock();
        sound.playStartGo();
        store.startTodaySession({ preMotivation: mot, preEnergy: energy });
        close();
        app.toast('⚔️ Trening rozpoczęty! Zaczynamy od rozgrzewki.');
      });
    }
  });
}

// Modal: zakończenie treningu + Zadowolenie (0–5) + Światełka Achillesa + trwałe zmiany
function openFinishWorkoutModal(app) {
  const candidates = store.getSessionPermanentChangeCandidates();
  const session = store.state.activeSession;
  const redItems = (session?.items || []).filter(i => i.achillesLight === 'red');
  const orangeItems = (session?.items || []).filter(i => i.achillesLight === 'orange');
  const defaultLight = redItems.length > 0 ? 'red' : orangeItems.length > 0 ? 'orange' : 'green';

  app.openModal({
    title: 'Zakończ trening',
    bodyHtml: `
      <div class="finish-section">
        <label class="field-label">😊 Jak bardzo jesteś zadowolony, że ćwiczyłeś? (0–5)</label>
        <div class="scale-6-grid" id="satScale">
          ${SATISFACTION_SCALE.map(s => `
            <button type="button" class="mood-btn ${s.val === 4 ? 'active' : ''}" data-sat="${s.val}">
              <span class="mood-ico">${s.emoji}</span>
              <span class="mood-num">${s.val}</span>
            </button>
          `).join('')}
        </div>
        <div id="satDesc" class="mood-desc-box">😄 <strong>4/5</strong> — Bardzo udana sesja!</div>
      </div>

      <div class="finish-section">
        <label class="field-label">🩺 Ogólny wpływ na ścięgno Achillesa (domyślnie zielone)</label>
        <div class="traffic-grid" id="lightScale">
          ${Object.values(ACHILLES_LIGHTS).map(lt => `
            <button type="button" class="traffic-btn light-${lt.id} ${defaultLight === lt.id ? 'active' : ''}" data-light="${lt.id}">
              <span class="traffic-ico">${lt.emoji}</span>
              <span>${lt.short}</span>
            </button>
          `).join('')}
        </div>
        <div id="lightAlertBox" class="safety-note-box" style="display:${defaultLight === 'green' ? 'none' : 'block'}; margin-top:8px; border-color:${defaultLight === 'red' ? '#F43F5E' : '#F59E0B'}; color:#FEF3C7">
          ${defaultLight === 'red'
            ? '🔴 Zaznaczono czerwone światło — na razie rezygnujemy z problematycznego ćwiczenia i oszczędzamy ścięgno!'
            : '🟠 Zaznaczono ostrożność — obserwuj ścięgno i zmniejsz nacisk / zakres przy kolejnym podejściu.'}
        </div>
      </div>

      ${redItems.length > 0 ? `
        <div class="finish-section perm-changes-box" style="border-color:rgba(244,63,94,0.45); background:rgba(244,63,94,0.1)">
          <label class="perm-check-row" style="margin-bottom:0">
            <input type="checkbox" id="cbHideRedEx" checked />
            <span>Ukryj ćwiczenia oznaczone <strong>🔴 Rezygnujemy</strong> (${redItems.length}) z aktywnej listy (zawsze możesz je włączyć później w Bazie)</span>
          </label>
        </div>
      ` : ''}

      <div class="finish-section">
        <label class="field-label">💪 Ogólna trudność treningu (RPE 1–10)</label>
        <div class="pain-row" id="rpeScale">
          ${[1,2,3,4,5,6,7,8,9,10].map(n => `
            <button type="button" class="scale-btn ${n === 6 ? 'active' : ''}" data-rpe="${n}">${n}</button>
          `).join('')}
        </div>
        <div class="muted" style="font-size:0.86rem; margin-top:4px">1–4 lekko • 5–7 w sam raz (progresja) • 8–10 bardzo ciężko</div>
      </div>

      ${candidates.length > 0 ? `
        <div class="finish-section perm-changes-box">
          <div class="field-label" style="color:#FBBF24">⚡ Wykryto zmiany względem ustawień domyślnych</div>
          <p class="muted" style="font-size:0.86rem; margin-bottom:8px">Zaznacz, dla których ćwiczeń zapisać nowe wartości <strong>na stałe</strong> do kolejnego treningu:</p>
          ${candidates.map(c => `
            <label class="perm-check-row">
              <input type="checkbox" class="perm-checkbox" value="${c.exerciseId}" checked />
              <div>
                <div class="perm-ex-name">${escapeHtml(c.exerciseName)}</div>
                <div class="perm-diff-list">
                  ${c.changes.map(ch => `<span class="diff-pill">${ch.label}: ${ch.from} → <strong>${ch.to}</strong></span>`).join('')}
                </div>
              </div>
            </label>
          `).join('')}
        </div>
      ` : ''}

      <div class="finish-section">
        <label class="field-label">📝 Notatka ogólna do dnia (opcjonalnie)</label>
        <textarea id="finishNotes" class="text-input" rows="2" placeholder="Jak się czułeś ogólnie? Coś warto dopasować na kolejne dni?"></textarea>
      </div>

      <button class="btn btn-primary btn-lg btn-block" id="btnConfirmFinish">🏆 Zapisz trening i odbierz XP</button>
    `,
    onBind(modalEl, close) {
      let chosenLight = defaultLight;
      let rpe = 6;
      let sat = 4;
      const lightAlert = modalEl.querySelector('#lightAlertBox');
      const satDesc = modalEl.querySelector('#satDesc');

      modalEl.querySelectorAll('[data-sat]').forEach(btn => {
        btn.addEventListener('click', () => {
          sat = Number(btn.dataset.sat);
          modalEl.querySelectorAll('[data-sat]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const s = SATISFACTION_SCALE[sat];
          satDesc.innerHTML = `${s.emoji} <strong>${s.val}/5</strong> — ${s.label}`;
        });
      });

      modalEl.querySelectorAll('[data-light]').forEach(btn => {
        btn.addEventListener('click', () => {
          chosenLight = btn.dataset.light;
          modalEl.querySelectorAll('[data-light]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (chosenLight === 'green') {
            lightAlert.style.display = 'none';
          } else {
            lightAlert.style.display = 'block';
            lightAlert.style.borderColor = chosenLight === 'red' ? '#F43F5E' : '#F59E0B';
            lightAlert.textContent = chosenLight === 'red'
              ? '🔴 Zaznaczono czerwone światło — na razie rezygnujemy z problematycznego ćwiczenia i oszczędzamy ścięgno!'
              : '🟠 Zaznaczono ostrożność — obserwuj ścięgno i zmniejsz nacisk / zakres przy kolejnym podejściu.';
          }
        });
      });

      modalEl.querySelectorAll('[data-rpe]').forEach(btn => {
        btn.addEventListener('click', () => {
          rpe = Number(btn.dataset.rpe);
          modalEl.querySelectorAll('[data-rpe]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });

      modalEl.querySelector('#btnConfirmFinish').addEventListener('click', () => {
        const permIds = Array.from(modalEl.querySelectorAll('.perm-checkbox:checked')).map(cb => cb.value);
        const hideRed = modalEl.querySelector('#cbHideRedEx')?.checked;
        const deactivateRedIds = hideRed ? redItems.map(i => i.exerciseId) : [];
        const notes = modalEl.querySelector('#finishNotes').value;
        app.stopTimer();
        const result = store.completeTodaySession({
          achillesLight: chosenLight,
          rpe,
          postSatisfaction: sat,
          notes,
          permanentExerciseIds: permIds,
          deactivateRedIds
        });
        close();
        if (result) {
          sound.playLevelUp();
          showVictoryModal(app, result);
        }
      });
    }
  });
}

function showVictoryModal(app, result) {
  const { log, leveledUp, newLevel, newTitle } = result;
  const lt = ACHILLES_LIGHTS[log.achillesLight || 'green'];
  app.openModal({
    title: leveledUp ? '🎉 AWANS POSTACI!' : '⚔️ Trening Ukończony!',
    bodyHtml: `
      <div class="victory-box">
        <div class="victory-xp">+${log.xpEarned} XP</div>
        ${log.willpowerBonus > 0 ? `<div class="willpower-pill">🔥 Zwycięstwo Woli: +${log.willpowerBonus} XP Dyscypliny za przełamanie oporu!</div>` : ''}
        ${log.bonusCount > 0 ? `<div class="bonus-victory-pill">⭐ Bonusy nadprogramowe (${log.bonusCount}): +${log.bonusXp || log.bonusCount * 25} XP WIL!</div>` : ''}
        ${leveledUp ? `
          <div class="levelup-banner">
            <div class="lvl-big">POZIOM ${newLevel}</div>
            <div>Nowa ranga: <strong>${escapeHtml(newTitle)}</strong></div>
          </div>
        ` : `<p class="muted">Każdy trening topi rdzę i buduje nową siłę.</p>`}

        <div class="stat-gains-row">
          ${Object.entries(log.statXp || {})
            .filter(([, v]) => v > 0)
            .map(([k, v]) => {
              const st = RPG_STATS[k];
              return `<span class="stat-gain-chip" style="border-color:${st.color}; color:${st.color}">${st.icon} ${k} +${v}</span>`;
            }).join('')}
        </div>

        <div class="workload-grid" style="margin-top:14px">
          <div class="wl-stat"><span class="wl-val">${log.totalSets}</span><span class="wl-lbl">Serii</span></div>
          <div class="wl-stat"><span class="wl-val">${log.totalReps}</span><span class="wl-lbl">Powt.</span></div>
          <div class="wl-stat"><span class="wl-val">${log.totalTonnageKg} kg</span><span class="wl-lbl">Kettlebell</span></div>
          <div class="wl-stat"><span class="wl-val">${lt.emoji} ${lt.short}</span><span class="wl-lbl">Achilles</span></div>
        </div>

        <button class="btn btn-primary btn-block" id="btnCloseVictory" style="margin-top:18px">Super, lecimy dalej!</button>
      </div>
    `,
    onBind(modalEl, close) {
      modalEl.querySelector('#btnCloseVictory').addEventListener('click', close);
    }
  });
}

function openRestDayModal(app) {
  app.openModal({
    title: '🛌 Zamień dziś na Rest Day',
    bodyHtml: `
      <p class="muted" style="font-size:0.9rem">
        Oznaczenie dzisiejszego dnia jako <strong>Rest Day (Dzień Odpoczynku)</strong> zapisze świadomą regenerację w historii i <strong>zachowa Twoją serię dni (🔥 streak)</strong>. W każdej chwili możesz to cofnąć.
      </p>
      <div class="form-group" style="margin-top:12px">
        <label>Powód / notatka (opcjonalnie)</label>
        <input type="text" id="restDayNoteInput" class="text-input" placeholder="np. Święta, regeneracja, zmęczenie, wyjazd..." />
      </div>
      <div class="btn-row" style="margin-top:16px">
        <button class="btn btn-ghost" id="btnCancelRestDay">Anuluj</button>
        <button class="btn btn-primary" id="btnConfirmRestDay">🛌 Zapisz jako Rest Day</button>
      </div>
    `,
    onBind(modalEl, close) {
      modalEl.querySelector('#btnCancelRestDay').addEventListener('click', close);
      modalEl.querySelector('#btnConfirmRestDay').addEventListener('click', () => {
        const note = modalEl.querySelector('#restDayNoteInput')?.value || '';
        store.logRestDay({ note });
        close();
        app.toast('🛌 Zapisano dzisiejszy dzień jako Rest Day!');
      });
    }
  });
}

import { store } from '../store.js';
import { CATEGORIES, DAY_NAMES } from '../data/exercises.js';
import { RPG_STATS } from '../data/rpg.js';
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
  if (perf.type === 'time') {
    const vals = perf.sets.map(s => `${s.durationSec}s`).join(', ');
    return `Ostatnio (${perf.date.slice(5)}): ${vals} • przerwa ${perf.restSec}s`;
  }
  if (perf.type === 'weight_reps') {
    const vals = perf.sets.map(s => `${s.reps}×${s.weightKg}kg`).join(', ');
    return `Ostatnio (${perf.date.slice(5)}): ${vals} • przerwa ${perf.restSec}s`;
  }
  const vals = perf.sets.map(s => s.reps).join(', ');
  return `Ostatnio (${perf.date.slice(5)}): ${vals} powt. • przerwa ${perf.restSec}s`;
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
        <div class="streak-pill" title="Aktualna seria dni">
          🔥 ${rpg.metrics.currentStreak}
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

  // 3. Jeśli dziś trening już ukończony (i nie otwarto nowego)
  if (showCompletedBannerOnly) {
    const lastLog = todayLogs[0];
    html += `
      <div class="card completed-today-card">
        <div class="completed-icon">🏆</div>
        <h2>Dzisiejsza misja wykonana!</h2>
        <p class="muted">${escapeHtml(lastLog.title)} • +${lastLog.xpEarned} XP</p>
        <div class="workload-grid">
          <div class="wl-stat"><span class="wl-val">${lastLog.totalSets}</span><span class="wl-lbl">Serii</span></div>
          <div class="wl-stat"><span class="wl-val">${lastLog.totalReps}</span><span class="wl-lbl">Powt.</span></div>
          <div class="wl-stat"><span class="wl-val">${lastLog.totalTonnageKg} kg</span><span class="wl-lbl">Tonaż KB</span></div>
          <div class="wl-stat"><span class="wl-val">${lastLog.achillesPain}/10</span><span class="wl-lbl">Ból Achillesa</span></div>
        </div>
        <div class="btn-row" style="margin-top:16px">
          <button class="btn btn-secondary" data-action="start-extra-session">➕ Dodatkowa sesja dziś</button>
          <button class="btn btn-primary" data-nav="dashboard">📊 Zobacz postęp</button>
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

  // Karta Workloadu Dnia
  html += `
    <div class="card workload-card">
      <div class="card-header-row">
        <div>
          <div class="eyebrow">DZISIEJSZY PLAN • ${DAY_NAMES.find(d => d.id === session.sourceDayId)?.full || ''}</div>
          <h2 class="day-title">${escapeHtml(session.title)}</h2>
        </div>
        <button class="btn btn-ghost btn-sm" data-action="pick-day-plan">Zmień dzień</button>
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

      <div class="session-progress-wrap">
        <div class="session-progress-bar" style="width:${progressPct}%"></div>
      </div>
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
      const dur = store.estimateExerciseDuration(ex, item.sets, item.restSec);
      const durMin = Math.max(1, Math.round(dur.totalSec / 60));

      html += `
        <div class="card ex-run-card ${allDone ? 'is-completed' : ''}" data-ex-id="${ex.id}" style="--cat-c:${cat.color}">
          <div class="ex-run-head">
            <div class="ex-run-title-block">
              <div class="ex-meta-tags">
                <span class="tag-stat" style="color:${stat.color}">${stat.icon} ${stat.id}</span>
                <span class="tag-cat">${cat.short}</span>
                <span class="tag-idx">#${idx + 1} • ~${durMin} min</span>
              </div>
              <h3 class="ex-run-name ex-name-link" data-action="open-guide" data-ex-id="${ex.id}">${escapeHtml(ex.name)}</h3>
              <div class="ex-last-perf">${escapeHtml(formatLastPerf(lastPerf))}</div>
            </div>
            <div class="ex-run-head-actions">
              <button class="btn-guide-pill" data-action="open-guide" data-ex-id="${ex.id}" title="Otwórz pełny opis i film">📖 Opis</button>
              <button class="btn-icon-sm" data-action="remove-today-ex" data-ex-id="${ex.id}" title="Usuń z dziś">✕</button>
            </div>
          </div>

          <!-- Pasek konfiguracji przerwy dla tego ćwiczenia -->
          <div class="rest-control-bar">
            <div class="rest-control-left">
              <span class="rest-label">⏱ Przerwa:</span>
              <strong class="rest-val ${restChanged ? 'changed' : ''}">${formatSec(item.restSec)}</strong>
              ${restChanged ? `<span class="rest-orig">(domyślna: ${formatSec(ex.defaultRestSec)})</span>` : ''}
            </div>
            <div class="rest-control-btns">
              <button class="chip-btn" data-action="adj-rest" data-ex-id="${ex.id}" data-delta="-15">−15s</button>
              <button class="chip-btn" data-action="adj-rest" data-ex-id="${ex.id}" data-delta="15">+15s</button>
              <button class="chip-btn" data-action="edit-rest" data-ex-id="${ex.id}">Edytuj</button>
              <button class="chip-btn chip-accent" data-action="start-rest-now" data-ex-id="${ex.id}" title="Uruchom stoper przerwy">▶</button>
            </div>
          </div>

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

          <!-- Serie -->
          <div class="sets-table">
            <div class="sets-header">
              <span>Seria</span>
              ${ex.type === 'weight_reps' ? '<span>Kettlebell (kg)</span>' : ''}
              <span>${ex.type === 'time' ? 'Czas (sek.)' : escapeHtml(ex.unitNote || 'Powtórzenia')}</span>
              <span>Gotowe</span>
            </div>
            ${item.sets.map((s, sIdx) => `
              <div class="set-row ${s.done ? 'done' : ''}">
                <span class="set-num">${sIdx + 1}</span>
                ${ex.type === 'weight_reps' ? `
                  <div class="num-stepper">
                    <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="weightKg" data-delta="-2">−</button>
                    <input type="number" inputmode="numeric" class="set-input" value="${s.weightKg}" min="0" max="60"
                      data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="weightKg">
                    <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="weightKg" data-delta="2">+</button>
                  </div>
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
                ` : `
                  <div class="num-stepper">
                    <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="reps" data-delta="-1">−</button>
                    <input type="number" inputmode="numeric" class="set-input" value="${s.reps}" min="0" max="200"
                      data-action="input-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="reps">
                    <button class="step-btn" data-action="step-set" data-ex-id="${ex.id}" data-set="${sIdx}" data-field="reps" data-delta="1">+</button>
                  </div>
                `}

                <button class="btn-check-set ${s.done ? 'checked' : ''}"
                  data-action="toggle-set-done" data-ex-id="${ex.id}" data-set="${sIdx}">
                  ${s.done ? '✓' : ''}
                </button>
              </div>
            `).join('')}
          </div>

          <div class="ex-run-foot">
            <button class="btn-link" data-action="add-set" data-ex-id="${ex.id}">+ Dodaj serię</button>
            ${item.sets.length > 1 ? `<button class="btn-link danger" data-action="remove-set" data-ex-id="${ex.id}">− Usuń serię</button>` : ''}
          </div>
        </div>
      `;
    });
    html += `</div>`;

    // 7. Przyciski dolne (Dodaj ćwiczenie + Zakończ trening)
    html += `
      <div class="today-bottom-actions">
        <button class="btn btn-secondary btn-block" data-action="add-today-exercise">➕ Dodaj aktywne ćwiczenie na dziś</button>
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

    if (action === 'start-extra-session') {
      store.ensureTodaySession(new Date().getDay());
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
      const sec = Number(el.dataset.sec) || 30;
      const setIdx = Number(el.dataset.set);
      const ex = store.getExercise(exId);
      if (ex) {
        app.startTimer({
          mode: 'work',
          label: `${ex.name} — Seria ${setIdx + 1}`,
          seconds: sec,
          exerciseId: ex.id,
          onComplete: () => {
            // Automatycznie oznacz serię jako wykonaną i odpal przerwę!
            const currentSession = store.state.activeSession;
            const it = currentSession?.items.find(i => i.exerciseId === ex.id);
            if (it && it.sets[setIdx] && !it.sets[setIdx].done) {
              store.updateSessionSet(ex.id, setIdx, { done: true });
              const hasMoreSets = it.sets.some((s, i) => i > setIdx && !s.done);
              if (hasMoreSets) {
                setTimeout(() => {
                  app.startTimer({
                    mode: 'rest',
                    label: `Przerwa: ${ex.name}`,
                    seconds: it.restSec,
                    exerciseId: ex.id
                  });
                }, 400);
              }
            }
          }
        });
      }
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

  // Bezpośrednia edycja liczb w polach input
  container.querySelectorAll('input[data-action="input-set"]').forEach(inp => {
    inp.addEventListener('change', () => {
      const exId = inp.dataset.exId;
      const setIdx = Number(inp.dataset.set);
      const field = inp.dataset.field;
      const val = Math.max(0, Number(inp.value) || 0);
      store.updateSessionSet(exId, setIdx, { [field]: val });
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

// Modal: dodaj aktywne ćwiczenie na dziś
function openAddExerciseToTodayModal(app, session) {
  const existingIds = new Set((session?.items || []).map(i => i.exerciseId));
  const activeList = store.getActiveExercises().filter(e => !existingIds.has(e.id));

  app.openModal({
    title: 'Dodaj ćwiczenie na dziś',
    bodyHtml: `
      <p class="muted" style="margin-bottom:10px">Pokazuję wyłącznie ćwiczenia oznaczone jako <strong>Aktywne</strong> w Twojej bazie.</p>
      <input type="search" id="todayExSearch" class="text-input" placeholder="Szukaj ćwiczenia..." style="margin-bottom:10px" />
      <div class="picker-list" id="todayExPickerList">
        ${activeList.length === 0 ? '<p class="muted">Wszystkie aktywne ćwiczenia są już na dzisiejszej liście.</p>' : activeList.map(ex => {
          const cat = CATEGORIES[ex.category];
          return `
            <button type="button" class="picker-item" data-pick-ex="${ex.id}" data-name="${escapeHtml(ex.name.toLowerCase())}">
              <div>
                <div class="picker-name">${escapeHtml(ex.name)}</div>
                <div class="picker-sub"><span style="color:${cat.color}">${cat.short}</span> • ${ex.defaultSets} ser. • przerwa ${ex.defaultRestSec}s</div>
              </div>
              <span class="picker-plus">+</span>
            </button>
          `;
        }).join('')}
      </div>
    `,
    onBind(modalEl, close) {
      const search = modalEl.querySelector('#todayExSearch');
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        modalEl.querySelectorAll('.picker-item').forEach(item => {
          item.style.display = item.dataset.name.includes(q) ? '' : 'none';
        });
      });
      modalEl.querySelectorAll('[data-pick-ex]').forEach(btn => {
        btn.addEventListener('click', () => {
          store.addExerciseToTodaySession(btn.dataset.pickEx);
          close();
          app.toast('Dodano ćwiczenie na dziś!');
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
      <p class="muted" style="margin-bottom:12px">Opuściłeś wcześniejszy dzień lub chcesz dziś zrobić inny zestaw? Wybierz dzień z planu tygodniowego:</p>
      <div class="picker-list">
        ${DAY_NAMES.map(d => {
          const plan = store.getDayPlan(d.id);
          const wl = store.calculateDayWorkload(d.id);
          return `
            <button type="button" class="picker-item" data-load-day="${d.id}">
              <div>
                <div class="picker-name">${d.full}: ${escapeHtml(plan.title)}</div>
                <div class="picker-sub">${wl.exerciseCount} ćw. • ${wl.totalSets} serii • ~${wl.estimatedMinutes} min • +${wl.estimatedXp} XP</div>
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

// Modal: zakończenie treningu + kontrola bólu Achillesa + pytanie o trwałe zapisanie zmian!
function openFinishWorkoutModal(app) {
  const candidates = store.getSessionPermanentChangeCandidates();

  app.openModal({
    title: 'Zakończ trening',
    bodyHtml: `
      <div class="finish-section">
        <label class="field-label">🩺 Odczucie / Ból ścięgna Achillesa (0–10)</label>
        <div class="pain-row" id="painScale">
          ${[0,1,2,3,4,5,6,7,8,9,10].map(n => `
            <button type="button" class="scale-btn ${n === 0 ? 'active' : ''} ${n >= 3 ? 'warn' : ''}" data-pain="${n}">${n}</button>
          `).join('')}
        </div>
        <div id="painAlertBox" class="safety-note-box" style="display:none; margin-top:8px; border-color:#F43F5E; color:#FDA4AF">
          ⚠️ Ból ≥ 3/10 przy podejrzeniu ponownego naderwania to sygnał ostrzegawczy! Oszczędzaj nogę i skonsultuj to z ortopedą.
        </div>
      </div>

      <div class="finish-section">
        <label class="field-label">💪 Odczuwalna trudność treningu (RPE 1–10)</label>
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
          <p class="muted" style="font-size:0.86rem; margin-bottom:8px">Zaznacz, dla których ćwiczeń zapisać nowe wartości <strong>na stałe</strong> do kolejnego treningu (odznaczone zostaną tylko w dzisiejszym logu):</p>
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
        <label class="field-label">📝 Notatka (opcjonalnie)</label>
        <textarea id="finishNotes" class="text-input" rows="2" placeholder="Jak się czułeś? Coś warto zapamiętać na kolejny raz?"></textarea>
      </div>

      <button class="btn btn-primary btn-lg btn-block" id="btnConfirmFinish">🏆 Zapisz trening i odbierz XP</button>
    `,
    onBind(modalEl, close) {
      let pain = 0;
      let rpe = 6;
      const painAlert = modalEl.querySelector('#painAlertBox');

      modalEl.querySelectorAll('[data-pain]').forEach(btn => {
        btn.addEventListener('click', () => {
          pain = Number(btn.dataset.pain);
          modalEl.querySelectorAll('[data-pain]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          painAlert.style.display = pain >= 3 ? 'block' : 'none';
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
        const notes = modalEl.querySelector('#finishNotes').value;
        app.stopTimer();
        const result = store.completeTodaySession({
          achillesPain: pain,
          rpe,
          notes,
          permanentExerciseIds: permIds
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
  app.openModal({
    title: leveledUp ? '🎉 AWANS POSTACI!' : '⚔️ Trening Ukończony!',
    bodyHtml: `
      <div class="victory-box">
        <div class="victory-xp">+${log.xpEarned} XP</div>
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
          <div class="wl-stat"><span class="wl-val">${log.achillesPain}/10</span><span class="wl-lbl">Achilles</span></div>
        </div>

        <button class="btn btn-primary btn-block" id="btnCloseVictory" style="margin-top:18px">Super, lecimy dalej!</button>
      </div>
    `,
    onBind(modalEl, close) {
      modalEl.querySelector('#btnCloseVictory').addEventListener('click', close);
    }
  });
}

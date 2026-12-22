import { store, normalizePl } from '../store.js';
import { CATEGORIES, DAY_NAMES, LOCATIONS } from '../data/exercises.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTarget(ex) {
  if (ex.type === 'time') return `${ex.defaultSets} × ${ex.defaultDurationSec}s`;
  if (ex.type === 'weight_reps') return `${ex.defaultSets} × ${ex.defaultReps} (${ex.defaultWeightKg} kg)`;
  if (ex.defaultSetTargets && ex.defaultSetTargets.length) {
    return `${ex.defaultSetTargets.length} ser. (${ex.defaultSetTargets.join('/')})`;
  }
  return `${ex.defaultSets} × ${ex.defaultReps}`;
}

export function renderPlanView(container, app) {
  const todayId = new Date().getDay();
  if (app.uiState.selectedPlanDay == null) {
    app.uiState.selectedPlanDay = todayId;
  }
  const dayId = app.uiState.selectedPlanDay;
  const dayMeta = DAY_NAMES.find(d => d.id === dayId) || DAY_NAMES[0];
  const dayPlan = store.getDayPlan(dayId);
  const loc = LOCATIONS[dayPlan.location] || LOCATIONS.salon;
  const wl = store.calculateDayWorkload(dayId);
  const dayAcc = store.getRequiredAccessories(dayPlan.exercises.map(id => store.getExercise(id)));
  const rpg = store.getRpgSummary();
  const wm = rpg.weekMetrics;

  // Tygodniowy bilans
  let weekSets = 0;
  let weekMin = 0;
  let weekXp = 0;
  const weekCats = { rehab_leg: 0, core: 0, upper_push: 0, upper_pull: 0, mobility: 0 };
  DAY_NAMES.forEach(d => {
    const dwl = store.calculateDayWorkload(d.id);
    weekSets += dwl.totalSets;
    weekMin += dwl.estimatedMinutes;
    weekXp += dwl.estimatedXp;
    Object.keys(weekCats).forEach(k => { weekCats[k] += dwl.categorySets[k] || 0; });
  });

  let html = `
    <div class="page-head">
      <h1>Plan Tygodniowy</h1>
      <p class="muted">Ustal ćwiczenia na każdy dzień i kontroluj dzienny workload.</p>
    </div>

    <!-- Pasek 7 dni z mini-wskaźnikiem miejsca (Gabinet/Salon) i obciążenia -->
    <div class="day-tabs">
      ${DAY_NAMES.map(d => {
        const dp = store.getDayPlan(d.id);
        const dLoc = LOCATIONS[dp.location] || LOCATIONS.salon;
        const dwl = store.calculateDayWorkload(d.id);
        const isSel = d.id === dayId;
        const isToday = d.id === todayId;
        return `
          <button class="day-tab ${isSel ? 'active' : ''} ${isToday ? 'is-today' : ''}" data-select-day="${d.id}">
            <span class="dt-name">${d.short}</span>
            <span class="dt-loc">${dLoc.icon}</span>
            <span class="dt-sets">${dwl.estimatedMinutes > 0 ? dwl.estimatedMinutes + 'm' : '—'}</span>
            <span class="dt-dot" style="background:${dwl.totalSets > 0 ? dwl.intensityColor : '#334155'}"></span>
          </button>
        `;
      }).join('')}
    </div>

    <!-- Karta Workloadu wybranego dnia -->
    <div class="card workload-card">
      <div class="card-header-row">
        <div style="flex:1; min-width:0">
          <div class="eyebrow">${dayMeta.full.toUpperCase()} ${dayId === todayId ? '• DZIŚ' : ''}</div>
          <h2 class="day-title">${escapeHtml(dayPlan.title)}</h2>
        </div>
        <button class="btn btn-ghost btn-sm" data-action="edit-day-title">✏️ Nazwa</button>
      </div>

      <div class="location-banner loc-${loc.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px">
          <div class="loc-banner-title">${loc.icon} Miejsce: <strong>${loc.name}</strong></div>
          <button type="button" class="chip-btn" data-action="toggle-day-loc">Zmień pokój</button>
        </div>
        <div class="acc-strip">
          <span class="acc-label">🧰 Akcesoria:</span>
          ${dayAcc.map(a => `<span class="acc-pill">${escapeHtml(a)}</span>`).join('')}
        </div>
      </div>

      <div class="workload-badge-row">
        <span class="intensity-pill" style="border-color:${wl.intensityColor}; color:${wl.intensityColor}">
          ● ${wl.intensityLabel} (${wl.workloadScore}/100)
        </span>
        <span class="xp-pill">+${wl.estimatedXp} XP</span>
      </div>

      <div class="workload-grid">
        <div class="wl-stat"><span class="wl-val">${wl.exerciseCount}</span><span class="wl-lbl">Ćwiczeń</span></div>
        <div class="wl-stat"><span class="wl-val">${wl.totalSets}</span><span class="wl-lbl">Serii</span></div>
        <div class="wl-stat"><span class="wl-val">~${wl.estimatedMinutes} min</span><span class="wl-lbl">Łącznie (${wl.workMinutes}m pracy + ${wl.restMinutes}m przerw)</span></div>
        <div class="wl-stat"><span class="wl-val">${wl.totalTonnageKg > 0 ? wl.totalTonnageKg + ' kg' : wl.totalReps + ' powt.'}</span><span class="wl-lbl">${wl.totalTonnageKg > 0 ? 'Tonaż KB' : 'Objętość'}</span></div>
      </div>

      <div class="cat-pills">
        ${Object.entries(wl.categorySets)
          .filter(([, cnt]) => cnt > 0)
          .map(([catId, cnt]) => {
            const c = CATEGORIES[catId];
            return `<span class="cat-pill" style="--cat-c:${c.color}">${c.short}: ${cnt} ser.</span>`;
          }).join('') || '<span class="muted" style="font-size:0.86rem">Brak zaplanowanych ćwiczeń — dzień regeneracji.</span>'}
      </div>

      ${wl.exerciseCount > 0 ? `
        <button class="btn btn-secondary btn-sm btn-block" style="margin-top:12px" data-action="train-this-day">
          🚀 Wczytaj ten zestaw na dzisiaj
        </button>
      ` : ''}
    </div>

    <!-- Lista ćwiczeń w tym dniu -->
    <div class="section-row">
      <h3>Ćwiczenia w dniu (${dayPlan.exercises.length})</h3>
      <button class="btn btn-primary btn-sm" data-action="add-plan-ex">➕ Dodaj</button>
    </div>

    <div class="plan-ex-list">
      ${dayPlan.exercises.length === 0 ? `
        <div class="card empty-state">
          <p class="muted">Dzień odpoczynku. Kliknij <strong>➕ Dodaj</strong>, aby zaplanować ćwiczenia na ${dayMeta.full.toLowerCase()}.</p>
        </div>
      ` : dayPlan.exercises.map((exId, idx) => {
        const ex = store.getExercise(exId);
        if (!ex) return '';
        const cat = CATEGORIES[ex.category] || CATEGORIES.core;
        const dur = store.estimateExerciseDuration(ex);
        const durMin = Math.max(1, Math.round(dur.totalSec / 60 * 2) / 2);
        return `
          <div class="card plan-ex-row" style="--cat-c:${cat.color}">
            <div class="plan-ex-main">
              <div class="plan-ex-top">
                <span class="tag-cat" style="color:${cat.color}">${cat.short}</span>
                <span class="tag-idx">~${String(durMin).replace('.', ',')} min</span>
                ${!ex.active ? '<span class="tag-inactive">Nieaktywne w bazie</span>' : ''}
              </div>
              <div class="plan-ex-name ex-name-link" data-action="open-guide" data-ex-id="${ex.id}">${escapeHtml(ex.name)}</div>
              <div class="plan-ex-meta">
                <span>${formatTarget(ex)}</span>
                <span>•</span>
                <span>⏱ przerwa ${ex.defaultRestSec}s</span>
              </div>
            </div>
            <div class="plan-ex-actions">
              <button class="btn-icon-sm" data-action="open-guide" data-ex-id="${ex.id}" title="Opis i technika">📖</button>
              <button class="btn-icon-sm" data-action="move-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="W górę">↑</button>
              <button class="btn-icon-sm" data-action="move-down" data-idx="${idx}" ${idx === dayPlan.exercises.length - 1 ? 'disabled' : ''} title="W dół">↓</button>
              <button class="btn-icon-sm danger" data-action="remove-plan-ex" data-ex-id="${ex.id}" title="Usuń">✕</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    ${(dayPlan.bonusExercises || []).length > 0 ? `
      <div class="card" style="border-color:rgba(245,158,11,0.35)">
        <div class="card-header-row" style="margin-bottom:6px">
          <h3>⭐ Pula bonusowa dnia (+25 XP / ćw.)</h3>
          <span class="tag-idx">${loc.icon} ${loc.name}</span>
        </div>
        <p class="muted" style="font-size:0.86rem; margin-bottom:10px">
          Opcjonalne ćwiczenia pod przyciskiem <strong>„➕ Dodaj ćwiczenia”</strong>, gdy masz więcej czasu niż 35 min i ochotę na dokładkę:
        </p>
        <div style="display:flex; flex-direction:column; gap:7px">
          ${dayPlan.bonusExercises.map(bid => {
            const bex = store.getExercise(bid);
            if (!bex) return '';
            const bcat = CATEGORIES[bex.category] || CATEGORIES.core;
            const bdur = Math.max(1, Math.round(store.estimateExerciseDuration(bex).totalSec / 60));
            return `
              <button type="button" class="picker-item" style="padding:9px 11px" data-action="open-guide" data-ex-id="${bex.id}">
                <div>
                  <div class="picker-name" style="font-size:0.92rem">${escapeHtml(bex.name)}</div>
                  <div class="picker-sub"><span style="color:${bcat.color}">${bcat.short}</span> • +~${bdur} min • ${formatTarget(bex)}</div>
                </div>
                <span style="font-size:1rem">📖</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : ''}

    <!-- Podsumowanie całego tygodnia (PLAN vs REALIZACJA) -->
    <div class="card week-summary-card">
      <h3>📅 Planowany workload tygodnia</h3>
      <p class="muted" style="font-size:0.86rem; margin-top:4px">
        To jest <strong>cel całego planu</strong> (Pon–Nd), nie jeszcze wykonane treningi.
      </p>

      <div class="vault-status-row" style="margin-top:10px; border-color:rgba(16,185,129,0.4); background:rgba(16,185,129,0.1)">
        <span>✅ Wykonano w tym tygodniu:</span>
        <strong>${wm.workouts} sesji • ${wm.totalSets} serii • +${wm.xp} XP</strong>
      </div>

      <div class="workload-grid" style="margin-top:10px">
        <div class="wl-stat"><span class="wl-val">${weekSets}</span><span class="wl-lbl">Plan: serii / tydz.</span></div>
        <div class="wl-stat"><span class="wl-val">${Math.round(weekMin / 60 * 10) / 10}h</span><span class="wl-lbl">Plan: czas łączny</span></div>
        <div class="wl-stat"><span class="wl-val">+${weekXp}</span><span class="wl-lbl">Plan: XP do zdobycia</span></div>
        <div class="wl-stat"><span class="wl-val">${DAY_NAMES.filter(d => store.getDayPlan(d.id).exercises.length > 0).length}/7</span><span class="wl-lbl">Zaplanowanych dni</span></div>
      </div>
      <div class="balance-bars" style="margin-top:14px">
        ${Object.entries(weekCats).map(([catId, cnt]) => {
          const c = CATEGORIES[catId];
          const pct = weekSets > 0 ? Math.round((cnt / weekSets) * 100) : 0;
          return `
            <div class="balance-row">
              <div class="balance-head">
                <span>${c.label}</span>
                <strong>${cnt} ser. (${pct}%)</strong>
              </div>
              <div class="balance-track">
                <div class="balance-fill" style="width:${pct}%; background:${c.color}"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  container.innerHTML = html;

  container.querySelectorAll('[data-select-day]').forEach(btn => {
    btn.addEventListener('click', () => {
      app.uiState.selectedPlanDay = Number(btn.dataset.selectDay);
      app.render();
    });
  });

  container.onclick = e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'open-guide') {
      app.openExerciseDetail(el.dataset.exId, `Wróć do planu (${dayMeta.short})`);
      return;
    }

    if (action === 'toggle-day-loc') {
      const nextLoc = dayPlan.location === 'gabinet' ? 'salon' : 'gabinet';
      store.setDayLocation(dayId, nextLoc);
      app.toast(`Zmieniono miejsce: ${LOCATIONS[nextLoc].icon} ${LOCATIONS[nextLoc].name}`);
      return;
    }

    if (action === 'edit-day-title') {
      app.openModal({
        title: `Nazwa dnia — ${dayMeta.full}`,
        bodyHtml: `
          <label class="field-label">Nazwa sesji</label>
          <input type="text" id="dayTitleInput" class="text-input" value="${escapeHtml(dayPlan.title)}" />
          <button class="btn btn-primary btn-block" id="btnSaveDayTitle" style="margin-top:14px">Zapisz nazwę</button>
        `,
        onBind(modalEl, close) {
          modalEl.querySelector('#btnSaveDayTitle').addEventListener('click', () => {
            const val = modalEl.querySelector('#dayTitleInput').value.trim();
            if (val) store.setDayTitle(dayId, val);
            close();
          });
        }
      });
      return;
    }

    if (action === 'train-this-day') {
      store.resetTodaySessionFromDay(dayId);
      app.navigate('today');
      app.toast(`Załadowano plan: ${dayMeta.full}!`);
      return;
    }

    if (action === 'add-plan-ex') {
      openAddToPlanModal(app, dayId, dayMeta.full);
      return;
    }

    if (action === 'move-up') {
      store.moveExerciseInDay(dayId, Number(el.dataset.idx), -1);
      return;
    }

    if (action === 'move-down') {
      store.moveExerciseInDay(dayId, Number(el.dataset.idx), 1);
      return;
    }

    if (action === 'remove-plan-ex') {
      store.removeExerciseFromDay(dayId, el.dataset.exId);
      return;
    }
  };
}

function openAddToPlanModal(app, dayId, dayFullName) {
  const existing = new Set(store.getDayPlan(dayId).exercises);
  const activeExercises = store.getActiveExercises().filter(e => !existing.has(e.id));

  app.openModal({
    title: `Dodaj do: ${dayFullName}`,
    bodyHtml: `
      <p class="muted" style="margin-bottom:10px">Lista pokazuje wyłącznie <strong>Aktywne</strong> ćwiczenia z bazy (możesz włączać/wyłączać ćwiczenia w zakładce <strong>Baza</strong>).</p>
      <input type="search" id="planExSearch" class="text-input" placeholder="Filtruj po nazwie lub partii..." style="margin-bottom:10px" />
      <div class="picker-list">
        ${activeExercises.length === 0 ? '<p class="muted">Wszystkie aktywne ćwiczenia są już w tym dniu.</p>' : activeExercises.map(ex => {
          const cat = CATEGORIES[ex.category];
          return `
            <button type="button" class="picker-item" data-add-ex="${ex.id}" data-search="${escapeHtml(normalizePl(ex.name + ' ' + (ex.aliases || '') + ' ' + cat.label))}">
              <div>
                <div class="picker-name">${escapeHtml(ex.name)}</div>
                <div class="picker-sub"><span style="color:${cat.color}">${cat.short}</span> • ${formatTarget(ex)} • przerwa ${ex.defaultRestSec}s</div>
              </div>
              <span class="picker-plus">+</span>
            </button>
          `;
        }).join('')}
      </div>
    `,
    onBind(modalEl, close) {
      const search = modalEl.querySelector('#planExSearch');
      search.addEventListener('input', () => {
        const q = normalizePl(search.value);
        modalEl.querySelectorAll('.picker-item').forEach(it => {
          it.style.display = !q || it.dataset.search.includes(q) ? '' : 'none';
        });
      });
      modalEl.querySelectorAll('[data-add-ex]').forEach(btn => {
        btn.addEventListener('click', () => {
          store.addExerciseToDay(dayId, btn.dataset.addEx);
          btn.remove();
          app.toast('Dodano ćwiczenie do planu!');
        });
      });
    }
  });
}

import { store, normalizePl } from '../store.js';
import { CATEGORIES, PHASES, EQUIPMENT } from '../data/exercises.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderLibraryView(container, app) {
  const all = store.getExercises();
  const activeCount = all.filter(e => e.active).length;
  const f = app.uiState.libraryFilter;
  if (!f.equipment) f.equipment = 'all';

  const filtered = all.filter(ex => {
    if (f.status === 'active' && !ex.active) return false;
    if (f.status === 'inactive' && ex.active) return false;
    if (f.phase !== 'all' && ex.phase !== Number(f.phase)) return false;
    if (f.category !== 'all' && ex.category !== f.category) return false;
    if (f.equipment !== 'all' && !(ex.equipment || []).includes(f.equipment)) return false;
    if (f.query) {
      const hay = normalizePl(`${ex.name} ${ex.aliases || ''} ${ex.recommendedResistance || ''} ${ex.safetyNote || ''} ${ex.instructions || ''}`);
      if (!hay.includes(normalizePl(f.query))) return false;
    }
    return true;
  });

  let html = `
    <div class="page-head-row">
      <div>
        <h1>Baza Ćwiczeń</h1>
        <p class="muted">Aktywne do wyboru: <strong>${activeCount}</strong> z ${all.length}</p>
      </div>
      <button class="btn btn-primary btn-sm" data-action="new-exercise">➕ Nowe</button>
    </div>

    <div class="card filter-card">
      <input type="search" id="libSearch" class="text-input" value="${escapeHtml(f.query)}" placeholder="Szukaj ćwiczenia, np. pompki, kettlebell, noga..." />

      <div class="filter-scroll" style="margin-top:10px">
        ${[
          ['all', `Wszystkie (${all.length})`],
          ['active', `Aktywne (${activeCount})`],
          ['inactive', `Ukryte (${all.length - activeCount})`]
        ].map(([val, lbl]) => `
          <button class="filter-chip ${f.status === val ? 'active' : ''}" data-filter-status="${val}">${lbl}</button>
        `).join('')}
      </div>

      <div class="filter-scroll" style="margin-top:8px">
        <button class="filter-chip ${f.phase === 'all' ? 'active' : ''}" data-filter-phase="all">Wszystkie fazy</button>
        ${Object.values(PHASES).map(p => `
          <button class="filter-chip ${String(f.phase) === String(p.id) ? 'active' : ''}" data-filter-phase="${p.id}">Faza ${p.id}</button>
        `).join('')}
      </div>

      <div class="filter-scroll" style="margin-top:8px">
        <button class="filter-chip ${f.category === 'all' ? 'active' : ''}" data-filter-cat="all">Wszystkie partie</button>
        ${Object.values(CATEGORIES).map(c => `
          <button class="filter-chip ${f.category === c.id ? 'active' : ''}" data-filter-cat="${c.id}">${c.short}</button>
        `).join('')}
      </div>

      <div class="filter-scroll" style="margin-top:8px">
        <button class="filter-chip ${f.equipment === 'all' ? 'active' : ''}" data-filter-eq="all">Każdy sprzęt</button>
        ${[
          ['mini_band', '4FIZJO Mini'],
          ['power_band', 'KUDDA 208'],
          ['kb', 'Kettlebell'],
          ['chair', 'Krzesło'],
          ['mat', 'Karimata']
        ].map(([k, lbl]) => `
          <button class="filter-chip ${f.equipment === k ? 'active' : ''}" data-filter-eq="${k}">${lbl}</button>
        `).join('')}
      </div>
    </div>

    ${f.phase !== 'all' && Number(f.phase) >= 2 ? `
      <div class="card phase-unlock-card">
        <div>
          <strong>${PHASES[f.phase].name}</strong>
          <p class="muted" style="font-size:0.86rem; margin-top:4px">Ćwiczenia z tej fazy są domyślnie ukryte. Włącz je dopiero po badaniu i zgodzie lekarza / fizjoterapeuty.</p>
        </div>
        <div class="btn-row" style="margin-top:10px">
          <button class="btn btn-secondary btn-sm" data-action="activate-phase" data-phase="${f.phase}">🔓 Aktywuj całą Fazę ${f.phase}</button>
          <button class="btn btn-ghost btn-sm" data-action="deactivate-phase" data-phase="${f.phase}">🔒 Ukryj Fazę ${f.phase}</button>
        </div>
      </div>
    ` : ''}

    <div class="lib-list">
      ${filtered.length === 0 ? `
        <div class="card empty-state">
          <p class="muted">Brak ćwiczeń pasujących do filtrów.</p>
        </div>
      ` : filtered.map(ex => {
        const cat = CATEGORIES[ex.category] || CATEGORIES.core;
        const ph = PHASES[ex.phase] || PHASES[1];
        const targetStr = ex.type === 'time'
          ? `${ex.defaultSets}×${ex.defaultDurationSec}s`
          : ex.type === 'weight_reps'
            ? `${ex.defaultSets}×${ex.defaultReps} (${ex.defaultWeightKg}kg)`
            : `${ex.defaultSets}×${ex.defaultReps}`;

        return `
          <div class="card lib-card ${ex.active ? '' : 'is-inactive'}" style="--cat-c:${cat.color}">
            <div class="lib-card-top">
              <div class="lib-card-info">
                <div class="ex-meta-tags">
                  <span class="tag-phase" style="color:${ph.badgeColor}; border-color:${ph.badgeColor}44">Faza ${ex.phase}</span>
                  <span class="tag-cat" style="color:${cat.color}">${cat.short}</span>
                  ${ex.isCustom ? '<span class="tag-custom">Własne</span>' : ''}
                </div>
                <h3 class="lib-ex-name ex-name-link" data-action="open-guide" data-ex-id="${ex.id}">${escapeHtml(ex.name)}</h3>
                <div class="lib-ex-meta">
                  <span>${targetStr}</span>
                  <span>•</span>
                  <span>⏱ Przerwa: <strong>${ex.defaultRestSec}s</strong></span>
                </div>
              </div>

              <label class="ios-switch" title="Aktywne do wyboru w planie">
                <input type="checkbox" data-action="toggle-active" data-ex-id="${ex.id}" ${ex.active ? 'checked' : ''} />
                <span class="ios-slider"></span>
              </label>
            </div>

            <div class="lib-safety-mini">🛡️ ${escapeHtml(ex.safetyNote)}</div>
            ${ex.recommendedResistance ? `<div class="ex-resist-mini" style="margin-top:6px">🎯 ${escapeHtml(ex.recommendedResistance)}</div>` : ''}

            <div class="lib-card-foot">
              <div class="eq-tags">
                ${(ex.equipment || []).map(eq => `<span class="eq-tag">${EQUIPMENT[eq] || eq}</span>`).join('')}
              </div>
              <div style="display:flex; gap:6px; flex-shrink:0">
                <button class="btn-guide-pill" data-action="open-guide" data-ex-id="${ex.id}">📖 Opis</button>
                <button class="btn btn-ghost btn-xs" data-action="edit-exercise" data-ex-id="${ex.id}">✏️ Edytuj</button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.innerHTML = html;

  const searchInp = container.querySelector('#libSearch');
  searchInp.addEventListener('input', () => {
    app.uiState.libraryFilter.query = searchInp.value;
    // Zachowaj fokus podczas wpisywania
    const pos = searchInp.selectionStart;
    app.render();
    const nextInp = document.querySelector('#libSearch');
    if (nextInp) {
      nextInp.focus();
      nextInp.setSelectionRange(pos, pos);
    }
  });

  container.querySelectorAll('[data-filter-status]').forEach(b => {
    b.addEventListener('click', () => { app.uiState.libraryFilter.status = b.dataset.filterStatus; app.render(); });
  });
  container.querySelectorAll('[data-filter-phase]').forEach(b => {
    b.addEventListener('click', () => { app.uiState.libraryFilter.phase = b.dataset.filterPhase; app.render(); });
  });
  container.querySelectorAll('[data-filter-cat]').forEach(b => {
    b.addEventListener('click', () => { app.uiState.libraryFilter.category = b.dataset.filterCat; app.render(); });
  });
  container.querySelectorAll('[data-filter-eq]').forEach(b => {
    b.addEventListener('click', () => { app.uiState.libraryFilter.equipment = b.dataset.filterEq; app.render(); });
  });

  container.onchange = e => {
    const sw = e.target.closest('[data-action="toggle-active"]');
    if (sw) {
      store.toggleExerciseActive(sw.dataset.exId);
    }
  };

  container.onclick = e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'open-guide') {
      app.openExerciseDetail(el.dataset.exId, 'Wróć do bazy');
      return;
    }

    if (action === 'new-exercise') {
      openExerciseEditorModal(app, null);
      return;
    }

    if (action === 'edit-exercise') {
      const ex = store.getExercise(el.dataset.exId);
      if (ex) openExerciseEditorModal(app, ex);
      return;
    }

    if (action === 'activate-phase') {
      const phaseNum = Number(el.dataset.phase);
      store.setPhaseActive(phaseNum, true);
      app.toast(`Odblokowano ćwiczenia Fazy ${phaseNum}!`);
      return;
    }

    if (action === 'deactivate-phase') {
      const phaseNum = Number(el.dataset.phase);
      store.setPhaseActive(phaseNum, false);
      app.toast(`Ukryto ćwiczenia Fazy ${phaseNum}.`);
      return;
    }
  };
}

function openExerciseEditorModal(app, existing) {
  const isEdit = Boolean(existing);
  const ex = existing || {
    name: '',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 30,
    defaultWeightKg: 8,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: '',
    instructions: ''
  };

  app.openModal({
    title: isEdit ? 'Edytuj ćwiczenie' : 'Nowe ćwiczenie (np. od fizjo)',
    bodyHtml: `
      <form id="exForm" class="modal-form">
        <label class="field-label">Nazwa ćwiczenia *</label>
        <input type="text" name="name" class="text-input" required value="${escapeHtml(ex.name)}" placeholder="np. Wspięcia izometryczne od fizjoterapeuty" />

        <div class="form-grid-2">
          <div>
            <label class="field-label">Partia / Cel</label>
            <select name="category" class="text-input">
              ${Object.values(CATEGORIES).map(c => `<option value="${c.id}" ${ex.category === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="field-label">Faza rehabilitacji</label>
            <select name="phase" class="text-input">
              ${Object.values(PHASES).map(p => `<option value="${p.id}" ${ex.phase === p.id ? 'selected' : ''}>Faza ${p.id}</option>`).join('')}
            </select>
          </div>
        </div>

        <label class="field-label">Typ pomiaru</label>
        <select name="type" id="exTypeSelect" class="text-input">
          <option value="reps" ${ex.type === 'reps' ? 'selected' : ''}>Powtórzenia (masa ciała / guma)</option>
          <option value="weight_reps" ${ex.type === 'weight_reps' ? 'selected' : ''}>Ciężar + Powtórzenia (Kettlebell)</option>
          <option value="time" ${ex.type === 'time' ? 'selected' : ''}>Czas w sekundach (Deska / Izometria / Rozciąganie)</option>
        </select>

        <div class="form-grid-2">
          <div>
            <label class="field-label">Domyślne serie</label>
            <input type="number" name="defaultSets" inputmode="numeric" class="text-input" min="1" max="15" value="${ex.defaultSets}" />
          </div>
          <div>
            <label class="field-label">⏱ Domyślna przerwa (sek.)</label>
            <input type="number" name="defaultRestSec" inputmode="numeric" class="text-input" min="5" max="600" value="${ex.defaultRestSec}" />
          </div>
        </div>

        <div class="form-grid-2">
          <div id="fieldRepsWrap" style="${ex.type === 'time' ? 'display:none' : ''}">
            <label class="field-label">Domyślne powtórzenia</label>
            <input type="number" name="defaultReps" inputmode="numeric" class="text-input" min="1" max="200" value="${ex.defaultReps || 10}" />
          </div>
          <div id="fieldTimeWrap" style="${ex.type === 'time' ? '' : 'display:none'}">
            <label class="field-label">Domyślny czas serii (sek.)</label>
            <input type="number" name="defaultDurationSec" inputmode="numeric" class="text-input" min="5" max="600" value="${ex.defaultDurationSec || 30}" />
          </div>
          <div id="fieldWeightWrap" style="${ex.type === 'weight_reps' ? '' : 'display:none'}">
            <label class="field-label">Domyślny ciężar KB (kg)</label>
            <input type="number" name="defaultWeightKg" inputmode="numeric" class="text-input" min="0" max="60" step="2" value="${ex.defaultWeightKg || 8}" />
          </div>
        </div>

        <label class="field-label">Sprzęt</label>
        <div class="eq-check-grid">
          ${Object.entries(EQUIPMENT).map(([k, lbl]) => `
            <label class="eq-check-pill">
              <input type="checkbox" name="equipment" value="${k}" ${(ex.equipment || []).includes(k) ? 'checked' : ''} />
              <span>${lbl}</span>
            </label>
          `).join('')}
        </div>

        <label class="field-label">🛡️ Uwaga bezpieczeństwa (Achilles / But)</label>
        <input type="text" name="safetyNote" class="text-input" value="${escapeHtml(ex.safetyNote)}" placeholder="np. Wykonywać siedząc, bez obciążania stopy" />

        <label class="field-label">Instrukcja wykonania</label>
        <textarea name="instructions" class="text-input" rows="3" placeholder="Krótki opis poprawnej techniki...">${escapeHtml(ex.instructions)}</textarea>

        <label class="perm-check-row" style="margin-top:4px">
          <input type="checkbox" name="active" ${ex.active ? 'checked' : ''} />
          <span>Widoczne jako <strong>Aktywne do wyboru</strong> w planie i treningu</span>
        </label>

        <div class="modal-actions-col" style="margin-top:12px">
          <button type="submit" class="btn btn-primary btn-block">💾 ${isEdit ? 'Zapisz zmiany' : 'Dodaj ćwiczenie do bazy'}</button>
          ${isEdit ? `<button type="button" class="btn btn-danger-ghost btn-block" id="btnDeleteEx">🗑️ Usuń ćwiczenie z bazy</button>` : ''}
        </div>
      </form>
    `,
    onBind(modalEl, close) {
      const form = modalEl.querySelector('#exForm');
      const typeSel = modalEl.querySelector('#exTypeSelect');
      const repsW = modalEl.querySelector('#fieldRepsWrap');
      const timeW = modalEl.querySelector('#fieldTimeWrap');
      const weightW = modalEl.querySelector('#fieldWeightWrap');

      typeSel.addEventListener('change', () => {
        const t = typeSel.value;
        repsW.style.display = t === 'time' ? 'none' : '';
        timeW.style.display = t === 'time' ? '' : 'none';
        weightW.style.display = t === 'weight_reps' ? '' : 'none';
      });

      form.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(form);
        const eq = fd.getAll('equipment');
        store.saveExercise({
          id: existing?.id,
          name: fd.get('name'),
          category: fd.get('category'),
          phase: Number(fd.get('phase')),
          type: fd.get('type'),
          defaultSets: Number(fd.get('defaultSets')),
          defaultReps: Number(fd.get('defaultReps')),
          defaultDurationSec: Number(fd.get('defaultDurationSec')),
          defaultWeightKg: Number(fd.get('defaultWeightKg')),
          defaultRestSec: Number(fd.get('defaultRestSec')),
          equipment: eq.length ? eq : ['none'],
          safetyNote: fd.get('safetyNote'),
          instructions: fd.get('instructions'),
          active: form.querySelector('input[name="active"]').checked
        });
        close();
        app.toast(isEdit ? 'Zaktualizowano ćwiczenie!' : 'Dodano nowe ćwiczenie do bazy!');
      });

      const delBtn = modalEl.querySelector('#btnDeleteEx');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          if (confirm(`Usunąć ćwiczenie "${ex.name}" z bazy i planu tygodniowego?`)) {
            store.deleteExercise(ex.id);
            close();
            app.toast('Usunięto ćwiczenie.');
          }
        });
      }
    }
  });
}

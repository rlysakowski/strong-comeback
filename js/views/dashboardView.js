import {
  store,
  APP_VERSION,
  ACHILLES_LIGHTS,
  EASE_LEVELS,
  MOTIVATION_SCALE,
  ENERGY_ANIMALS,
  SATISFACTION_SCALE,
  KB_WEIGHT_OPTIONS
} from '../store.js';
import { CATEGORIES, LOCATIONS, ALL_BAND_OPTIONS, getBandOption } from '../data/exercises.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderDashboardView(container, app) {
  const rpg = store.getRpgSummary();
  const m = rpg.metrics;
  const wb = store.getWellbeingCorrelations();
  const suggestions = store.getProgressionSuggestions();
  const hist28 = store.getActivityHistory(28);
  const hist7 = hist28.slice(-7);
  const maxSets7 = Math.max(8, ...hist7.map(d => d.sets));
  const logs = store.state.workoutLogs;
  const profile = store.state.profile;

  const activeDays28 = hist28.filter(d => d.workouts > 0).length;
  const engagementPct = Math.round((activeDays28 / 28) * 100);

  let html = `
    <div class="page-head-row">
      <div>
        <h1>Dashboard i Postęp</h1>
        <p class="muted">Zaangażowanie, wykonana praca i historia treningów.</p>
      </div>
      <button type="button" class="btn-settings-ico" data-action="open-settings" title="Ustawienia i Chmura" aria-label="Ustawienia i Chmura">⚙️</button>
    </div>

    <!-- KPI Zaangażowania i Pracy -->
    <div class="kpi-grid">
      <div class="card kpi-card">
        <div class="kpi-icon">🔥</div>
        <div class="kpi-val">${m.currentStreak} <span class="kpi-sub-inline">dni</span></div>
        <div class="kpi-lbl">Aktualna seria (rekord: ${m.bestStreak})</div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon">📅</div>
        <div class="kpi-val">${activeDays28}<span class="kpi-sub-inline">/28</span></div>
        <div class="kpi-lbl">Aktywne dni (${engagementPct}% miesiąca)</div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon">⚔️</div>
        <div class="kpi-val">${m.totalSets}</div>
        <div class="kpi-lbl">Wykonane serie (${m.totalWorkouts} sesji)</div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon">🏋️</div>
        <div class="kpi-val">${m.totalTonnageKg > 0 ? m.totalTonnageKg + ' kg' : m.totalReps}</div>
        <div class="kpi-lbl">${m.totalTonnageKg > 0 ? 'Łączny tonaż KB' : 'Łączne powtórzenia'}</div>
      </div>
    </div>

    <!-- Psychologia, Energia i Korelacje -->
    <div class="card wellbeing-card">
      <h3>🧠 Psychologia, Energia i Korelacje</h3>
      <div class="workload-grid" style="margin-top:10px">
        <div class="wl-stat">
          <span class="wl-val">${wb.avgMotivation != null ? wb.avgMotivation + '/5' : '—'}</span>
          <span class="wl-lbl">Ochota PRZED</span>
        </div>
        <div class="wl-stat">
          <span class="wl-val">${wb.avgSatisfaction != null ? wb.avgSatisfaction + '/5' : '—'}</span>
          <span class="wl-lbl">Zadowolenie PO</span>
        </div>
        <div class="wl-stat">
          <span class="wl-val" style="color:${wb.avgDelta != null && wb.avgDelta >= 0 ? '#10B981' : '#FBBF24'}">${wb.avgDelta != null ? (wb.avgDelta >= 0 ? '+' : '') + wb.avgDelta : '—'}</span>
          <span class="wl-lbl">Efekt Przełamania</span>
        </div>
        <div class="wl-stat">
          <span class="wl-val">${wb.avgEnergy != null ? ENERGY_ANIMALS[Math.round(wb.avgEnergy)].emoji + ' ' + wb.avgEnergy : '—'}</span>
          <span class="wl-lbl">Średnia Siła Dnia</span>
        </div>
      </div>

      <div class="animal-stats-strip">
        ${wb.animalCounts.map(a => `
          <div class="animal-stat-pill ${a.count > 0 ? 'has-val' : ''}" title="${a.name} (${a.val}/5): ${a.count} sesji">
            <span>${a.emoji}</span>
            <strong>${a.count}</strong>
          </div>
        `).join('')}
      </div>

      <div class="wellbeing-insight">💡 ${escapeHtml(wb.insight)}</div>
    </div>

    <!-- Silnik Progresji -->
    <div class="card">
      <h3>🧭 Rekomendacje Progresji</h3>
      <div class="suggestions-list" style="margin-top:10px">
        ${suggestions.map(s => `
          <div class="suggestion-item type-${s.type}">
            <div class="sug-icon">${s.icon}</div>
            <div>
              <div class="sug-title">${escapeHtml(s.title)}</div>
              <div class="sug-text">${escapeHtml(s.text)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Wykres ostatnich 7 dni -->
    <div class="card">
      <div class="card-header-row">
        <h3>📈 Praca w ostatnich 7 dniach</h3>
        <span class="muted" style="font-size:0.86rem">Serie / dzień</span>
      </div>
      <div class="bar-chart-7">
        ${hist7.map(d => {
          const pct = Math.round((d.sets / maxSets7) * 100);
          const isRest = d.isRestDay && d.sets === 0;
          return `
            <div class="bar-col">
              <div class="bar-val">${d.sets > 0 ? d.sets : (isRest ? '🛌' : '')}</div>
              <div class="bar-track">
                <div class="bar-fill ${d.sets > 0 ? 'has-val' : (isRest ? 'is-rest' : '')}" style="height:${isRest ? 22 : Math.max(4, pct)}%"></div>
              </div>
              <div class="bar-lbl">${d.weekday}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Heatmapa 28 dni -->
    <div class="card">
      <div class="card-header-row">
        <h3>🗓️ Mapa Zaangażowania (28 dni)</h3>
        <span class="muted" style="font-size:0.86rem">${activeDays28} aktywnych dni</span>
      </div>
      <div class="heatmap-grid" style="margin-top:10px">
        ${hist28.map((d, idx) => {
          let lvl = 0;
          if (d.sets >= 1 && d.sets < 10) lvl = 1;
          else if (d.sets >= 10 && d.sets < 18) lvl = 2;
          else if (d.sets >= 18) lvl = 3;
          const isRest = d.isRestDay && d.sets === 0;
          const isToday = idx === hist28.length - 1;
          return `
            <div class="hm-cell ${isRest ? 'lvl-rest' : 'lvl-' + lvl} ${isToday ? 'is-today' : ''}" title="${d.date}: ${isRest ? 'Rest Day (odpoczynek)' : d.sets + ' serii (' + d.xp + ' XP)'}">
              <span>${isRest ? '🛌' : d.dayNum}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="hm-legend">
        <span>Mniej</span>
        <span class="hm-dot lvl-0"></span>
        <span class="hm-dot lvl-rest" title="Rest Day"></span>
        <span class="hm-dot lvl-1"></span>
        <span class="hm-dot lvl-2"></span>
        <span class="hm-dot lvl-3"></span>
        <span>Więcej pracy</span>
      </div>
    </div>

    <!-- Rozkład wykonanej pracy wg partii -->
    <div class="card">
      <h3>⚖️ Wykonana Praca wg Obszarów</h3>
      <div class="balance-bars" style="margin-top:10px">
        ${Object.entries(m.categorySetsAll).map(([catId, cnt]) => {
          const c = CATEGORIES[catId];
          const pct = m.totalSets > 0 ? Math.round((cnt / m.totalSets) * 100) : 0;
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

    <!-- Historia ostatnich sesji -->
    <div class="card">
      <h3>📜 Ostatnie Treningi (${logs.length})</h3>
      ${logs.length === 0 ? `
        <p class="muted" style="margin-top:8px">Tutaj pojawi się dziennik Twoich ukończonych sesji wraz z oceną ćwiczeń i światełkami Achillesa.</p>
      ` : `
        <div class="history-list" style="margin-top:10px">
          ${logs.slice(0, 12).map(log => {
            if (log.isRestDay) {
              return `
                <div class="history-item history-item-rest">
                  <div class="history-top">
                    <div>
                      <div class="history-title">🛌 ${escapeHtml(log.title || 'Dzień Odpoczynku (Rest Day)')}</div>
                      <div class="muted" style="font-size:0.86rem">${log.date} • Regeneracja (seria zachowana 🔥)</div>
                    </div>
                    <button class="btn btn-ghost btn-xs" data-action="delete-rest-day" data-log-id="${log.id}">Usuń</button>
                  </div>
                  ${log.notes ? `<div class="history-note">„${escapeHtml(log.notes)}”</div>` : ''}
                </div>
              `;
            }
            const lightKey = log.achillesLight || (log.achillesPain >= 3 ? 'red' : log.achillesPain >= 1 ? 'orange' : 'green');
            const lt = ACHILLES_LIGHTS[lightKey] || ACHILLES_LIGHTS.green;
            const painClass = lightKey === 'red' ? 'pain-high' : lightKey === 'orange' ? 'pain-mid' : 'pain-ok';
            const locObj = log.location && LOCATIONS[log.location] ? LOCATIONS[log.location] : null;
            return `
              <div class="history-item">
                <div class="history-top">
                  <div>
                    <div class="history-title">
                      ${escapeHtml(log.title)}
                      ${locObj ? `<span class="loc-mini-pill loc-${locObj.id}">${locObj.icon} ${locObj.name}</span>` : ''}
                    </div>
                    <div class="muted" style="font-size:0.86rem">${log.date} • ~${log.durationMinutes} min • RPE ${log.rpe}/10${log.bonusCount > 0 ? ` • ⭐ ${log.bonusCount} bonus (+${log.bonusXp || log.bonusCount * 25} XP)` : ''}</div>
                  </div>
                  <span class="xp-pill small">+${log.xpEarned} XP</span>
                </div>
                <div class="history-stats">
                  <span>${log.totalSets} serii</span>
                  <span>${log.totalReps} powt.</span>
                  ${log.totalTonnageKg > 0 ? `<span>🏋️ ${log.totalTonnageKg} kg</span>` : ''}
                  <span class="pain-pill ${painClass}">${lt.emoji} Achilles: ${lt.short}</span>
                </div>
                ${(log.preMotivation != null || log.preEnergy != null || log.postSatisfaction != null) ? `
                  <div class="history-mood-row">
                    ${log.preMotivation != null ? `<span>${MOTIVATION_SCALE[log.preMotivation]?.emoji || ''} Ochota: ${log.preMotivation}/5</span>` : ''}
                    ${log.preEnergy != null ? `<span>${ENERGY_ANIMALS[log.preEnergy]?.emoji || ''} ${ENERGY_ANIMALS[log.preEnergy]?.name || ''} (${log.preEnergy}/5)</span>` : ''}
                    ${log.postSatisfaction != null ? `<span>${SATISFACTION_SCALE[log.postSatisfaction]?.emoji || ''} Zadowolenie: ${log.postSatisfaction}/5</span>` : ''}
                  </div>
                ` : ''}
                ${(log.entries || []).length > 0 ? `
                  <div class="hist-ex-list">
                    ${log.entries.map(en => {
                      const eLt = ACHILLES_LIGHTS[en.achillesLight || 'green'];
                      const eEase = en.ease ? EASE_LEVELS[en.ease] : null;
                      const kbW = en.weightKg || Math.max(0, ...(en.sets || []).map(s => Number(s.weightKg) || 0));
                      const hasAsym = (en.sets || []).some(s => s.repsR != null && s.repsL != null && s.repsR !== s.repsL);
                      const plSummary = hasAsym
                        ? ' (' + (en.sets || []).map(s => `${s.repsR}P/${s.repsL}L`).join(', ') + ')'
                        : '';
                      const holdTag = en.holdSec > 0 ? ` • ⏳ ${en.holdSec}s` : '';
                      const bonusBadge = en.isBonus ? ' <span class="tag-bonus">⭐ Bonus</span>' : '';
                      const bandObj = getBandOption(en.bandUsed);
                      const bandPill = bandObj ? ` <span class="hist-kb" style="background:rgba(56,189,248,0.16); color:#7DD3FC">${bandObj.emoji} ${escapeHtml(bandObj.label)}</span>` : '';
                      return `
                        <div class="hist-ex-mini">
                          <span>${eLt.emoji} <strong>${escapeHtml(en.exerciseName)}</strong>${bonusBadge}${plSummary}${kbW > 0 ? ` <span class="hist-kb">${kbW} kg</span>` : ''}${bandPill}${holdTag}${eEase ? ` • ${eEase.emoji} ${eEase.label}` : ''}</span>
                          ${en.note ? `<div class="hist-ex-note">„${escapeHtml(en.note)}”</div>` : ''}
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : ''}
                ${log.notes ? `<div class="history-note">Ogólna notatka: „${escapeHtml(log.notes)}”</div>` : ''}
                <div style="margin-top:10px">
                  <button class="btn btn-secondary btn-xs btn-block" data-action="edit-log" data-log-id="${log.id}">
                    ✏️ Oceń ćwiczenia / Edytuj trening
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>

    <!-- Podręczny skrót do Ustawień i Chmury -->
    <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:13px 15px">
      <div>
        <div style="font-weight:800; font-size:0.94rem">⚙️ Ustawienia, Chmura & Aktualizacje</div>
        <div class="muted" style="font-size:0.82rem; margin-top:2px">GitHub Sync, kopia Savegame, stoper, rozmiar tekstu • v${APP_VERSION}</div>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-action="open-settings">Otwórz</button>
    </div>
  `;

  container.innerHTML = html;

  container.querySelectorAll('[data-action="open-settings"]').forEach(btn => {
    btn.addEventListener('click', () => app.openSettings('Wróć do Postępu'));
  });

  // Edycja i ocena ćwiczeń dla zapisanego treningu (w tym dzisiejszego!)
  container.querySelectorAll('[data-action="edit-log"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const log = store.state.workoutLogs.find(l => l.id === btn.dataset.logId);
      if (log) openEditLogModal(app, log);
    });
  });

  container.querySelectorAll('[data-action="delete-rest-day"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (store.removeRestDay(btn.dataset.logId)) {
        app.toast('Usunięto wpis Rest Day.');
      }
    });
  });
}

// Modal: Ocena każdego ćwiczenia i edycja zapisanego treningu (w tym dzisiejszego!)
function openEditLogModal(app, log) {
  const existingIds = new Set((log.entries || []).map(e => e.exerciseId));
  const addable = store.getActiveExercises().filter(e => !existingIds.has(e.id));

  app.openModal({
    title: `✏️ Oceń trening (${log.date})`,
    bodyHtml: `
      <div class="form-grid-2" style="margin-bottom:12px">
        <div>
          <label class="field-label">⏱ Czas trwania (min)</label>
          <input type="number" inputmode="numeric" id="editLogDur" class="text-input" min="1" max="240" value="${log.durationMinutes}" />
        </div>
        <div>
          <label class="field-label">💪 Ogólne RPE (1–10)</label>
          <input type="number" inputmode="numeric" id="editLogRpe" class="text-input" min="1" max="10" value="${log.rpe}" />
        </div>
      </div>

      <!-- Ocena Psychologii i Energii dla tej sesji -->
      <div class="log-edit-card" style="border-color:rgba(56,189,248,0.35)">
        <div class="log-edit-title">🧠 Nastawienie i Energia tego dnia</div>
        <div style="margin-top:8px">
          <label class="field-label">🔥 Ochota PRZED treningiem (0–5)</label>
          <select id="editLogMot" class="text-input">
            <option value="">— nie oceniono —</option>
            ${MOTIVATION_SCALE.map(m => `<option value="${m.val}" ${log.preMotivation === m.val ? 'selected' : ''}>${m.emoji} ${m.val}/5 — ${m.label}</option>`).join('')}
          </select>
        </div>
        <div style="margin-top:8px">
          <label class="field-label">⚡ Siła / Energia dnia (0–5)</label>
          <select id="editLogEnergy" class="text-input">
            <option value="">— nie oceniono —</option>
            ${ENERGY_ANIMALS.map(a => `<option value="${a.val}" ${log.preEnergy === a.val ? 'selected' : ''}>${a.emoji} ${a.name} (${a.val}/5) — ${a.desc}</option>`).join('')}
          </select>
        </div>
        <div style="margin-top:8px">
          <label class="field-label">😊 Zadowolenie PO treningu (0–5)</label>
          <select id="editLogSat" class="text-input">
            <option value="">— nie oceniono —</option>
            ${SATISFACTION_SCALE.map(s => `<option value="${s.val}" ${log.postSatisfaction === s.val ? 'selected' : ''}>${s.emoji} ${s.val}/5 — ${s.label}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="field-label" style="color:#FBBF24; margin-bottom:8px">Ocena każdego ćwiczenia (światełka + łatwość + ciężar KB + uwaga):</div>

      <div id="editEntriesList">
        ${(log.entries || []).map((en, idx) => {
          const curLight = en.achillesLight || 'green';
          const curEase = en.ease || '';
          const curKb = en.weightKg || Math.max(0, ...(en.sets || []).map(s => Number(s.weightKg) || 0));
          return `
            <div class="log-edit-card" data-entry-idx="${idx}">
              <div class="log-edit-title">${escapeHtml(en.exerciseName)}</div>

              <div class="fb-row" style="margin-top:8px">
                <span class="fb-lbl">Łatwość:</span>
                <div class="fb-pills">
                  ${Object.values(EASE_LEVELS).map(lv => `
                    <button type="button" class="fb-pill ${curEase === lv.id ? 'active' : ''}" data-pick-ease="${lv.id}">${lv.emoji} ${lv.label}</button>
                  `).join('')}
                </div>
              </div>

              <div class="fb-row" style="margin-top:8px">
                <span class="fb-lbl">Achilles:</span>
                <div class="fb-pills">
                  ${Object.values(ACHILLES_LIGHTS).map(lt => `
                    <button type="button" class="fb-pill light-${lt.id} ${curLight === lt.id ? 'active' : ''}" data-pick-light="${lt.id}">${lt.emoji} ${lt.short}</button>
                  `).join('')}
                </div>
              </div>

              <div class="form-grid-2" style="margin-top:8px; align-items:end">
                <div>
                  <label class="field-label">🏋️ Ciężar Kettlebella</label>
                  <select class="text-input entry-kb-inp">
                    <option value="0" ${curKb === 0 ? 'selected' : ''}>Brak (0 kg)</option>
                    ${KB_WEIGHT_OPTIONS.map(opt => `<option value="${opt.kg}" ${(curKb === 10 ? 12 : curKb) === opt.kg ? 'selected' : ''}>${opt.label}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="field-label">🎗️ Użyta guma (4FIZJO / KUDDA)</label>
                  <select class="text-input entry-band-inp">
                    <option value="none" ${!en.bandUsed ? 'selected' : ''}>Brak gumy</option>
                    ${ALL_BAND_OPTIONS.map(opt => `<option value="${opt.id}" ${en.bandUsed === opt.id ? 'selected' : ''}>${opt.emoji} ${opt.label}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div style="margin-top:8px">
                <label class="field-label">Uwaga do ćwiczenia</label>
                <input type="text" class="text-input entry-note-inp" value="${escapeHtml(en.note || '')}" placeholder="np. pękła guma, nacisk w bucie..." />
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${addable.length > 0 ? `
        <div style="margin-top:12px">
          <label class="field-label">➕ Dopisz pominięte ćwiczenie (np. Pompki)</label>
          <select id="editLogAddEx" class="text-input">
            <option value="">— nie dopisuj —</option>
            ${addable.map(ex => `<option value="${ex.id}">${escapeHtml(ex.name)}</option>`).join('')}
          </select>
        </div>
      ` : ''}

      <div style="margin-top:12px">
        <label class="field-label">📝 Notatka ogólna do treningu</label>
        <textarea id="editLogNotes" class="text-input" rows="2">${escapeHtml(log.notes || '')}</textarea>
      </div>

      <label class="perm-check-row" style="margin-top:10px">
        <input type="checkbox" id="cbEditHideRed" />
        <span>Ukryj w Bazie ćwiczenia oznaczone <strong>🔴 Stop</strong> (na razie rezygnujemy)</span>
      </label>

      <button class="btn btn-primary btn-lg btn-block" id="btnSaveEditedLog" style="margin-top:14px">💾 Zapisz oceny treningu</button>
    `,
    onBind(modalEl, close) {
      const states = (log.entries || []).map(en => ({
        ease: en.ease || null,
        achillesLight: en.achillesLight || 'green'
      }));

      modalEl.querySelectorAll('.log-edit-card').forEach(card => {
        const idx = Number(card.dataset.entryIdx);
        card.querySelectorAll('[data-pick-ease]').forEach(btn => {
          btn.addEventListener('click', () => {
            const val = btn.dataset.pickEase;
            states[idx].ease = states[idx].ease === val ? null : val;
            card.querySelectorAll('[data-pick-ease]').forEach(b => b.classList.toggle('active', b.dataset.pickEase === states[idx].ease));
          });
        });
        card.querySelectorAll('[data-pick-light]').forEach(btn => {
          btn.addEventListener('click', () => {
            const val = btn.dataset.pickLight;
            states[idx].achillesLight = val;
            card.querySelectorAll('[data-pick-light]').forEach(b => b.classList.toggle('active', b.dataset.pickLight === val));
          });
        });
      });

      modalEl.querySelector('#btnSaveEditedLog').addEventListener('click', () => {
        const entriesPatch = Array.from(modalEl.querySelectorAll('.log-edit-card')).map(card => {
          const idx = Number(card.dataset.entryIdx);
          return {
            index: idx,
            ease: states[idx].ease,
            achillesLight: states[idx].achillesLight,
            weightKg: Number(card.querySelector('.entry-kb-inp').value) || 0,
            bandUsed: card.querySelector('.entry-band-inp')?.value || 'none',
            note: card.querySelector('.entry-note-inp').value
          };
        });
        const durationMinutes = Number(modalEl.querySelector('#editLogDur').value) || log.durationMinutes;
        const rpe = Number(modalEl.querySelector('#editLogRpe').value) || log.rpe;
        const motVal = modalEl.querySelector('#editLogMot').value;
        const energyVal = modalEl.querySelector('#editLogEnergy').value;
        const satVal = modalEl.querySelector('#editLogSat').value;
        const notes = modalEl.querySelector('#editLogNotes').value;
        const addExerciseId = modalEl.querySelector('#editLogAddEx')?.value || null;
        const deactivateRed = modalEl.querySelector('#cbEditHideRed')?.checked || false;

        store.updateWorkoutLog(log.id, {
          durationMinutes,
          rpe,
          preMotivation: motVal === '' ? null : Number(motVal),
          preEnergy: energyVal === '' ? null : Number(energyVal),
          postSatisfaction: satVal === '' ? null : Number(satVal),
          notes,
          entriesPatch,
          addExerciseId,
          deactivateRed
        });
        close();
        app.toast('✅ Zapisano oceny treningu!');
      });
    }
  });
}


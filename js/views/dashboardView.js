import { store, APP_VERSION } from '../store.js';
import { CATEGORIES } from '../data/exercises.js';
import { sound } from '../audio.js';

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
  const suggestions = store.getProgressionSuggestions();
  const hist28 = store.getActivityHistory(28);
  const hist7 = hist28.slice(-7);
  const maxSets7 = Math.max(8, ...hist7.map(d => d.sets));
  const logs = store.state.workoutLogs;
  const profile = store.state.profile;

  const activeDays28 = hist28.filter(d => d.workouts > 0).length;
  const engagementPct = Math.round((activeDays28 / 28) * 100);

  let html = `
    <div class="page-head">
      <h1>Dashboard i Postęp</h1>
      <p class="muted">Zaangażowanie, wykonana praca i inteligentna progresja.</p>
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
          return `
            <div class="bar-col">
              <div class="bar-val">${d.sets > 0 ? d.sets : ''}</div>
              <div class="bar-track">
                <div class="bar-fill ${d.sets > 0 ? 'has-val' : ''}" style="height:${Math.max(4, pct)}%"></div>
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
          const isToday = idx === hist28.length - 1;
          return `
            <div class="hm-cell lvl-${lvl} ${isToday ? 'is-today' : ''}" title="${d.date}: ${d.sets} serii (${d.xp} XP)">
              <span>${d.dayNum}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="hm-legend">
        <span>Mniej</span>
        <span class="hm-dot lvl-0"></span>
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
        <p class="muted" style="margin-top:8px">Tutaj pojawi się dziennik Twoich ukończonych sesji wraz z monitorowaniem bólu ścięgna Achillesa.</p>
      ` : `
        <div class="history-list" style="margin-top:10px">
          ${logs.slice(0, 12).map(log => {
            const painClass = log.achillesPain >= 3 ? 'pain-high' : log.achillesPain >= 1 ? 'pain-mid' : 'pain-ok';
            return `
              <div class="history-item">
                <div class="history-top">
                  <div>
                    <div class="history-title">${escapeHtml(log.title)}</div>
                    <div class="muted" style="font-size:0.86rem">${log.date} • ~${log.durationMinutes} min • RPE ${log.rpe}/10</div>
                  </div>
                  <span class="xp-pill small">+${log.xpEarned} XP</span>
                </div>
                <div class="history-stats">
                  <span>${log.totalSets} serii</span>
                  <span>${log.totalReps} powt.</span>
                  ${log.totalTonnageKg > 0 ? `<span>${log.totalTonnageKg} kg</span>` : ''}
                  <span class="pain-pill ${painClass}">Achilles: ${log.achillesPain}/10</span>
                </div>
                ${log.notes ? `<div class="history-note">„${escapeHtml(log.notes)}”</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>

    <!-- Pancerny Sejf Savegame (Ochrona Postępu) -->
    <div class="card vault-card">
      <div class="card-header-row">
        <h3>🛡️ Sejf Savegame (Ochrona Postępu)</h3>
        <span class="tag-phase" style="color:#10B981; border-color:#10B98155">v${APP_VERSION}</span>
      </div>
      <p class="muted" style="font-size:0.88rem; margin-top:6px">
        Twój postęp zapisuje się podwójnie: <strong>LocalStorage + Sejf IndexedDB</strong>. Aktualizacje aplikacji pod tym samym adresem <strong>nie usuwają wyników</strong>.
      </p>
      <div class="vault-status-row">
        <span>Ostatnia kopia zewnętrzna:</span>
        <strong>${profile.lastBackupAt ? profile.lastBackupAt.slice(0, 10) : 'jeszcze nie wykonano'}</strong>
      </div>

      <div class="btn-row" style="margin-top:12px">
        <button class="btn btn-primary btn-sm" data-action="export-backup">📤 Zapisz / Udostępnij Savegame</button>
        <button class="btn btn-secondary btn-sm" data-action="copy-savecode">📋 Kopiuj Kod Savegame</button>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-secondary btn-sm" data-action="paste-savecode">🔑 Wklej Kod Savegame</button>
        <label class="btn btn-secondary btn-sm" style="cursor:pointer; text-align:center">
          📂 Wczytaj plik (.json)
          <input type="file" id="importBackupInput" accept="application/json,.json" style="display:none" />
        </label>
      </div>
      <p class="muted" style="font-size:0.84rem; margin-top:10px">
        Na iPhonie kliknij <strong>Zapisz / Udostępnij</strong>, żeby wrzucić plik kopii prosto do <strong>iCloud Drive / Plików</strong>, albo <strong>Kopiuj Kod</strong> i wklej do <strong>Notatek Apple</strong>. W ten sposób przeniesiesz swój Savegame na dowolny nowy adres lub nowy telefon!
      </p>
    </div>

    <!-- Ustawienia -->
    <div class="card settings-card">
      <h3>⚙️ Ustawienia</h3>

      <div style="margin-top:12px">
        <strong>🔤 Rozmiar tekstu (czytelność)</strong>
        <div class="muted" style="font-size:0.86rem; margin-top:2px">Dopasuj wielkość napisów w całej aplikacji</div>
        <div class="font-scale-group">
          ${[
            ['md', 'Średni'],
            ['lg', 'Duży'],
            ['xl', 'Bardzo duży']
          ].map(([key, label]) => `
            <button type="button" class="preset-chip ${(profile.fontScale || 'lg') === key ? 'active' : ''}" data-font-scale="${key}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="setting-row">
        <div>
          <strong>🔔 Alarmy dźwiękowe stopera</strong>
          <div class="muted" style="font-size:0.86rem">Sygnał 10s przed, 3-2-1 i głośny gong na koniec przerwy / deski</div>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="toggleSound" ${profile.soundEnabled ? 'checked' : ''} />
          <span class="ios-slider"></span>
        </label>
      </div>

      <div style="margin-top:14px">
        <strong>🔊 Głośność alarmu stopera</strong>
        <div class="font-scale-group" style="grid-template-columns: repeat(2, 1fr)">
          ${[
            ['normal', 'Normalna'],
            ['loud', 'Głośna (z maty)']
          ].map(([key, label]) => `
            <button type="button" class="preset-chip ${(profile.soundVolume || 'loud') === key ? 'active' : ''}" data-sound-vol="${key}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="setting-row">
        <div>
          <strong>🔁 Auto-start kolejnej serii na czas (bez dotykania telefonu)</strong>
          <div class="muted" style="font-size:0.86rem">Gdy kończy się przerwa (np. w Desce), od razu startuje odliczanie na powrót do pozycji i kolejna seria</div>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="toggleAutoChain" ${profile.autoChainTimedSets !== false ? 'checked' : ''} />
          <span class="ios-slider"></span>
        </label>
      </div>

      <div style="margin-top:14px">
        <strong>⏱ Czas na ustawienie pozycji przed deską / rozciąganiem</strong>
        <div class="muted" style="font-size:0.86rem; margin-top:2px">Po kliknięciu ⏱ masz chwilę, by odłożyć iPhone'a na matę</div>
        <div class="font-scale-group">
          ${[
            [0, '0s (od razu)'],
            [5, '5 sek.'],
            [10, '10 sek.']
          ].map(([sec, label]) => `
            <button type="button" class="preset-chip ${Number(profile.prepLeadSec ?? 5) === sec ? 'active' : ''}" data-prep-sec="${sec}">${label}</button>
          `).join('')}
        </div>
      </div>

      <button class="btn btn-secondary btn-sm btn-block" style="margin-top:14px" data-action="test-sound">
        🔊 Testuj dźwięk zakończenia stopera
      </button>

      <button class="btn btn-ghost btn-sm btn-block" style="margin-top:10px" data-action="force-update">
        🔄 Pobierz najnowszą wersję aplikacji (bezpieczne dla Savegame)
      </button>
    </div>
  `;

  container.innerHTML = html;

  container.querySelectorAll('[data-font-scale]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.updateProfile({ fontScale: btn.dataset.fontScale });
      app.toast('Zmieniono rozmiar tekstu!');
    });
  });

  container.querySelectorAll('[data-sound-vol]').forEach(btn => {
    btn.addEventListener('click', () => {
      sound.unlock();
      store.updateProfile({ soundVolume: btn.dataset.soundVol });
      sound.volume = btn.dataset.soundVol === 'normal' ? 0.55 : 0.95;
      sound.playTimerComplete();
    });
  });

  container.querySelectorAll('[data-prep-sec]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.updateProfile({ prepLeadSec: Number(btn.dataset.prepSec) });
      app.toast(`Czas na ustawienie: ${btn.dataset.prepSec}s`);
    });
  });

  container.querySelector('[data-action="test-sound"]').addEventListener('click', () => {
    sound.unlock();
    sound.enabled = true;
    sound.playTimerComplete();
    app.toast('🔔 Tak brzmi sygnał końca przerwy / serii!');
  });

  container.querySelector('[data-action="force-update"]').addEventListener('click', async () => {
    app.toast('🔄 Sprawdzam aktualizację (Savegame jest bezpieczny)...');
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.update().catch(() => {})));
      }
    } catch {}
    window.location.reload();
  });

  const soundCb = container.querySelector('#toggleSound');
  soundCb.addEventListener('change', () => {
    sound.enabled = soundCb.checked;
    store.updateProfile({ soundEnabled: soundCb.checked });
    if (soundCb.checked) sound.playSetDone();
  });

  const autoChainCb = container.querySelector('#toggleAutoChain');
  autoChainCb.addEventListener('change', () => {
    store.updateProfile({ autoChainTimedSets: autoChainCb.checked });
    app.toast(autoChainCb.checked ? '🔁 Włączono automatyczne przejście do kolejnej serii!' : 'Wyłączono auto-start kolejnych serii.');
  });

  container.querySelector('[data-action="export-backup"]').addEventListener('click', async () => {
    const json = store.exportJson();
    const fileName = `strong-comeback-savegame-${new Date().toISOString().slice(0, 10)}.json`;
    const file = typeof File !== 'undefined' ? new File([json], fileName, { type: 'application/json' }) : null;

    // Na iPhone 15 Pro Max (iOS Safari) użyj natywnego menu Udostępnij -> Zapisz w Plikach / iCloud!
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: 'Strong Comeback — Savegame',
          text: 'Kopia zapasowa postępów z aplikacji Strong Comeback',
          files: [file]
        });
        store.markBackupDone();
        app.toast('🛡️ Zapisano kopię Savegame!');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    store.markBackupDone();
    app.toast('🛡️ Pobrano plik kopii Savegame (JSON)!');
  });

  container.querySelector('[data-action="copy-savecode"]').addEventListener('click', async () => {
    const code = store.exportSaveCode();
    try {
      await navigator.clipboard.writeText(code);
      store.markBackupDone();
      app.toast('📋 Skopiowano Kod Savegame! Wklej go np. do Notatek Apple.');
    } catch {
      app.openModal({
        title: '📋 Twój Kod Savegame',
        bodyHtml: `
          <p class="muted" style="margin-bottom:8px">Zaznacz cały kod poniżej i skopiuj do Notatek Apple:</p>
          <textarea class="text-input" rows="5" readonly id="saveCodeOut">${escapeHtml(code)}</textarea>
          <button class="btn btn-primary btn-block" id="btnSelectSaveCode" style="margin-top:12px">Zaznacz wszystko</button>
        `,
        onBind(modalEl) {
          modalEl.querySelector('#btnSelectSaveCode').addEventListener('click', () => {
            const ta = modalEl.querySelector('#saveCodeOut');
            ta.select();
            document.execCommand?.('copy');
            store.markBackupDone();
            app.toast('Skopiowano Kod Savegame!');
          });
        }
      });
    }
  });

  container.querySelector('[data-action="paste-savecode"]').addEventListener('click', () => {
    app.openModal({
      title: '🔑 Wczytaj Kod Savegame',
      bodyHtml: `
        <p class="muted" style="margin-bottom:10px">Wklej wcześniej skopiowany Kod Savegame (zaczynający się od <code>ZP1:</code>) albo zawartość pliku JSON:</p>
        <textarea id="pasteSaveCodeInp" class="text-input" rows="5" placeholder="ZP1:eyJ2ZXJzaW9uIj..."></textarea>
        <button class="btn btn-primary btn-block" id="btnApplySaveCode" style="margin-top:14px">🛡️ Przywróć mój Savegame</button>
      `,
      onBind(modalEl, close) {
        modalEl.querySelector('#btnApplySaveCode').addEventListener('click', () => {
          const val = modalEl.querySelector('#pasteSaveCodeInp').value;
          try {
            store.importSaveCode(val);
            close();
            app.toast('🛡️ Przywrócono cały postęp z Kodu Savegame!');
          } catch (err) {
            app.toast('Błąd kodu: ' + err.message);
          }
        });
      }
    });
  });

  const impInput = container.querySelector('#importBackupInput');
  impInput.addEventListener('change', async () => {
    const file = impInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      store.importJson(text);
      app.toast('Przywrócono dane z kopii zapasowej!');
    } catch (err) {
      app.toast('Błąd pliku kopii: ' + err.message);
    }
    impInput.value = '';
  });
}

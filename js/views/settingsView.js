import { store, APP_VERSION } from '../store.js';
import { sound } from '../audio.js';
import { cloudSync } from '../cloudSync.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderSettingsView(container, app) {
  const profile = store.state.profile;
  const backLabel = app.settingsContext?.backLabel || 'Wróć';

  const html = `
    <div class="detail-topbar">
      <button class="btn btn-secondary btn-sm" data-action="close-settings">← ${escapeHtml(backLabel)}</button>
      <span class="tag-phase" style="color:#10B981; border-color:#10B98155">v${APP_VERSION}</span>
    </div>

    <div class="page-head" style="margin-top:4px">
      <h1>⚙️ Ustawienia i Chmura</h1>
      <p class="muted">Synchronizacja postępów, aktualizacje aplikacji i konfiguracja treningu.</p>
    </div>

    <!-- 1. Chmura GitHub (Synchronizacja Savegame) -->
    <div class="card vault-card">
      <div class="card-header-row">
        <h3>☁️ Chmura GitHub (Savegame)</h3>
        <strong style="font-size:0.86rem; color:${cloudSync.isConfigured() ? '#6EE7B7' : '#FBBF24'}">
          ${cloudSync.isConfigured() ? '🟢 Połączona' : '⚪ Wyłączona'}
        </strong>
      </div>

      <div class="cloud-sync-box">
        ${cloudSync.isConfigured() ? `
          <div class="muted" style="font-size:0.86rem">
            Repozytorium: <strong>${escapeHtml(cloudSync.config.owner)}/${escapeHtml(cloudSync.config.repo)}</strong>
            ${cloudSync.config.lastSyncAt ? `<br/>Ostatnia synchronizacja: <strong>${cloudSync.config.lastSyncAt.slice(0, 16).replace('T', ' ')}</strong>` : ''}
          </div>
          ${cloudSync.config.lastError ? `<div style="color:#FDA4AF; font-size:0.84rem; margin-top:6px">⚠️ ${escapeHtml(cloudSync.config.lastError)}</div>` : ''}
          <div class="btn-row" style="margin-top:10px">
            <button class="btn btn-primary btn-sm" data-action="cloud-push">☁️ Wyślij teraz</button>
            <button class="btn btn-secondary btn-sm" data-action="cloud-pull">⬇️ Pobierz z chmury</button>
            <button class="btn btn-ghost btn-sm" data-action="cloud-setup">⚙️ Zmień</button>
          </div>
        ` : `
          <p class="muted" style="font-size:0.86rem">
            Podłącz prywatne repozytorium <strong>strong-comeback-save</strong> na GitHubie — po każdym treningu Twój Savegame sam zapisze się w chmurze.
          </p>
          <button class="btn btn-primary btn-sm btn-block" style="margin-top:10px" data-action="cloud-setup">
            ☁️ Podłącz prywatny GitHub Sync
          </button>
        `}
      </div>

      <button class="btn btn-secondary btn-sm btn-block" style="margin-top:10px" data-action="copy-coach-report">
        📋 Kopiuj Raport dla Trenera
      </button>
    </div>

    <!-- 2. Aktualizacja aplikacji (kod PWA) -->
    <div class="card">
      <div class="card-header-row">
        <h3>🔄 Aktualizacja aplikacji</h3>
        <span class="tag-phase" style="color:#38BDF8; border-color:#38BDF855">Wersja ${APP_VERSION}</span>
      </div>
      <p class="muted" style="font-size:0.86rem; margin-top:6px">
        Pobiera najnowszą wersję aplikacji z GitHub Pages i odświeża pamięć podręczną. Twój lokalny Savegame i historia treningów pozostają w 100% bezpieczne.
      </p>
      <button class="btn btn-primary btn-sm btn-block" style="margin-top:12px" data-action="force-update">
        🔄 Pobierz najnowszą wersję aplikacji
      </button>
    </div>

    <!-- 3. Lokalny Sejf Savegame (Kopie offline) -->
    <div class="card">
      <h3>🛡️ Lokalny Sejf Savegame (Offline)</h3>
      <div class="vault-status-row">
        <span>Ochrona lokalna (LocalStorage + IndexedDB):</span>
        <strong style="color:#6EE7B7">Aktywna</strong>
      </div>
      <div class="btn-row" style="margin-top:10px">
        <button class="btn btn-secondary btn-sm" data-action="export-backup">📤 Zapisz plik (.json)</button>
        <label class="btn btn-secondary btn-sm" style="cursor:pointer; text-align:center">
          📂 Wczytaj (.json)
          <input type="file" id="importBackupInput" accept="application/json,.json" style="display:none" />
        </label>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-secondary btn-sm" data-action="copy-savecode">🔑 Kopiuj Kod Savegame</button>
        <button class="btn btn-secondary btn-sm" data-action="paste-savecode">📥 Wklej Kod</button>
      </div>
    </div>

    <!-- 4. Ustawienia treningu, dźwięku i czytelności -->
    <div class="card settings-card">
      <h3>🎛️ Ekran, Stoper i Czytelność</h3>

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
          <strong>💡 Nie wygaszaj ekranu podczas treningu</strong>
          <div class="muted" style="font-size:0.86rem">Utrzymuje ekran iPhone'a wybudzony przez całą aktywną sesję (również w ćwiczeniach bez timera). Wyłącz żółty Tryb niskiego zużycia energii!</div>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="toggleWakeLock" ${profile.keepScreenAwake !== false ? 'checked' : ''} />
          <span class="ios-slider"></span>
        </label>
      </div>

      <div class="setting-row">
        <div>
          <strong>🔔 Alarmy dźwiękowe stopera i Pikacza</strong>
          <div class="muted" style="font-size:0.86rem">Sygnał 10s przed, 3-2-1, pikanie powtórzeń i głośny gong na koniec</div>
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
          <div class="muted" style="font-size:0.86rem">Gdy kończy się przerwa, od razu startuje odliczanie na powrót do pozycji i kolejna seria</div>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="toggleAutoChain" ${profile.autoChainTimedSets !== false ? 'checked' : ''} />
          <span class="ios-slider"></span>
        </label>
      </div>

      <div style="margin-top:14px">
        <strong>⏱ Czas na ustawienie pozycji przed serią</strong>
        <div class="muted" style="font-size:0.86rem; margin-top:2px">Po kliknięciu ⏱ lub ▶ Pikacz masz chwilę, by odłożyć iPhone'a na matę</div>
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
    </div>

    <button class="btn btn-primary btn-lg btn-block" data-action="close-settings">← ${escapeHtml(backLabel)}</button>
  `;

  container.innerHTML = html;

  container.querySelectorAll('[data-action="close-settings"]').forEach(btn => {
    btn.addEventListener('click', () => app.closeSettings());
  });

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

  container.querySelector('[data-action="test-sound"]')?.addEventListener('click', () => {
    sound.unlock();
    sound.enabled = true;
    sound.playTimerComplete();
    app.toast('🔔 Tak brzmi sygnał końca przerwy / serii!');
  });

  container.querySelector('[data-action="force-update"]')?.addEventListener('click', async () => {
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

  const wakeLockCb = container.querySelector('#toggleWakeLock');
  if (wakeLockCb) {
    wakeLockCb.addEventListener('change', () => {
      store.updateProfile({ keepScreenAwake: wakeLockCb.checked });
      app.toast(wakeLockCb.checked ? '💡 Ekran pozostanie wybudzony podczas treningu!' : 'Wyłączono podtrzymywanie ekranu.');
    });
  }

  const soundCb = container.querySelector('#toggleSound');
  if (soundCb) {
    soundCb.addEventListener('change', () => {
      sound.enabled = soundCb.checked;
      store.updateProfile({ soundEnabled: soundCb.checked });
      if (soundCb.checked) sound.playSetDone();
    });
  }

  const autoChainCb = container.querySelector('#toggleAutoChain');
  if (autoChainCb) {
    autoChainCb.addEventListener('change', () => {
      store.updateProfile({ autoChainTimedSets: autoChainCb.checked });
      app.toast(autoChainCb.checked ? '🔁 Włączono automatyczne przejście do kolejnej serii!' : 'Wyłączono auto-start kolejnych serii.');
    });
  }

  container.querySelector('[data-action="export-backup"]')?.addEventListener('click', async () => {
    const json = store.exportJson();
    const fileName = `strong-comeback-savegame-${new Date().toISOString().slice(0, 10)}.json`;
    const file = typeof File !== 'undefined' ? new File([json], fileName, { type: 'application/json' }) : null;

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

  container.querySelector('[data-action="copy-savecode"]')?.addEventListener('click', async () => {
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

  container.querySelector('[data-action="paste-savecode"]')?.addEventListener('click', () => {
    app.openModal({
      title: '🔑 Wczytaj Kod Savegame',
      bodyHtml: `
        <p class="muted" style="margin-bottom:10px">Wklej wcześniej skopiowany Kod Savegame (zaczynający się od <code>ZP1:</code>) albo zawartość pliku JSON:</p>
        <textarea id="pasteSaveCodeInp" class="text-input" rows="5" placeholder="ZP1:eyJ2ZXJzaW9uIj..."></textarea>
        <button class="btn btn-primary btn-block" id="btnApplySaveCode" style="margin-top:14px">🛡️ Przywróć mój Savegame</button>
      `,
      onBind(modalEl, close) {
        modalEl.querySelector('#btnApplySaveCode').addEventListener('click', () => {
          const val = modalEl.querySelector('#pasteSaveCodeInp').value.trim();
          if (val.startsWith('ghp_') || val.startsWith('github_pat_')) {
            close();
            app.toast('To jest token GitHub! Otwieram konfigurację Chmury GitHub.');
            openCloudSyncModal(app);
            return;
          }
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
  if (impInput) {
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

  container.querySelector('[data-action="copy-coach-report"]')?.addEventListener('click', async () => {
    const txt = store.buildCoachReport();
    try {
      await navigator.clipboard.writeText(txt);
      app.toast('📋 Skopiowano raport! Wklej go w czacie.');
    } catch {
      app.openModal({
        title: '📋 Raport dla Trenera',
        bodyHtml: `<textarea class="text-input" rows="8" readonly>${escapeHtml(txt)}</textarea>`
      });
    }
  });

  container.querySelector('[data-action="cloud-setup"]')?.addEventListener('click', () => openCloudSyncModal(app));

  container.querySelector('[data-action="cloud-push"]')?.addEventListener('click', async () => {
    app.toast('☁️ Wysyłam Savegame do prywatnego GitHuba...');
    try {
      await cloudSync.pushSavegame(store.state, 'manual-push');
      store.markBackupDone();
      app.toast('✅ Zapisano Savegame w chmurze GitHub!');
    } catch (err) {
      app.toast('❌ ' + err.message);
      app.render();
    }
  });

  container.querySelector('[data-action="cloud-pull"]')?.addEventListener('click', async () => {
    if (!confirm('Pobrać Savegame z chmury GitHub i nadpisać stan na tym urządzeniu?')) return;
    app.toast('⬇️ Pobieram Savegame z chmury...');
    try {
      const remote = await cloudSync.pullSavegame();
      store.importJson(JSON.stringify(remote));
      app.toast('✅ Wczytano Savegame z chmury GitHub!');
    } catch (err) {
      app.toast('❌ ' + err.message);
    }
  });
}

function openCloudSyncModal(app) {
  const cfg = cloudSync.config;
  app.openModal({
    title: '☁️ Prywatny GitHub Sync',
    bodyHtml: `
      <p class="muted" style="margin-bottom:10px">
        Utwórz na GitHubie puste, <strong>PRYWATNE</strong> repozytorium o nazwie <strong>strong-comeback-save</strong> i wklej poniżej swój token GitHub (z uprawnieniem <code>repo</code>). Token zostaje WYŁĄCZNIE na Twoim iPhonie!
      </p>
      <label class="field-label">Użytkownik GitHub</label>
      <input type="text" id="csOwner" class="text-input" value="${escapeHtml(cfg.owner || 'rlysakowski')}" />

      <label class="field-label" style="margin-top:10px">Nazwa prywatnego repozytorium</label>
      <input type="text" id="csRepo" class="text-input" value="${escapeHtml(cfg.repo || 'strong-comeback-save')}" />

      <label class="field-label" style="margin-top:10px">Twój token GitHub (ghp_...)</label>
      <input type="password" id="csToken" class="text-input" value="${escapeHtml(cfg.token || '')}" placeholder="ghp_..." autocomplete="off" />

      <div id="csFeedback" class="muted" style="font-size:0.86rem; margin-top:10px"></div>

      <div class="modal-actions-col" style="margin-top:14px">
        <button class="btn btn-primary btn-block" id="btnTestSaveCloud">🔌 Połącz i wyślij mój Savegame</button>
        ${cfg.enabled ? `<button class="btn btn-danger-ghost btn-block" id="btnDisableCloud">Wyłącz synchronizację</button>` : ''}
      </div>
    `,
    onBind(modalEl, close) {
      const fb = modalEl.querySelector('#csFeedback');
      modalEl.querySelector('#btnTestSaveCloud').addEventListener('click', async () => {
        const owner = modalEl.querySelector('#csOwner').value.trim();
        const repo = modalEl.querySelector('#csRepo').value.trim();
        const token = modalEl.querySelector('#csToken').value.trim();
        cloudSync.saveConfig({ owner, repo, token, enabled: true });
        fb.style.color = '#38BDF8';
        fb.textContent = '⏳ Sprawdzam połączenie z GitHubem...';
        try {
          const info = await cloudSync.testConnection();
          fb.textContent = `✅ Połączono z ${info.fullName} (${info.privateRepo ? 'Prywatne' : 'Publiczne'})! Wysyłam Savegame...`;
          await cloudSync.pushSavegame(store.state, 'initial-sync');
          store.markBackupDone();
          close();
          app.toast('☁️ GitHub Sync aktywny i Savegame zapisany w chmurze!');
        } catch (err) {
          cloudSync.saveConfig({ enabled: false });
          fb.style.color = '#FDA4AF';
          fb.textContent = '❌ ' + err.message;
        }
      });

      const disBtn = modalEl.querySelector('#btnDisableCloud');
      if (disBtn) {
        disBtn.addEventListener('click', () => {
          cloudSync.saveConfig({ enabled: false });
          close();
          app.toast('Wyłączono synchronizację z chmurą.');
          app.render();
        });
      }
    }
  });
}

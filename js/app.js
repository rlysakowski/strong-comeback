import { store } from './store.js';
import { sound } from './audio.js';
import { getExerciseGuide } from './data/guides.js';
import { renderTodayView } from './views/todayView.js';
import { renderPlanView } from './views/planView.js';
import { renderLibraryView } from './views/libraryView.js';
import { renderHeroView } from './views/heroView.js';
import { renderDashboardView } from './views/dashboardView.js';
import { renderExerciseDetailView } from './views/exerciseDetailView.js';
import { renderSettingsView } from './views/settingsView.js';

class App {
  constructor() {
    this.currentTab = 'today';
    this.detailContext = null; // { exerciseId, backTab, backLabel, scrollY }
    this.settingsContext = null; // { backTab, backLabel, scrollY }
    this.uiState = {
      selectedPlanDay: new Date().getDay(),
      libraryFilter: {
        status: 'all',
        phase: 'all',
        category: 'all',
        query: ''
      }
    };
    this.timer = null; // { mode, label, totalSec, endTime, exerciseId, onComplete, lastTickSec }
    this.timerInterval = null;
    this.toastTimeout = null;

    this.viewEl = document.getElementById('appView');
    this.timerBarEl = document.getElementById('floatingTimer');
    this.modalOverlayEl = document.getElementById('modalOverlay');
    this.toastEl = document.getElementById('toastBox');

    this.syncAudioSettings();
    this.applyFontScale();

    this.bindNav();
    this.bindModalClose();
    this.bindWakeLockLifecycle();
    store.subscribe(() => {
      this.syncAudioSettings();
      this.applyFontScale();
      this.syncWakeLock();
      this.render();
    });
    this.registerServiceWorker();
    this.render();
    this.syncWakeLock();
    store.initVaultRecovery().then(res => {
      if (res && res.recovered) {
        this.toast(`🛡️ Odzyskano Twój Savegame (${res.workouts} sesji) z sejfu!`);
      }
    }).catch(() => {});
  }

  shouldKeepScreenAwake() {
    if (store.state.profile.keepScreenAwake === false) return false;
    const activeWorkout = Boolean(store.state.activeSession && store.state.activeSession.started);
    return activeWorkout || Boolean(this.timer);
  }

  syncWakeLock() {
    if (this.shouldKeepScreenAwake()) {
      sound.acquireWakeLock();
    } else {
      sound.releaseWakeLock();
    }
  }

  bindWakeLockLifecycle() {
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this.syncWakeLock();
        }
      });
      // iOS czasem wymaga ponownego gestu użytkownika do odnowienia Wake Lock
      document.addEventListener('pointerdown', () => {
        if (this.shouldKeepScreenAwake() && !sound.isWakeLockActive()) {
          sound.acquireWakeLock();
        }
      }, { passive: true });
    }
  }

  syncAudioSettings() {
    sound.enabled = store.state.profile.soundEnabled !== false;
    sound.volume = store.state.profile.soundVolume === 'normal' ? 0.55 : 0.95;
  }

  applyFontScale() {
    const scale = store.state.profile.fontScale || 'lg';
    const root = document.documentElement;
    if (!root || !root.classList) return;
    root.classList.remove('font-md', 'font-lg', 'font-xl');
    root.classList.add('font-' + scale);
  }

  bindNav() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sound.unlock();
        this.navigate(btn.dataset.tab);
      });
    });
  }

  navigate(tab) {
    this.detailContext = null;
    this.settingsContext = null;
    this.currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.render();
  }

  openSettings(backLabel = 'Wróć') {
    this.detailContext = null;
    this.settingsContext = {
      backTab: this.currentTab,
      backLabel,
      scrollY: window.scrollY || 0
    };
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.render();
  }

  closeSettings() {
    const prevScroll = this.settingsContext?.scrollY || 0;
    this.settingsContext = null;
    this.render();
    window.scrollTo({ top: prevScroll, behavior: 'instant' });
  }

  openExerciseDetail(exerciseId, backLabel = 'Wróć') {
    this.settingsContext = null;
    this.detailContext = {
      exerciseId,
      backTab: this.currentTab,
      backLabel,
      scrollY: window.scrollY || 0
    };
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.render();
  }

  closeExerciseDetail() {
    const prevScroll = this.detailContext?.scrollY || 0;
    this.detailContext = null;
    this.render();
    window.scrollTo({ top: prevScroll, behavior: 'instant' });
  }

  render() {
    this.viewEl.onclick = null;
    this.viewEl.onchange = null;
    if (this.settingsContext) {
      renderSettingsView(this.viewEl, this);
      return;
    }
    if (this.detailContext) {
      renderExerciseDetailView(this.viewEl, this);
      return;
    }
    if (this.currentTab === 'today') renderTodayView(this.viewEl, this);
    else if (this.currentTab === 'plan') renderPlanView(this.viewEl, this);
    else if (this.currentTab === 'library') renderLibraryView(this.viewEl, this);
    else if (this.currentTab === 'hero') renderHeroView(this.viewEl, this);
    else if (this.currentTab === 'dashboard') renderDashboardView(this.viewEl, this);
  }

  // =========================================================================
  // GLOBALNY STOPER (Przerwy między seriami + Czas deski / izometrii)
  // Używa Date.now() + Wake Lock + dźwięków WAV (działa pewnie na iPhone 15 Pro Max!)
  // =========================================================================
  startTimedExerciseSet(exId, setIdx, sideNum = 1) {
    const session = store.state.activeSession;
    const item = session?.items.find(i => i.exerciseId === exId);
    const ex = store.getExercise(exId);
    if (!item || !ex || !item.sets[setIdx]) return;
    const sec = Number(item.sets[setIdx].durationSec) || ex.defaultDurationSec || 30;
    const totalSets = item.sets.length;
    const sides = getExerciseGuide(ex).sides || 1;
    const sideLabel = sides === 2 ? ` • Strona ${sideNum}/2` : '';

    this.startTimer({
      mode: 'work',
      label: `${ex.name} — Seria ${setIdx + 1}/${totalSets}${sideLabel}`,
      seconds: sec,
      exerciseId: ex.id,
      customPrepLabel: sides === 2 && sideNum === 2 ? `🔄 ZMIEŃ STRONĘ (Strona 2/2)` : null,
      onComplete: () => {
        // Dla ćwiczeń dwustronnych (np. Figure-4, Deska bokiem): po Stronie 1 automatycznie daj 5s na zmianę strony i odlicz Stronę 2!
        if (sides === 2 && sideNum === 1) {
          this.toast('🔄 Zmień stronę — za chwilę Strona 2/2!');
          setTimeout(() => this.startTimedExerciseSet(ex.id, setIdx, 2), 450);
          return;
        }

        const curSession = store.state.activeSession;
        const curItem = curSession?.items.find(i => i.exerciseId === ex.id);
        if (!curItem || !curItem.sets[setIdx]) return;
        if (!curItem.sets[setIdx].done) {
          store.updateSessionSet(ex.id, setIdx, { done: true });
        }
        const nextIdx = curItem.sets.findIndex((s, i) => i > setIdx && !s.done);
        if (nextIdx !== -1) {
          const autoChain = store.state.profile.autoChainTimedSets !== false;
          setTimeout(() => {
            this.startTimer({
              mode: 'rest',
              label: autoChain
                ? `Przerwa → Seria ${nextIdx + 1}/${curItem.sets.length}: ${ex.name}`
                : `Przerwa: ${ex.name}`,
              seconds: curItem.restSec,
              exerciseId: ex.id,
              onComplete: autoChain
                ? () => {
                    setTimeout(() => this.startTimedExerciseSet(ex.id, nextIdx, 1), 450);
                  }
                : null
            });
          }, 450);
        } else {
          this.toast(`🏆 ${ex.name} — wszystkie serie ukończone!`);
        }
      }
    });
  }

  startGuidedRepSet(exId, setIdx, sideNum = 1) {
    const session = store.state.activeSession;
    const item = session?.items.find(i => i.exerciseId === exId);
    const ex = store.getExercise(exId);
    if (!item || !ex || !item.sets[setIdx]) return;

    const s = item.sets[setIdx];
    const targetReps = Math.max(1, Number(sideNum === 2 ? (s.repsL ?? s.reps) : (s.repsR ?? s.reps)) || ex.defaultReps || 10);
    const holdSec = Math.max(1, Number(item.holdSec) || ex.defaultHoldSec || 2);
    const relaxSec = Math.max(1, Number(item.relaxSec) || ex.defaultRelaxSec || 2);
    const totalSets = item.sets.length;
    const sides = getExerciseGuide(ex).sides || 1;
    const sideLabel = sides === 2 ? ` • Strona ${sideNum}/2` : '';

    this.stopTimer();
    sound.unlock();
    sound.acquireWakeLock();

    const prepSec = Number(store.state.profile.prepLeadSec ?? 5) || (sides === 2 && sideNum === 2 ? 5 : 3);
    const labelBase = `${ex.name} — Seria ${setIdx + 1}/${totalSets}${sideLabel}`;
    const customPrepLabel = sides === 2 && sideNum === 2 ? '🔄 ZMIEŃ STRONĘ (Strona 2/2)' : null;

    const onPacerComplete = () => {
      if (sides === 2 && sideNum === 1) {
        this.toast('🔄 Zmień stronę — za chwilę Strona 2/2!');
        setTimeout(() => this.startGuidedRepSet(ex.id, setIdx, 2), 450);
        return;
      }

      const curSession = store.state.activeSession;
      const curItem = curSession?.items.find(i => i.exerciseId === ex.id);
      if (!curItem || !curItem.sets[setIdx]) return;
      if (!curItem.sets[setIdx].done) {
        store.updateSessionSet(ex.id, setIdx, { done: true });
      }
      const nextIdx = curItem.sets.findIndex((st, i) => i > setIdx && !st.done);
      if (nextIdx !== -1) {
        const autoChain = store.state.profile.autoChainTimedSets !== false;
        setTimeout(() => {
          this.startTimer({
            mode: 'rest',
            label: autoChain
              ? `Przerwa → Seria ${nextIdx + 1}/${curItem.sets.length}: ${ex.name}`
              : `Przerwa: ${ex.name}`,
            seconds: curItem.restSec,
            exerciseId: ex.id,
            onComplete: autoChain
              ? () => {
                  setTimeout(() => this.startGuidedRepSet(ex.id, nextIdx, 1), 450);
                }
              : null
          });
        }, 450);
      } else {
        this.toast(`🏆 ${ex.name} — wszystkie serie ukończone!`);
      }
    };

    this.timer = {
      mode: 'prep',
      isPacer: true,
      customPrepLabel,
      pacerRep: 1,
      pacerTotalReps: targetReps,
      pacerHoldSec: holdSec,
      pacerRelaxSec: relaxSec,
      labelBase,
      label: `${labelBase} (${targetReps}×${holdSec}s)`,
      totalSec: prepSec,
      endTime: Date.now() + prepSec * 1000,
      exerciseId: ex.id,
      onComplete: onPacerComplete,
      lastTickSec: prepSec,
      tenSecWarned: false
    };
    this.renderTimerBar();
    this.timerInterval = setInterval(() => this.tickTimer(), 150);
  }

  startTimer({ mode = 'rest', label = 'Przerwa', seconds = 60, exerciseId = null, onComplete = null, skipPrep = false, customPrepLabel = null }) {
    this.stopTimer();
    sound.unlock();
    sound.acquireWakeLock();

    const prepSec = (mode === 'work' && !skipPrep) ? (Number(store.state.profile.prepLeadSec ?? 5) || (customPrepLabel ? 5 : 0)) : 0;
    const workSec = Math.max(3, Math.round(seconds));

    if (prepSec > 0) {
      this.timer = {
        mode: 'prep',
        customPrepLabel,
        nextWorkSec: workSec,
        label,
        totalSec: prepSec,
        endTime: Date.now() + prepSec * 1000,
        exerciseId,
        onComplete,
        lastTickSec: prepSec,
        tenSecWarned: false
      };
    } else {
      this.timer = {
        mode,
        label,
        totalSec: workSec,
        endTime: Date.now() + workSec * 1000,
        exerciseId,
        onComplete,
        lastTickSec: workSec,
        tenSecWarned: false
      };
    }
    this.renderTimerBar();
    this.timerInterval = setInterval(() => this.tickTimer(), 200);
  }

  adjustActiveTimer(deltaSec) {
    if (!this.timer || this.timer.mode === 'prep' || this.timer.isPacer) return;
    this.timer.endTime += deltaSec * 1000;
    this.timer.totalSec = Math.max(5, this.timer.totalSec + deltaSec);
    // Jeśli to przerwa ćwiczenia, zaktualizuj także przerwę ćwiczenia na dziś (z pytaniem o zapis na stałe!)
    if (this.timer.mode === 'rest' && this.timer.exerciseId) {
      const session = store.state.activeSession;
      const item = session?.items.find(i => i.exerciseId === this.timer.exerciseId);
      if (item) {
        store.updateSessionRest(this.timer.exerciseId, item.restSec + deltaSec);
      }
    }
    this.tickTimer();
  }

  tickTimer() {
    if (!this.timer) return;
    const remMs = this.timer.endTime - Date.now();
    const remSec = Math.ceil(remMs / 1000);

    if (remSec <= 0) {
      // Tryb licznika powtórzeń z przytrzymaniem (np. SLR / Quad Sets): prep -> hold <-> relax
      if (this.timer.isPacer) {
        if (this.timer.mode === 'prep' || this.timer.mode === 'relax') {
          if (this.timer.mode === 'relax') {
            this.timer.pacerRep += 1;
          }
          sound.playStartGo();
          if (navigator.vibrate) navigator.vibrate(100);
          const hSec = this.timer.pacerHoldSec;
          this.timer.mode = 'hold';
          this.timer.totalSec = hSec;
          this.timer.endTime = Date.now() + hSec * 1000;
          this.timer.lastTickSec = hSec;
          this.timer.label = `Powt. ${this.timer.pacerRep}/${this.timer.pacerTotalReps} • ${this.timer.labelBase}`;
          if (this.timer.pacerRep === 1) this.toast('🚀 START — Powt. 1!');
          this.renderTimerBar(hSec);
          return;
        }
        if (this.timer.mode === 'hold') {
          if (this.timer.pacerRep >= this.timer.pacerTotalReps) {
            const cb = this.timer.onComplete;
            this.stopTimer();
            sound.playTimerComplete();
            if (navigator.vibrate) navigator.vibrate([150, 80, 150, 80, 220]);
            this.toast('🔔 Seria zakończona!');
            if (typeof cb === 'function') cb();
            return;
          }
          // Koniec fazy trzymania -> przejście do opuszczenia / luzu
          sound.playSetDone();
          const rSec = this.timer.pacerRelaxSec;
          this.timer.mode = 'relax';
          this.timer.totalSec = rSec;
          this.timer.endTime = Date.now() + rSec * 1000;
          this.timer.lastTickSec = rSec;
          this.timer.label = `Po powt. ${this.timer.pacerRep}/${this.timer.pacerTotalReps} • ${this.timer.labelBase}`;
          this.renderTimerBar(rSec);
          return;
        }
      }

      // Przejście z odliczania „Przygotuj się” do właściwego czasu serii (Deska/Rozciąganie)
      if (this.timer.mode === 'prep') {
        sound.playStartGo();
        if (navigator.vibrate) navigator.vibrate(140);
        const workSec = this.timer.nextWorkSec;
        this.timer.mode = 'work';
        this.timer.totalSec = workSec;
        this.timer.endTime = Date.now() + workSec * 1000;
        this.timer.lastTickSec = workSec;
        this.timer.tenSecWarned = false;
        this.toast('🚀 START!');
        this.renderTimerBar(workSec);
        return;
      }

      const cb = this.timer.onComplete;
      const doneLabel = this.timer.mode === 'work' ? 'Czas serii zakończony!' : 'Koniec przerwy — do kolejnej serii!';
      this.stopTimer();
      sound.playTimerComplete();
      if (navigator.vibrate) navigator.vibrate([150, 80, 150, 80, 220]);
      this.toast(`🔔 ${doneLabel}`);
      if (typeof cb === 'function') cb();
      return;
    }

    // Delikatny sygnał na 10s przed końcem dłuższej przerwy (≥25s)
    if (this.timer.mode === 'rest' && this.timer.totalSec >= 25 && remSec === 10 && !this.timer.tenSecWarned) {
      this.timer.tenSecWarned = true;
      sound.playTenSecWarn();
    }

    // W fazie 'hold' pikaj co sekundę, żeby słyszeć rytm bez patrzenia na telefon!
    if (this.timer.isPacer && this.timer.mode === 'hold') {
      if (remSec !== this.timer.lastTickSec && remSec > 0) {
        sound.playCountdownTick();
      }
    } else if (remSec <= 3 && remSec !== this.timer.lastTickSec) {
      // Wyraźne pikanie 3 - 2 - 1 przed końcem!
      sound.playCountdownTick();
    }
    this.timer.lastTickSec = remSec;
    this.renderTimerBar(remSec);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.timer = null;
    // NIE zwalniaj Wake Lock, jeśli trening nadal trwa (ćwiczenia na powtórzenia!)
    this.syncWakeLock();
    this.timerBarEl.classList.remove('visible');
    this.timerBarEl.innerHTML = '';
  }

  renderTimerBar(overrideRemSec = null) {
    if (!this.timer) return;
    const remSec = overrideRemSec ?? Math.max(0, Math.ceil((this.timer.endTime - Date.now()) / 1000));
    const pct = Math.max(0, Math.min(100, (remSec / this.timer.totalSec) * 100));
    const m = Math.floor(remSec / 60);
    const s = String(remSec % 60).padStart(2, '0');
    const timeText = this.timer.isPacer && this.timer.mode !== 'prep' ? `${remSec}s` : `${m}:${s}`;
    const isPrep = this.timer.mode === 'prep';
    const isWork = this.timer.mode === 'work';
    const isHold = this.timer.mode === 'hold';
    const isRelax = this.timer.mode === 'relax';
    const modeClass = isPrep ? 'mode-prep' : isHold ? 'mode-hold' : isRelax ? 'mode-relax' : isWork ? 'mode-work' : 'mode-rest';
    const modeLabel = isPrep
      ? (this.timer.customPrepLabel || '⚡ PRZYGOTUJ SIĘ')
      : isHold
        ? `🟢 TRZYMAJ • POWT. ${this.timer.pacerRep}/${this.timer.pacerTotalReps}`
        : isRelax
          ? `🔵 OPUŚĆ / LUZ • POWT. ${this.timer.pacerRep}/${this.timer.pacerTotalReps}`
          : isWork
            ? '⏱ CZAS SERII'
            : '⏳ PRZERWA';
    const hideAdjust = isPrep || this.timer.isPacer;

    this.timerBarEl.className = `floating-timer visible ${modeClass}`;
    this.timerBarEl.innerHTML = `
      <div class="ft-progress" style="width:${pct}%"></div>
      <div class="ft-content">
        <div class="ft-left">
          <div class="ft-mode">${modeLabel} ${sound.enabled ? '🔊' : '🔇'}</div>
          <div class="ft-label">${this.timer.label}</div>
        </div>
        <div class="ft-time">${timeText}</div>
        <div class="ft-btns">
          ${hideAdjust ? '' : '<button class="ft-btn" id="ftMinus">−15s</button><button class="ft-btn" id="ftPlus">+15s</button>'}
          <button class="ft-btn ft-skip" id="ftSkip">Pomiń</button>
        </div>
      </div>
    `;

    const minusBtn = this.timerBarEl.querySelector('#ftMinus');
    const plusBtn = this.timerBarEl.querySelector('#ftPlus');
    if (minusBtn) minusBtn.onclick = () => this.adjustActiveTimer(-15);
    if (plusBtn) plusBtn.onclick = () => this.adjustActiveTimer(15);
    this.timerBarEl.querySelector('#ftSkip').onclick = () => this.stopTimer();
  }

  // =========================================================================
  // MODALE & TOASTY
  // =========================================================================
  bindModalClose() {
    this.modalOverlayEl.addEventListener('click', e => {
      if (e.target === this.modalOverlayEl) this.closeModal();
    });
  }

  openModal({ title, bodyHtml, onBind }) {
    this.modalOverlayEl.innerHTML = `
      <div class="modal-sheet" role="dialog" aria-modal="true">
        <div class="modal-handle"></div>
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="btn-icon-sm" id="modalCloseBtn" aria-label="Zamknij">✕</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    `;
    this.modalOverlayEl.classList.add('open');
    document.body.style.overflow = 'hidden';

    const close = () => this.closeModal();
    this.modalOverlayEl.querySelector('#modalCloseBtn').addEventListener('click', close);
    if (typeof onBind === 'function') {
      onBind(this.modalOverlayEl, close);
    }
  }

  closeModal() {
    this.modalOverlayEl.classList.remove('open');
    this.modalOverlayEl.innerHTML = '';
    document.body.style.overflow = '';
  }

  toast(message) {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 2800);
  }

  registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
          .then(reg => {
            // Sprawdzaj aktualizację przy powrocie do aplikacji
            document.addEventListener('visibilitychange', () => {
              if (document.visibilityState === 'visible') {
                reg.update().catch(() => {});
              }
            });
          })
          .catch(() => {});
      });
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__app = new App();
});

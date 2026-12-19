import { store } from './store.js';
import { sound } from './audio.js';
import { renderTodayView } from './views/todayView.js';
import { renderPlanView } from './views/planView.js';
import { renderLibraryView } from './views/libraryView.js';
import { renderHeroView } from './views/heroView.js';
import { renderDashboardView } from './views/dashboardView.js';
import { renderExerciseDetailView } from './views/exerciseDetailView.js';

class App {
  constructor() {
    this.currentTab = 'today';
    this.detailContext = null; // { exerciseId, backTab, backLabel, scrollY }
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

    sound.enabled = store.state.profile.soundEnabled !== false;
    this.applyFontScale();

    this.bindNav();
    this.bindModalClose();
    store.subscribe(() => {
      this.applyFontScale();
      this.render();
    });
    this.registerServiceWorker();
    this.render();
    store.initVaultRecovery().then(res => {
      if (res && res.recovered) {
        this.toast(`🛡️ Odzyskano Twój Savegame (${res.workouts} sesji) z sejfu!`);
      }
    }).catch(() => {});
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
    this.currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.render();
  }

  openExerciseDetail(exerciseId, backLabel = 'Wróć') {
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
  // Używa Date.now(), więc działa dokładnie nawet po wygaszeniu ekranu iPhone'a!
  // =========================================================================
  startTimer({ mode = 'rest', label = 'Przerwa', seconds = 60, exerciseId = null, onComplete = null }) {
    this.stopTimer();
    const totalSec = Math.max(3, Math.round(seconds));
    this.timer = {
      mode,
      label,
      totalSec,
      endTime: Date.now() + totalSec * 1000,
      exerciseId,
      onComplete,
      lastTickSec: totalSec
    };
    this.renderTimerBar();
    this.timerInterval = setInterval(() => this.tickTimer(), 200);
  }

  adjustActiveTimer(deltaSec) {
    if (!this.timer) return;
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
      const cb = this.timer.onComplete;
      const doneLabel = this.timer.mode === 'work' ? 'Czas serii zakończony!' : 'Koniec przerwy — do kolejnej serii!';
      this.stopTimer();
      sound.playTimerComplete();
      if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
      this.toast(`🔔 ${doneLabel}`);
      if (typeof cb === 'function') cb();
      return;
    }

    if (remSec <= 3 && remSec !== this.timer.lastTickSec) {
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
    this.timerBarEl.classList.remove('visible');
    this.timerBarEl.innerHTML = '';
  }

  renderTimerBar(overrideRemSec = null) {
    if (!this.timer) return;
    const remSec = overrideRemSec ?? Math.max(0, Math.ceil((this.timer.endTime - Date.now()) / 1000));
    const pct = Math.max(0, Math.min(100, (remSec / this.timer.totalSec) * 100));
    const m = Math.floor(remSec / 60);
    const s = String(remSec % 60).padStart(2, '0');
    const timeText = `${m}:${s}`;
    const isWork = this.timer.mode === 'work';

    this.timerBarEl.className = `floating-timer visible ${isWork ? 'mode-work' : 'mode-rest'}`;
    this.timerBarEl.innerHTML = `
      <div class="ft-progress" style="width:${pct}%"></div>
      <div class="ft-content">
        <div class="ft-left">
          <div class="ft-mode">${isWork ? '⏱ CZAS SERII' : '⏳ PRZERWA'}</div>
          <div class="ft-label">${this.timer.label}</div>
        </div>
        <div class="ft-time">${timeText}</div>
        <div class="ft-btns">
          <button class="ft-btn" id="ftMinus">−15s</button>
          <button class="ft-btn" id="ftPlus">+15s</button>
          <button class="ft-btn ft-skip" id="ftSkip">Pomiń</button>
        </div>
      </div>
    `;

    this.timerBarEl.querySelector('#ftMinus').onclick = () => this.adjustActiveTimer(-15);
    this.timerBarEl.querySelector('#ftPlus').onclick = () => this.adjustActiveTimer(15);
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
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__app = new App();
});

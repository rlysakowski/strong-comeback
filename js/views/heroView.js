import { store } from '../store.js';
import { RPG_STATS, REHAB_CHAPTERS } from '../data/rpg.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRadarSvg(stats) {
  const keys = ['STR', 'VIT', 'REC', 'AGI', 'WIL'];
  const cx = 110;
  const cy = 105;
  const maxR = 72;
  const maxLvl = Math.max(5, ...keys.map(k => stats[k].level));

  const point = (idx, ratio) => {
    const angle = (-Math.PI / 2) + (idx * 2 * Math.PI / keys.length);
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  const rings = [0.25, 0.5, 0.75, 1.0].map(r => {
    const pts = keys.map((_, i) => point(i, r).map(n => n.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
  }).join('');

  const axes = keys.map((_, i) => {
    const [x, y] = point(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
  }).join('');

  const dataPts = keys.map((k, i) => {
    const ratio = Math.max(0.18, Math.min(1, stats[k].level / maxLvl));
    return point(i, ratio).map(n => n.toFixed(1)).join(',');
  }).join(' ');

  const labels = keys.map((k, i) => {
    const [x, y] = point(i, 1.24);
    const st = RPG_STATS[k];
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" fill="${st.color}" font-size="11" font-weight="700">${k} ${stats[k].level}</text>`;
  }).join('');

  return `
    <svg viewBox="0 0 220 210" class="radar-svg" aria-label="Wykres atrybutów postaci">
      ${rings}
      ${axes}
      <polygon points="${dataPts}" fill="rgba(245,158,11,0.22)" stroke="#F59E0B" stroke-width="2.2" stroke-linejoin="round"/>
      ${labels}
    </svg>
  `;
}

export function renderHeroView(container, app) {
  const rpg = store.getRpgSummary();
  const profile = store.state.profile;
  const daysPostOp = store.getDaysSinceSurgery();
  const unlockedCount = rpg.achievements.filter(a => a.unlocked).length;

  let html = `
    <div class="card hero-sheet-card">
      <div class="hero-crest-row">
        <div class="hero-avatar">
          <div class="avatar-ring">
            <span class="avatar-lvl">${rpg.levelInfo.level}</span>
          </div>
          <span class="avatar-label">POZIOM</span>
        </div>
        <div class="hero-id-col">
          <div class="hero-name-row">
            <h2>${escapeHtml(profile.heroName)}</h2>
            <button class="btn-icon-sm" data-action="edit-hero-name" title="Zmień imię bohatera">✏️</button>
          </div>
          <div class="hero-title-gold">${escapeHtml(rpg.heroTitle.title)}</div>
          <div class="muted" style="font-size:0.86rem">${escapeHtml(rpg.heroTitle.subtitle)}</div>
          <div class="hero-bio-pills">
            <span>${profile.age} lat</span>
            <span>${profile.heightCm} cm</span>
            <span>Dzień ${daysPostOp} po zabiegu</span>
          </div>
        </div>
      </div>

      <div class="xp-bar-wrap big" style="margin-top:16px">
        <div class="xp-bar-fill" style="width:${Math.round(rpg.levelInfo.progress * 100)}%"></div>
      </div>
      <div class="xp-bar-meta">
        <span><strong>${rpg.totalXp} XP</strong> łącznie</span>
        <span>${rpg.levelInfo.xpIntoLevel} / ${rpg.levelInfo.xpNeeded} XP do Lvl ${rpg.levelInfo.level + 1}</span>
      </div>
    </div>

    <!-- Atrybuty Postaci -->
    <div class="card">
      <h3>⚔️ Atrybuty Postaci</h3>
      <div class="radar-wrap">${buildRadarSvg(rpg.stats)}</div>
      <div class="stats-list">
        ${Object.values(RPG_STATS).map(st => {
          const val = rpg.stats[st.id];
          return `
            <div class="stat-row">
              <div class="stat-row-top">
                <span>${st.icon} <strong>${st.name}</strong> <span class="muted">(${st.desc})</span></span>
                <span class="stat-lvl-badge" style="color:${st.color}">LVL ${val.level}</span>
              </div>
              <div class="stat-bar-track">
                <div class="stat-bar-fill" style="width:${Math.round(val.progress * 100)}%; background:${st.color}"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Misje Tygodniowe -->
    <div class="card">
      <div class="card-header-row">
        <h3>📜 Misje Tygodniowe</h3>
        <span class="muted" style="font-size:0.86rem">Odnowienie: Poniedziałek</span>
      </div>
      <div class="quests-list" style="margin-top:10px">
        ${rpg.weeklyQuests.map(q => {
          const pct = Math.min(100, Math.round((q.current / q.target) * 100));
          const done = q.current >= q.target;
          const st = RPG_STATS[q.stat];
          return `
            <div class="quest-item ${done ? 'done' : ''}">
              <div class="quest-top">
                <div>
                  <div class="quest-title">${done ? '✅ ' : ''}${escapeHtml(q.title)}</div>
                  <div class="muted" style="font-size:0.86rem">${escapeHtml(q.desc)}</div>
                </div>
                <span class="xp-pill small">+${q.xp} XP</span>
              </div>
              <div class="quest-bar-row">
                <div class="stat-bar-track" style="flex:1">
                  <div class="stat-bar-fill" style="width:${pct}%; background:${done ? '#10B981' : st.color}"></div>
                </div>
                <span class="quest-nums">${Math.min(q.current, q.target)}/${q.target} ${q.unit}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Kampania Rehabilitacyjna -->
    <div class="card">
      <h3>🗺️ Kampania Powrotu (Fazy)</h3>
      <div class="chapters-list" style="margin-top:10px">
        ${REHAB_CHAPTERS.map(ch => {
          const isCurrent = ch.phase === profile.currentPhase;
          const isUnlocked = ch.phase <= profile.currentPhase;
          return `
            <div class="chapter-item ${isCurrent ? 'current' : ''} ${isUnlocked ? 'unlocked' : 'locked'}">
              <div class="chapter-num">${ch.roman}</div>
              <div class="chapter-body">
                <div class="chapter-title">${escapeHtml(ch.title)} ${isCurrent ? '<span class="tag-now">AKTYWNY</span>' : ''}</div>
                <div class="chapter-sub">${escapeHtml(ch.subtitle)}</div>
                <p class="muted" style="font-size:0.86rem; margin-top:4px">${escapeHtml(ch.goal)}</p>
                ${!isUnlocked ? `<div class="chapter-hint">🔒 ${escapeHtml(ch.unlockHint)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Odznaki -->
    <div class="card">
      <div class="card-header-row">
        <h3>🏅 Odznaki (${unlockedCount}/${rpg.achievements.length})</h3>
      </div>
      <div class="badges-grid" style="margin-top:12px">
        ${rpg.achievements.map(a => `
          <div class="badge-card ${a.unlocked ? 'unlocked' : 'locked'}">
            <div class="badge-icon">${a.icon}</div>
            <div class="badge-name">${escapeHtml(a.name)}</div>
            <div class="badge-desc">${escapeHtml(a.desc)}</div>
            <div class="badge-foot">
              <span>${a.progressText}</span>
              <span class="badge-xp">+${a.xpReward} XP</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = html;

  container.onclick = e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    if (el.dataset.action === 'edit-hero-name') {
      app.openModal({
        title: 'Profil Bohatera',
        bodyHtml: `
          <label class="field-label">Imię / Pseudonim postaci</label>
          <input type="text" id="heroNameInp" class="text-input" value="${escapeHtml(profile.heroName)}" maxlength="28" />
          <label class="field-label" style="margin-top:12px">Data zabiegu szycia Achillesa</label>
          <input type="date" id="surgeryDateInp" class="text-input" value="${escapeHtml(profile.surgeryDate)}" />
          <button class="btn btn-primary btn-block" id="btnSaveHero" style="margin-top:16px">Zapisz</button>
        `,
        onBind(modalEl, close) {
          modalEl.querySelector('#btnSaveHero').addEventListener('click', () => {
            const heroName = modalEl.querySelector('#heroNameInp').value.trim() || 'Wojownik';
            const surgeryDate = modalEl.querySelector('#surgeryDateInp').value || '2026-11-14';
            store.updateProfile({ heroName, surgeryDate });
            close();
            app.toast('Zaktualizowano profil postaci!');
          });
        }
      });
    }
  };
}

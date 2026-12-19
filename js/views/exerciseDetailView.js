import { store } from '../store.js';
import { CATEGORIES, PHASES, EQUIPMENT } from '../data/exercises.js';
import { RPG_STATS } from '../data/rpg.js';
import { getExerciseGuide } from '../data/guides.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMinSec(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m === 0) return `${s}s`;
  if (r === 0) return `${m} min`;
  return `${m} min ${String(r).padStart(2, '0')}s`;
}

// Lekkie, czytelne, animowane schematy SVG (działają w 100% offline na iPhonie!)
function renderDiagramSvg(type) {
  const baseFloor = `<line x1="20" y1="128" x2="260" y2="128" stroke="#334155" stroke-width="4" stroke-linecap="round"/>`;
  let body = '';
  let caption = 'Schemat ruchu';

  switch (type) {
    case 'supine_leg':
      caption = 'Pozycja leżąca na plecach — bezpieczna praca uda i biodra';
      body = `
        <circle cx="56" cy="112" r="10" fill="#CBD5E1"/>
        <line x1="66" y1="115" x2="140" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <!-- Prawa noga ugięta -->
        <polyline points="140,118 175,92 198,124" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Lewa noga unoszona (animacja) -->
        <g class="anim-leg-lift" style="transform-origin:140px 118px">
          <line x1="140" y1="118" x2="228" y2="116" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <rect x="220" y="99" width="16" height="22" rx="4" fill="#38BDF8"/>
        </g>
        <path d="M 232 104 Q 246 80 226 60" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 4"/>
        <polygon points="222,56 232,59 225,66" fill="#FBBF24"/>
      `;
      break;

    case 'side_lying':
      caption = 'Leżenie na boku — aktywacja pośladka średniego i biodra';
      body = `
        <circle cx="58" cy="108" r="10" fill="#CBD5E1"/>
        <line x1="68" y1="112" x2="146" y2="114" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <line x1="146" y1="118" x2="225" y2="122" stroke="#64748B" stroke-width="7" stroke-linecap="round"/>
        <g class="anim-leg-lift" style="transform-origin:146px 114px">
          <line x1="146" y1="114" x2="228" y2="108" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <rect x="220" y="95" width="15" height="19" rx="4" fill="#38BDF8"/>
        </g>
        <path d="M 235 96 L 235 64" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 4"/>
        <polygon points="235,58 230,67 240,67" fill="#FBBF24"/>
      `;
      break;

    case 'seated_leg':
      caption = 'Siedząc na krześle — wyprost kolana z gumą na goleni';
      body = `
        <!-- Krzesło -->
        <polyline points="85,55 85,126 M 85,92 142,92 142,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="105" cy="40" r="10" fill="#CBD5E1"/>
        <line x1="104" y1="50" x2="104" y2="86" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <line x1="104" y1="86" x2="146" y2="86" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <g class="anim-knee-ext" style="transform-origin:146px 86px">
          <line x1="146" y1="86" x2="152" y2="124" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <rect x="144" y="110" width="18" height="16" rx="4" fill="#38BDF8"/>
        </g>
        <!-- Guma -->
        <line x1="88" y1="115" x2="149" y2="112" stroke="#F59E0B" stroke-width="3" stroke-dasharray="4 3"/>
      `;
      break;

    case 'prone':
      caption = 'Leżenie na brzuchu — wzmocnienie pleców / pośladka';
      body = `
        <g class="anim-bob-small">
          <circle cx="62" cy="108" r="10" fill="#CBD5E1"/>
          <line x1="72" y1="112" x2="145" y2="118" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
        </g>
        <line x1="145" y1="118" x2="225" y2="120" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
        <rect x="216" y="102" width="16" height="20" rx="4" fill="#38BDF8"/>
        <rect x="194" y="119" width="22" height="8" rx="4" fill="#475569"/>
      `;
      break;

    case 'supine_bridge':
      caption = 'Mostek biodrowy — wypychanie z pośladka';
      body = `
        <circle cx="56" cy="114" r="10" fill="#CBD5E1"/>
        <g class="anim-bridge" style="transform-origin:66px 116px">
          <line x1="66" y1="116" x2="150" y2="108" stroke="#10B981" stroke-width="9" stroke-linecap="round"/>
          <line x1="150" y1="108" x2="188" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
          <line x1="150" y1="108" x2="215" y2="78" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"/>
        </g>
      `;
      break;

    case 'dead_bug':
      caption = 'Leżenie na plecach — lędźwia przyklejone do karimaty!';
      body = `
        <circle cx="66" cy="114" r="10" fill="#CBD5E1"/>
        <line x1="76" y1="118" x2="158" y2="118" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <!-- Ręka pracująca -->
        <g class="anim-arm-back" style="transform-origin:92px 116px">
          <line x1="92" y1="116" x2="92" y2="66" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        </g>
        <!-- Noga pracująca -->
        <g class="anim-leg-out" style="transform-origin:158px 118px">
          <polyline points="158,118 164,76 208,76" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      `;
      break;

    case 'plank':
      caption = 'Sztywna linia ciała — ciężar głównie na prawej stopie';
      body = `
        <circle cx="68" cy="82" r="10" fill="#CBD5E1"/>
        <polyline points="82,92 82,124 106,124" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="80" y1="90" x2="162" y2="96" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <line x1="162" y1="96" x2="226" y2="122" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <rect x="214" y="106" width="16" height="20" rx="4" fill="#38BDF8" opacity="0.85"/>
        <line x1="76" y1="74" x2="226" y2="104" stroke="#10B981" stroke-width="2" stroke-dasharray="5 4"/>
      `;
      break;

    case 'side_plank':
      caption = 'Deska bokiem z kolan — stopy swobodnie za sobą';
      body = `
        <circle cx="78" cy="70" r="10" fill="#CBD5E1"/>
        <line x1="88" y1="84" x2="88" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <line x1="88" y1="82" x2="164" y2="94" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <line x1="164" y1="94" x2="210" y2="122" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
      `;
      break;

    case 'pushup':
      caption = 'Pompki / wysoki podpór — sztywny core, łokcie ~45°';
      body = `
        <g class="anim-pushup" style="transform-origin:226px 122px">
          <circle cx="68" cy="64" r="10" fill="#CBD5E1"/>
          <line x1="82" y1="74" x2="160" y2="96" stroke="#F59E0B" stroke-width="9" stroke-linecap="round"/>
          <line x1="160" y1="96" x2="226" y2="122" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
          <line x1="84" y1="76" x2="84" y2="124" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        </g>
        <rect x="216" y="108" width="16" height="18" rx="4" fill="#38BDF8" opacity="0.85"/>
      `;
      break;

    case 'floor_press':
      caption = 'Leżąc na karimacie — pełna ochrona stopy i barków';
      body = `
        <circle cx="64" cy="114" r="10" fill="#CBD5E1"/>
        <line x1="74" y1="118" x2="156" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <polyline points="156,118 190,94 214,124" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-press-up">
          <line x1="102" y1="114" x2="102" y2="66" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
          <circle cx="102" cy="54" r="11" fill="#FBBF24"/>
        </g>
      `;
      break;

    case 'seated_press':
      caption = 'Pozycja siedząca — proste plecy i napięty brzuch';
      body = `
        <circle cx="122" cy="54" r="10" fill="#CBD5E1"/>
        <line x1="122" y1="64" x2="122" y2="118" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <line x1="122" y1="120" x2="208" y2="120" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <rect x="198" y="104" width="15" height="20" rx="4" fill="#38BDF8"/>
        <g class="anim-press-up">
          <line x1="128" y1="74" x2="136" y2="34" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
          <circle cx="136" cy="24" r="10" fill="#FBBF24"/>
        </g>
      `;
      break;

    case 'seated_row':
      caption = 'Siedząc — praca pleców / gumy bez obciążania lewej stopy';
      body = `
        <circle cx="102" cy="52" r="10" fill="#CBD5E1"/>
        <line x1="102" y1="62" x2="102" y2="118" stroke="#FB923C" stroke-width="9" stroke-linecap="round"/>
        <line x1="102" y1="120" x2="200" y2="120" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <g class="anim-row-pull">
          <line x1="106" y1="76" x2="152" y2="86" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        </g>
        <line x1="148" y1="86" x2="204" y2="116" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 3"/>
      `;
      break;

    case 'mobility_twist':
      caption = 'Rotacja klatki piersiowej — kolana zostają złączone';
      body = `
        <circle cx="72" cy="96" r="10" fill="#CBD5E1"/>
        <line x1="82" y1="100" x2="152" y2="106" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <polyline points="152,106 184,90 198,120" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-arm-back" style="transform-origin:100px 100px">
          <line x1="100" y1="100" x2="146" y2="62" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>
        </g>
      `;
      break;

    case 'cat_cow':
      caption = 'Klęk podparty — miękki koc pod lewą golenią';
      body = `
        <circle cx="74" cy="76" r="10" fill="#CBD5E1"/>
        <line x1="90" y1="84" x2="90" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <path class="anim-bob-small" d="M 90 84 Q 134 62 178 86" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <line x1="178" y1="86" x2="178" y2="122" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <rect x="168" y="118" width="44" height="9" rx="4" fill="#38BDF8" opacity="0.65"/>
      `;
      break;

    default:
      caption = 'Kontrolowany ruch z pełnym oddechem i napięciem core';
      body = `
        <circle cx="140" cy="40" r="11" fill="#CBD5E1"/>
        <line x1="140" y1="52" x2="140" y2="92" stroke="#F59E0B" stroke-width="9" stroke-linecap="round"/>
        <line x1="140" y1="92" x2="122" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <line x1="140" y1="92" x2="158" y2="124" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
      `;
      break;
  }

  return `
    <div class="diagram-box">
      <svg viewBox="0 0 280 144" class="diagram-svg" aria-label="${escapeHtml(caption)}">
        ${baseFloor}
        ${body}
      </svg>
      <div class="diagram-caption">${escapeHtml(caption)}</div>
    </div>
  `;
}

export function renderExerciseDetailView(container, app) {
  const { exerciseId, backTab, backLabel } = app.detailContext || {};
  const ex = store.getExercise(exerciseId);

  if (!ex) {
    app.closeExerciseDetail();
    return;
  }

  const cat = CATEGORIES[ex.category] || CATEGORIES.core;
  const ph = PHASES[ex.phase] || PHASES[1];
  const stat = RPG_STATS[cat.stat] || RPG_STATS.STR;
  const guide = getExerciseGuide(ex);
  const dur = store.estimateExerciseDuration(ex);
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(guide.ytQuery)}`;

  const targetText = ex.type === 'time'
    ? `${ex.defaultSets} serie × ${ex.defaultDurationSec}s${guide.sides === 2 ? ' (na każdą stronę)' : ''}`
    : ex.type === 'weight_reps'
      ? `${ex.defaultSets} serie × ${ex.defaultReps} powt. (${ex.defaultWeightKg} kg)${guide.sides === 2 ? ' na stronę' : ''}`
      : ex.defaultSetTargets
        ? `${ex.defaultSetTargets.length} serie (${ex.defaultSetTargets.join(' / ')} powt.)`
        : `${ex.defaultSets} serie × ${ex.defaultReps} powt.${guide.sides === 2 ? ' (na każdą stronę)' : ''}`;

  const html = `
    <div class="detail-topbar">
      <button class="btn btn-secondary btn-sm" data-action="back">← ${escapeHtml(backLabel || 'Wróć')}</button>
      <span class="tag-phase" style="color:${ph.badgeColor}; border-color:${ph.badgeColor}55">Faza ${ex.phase}</span>
    </div>

    <div class="card detail-hero-card" style="--cat-c:${cat.color}">
      <div class="ex-meta-tags">
        <span class="tag-stat" style="color:${stat.color}">${stat.icon} ${stat.name}</span>
        <span class="tag-cat" style="color:${cat.color}">${cat.label}</span>
      </div>
      <h1 class="detail-title">${escapeHtml(ex.name)}</h1>

      <div class="eq-tags" style="margin-top:10px">
        ${(ex.equipment || []).map(eq => `<span class="eq-tag">🧰 ${EQUIPMENT[eq] || eq}</span>`).join('')}
      </div>

      <!-- Czas setu i całego ćwiczenia -->
      <div class="detail-time-box">
        <div class="detail-time-row">
          <span>🎯 Domyślny zakres:</span>
          <strong>${escapeHtml(targetText)}</strong>
        </div>
        <div class="detail-time-row">
          <span>⏱ Czas 1 serii (praca):</span>
          <strong>ok. ${formatMinSec(dur.perSetWorkSec)}</strong>
        </div>
        <div class="detail-time-row">
          <span>⏳ Przerwa między seriami:</span>
          <strong>${formatMinSec(dur.restSec)}</strong>
        </div>
        <div class="detail-time-row total">
          <span>🕒 Całe ćwiczenie (z przerwami):</span>
          <strong>ok. ${formatMinSec(dur.totalSec)}</strong>
        </div>
      </div>
    </div>

    <!-- Animowany schemat + przycisk wideo YouTube -->
    <div class="card">
      <h3>🎬 Podgląd pozycji i wideo</h3>
      ${renderDiagramSvg(guide.diagram)}
      <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-yt btn-block" style="margin-top:12px">
        ▶ Obejrzyj wykonanie na YouTube
      </a>
    </div>

    <!-- Bezpieczeństwo Achillesa / Buta -->
    <div class="card detail-safety-card">
      <h3>🛡️ Bezpieczeństwo (But orto / Achilles)</h3>
      <p class="detail-body-text" style="margin-top:8px">${escapeHtml(ex.safetyNote)}</p>
    </div>

    <!-- Instrukcja krok po kroku -->
    <div class="card">
      <h3>📋 Instrukcja krok po kroku</h3>

      <div class="guide-step">
        <div class="guide-step-badge">1</div>
        <div>
          <div class="guide-step-title">Pozycja wyjściowa</div>
          <p class="detail-body-text">${escapeHtml(guide.setup)}</p>
        </div>
      </div>

      <div class="guide-step">
        <div class="guide-step-badge">2</div>
        <div>
          <div class="guide-step-title">Jak wykonać ruch</div>
          <p class="detail-body-text">${escapeHtml(guide.execution)}</p>
        </div>
      </div>

      <div class="guide-step warn">
        <div class="guide-step-badge">!</div>
        <div>
          <div class="guide-step-title">Najczęstsze błędy (czego unikać)</div>
          <p class="detail-body-text">${escapeHtml(guide.mistakes)}</p>
        </div>
      </div>
    </div>

    <button class="btn btn-primary btn-lg btn-block" data-action="back">← ${escapeHtml(backLabel || 'Wróć do treningu')}</button>
  `;

  container.innerHTML = html;

  container.onclick = e => {
    const btn = e.target.closest('[data-action="back"]');
    if (btn) {
      app.closeExerciseDetail();
    }
  };
}

import { store } from '../store.js';
import { CATEGORIES, PHASES, EQUIPMENT } from '../data/exercises.js';
import { RPG_STATS } from '../data/rpg.js';
import { getExerciseGuide } from '../data/guides.js';
import { MUSCLE_GROUPS, getExerciseMuscles } from '../data/muscles.js';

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

// Dedykowane, odrębne schematy SVG dla każdego typu ćwiczenia (działają 100% offline!)
function renderDiagramSvg(type) {
  const floor = `<line x1="18" y1="128" x2="262" y2="128" stroke="#334155" stroke-width="4" stroke-linecap="round"/>`;
  let body = '';
  let caption = 'Schemat pozycji i ruchu';

  switch (type) {
    case 'quad_sets':
      caption = 'Wciskanie tylnej strony kolana w zwinięty ręcznik (noga NIE unosi się!)';
      body = `
        <circle cx="52" cy="112" r="10" fill="#CBD5E1"/>
        <line x1="62" y1="116" x2="136" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <!-- Zwinięty ręcznik pod kolanem -->
        <ellipse cx="182" cy="121" rx="14" ry="7" fill="#F59E0B" opacity="0.85"/>
        <!-- Lewa noga wyprostowana na ręczniku -->
        <line x1="136" y1="118" x2="228" y2="116" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
        <rect x="220" y="99" width="16" height="22" rx="4" fill="#38BDF8"/>
        <!-- Pulsująca strzałka docisku kolana w dół -->
        <g class="anim-bob-small">
          <line x1="182" y1="74" x2="182" y2="104" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="182,110 175,99 189,99" fill="#FBBF24"/>
          <text x="182" y="64" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="800">WCIŚNIJ 5s</text>
        </g>
      `;
      break;

    case 'supine_leg':
      caption = 'Unoszenie prostej nogi w bucie (SLR) — kolano zablokowane!';
      body = `
        <circle cx="54" cy="112" r="10" fill="#CBD5E1"/>
        <line x1="64" y1="115" x2="138" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <polyline points="138,118 174,90 198,124" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-leg-lift" style="transform-origin:138px 118px">
          <line x1="138" y1="118" x2="226" y2="116" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <rect x="218" y="99" width="16" height="22" rx="4" fill="#38BDF8"/>
        </g>
        <path d="M 232 104 Q 246 78 224 58" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 4"/>
        <polygon points="220,54 230,57 223,64" fill="#FBBF24"/>
      `;
      break;

    case 'adductor_squeeze':
      caption = 'Widok od przodu/góry: ściskanie poduszki między ugiętymi kolanami';
      body = `
        <!-- Biodra u dołu -->
        <ellipse cx="140" cy="112" rx="34" ry="12" fill="#475569"/>
        <!-- Poduszka między kolanami -->
        <rect x="122" y="42" width="36" height="44" rx="10" fill="#F59E0B" opacity="0.85"/>
        <!-- Kolana ściskające poduszkę -->
        <line x1="112" y1="108" x2="112" y2="54" stroke="#10B981" stroke-width="10" stroke-linecap="round"/>
        <line x1="168" y1="108" x2="168" y2="54" stroke="#10B981" stroke-width="10" stroke-linecap="round"/>
        <!-- Strzałki ścisku do środka -->
        <g class="anim-row-pull">
          <line x1="74" y1="64" x2="100" y2="64" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="106,64 96,58 96,70" fill="#FBBF24"/>
        </g>
        <g class="anim-row-pull">
          <line x1="206" y1="64" x2="180" y2="64" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="174,64 184,58 184,70" fill="#FBBF24"/>
        </g>
        <text x="140" y="28" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="800">ŚCISKAJ KOLANAMI</text>
      `;
      break;

    case 'hamstring_band':
      caption = 'Guma ZA UDO (pod kolanem) — NIGDY za lewą stopę!';
      body = `
        <circle cx="52" cy="112" r="10" fill="#CBD5E1"/>
        <line x1="62" y1="116" x2="140" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <line x1="140" y1="120" x2="224" y2="122" stroke="#64748B" stroke-width="7" stroke-linecap="round"/>
        <!-- Noga unoszona z gumą za udo -->
        <line x1="140" y1="118" x2="164" y2="66" stroke="#A78BFA" stroke-width="8" stroke-linecap="round"/>
        <line x1="164" y1="66" x2="188" y2="38" stroke="#A78BFA" stroke-width="7" stroke-linecap="round"/>
        <rect x="184" y="24" width="15" height="20" rx="4" fill="#38BDF8"/>
        <!-- Ręce i guma zaczepiona za UDO -->
        <line x1="88" y1="112" x2="118" y2="84" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
        <line x1="118" y1="84" x2="154" y2="86" stroke="#F59E0B" stroke-width="3.5" stroke-dasharray="4 2"/>
        <text x="148" y="106" fill="#FBBF24" font-size="10" font-weight="800">GUMA ZA UDO</text>
      `;
      break;

    case 'figure_4':
      caption = 'Pozycja „4”: goleń jednej nogi nad kolanem drugiej, przyciągasz za UDO';
      body = `
        <circle cx="52" cy="112" r="10" fill="#CBD5E1"/>
        <line x1="62" y1="116" x2="140" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <!-- Dolna noga przyciągana do klatki -->
        <polyline points="140,118 164,74 206,76" fill="none" stroke="#64748B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Górna noga skrzyżowana tworząca "4" -->
        <polyline points="140,118 184,96 156,74" fill="none" stroke="#A78BFA" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Ręce chwytają za udo dolnej nogi -->
        <line x1="86" y1="112" x2="150" y2="90" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>
        <path d="M 150 56 Q 126 52 114 66" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 3"/>
        <polygon points="110,70 119,67 114,61" fill="#FBBF24"/>
      `;
      break;

    case 'clamshell':
      caption = 'Małża: leżenie na boku, kolana ugięte 90°, otwierasz górne kolano';
      body = `
        <circle cx="58" cy="108" r="10" fill="#CBD5E1"/>
        <line x1="68" y1="112" x2="136" y2="114" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <!-- Dolna noga ugięta -->
        <polyline points="136,116 176,122 152,124" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Górne kolano otwierające się jak muszla -->
        <g class="anim-leg-lift" style="transform-origin:136px 114px">
          <polyline points="136,114 182,102 156,120" fill="none" stroke="#10B981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <!-- Guma nad kolanami -->
        <line x1="168" y1="92" x2="170" y2="122" stroke="#F59E0B" stroke-width="3.5" stroke-dasharray="4 2"/>
        <path d="M 192 106 Q 204 82 184 66" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 3"/>
      `;
      break;

    case 'side_lying':
      caption = 'Leżenie na boku — unoszenie prostej lewej nogi bokiem w górę';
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
      caption = 'Siedząc na krześle — prostowanie kolana z gumą na goleni';
      body = `
        <polyline points="85,55 85,126 M 85,92 142,92 142,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="105" cy="40" r="10" fill="#CBD5E1"/>
        <line x1="104" y1="50" x2="104" y2="86" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <line x1="104" y1="86" x2="146" y2="86" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <g class="anim-knee-ext" style="transform-origin:146px 86px">
          <line x1="146" y1="86" x2="152" y2="124" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <rect x="144" y="110" width="18" height="16" rx="4" fill="#38BDF8"/>
        </g>
        <line x1="88" y1="115" x2="149" y2="112" stroke="#F59E0B" stroke-width="3" stroke-dasharray="4 3"/>
      `;
      break;

    case 'prone_hip_ext':
      caption = 'Leżenie na brzuchu — lekkie uniesienie lewego uda z pośladka';
      body = `
        <circle cx="58" cy="116" r="10" fill="#CBD5E1"/>
        <line x1="68" y1="118" x2="144" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <g class="anim-leg-lift" style="transform-origin:144px 118px">
          <line x1="144" y1="118" x2="226" y2="116" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <rect x="218" y="99" width="16" height="20" rx="4" fill="#38BDF8"/>
        </g>
        <rect x="192" y="120" width="24" height="7" rx="3" fill="#475569"/>
        <path d="M 232 94 L 232 70" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4 3"/>
        <polygon points="232,64 227,73 237,73" fill="#FBBF24"/>
      `;
      break;

    case 'superman':
      caption = 'Leżenie na brzuchu — unosisz TYLKO klatkę i ręce (nogi leżą na macie)';
      body = `
        <g class="anim-bob-small">
          <circle cx="72" cy="104" r="10" fill="#CBD5E1"/>
          <line x1="36" y1="98" x2="74" y2="108" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
          <line x1="78" y1="108" x2="144" y2="118" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
        </g>
        <line x1="144" y1="118" x2="226" y2="120" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
        <rect x="216" y="103" width="16" height="20" rx="4" fill="#38BDF8"/>
        <rect x="192" y="120" width="24" height="7" rx="3" fill="#475569"/>
      `;
      break;

    case 'sphinx':
      caption = 'Pozycja Sfinksa: łagodny wyprost na przedramionach, barki w dół';
      body = `
        <circle cx="78" cy="70" r="10" fill="#CBD5E1"/>
        <!-- Przedramię pod barkiem -->
        <polyline points="84,84 84,124 54,124" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Tułów łagodnie uniesiony -->
        <path d="M 84 84 Q 112 114 150 118" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <!-- Nogi luźno na macie z poduszką pod golenią -->
        <line x1="150" y1="118" x2="230" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <rect x="220" y="101" width="16" height="20" rx="4" fill="#38BDF8"/>
        <rect x="196" y="120" width="22" height="7" rx="3" fill="#475569"/>
      `;
      break;

    case 'cobra':
      caption = 'Pozycja Kobry: wyprost klatki na dłoniach, biodra zostają na macie';
      body = `
        <circle cx="80" cy="48" r="10" fill="#CBD5E1"/>
        <!-- Ręce oparte dłońmi na macie -->
        <line x1="86" y1="62" x2="78" y2="124" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        <!-- Kręgosłup w łagodnym łuku -->
        <path d="M 86 62 Q 112 110 152 118" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <line x1="152" y1="118" x2="232" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <rect x="222" y="101" width="16" height="20" rx="4" fill="#38BDF8"/>
        <rect x="198" y="120" width="22" height="7" rx="3" fill="#475569"/>
      `;
      break;

    case 'childs_pose':
      caption = 'Pozycja Dziecka w bucie: poduszka między udami a łydkami chroni piętę!';
      body = `
        <!-- Ręce wyciągnięte daleko do przodu -->
        <line x1="36" y1="122" x2="96" y2="108" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>
        <circle cx="84" cy="112" r="9" fill="#CBD5E1"/>
        <!-- Plecy rozluźnione w łuku -->
        <path d="M 94 108 Q 134 84 172 94" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <!-- Poduszka ochronna między udami a łydkami -->
        <rect x="164" y="100" width="32" height="16" rx="7" fill="#10B981" opacity="0.85"/>
        <!-- Uda i golenie -->
        <polyline points="172,94 148,122 216,122" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="212" y="105" width="15" height="19" rx="4" fill="#38BDF8"/>
        <text x="180" y="84" text-anchor="middle" fill="#6EE7B7" font-size="10" font-weight="800">PODUSZKA</text>
      `;
      break;

    case 'supine_bridge':
      caption = 'Mostek biodrowy na prawej nodze — lewa noga w powietrzu';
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
      caption = 'Martwy Robak: lędźwia wciśnięte w matę, prostujesz przeciwną rękę i nogę';
      body = `
        <circle cx="64" cy="114" r="10" fill="#CBD5E1"/>
        <line x1="74" y1="118" x2="156" y2="118" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <g class="anim-arm-back" style="transform-origin:90px 116px">
          <line x1="90" y1="116" x2="90" y2="64" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g class="anim-leg-out" style="transform-origin:156px 118px">
          <polyline points="156,118 164,74 210,74" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      `;
      break;

    case 'hollow_body':
      caption = 'Hollow Body: łopatki lekko uniesione, kolana ugięte, lędźwia przyklejone!';
      body = `
        <circle cx="66" cy="96" r="10" fill="#CBD5E1"/>
        <path d="M 74 104 Q 112 122 152 116" fill="none" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <line x1="86" y1="108" x2="136" y2="102" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>
        <polyline points="152,116 174,80 212,86" fill="none" stroke="#10B981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      `;
      break;

    case 'plank':
      caption = 'Deska Klasyczna: sztywna linia, ciężar głównie na prawej stopie';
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
      caption = 'Deska bokiem z kolan — biodra uniesione, stopy luźno za sobą';
      body = `
        <circle cx="78" cy="70" r="10" fill="#CBD5E1"/>
        <line x1="88" y1="84" x2="88" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <line x1="88" y1="82" x2="164" y2="94" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <line x1="164" y1="94" x2="210" y2="122" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
      `;
      break;

    case 'pushup':
      caption = 'Pompki / wysoki podpór — sztywny core, łokcie ~45° od tułowia';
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
      caption = 'KB Floor Press: wyciskanie jednorącz leżąc na macie';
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

    case 'kb_pullover':
      caption = 'KB Pullover: przenoszenie kettlebella oburącz łukiem za głowę';
      body = `
        <circle cx="96" cy="114" r="10" fill="#CBD5E1"/>
        <line x1="106" y1="118" x2="184" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <polyline points="184,118 214,94 234,124" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-arm-back" style="transform-origin:122px 116px">
          <line x1="122" y1="116" x2="122" y2="62" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
          <circle cx="122" cy="52" r="10" fill="#FBBF24"/>
        </g>
        <path d="M 112 52 Q 72 56 64 96" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/>
      `;
      break;

    case 'seated_press':
      caption = 'Z-Press: wyciskanie kettlebella siedząc na macie — proste plecy!';
      body = `
        <circle cx="116" cy="56" r="10" fill="#CBD5E1"/>
        <line x1="116" y1="66" x2="116" y2="118" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <line x1="116" y1="120" x2="208" y2="120" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <rect x="198" y="104" width="15" height="20" rx="4" fill="#38BDF8"/>
        <g class="anim-press-up">
          <line x1="122" y1="76" x2="128" y2="34" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
          <circle cx="128" cy="24" r="10" fill="#FBBF24"/>
        </g>
      `;
      break;

    case 'kb_halo':
      caption = 'Kettlebell Halo: krążenie kettlebellem dookoła nieruchomej głowy';
      body = `
        <!-- Widok z przodu (siedząc) -->
        <circle cx="140" cy="54" r="13" fill="#CBD5E1"/>
        <line x1="140" y1="68" x2="140" y2="124" stroke="#FB923C" stroke-width="14" stroke-linecap="round"/>
        <!-- Orbita Halo wokół głowy -->
        <ellipse cx="140" cy="52" rx="48" ry="18" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="5 4"/>
        <g class="anim-row-pull">
          <circle cx="182" cy="52" r="10" fill="#FBBF24"/>
          <line x1="148" y1="78" x2="180" y2="56" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>
        </g>
      `;
      break;

    case 'kb_biceps':
      caption = 'Siedząc na krześle: kontrolowane uginanie ramion z KB (biceps)';
      body = `
        <polyline points="96,62 96,126 M 96,96 150,96 150,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="116" cy="44" r="10" fill="#CBD5E1"/>
        <line x1="116" y1="54" x2="116" y2="92" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>
        <line x1="116" y1="66" x2="118" y2="90" stroke="#FB923C" stroke-width="7" stroke-linecap="round"/>
        <g class="anim-arm-back" style="transform-origin:118px 90px">
          <line x1="118" y1="90" x2="152" y2="86" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
          <circle cx="158" cy="84" r="9" fill="#F59E0B"/>
        </g>
      `;
      break;

    case 'kb_triceps':
      caption = 'Siedząc: wyprost ramion z KB za głową (łokcie blisko uszu!)';
      body = `
        <polyline points="96,68 96,126 M 96,100 150,100 150,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="122" cy="52" r="10" fill="#CBD5E1"/>
        <line x1="122" y1="62" x2="122" y2="96" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>
        <g class="anim-press-up">
          <polyline points="122,70 114,38 100,44" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="96" cy="46" r="9" fill="#FBBF24"/>
        </g>
      `;
      break;

    case 'band_pull_aparts':
      caption = 'Widok z przodu: rozciąganie gumy na boki do klatki (łączenie łopatek)';
      body = `
        <circle cx="140" cy="46" r="12" fill="#CBD5E1"/>
        <line x1="140" y1="60" x2="140" y2="124" stroke="#FB923C" stroke-width="14" stroke-linecap="round"/>
        <line x1="68" y1="74" x2="212" y2="74" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <line x1="68" y1="74" x2="212" y2="74" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="5 3"/>
        <polygon points="56,74 68,67 68,81" fill="#FBBF24"/>
        <polygon points="224,74 212,67 212,81" fill="#FBBF24"/>
      `;
      break;

    case 'shoulder_dislocates':
      caption = 'Szeroki chwyt gumy i płynne przenoszenie łukiem nad głową za plecy';
      body = `
        <circle cx="140" cy="64" r="12" fill="#CBD5E1"/>
        <line x1="140" y1="78" x2="140" y2="124" stroke="#A78BFA" stroke-width="14" stroke-linecap="round"/>
        <line x1="140" y1="84" x2="86" y2="38" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
        <line x1="140" y1="84" x2="194" y2="38" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
        <line x1="86" y1="38" x2="194" y2="38" stroke="#FBBF24" stroke-width="4"/>
        <path d="M 74 48 Q 140 12 206 48" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/>
      `;
      break;

    case 'pallof_press':
      caption = 'Pallof Press: siedzisz bokiem do gumy i wypychasz ręce prosto (antyrotacja)';
      body = `
        <!-- Punkt zaczepu gumy po lewej -->
        <rect x="28" y="42" width="10" height="86" rx="3" fill="#475569"/>
        <circle cx="164" cy="48" r="11" fill="#CBD5E1"/>
        <line x1="164" y1="60" x2="164" y2="124" stroke="#38BDF8" stroke-width="13" stroke-linecap="round"/>
        <g class="anim-row-pull">
          <line x1="164" y1="78" x2="112" y2="78" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
          <line x1="38" y1="78" x2="112" y2="78" stroke="#10B981" stroke-width="3.5" stroke-dasharray="5 3"/>
        </g>
        <text x="164" y="28" text-anchor="middle" fill="#38BDF8" font-size="10" font-weight="800">NIE SKRĘCAJ TUŁOWIA</text>
      `;
      break;

    case 'seated_row':
      caption = 'Wiosłowanie gumą: guma zaczepiona o PRAWĄ stopę, ciągniesz łokcie w tył';
      body = `
        <circle cx="102" cy="52" r="10" fill="#CBD5E1"/>
        <line x1="102" y1="62" x2="102" y2="118" stroke="#FB923C" stroke-width="9" stroke-linecap="round"/>
        <line x1="102" y1="120" x2="202" y2="120" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <g class="anim-row-pull">
          <line x1="106" y1="76" x2="152" y2="86" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        </g>
        <line x1="148" y1="86" x2="204" y2="116" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 3"/>
      `;
      break;

    case 'mobility_twist':
      caption = 'Otwieranie Książki: kolana złączone na boku, górna ręka otwiera klatkę';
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
      caption = 'Koci Grzbiet: naprzemienne zaokrąglanie i łagodne opuszczanie pleców';
      body = `
        <circle cx="74" cy="76" r="10" fill="#CBD5E1"/>
        <line x1="90" y1="84" x2="90" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <path class="anim-bob-small" d="M 90 84 Q 134 58 178 86" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <line x1="178" y1="86" x2="178" y2="122" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <rect x="168" y="118" width="44" height="9" rx="4" fill="#38BDF8" opacity="0.65"/>
      `;
      break;

    case 'banded_knee_abd':
      caption = 'Odwodzenie kolan NA ZEWNĄTRZ przeciw gumie 4FIZJO (guma NAD kolanami!)';
      body = `
        <ellipse cx="140" cy="112" rx="34" ry="12" fill="#475569"/>
        <!-- Mini-band rozciągany nad kolanami -->
        <line x1="96" y1="68" x2="184" y2="68" stroke="#F59E0B" stroke-width="4.5" stroke-dasharray="6 3"/>
        <line x1="104" y1="108" x2="98" y2="54" stroke="#10B981" stroke-width="10" stroke-linecap="round"/>
        <line x1="176" y1="108" x2="182" y2="54" stroke="#10B981" stroke-width="10" stroke-linecap="round"/>
        <!-- Strzałki rozpychania NA ZEWNĄTRZ -->
        <line x1="88" y1="64" x2="58" y2="64" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="52,64 62,58 62,70" fill="#FBBF24"/>
        <line x1="192" y1="64" x2="222" y2="64" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="228,64 218,58 218,70" fill="#FBBF24"/>
        <text x="140" y="28" text-anchor="middle" fill="#6EE7B7" font-size="11" font-weight="800">ROZSUŃ KOLANA NA BOKI</text>
      `;
      break;

    case 'mcgill_curlup':
      caption = 'Brzuszek McGilla: dłonie pod lędźwiami, mikro-uniesienie głowy i łopatek (2–3 cm)';
      body = `
        <g class="anim-bob-small">
          <circle cx="54" cy="105" r="10" fill="#CBD5E1"/>
          <line x1="64" y1="109" x2="108" y2="117" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        </g>
        <line x1="108" y1="117" x2="148" y2="118" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <!-- Dłoń wsunięta pod naturalny łuk lędźwi -->
        <ellipse cx="118" cy="123" rx="14" ry="4" fill="#FBBF24"/>
        <!-- Prawa noga ugięta, lewa prosta w bucie -->
        <polyline points="148,118 180,88 202,124" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="148" y1="120" x2="232" y2="120" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
        <rect x="224" y="103" width="15" height="20" rx="4" fill="#38BDF8"/>
        <text x="90" y="72" text-anchor="middle" fill="#FBBF24" font-size="10" font-weight="800">UNIEŚ 2–3 CM • 8s</text>
      `;
      break;

    case 'bird_dog':
      caption = 'Ptak-Pies: prosta ręka w przód + przeciwna noga w tył, gruba poduszka pod lewą golenią';
      body = `
        <circle cx="96" cy="70" r="10" fill="#CBD5E1"/>
        <!-- Podporowa ręka i kolano na poduszce -->
        <line x1="108" y1="80" x2="108" y2="124" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <line x1="176" y1="84" x2="176" y2="122" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
        <rect x="164" y="117" width="40" height="9" rx="4" fill="#10B981" opacity="0.8"/>
        <!-- Tułów w neutralnym poziomie -->
        <line x1="108" y1="80" x2="176" y2="84" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
        <!-- Wyciągnięta ręka i przeciwna noga -->
        <g class="anim-bob-small">
          <line x1="108" y1="78" x2="48" y2="74" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
          <line x1="176" y1="84" x2="244" y2="82" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
        </g>
        <text x="144" y="48" text-anchor="middle" fill="#38BDF8" font-size="10" font-weight="800">NIE PRZEKRĘCAJ BIODER</text>
      `;
      break;

    case 'band_woodchop':
      caption = 'Drwal w siadzie: skośny ruch z góry do przeciwnego biodra przy nieruchomej miednicy';
      body = `
        <rect x="26" y="18" width="12" height="108" rx="3" fill="#475569"/>
        <polyline points="146,72 146,126 M 146,98 198,98 198,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="168" cy="46" r="11" fill="#CBD5E1"/>
        <line x1="168" y1="58" x2="168" y2="96" stroke="#38BDF8" stroke-width="11" stroke-linecap="round"/>
        <!-- Długa guma ze skosu z góry -->
        <line x1="38" y1="26" x2="134" y2="76" stroke="#FBBF24" stroke-width="3.5" stroke-dasharray="5 3"/>
        <line x1="166" y1="68" x2="134" y2="76" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
        <path d="M 118 52 L 154 102" stroke="#10B981" stroke-width="2.5" stroke-dasharray="4 3"/>
        <polygon points="158,107 148,103 156,96" fill="#10B981"/>
      `;
      break;

    case 'kb_bottoms_up':
      caption = 'Bottoms-Up KB Hold w siadzie: kula dnem do góry, prosty nadgarstek, aktywny brzuch';
      body = `
        <polyline points="104,72 104,126 M 104,100 158,100 158,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="128" cy="48" r="10" fill="#CBD5E1"/>
        <line x1="128" y1="58" x2="128" y2="96" stroke="#38BDF8" stroke-width="10" stroke-linecap="round"/>
        <!-- Ramię 90° + KB dnem do góry -->
        <polyline points="128,70 156,74 160,50" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-bob-small">
          <rect x="153" y="38" width="14" height="10" rx="3" fill="none" stroke="#FBBF24" stroke-width="3"/>
          <circle cx="160" cy="28" r="11" fill="#FBBF24"/>
        </g>
        <text x="208" y="36" text-anchor="middle" fill="#FBBF24" font-size="10" font-weight="800">DNEM DO GÓRY</text>
      `;
      break;

    case 'band_chest_press':
      caption = 'Wyciskanie długiej gumy KUDDA w siadzie: łokcie ~45°, zero nacisku na lewą stopę!';
      body = `
        <polyline points="84,54 84,126 M 84,94 142,94 142,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="108" cy="42" r="10" fill="#CBD5E1"/>
        <line x1="108" y1="52" x2="108" y2="92" stroke="#F59E0B" stroke-width="10" stroke-linecap="round"/>
        <g class="anim-row-pull">
          <line x1="112" y1="66" x2="188" y2="66" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
          <line x1="84" y1="68" x2="188" y2="68" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="5 3"/>
        </g>
        <polygon points="204,66 192,60 192,72" fill="#FBBF24"/>
      `;
      break;

    case 'serratus_punch':
      caption = 'Serratus Punch leżąc: łokieć ZABLOKOWANY, wypychasz samą łopatkę 5 cm w sufit';
      body = `
        <circle cx="64" cy="114" r="10" fill="#CBD5E1"/>
        <line x1="74" y1="118" x2="156" y2="118" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <polyline points="156,118 190,94 214,124" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-bob-small">
          <line x1="104" y1="114" x2="104" y2="48" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
          <circle cx="104" cy="42" r="8" fill="#FBBF24"/>
          <line x1="126" y1="74" x2="126" y2="42" stroke="#10B981" stroke-width="3"/>
          <polygon points="126,34 120,44 132,44" fill="#10B981"/>
        </g>
        <text x="174" y="54" text-anchor="middle" fill="#6EE7B7" font-size="10" font-weight="800">+5 CM ŁOPATKĄ</text>
      `;
      break;

    case 'band_triceps_pushdown':
      caption = 'Triceps Pushdown w siadzie: łokcie przyklejone do tułowia, prostujesz przedramiona w dół';
      body = `
        <rect x="196" y="14" width="12" height="112" rx="3" fill="#475569"/>
        <polyline points="86,62 86,126 M 86,98 138,98 138,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="110" cy="44" r="10" fill="#CBD5E1"/>
        <line x1="110" y1="54" x2="110" y2="94" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/>
        <line x1="110" y1="64" x2="116" y2="86" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
        <line x1="116" y1="86" x2="148" y2="104" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        <line x1="196" y1="22" x2="148" y2="104" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="5 3"/>
        <polygon points="154,114 146,105 157,102" fill="#FBBF24"/>
      `;
      break;

    case 'band_lat_pulldown':
      caption = 'Ściąganie gumy z góry w siadzie: łokcie w dół do żeber (litera W), schowane dolne żebra';
      body = `
        <line x1="88" y1="18" x2="192" y2="18" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <circle cx="140" cy="52" r="12" fill="#CBD5E1"/>
        <line x1="140" y1="66" x2="140" y2="124" stroke="#FB923C" stroke-width="14" stroke-linecap="round"/>
        <g class="anim-bob-small">
          <polyline points="140,74 102,68 94,42" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="140,74 178,68 186,42" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="140" y1="18" x2="94" y2="42" stroke="#38BDF8" stroke-width="3" stroke-dasharray="5 3"/>
          <line x1="140" y1="18" x2="186" y2="42" stroke="#38BDF8" stroke-width="3" stroke-dasharray="5 3"/>
        </g>
        <polygon points="94,88 88,78 100,78" fill="#10B981"/>
        <polygon points="186,88 180,78 192,78" fill="#10B981"/>
      `;
      break;

    case 'band_face_pull':
      caption = 'Face Pull w siadzie: ciągniesz gumę KUDDA do czoła/uszu z rotacją dłoni na zewnątrz';
      body = `
        <rect x="26" y="34" width="12" height="92" rx="3" fill="#475569"/>
        <polyline points="196,62 196,126 M 148,98 196,98 148,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="172" cy="46" r="10" fill="#CBD5E1"/>
        <line x1="172" y1="56" x2="172" y2="96" stroke="#FB923C" stroke-width="10" stroke-linecap="round"/>
        <g class="anim-row-pull">
          <polyline points="170,66 142,60 134,42" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="38" y1="54" x2="134" y2="46" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="5 3"/>
        </g>
        <polygon points="154,38 142,33 142,44" fill="#10B981"/>
      `;
      break;

    case 'mini_band_ext_rot':
      caption = 'Rotacja zewnętrzna z Mini-Band 4FIZJO: łokcie przyklejone do żeber, rozsuwasz nadgarstki';
      body = `
        <circle cx="140" cy="42" r="12" fill="#CBD5E1"/>
        <line x1="140" y1="56" x2="140" y2="124" stroke="#FB923C" stroke-width="14" stroke-linecap="round"/>
        <!-- Łokcie przy tułowiu, przedramiona rozsuwane na boki -->
        <polyline points="122,68 114,94 84,94" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="158,68 166,94 196,94" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Czerwony Mini-Band 4FIZJO -->
        <line x1="84" y1="94" x2="196" y2="94" stroke="#F43F5E" stroke-width="4.5" stroke-dasharray="6 3"/>
        <polygon points="66,94 78,88 78,100" fill="#FBBF24"/>
        <polygon points="214,94 202,88 202,100" fill="#FBBF24"/>
        <text x="140" y="22" text-anchor="middle" fill="#FDA4AF" font-size="10" font-weight="800">ŁOKCIE PRZY ŻEBRACH</text>
      `;
      break;

    case 'seated_iyt':
      caption = 'Unoszenia łopatkowe I-Y-T w siadzie: prosty tułów pochylony 30°, kciuki w górę';
      body = `
        <circle cx="140" cy="60" r="11" fill="#CBD5E1"/>
        <line x1="140" y1="72" x2="140" y2="124" stroke="#FB923C" stroke-width="13" stroke-linecap="round"/>
        <!-- Litery T, Y i I -->
        <line x1="72" y1="80" x2="208" y2="80" stroke="#64748B" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 3"/>
        <line x1="140" y1="78" x2="92" y2="34" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        <line x1="140" y1="78" x2="188" y2="34" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
        <text x="74" y="68" fill="#94A3B8" font-size="11" font-weight="800">T</text>
        <text x="90" y="26" fill="#FBBF24" font-size="11" font-weight="800">Y</text>
        <text x="140" y="22" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="800">I</text>
      `;
      break;

    case 'seated_thoracic_ext':
      caption = 'Wyprost piersiowy na krześle: oparcie pod łopatkami, dłonie za głową, łagodne otwarcie';
      body = `
        <polyline points="104,64 104,126 M 104,96 158,96 158,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <path d="M 118 94 Q 112 72 94 50" fill="none" stroke="#A78BFA" stroke-width="10" stroke-linecap="round"/>
        <circle cx="86" cy="40" r="10" fill="#CBD5E1"/>
        <polyline points="108,66 122,42 96,38" fill="none" stroke="#FBBF24" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 74 58 Q 68 38 84 26" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="4 3"/>
      `;
      break;

    case 'wall_slides':
      caption = 'Ślizgi po ścianie z Mini-Band 4FIZJO: przedramiona w górę po ścianie bez unoszenia barków';
      body = `
        <line x1="186" y1="16" x2="186" y2="126" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
        <circle cx="118" cy="48" r="10" fill="#CBD5E1"/>
        <line x1="118" y1="58" x2="118" y2="118" stroke="#A78BFA" stroke-width="10" stroke-linecap="round"/>
        <g class="anim-bob-small">
          <polyline points="122,72 162,72 180,38" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="178" cy="44" r="5" fill="#F43F5E"/>
          <line x1="204" y1="74" x2="204" y2="34" stroke="#10B981" stroke-width="3"/>
          <polygon points="204,26 198,36 210,36" fill="#10B981"/>
        </g>
      `;
      break;

    case 'wall_angels':
      caption = 'Aniołki przy ścianie w siadzie: plecy, łokcie i nadgarstki blisko ściany, płynny ślizg W → Y';
      body = `
        <rect x="64" y="18" width="152" height="108" rx="8" fill="#1E293B" opacity="0.55" stroke="#334155"/>
        <circle cx="140" cy="48" r="12" fill="#CBD5E1"/>
        <line x1="140" y1="62" x2="140" y2="122" stroke="#A78BFA" stroke-width="14" stroke-linecap="round"/>
        <g class="anim-bob-small">
          <polyline points="140,74 102,74 96,40" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="140,74 178,74 184,40" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <text x="140" y="29" text-anchor="middle" fill="#C4B5FD" font-size="10" font-weight="800">ŚLIZG W ↔ Y PO ŚCIANIE</text>
      `;
      break;

    case 'calf_raise':
      caption = 'Praca łydki / stopy: kontrolowane wspięcie lub docisk przodostopia (Faza 1: WYŁĄCZNIE prawa noga!)';
      body = `
        <polyline points="82,58 82,126 M 82,94 140,94 140,126" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <circle cx="104" cy="42" r="10" fill="#CBD5E1"/>
        <line x1="104" y1="52" x2="104" y2="90" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>
        <line x1="104" y1="90" x2="152" y2="90" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>
        <!-- KB opcjonalnie na kolanie + podnoszona pięta -->
        <g class="anim-bob-small">
          <circle cx="148" cy="74" r="10" fill="#FBBF24"/>
          <line x1="152" y1="90" x2="152" y2="116" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
          <line x1="152" y1="116" x2="174" y2="124" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
        </g>
        <line x1="196" y1="118" x2="196" y2="86" stroke="#FBBF24" stroke-width="3"/>
        <polygon points="196,78 190,88 202,88" fill="#FBBF24"/>
      `;
      break;

    case 'kb_hinge':
      caption = 'Zawias biodrowy / Box Squat: proste plecy, biodra cofane w tył, kolana stabilne';
      body = `
        <circle cx="106" cy="46" r="10" fill="#CBD5E1"/>
        <line x1="112" y1="56" x2="152" y2="84" stroke="#F59E0B" stroke-width="9" stroke-linecap="round"/>
        <line x1="152" y1="84" x2="136" y2="124" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
        <line x1="116" y1="62" x2="116" y2="104" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
        <circle cx="116" cy="112" r="9" fill="#FBBF24"/>
        <path d="M 164 82 L 194 82" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 3"/>
        <polygon points="200,82 190,76 190,88" fill="#38BDF8"/>
        <text x="196" y="70" text-anchor="middle" fill="#38BDF8" font-size="10" font-weight="800">BIODRA W TYŁ</text>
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
        ${floor}
        ${body}
      </svg>
      <div class="diagram-caption">${escapeHtml(caption)}</div>
    </div>
  `;
}

// Mapa anatomiczna (PRZÓD + TYŁ): pokazuje dokładnie, które mięśnie pracują i co masz czuć!
function renderMuscleMapSvg(muscleInfo) {
  const prim = new Set(muscleInfo.primary || []);
  const sec = new Set(muscleInfo.secondary || []);
  const styleFor = (id) => {
    if (prim.has(id)) return 'fill="#F43F5E" stroke="#FDA4AF" stroke-width="1.2" opacity="0.95"';
    if (sec.has(id)) return 'fill="#F59E0B" stroke="#FDE68A" stroke-width="1" opacity="0.82"';
    return 'fill="#263449" stroke="#334155" stroke-width="0.6" opacity="0.55"';
  };

  const silhouette = (cx) => `
    <!-- Głowa i szyja -->
    <circle cx="${cx}" cy="24" r="11" fill="#1E293B" stroke="#475569" stroke-width="1.5"/>
    <rect x="${cx - 5}" y="34" width="10" height="8" rx="3" fill="#1E293B"/>
    <!-- Tułów -->
    <path d="M ${cx - 24} 44 Q ${cx} 39 ${cx + 24} 44 L ${cx + 20} 102 Q ${cx} 108 ${cx - 20} 102 Z" fill="#1E293B" stroke="#475569" stroke-width="1.4"/>
    <!-- Ramiona i przedramiona -->
    <path d="M ${cx - 24} 45 L ${cx - 35} 82 L ${cx - 40} 112 L ${cx - 32} 114 L ${cx - 25} 84 L ${cx - 19} 56 Z" fill="#1E293B" stroke="#475569" stroke-width="1.3"/>
    <path d="M ${cx + 24} 45 L ${cx + 35} 82 L ${cx + 40} 112 L ${cx + 32} 114 L ${cx + 25} 84 L ${cx + 19} 56 Z" fill="#1E293B" stroke="#475569" stroke-width="1.3"/>
    <!-- Nogi i stopy -->
    <path d="M ${cx - 19} 102 L ${cx - 21} 148 L ${cx - 19} 188 L ${cx - 23} 196 L ${cx - 8} 196 L ${cx - 7} 148 L ${cx - 2} 106 Z" fill="#1E293B" stroke="#475569" stroke-width="1.3"/>
    <path d="M ${cx + 19} 102 L ${cx + 21} 148 L ${cx + 19} 188 L ${cx + 23} 196 L ${cx + 8} 196 L ${cx + 7} 148 L ${cx + 2} 106 Z" fill="#1E293B" stroke="#475569" stroke-width="1.3"/>
  `;

  const fx = 82;
  const bx = 238;

  const primChips = (muscleInfo.primary || [])
    .map(id => MUSCLE_GROUPS[id]?.label)
    .filter(Boolean)
    .map(lbl => `<span class="muscle-chip primary">🔴 ${escapeHtml(lbl)}</span>`)
    .join('');
  const secChips = (muscleInfo.secondary || [])
    .map(id => MUSCLE_GROUPS[id]?.label)
    .filter(Boolean)
    .map(lbl => `<span class="muscle-chip secondary">🟡 ${escapeHtml(lbl)}</span>`)
    .join('');

  return `
    <div class="muscle-map-wrap">
      <svg viewBox="0 0 320 212" class="muscle-map-svg" aria-label="Mapa aktywnych mięśni (Przód i Tył)">
        <text x="${fx}" y="11" text-anchor="middle" fill="#94A3B8" font-size="10" font-weight="800" letter-spacing="1">PRZÓD</text>
        <text x="${bx}" y="11" text-anchor="middle" fill="#94A3B8" font-size="10" font-weight="800" letter-spacing="1">TYŁ</text>

        <!-- ===== SYLWETKA PRZÓD ===== -->
        ${silhouette(fx)}
        <!-- Barki przód/bok -->
        <ellipse cx="${fx - 24}" cy="51" rx="6.5" ry="7.5" ${styleFor('front_delts')}/>
        <ellipse cx="${fx + 24}" cy="51" rx="6.5" ry="7.5" ${styleFor('front_delts')}/>
        <!-- Klatka -->
        <path d="M ${fx - 18} 47 Q ${fx - 9} 44 ${fx - 1} 49 L ${fx - 1} 64 Q ${fx - 10} 67 ${fx - 18} 60 Z" ${styleFor('chest')}/>
        <path d="M ${fx + 18} 47 Q ${fx + 9} 44 ${fx + 1} 49 L ${fx + 1} 64 Q ${fx + 10} 67 ${fx + 18} 60 Z" ${styleFor('chest')}/>
        <!-- Zębaty przedni (pod pachą / żebra) -->
        <ellipse cx="${fx - 18}" cy="69" rx="4" ry="8" ${styleFor('serratus')}/>
        <ellipse cx="${fx + 18}" cy="69" rx="4" ry="8" ${styleFor('serratus')}/>
        <!-- Biceps -->
        <ellipse cx="${fx - 28}" cy="68" rx="4.5" ry="11" transform="rotate(14 ${fx - 28} 68)" ${styleFor('biceps')}/>
        <ellipse cx="${fx + 28}" cy="68" rx="4.5" ry="11" transform="rotate(-14 ${fx + 28} 68)" ${styleFor('biceps')}/>
        <!-- Przedramiona -->
        <ellipse cx="${fx - 34}" cy="96" rx="4" ry="13" transform="rotate(10 ${fx - 34} 96)" ${styleFor('forearms')}/>
        <ellipse cx="${fx + 34}" cy="96" rx="4" ry="13" transform="rotate(-10 ${fx + 34} 96)" ${styleFor('forearms')}/>
        <!-- Brzuch (prosty / core) -->
        <rect x="${fx - 8.5}" y="66" width="17" height="31" rx="6" ${styleFor('abs')}/>
        <!-- Skośne brzucha -->
        <path d="M ${fx - 17} 74 L ${fx - 10} 72 L ${fx - 10} 97 L ${fx - 17} 95 Z" ${styleFor('obliques')}/>
        <path d="M ${fx + 17} 74 L ${fx + 10} 72 L ${fx + 10} 97 L ${fx + 17} 95 Z" ${styleFor('obliques')}/>
        <!-- Zginacze biodra -->
        <ellipse cx="${fx - 11}" cy="105" rx="6" ry="5" ${styleFor('hip_flexors')}/>
        <ellipse cx="${fx + 11}" cy="105" rx="6" ry="5" ${styleFor('hip_flexors')}/>
        <!-- Czworogłowy uda -->
        <ellipse cx="${fx - 13}" cy="130" rx="6.5" ry="18" ${styleFor('quads')}/>
        <ellipse cx="${fx + 13}" cy="130" rx="6.5" ry="18" ${styleFor('quads')}/>
        <!-- Przywodziciele (wewn. udo) -->
        <ellipse cx="${fx - 5.5}" cy="126" rx="3.5" ry="14" ${styleFor('adductors')}/>
        <ellipse cx="${fx + 5.5}" cy="126" rx="3.5" ry="14" ${styleFor('adductors')}/>

        <!-- ===== SYLWETKA TYŁ ===== -->
        ${silhouette(bx)}
        <!-- Tył barku / Stożek rotatorów -->
        <ellipse cx="${bx - 24}" cy="51" rx="6.5" ry="7.5" ${styleFor('rear_delts')}/>
        <ellipse cx="${bx + 24}" cy="51" rx="6.5" ry="7.5" ${styleFor('rear_delts')}/>
        <!-- Góra pleców / łopatki / najszerszy -->
        <path d="M ${bx - 19} 46 Q ${bx} 40 ${bx + 19} 46 L ${bx + 15} 78 L ${bx} 83 L ${bx - 15} 78 Z" ${styleFor('upper_back')}/>
        <!-- Triceps -->
        <ellipse cx="${bx - 28}" cy="68" rx="4.5" ry="11" transform="rotate(14 ${bx - 28} 68)" ${styleFor('triceps')}/>
        <ellipse cx="${bx + 28}" cy="68" rx="4.5" ry="11" transform="rotate(-14 ${bx + 28} 68)" ${styleFor('triceps')}/>
        <!-- Dolne plecy / prostowniki -->
        <rect x="${bx - 11}" y="80" width="22" height="17" rx="6" ${styleFor('lower_back')}/>
        <!-- Pośladki -->
        <ellipse cx="${bx - 10}" cy="107" rx="9.5" ry="10.5" ${styleFor('glutes')}/>
        <ellipse cx="${bx + 10}" cy="107" rx="9.5" ry="10.5" ${styleFor('glutes')}/>
        <!-- Dwugłowy uda -->
        <ellipse cx="${bx - 12}" cy="133" rx="6.5" ry="17" ${styleFor('hamstrings')}/>
        <ellipse cx="${bx + 12}" cy="133" rx="6.5" ry="17" ${styleFor('hamstrings')}/>
        <!-- Łydka / stopa -->
        <ellipse cx="${bx - 13}" cy="168" rx="5.5" ry="15" ${styleFor('calves_foot')}/>
        <ellipse cx="${bx + 13}" cy="168" rx="5.5" ry="15" ${styleFor('calves_foot')}/>
        <ellipse cx="${bx - 14}" cy="193" rx="6.5" ry="4" ${styleFor('calves_foot')}/>
        <ellipse cx="${bx + 14}" cy="193" rx="6.5" ry="4" ${styleFor('calves_foot')}/>
      </svg>

      <div class="muscle-legend">
        ${primChips}
        ${secChips}
      </div>

      <div class="muscle-feel-box">
        <div class="muscle-feel-head">🎯 Co powinieneś czuć najbardziej:</div>
        <div class="muscle-feel-text">${escapeHtml(muscleInfo.feel)}</div>
      </div>
    </div>
  `;
}

export function renderExerciseDetailView(container, app) {
  const { exerciseId, backLabel } = app.detailContext || {};
  const ex = store.getExercise(exerciseId);

  if (!ex) {
    app.closeExerciseDetail();
    return;
  }

  const cat = CATEGORIES[ex.category] || CATEGORIES.core;
  const ph = PHASES[ex.phase] || PHASES[1];
  const stat = RPG_STATS[cat.stat] || RPG_STATS.STR;
  const guide = getExerciseGuide(ex);
  const muscleInfo = getExerciseMuscles(ex);
  const dur = store.estimateExerciseDuration(ex);
  const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(guide.ytQuery || ex.name)}`;
  const ytUrl = guide.ytUrl || ytSearchUrl;
  const resistanceText = ex.recommendedResistance || guide.recommendedResistance || '';
  const entryCriteria = ex.entryCriteria || guide.entryCriteria || '';
  const redFlags = ex.redFlags || guide.redFlags || '';

  const targetText = ex.type === 'time'
    ? `${ex.defaultSets} serie × ${ex.defaultDurationSec}s${guide.sides === 2 ? ' (obie strony w 1 serii)' : ''}`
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

      ${resistanceText ? `
        <div class="resistance-callout">
          <div class="resistance-callout-head">🎯 Zalecany opór / guma / ciężar</div>
          <div class="resistance-callout-body">${escapeHtml(resistanceText)}</div>
        </div>
      ` : ''}

      <!-- Czas setu i całego ćwiczenia -->
      <div class="detail-time-box">
        <div class="detail-time-row">
          <span>🎯 Domyślny zakres:</span>
          <strong>${escapeHtml(targetText)}</strong>
        </div>
        ${ex.defaultHoldSec > 0 ? `
          <div class="detail-time-row">
            <span>⏳ Przytrzymanie powtórzenia:</span>
            <strong>${ex.defaultHoldSec}s napięcia / ${ex.defaultRelaxSec || 2}s luzu</strong>
          </div>
        ` : ''}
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

    <!-- Mapa aktywnych mięśni (Przód / Tył) + co masz czuć -->
    <div class="card">
      <h3>🧬 Jakie mięśnie pracują (co masz czuć)</h3>
      ${renderMuscleMapSvg(muscleInfo)}
    </div>

    <!-- Animowany schemat + zweryfikowane wideo YouTube -->
    <div class="card">
      <h3>🎬 Podgląd pozycji i wideo</h3>
      ${renderDiagramSvg(guide.diagram)}
      <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-yt btn-block" style="margin-top:12px">
        ▶ ${guide.ytUrl ? 'Obejrzyj zweryfikowany film (YouTube)' : 'Obejrzyj wykonanie na YouTube'}
      </a>
      ${guide.ytTitle ? `
        <div class="yt-meta-caption">
          🎥 <strong>${escapeHtml(guide.ytTitle)}</strong>${guide.ytChannel ? ` • ${escapeHtml(guide.ytChannel)}` : ''}
        </div>
      ` : ''}
      ${guide.ytUrl2 ? `
        <a href="${guide.ytUrl2}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm btn-block" style="margin-top:8px">
          ▶ Film uzupełniający: ${escapeHtml(guide.ytTitle2 || 'YouTube')}
        </a>
      ` : ''}
      ${guide.ytUrl ? `
        <a href="${ytSearchUrl}" target="_blank" rel="noopener noreferrer" class="yt-fallback-link">
          🔍 Szukaj innych filmów na YouTube
        </a>
      ` : ''}
    </div>

    <!-- Bezpieczeństwo Achillesa / Buta -->
    <div class="card detail-safety-card">
      <h3>🛡️ Bezpieczeństwo (But orto / Achilles)</h3>
      <p class="detail-body-text" style="margin-top:8px">${escapeHtml(ex.safetyNote)}</p>
    </div>

    ${entryCriteria ? `
      <div class="card detail-criteria-card">
        <h3>🟢 Kiedy wolno włączyć (Faza ${ex.phase})</h3>
        <p class="detail-body-text" style="margin-top:8px">${escapeHtml(entryCriteria)}</p>
      </div>
    ` : ''}

    ${redFlags ? `
      <div class="card detail-redflags-card">
        <h3>🔴 Czerwone flagi — kiedy natychmiast przerwać</h3>
        <p class="detail-body-text" style="margin-top:8px">${escapeHtml(redFlags)}</p>
      </div>
    ` : ''}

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

    ${guide.variants && (guide.variants.easier || guide.variants.harder) ? `
      <div class="card">
        <h3>🎚️ Warianty trudności</h3>
        ${guide.variants.easier ? `
          <div class="variant-row variant-easy">
            <strong>🟢 Łatwiejszy:</strong> ${escapeHtml(guide.variants.easier)}
          </div>
        ` : ''}
        ${guide.variants.harder ? `
          <div class="variant-row variant-hard">
            <strong>🔥 Trudniejszy / Progresja:</strong> ${escapeHtml(guide.variants.harder)}
          </div>
        ` : ''}
      </div>
    ` : ''}

    ${guide.whyForProfile ? `
      <div class="card detail-why-card">
        <h3>💡 Dlaczego to ćwiczenie jest dla Ciebie</h3>
        <p class="detail-body-text" style="margin-top:8px">${escapeHtml(guide.whyForProfile)}</p>
      </div>
    ` : ''}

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

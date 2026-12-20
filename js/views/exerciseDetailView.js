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
  const dur = store.estimateExerciseDuration(ex);
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(guide.ytQuery)}`;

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

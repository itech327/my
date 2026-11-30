/* =========================================================================
   Mechanism: alternateur élémentaire (un aimant qui tourne devant une bobine).
   Driver variable theta = angle du rotor, 360 degrés par tour.
   Flux dans la bobine : phi = cos(theta). Tension : u = Umax * sin(theta) (Umax = 311 V).
   Fréquence : f = tours par minute / 60 (une paire de pôles) : 3000 tr/min donnent 50 Hz.
   Textes : ?lang=fr (défaut) ou ?lang=ar. Les chiffres et les formules restent identiques.
   ========================================================================= */
import { HUES, D2R, mod, clamp01 } from '../kit.js';

const UMAX = 311;
const sinD = (a) => Math.sin(a * D2R);
const cosD = (a) => Math.cos(a * D2R);
const LANG = new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'fr';
const fmt = (x, d = 1) => (+x).toFixed(d).replace('.', ',');
const sg = (x) => { const r = Math.round(x); return (r < 0 ? '−' : '') + Math.abs(r); };

if (LANG === 'ar') {
  document.documentElement.lang = 'ar';
  const st = document.createElement('style');
  st.textContent = `html[lang=ar] { --ar: 'Noto Naskh Arabic','Amiri','Geeza Pro','Segoe UI',Tahoma,system-ui,sans-serif; }
    html[lang=ar] body, html[lang=ar] body *:not(canvas):not(.readout dd):not(.gauge-read b) { font-family: var(--ar); letter-spacing: 0 !important; text-transform: none !important; }
    html[lang=ar] .phase-text, html[lang=ar] .lede, html[lang=ar] h1, html[lang=ar] .hint, html[lang=ar] .chart-note,
    html[lang=ar] .phase-name, html[lang=ar] .callouts, html[lang=ar] #driveVal, html[lang=ar] .readout, html[lang=ar] .status { direction: rtl; text-align: right; }
    html[lang=ar] .phase-text, html[lang=ar] .lede { line-height: 1.6; font-size: .96em; }
    html[lang=ar] .hint, html[lang=ar] .chart-note { line-height: 1.5; font-size: .9em; }
    html[lang=ar] h1 { font-style: normal; font-weight: 600; line-height: 1.35; }
    html[lang=ar] h1 em { font-style: normal; }
    html[lang=ar] .readout dd { direction: ltr; unicode-bidi: isolate; }`;
  document.head.appendChild(st);
}

const T = {
  fr: {
    pageTitle: "Alternateur : comment un aimant fabrique du courant alternatif",
    caption: 'Alternateur élémentaire · une paire de pôles',
    title: "Un aimant qui tourne fabrique une tension <em>alternative</em>",
    lede: "Un aimant tourne devant une bobine. Le flux change, et la bobine donne une tension qui change de signe à chaque demi-tour.",
    alt: "Modèle 3D interactif d'un alternateur : un aimant tournant, une bobine et une lampe",
    ph: [
      { name: 'Alternance positive', nick: 'monte', list: 'Positive', short: 'U > 0', key: 'Tension positive',
        text: "Le pôle nord s'éloigne de la bobine pendant que le pôle sud s'en approche : le flux diminue. La bobine donne une tension positive, au maximum 311 V après un quart de tour. La lampe s'allume." },
      { name: 'Alternance négative', nick: 'descend', list: 'Négative', short: 'U < 0', key: 'Tension négative',
        text: "Le pôle nord revient vers la bobine : le flux augmente. Le courant change de sens et la tension devient négative, jusqu'à −311 V après trois quarts de tour. La lampe s'allume encore : elle ne dépend pas du sens du courant." },
    ],
    rotor: 'Rotor', rotorShort: 'Rotor',
    input: 'Vitesse du rotor', hint: 'Au maximum : 3000 tr/min, soit 50 Hz, la fréquence du secteur.',
    fmtIn: (rpm) => `${Math.round(rpm)} tr/min · ${fmt(rpm / 60, 1)} Hz`,
    layer: 'Boîtier',
    plotLabel: 'Tension u selon l\'angle θ du rotor', chartLabel: 'Un tour du rotor', chartNote: 'Glisse pour parcourir un tour.',
    gaugeLabel: 'tr/min',
    callouts: ['Aimant tournant', 'Pôle nord', 'Pôle sud', 'Noyau de fer', 'Bobine', 'Lampe', 'Fils'],
    ro: ['Angle du rotor', 'Flux dans la bobine', 'Tension u', 'Fréquence f', 'Période T'],
    dwgTitle: 'Alternateur',
    ui: {
      Pause: 'Pause', Play: 'Lecture', 'Back one phase': 'Alternance précédente', 'Forward one phase': 'Alternance suivante',
      Labels: 'Légendes', Orbit: 'Orbite', 'Drag to orbit': 'Glisser pour tourner la vue', running: 'en marche', paused: 'en pause',
      stepping: 'pas à pas', scrubbing: 'balayage', Show: 'Afficher', Instruments: 'Instruments', 'Slow motion': 'Ralenti',
      Title: 'Titre', 'Dwg no.': 'Dessin n°', Scale: 'Échelle', NTS: 'sans échelle', Sheet: 'Feuille', 'Cycle chart': 'Un tour du rotor',
      'Interactive 3D model': 'Modèle 3D interactif', 'Drawing information': 'Cartouche',
      speedAt: (v) => `ralenti ${v}`, shownAt: (v) => `Montré au ralenti ${v}`,
    },
  },
  ar: {
    pageTitle: 'المولّد: كيف يصنع مغناطيس دوّار التيار المتناوب',
    caption: 'مولّد بسيط · زوج أقطاب واحد',
    title: 'مغناطيس يدور يُنتج توتراً <em>متناوباً</em>',
    lede: 'يدور مغناطيس أمام وشيعة، فيتغيّر التدفق وتعطي الوشيعة توتراً تتغيّر إشارته عند كل نصف دورة.',
    alt: 'نموذج ثلاثي الأبعاد تفاعلي لمولّد: مغناطيس دوّار ووشيعة ومصباح',
    ph: [
      { name: 'التناوب الموجب', nick: 'يصعد', list: 'موجب', short: 'U > 0', key: 'توتر موجب',
        text: 'يبتعد القطب الشمالي عن الوشيعة بينما يقترب القطب الجنوبي منها، فيتناقص التدفق. تعطي الوشيعة توتراً موجباً قيمته القصوى 311 V بعد ربع دورة، وتضيء المصباح.' },
      { name: 'التناوب السالب', nick: 'ينزل', list: 'سالب', short: 'U < 0', key: 'توتر سالب',
        text: 'يعود القطب الشمالي نحو الوشيعة فيتزايد التدفق. ينعكس اتجاه التيار ويصبح التوتر سالباً حتى −311 V بعد ثلاثة أرباع الدورة. وتضيء المصباح أيضاً لأنها لا تتأثر باتجاه التيار.' },
    ],
    rotor: 'الدوّار', rotorShort: 'الدوّار',
    input: 'سرعة الدوّار', hint: 'عند الحد الأقصى: 3000 دورة/د أي 50 Hz، تردد القطاع.',
    fmtIn: (rpm) => `${Math.round(rpm)} دورة/د · ${fmt(rpm / 60, 1)} Hz`,
    layer: 'الغلاف',
    plotLabel: 'التوتر u بدلالة زاوية الدوّار θ', chartLabel: 'دورة واحدة للدوّار', chartNote: 'اسحب لتتبّع دورة كاملة.',
    gaugeLabel: 'دورة/د',
    callouts: ['المغناطيس الدوّار', 'القطب الشمالي', 'القطب الجنوبي', 'النواة الحديدية', 'الوشيعة', 'المصباح', 'الأسلاك'],
    ro: ['زاوية الدوّار', 'التدفق في الوشيعة', 'التوتر u', 'التردد f', 'الدور T'],
    dwgTitle: 'مولّد',
    ui: {
      Pause: 'إيقاف', Play: 'تشغيل', 'Back one phase': 'التناوب السابق', 'Forward one phase': 'التناوب التالي',
      Labels: 'التسميات', Orbit: 'تدوير', 'Drag to orbit': 'اسحب لتدوير المشهد', running: 'يعمل', paused: 'متوقف',
      stepping: 'خطوة خطوة', scrubbing: 'تصفّح', Show: 'إظهار', Instruments: 'الأجهزة', 'Slow motion': 'حركة بطيئة',
      Title: 'العنوان', 'Dwg no.': 'رقم الرسم', Scale: 'السلم', NTS: 'بلا سلم', Sheet: 'الورقة', 'Cycle chart': 'دورة واحدة للدوّار',
      'Interactive 3D model': 'نموذج ثلاثي الأبعاد تفاعلي', 'Drawing information': 'بطاقة الرسم',
      speedAt: (v) => `حركة بطيئة ${v}`, shownAt: (v) => `معروض بالحركة البطيئة ${v}`,
    },
  },
}[LANG];

export default {
  id: 'alternateur',
  ui: T.ui,
  meta: {
    pageTitle: T.pageTitle, fig: 'Fig. 01', caption: T.caption, title: T.title, lede: T.lede,
    titleBlock: { title: T.dwgTitle, dwg: 'PC-2AC-001', scale: 'NTS' }, alt: T.alt, layout: 'sheet',
  },
  cycle: 360,
  start: 30,
  phases: [
    { ...T.ph[0], color: HUES.blue },
    { ...T.ph[1], color: HUES.red },
  ],
  bounds: () => [0, 180],
  instances: { count: 1, label: T.rotor, short: T.rotorShort, offset: [0] },
  driver: {
    inputLabel: T.input, inputHint: T.hint, input: 0.3,
    target: (x) => 300 + 2700 * x,
    inputFormat: (x) => T.fmtIn(300 + 2700 * x),
    inertia: 2.5,
    degPerSec: (rpm) => (rpm / 60) * 360,
  },
  speeds: [200, 60, 12],
  speed: 200,
  gauge: { max: 3000, minor: 100, major: 500, label: T.gaugeLabel, unit: T.gaugeLabel, value: (s) => s.rate, readout: (v) => Math.round(v) },
  plot: { label: T.plotLabel, x: (phi) => phi / 360, y: (phi) => 1 + sinD(phi), yUnit: 'u (± 311 V)', noYNumbers: true, xTicks: ['0°', 'θ', '360°'], yMin: 2 },
  chart: { label: T.chartLabel, note: T.chartNote, markers: [{ at: 90, kind: 'tick' }, { at: 270, kind: 'tick' }] },
  layers: [{ key: 'casing', label: T.layer, on: true }],
  view: { target: [1.5, 0.6, 0], dir: [1.3, 1.5, 5], radius: 3.1, radiusFigure: 2.7, radiusCompact: 3.0, minDist: 4, maxDist: 30, box: [[-1.3, -1.2, -0.6], [4.0, 2.1, 0.6]] },
  compactCallouts: [1, 5, 6],

  build(kit, { state }) {
    const { THREE, part, ghost, M, xCyl, markLine, scene, stream, toon } = kit;
    const root = new THREE.Group();
    scene.add(root);
    const zCyl = (r, len, seg = 40) => new THREE.CylinderGeometry(r, r, len, seg).rotateX(Math.PI / 2);

    // rotor: bar magnet, north end (red tint) toward +x at theta = 0, south end (blue tint)
    const rotor = new THREE.Group();
    root.add(rotor);
    const north = part(new THREE.BoxGeometry(1.0, 0.5, 0.5).translate(0.5, 0, 0), toon(0xf2a595));
    const south = part(new THREE.BoxGeometry(1.0, 0.5, 0.5).translate(-0.5, 0, 0), toon(0x9fc2f2));
    rotor.add(north, south, part(zCyl(0.1, 1.1, 24), M.steel));
    const mark = markLine(0.3, 0.05); mark.position.set(0.82, 0, 0.26); rotor.add(mark);

    // stator: iron core toward the rotor, copper coil around it
    const core = part(new THREE.BoxGeometry(1.7, 0.4, 0.4).translate(0.85, 0, 0), M.dark); core.position.set(1.3, 0, 0);
    const coil = part(xCyl(0.55, 0.95), M.copper); coil.position.set(2.35, 0, 0);
    root.add(core, coil);
    const casing = ghost(new THREE.BoxGeometry(4.6, 1.7, 1.0)); casing.position.set(1.15, 0, 0); root.add(casing);

    // external circuit: loop to the lamp, with dots that shuttle to and fro
    const wireMat = M.steel;
    const wire = (a, b) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
      const m = part(new THREE.CylinderGeometry(0.035, 0.035, d.length(), 10), wireMat, { edges: 0 });
      m.position.copy(A.clone().add(B).multiplyScalar(0.5));
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      root.add(m);
    };
    const P1 = [2.8, 0.42, 0], P2 = [3.7, 0.42, 0], P3 = [3.7, -0.42, 0], P4 = [2.8, -0.42, 0];
    wire(P1, P2); wire(P2, [3.7, 0.3, 0]); wire([3.7, -0.3, 0], P3); wire(P3, P4);
    const lampMat = toon(0xe8edf3);
    const lamp = part(new THREE.SphereGeometry(0.3, 28, 18), lampMat); lamp.position.set(3.7, 0, 0); root.add(lamp);
    const flow = stream([new THREE.Vector3(...P1), new THREE.Vector3(...P2), new THREE.Vector3(...P3), new THREE.Vector3(...P4)], 0xe5482f, { count: 16, size: 7, parent: root });
    flow.mat.opacity = 0.9;
    const cold = new THREE.Color(0xe8edf3), warm = new THREE.Color(0xffd24d);
    let last = null;

    function pose(theta) {
      rotor.rotation.z = theta * D2R;
      const u = sinD(theta);
      lampMat.color.copy(cold).lerp(warm, Math.abs(u));
      if (last !== null) {
        const d = theta - last;
        if (Math.abs(d) < 180) flow.advance(0.25 * u * d * D2R);   // charge moved ~ u dtheta: back and forth
      }
      last = theta;
    }

    return {
      root, pose,
      setLayer(key, on) { if (key === 'casing') casing.visible = on; },
      callouts: [
        { n: 1, name: T.callouts[0], at: (v) => rotor.localToWorld(v.set(0, 0.25, 0.25)) },
        { n: 2, name: T.callouts[1], at: (v) => rotor.localToWorld(v.set(0.8, 0.25, 0)) },
        { n: 3, name: T.callouts[2], at: (v) => rotor.localToWorld(v.set(-0.8, -0.25, 0)) },
        { n: 4, name: T.callouts[3], at: (v) => v.set(1.55, 0.2, 0.2) },
        { n: 5, name: T.callouts[4], at: (v) => v.set(2.35, 0.55, 0.1) },
        { n: 6, name: T.callouts[5], at: (v) => v.set(3.7, 0.3, 0) },
        { n: 7, name: T.callouts[6], at: (v) => v.set(3.25, 0.42, 0) },
      ],
      readouts: [
        { label: T.ro[0], value: ({ phi }) => `${Math.round(mod(phi, 360))}°` },
        { label: T.ro[1], value: ({ phi }) => `${sg(100 * cosD(phi))} %` },
        { label: T.ro[2], value: ({ phi }) => { const u = UMAX * sinD(phi); return { text: `${sg(u)} V`, cls: u > 1 ? 'on' : u < -1 ? 'hot' : '' }; } },
        { label: T.ro[3], value: ({ s }) => `${fmt(s.rate / 60, 1)} Hz` },
        { label: T.ro[4], value: ({ s }) => `${fmt(60000 / s.rate, 1)} ms` },
      ],
    };
  },
};

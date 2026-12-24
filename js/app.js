/* ============================================================
   CLINICAL-REASONING-TRAINER – App (mobile-first)
   ------------------------------------------------------------
   Schichten:  js/data/*.js  = Inhalte (Fälle, Modelle, Begriffe)
               js/app.js     = Zustand, Logik, Darstellung
               css/app.css   = Gestaltung
   Keine Build-Tools, keine externen Abhängigkeiten – läuft als
   PWA und lässt sich unverändert in eine Capacitor-Hülle (iOS/
   Android) packen.
   ============================================================ */
(function () {
'use strict';

var FAELLE = window.FAELLE || [];
var FACH = window.FACHBEGRIFFE || {};
var MODELLE = window.MODELLE;

/* ---------- kleine Helfer ---------- */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function shuffle(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
function initials(titel) {
  var name = String(titel).replace(/^(Frau|Herr)\s+/, '').split(',')[0].trim().split(/\s+/);
  return (name[0] ? name[0][0] : '') + (name.length > 1 ? name[name.length - 1][0] : '');
}
function shortName(fall) {
  var t = fall.titel.split(',');
  var alter = (t[1] || '').trim().replace(' Jahre', ' J.');
  return t[0] + (alter ? ' · ' + alter : '');
}
function normDiff(f) {
  var d = String(f.schwierigkeit || 'mittel').toLowerCase();
  if (d.indexOf('leicht') !== -1 || d.indexOf('einfach') !== -1) return 'leicht';
  if (d.indexOf('schwer') !== -1) return 'schwer';
  return 'mittel';
}
var store = {
  get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  raw: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  rawSet: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
};

/* ---------- Icons (inline SVG, 24×24, Stroke) ---------- */
var ICONS = {
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  walk: 'M13 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM10 22l1.5-6 2.5 2 .5 4M7 13l2-5 3.5 1 2 3h2.5M10.5 9l-3 2.5v3',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  food: 'M4 3v8a3 3 0 0 0 3 3v7M7 3v8M10 3v8M17 3c-2 0-3 3-3 7v2h3v9',
  toilet: 'M6 3h8v8H6zM6 11h12a6 6 0 0 1-6 6H8l-1 4',
  thermo: 'M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z',
  lungs: 'M12 4v9M9 8c-3 0-5 3-5 7v3h5V8zM15 8c3 0 5 3 5 7v3h-5V8z',
  shield: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 7v5l3 2',
  chat: 'M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-4.5A8 8 0 1 1 21 12z',
  person: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  spark: 'M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-5-6.7',
  shirt: 'M8 3l4 2 4-2 5 4-3 3-1-1v12H7V9L6 10 3 7z',
  pain: 'M13 2L4 14h7l-1 8 9-12h-7z',
  dot: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
  check: 'M20 6L9 17l-5-5',
  x: 'M18 6L6 18M6 6l12 12',
  undo: 'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-2',
  chev: 'M6 9l6 6 6-6',
  share: 'M4 12v8h16v-8M12 3v13M8 7l4-4 4 4',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  shuffle: 'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z'
};
function icon(name, size) {
  var d = ICONS[name] || ICONS.dot; size = size || 24;
  return '<svg class="ic" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
}

/* ---------- Fachbegriffe ---------- */
function fach(term, display) {
  var tip = FACH[term] || '';
  if (!tip) return esc(display || term);
  return '<span class="fach" tabindex="0"><span class="fach-tip">' + tip + '</span>' + esc(display || term) + '</span>';
}
function placeTip(el) {
  var tip = el && el.querySelector('.fach-tip'); if (!tip) return;
  tip.style.setProperty('--shift', '0px'); el.classList.remove('unten');
  var r = tip.getBoundingClientRect(); if (!r.width) return;
  var rand = 12, vw = document.documentElement.clientWidth, shift = 0;
  if (r.left < rand) shift = rand - r.left; else if (r.right > vw - rand) shift = (vw - rand) - r.right;
  tip.style.setProperty('--shift', Math.round(shift) + 'px');
  if (r.top < rand) el.classList.add('unten');
}
['mouseover', 'focusin'].forEach(function (ev) {
  document.addEventListener(ev, function (e) { var t = e.target.closest && e.target.closest('.fach'); if (t) placeTip(t); });
});
document.addEventListener('click', function (e) {
  var target = e.target.closest('.fach');
  $$('.fach.active').forEach(function (el) { if (el !== target) el.classList.remove('active'); });
  if (target) { target.classList.toggle('active'); if (target.classList.contains('active')) placeTip(target); e.preventDefault(); }
});

/* ---------- Einstellungen ---------- */
var settings = store.get('cr-settings', null) || { modus: 'lernen', modell: 'abedl', filter: 'alle' };
// Rückwärtskompatibel: alter Filter-Schlüssel
if (!store.get('cr-settings', null)) { var oldF = store.raw('fallFilter'); if (oldF) settings.filter = oldF; }
function saveSettings() { store.set('cr-settings', settings); }
function modell() { return MODELLE[settings.modell] ? settings.modell : 'abedl'; }
function modellKurz() { return MODELLE[modell()].kurz; }
function exam() { return settings.modus === 'pruefung' && !(S && (S.daily || S.bsp)); }

/* ---------- Highscores (kompatibel zur alten Version) ---------- */
function hsKey(fall) { return fall.titel.replace(/[^a-zA-Z0-9]/g, '_'); }
function getHighscores() { return store.get('cr-trainer-highscores', {}) || {}; }
function getHighscore(fall) { return getHighscores()[hsKey(fall)] || null; }
function saveResult(fall, xp, steps) {
  var hs = getHighscores(), k = hsKey(fall), prev = hs[k];
  var isRecord = !prev || xp > prev.xp;
  var entry = prev || { titel: fall.titel };
  if (isRecord) { entry.xp = xp; entry.steps = steps.slice(); entry.date = new Date().toLocaleDateString('de-DE'); }
  entry.last = steps.slice(); entry.lastXP = xp; entry.runs = (entry.runs || 0) + 1;
  hs[k] = entry; store.set('cr-trainer-highscores', hs);
  return isRecord;
}
function completedCount() { return Object.keys(getHighscores()).length; }

/* ---------- Konstanten ---------- */
var XP_MAX = [100, 100, 150, 100, 150, 100]; // Cues, Cluster, PESR, SMART, 6W, Eval
var XP_TOTAL = 700;
var SHARE_ENABLED = false;   // Teilen-Karte auf der Ergebnisseite (Story-Bild); bei Bedarf wieder aktivieren
var STREAK_PASS = 70;
var STEPS = ['Situation', 'Cues erkennen', 'Clustern', 'PESR-Diagnose', 'SMART-Ziel', '6-W-Maßnahme', 'Evaluation'];
var XP_LABELS = ['Cues erkennen', 'Clustern', 'PESR-Diagnosen', 'SMART-Ziele', '6-W-Maßnahmen', 'Evaluation'];
var LEVELS = [
  { min: 0, label: 'Beobachter/in' }, { min: 120, label: 'Hinweis-Detektiv/in' }, { min: 240, label: 'Strukturierer/in' },
  { min: 360, label: 'Diagnostiker/in' }, { min: 500, label: 'Pflegeplan-Profi' }, { min: 630, label: 'Clinical-Reasoning-Coach' }
];
var PRIO_OPTIONS = ['Akutes Problem', 'Potenzielles Problem', 'Chronisches Problem'];
var PRIO_ORDER = { 'Akutes Problem': 1, 'Potenzielles Problem': 2, 'Chronisches Problem': 3 };

/* ---------- DOM ---------- */
var content = $('#content'), btnNext = $('#btnNext'), btnBack = $('#btnBack'), hd = $('#hd');

/* ---------- Zustand ---------- */
var view = 'library';   // 'library' | 'case'
var S = null;           // Fallzustand
var itemMax = function (step, n) { return Math.round(XP_MAX[step] / Math.max(1, n)); };

function newCaseState(fall) {
  var rel = fall.cues.filter(function (c) { return c.relevant; });
  return {
    fall: fall, step: 0, maxStep: 0, xp: 0, streak: 0, bestStreak: 0, recorded: false, newRecord: false,
    stepScores: [0, 0, 0, 0, 0, 0],
    cue: { order: shuffle(fall.cues.map(function (c) { return c.id; })), idx: 0, ans: {}, hist: [], done: false },
    cluster: { order: shuffle(rel.map(function (c) { return c.id; })), assign: {}, done: false, tab: 'open',
               distraktor: window.distraktorBereiche(fall, modell(), 1) },
    pes: { i: 0, assign: fall.pes.map(function () { return {}; }), done: fall.pes.map(function () { return false; }),
           scores: fall.pes.map(function () { return 0; }), frei: fall.pes.map(function () { return ''; }),
           shuffles: fall.pes.map(function (p) { return shuffle(p.bausteine); }),
           prio: { stage: false, sel: {}, checked: false, fehlerSel: null, order: shuffle(fall.pes.map(function (_, i) { return i; })),
                   fehlerOrder: shuffle(['pe', 'none', 'sr']) } },
    smart: { i: 0, sel: fall.smartZiele.map(function () { return null; }), done: fall.smartZiele.map(function () { return false; }),
             scores: fall.smartZiele.map(function () { return 0; }), shuffles: fall.smartZiele.map(function (s) { return shuffle(s.optionen); }) },
    w: { i: 0, sel: fall.sechsW.map(function () { return {}; }), done: fall.sechsW.map(function () { return false; }),
         scores: fall.sechsW.map(function () { return 0; }),
         shuffles: fall.sechsW.map(function (sw) { var o = {}; sw.teile.forEach(function (t) { if (t.luecke) o[t.id] = shuffle(t.optionen); }); return o; }) },
    ev: { i: 0, sel: fall.evaluation.map(function () { return {}; }), done: fall.evaluation.map(function () { return false; }),
          scores: fall.evaluation.map(function () { return 0; }) }
  };
}

/* ---------- Lösungsbeispiel ----------
   Zeigt den Fall fertig gelöst, Schritt für Schritt. Es werden nur die
   Lösungen und Begründungen verwendet, die im Fall ohnehin hinterlegt sind.
   Kein XP, kein Rekord, kein Zwischenstand. */
function bspState(fall) {
  var st = newCaseState(fall);
  st.bsp = true;
  fall.cues.forEach(function (c) { st.cue.ans[c.id] = !!c.relevant; });
  st.cue.idx = st.cue.order.length; st.cue.done = true;
  st.cluster.order.forEach(function (id) { var c = fall.cues.filter(function (x) { return x.id === id; })[0]; st.cluster.assign[id] = c.cluster; });
  st.cluster.done = true;
  fall.pes.forEach(function (p, i) {
    p.bausteine.forEach(function (b) { if (b.type !== 'X') st.pes.assign[i][b.id] = b.type; });
    st.pes.done[i] = true; st.pes.prio.sel[i] = p.prioritaet;
  });
  st.pes.prio.fehlerSel = 'pe'; st.pes.prio.checked = true;
  fall.smartZiele.forEach(function (z, i) { st.smart.sel[i] = z.optionen.filter(function (o) { return o.correct; })[0].id; st.smart.done[i] = true; });
  fall.sechsW.forEach(function (sw, i) { sw.teile.forEach(function (t) { if (t.luecke) st.w.sel[i][t.id] = t.correct; }); st.w.done[i] = true; });
  fall.evaluation.forEach(function (ev, i) {
    var fr = ev.fragen; st.ev.sel[i] = { zielErreicht: fr.zielErreicht.correct, massnahme: fr.massnahme.correct, begruendung: fr.begruendung.correct };
    st.ev.done[i] = true;
  });
  return st;
}
function startBeispiel(fall) {
  if (!fall) return;
  S = bspState(fall); S.step = 1; view = 'case';
  try { history.replaceState(null, '', '#fall-' + fall.id); } catch (e) {}
  render();
}
var BSP_FRAGEN = {
  cues: 'Woran erkennst du, ob ein Hinweis für die Pflege wichtig ist? Überlege bei jedem Hinweis zuerst selbst und öffne dann die Begründung.',
  cluster: 'Was verbindet die Hinweise in einem Bereich? Überlege bei jedem Hinweis, warum er dort steht, und öffne dann die Begründung.',
  pes: 'Warum ist das eine das Problem und das andere die Ursache? Sag die Diagnose einmal in eigenen Worten, bevor du die Erklärung liest.',
  prio: 'Warum ist die eine Diagnose dringlicher als die andere?',
  smart: 'Was macht das markierte Ziel überprüfbar, und was fehlt den anderen Zielen?',
  w: 'Was ginge im Alltag schief, wenn eine dieser Angaben fehlen würde?',
  ev: 'Woran wird hier festgemacht, ob das Ziel erreicht ist?'
};
function bspQ(key) {
  if (!S || !S.bsp) return '';
  return '<div class="box res bsp-q"><strong>Erkläre es dir selbst:</strong> ' + BSP_FRAGEN[key] + '</div>';
}
function renderBeispielEnde() {
  var f = S.fall;
  content.innerHTML =
    '<h2 class="step-title">Lösungsbeispiel durchgesehen</h2>' +
    '<div class="card"><p style="margin:0 0 10px">Du hast gesehen, wie aus der Situation von ' + esc(f.titel.split(',')[0]) + ' eine Pflegeplanung wird: Hinweise, Cluster, Pflegediagnose, Ziel, Maßnahme und Evaluation.</p>' +
    '<p style="margin:0">Das Beispiel zeigt einen vertretbaren Weg. Im Pflegealltag gibt es oft mehrere.</p></div>' +
    '<div class="box info"><strong>Jetzt du:</strong> Ein Beispiel ansehen heißt noch nicht, es selbst zu können. Bearbeite den Fall jetzt selbst. Die Begründungen siehst du dabei wieder nach jedem Schritt.</div>' +
    '<button class="bsp-start" id="bsp-lib">Anderen Fall wählen</button>';
  $('#bsp-lib').onclick = renderLibrary;
  setBar('Diesen Fall selbst bearbeiten');
}

/* ---------- Toast / Dialog / Sheet ---------- */
var toastT;
function toast(msg, xp) {
  var t = $('#toast'); t.textContent = msg; t.classList.toggle('xp', !!xp); t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, xp ? 1100 : 2200);
}
function confirmDlg(title, msg, okLabel, onOk) {
  var d = $('#dlg'); $('#dlg-title').textContent = title; $('#dlg-msg').textContent = msg; $('#dlg-ok').textContent = okLabel || 'OK';
  d.classList.add('open');
  var close = function () { d.classList.remove('open'); };
  $('#dlg-ok').onclick = function () { close(); onOk(); };
  $('#dlg-cancel').onclick = close;
  d.onclick = function (e) { if (e.target === d) close(); };
}
function openSheet(html, mount) {
  var s = $('#sheet'); s.innerHTML = '<div class="grab"></div>' + html;
  $('#sheet-bg').classList.add('on'); s.classList.add('on');
  if (mount) mount(s);
}
function closeSheet() { $('#sheet-bg').classList.remove('on'); $('#sheet').classList.remove('on'); }
$('#sheet-bg').addEventListener('click', closeSheet);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

/* ---------- XP / Streak ---------- */
function award(step, score, nItems) {
  var earned = Math.round(score / 100 * itemMax(step, nItems));
  S.xp += earned; $('#xp').textContent = S.xp;
  if (!exam()) toast(earned > 0 ? '+' + earned + ' XP' : '0 XP – schau dir die Begründung an', true);
  if (score >= STREAK_PASS) { S.streak++; if (S.streak > S.bestStreak) S.bestStreak = S.streak; }
  else S.streak = 0;
}

/* ---------- Header / Fortschritt ---------- */
function setHeader() {
  if (view === 'library') {
    hd.classList.add('lib'); $('#hd-sub').textContent = 'Pflegeplanung Schritt für Schritt'; dailyHeader(); return;
  }
  dailyHeader();
  hd.classList.remove('lib');
  $('#hd-sub').textContent = shortName(S.fall) + ' · ' + (S.fall.setting || '').split('/')[0].trim();
  var step = S.step;
  $('#prog').innerHTML = STEPS.map(function (_, i) { return '<i class="' + (step === 7 || i < step ? 'done' : i === step ? 'now' : '') + '"></i>'; }).join('');
  $('#prog-txt').innerHTML = step === 7 ? '<b>' + (S.bsp ? 'Lösungsbeispiel' : 'Ergebnis') + '</b> · ' + esc(S.fall.titel.split(',')[0]) : '<b>' + (S.bsp ? 'Lösungsbeispiel · ' : 'Schritt ') + (step + 1) + ' von 7</b> · ' + STEPS[step];
  $('#xp').textContent = S.xp;
  $('#xp-pill').style.display = (exam() || S.bsp) ? 'none' : '';
}
function setBar(nextLabel, opts) {
  opts = opts || {};
  btnNext.textContent = nextLabel; btnNext.disabled = !!opts.disabled; btnNext.classList.toggle('long', String(nextLabel).length > 40);
  btnBack.style.visibility = opts.noBack ? 'hidden' : 'visible';
  btnBack.innerHTML = opts.backIcon === 'home' ? icon('home', 20) : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
  btnBack.setAttribute('aria-label', opts.backIcon === 'home' ? 'Zur Fallübersicht' : 'Zurück');
}
function oriCues() { return ori(2, 'Aus dem Fall haben wir mögliche Hinweise (' + fach('Cues') + ') herausgefiltert. Nicht alles davon gehört in die Pflegeplanung. Frage dich: Trägt diese Information zur Pflegediagnose bei – als Problem, Ursache, Symptom oder Ressource? Oder ist sie reiner Kontext?', 'Zusammenhänge erkennen und Muster bilden'); }
function oriCluster() { return ori(3, 'Einzelne Hinweise ergeben noch kein Bild. Erst wenn du sie nach Lebensbereichen (' + fach(modellKurz()) + ' nach ' + MODELLE[modell()].autor + ') gruppierst, erkennst du Muster und Pflegeschwerpunkte. Nicht jeder angebotene Bereich muss belegt werden.', 'Aus den Mustern eine Pflegediagnose formulieren'); }
function ori(nr, what, next) {
  if (exam()) return '';
  return '<details class="ori"><summary><span class="row"><span class="q">' + nr + '</span><span class="lbl">Was passiert hier?</span><span class="chev">' + icon('chev', 16) + '</span></span></summary><div class="body">' + what + (next ? '<div class="next">Danach: ' + next + ' →</div>' : '') + '</div></details>';
}
function ringSvg(valuePct, size, stroke, color) {
  size = size || 118; stroke = stroke || 10; var r = (size - stroke) / 2, C = 2 * Math.PI * r;
  return '<svg width="' + size + '" height="' + size + '"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--line-strong)" stroke-width="' + stroke + '"/><circle class="ring-v" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (color || 'var(--accent)') + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-off="' + (C * (1 - valuePct / 100)) + '" style="transition:stroke-dashoffset 1s ease-out"/></svg>';
}
function animateRings() {
  requestAnimationFrame(function () { requestAnimationFrame(function () {
    $$('.ring-v').forEach(function (c) { c.style.strokeDashoffset = c.getAttribute('data-off'); });
  }); });
}

/* ============================================================
   FALLBIBLIOTHEK
   ============================================================ */
function filtered() {
  var f = settings.filter || 'alle';
  var out = f === 'alle' ? FAELLE.slice() : FAELLE.filter(function (x) { return normDiff(x) === f; });
  return out.length ? out : FAELLE.slice();
}
var GRUPPEN = [
  { key: 'akut', name: 'Akutstationär', icon: 'lungs' },
  { key: 'psych', name: 'Psychiatrie', icon: 'chat' },
  { key: 'paed', name: 'Pädiatrie', icon: 'person' },
  { key: 'lang', name: 'Langzeit & ambulant', icon: 'home' },
  { key: 'palliativ', name: 'Palliativ & Hospiz', icon: 'spark' }
];
function bereich(f) {
  var s = (f.setting || '').toLowerCase();
  if (s.indexOf('palliativ') !== -1 || s.indexOf('hospiz') !== -1) return 'palliativ';
  if (s.indexOf('psychiatr') !== -1) return 'psych';
  if (s.indexOf('pädiatr') !== -1 || s.indexOf('kinder') !== -1) return 'paed';
  if (s.indexOf('langzeit') !== -1 || s.indexOf('ambulant') !== -1 || s.indexOf('pflegeheim') !== -1) return 'lang';
  return 'akut';
}
function renderLibrary() {
  view = 'library'; setHeader();
  document.body.classList.remove('bsp');
  document.body.classList.toggle('exam', exam());
  try { if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  var hs = getHighscores(), done = completedCount();
  var sum = 0; Object.keys(hs).forEach(function (k) { sum += hs[k].xp || 0; });
  var list = filtered();
  content.innerHTML =
    '<div class="lib-hero anim-in"><h2>Wähle einen Fall</h2>' + (exam()
      ? (done === 0 ? '<p>Prüfungsmodus: keine Hilfen, Auswertung erst am Ende.</p>' : '')
      : (done === 0 ? '<p>Pflegeplanung Schritt für Schritt durchdenken – vom Fallbeispiel über ' + fach('Cues') + ' und Cluster (' + fach(modellKurz()) + ') zur ' + fach('PESR') + '-Diagnose, zum ' + fach('SMART') + '-Ziel, zur Maßnahme und zur Evaluation.</p>' : '')) + '</div>' +
    '<div class="lib-tools">' +
      '<div class="seg" id="seg-modus"><button data-v="lernen" class="' + (!exam() ? 'on' : '') + '">Lernmodus</button><button data-v="pruefung" class="' + (exam() ? 'on' : '') + '">Prüfungsmodus</button></div>' +
    '</div>' +
    resumeCardHtml() +
    dailyCardHtml() +
    (done > 0 ? '<div class="lib-stats"><div class="stat"><b>' + done + ' / ' + FAELLE.length + '</b><span>Fälle bearbeitet</span></div><div class="stat"><b>' + sum + '</b><span>XP gesamt</span></div></div>'
      : (exam() || getResume() ? '' : '<button class="start-first" id="start-first"><div class="avatar">' + esc(initials(FAELLE[0].titel)) + '</div><div class="body"><div class="k">Guter Einstieg</div><div class="name">' + esc(shortName(FAELLE[0])) + '</div><div class="meta">Der leichteste Fall · etwa 15 Minuten</div></div><span class="go">Starten ›</span></button>')) +
    (settings.filter !== 'alle' ? '<div class="section-h">' + list.length + ' Fälle · nur ' + settings.filter + ' <button id="lib-filter-reset" style="font:inherit;color:var(--accent);text-transform:none;letter-spacing:0">(alle zeigen)</button></div>' : '') +
    GRUPPEN.map(function (g) {
      var inG = list.filter(function (f) { return bereich(f) === g.key; });
      if (!inG.length) return '';
      var doneG = inG.filter(function (f) { return hs[hsKey(f)]; }).length;
      return '<div class="grp-h"><span class="grp-ic">' + icon(g.icon, 16) + '</span>' + g.name + '<span class="grp-n">' + doneG + '/' + inG.length + '</span></div>' + inG.map(caseCard).join('');
    }).join('') +
    '';
  function caseCard(f) {
      var h = hs[hsKey(f)], d = normDiff(f);
      return '<button class="case" data-id="' + esc(f.id) + '">' +
        '<div class="avatar">' + esc(initials(f.titel)) + '</div>' +
        '<div class="body"><div class="name">' + esc(shortName(f)) + '</div><div class="meta"><span class="diff ' + d + '"></span>' + esc(d) + ' · ' + esc(((f.setting || '').split('/')[1] || f.setting || '').trim()) + '</div></div>' +
        '<div class="right">' + (h ? '<div class="mini-ring">' + ringSvg(h.xp / XP_TOTAL * 100, 34, 4) + '</div><div class="best">' + h.xp + ' XP</div>' : '<span class="new">Neu</span>') + '</div>' +
      '</button>';
  }
  content.innerHTML += '<footer class="app-footer"><p>Zum Lernen. Die Fälle sind erfunden, und im Pflegealltag gibt es oft mehrere vertretbare Wege.</p><a href="https://florianloyns.com/">Weitere Werkzeuge</a> · <a href="https://florianloyns.com/Impressum/" target="_blank" rel="noopener noreferrer">Impressum &amp; Datenschutz</a></footer>';
  animateRings();
  $$('#seg-modus button').forEach(function (b) { b.onclick = function () { settings.modus = b.dataset.v; saveSettings(); renderLibrary(); }; });
  $$('.case').forEach(function (b) { b.onclick = function () { startCase(FAELLE.filter(function (f) { return f.id === b.dataset.id; })[0]); }; });
  var fr = $('#lib-filter-reset'); if (fr) fr.onclick = function () { settings.filter = 'alle'; saveSettings(); renderLibrary(); };
  var dg = $('#daily-go'); if (dg) dg.onclick = startDaily;
  var sf = $('#start-first'); if (sf) sf.onclick = function () { startCase(FAELLE[0]); };
  var rg = $('#resume-go'); if (rg) rg.onclick = function (e) { if (e.target.closest('#resume-drop')) { confirmDlg('Angefangenen Fall verwerfen?', 'Der Zwischenstand wird gelöscht.', 'Verwerfen', function () { store.del(RESUME_KEY); renderLibrary(); }); return; } resumeCase(); };
  var df = $('#daily-flame'); if (df) df.onclick = dailySheet();
  setBar('Zufälliger Fall', { noBack: true });
  window.scrollTo(0, 0);
}
function randomCase(exclude) {
  var pool = filtered().filter(function (f) { return !exclude || f !== exclude; });
  if (!pool.length) pool = filtered();
  return pool[Math.floor(Math.random() * pool.length)];
}
function startCase(fall) {
  if (!fall) return;
  S = newCaseState(fall); view = 'case';
  try { history.replaceState(null, '', '#fall-' + fall.id); } catch (e) {}
  render();
}

/* ---------- Unterbrochenen Fall fortsetzen (Zeigarnik / Fehler verzeihen) ---------- */
var RESUME_KEY = 'cr-resume';
function saveResume() {
  if (!S || S.daily || S.bsp) return;
  if (S.step >= 7) { store.del(RESUME_KEY); return; }
  if (S.step <= 0) return;
  var copy = {}; Object.keys(S).forEach(function (k) { if (k !== 'fall') copy[k] = S[k]; });
  store.set(RESUME_KEY, { fallId: S.fall.id, modus: settings.modus, modell: settings.modell, savedAt: Date.now(), state: copy });
}
function getResume() {
  var r = store.get(RESUME_KEY, null); if (!r || !r.fallId) return null;
  var f = FAELLE.filter(function (x) { return x.id === r.fallId; })[0]; if (!f) { store.del(RESUME_KEY); return null; }
  return { fall: f, data: r };
}
function resumeCase() {
  var r = getResume(); if (!r) return;
  var st = r.data.state; st.fall = r.fall; S = st; view = 'case';
  if (r.data.modus) { settings.modus = r.data.modus; } if (r.data.modell) { settings.modell = r.data.modell; } saveSettings();
  try { history.replaceState(null, '', '#fall-' + r.fall.id); } catch (e) {}
  render();
}
function resumeCardHtml() {
  var r = getResume(); if (!r) return '';
  var st = r.data.state, f = r.fall;
  return '<button class="resume anim-in" id="resume-go"><div class="avatar">' + esc(initials(f.titel)) + '</div><div class="body"><div class="k">Weiter, wo du aufgehört hast</div><div class="name">' + esc(shortName(f)) + '</div><div class="meta">Schritt ' + (st.step + 1) + ' von 7 · ' + esc(STEPS[st.step]) + (r.data.modus === 'pruefung' ? ' · Prüfungsmodus' : '') + '</div></div><span class="go">Weiter ›</span><span class="drop" id="resume-drop" role="button" aria-label="Verwerfen">×</span></button>';
}

/* ============================================================
   RENDER-DISPATCH
   ============================================================ */
function render() {
  if (view === 'library') { renderLibrary(); return; }
  S.maxStep = Math.max(S.maxStep, S.step);
  saveResume();
  document.body.classList.toggle('exam', exam());
  document.body.classList.toggle('bsp', !!S.bsp);
  setHeader();
  document.documentElement.style.setProperty('--hd-h', hd.offsetHeight + 'px');
  switch (S.step) {
    case 0: renderSituation(); break;
    case 1: (S.cue.done && !exam()) ? renderCueFeedback() : renderCues(); break;
    case 2: renderCluster(); break;
    case 3: S.pes.prio.stage ? renderPrio() : renderPES(); break;
    case 4: renderSMART(); break;
    case 5: renderSechsW(); break;
    case 6: renderEval(); break;
    case 7: S.bsp ? renderBeispielEnde() : renderResult(); break;
  }
  if (S.daily) dailyAfterRender();
  content.classList.remove('anim-in'); void content.offsetWidth; content.classList.add('anim-in');
  window.scrollTo({ top: 0 });
}

/* ============================================================
   SCHRITT 1 – Situation
   ============================================================ */
function renderSituation() {
  var f = S.fall, d = normDiff(f), hs = getHighscore(f);
  content.innerHTML =
    '<h2 class="step-title">Situation erfassen</h2>' +
    ori(1, 'Du sammelst Informationen – wie bei einer Übergabe oder Aufnahme. Ziel: einen Überblick über die Gesamtsituation gewinnen, bevor du bewertest.', 'Relevantes von Irrelevantem trennen') +
    '<div class="card">' +
      '<div class="patient"><div class="avatar">' + esc(initials(f.titel)) + '</div><div><div class="name">' + esc(f.titel.split(',')[0]) + '</div><div class="badges"><span class="badge">' + esc((f.titel.split(',')[1] || '').trim()) + '</span><span class="badge">' + esc(f.setting || '') + '</span><span class="badge ' + d + '">' + d + '</span></div></div></div>' +
      '<div class="falltext">' + f.text.split(/\n\s*\n/).map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('') + '</div>' +
      '<p class="fiction">Alle Personen und Situationen sind frei erfunden. Ähnlichkeiten mit lebenden Personen wären zufällig.</p>' +
    '</div>' +
    (S.bsp ? '<div class="box res">Du siehst diesen Fall als <strong>Lösungsbeispiel</strong>: Jeder Schritt ist fertig gelöst und begründet. Punkte gibt es dafür nicht.</div><button class="bsp-start" id="bsp-self">Lieber selbst bearbeiten</button>'
      : (exam() ? '' : '<p class="small" style="margin-top:12px;text-align:center">Lies aufmerksam: Relevante und weniger relevante Informationen sind bewusst gemischt.</p>' +
        (S.daily ? '' : '<button class="bsp-start" id="bsp-start">Erst als Lösungsbeispiel ansehen</button><p class="small">Der Fall ist dann Schritt für Schritt fertig gelöst und begründet. Punkte gibt es dafür nicht.</p>'))) +
    (hs ? '<div class="lib-stats"><div class="stat"><b>' + hs.xp + ' <span style="font-size:13px;color:var(--muted)">/ 700</span></b><span>Dein Rekord</span></div><div class="stat"><b>' + (hs.runs || 1) + '×</b><span>bearbeitet</span></div></div>' : '');
  var bs = $('#bsp-start'); if (bs) bs.onclick = function () { startBeispiel(f); };
  var bq = $('#bsp-self'); if (bq) bq.onclick = function () { startCase(f); };
  setBar('Weiter zu den Hinweisen', { backIcon: 'home' });
}

/* ============================================================
   SCHRITT 2 – Cues (Swipe)
   ============================================================ */
function cueById(id) { return S.fall.cues.filter(function (c) { return c.id === id; })[0]; }
function renderCues() {
  var n = S.cue.order.length;
  content.innerHTML =
    '<h2 class="step-title">Relevante Hinweise erkennen</h2>' +
    oriCues() +
    '<p class="hint">Ist dieser Hinweis <b>pflegerisch relevant</b>?<br>Nach rechts wischen = ja · nach links = Kontext</p>' +
    '<div class="deck" id="deck"></div>' +
    '<div class="legend"><span>← Kontext</span><span>Relevant →</span></div>' +
    '<div class="acts">' +
      '<button class="act l" id="a-l" aria-label="Kontext – nicht relevant">' + icon('x', 26) + '</button>' +
      '<button class="act u" id="a-u" aria-label="Letzte Entscheidung zurücknehmen">' + icon('undo', 20) + '</button>' +
      '<button class="act r" id="a-r" aria-label="Pflegerisch relevant">' + icon('check', 28) + '</button>' +
    '</div>' +
    '<div class="counter" id="cnt" aria-hidden="true"></div>' +
    '<p class="small kbd-hint" style="text-align:center;margin-top:10px">Auch per Tastatur: ← Kontext · → relevant · Rücktaste = zurück</p>';
  drawDeck();
  $('#a-r').onclick = function () { swipe(true); };
  $('#a-l').onclick = function () { swipe(false); };
  $('#a-u').onclick = undoSwipe;
  updateCueBar();
}
function updateCueBar() {
  var all = S.cue.idx >= S.cue.order.length, rest = S.cue.order.length - S.cue.idx;
  setBar(all ? (exam() ? 'Weiter' : 'Auswertung') : 'Noch ' + rest + (rest === 1 ? ' Hinweis' : ' Hinweise') + ' sortieren', { disabled: !all });
  var u = $('#a-u'); if (u) u.disabled = !S.cue.hist.length;
}
function drawDeck(soft) {
  var d = $('#deck'); if (!d) return; d.innerHTML = '';
  var n = S.cue.order.length, idx = S.cue.idx;
  if (idx >= n) {
    d.innerHTML = '<div class="cardx" style="justify-content:center;text-align:center"><div><div class="t">Alle ' + n + ' Hinweise sortiert ✓</div><div class="src" style="margin-top:8px">' + (exam() ? 'Weiter zum nächsten Schritt' : 'Tippe unten auf „Auswertung“') + '</div></div></div>';
  } else {
    for (var k = Math.min(idx + 2, n - 1); k >= idx; k--) {
      var c = cueById(S.cue.order[k]), el = document.createElement('div');
      el.className = 'cardx ' + (k === idx ? '' : k === idx + 1 ? 'n1' : 'n2');
      el.innerHTML = '<span class="stamp r">Relevant</span><span class="stamp l">Kontext</span><div class="k">Hinweis ' + (k + 1) + ' von ' + n + '</div><div class="t">' + esc(c.text) + '</div><div class="src">aus dem Fallbeispiel</div>';
      if (soft && k === idx + 2) el.classList.add('enter');
      d.appendChild(el);
      if (k === idx) attachDrag(el);
    }
    if (idx === 0 && !store.get('cr-swipe-seen', false)) {
      /* Erste Karte beim allerersten Mal kurz nach rechts kippen – zeigt die Geste, ohne Text (Barry: "Hint at hidden functionality") */
      var first = d.querySelector('.cardx:not(.n1):not(.n2)');
      if (first) { setTimeout(function () { if (first.isConnected && !first.classList.contains('drag')) first.classList.add('peek'); }, 700); first.addEventListener('animationend', function () { first.classList.remove('peek'); }); }
    }
  }
  if (soft) requestAnimationFrame(function () { requestAnimationFrame(function () { var en = d.querySelector('.cardx.enter'); if (en) en.classList.remove('enter'); }); });
  $('#cnt').innerHTML = S.cue.order.map(function (_, i) { return '<i class="' + (i < idx ? 'd' : '') + '"></i>'; }).join('');
  updateCueBar();
}
function attachDrag(el) {
  var x0 = 0, y0 = 0, dx = 0, on = false, raf = 0, t0 = 0, xPrev = 0, tPrev = 0, v = 0;
  var sr = el.querySelector('.stamp.r'), sl = el.querySelector('.stamp.l');
  function paint() {
    raf = 0;
    el.style.transform = 'translate3d(' + dx + 'px,' + (-Math.abs(dx) / 22) + 'px,0) rotate(' + (dx / 20) + 'deg)';
    sr.style.opacity = Math.min(1, Math.max(0, dx / 70)); sl.style.opacity = Math.min(1, Math.max(0, -dx / 70));
    el.classList.toggle('lean-r', dx > 30); el.classList.toggle('lean-l', dx < -30);
    /* Die Karte dahinter kommt beim Ziehen schon ein Stück nach vorn */
    var p = Math.min(1, Math.abs(dx) / 140), n1 = el.parentNode && el.parentNode.querySelector('.cardx.n1');
    if (n1) { n1.classList.add('follow'); n1.style.transform = 'scale(' + (0.95 + 0.05 * p) + ') translateY(' + (12 * (1 - p)) + 'px)'; n1.style.opacity = 0.75 + 0.25 * p; }
  }
  function resetNext() { var n1 = el.parentNode && el.parentNode.querySelector('.cardx.n1'); if (n1) { n1.classList.remove('follow'); n1.style.transform = ''; n1.style.opacity = ''; } }
  el.addEventListener('pointerdown', function (e) {
    if (swipeLock) return;
    on = true; x0 = xPrev = e.clientX; y0 = e.clientY; dx = 0; v = 0; t0 = tPrev = e.timeStamp;
    el.classList.remove('peek'); el.classList.add('drag');
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
  });
  el.addEventListener('pointermove', function (e) {
    if (!on) return;
    dx = e.clientX - x0;
    var dt = e.timeStamp - tPrev; if (dt > 0) { v = 0.7 * ((e.clientX - xPrev) / dt) + 0.3 * v; xPrev = e.clientX; tPrev = e.timeStamp; }
    if (!raf) raf = requestAnimationFrame(paint);
  });
  var end = function (e) {
    if (!on) return; on = false; el.classList.remove('drag');
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    var flick = Math.abs(v) > 0.45 && Math.abs(dx) > 24 && (v > 0) === (dx > 0);
    if (dx > 90 || (flick && dx > 0)) swipe(true, dx);
    else if (dx < -90 || (flick && dx < 0)) swipe(false, dx);
    else {
      resetNext();
      el.style.transform = ''; sr.style.opacity = 0; sl.style.opacity = 0; el.classList.remove('lean-r', 'lean-l');
      /* Antippen statt Wischen: kurz wackeln – "ich will bewegt werden" */
      if (Math.abs(dx) < 6) { el.classList.remove('peek'); el.classList.add('wiggle'); setTimeout(function () { el.classList.remove('wiggle'); }, 500); }
    }
    dx = 0;
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
var swipeLock = false;
function swipe(rel, fromDx) {
  if (!store.get('cr-swipe-seen', false)) store.set('cr-swipe-seen', true);
  try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
  if (S.cue.idx >= S.cue.order.length || swipeLock) return;
  swipeLock = true;
  var deck = $('#deck'), top = deck && deck.querySelector('.cardx:not(.n1):not(.n2)');
  if (top) {
    top.classList.remove('drag', 'peek', 'wiggle');
    var st = top.querySelector(rel ? '.stamp.r' : '.stamp.l'); if (st) st.style.opacity = 1;
    top.classList.add(rel ? 'lean-r' : 'lean-l');
    if (typeof fromDx === 'number') {
      /* Losgelassene Karte fliegt von ihrer Stelle aus weiter, statt neu anzusetzen */
      var w = (deck.offsetWidth || 320) * 1.35 * (rel ? 1 : -1);
      top.getBoundingClientRect();
      top.style.transform = 'translate3d(' + w + 'px,-24px,0) rotate(' + (rel ? 18 : -18) + 'deg)'; top.style.opacity = 0;
    } else top.classList.add(rel ? 'out-r' : 'out-l');
  }
  /* Die beiden Karten dahinter rücken weich nach */
  if (deck) {
    var n1 = deck.querySelector('.cardx.n1'), n2 = deck.querySelector('.cardx.n2');
    if (n1) { n1.classList.remove('follow', 'n1'); n1.style.transform = ''; n1.style.opacity = ''; }
    if (n2) { n2.classList.remove('n2'); n2.classList.add('n1'); }
  }
  var id = S.cue.order[S.cue.idx];
  S.cue.ans[id] = rel; S.cue.hist.push(id); S.cue.idx++;
  setTimeout(function () { swipeLock = false; drawDeck(true); }, 340);
}
function undoSwipe() {
  if (!S.cue.hist.length) return;
  var id = S.cue.hist.pop(); delete S.cue.ans[id]; S.cue.idx--; drawDeck();
}
document.addEventListener('keydown', function (e) {
  if (view !== 'case' || S.step !== 1 || S.cue.done) return;
  var t = (e.target.tagName || '').toLowerCase(); if (t === 'input' || t === 'textarea') return;
  if (e.key === 'ArrowRight') { e.preventDefault(); swipe(true); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); swipe(false); }
  else if (e.key === 'Backspace') { e.preventDefault(); undoSwipe(); }
});
function scoreCues() {
  var cues = S.fall.cues, right = 0;
  cues.forEach(function (c) { if (!!S.cue.ans[c.id] === !!c.relevant) right++; });
  // Trefferquote über ALLE Entscheidungen – Fehlklicks zählen
  S.stepScores[0] = pct(right, cues.length);
  S.cue.done = true;
  award(0, S.stepScores[0], 1);
}
function renderCueFeedback() {
  var cues = S.fall.cues;
  var rows = cues.map(function (c) { var sel = !!S.cue.ans[c.id]; return { c: c, sel: sel, ok: sel === !!c.relevant }; });
  var right = rows.filter(function (r) { return r.ok; }).length;
  var bad = rows.filter(function (r) { return !r.ok; }), good = rows.filter(function (r) { return r.ok; });
  if (S.bsp) {
    var relR = rows.filter(function (r) { return r.c.relevant; }), ctxR = rows.filter(function (r) { return !r.c.relevant; });
    content.innerHTML = '<h2 class="step-title">Relevante Hinweise erkennen</h2>' +
      oriCues() +
      bspQ('cues') +
      '<div class="section-h">Wichtig für die Pflege (' + relR.length + ')</div>' + relR.map(fbRow).join('') +
      '<div class="section-h">Kontext (' + ctxR.length + ')</div>' + ctxR.map(fbRow).join('');
    setBar('Weiter zum Clustern');
    return;
  }
  content.innerHTML =
    '<h2 class="step-title">Auswertung: Hinweise</h2>' +
    '<div class="ring">' + ringSvg(pct(right, cues.length)) + '<div class="v"><b>' + right + '/' + cues.length + '</b></div></div><p class="ring-cap">richtig eingeordnet</p>' +
    (bad.length ? '<div class="section-h">Nochmal anschauen (' + bad.length + ')</div>' + bad.map(fbRow).join('') : '<div class="box ok"><strong>Alles richtig eingeordnet.</strong> Du trennst sauber zwischen Problemhinweisen und Kontext.</div>') +
    '<div class="section-h">Richtig eingeordnet (' + good.length + ')</div>' + good.map(fbRow).join('') +
    (exam() ? '' : '<p class="small" style="margin-top:10px">Tipp: Lies besonders die Begründungen der Fehler – sie schärfen dein Clinical Reasoning mehr als die Treffer.</p>');
  animateRings();
  setBar('Weiter zum Clustern');
}
function fbRow(r) {
  var c = r.c, cls = r.ok ? 'ok' : (c.relevant ? 'miss' : 'bad');
  var lab = S.bsp ? (c.relevant ? 'Wichtig für die Pflege' : 'Kontext') : r.ok ? (c.relevant ? 'Richtig: relevant' : 'Richtig: Kontext') : (c.relevant ? 'Übersehen – war relevant' : 'Fälschlich markiert – ist Kontext');
  return '<details class="fb ' + cls + '"><summary><span class="row"><span class="m">' + icon(r.ok ? 'check' : 'x', 13) + '</span><span>' + esc(c.text) + '</span><span class="chev">' + icon('chev', 16) + '</span></span></summary><div class="why"><b>' + lab + '.</b> ' + c.grund + '</div></details>';
}

/* ============================================================
   SCHRITT 3 – Clustern (Tabs + Bottom-Sheet)
   ============================================================ */
function clusterDefs() {
  var defs = S.fall.clusters.map(function (c) { var lab = window.clusterLabel(c.name, modell()); return { id: c.id, name: lab.text, icon: window.clusterIcon(c.name, modell()), real: true, correctCues: c.correctCues }; });
  S.cluster.distraktor.forEach(function (name, i) { defs.push({ id: '__dx' + i, name: name, icon: (MODELLE[modell()].icons[name] || 'dot'), real: false, correctCues: [] }); });
  return defs;
}
function renderCluster() {
  var defs = clusterDefs(), open = S.cluster.order.filter(function (id) { return !S.cluster.assign[id]; });
  var tab = S.cluster.tab, done = S.cluster.done;
  if (done && !exam()) { renderClusterFeedback(defs); return; }
  var shown = tab === 'open' ? open : S.cluster.order.filter(function (id) { return S.cluster.assign[id] === tab; });
  content.innerHTML =
    '<h2 class="step-title">Informationen clustern <span style="font-size:13px;color:var(--muted);font-weight:600">(' + fach(modellKurz()) + ')</span></h2>' +
    oriCluster() +
    '<div class="tabs" id="tabs">' +
      '<button class="tab ' + (tab === 'open' ? 'on' : '') + '" data-k="open">' + icon('shuffle', 22) + '<div class="n">Offen</div><div class="c">' + open.length + '</div></button>' +
      defs.map(function (d) { var n = S.cluster.order.filter(function (id) { return S.cluster.assign[id] === d.id; }).length; return '<button class="tab ' + (n ? 'has ' : '') + (tab === d.id ? 'on' : '') + '" data-k="' + d.id + '">' + icon(d.icon, 22) + '<div class="n">' + esc(d.name) + '</div><div class="c">' + n + '</div></button>'; }).join('') +
    '</div>' +
    '<p class="hint" style="margin-top:8px">' + (tab === 'open' ? (open.length ? 'Tippe einen Hinweis an und wähle den <b>Lebensbereich</b>.' : 'Alle Hinweise zugeordnet – unten auf <b>Auswertung</b>.') : 'Zugeordnet zu <b>' + esc(defs.filter(function (d) { return d.id === tab; })[0].name) + '</b>. Antippen entfernt.') + '</p>' +
    '<div class="chips" id="chips">' + (shown.length ? shown.map(function (id) { return '<button class="chip" data-id="' + id + '">' + esc(cueById(id).text) + (tab !== 'open' ? '<span class="x">✕</span>' : '') + '</button>'; }).join('') : '<div class="empty" style="width:100%">' + (tab === 'open' ? 'Keine offenen Hinweise mehr' : 'Noch nichts zugeordnet') + '</div>') + '</div>';
  $$('#tabs .tab').forEach(function (b) { b.onclick = function () { S.cluster.tab = b.dataset.k; renderCluster(); }; });
  // Bereichsnamen vollständig zeigen: Ein Reiter mit langem Namen wird breiter, statt den Namen abzuschneiden
  $$('#tabs .tab').forEach(function (b) { var n = $('.n', b), w = b.offsetWidth; while (n && n.scrollHeight > n.clientHeight + 1 && w < 230) { w += 14; b.style.flexBasis = w + 'px'; } });
  if (!done) $$('#chips .chip').forEach(function (ch) {
    ch.onclick = function () {
      var id = ch.dataset.id;
      if (tab !== 'open') { delete S.cluster.assign[id]; renderCluster(); return; }
      openSheet('<div class="q">Wohin gehört …</div><div class="cue">' + esc(cueById(id).text) + '</div>' +
        defs.map(function (d) { return '<button class="opt" data-k="' + d.id + '">' + icon(d.icon) + '<span>' + esc(d.name) + '</span><span class="arr">›</span></button>'; }).join(''),
        function (sheet) {
          $$('.opt', sheet).forEach(function (o) { o.onclick = function () {
            S.cluster.assign[id] = o.dataset.k; closeSheet(); ch.classList.add('gone');
            setTimeout(function () { if (view !== 'case' || S.step !== 2 || S.cluster.done) return; renderCluster(); var t = $('#tabs .tab[data-k="' + o.dataset.k + '"]'); if (t) { t.classList.add('bump'); setTimeout(function () { t.classList.remove('bump'); }, 250); } }, 180);
          }; });
        });
    };
  });
  var assigned = Object.keys(S.cluster.assign).length;
  setBar(done ? 'Weiter zur Pflegediagnose' : (assigned === 0 ? 'Hinweise den Bereichen zuordnen' : (exam() ? 'Weiter' : 'Auswertung: Cluster') + (open.length ? ' · ' + open.length + ' offen' : '')), { disabled: !done && assigned === 0 });
}
function scoreCluster() {
  var rel = S.cluster.order, right = 0;
  rel.forEach(function (id) { if (S.cluster.assign[id] === cueById(id).cluster) right++; });
  S.stepScores[1] = pct(right, rel.length); S.cluster.done = true;
  award(1, S.stepScores[1], 1);
}
function renderClusterFeedback(defs) {
  var rel = S.cluster.order, right = rel.filter(function (id) { return S.cluster.assign[id] === cueById(id).cluster; }).length;
  var html = S.bsp
    ? '<h2 class="step-title">Informationen clustern <span style="font-size:13px;color:var(--muted);font-weight:600">(' + fach(modellKurz()) + ')</span></h2>' + oriCluster() + bspQ('cluster')
    : '<h2 class="step-title">Auswertung: Cluster</h2>' +
    '<div class="ring">' + ringSvg(pct(right, rel.length)) + '<div class="v"><b>' + right + '/' + rel.length + '</b></div></div><p class="ring-cap">korrekt zugeordnet</p>';
  defs.forEach(function (d) {
    var inZone = rel.filter(function (id) { return S.cluster.assign[id] === d.id; });
    var missing = d.correctCues.filter(function (id) { return S.cluster.assign[id] !== d.id; });
    if (!inZone.length && !missing.length && !d.real) return;
    html += '<div class="section-h">' + esc(d.name) + (d.real ? '' : ' · Ablenker') + '</div>';
    inZone.forEach(function (id) {
      var c = cueById(id), ok = c.cluster === d.id;
      var corr = ok ? null : defs.filter(function (x) { return x.id === c.cluster; })[0];
      html += '<details class="fb ' + (ok ? 'ok' : 'bad') + '"><summary><span class="row"><span class="m">' + icon(ok ? 'check' : 'x', 13) + '</span><span>' + esc(c.text) + '</span><span class="chev">' + icon('chev', 16) + '</span></span></summary><div class="why">' + (ok ? '' : '<b>Gehört zu: ' + esc(corr ? corr.name : '?') + '.</b> ') + c.clusterGrund + '</div></details>';
    });
    missing.forEach(function (id) {
      var c = cueById(id); if (!S.cluster.assign[id]) html += '<details class="fb miss"><summary><span class="row"><span class="m">!</span><span>' + esc(c.text) + '</span><span class="chev">' + icon('chev', 16) + '</span></span></summary><div class="why"><b>Fehlt hier – wurde nicht zugeordnet.</b> ' + c.clusterGrund + '</div></details>';
    });
  });
  html += '<div class="box info"><strong>Bevor du weitergehst:</strong> Welcher Bereich ist jetzt zuerst wichtig? Hilfreiche Reihenfolge: akut → potenzielle Risiken → chronische und psychosoziale Probleme.</div>';
  content.innerHTML = html; animateRings();
  setBar('Weiter zur Pflegediagnose');
}

/* ============================================================
   SCHRITT 4 – PESR
   ============================================================ */
var PES_LABELS = { P: 'Problem', E: 'Etiologie / Ursache', S: 'Symptome / Zeichen', R: 'Ressourcen' };
function renderPES() {
  var i = S.pes.i, pes = S.fall.pes[i], assign = S.pes.assign[i], done = S.pes.done[i], shuffled = S.pes.shuffles[i];
  var pool = shuffled.filter(function (b) { return !assign[b.id]; });
  var byType = function (t) { return shuffled.filter(function (b) { return assign[b.id] === t; }); };
  var html = '<h2 class="step-title">Pflegediagnose formulieren <span style="font-size:13px;color:var(--muted);font-weight:600">(' + fach('PESR') + ')</span></h2>' +
    ori(4, 'Jetzt wird aus dem Muster eine strukturierte Pflegediagnose: Was ist das <strong>Problem</strong>? Wodurch ist es <strong>verursacht</strong>? Woran ist es <strong>erkennbar</strong>? Welche <strong>Ressourcen</strong> bringt die Person mit? Ein Baustein passt nirgends – lass ihn im Vorrat.', 'Ziele formulieren (SMART)') +
    '<div class="pes-nav">' + S.fall.pes.map(function (p, k) { return '<span class="pill ' + (k === i ? 'on' : '') + '">' + (k + 1) + '/' + S.fall.pes.length + ' ' + esc(p.clusterName) + (S.pes.done[k] ? ' ✓' : '') + '</span>'; }).join('') + '</div>' +
    '<p class="hint" style="text-align:left"><b>Cluster:</b> ' + esc(pes.clusterName) + (done ? '' : ' · Tippe einen Baustein an und wähle P, E, S oder R.') + '</p>' + (i === 0 ? bspQ('pes') : '');
  ['P', 'E', 'S', 'R'].forEach(function (t) {
    var items = byType(t);
    html += '<div class="slot s-' + t + ' ' + (items.length ? 'filled' : '') + '"><div class="letter L-' + t + '">' + t + '</div><div class="items"><div class="lbl">' + PES_LABELS[t] + '</div>' +
      (items.length ? items.map(function (b) { var cls = done ? (b.type === t ? 'ok' : 'bad') : ''; return '<div class="item ' + cls + '"><span>' + esc(b.text) + '</span>' + (done ? '' : '<button class="x" data-id="' + b.id + '" aria-label="Entfernen">✕</button>') + '</div>'; }).join('') : (done ? '' : '<div class="ph">noch leer</div>')) +
      (done ? pes.bausteine.filter(function (b) { return b.type === t && assign[b.id] !== t; }).map(function (b) { return '<div class="item miss"><span>→ ' + esc(b.text) + '</span></div>'; }).join('') : '') +
      '</div></div>';
  });
  html += '<div class="section-h">' + (S.bsp ? 'Gehört nicht in diese Diagnose' : 'Vorrat' + (done ? '' : ' (' + pool.length + ')')) + '</div><div class="chips">' +
    (pool.length ? pool.map(function (b) { var cls = done ? (b.type === 'X' ? 'ok' : 'bad') : ''; return '<button class="chip ' + cls + '" data-id="' + b.id + '">' + esc(b.text) + '</button>'; }).join('') : '<div class="empty" style="width:100%">Vorrat leer – prüfe, ob wirklich jeder Baustein zur Diagnose gehört.</div>') + '</div>';
  // Satzvorschau
  var P = byType('P'), E = byType('E'), Sy = byType('S'), R = byType('R');
  if (P.length || E.length || Sy.length) {
    html += '<div class="card" style="margin-top:12px"><h3>' + (S.bsp ? 'Die' : 'Deine') + ' Diagnose als Satz</h3><p class="satz">' +
      (P.length ? '<mark class="P">' + esc(P.map(function (b) { return b.text; }).join('; ')) + '</mark>' : '<span class="k">[Problem]</span>') +
      ' <span class="k">bedingt durch</span> ' + (E.length ? '<mark class="E">' + esc(E.map(function (b) { return b.text; }).join('; ')) + '</mark>' : '<span class="k">[Ursache]</span>') +
      ', <span class="k">angezeigt durch</span> ' + (Sy.length ? '<mark class="S">' + esc(Sy.map(function (b) { return b.text; }).join('; ')) + '</mark>' : '<span class="k">[Symptome]</span>') + '.' +
      (R.length ? ' <span class="k">Ressource:</span> <mark class="R">' + esc(R.map(function (b) { return b.text; }).join('; ')) + '</mark>.' : '') + '</p></div>';
  }
  if (!exam() && !S.bsp) {
    html += '<details class="card freitext" style="margin-top:12px" ' + ((done || S.pes.frei[i].trim()) ? 'open' : '') + '><summary style="font-weight:700;font-size:14px;cursor:pointer">Formuliere die Diagnose vorher selbst (optional)</summary><textarea id="pesFrei" placeholder="Bei … besteht …, erkennbar an … Als Ressource steht … zur Verfügung." ' + (done ? 'readonly' : '') + '>' + esc(S.pes.frei[i]) + '</textarea></details>';
  }
  if (done && !exam()) {
    var correct = pes.bausteine.filter(function (b) { return b.type === 'X' ? !assign[b.id] : assign[b.id] === b.type; }).length;
    var rB = pes.bausteine.filter(function (b) { return b.type === 'R'; })[0];
    html += (S.bsp ? '' : '<div class="box ' + (correct === pes.bausteine.length ? 'ok' : 'info') + '"><strong>' + correct + ' von ' + pes.bausteine.length + '</strong> Bausteinen korrekt zugeordnet.</div>') +
      '<div class="box info"><strong>' + (S.pes.frei[i].trim() ? 'Musterformulierung zum Vergleich' : 'Erklärung') + ':</strong> ' + pes.explanation + '</div>' +
      (rB && i === S.fall.pes.length - 1 ? '<div class="box res"><strong>Ressourcen-Fokus:</strong> Pflege nutzt vorhandene Stärken. Hier: ' + esc(rB.text) + '</div>' : '');
  }
  content.innerHTML = html;
  var ta = $('#pesFrei'); if (ta) ta.addEventListener('input', function () { S.pes.frei[i] = ta.value; });
  if (!done) {
    $$('.slot .x').forEach(function (x) { x.onclick = function () { delete assign[x.dataset.id]; renderPES(); }; });
    $$('.chips .chip').forEach(function (ch) {
      ch.onclick = function () {
        var b = shuffled.filter(function (q) { return q.id === ch.dataset.id; })[0];
        openSheet('<div class="q">Welcher Teil der Diagnose ist …</div><div class="cue">' + esc(b.text) + '</div>' +
          ['P', 'E', 'S', 'R'].map(function (t) { return '<button class="opt" data-t="' + t + '"><span class="letter L-' + t + '">' + t + '</span><span>' + PES_LABELS[t] + '</span><span class="arr">›</span></button>'; }).join('') +
          '<button class="opt quiet" data-t="">' + icon('x') + '<span>Passt nirgends – im Vorrat lassen</span></button>',
          function (sheet) { $$('.opt', sheet).forEach(function (o) { o.onclick = function () { if (o.dataset.t) assign[b.id] = o.dataset.t; closeSheet(); renderPES(); }; }); });
      };
    });
  }
  var nextLabel;
  if (!done) nextLabel = Object.keys(assign).length === 0 ? 'Bausteine P, E, S, R zuordnen' : (exam() ? 'Weiter' : 'Auswertung: PESR');
  else if (i < S.fall.pes.length - 1) nextLabel = 'Nächstes Cluster: ' + S.fall.pes[i + 1].clusterName;
  else nextLabel = exam() ? 'Weiter zu SMART-Zielen' : 'Weiter: Priorität einschätzen';
  setBar(nextLabel, { disabled: !done && Object.keys(assign).length === 0 });
}
function scorePES() {
  var i = S.pes.i, pes = S.fall.pes[i], assign = S.pes.assign[i], correct = 0;
  pes.bausteine.forEach(function (b) { if (b.type === 'X' ? !assign[b.id] : assign[b.id] === b.type) correct++; });
  S.pes.scores[i] = pct(correct, pes.bausteine.length); S.pes.done[i] = true;
  recomputeStep(2, S.pes.scores, S.pes.done);
  award(2, S.pes.scores[i], S.fall.pes.length);
}
function recomputeStep(step, scores, done) {
  var n = 0, sum = 0; scores.forEach(function (s, k) { if (done[k]) { n++; sum += s; } });
  if (n) S.stepScores[step] = Math.round(sum / n);
}

/* ---------- Zwischenschritt: Priorität + Fehler-Spotting (Lernmodus) ---------- */
function renderPrio() {
  var pr = S.pes.prio, pesList = S.fall.pes;
  var demo = pesList[0], pB = demo.bausteine.filter(function (b) { return b.type === 'P'; })[0], eB = demo.bausteine.filter(function (b) { return b.type === 'E'; })[0];
  var fehlerOpts = { pe: 'Problem und Ursache (P und E) sind vertauscht', none: 'Die Zuordnung ist korrekt', sr: 'Symptom und Ressource (S und R) sind vertauscht' };
  var html = '<h2 class="step-title">Zwischenschritt: Priorität einschätzen</h2>' +
    '<div class="instr">' + (S.bsp ? 'Jede Pflegediagnose bekommt eine Dringlichkeit.' : 'Du hast alle Pflegediagnosen formuliert. Ordne jeder ihre Dringlichkeit zu.') + ' Merksatz: <strong>akut vor potenziell vor chronisch</strong>.</div>' + bspQ('prio');
  pr.order.forEach(function (k) {
    var p = pesList[k], sel = pr.sel[k];
    html += '<div class="q"><div class="qt">' + esc(p.clusterName) + (pr.checked ? (sel === p.prioritaet ? ' <span style="color:var(--ok)">✓</span>' : ' <span style="color:var(--bad)">✗</span>') : '') + '</div><div class="seg3">' +
      PRIO_OPTIONS.map(function (o) { var cls = sel === o ? 'on' : ''; if (pr.checked) { if (o === p.prioritaet) cls = 'ok'; else if (sel === o) cls = 'bad'; } return '<button data-k="' + k + '" data-o="' + esc(o) + '" class="' + cls + '" ' + (pr.checked ? 'disabled' : '') + '>' + ({ 'Akutes Problem': 'Akut', 'Potenzielles Problem': 'Potenziell', 'Chronisches Problem': 'Chronisch' }[o] || o) + '</button>'; }).join('') + '</div></div>';
  });
  if (pr.checked) {
    var sorted = pesList.slice().sort(function (a, b) { return PRIO_ORDER[a.prioritaet] - PRIO_ORDER[b.prioritaet]; });
    html += '<div class="box info" style="margin-top:14px"><strong>Empfohlene Reihenfolge:</strong> ' + sorted.map(function (p) { return esc(p.clusterName) + ' (' + p.prioritaet + ')'; }).join(' → ') + '<br><span class="small">Bei gleicher Dringlichkeit entscheidest du situativ.</span></div>';
  }
  html += '<div class="instr" style="margin-top:20px"><strong>Blick über die Schulter:</strong> Eine Mitschülerin hat die erste Diagnose so zugeordnet: „' + esc(eB.text) + '“ als <strong>Problem</strong>, „' + esc(pB.text) + '“ als <strong>Ursache</strong>. Was wurde hier vertauscht?</div>';
  pr.fehlerOrder.forEach(function (id) {
    var cls = pr.fehlerSel === id ? 'on' : '';
    if (pr.checked) { if (id === 'pe') cls = 'ok'; else if (pr.fehlerSel === id) cls = 'bad'; }
    html += '<button class="optcard ' + cls + '" data-id="' + id + '" ' + (pr.checked ? 'disabled' : '') + '>' + (pr.checked && (id === 'pe' || pr.fehlerSel === id) ? '<span class="mark">' + icon(id === 'pe' ? 'check' : 'x', 12) + '</span>' : '') + fehlerOpts[id] + '</button>';
  });
  if (pr.checked) {
    html += '<div class="box ' + (pr.fehlerSel === 'pe' ? 'ok' : 'info') + '">' + (pr.fehlerSel === 'pe'
      ? (S.bsp ? '' : '<strong>Genau!</strong> ') + '„' + esc(pB.text) + '“ ist das Problem (P), „' + esc(eB.text) + '“ die Ursache (E) – nicht umgekehrt.'
      : '<strong>Nicht ganz.</strong> „' + esc(pB.text) + '“ wurde fälschlich als Ursache (E) beschriftet, „' + esc(eB.text) + '“ als Problem (P). Richtig ist es umgekehrt.') + '</div>';
  }
  content.innerHTML = html;
  if (!pr.checked) {
    $$('.seg3 button').forEach(function (b) { b.onclick = function () { pr.sel[b.dataset.k] = b.dataset.o; renderPrio(); }; });
    $$('.optcard').forEach(function (b) { b.onclick = function () { pr.fehlerSel = b.dataset.id; renderPrio(); }; });
  }
  var complete = pesList.every(function (_, k) { return !!pr.sel[k]; }) && !!pr.fehlerSel;
  setBar(pr.checked ? 'Weiter zu SMART-Zielen' : 'Einschätzung prüfen', { disabled: !pr.checked && !complete });
}

/* ============================================================
   SCHRITT 5 – SMART
   ============================================================ */
var SMART_KEYS = [['spezifisch'], ['messbar'], ['attraktiv', 'akzeptiert', 'akzeptabel'], ['realistisch'], ['terminiert']];
function smartAmpel(opt) {
  if (opt.correct) return [1, 1, 1, 1, 1];
  var ems = (opt.feedback.match(/<em>(.*?)<\/em>/gi) || []).join(' ').toLowerCase();
  return SMART_KEYS.map(function (ks) { return ks.some(function (k) { return ems.indexOf(k) !== -1; }) ? -1 : 0; });
}
function renderSMART() {
  var i = S.smart.i, sz = S.fall.smartZiele[i], done = S.smart.done[i], sel = S.smart.sel[i], opts = S.smart.shuffles[i];
  var html = '<h2 class="step-title">Pflegeziel formulieren <span style="font-size:13px;color:var(--muted);font-weight:600">(' + fach('SMART') + ')</span></h2>' +
    ori(5, 'Nach der Diagnose brauchst du ein Ziel: Wohin soll die Pflege führen? Gute Ziele sind <strong>S</strong>pezifisch, <strong>M</strong>essbar, <strong>A</strong>ttraktiv/akzeptiert, <strong>R</strong>ealistisch und <strong>T</strong>erminiert – nur so kannst du später prüfen, ob die Maßnahmen wirken.', 'Konkrete Maßnahmen planen (6 W)') +
    '<div class="pes-nav">' + S.fall.smartZiele.map(function (s, k) { return '<span class="pill ' + (k === i ? 'on' : '') + '">' + (k + 1) + '/' + S.fall.smartZiele.length + ' ' + esc(s.clusterName) + (S.smart.done[k] ? ' ✓' : '') + '</span>'; }).join('') + '</div>' +
    '<div class="instr"><strong>Pflegediagnose:</strong> ' + esc(sz.diagnose) + '<br><span class="lern">Welches Ziel ist SMART formuliert? ' + (done ? '' : 'Wähle aus.') + '</span></div>' + (i === 0 ? bspQ('smart') : '');
  opts.forEach(function (o) {
    var cls = sel === o.id ? 'on' : '';
    if (done) { if (o.correct) cls = 'ok'; else if (sel === o.id) cls = 'bad'; else cls = ''; }
    html += '<button class="optcard ' + cls + '" data-id="' + o.id + '" ' + (done ? 'disabled' : '') + '>' + (done && (o.correct || sel === o.id) ? '<span class="mark">' + icon(o.correct ? 'check' : 'x', 12) + '</span>' : '') + esc(o.text) +
      (done && !exam() ? '<span class="smart-amp" aria-hidden="true">' + smartAmpel(o).map(function (v, k) { return '<i class="' + (v > 0 ? 'g' : v < 0 ? 'r' : '') + '">' + 'SMART'[k] + '</i>'; }).join('') + '</span><span class="fbt">' + o.feedback + '</span>' : '') + '</button>';
  });
  if (done && !exam() && !S.bsp) {
    var ok = opts.filter(function (o) { return o.correct; })[0].id === sel;
    html += '<div class="box ' + (ok ? 'ok' : 'info') + '">' + (ok ? '<strong>Richtig!</strong> Du hast das SMART-Ziel erkannt.' : '<strong>Nicht ganz.</strong> Die Ampeln zeigen, welches Kriterium bei den anderen Zielen fehlt.') + '</div>';
  }
  content.innerHTML = html;
  if (!done) $$('.optcard').forEach(function (b) { b.onclick = function () { S.smart.sel[i] = b.dataset.id; renderSMART(); }; });
  var nextLabel = !done ? (sel === null ? 'Ein Ziel auswählen' : (exam() ? 'Weiter' : 'Auswertung: Ziel')) : (i < S.fall.smartZiele.length - 1 ? 'Nächstes Cluster: ' + S.fall.smartZiele[i + 1].clusterName : 'Weiter zu den Maßnahmen (6 W)');
  setBar(nextLabel, { disabled: !done && sel === null });
}
function scoreSMART() {
  var i = S.smart.i, sz = S.fall.smartZiele[i], corr = sz.optionen.filter(function (o) { return o.correct; })[0];
  S.smart.scores[i] = S.smart.sel[i] === corr.id ? 100 : 0; S.smart.done[i] = true;
  recomputeStep(3, S.smart.scores, S.smart.done);
  award(3, S.smart.scores[i], S.fall.smartZiele.length);
}

/* ============================================================
   SCHRITT 6 – 6 W (Satzbauer)
   ============================================================ */
function renderSechsW() {
  var i = S.w.i, sw = S.fall.sechsW[i], done = S.w.done[i], sel = S.w.sel[i], luecken = sw.teile.filter(function (t) { return t.luecke; });
  var wi = 0;
  var html = '<h2 class="step-title">Pflegemaßnahme planen <span style="font-size:13px;color:var(--muted);font-weight:600">(' + fach('6 W') + ')</span></h2>' +
    ori(6, 'Eine Maßnahme ist erst umsetzbar, wenn sie alle 6 W beantwortet: <strong>Wer</strong> führt sie durch? <strong>Was</strong> genau? <strong>Wann</strong>? <strong>Wie oft</strong>? <strong>Womit</strong>? <strong>Wie</strong>? Baue den Satz, indem du jede Lücke antippst.', 'Ergebnis bewerten (Evaluation)') +
    '<div class="pes-nav">' + S.fall.sechsW.map(function (s, k) { return '<span class="pill ' + (k === i ? 'on' : '') + '">' + (k + 1) + '/' + S.fall.sechsW.length + ' ' + esc(s.clusterName) + (S.w.done[k] ? ' ✓' : '') + '</span>'; }).join('') + '</div>' +
    '<div class="instr"><strong>Ziel:</strong> ' + esc(sw.ziel) + '</div>' + (i === 0 ? bspQ('w') : '') +
    '<div class="card"><p class="wsatz">' +
    sw.teile.map(function (t) {
      if (!t.luecke) return esc(t.text);
      var v = sel[t.id], k = wi++;
      var cls = 'wpill w' + k + (v ? ' set' : '');
      if (done) cls += (v === t.correct ? ' ok' : ' bad');
      return '<button class="' + cls + '" data-id="' + t.id + '" ' + (done ? 'disabled' : '') + '><span class="w">' + esc(t.wFrage) + '</span>' + (v ? esc(v) : '…') + '</button>' + (done && v !== t.correct ? ' <span class="wpill ok set" style="text-decoration:none">' + esc(t.correct) + '</span>' : '');
    }).join('') + '</p></div>';
  if (done) {
    var correct = luecken.filter(function (t) { return sel[t.id] === t.correct; }).length;
    html += '<div class="card" style="margin-top:12px"><h3>So steht es in der Pflegeplanung</h3><dl class="plan-row">' +
      luecken.map(function (t) { return '<dt>' + esc(t.wFrage) + '</dt><dd>' + esc(t.correct) + '</dd>'; }).join('') + '</dl></div>';
    if (!exam()) html += (S.bsp ? '' : '<div class="box ' + (correct === luecken.length ? 'ok' : 'info') + '"><strong>' + correct + ' von ' + luecken.length + '</strong> Lücken richtig.</div>') + '<div class="box info">' + sw.feedbackDetail + '</div>';
  }
  content.innerHTML = html;
  if (!done) {
    $$('.wpill').forEach(function (b) {
      b.onclick = function () {
        var t = luecken.filter(function (x) { return x.id === b.dataset.id; })[0];
        openSheet('<div class="q">' + esc(t.wFrage) + '</div><div class="cue">Wähle den passenden Baustein</div>' +
          S.w.shuffles[i][t.id].map(function (o) { return '<button class="opt ' + (sel[t.id] === o ? 'on' : '') + '" data-v="' + esc(o) + '"><span>' + esc(o) + '</span><span class="arr">›</span></button>'; }).join(''),
          function (sheet) { $$('.opt', sheet).forEach(function (o) { o.onclick = function () { sel[t.id] = o.dataset.v; closeSheet(); renderSechsW(); }; }); });
      };
    });
  }
  var filled = luecken.every(function (t) { return !!sel[t.id]; }), offen = luecken.filter(function (t) { return !sel[t.id]; }).length;
  var nextLabel = !done ? (filled ? (exam() ? 'Weiter' : 'Auswertung: Maßnahme') : 'Noch ' + offen + (offen === 1 ? ' Lücke' : ' Lücken') + ' füllen') : (i < S.fall.sechsW.length - 1 ? 'Nächste Maßnahme: ' + S.fall.sechsW[i + 1].clusterName : 'Weiter zur Evaluation');
  setBar(nextLabel, { disabled: !done && !filled });
}
function scoreSechsW() {
  var i = S.w.i, sw = S.fall.sechsW[i], sel = S.w.sel[i], luecken = sw.teile.filter(function (t) { return t.luecke; });
  var correct = luecken.filter(function (t) { return sel[t.id] === t.correct; }).length;
  S.w.scores[i] = pct(correct, luecken.length); S.w.done[i] = true;
  recomputeStep(4, S.w.scores, S.w.done);
  award(4, S.w.scores[i], S.fall.sechsW.length);
}

/* ============================================================
   SCHRITT 7 – Evaluation
   ============================================================ */
function renderEval() {
  var i = S.ev.i, ev = S.fall.evaluation[i], done = S.ev.done[i], sel = S.ev.sel[i], fr = ev.fragen;
  var segQ = function (key, title, nr) {
    var q = fr[key];
    return '<div class="q"><div class="qt">' + nr + '. ' + title + '</div><div class="seg3">' + q.optionen.map(function (o) {
      var cls = sel[key] === o ? 'on' : ''; if (done) { if (o === q.correct) cls = 'ok'; else if (sel[key] === o) cls = 'bad'; }
      return '<button data-k="' + key + '" data-v="' + esc(o) + '" class="' + cls + '" ' + (done ? 'disabled' : '') + '>' + esc(o) + '</button>';
    }).join('') + '</div>' + (done && !exam() && sel[key] ? '<div class="qfb">' + q.feedback[sel[key]] + '</div>' : '') + '</div>';
  };
  var html = '<h2 class="step-title">Ergebnis bewerten <span style="font-size:13px;color:var(--muted);font-weight:600">(' + fach('Evaluation') + ')</span></h2>' +
    ori(7, 'Es sind einige Tage vergangen. Hat die Maßnahme gewirkt? Wurde das Ziel erreicht? Muss etwas angepasst werden? Die Evaluation schließt den Pflegeprozess – und beginnt ihn zugleich neu.', 'Gesamtergebnis und Reflexion') +
    '<div class="pes-nav">' + S.fall.evaluation.map(function (e, k) { return '<span class="pill ' + (k === i ? 'on' : '') + '">' + (k + 1) + '/' + S.fall.evaluation.length + ' ' + esc(e.clusterName) + (S.ev.done[k] ? ' ✓' : '') + '</span>'; }).join('') + '</div>' +
    '<div class="vs"><div class="c"><div class="l">Ziel war</div>' + esc(ev.ziel) + '</div><div class="c now"><div class="l">Verlauf</div>' + esc(ev.verlauf) + '</div></div>' +
    (i === 0 ? bspQ('ev') : '') +
    segQ('zielErreicht', 'Wurde das Ziel erreicht?', 1) +
    segQ('massnahme', 'Wie gehst du mit der Maßnahme um?', 2) +
    '<div class="q"><div class="qt">3. Welche Begründung passt am besten?</div>' + fr.begruendung.optionen.map(function (o) {
      var cls = sel.begruendung === o.id ? 'on' : ''; if (done) { if (o.id === fr.begruendung.correct) cls = 'ok'; else if (sel.begruendung === o.id) cls = 'bad'; else cls = ''; }
      return '<button class="optcard ' + cls + '" data-id="' + o.id + '" ' + (done ? 'disabled' : '') + '>' + (done && (o.id === fr.begruendung.correct || sel.begruendung === o.id) ? '<span class="mark">' + icon(o.id === fr.begruendung.correct ? 'check' : 'x', 12) + '</span>' : '') + esc(o.text) + '</button>';
    }).join('') + (done && !exam() && sel.begruendung ? '<div class="qfb">' + fr.begruendung.feedback[sel.begruendung] + '</div>' : '') + '</div>';
  if (done && !exam() && !S.bsp) {
    var c = (sel.zielErreicht === fr.zielErreicht.correct) + (sel.massnahme === fr.massnahme.correct) + (sel.begruendung === fr.begruendung.correct);
    html += '<div class="box ' + (c === 3 ? 'ok' : 'info') + '"><strong>' + c + ' von 3</strong> Einschätzungen korrekt.</div>';
  }
  content.innerHTML = html;
  if (!done) {
    $$('.seg3 button').forEach(function (b) { b.onclick = function () { sel[b.dataset.k] = b.dataset.v; renderEval(); }; });
    $$('.optcard').forEach(function (b) { b.onclick = function () { sel.begruendung = b.dataset.id; renderEval(); }; });
  }
  var complete = sel.zielErreicht && sel.massnahme && sel.begruendung, offenE = ['zielErreicht', 'massnahme', 'begruendung'].filter(function (k) { return !sel[k]; }).length;
  var nextLabel = !done ? (complete ? (exam() ? 'Weiter' : 'Auswertung: Evaluation') : 'Noch ' + offenE + (offenE === 1 ? ' Frage' : ' Fragen') + ' beantworten') : (i < S.fall.evaluation.length - 1 ? 'Nächste Evaluation: ' + S.fall.evaluation[i + 1].clusterName : (S.bsp ? 'Beispiel abschließen' : 'Ergebnis anzeigen'));
  setBar(nextLabel, { disabled: !done && !complete });
}
function scoreEval() {
  var i = S.ev.i, fr = S.fall.evaluation[i].fragen, sel = S.ev.sel[i];
  var c = (sel.zielErreicht === fr.zielErreicht.correct) + (sel.massnahme === fr.massnahme.correct) + (sel.begruendung === fr.begruendung.correct);
  S.ev.scores[i] = pct(c, 3); S.ev.done[i] = true;
  recomputeStep(5, S.ev.scores, S.ev.done);
  award(5, S.ev.scores[i], S.fall.evaluation.length);
}

/* ============================================================
   ERGEBNIS
   ============================================================ */
var STEP_TIPS = [
  'Übe, zwischen pflegerisch relevanten und irrelevanten Details zu unterscheiden. Frage dich: Zeigt diese Information ein Problem, eine Ursache, ein Symptom oder eine Ressource?',
  'Arbeite die Lebensbereiche (%M%) noch einmal durch. Welche Beobachtungen gehören zu Mobilität, welche zu Ernährung, welche zu Kommunikation? Ordnen ist die Grundlage jeder Pflegediagnose.',
  'Beim PESR-Schema immer in dieser Reihenfolge: erst das <strong>Problem</strong>, dann die <strong>Ursache</strong>, dann die erkennbaren <strong>Zeichen</strong>, dann die <strong>Ressourcen</strong>.',
  'Prüfe Ziele auf alle 5 SMART-Kriterien – besonders <em>messbar</em> (wie viel, wie oft?) und <em>terminiert</em> (bis wann?) bleiben oft vage.',
  'Eine vollständige Maßnahme beantwortet alle 6 W. Besonders <em>Was</em> (konkret, nicht nur „unterstützen“) und <em>Wie</em> (Art der Durchführung) sind entscheidend.',
  'Bei der Evaluation erst prüfen, ob das Ziel erreicht wurde – dann begründen, warum die Maßnahme beibehalten, angepasst oder beendet wird.'
];
function renderResult() {
  var f = S.fall, sc = S.stepScores;
  var earned = sc.map(function (s, i) { return Math.round(s / 100 * XP_MAX[i]); });
  var total = earned.reduce(function (a, b) { return a + b; }, 0);
  store.del(RESUME_KEY);
  if (!S.recorded) { var prev = getHighscore(f); S.prevSteps = prev && prev.last ? prev.last.slice() : null; S.newRecord = saveResult(f, total, sc); S.recorded = true; }
  var prevSteps = S.prevSteps;
  var lvl = LEVELS[0], next = LEVELS[1];
  for (var i = LEVELS.length - 1; i >= 0; i--) if (total >= LEVELS[i].min) { lvl = LEVELS[i]; next = LEVELS[i + 1] || null; break; }
  var lvlNr = LEVELS.indexOf(lvl) + 1;
  // Radar
  var cx = 150, cy = 140, R = 100, lab = ['Cues', modellKurz(), 'PESR', 'SMART', '6-W', 'Eval.'];
  var pt = function (v, i) { var a = -Math.PI / 2 + i * Math.PI / 3, r = R * v / 100; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  var poly = function (arr) { return arr.map(function (v, i) { return pt(v, i).join(','); }).join(' '); };
  var radar = '<svg class="radar" viewBox="0 0 300 280" role="img" aria-label="Profil über die sechs Schritte">' +
    [25, 50, 75, 100].map(function (g) { return '<polygon points="' + poly([g, g, g, g, g, g]) + '" fill="none" stroke="var(--line-strong)" stroke-width="1"/>'; }).join('') +
    lab.map(function (l, i) { var p = pt(118, i), q = pt(100, i); return '<line x1="' + cx + '" y1="' + cy + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="var(--line-strong)"/><text x="' + p[0] + '" y="' + p[1] + '" font-size="11" font-weight="600" fill="var(--muted)" text-anchor="middle" dominant-baseline="middle">' + esc(l) + '</text>'; }).join('') +
    (prevSteps ? '<polygon points="' + poly(prevSteps) + '" fill="rgba(100,116,139,.12)" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>' : '') +
    '<polygon id="rp" points="' + poly(sc) + '" fill="rgba(18,120,120,.22)" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" style="transform-origin:' + cx + 'px ' + cy + 'px;transform:scale(.3);opacity:0;transition:all .9s cubic-bezier(.2,.8,.2,1)"/>' +
    sc.map(function (v, i) { var p = pt(v, i); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="var(--accent)"/>'; }).join('') + '</svg>';
  var avg = Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / 6);
  var prevAvg = prevSteps ? Math.round(prevSteps.reduce(function (a, b) { return a + b; }, 0) / 6) : null;
  // Stärken / Schwächen
  var weak = [], strong = [];
  sc.forEach(function (s, k) { if (s < 50) weak.push(k); else if (s >= 80) strong.push(k); });
  weak.sort(function (a, b) { return sc[a] - sc[b]; });
  var reflKey = 'cr-reflexion', refl = store.get(reflKey, {}) || {};
  var html =
    '<div class="lvl anim-in"><div class="r">' + ringSvg(total / XP_TOTAL * 100, 74, 7, '#fff').replace('var(--line-strong)', 'rgba(255,255,255,.25)') + '<b>' + total + '</b></div>' +
      '<div><div class="t">Level ' + lvlNr + '</div><div class="n">' + lvl.label + '</div><div class="s">' + total + ' / ' + XP_TOTAL + ' XP' + (next ? ' · noch ' + (next.min - total) + ' bis „' + next.label + '“' : ' · höchstes Level') + '</div>' + (S.newRecord ? '<span class="rec">NEUER REKORD</span>' : '') + '</div></div>' +
    '<div class="card" style="margin-top:12px"><h3>Dein Profil <span class="sub">' + (prevSteps ? '▬ heute · ┄ letzter Versuch' : 'erster Durchgang') + '</span></h3>' + radar +
      '<div class="lg"><span><i style="background:var(--accent)"></i>Heute ' + avg + ' %</span>' + (prevAvg !== null ? '<span><i style="background:var(--muted)"></i>Zuletzt ' + prevAvg + ' %</span>' : '') + '</div></div>' +
    '<div class="card"><h3>Auswertung</h3><div class="rows">' + sc.map(function (s, k) { return '<div class="row"><span>' + XP_LABELS[k] + '</span><span><span class="pct ' + (s >= 80 ? 'g' : s >= 60 ? 'm' : 'l') + '">' + s + ' %</span><b>' + earned[k] + ' / ' + XP_MAX[k] + ' XP</b></span></div>'; }).join('') + '</div></div>' +
    '<div class="card"><h3>Reflexion</h3>' +
      (strong.length ? '<p class="small">Besonders stark: <strong>' + strong.map(function (k) { return XP_LABELS[k]; }).join(', ') + '</strong>.</p>' : '') +
      (weak.length ? weak.slice(0, 2).map(function (k) { return '<div class="tip"><b>' + XP_LABELS[k] + ' <span style="font-weight:400;color:var(--muted)">(' + sc[k] + ' %)</span></b>' + STEP_TIPS[k].replace('%M%', modellKurz()) + '</div>'; }).join('')
        : '<p class="small" style="margin-top:6px">' + (total >= 630 ? 'Hervorragend – du beherrschst den Prozess vom Assessment bis zur Evaluation.' : 'Alle Schritte über 50 % – eine solide Grundlage. Wiederhole gezielt die schwächeren Bereiche.') + '</p>') +
      '<div class="refl" style="margin-top:14px"><span class="qm">?</span><span>Welcher Hinweis hat dich auf eine falsche Fährte geführt – und woran würdest du ihn beim nächsten Mal erkennen?</span></div>' +
      '<textarea class="refl-ta" id="refl" placeholder="Zwei Sätze reichen … (bleibt nur auf diesem Gerät)">' + esc(refl[f.id] || '') + '</textarea>' +
    '</div>' +
    (SHARE_ENABLED ? '<div class="card"><h3>Teilen</h3><div class="story"><div class="sc"><div><div class="a">CR-Trainer</div><div class="b" style="margin-top:4px">' + lvl.label + '</div></div><div><div class="c">' + esc(f.titel.split(',')[0]) + '</div><div class="c" style="font-size:16px;font-weight:800">' + total + ' XP</div></div><div class="d"><span>' + new Date().toLocaleDateString('de-DE') + '</span><span>florianloyns.com</span></div></div>' +
      '<div><p>Ergebnis als Bild im Story-Format – ohne Patientendaten, nur Fall, Level und Datum.</p><div class="share"><button class="btn btn-p" id="sh">' + icon('share', 18) + ' Teilen</button><button class="btn btn-s wide" id="cp">' + icon('copy', 18) + '</button></div></div></div></div>' : '') +
    '';
  content.innerHTML = html;
  animateRings();
  requestAnimationFrame(function () { requestAnimationFrame(function () { var p = $('#rp'); if (p) { p.style.transform = 'scale(1)'; p.style.opacity = 1; } }); });
  var ta = $('#refl'); ta.addEventListener('input', function () { var r = store.get(reflKey, {}) || {}; r[f.id] = ta.value; store.set(reflKey, r); });
  if ($('#sh')) $('#sh').onclick = function () { shareCard(f, total, lvl.label, lvlNr); };
  if ($('#cp')) $('#cp').onclick = function () {
    var txt = 'Clinical-Reasoning-Trainer · ' + f.titel.split(',')[0] + ' · ' + total + '/700 XP · Level ' + lvlNr + ' ' + lvl.label + ' · florianloyns.com/clinical-reasoning-trainer/';
    try { navigator.clipboard.writeText(txt).then(function () { toast('Kopiert ✓'); }, function () { toast('Kopieren nicht möglich'); }); } catch (e) { toast('Kopieren nicht möglich'); }
  };
  setBar('Nächster Fall', { backIcon: 'home' });
}
/* Story-Karte (1080×1920) als PNG – Web Share API, sonst Bildansicht zum Sichern */
function shareCard(f, total, label, lvlNr) {
  var c = document.createElement('canvas'); c.width = 1080; c.height = 1920; var x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, '#127878'); g.addColorStop(1, '#0a4a4a'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.arc(900, 300, 420, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff'; x.textAlign = 'center';
  x.font = '700 40px Inter, sans-serif'; x.globalAlpha = .8; x.fillText('CLINICAL-REASONING-TRAINER', 540, 300); x.globalAlpha = 1;
  // Ring
  x.lineWidth = 34; x.strokeStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.arc(540, 760, 260, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = '#fff'; x.lineCap = 'round'; x.beginPath(); x.arc(540, 760, 260, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * total / XP_TOTAL); x.stroke();
  x.font = '800 150px Inter, sans-serif'; x.fillText(String(total), 540, 800);
  x.font = '600 44px Inter, sans-serif'; x.globalAlpha = .85; x.fillText('von 700 XP', 540, 870); x.globalAlpha = 1;
  x.font = '700 40px Inter, sans-serif'; x.globalAlpha = .85; x.fillText('LEVEL ' + lvlNr, 540, 1180); x.globalAlpha = 1;
  x.font = '800 86px Inter, sans-serif'; x.fillText(label, 540, 1280);
  x.font = '500 46px Inter, sans-serif'; x.globalAlpha = .9; x.fillText(f.titel.split(',')[0] + ' · ' + (f.setting || '').split('/')[0].trim(), 540, 1400); x.globalAlpha = 1;
  x.font = '500 36px Inter, sans-serif'; x.globalAlpha = .7; x.fillText(new Date().toLocaleDateString('de-DE') + '  ·  florianloyns.com', 540, 1780); x.globalAlpha = 1;
  c.toBlob(function (blob) {
    if (!blob) { toast('Bild konnte nicht erzeugt werden'); return; }
    var file; try { file = new File([blob], 'cr-trainer-ergebnis.png', { type: 'image/png' }); } catch (e) {}
    if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Clinical-Reasoning-Trainer', text: total + ' XP · ' + label }).catch(function () {});
      return;
    }
    var url = URL.createObjectURL(blob);
    openSheet('<div class="q">Teilen</div><div class="cue">Bild gedrückt halten, um es zu sichern</div><img src="' + url + '" alt="Ergebniskarte" style="width:100%;max-width:260px;display:block;margin:0 auto 12px;border-radius:14px;box-shadow:var(--shadow)"><a class="btn btn-ghost" style="text-decoration:none" href="' + url + '" download="cr-trainer-ergebnis.png">Herunterladen</a>');
  }, 'image/png');
}

/* ============================================================
   NAVIGATION
   ============================================================ */
function go(step) { S.step = step; render(); }
btnNext.addEventListener('click', function () {
  if (view === 'library') { startCase(randomCase()); return; }
  if (S.daily && dailyStepDone()) { finishDaily(); return; }
  var f = S.fall;
  switch (S.step) {
    case 0: go(1); break;
    case 1:
      if (!S.cue.done) { if (S.cue.idx < S.cue.order.length) { toast('Bitte erst alle Hinweise sortieren.'); return; } scoreCues(); if (exam()) go(2); else render(); }
      else go(2);
      break;
    case 2:
      if (!S.cluster.done) { if (!Object.keys(S.cluster.assign).length) { toast('Bitte ordne mindestens einen Hinweis zu.'); return; } scoreCluster(); if (exam()) { S.pes.i = 0; go(3); } else render(); }
      else { S.pes.i = 0; go(3); }
      break;
    case 3:
      if (S.pes.prio.stage) {
        if (!S.pes.prio.checked) { S.pes.prio.checked = true; render(); }
        else { S.pes.prio.stage = false; S.smart.i = 0; go(4); }
        break;
      }
      if (!S.pes.done[S.pes.i]) {
        if (!Object.keys(S.pes.assign[S.pes.i]).length) { toast('Bitte ordne mindestens einen Baustein zu.'); return; }
        scorePES();
        if (exam()) { if (S.pes.i < f.pes.length - 1) { S.pes.i++; render(); } else { S.smart.i = 0; go(4); } }
        else render();
      } else if (S.pes.i < f.pes.length - 1) { S.pes.i++; render(); }
      else if (exam()) { S.smart.i = 0; go(4); }
      else { S.pes.prio.stage = true; render(); }
      break;
    case 4:
      if (!S.smart.done[S.smart.i]) { if (S.smart.sel[S.smart.i] === null) { toast('Bitte wähle ein Ziel.'); return; } scoreSMART(); if (exam()) { if (S.smart.i < f.smartZiele.length - 1) { S.smart.i++; render(); } else { S.w.i = 0; go(5); } } else render(); }
      else if (S.smart.i < f.smartZiele.length - 1) { S.smart.i++; render(); }
      else { S.w.i = 0; go(5); }
      break;
    case 5:
      if (!S.w.done[S.w.i]) { scoreSechsW(); if (exam()) { if (S.w.i < f.sechsW.length - 1) { S.w.i++; render(); } else { S.ev.i = 0; go(6); } } else render(); }
      else if (S.w.i < f.sechsW.length - 1) { S.w.i++; render(); }
      else { S.ev.i = 0; go(6); }
      break;
    case 6:
      if (!S.ev.done[S.ev.i]) { scoreEval(); if (exam()) { if (S.ev.i < f.evaluation.length - 1) { S.ev.i++; render(); } else go(7); } else render(); }
      else if (S.ev.i < f.evaluation.length - 1) { S.ev.i++; render(); }
      else go(7);
      break;
    case 7: if (S.bsp) startCase(S.fall); else startCase(randomCase(S.fall)); break;
  }
});
btnBack.addEventListener('click', function () {
  if (view === 'library') return;
  if (S.daily) { if (dailyStepDone()) finishDaily(); else confirmDlg('Fall des Tages abbrechen?', 'Du kannst ihn heute jederzeit neu starten.', 'Abbrechen', renderLibrary); return; }
  if (S.step === 0 || S.step === 7) {
    if (S.step === 0 || S.recorded) { renderLibrary(); return; }
  }
  if (S.step === 3 && S.pes.prio.stage) { S.pes.prio.stage = false; render(); return; }
  if (S.step === 3 && S.pes.i > 0) { S.pes.i--; render(); return; }
  if (S.step === 4 && S.smart.i > 0) { S.smart.i--; render(); return; }
  if (S.step === 5 && S.w.i > 0) { S.w.i--; render(); return; }
  if (S.step === 6 && S.ev.i > 0) { S.ev.i--; render(); return; }
  if (S.step > 0) { S.step--; render(); }
});
$('.hd .logo').addEventListener('click', function () { $('#hd-home').click(); });
$('#hd-home').addEventListener('click', function () {
  if (view === 'library') return;
  if (S && S.daily) { if (dailyStepDone()) finishDaily(); else confirmDlg('Fall des Tages abbrechen?', 'Du kannst ihn heute jederzeit neu starten.', 'Abbrechen', renderLibrary); return; }
  if (S && !S.bsp && S.step > 0 && S.step < 7) { saveResume(); toast('Zwischenstand gespeichert'); }
  renderLibrary();
});


/* ============================================================
   FALL DES TAGES + STREAK
   Erscheint erst, wenn mindestens ein Fall komplett durchlaufen wurde.
   Die Schrittwahl orientiert sich am Spinnennetz: schwächere Schritte
   kommen häufiger dran (gewichtete, datumsgeseedete Zufallswahl).
   Eigener Topf (cr-daily) – Highscores der Fälle bleiben unberührt.
   ============================================================ */
var DAILY_TASKS = [
  { title: 'Finde die relevanten Hinweise', min: 2 },
  { title: 'Ordne die Hinweise den Lebensbereichen zu', min: 2 },
  { title: 'Baue die PESR-Diagnosen', min: 4 },
  { title: 'Prüfe die SMART-Ziele', min: 2 },
  { title: 'Formuliere die Maßnahmen (6 W)', min: 4 },
  { title: 'Beurteile die Evaluation', min: 3 }
];
var DAILY_XP = 40;
function dailyGet() { return store.get('cr-daily', null) || { count: 0, best: 0, last: null, days: {}, freezeWeek: null, freezeUsed: false, xp: 0 }; }
function dailySave(d) { store.set('cr-daily', d); }
function dailyActive() { return completedCount() >= 1; }
/* Tagesgrenze 4 Uhr (Nachtdienst) */
function dayKey(offsetDays) {
  var d = new Date(); d.setHours(d.getHours() - 4); if (offsetDays) d.setDate(d.getDate() + offsetDays);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function weekKey() { var d = new Date(); d.setHours(d.getHours() - 4); var day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
function weekDays() { var d = new Date(); d.setHours(d.getHours() - 4); var day = (d.getDay() + 6) % 7; var out = []; for (var i = 0; i < 7; i++) out.push(dayKey(i - day)); return out; }
function dailyFreezeLeft(d) { return d.freezeWeek === weekKey() && d.freezeUsed ? 0 : 1; }
/* aktueller Streak unter Berücksichtigung von gestern / Freeze */
function dailyStreak(d) {
  if (!d.last) return 0;
  if (d.last === dayKey(0) || d.last === dayKey(-1)) return d.count;
  if (d.last === dayKey(-2) && dailyFreezeLeft(d)) return d.count;
  return 0;
}
function seededRnd(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* Mittelwert je Schritt über alle gespielten Fälle (letzter Durchlauf) */
function stepAverages() {
  var hs = getHighscores(), sum = [0, 0, 0, 0, 0, 0], n = 0;
  Object.keys(hs).forEach(function (k) { var a = hs[k].last || hs[k].steps; if (a && a.length === 6) { n++; a.forEach(function (v, i) { sum[i] += v; }); } });
  return sum.map(function (v) { return n ? v / n : 50; });
}
function dailyTask() {
  var key = dayKey(0), rnd = seededRnd(key + '|' + FAELLE.length), avg = stepAverages();
  var w = avg.map(function (a) { return Math.pow(101 - Math.min(100, a), 1.5); }), tot = w.reduce(function (a, b) { return a + b; }, 0);
  var r = rnd() * tot, step = 0; for (var i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) { step = i; break; } }
  var hs = getHighscores();
  var pool = FAELLE.slice().sort(function (a, b) { var ha = hs[hsKey(a)], hb = hs[hsKey(b)]; var va = ha && ha.last ? ha.last[step] : -1, vb = hb && hb.last ? hb.last[step] : -1; return va - vb; });
  pool = pool.slice(0, Math.max(1, Math.ceil(pool.length / 3)));
  var fall = pool[Math.floor(rnd() * pool.length)];
  return { key: key, step: step, fall: fall };
}
function dailyWeekHtml(d, extra) {
  var names = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], today = dayKey(0);
  return '<div class="week">' + weekDays().map(function (k, i) {
    var st = d.days[k], cls = '', inner = '';
    if (st === 'frz') { cls = 'd'; inner = '❄'; } else if (st) { cls = 'd'; inner = '✓'; } else if (k > today) cls = 'f';
    if (k === today) cls += ' t';
    return '<div class="' + cls + '"><i>' + inner + '</i>' + names[i] + '</div>';
  }).join('') + (extra || '') + '</div>';
}
function dailyCardHtml() {
  if (!dailyActive() || exam()) return '';
  var d = dailyGet(), today = dayKey(0), doneToday = d.days[today] && d.today && d.today.key === today;
  var frz = '<div class="freeze">❄ Streak-Freeze: <b>' + dailyFreezeLeft(d) + ' übrig</b></div>';
  if (doneToday) {
    var t = d.today, n = dailyStreak(d), tf = FAELLE.filter(function (f) { return f.id === t.fall; })[0];
    return '<div class="daily done anim-in"><button class="flame" id="daily-flame">🔥 ' + n + '</button><div class="k">Fall des Tages · erledigt ✓</div><h3>' + n + ' ' + (n === 1 ? 'Tag' : 'Tage') + ' in Folge</h3>' +
      '<p>' + esc(XP_LABELS[t.step]) + (tf ? ' bei ' + esc(shortName(tf).split(' · ')[0]) : '') + ' · ' + t.score + ' % · +' + t.xp + ' XP</p>' +
      dailyWeekHtml(d) + frz + '</div>';
  }
  var task = dailyTask(), f = task.fall, info = DAILY_TASKS[task.step];
  return '<div class="daily anim-in"><button class="flame" id="daily-flame">🔥 ' + dailyStreak(d) + '</button><div class="k">Fall des Tages · ~' + info.min + ' Min</div><h3>' + esc(info.title) + '</h3>' +
    '<p>' + esc(shortName(f)) + ' · ' + esc(((f.setting || '').split('/')[1] || f.setting || '').trim()) + ' · +' + DAILY_XP + ' XP</p>' +
    dailyWeekHtml(d, '<button class="go" id="daily-go">Los ›</button>') + frz + '</div>';
}
function dailyHeader() {
  var b = $('#btn-streak'); if (b) b.style.display = 'none';
}
function dailySheet() {
  return function () {
    var d = dailyGet(), n = dailyStreak(d);
    openSheet('<h3>🔥 ' + n + ' ' + (n === 1 ? 'Tag' : 'Tage') + ' in Folge</h3><p class="ctx-p">Längster Streak: ' + (d.best || 0) + ' Tage · ' + (d.xp || 0) + ' XP aus Tagesfällen</p>' +
      '<div class="daily" style="margin:10px 0 0">' + dailyWeekHtml(d) + '<div class="freeze">❄ Freeze: <b>' + dailyFreezeLeft(d) + ' übrig</b> · 1× pro Woche</div></div>' +
      '<p class="ctx-p" style="margin-top:10px">Der Fall des Tages greift häufiger die Schritte auf, die in deinem Profil (Spinnennetz) schwächer sind. Tagesgrenze ist 4 Uhr morgens.</p>');
  };
}
function startDaily() {
  var task = dailyTask();
  S = newCaseState(task.fall); S.daily = { step: task.step, key: task.key }; S.step = task.step + 1; view = 'case';
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  render();
}
function dailyStepDone() {
  if (!S || !S.daily) return false;
  var all = function (arr) { return arr.every(function (x) { return x; }); };
  switch (S.step) {
    case 1: return S.cue.done;
    case 2: return S.cluster.done;
    case 3: return !S.pes.prio.stage && all(S.pes.done);
    case 4: return all(S.smart.done);
    case 5: return all(S.w.done);
    case 6: return all(S.ev.done);
  }
  return false;
}
function dailyAfterRender() {
  var f = S.fall;
  var ctx = document.createElement('div'); ctx.className = 'daily-ctx';
  ctx.innerHTML = '<span class="k">Fall des Tages</span><span class="who">' + esc(shortName(f)) + ' · ' + esc((f.setting || '').split('/')[0].trim()) + '</span><button type="button" id="daily-read">Fallbeispiel</button>';
  content.insertBefore(ctx, content.firstChild);
  $('#daily-read').onclick = function () {
    openSheet('<h3>' + esc(f.titel) + '</h3>' + f.text.split(/\n\s*\n/).map(function (pz) { return '<p class="ctx-p">' + esc(pz.trim()) + '</p>'; }).join(''));
  };
  var done = dailyStepDone();
  if (done) setBar('Fertig für heute ✓', { backIcon: 'home' });
  else setBar(btnNext.textContent, { backIcon: 'home', disabled: btnNext.disabled });
}
function finishDaily() {
  var d = dailyGet(), today = dayKey(0), step = S.daily.step;
  var score = S.stepScores[step] || 0, xp = Math.round(score / 100 * DAILY_XP);
  if (d.freezeWeek !== weekKey()) { d.freezeWeek = weekKey(); d.freezeUsed = false; }
  if (!d.days[today]) {
    if (d.last === dayKey(-1)) d.count++;
    else if (d.last === dayKey(-2) && !d.freezeUsed) { d.freezeUsed = true; d.days[dayKey(-1)] = 'frz'; d.count++; }
    else d.count = 1;
    d.days[today] = true; d.last = today; d.xp = (d.xp || 0) + xp;
    if (d.count > d.best) d.best = d.count;
  }
  d.today = { key: today, fall: S.fall.id, step: step, score: score, xp: xp };
  /* alte Tage aufräumen */
  Object.keys(d.days).forEach(function (k) { if (k < dayKey(-21)) delete d.days[k]; });
  dailySave(d);
  S = null; renderLibrary();
  var n = d.count, ms = [3, 7, 14, 30, 50, 100].indexOf(n) !== -1;
  setTimeout(function () { toast(ms ? '🔥 ' + n + ' Tage in Folge – stark!' : '+' + xp + ' XP · Streak: ' + n, true); }, 350);
}

/* Test-Hook (nur lesend/steuernd, keine UI) */
window.__crt = { dayKey: dayKey, dailyTask: dailyTask, dailyFreezeLeft: dailyFreezeLeft, finishDailyWith: function (fall, step, score) { S = newCaseState(fall); S.daily = { step: step, key: dayKey(0) }; S.stepScores[step] = score; finishDaily(); }, setDayKey: function (fn) { dayKey = fn; } };

/* ============================================================
   EINSTELLUNGEN
   ============================================================ */
function applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  store.rawSet('cr-theme', dark ? 'dark' : 'light');
}
function renderSettings() {
  var dark = document.documentElement.getAttribute('data-theme') === 'dark';
  openSheet(
    '<div class="set-h">Modus</div><div class="seg" id="s-modus"><button data-v="lernen" class="' + (!exam() ? 'on' : '') + '">Lernmodus</button><button data-v="pruefung" class="' + (exam() ? 'on' : '') + '">Prüfungsmodus</button></div>' +
    '<p class="small" style="margin-top:6px">' + (exam() ? 'Keine Erklärungen, keine Zwischenauswertung – Ergebnis erst am Ende.' : 'Mit Erklärungen, Hilfen und Auswertung nach jedem Schritt.') + '</p>' +
    '<div class="set-h">Pflegemodell (Clustern)</div><div class="seg" id="s-modell">' + ['abedl', 'aedl', 'atl'].map(function (k) { return '<button data-v="' + k + '" class="' + (modell() === k ? 'on' : '') + '">' + MODELLE[k].kurz + '</button>'; }).join('') + '</div>' +
    '<p class="small" style="margin-top:6px">' + esc(MODELLE[modell()].lang) + '. Die Fallinhalte sind identisch, nur die Bereichsnamen wechseln.</p>' +
    '<div class="set-h">Schwierigkeit (Fallauswahl)</div><div class="seg sm" id="s-filter">' + ['alle', 'leicht', 'mittel', 'schwer'].map(function (f) { return '<button data-v="' + f + '" class="' + (settings.filter === f ? 'on' : '') + '">' + (f === 'alle' ? 'Alle' : f[0].toUpperCase() + f.slice(1)) + '</button>'; }).join('') + '</div>' +
    '<div class="set-h">Darstellung</div><div class="set-row"><div class="l">Dark Mode<small>Dunkles Farbschema</small></div><button class="toggle ' + (dark ? 'on' : '') + '" id="s-theme" role="switch" aria-checked="' + dark + '" aria-label="Dark Mode"></button></div>' +
    '<div class="set-h">Daten</div><button class="link-btn" id="s-reset">Lernstand auf diesem Gerät löschen …</button>' +
    '<p class="small" style="margin-top:10px">Alles bleibt lokal im Browser – kein Konto, kein Tracking. <a href="https://florianloyns.com/Impressum/" target="_blank" rel="noopener noreferrer">Impressum &amp; Datenschutz</a></p>' +
    '<button class="btn btn-p" id="s-done" style="width:100%;margin-top:16px">Fertig</button>',
    function (sheet) {
      // Änderungen greifen sofort, das Sheet bleibt offen
      var keep = function () { var sc = sheet.scrollTop; renderSettings(); $('#sheet').scrollTop = sc; };
      $$('#s-modus button', sheet).forEach(function (b) { b.onclick = function () { settings.modus = b.dataset.v; saveSettings(); render(); keep(); }; });
      $$('#s-modell button', sheet).forEach(function (b) { b.onclick = function () { settings.modell = b.dataset.v; saveSettings(); if (S && S.step <= 2) S.cluster.distraktor = window.distraktorBereiche(S.fall, modell(), 1); render(); keep(); }; });
      $$('#s-filter button', sheet).forEach(function (b) { b.onclick = function () { settings.filter = b.dataset.v; saveSettings(); if (view === 'library') renderLibrary(); keep(); }; });
      $('#s-theme', sheet).onclick = function () { var d = document.documentElement.getAttribute('data-theme') !== 'dark'; applyTheme(d); this.classList.toggle('on', d); this.setAttribute('aria-checked', d); };
      $('#s-done', sheet).onclick = closeSheet;
      $('#s-reset', sheet).onclick = function () {
        closeSheet();
        confirmDlg('Lernstand löschen?', 'Rekorde, Reflexionen und Einstellungen werden von diesem Gerät entfernt. Das lässt sich nicht rückgängig machen.', 'Löschen', function () {
          ['cr-trainer-highscores', 'cr-reflexion', 'cr-settings', 'fallFilter'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
          settings = { modus: 'lernen', modell: 'abedl', filter: 'alle' }; toast('Lernstand gelöscht'); renderLibrary();
        });
      };
    });
}
$('#btn-settings').addEventListener('click', renderSettings);

/* ============================================================
   DATEN-KONSISTENZ (macht stille Fehler laut)
   ============================================================ */
(function validate() {
  FAELLE.forEach(function (f) {
    (f.evaluation || []).forEach(function (ev, k) {
      ['zielErreicht', 'massnahme', 'begruendung'].forEach(function (key) {
        var q = ev.fragen && ev.fragen[key]; if (!q) return;
        var ids = q.optionen.map(function (o) { return typeof o === 'string' ? o : o.id; });
        if (ids.indexOf(q.correct) === -1) console.error('[Falldaten] ' + f.id + ' evaluation[' + k + '].' + key + ': correct nicht in optionen');
        ids.forEach(function (id) { if (!(id in q.feedback)) console.error('[Falldaten] ' + f.id + ' evaluation[' + k + '].' + key + ': feedback fehlt für ' + id); });
      });
    });
  });
})();

/* ============================================================
   START
   ============================================================ */
(function init() {
  var m = (location.hash || '').match(/^#fall-([a-z0-9-]+)$/);
  var f = m ? FAELLE.filter(function (x) { return x.id === m[1]; })[0] : null;
  if (f) startCase(f); else renderLibrary();
  window.addEventListener('hashchange', function () {
    var m2 = (location.hash || '').match(/^#fall-([a-z0-9-]+)$/);
    if (!m2 && view === 'case') return;
    var f2 = m2 ? FAELLE.filter(function (x) { return x.id === m2[1]; })[0] : null;
    if (f2 && (!S || S.fall !== f2)) startCase(f2);
  });
})();
})();

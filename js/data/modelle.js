/* ============================================================
   Pflegemodelle für das Clustern (Schritt 3)
   ------------------------------------------------------------
   Die Falldaten benennen Cluster nach den ATL (Juchli).
   Über diese Tabellen werden die Namen bei Bedarf in die
   AEDL (Krohwinkel 1993) oder ABEDL (Krohwinkel 2007)
   übersetzt – Daten bleiben unverändert.
   ============================================================ */
window.MODELLE = {
  atl: {
    key: 'atl',
    kurz: 'ATL',
    lang: 'Aktivitäten des täglichen Lebens (Juchli)',
    autor: 'Juchli',
    // vollständige Liste (für Distraktor-Cluster)
    bereiche: [
      'Ruhen und schlafen', 'Sich bewegen', 'Sich waschen und kleiden', 'Essen und trinken',
      'Ausscheiden', 'Körpertemperatur regulieren', 'Atmen', 'Für Sicherheit sorgen',
      'Raum und Zeit gestalten, arbeiten und spielen', 'Kommunizieren',
      'Kind, Frau, Mann sein', 'Sinn finden'
    ],
    icons: {
      'Ruhen und schlafen': 'moon', 'Sich bewegen': 'walk', 'Sich waschen und kleiden': 'drop',
      'Essen und trinken': 'food', 'Ausscheiden': 'toilet', 'Körpertemperatur regulieren': 'thermo',
      'Atmen': 'lungs', 'Für Sicherheit sorgen': 'shield', 'Raum und Zeit gestalten, arbeiten und spielen': 'clock',
      'Kommunizieren': 'chat', 'Kind, Frau, Mann sein': 'person', 'Sinn finden': 'spark'
    }
  },
  aedl: {
    key: 'aedl',
    kurz: 'AEDL',
    lang: 'Aktivitäten und existenzielle Erfahrungen des Lebens (Krohwinkel, 1993)',
    autor: 'Krohwinkel',
    bereiche: [
      'Kommunizieren', 'Sich bewegen', 'Vitale Funktionen des Lebens aufrechterhalten', 'Sich pflegen',
      'Essen und trinken', 'Ausscheiden', 'Sich kleiden', 'Ruhen und schlafen',
      'Sich beschäftigen', 'Sich als Mann oder Frau fühlen und verhalten',
      'Für eine sichere Umgebung sorgen', 'Soziale Bereiche des Lebens sichern',
      'Mit existenziellen Erfahrungen des Lebens umgehen'
    ],
    icons: {
      'Kommunizieren': 'chat', 'Sich bewegen': 'walk', 'Vitale Funktionen des Lebens aufrechterhalten': 'lungs',
      'Sich pflegen': 'drop', 'Essen und trinken': 'food', 'Ausscheiden': 'toilet', 'Sich kleiden': 'shirt',
      'Ruhen und schlafen': 'moon', 'Sich beschäftigen': 'clock',
      'Sich als Mann oder Frau fühlen und verhalten': 'person', 'Für eine sichere Umgebung sorgen': 'shield',
      'Soziale Bereiche des Lebens sichern': 'people', 'Mit existenziellen Erfahrungen des Lebens umgehen': 'spark'
    },
    vonATL: {
      'Atmen': 'Vitale Funktionen des Lebens aufrechterhalten',
      'Körpertemperatur regulieren': 'Vitale Funktionen des Lebens aufrechterhalten',
      'Atmen / Körpertemperatur regulieren': 'Vitale Funktionen des Lebens aufrechterhalten',
      'Essen und trinken': 'Essen und trinken',
      'Für Sicherheit sorgen': 'Für eine sichere Umgebung sorgen',
      'Kommunizieren': 'Kommunizieren',
      'Existenzielles Erleben': 'Mit existenziellen Erfahrungen des Lebens umgehen',
      'Soziale Teilhabe': 'Soziale Bereiche des Lebens sichern',
      'Raum und Zeit gestalten, arbeiten und spielen': 'Sich beschäftigen',
      'Selbstfürsorge': 'Sich pflegen',
      'Ruhen und schlafen': 'Ruhen und schlafen',
      'Sich bewegen': 'Sich bewegen',
      'Sich waschen und kleiden': 'Sich pflegen / Sich kleiden',
      'Ausscheiden': 'Ausscheiden',
      'Schmerz': 'Schmerz',
      'Sinn finden': 'Mit existenziellen Erfahrungen des Lebens umgehen',
      'Kind, Frau, Mann sein': 'Sich als Mann oder Frau fühlen und verhalten'
    }
  },
  abedl: {
    key: 'abedl',
    kurz: 'ABEDL',
    lang: 'Aktivitäten, Beziehungen und existenzielle Erfahrungen des Lebens (Krohwinkel)',
    autor: 'Krohwinkel',
    bereiche: [
      'Kommunizieren', 'Sich bewegen', 'Vitale Funktionen aufrechterhalten', 'Sich pflegen',
      'Essen und trinken', 'Ausscheiden', 'Sich kleiden', 'Ruhen, schlafen und sich entspannen',
      'Sich beschäftigen, lernen, sich entwickeln', 'Die eigene Sexualität leben',
      'Für eine sichere und fördernde Umgebung sorgen', 'Soziale Kontakte und Beziehungen sichern',
      'Mit existenziellen Erfahrungen umgehen'
    ],
    icons: {
      'Kommunizieren': 'chat', 'Sich bewegen': 'walk', 'Vitale Funktionen aufrechterhalten': 'lungs',
      'Sich pflegen': 'drop', 'Essen und trinken': 'food', 'Ausscheiden': 'toilet', 'Sich kleiden': 'shirt',
      'Ruhen, schlafen und sich entspannen': 'moon', 'Sich beschäftigen, lernen, sich entwickeln': 'clock',
      'Die eigene Sexualität leben': 'person', 'Für eine sichere und fördernde Umgebung sorgen': 'shield',
      'Soziale Kontakte und Beziehungen sichern': 'people', 'Mit existenziellen Erfahrungen umgehen': 'spark'
    },
    // Übersetzung ATL-Teilbegriff → ABEDL
    vonATL: {
      'Atmen': 'Vitale Funktionen aufrechterhalten',
      'Körpertemperatur regulieren': 'Vitale Funktionen aufrechterhalten',
      'Atmen / Körpertemperatur regulieren': 'Vitale Funktionen aufrechterhalten',
      'Essen und trinken': 'Essen und trinken',
      'Für Sicherheit sorgen': 'Für eine sichere und fördernde Umgebung sorgen',
      'Kommunizieren': 'Kommunizieren',
      'Existenzielles Erleben': 'Mit existenziellen Erfahrungen umgehen',
      'Soziale Teilhabe': 'Soziale Kontakte und Beziehungen sichern',
      'Raum und Zeit gestalten, arbeiten und spielen': 'Sich beschäftigen, lernen, sich entwickeln',
      'Selbstfürsorge': 'Sich pflegen',
      'Ruhen und schlafen': 'Ruhen, schlafen und sich entspannen',
      'Sich bewegen': 'Sich bewegen',
      'Sich waschen und kleiden': 'Sich pflegen / Sich kleiden',
      'Ausscheiden': 'Ausscheiden',
      'Schmerz': 'Schmerz',
      'Sinn finden': 'Mit existenziellen Erfahrungen umgehen',
      'Kind, Frau, Mann sein': 'Die eigene Sexualität leben'
    }
  }
};

/**
 * Zerlegt einen Cluster-Namen aus den Falldaten
 * ("ATL: Kommunizieren / Für Sicherheit sorgen (Dekubitusrisiko)")
 * in Teile und Zusatz und gibt den Namen im gewünschten Modell zurück.
 */
window.clusterLabel = function (rawName, modelKey) {
  var name = String(rawName || '').replace(/^ATL:\s*/, '');
  var zusatz = '';
  var m = name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  if (m) { name = m[1]; zusatz = m[2]; }
  var teile = name.split(/\s*\/\s*/);
  var model = window.MODELLE[modelKey] || window.MODELLE.atl;
  var out;
  if (model.vonATL) {
    var seen = {};
    out = teile.map(function (t) { return model.vonATL[t] || t; })
               .filter(function (t) { if (seen[t]) return false; seen[t] = true; return true; });
  } else {
    out = teile;
  }
  return { kurz: model.kurz, teile: out, zusatz: zusatz, text: out.join(' / ') + (zusatz ? ' (' + zusatz + ')' : '') };
};

/** Icon-Schlüssel für den ersten Teilbereich eines Clusters */
window.clusterIcon = function (rawName, modelKey) {
  var lab = window.clusterLabel(rawName, modelKey);
  var model = window.MODELLE[modelKey] || window.MODELLE.atl;
  for (var i = 0; i < lab.teile.length; i++) {
    var t = lab.teile[i].split(' / ')[0];
    if (model.icons[t]) return model.icons[t];
  }
  if (/Schmerz/.test(lab.text)) return 'pain';
  return 'dot';
};

/** Liefert 1–2 Bereiche des Modells, die im Fall NICHT vorkommen (Distraktor-Cluster). */
window.distraktorBereiche = function (fall, modelKey, anzahl) {
  var model = window.MODELLE[modelKey] || window.MODELLE.atl;
  var benutzt = {};
  fall.clusters.forEach(function (c) {
    window.clusterLabel(c.name, modelKey).teile.forEach(function (t) {
      t.split(' / ').forEach(function (x) { benutzt[x] = true; });
    });
  });
  // deterministisch pro Fall: Startindex aus der Fall-ID ableiten
  var seed = 0; String(fall.id || fall.titel).split('').forEach(function (ch) { seed = (seed * 31 + ch.charCodeAt(0)) % 9973; });
  var kandidaten = model.bereiche.filter(function (b) {
    return !benutzt[b] && b !== 'Kind, Frau, Mann sein' && b !== 'Die eigene Sexualität leben' && b !== 'Sich als Mann oder Frau fühlen und verhalten';
  });
  var out = [];
  for (var i = 0; i < kandidaten.length && out.length < (anzahl || 1); i++) {
    out.push(kandidaten[(seed + i * 5) % kandidaten.length]);
    kandidaten = kandidaten.filter(function (b) { return out.indexOf(b) === -1; });
  }
  return out;
};

/* ============================================================
   Clinical-Reasoning-Trainer – Falldaten
   ------------------------------------------------------------
   Inhalte: CC BY-SA 4.0 (siehe LICENSE-CONTENT.md)
   Jede Fallvariable (fall1 … fall12) ist ein vollständiger Fall:
   id, titel, setting, schwierigkeit, text, cues, clusters, pes,
   smartZiele, sechsW, evaluation.  Am Ende: window.FAELLE.
   ============================================================ */
const fall1 = {
  id: "kara-pneumonie",
  titel: "Frau Yıldız Kara, 78 Jahre",
  setting: "Akutpflege / Innere Medizin",
  schwierigkeit: "leicht",
  text: `Frau Yıldız Kara (78 Jahre) wurde vor drei Tagen wegen einer Pneumonie stationär aufgenommen. Sie erhält intravenöse Antibiotikatherapie und Sauerstoff über eine Nasenbrille (2 l/min). Vor der Erkrankung lebte sie selbstständig in ihrer Wohnung. Ihr Ehemann ist vor einem Jahr verstorben.

Bei der Übernahme berichtet die Kollegin aus dem Nachtdienst: Frau Kara habe in der Nacht kaum geschlafen und mehrfach nach dem Pflegepersonal geklingelt. Sie habe zweimal die Bettdecke durchgeschwitzt. Am Morgen wirkt sie müde und lustlos, lehnt das Frühstück ab und sagt: 'Ich habe einfach keinen Hunger.' Auf die Frage nach ihrem Befinden antwortet sie: 'Es geht schon, ich will niemandem zur Last fallen.'

Bei der Ganzkörperpflege fällt auf: Die Haut am Steißbein (Sakrum) zeigt eine nicht-wegdrückbare Rötung (ca. 3 x 4 cm) – das Gewebe lässt sich nicht weißdrücken, was auf einen beginnenden Druckschaden hindeutet. Frau Kara sagt, sie habe in der Nacht kaum die Position gewechselt, weil ihr alles wehtue. Der BMI liegt laut Akte bei 19,2. Die letzte dokumentierte Trinkmenge in 24 Stunden beträgt 650 ml. Zum Stuhlgang sagt sie: 'Ich war seit vier Tagen nicht mehr auf der Toilette.' Die Vitalzeichen: RR 105/60 mmHg, Puls 92/min, Temperatur 38,4 °C, Sauerstoffsättigung (SpO2) 93 % unter O2.

Im Gespräch erzählt sie, dass ihre Tochter in München lebt und nur selten zu Besuch kommt. Sie fragt leise: 'Meinen Sie, ich komme hier wieder raus?'`,

  // Alle extrahierbaren Informationsfragmente
  cues: [
    { id: "c1",  text: "78 Jahre alt",                                    relevant: true,  cluster: "sich-bewegen",
      grund: "Hohes Alter ist ein eigenständiger Risikofaktor (z.B. Dekubitus, Sturz, Mangelernährung) und beeinflusst die Pflegeplanung.",
      clusterGrund: "Hohes Alter beeinträchtigt die Mobilität direkt: dünnere Haut, reduzierte Muskelkraft, eingeschränkte Bewegungsfähigkeit – gehört zur ATL Sich bewegen." },
    { id: "c2",  text: "Pneumonie, stationär seit 3 Tagen",               relevant: true,  cluster: "atmen-temperatur",
      grund: "Die Grunderkrankung erklärt die aktuelle Situation (Immobilität, Fieber, reduzierter AZ) und ist Ausgangspunkt der Pflegeplanung.",
      clusterGrund: "Die Pneumonie betrifft primär das Atmen und die Temperaturregulation – beides zentrale ATLs, die hier beeinträchtigt sind." },
    { id: "c3",  text: "Antibiotikatherapie i.v.",                         relevant: false, cluster: null,
      grund: "Ärztliche Anordnung. Für die Pflegeplanung relevant wäre erst die Beobachtung von Nebenwirkungen oder der Zugang selbst – nicht die Verordnung an sich.",
      clusterGrund: "" },
    { id: "c4",  text: "Kaum geschlafen, mehrfach geklingelt",            relevant: true,  cluster: "psycho-sicherheit",
      grund: "Schlafstörung und häufiges Klingeln deuten auf Unruhe, Angst oder Unbehagen hin – pflegerisch relevant für Schlafförderung und psychische Betreuung.",
      clusterGrund: "Schlaflosigkeit und häufiges Klingeln deuten auf Angst und Unsicherheit hin – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c5",  text: "Nachtschweiß (Bettdecke zweimal durchgeschwitzt)",relevant: true,  cluster: "atmen-temperatur",
      grund: "Nachtschweiß ist ein Symptom der Infektion/des Fiebers und erfordert pflegerische Maßnahmen (Wäschewechsel, Flüssigkeitsbilanz, Hautbeobachtung).",
      clusterGrund: "Nachtschweiß ist ein Zeichen der gestörten Temperaturregulation bei Pneumonie – ATL Atmen / Körpertemperatur regulieren." },
    { id: "c6",  text: "Lehnt Frühstück ab: keinen Hunger",               relevant: true,  cluster: "essen-trinken",
      grund: "Nahrungsverweigerung bei bereits niedrigem BMI ist ein wichtiger Hinweis auf ein Ernährungsdefizit – pflegerisch steuerbar durch Essensangebote, Wunschkost etc.",
      clusterGrund: "Nahrungsverweigerung betrifft direkt die ATL Essen und Trinken." },
    { id: "c7",  text: "Aussage: Will niemandem zur Last fallen",          relevant: true,  cluster: "psycho-sicherheit",
      grund: "Diese Aussage zeigt, dass die Patientin ihre eigenen Bedürfnisse zurückstellt. Das ist pflegerisch relevant: Sie meldet sich möglicherweise nicht, wenn sie Hilfe braucht.",
      clusterGrund: "Diese Aussage zeigt Angst und Hilflosigkeit – betrifft die ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c8",  text: "Nicht-wegdrückbare Rötung Sakrum (3 x 4 cm)",     relevant: true,  cluster: "sich-bewegen",
      grund: "Klassisches Zeichen eines Dekubitus Kategorie 1 – direkt beobachtbar und Ausgangspunkt für Dekubitusprophylaxe/-behandlung.",
      clusterGrund: "Die Rötung am Sakrum ist direkte Folge der eingeschränkten Bewegungsfähigkeit – ATL Sich bewegen." },
    { id: "c9",  text: "Kaum Positionswechsel in der Nacht",              relevant: true,  cluster: "sich-bewegen",
      grund: "Fehlende Eigenmobilisation ist die zentrale Ursache für die Druckschädigung. Pflegerisch steuerbar durch Lagerungsplan und Mobilisationsförderung.",
      clusterGrund: "Fehlende Positionswechsel sind ein klares Zeichen für die beeinträchtigte ATL Sich bewegen." },
    { id: "c10", text: "BMI 19,2",                                        relevant: true,  cluster: "essen-trinken",
      grund: "Ein BMI unter 20 gilt als Indikator für Mangelernährung – für Menschen über 65 liegt die Risikogrenze laut I care sogar schon bei einem BMI unter 24. Mangelernährung erhöht gleichzeitig das Dekubitusrisiko.",
      clusterGrund: "Der niedrige BMI zeigt ein Ernährungsdefizit – ATL Essen und Trinken (auch wenn er als Risikofaktor die Bewegung beeinflusst)." },
    { id: "c11", text: "Trinkmenge 650 ml / 24 h",                        relevant: true,  cluster: "essen-trinken",
      grund: "Deutlich unter der empfohlenen Menge (ca. 1500 ml/Tag). Pflegerisch relevant: Trinkplan erstellen, Flüssigkeitsbilanzierung, Infusionsbedarf einschätzen.",
      clusterGrund: "Zu geringe Flüssigkeitszufuhr gehört zur ATL Essen und Trinken und beeinflusst Hautturgor, Obstipation und Allgemeinzustand." },
    { id: "c12", text: "Obstipation seit 4 Tagen",                        relevant: true,  cluster: "essen-trinken",
      grund: "Kann mit Immobilität, Flüssigkeitsmangel und reduzierter Nahrungsaufnahme zusammenhängen. Pflegerisch relevant für Ausscheidungsförderung.",
      clusterGrund: "Obstipation ist Folge der geringen Nahrungs- und Flüssigkeitsaufnahme – ATL Essen und Trinken." },
    { id: "c13", text: "RR 105/60, Puls 92, Temp. 38,4 Grad, SpO2 93 %", relevant: true,  cluster: "atmen-temperatur",
      grund: "Abweichende Vitalzeichen (RR niedrig-normal – Hypotonie erst < 100/60 mmHg; Puls 92/min im oberen Normbereich – Tachykardie erst > 100/min; Fieber; grenzwertige SpO2 trotz O2) zeigen den aktuellen Gesundheitszustand und erfordern engmaschige Überwachung.",
      clusterGrund: "Die Vitalzeichen spiegeln die beeinträchtigte Atmung und Temperaturregulation wider – ATL Atmen / Körpertemperatur regulieren." },
    { id: "c14", text: "Ehemann vor einem Jahr verstorben",               relevant: true,  cluster: "psycho-sicherheit",
      grund: "Trauer und fehlende häusliche Unterstützung beeinflussen das psychische Befinden und die Entlassungsplanung.",
      clusterGrund: "Trauer und Verlust beeinflussen das Sicherheitserleben und die Kommunikationsfähigkeit – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c15", text: "Tochter lebt in München, kommt selten",           relevant: true,  cluster: "psycho-sicherheit",
      grund: "Wenig soziale Unterstützung im Alltag – relevant für psychische Situation und Entlassungsmanagement.",
      clusterGrund: "Fehlende Bezugspersonen beeinträchtigen Kommunikation und Sicherheitserleben – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c16", text: "Fragt: Komme ich hier wieder raus?",              relevant: true,  cluster: "psycho-sicherheit",
      grund: "Ausdruck von Angst und Unsicherheit. Pflegerisch relevant: Gesprächsangebot, Sicherheit vermitteln, ggf. Seelsorge oder Sozialdienst einbinden.",
      clusterGrund: "Diese Frage drückt Angst und Unsicherheit aus – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c17", text: "O2-Gabe 2 l/min Nasenbrille",                    relevant: false, cluster: null,
      grund: "Ärztliche Anordnung. Pflegerisch relevant wäre die Beobachtung der Wirkung (SpO2-Verlauf, Dyspnoe), nicht die Verordnung selbst.",
      clusterGrund: "" },
    { id: "c18", text: "Lebte vorher selbstständig in eigener Wohnung",   relevant: true, cluster: "psycho-sicherheit",
      grund: "Wichtige Pflegeressource: Selbstständigkeit vor der Erkrankung zeigt Reaktivierungspotenzial und ist Anker für Pflegeziele (Erhalt der Selbstpflege, Entlassungsplanung). Außerdem erklärt es das aktuelle Hilflosigkeitserleben (Frage 'Komme ich hier wieder raus?') als Bruch mit der gewohnten Selbstkompetenz.",
      clusterGrund: "Selbstständigkeit ist Teil der psychosozialen Identität — der Verlust der gewohnten Kompetenz erklärt Ängste und Rückzugsverhalten. Gehört zur ATL Kommunizieren / Für Sicherheit sorgen." },
  ],

  // Cluster-Definitionen
  clusters: [
    {
      id: "sich-bewegen",
      name: "ATL: Sich bewegen",
      correctCues: ["c1", "c8", "c9"],
    },
    {
      id: "essen-trinken",
      name: "ATL: Essen und trinken",
      correctCues: ["c6", "c10", "c11", "c12"],
    },
    {
      id: "psycho-sicherheit",
      name: "ATL: Kommunizieren / Für Sicherheit sorgen",
      correctCues: ["c4", "c7", "c14", "c15", "c16", "c18"],
    },
    {
      id: "atmen-temperatur",
      name: "ATL: Atmen / Körpertemperatur regulieren",
      correctCues: ["c2", "c5", "c13"],
    },
  ],

  // PES pro Cluster
  pes: [
    {
      cluster: "sich-bewegen",
      clusterName: "Hautintegrität / Dekubitusrisiko",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Beeinträchtigte Hautintegrität (Dekubitus Kategorie 1 am Sakrum)", type: "P" },
        { id: "b1b", text: "Immobilität durch Schmerzen und Schwäche bei Pneumonie, hohes Alter, Mangelernährung (BMI 19,2)", type: "E" },
        { id: "b1c", text: "Nicht-wegdrückbare Rötung am Sakrum (3 x 4 cm), kein Positionswechsel nachts", type: "S" },
        { id: "b1e", text: "Kooperiert bei Lagerung, wenn erklärt; kann Schmerz verbal anzeigen", type: "R" },
        { id: "b1d", text: "Antibiotikatherapie seit 3 Tagen", type: "X" },
      ],
      explanation: "Die nicht-wegdrückbare Rötung am Sakrum ist ein Dekubitus Kategorie 1 – das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der eingeschränkten Mobilität durch die akute Erkrankung, kombiniert mit Risikofaktoren wie Alter und niedrigem BMI. Die <strong>Symptome</strong> (S) sind das, was du konkret beobachten kannst: die sichtbare Hautveränderung und die fehlende Eigenpositionierung. Die Antibiotikatherapie ist eine ärztliche Anordnung und kein Bestandteil der Pflegediagnose."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Flüssigkeit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Mangelernährung / unzureichende Flüssigkeitsaufnahme", type: "P" },
        { id: "b2b", text: "Appetitlosigkeit bei akuter Erkrankung, reduzierter Allgemeinzustand, fehlende Unterstützung bei der Mahlzeiteneinnahme", type: "E" },
        { id: "b2c", text: "BMI 19,2, Trinkmenge 650 ml/24h, Obstipation seit 4 Tagen, lehnt Frühstück ab", type: "S" },
        { id: "b2e", text: "Nimmt bei Anreichen kleine Mengen an; bevorzugt warme weiche Kost", type: "R" },
        { id: "b2d", text: "Tochter lebt weit entfernt", type: "X" },
      ],
      explanation: "Die Mangelernährung ist das <strong>Problem</strong> (P) – ein pflegerisch steuerbares Defizit. Die <strong>Ursachen</strong> (E) sind vielschichtig: Die akute Erkrankung drückt den Appetit, der reduzierte AZ erschwert selbstständiges Essen. Die <strong>Symptome</strong> (S) sind objektiv messbar: niedriger BMI, zu geringe Trinkmenge, Obstipation und Nahrungsverweigerung. Dass die Tochter weit weg lebt, gehört zur ATL Kommunizieren / Für Sicherheit sorgen, nicht zur Ernährungsdiagnose."
    },
    {
      cluster: "psycho-sicherheit",
      clusterName: "Psychisches Befinden / Sicherheit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Angst, Hoffnungslosigkeit und Hilflosigkeit bei sozialer Isolation", type: "P" },
        { id: "b3b", text: "Akute Hospitalisation, Trauer um den Ehemann, seltener Kontakt zur Tochter, fehlende soziale Einbettung", type: "E" },
        { id: "b3c", text: "Schlaflosigkeit, häufiges Klingeln, Aussagen 'Will niemandem zur Last fallen' und 'Komme ich hier wieder raus?'", type: "S" },
        { id: "b3e", text: "Spricht über Ängste auf Nachfrage; lebte vorher selbstständig (Reaktivierungspotenzial); Tochter als emotionale Stütze erreichbar", type: "R" },
        { id: "b3d", text: "Nachtschweiß mit Wäschewechsel", type: "X" },
      ],
      explanation: "Angst und soziale Isolation sind das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) ergeben ein Bild: fremde Umgebung, Trauer, fehlende Bezugspersonen und das Gefühl, anderen zur Last zu fallen. Die <strong>Symptome</strong> (S) äußern sich in Schlaflosigkeit, Unruhe und den Aussagen der Patientin, die Angst und Hoffnungslosigkeit ausdrücken. Der Nachtschweiß ist ein körperliches Symptom der Pneumonie/des Fiebers und gehört zur ATL Atmen / Körpertemperatur regulieren, nicht zur psychosozialen Diagnose."
    }
  ],

  // SMART-Ziele pro Cluster: je 3 Optionen, eine ist SMART-konform
  smartZiele: [
    {
      cluster: "sich-bewegen",
      clusterName: "Hautintegrität / Dekubitusrisiko",
      diagnose: "Beeinträchtigte Hautintegrität (Dekubitus Kategorie 1)",
      optionen: [
        {
          id: "sz1a",
          text: "Die Rötung am Sakrum ist innerhalb von 5 Tagen deutlich zurückgegangen. Frau Kara führt mit Unterstützung regelmäßig Mikrobewegungen im Bett durch und die Haut wird täglich kontrolliert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Deutlich zurückgegangen“ und „regelmäßig“ kann niemand prüfen: Wie viel kleiner? Wie oft? Ohne Zahl (z. B. Fläche, Häufigkeit) lässt sich am Tag 5 nicht entscheiden, ob das Ziel erreicht ist."
        },
        {
          id: "sz1b",
          text: "Die Rötung am Sakrum ist rückläufig (Fläche kleiner als 2x3 cm). Frau Kara führt mit Unterstützung mind. 3x täglich Mikrobewegungen im Bett durch; die Haut wird bei jedem Positionswechsel inspiziert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Spezifisch und messbar ist das Ziel, nur das „bis wann“ fehlt. Ohne Zeitpunkt gibt es keinen Termin für die Evaluation – und niemand merkt, wenn nichts passiert."
        },
        {
          id: "sz1c",
          text: "Die Rötung am Sakrum ist innerhalb von 5 Tagen rückläufig (Fläche kleiner als 2x3 cm). Frau Kara führt mit Unterstützung mind. 3x täglich Mikrobewegungen im Bett durch.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Rötung am Sakrum, Mikrobewegungen. <em>Messbar:</em> Fläche kleiner als 2x3 cm, 3x täglich. <em>Attraktiv:</em> Patientin wird einbezogen. <em>Realistisch:</em> Rückläufig (nicht 'geheilt') in 5 Tagen ist erreichbar. <em>Terminiert:</em> 5 Tage."
        }
      ]
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Flüssigkeit",
      diagnose: "Mangelernährung / unzureichende Flüssigkeitsaufnahme",
      optionen: [
        {
          id: "sz2a",
          text: "Frau Kara trinkt innerhalb von 3 Tagen ausreichend und nimmt die Mahlzeiten überwiegend zu sich, ggf. als Wunschkost oder Ergänzungsnahrung. Trinkmenge und Essverhalten werden im Pflegebericht beschrieben.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Ausreichend“ und „überwiegend“ sind Deutungssache. Im Trinkprotokoll steht eine Zahl – im Ziel sollte sie auch stehen (z. B. 1200 ml/24 h, 2 von 3 Mahlzeiten)."
        },
        {
          id: "sz2b",
          text: "Frau Kara trinkt innerhalb von 3 Tagen mind. 1200 ml/24h (dokumentiert im Trinkprotokoll). Sie nimmt mind. 2 von 3 Mahlzeiten zu sich, ggf. als Wunschkost oder Ergänzungsnahrung.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Trinkmenge und Mahlzeiten klar benannt. <em>Messbar:</em> 1200 ml, 2 von 3 Mahlzeiten, Trinkprotokoll als Instrument. <em>Attraktiv:</em> Wunschkost bietet Wahlmöglichkeit. <em>Realistisch:</em> 1200 ml ist eine Steigerung von 650 ml, aber erreichbar. <em>Terminiert:</em> 3 Tage."
        },
        {
          id: "sz2c",
          text: "Frau Kara trinkt innerhalb von 24 Stunden mind. 2000 ml/24h (dokumentiert im Trinkprotokoll) und nimmt alle 3 Mahlzeiten vollständig zu sich, sodass der BMI innerhalb einer Woche auf 22 steigt.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Alles ist konkret, messbar und terminiert – nur unerreichbar: Von 650 auf 2000 ml in einem Tag, volle Portionen bei Appetitlosigkeit und ein BMI-Sprung von 19 auf 22 in einer Woche. Unerreichbare Ziele entmutigen Patientin und Team."
        }
      ]
    },
    {
      cluster: "psycho-sicherheit",
      clusterName: "Psychisches Befinden / Soziale Situation",
      diagnose: "Angst und soziale Isolation",
      optionen: [
        {
          id: "sz3a",
          text: "Frau Kara fühlt sich innerhalb von 4 Tagen sicherer und weniger ängstlich. Sie nimmt Gesprächsangebote (Pflege, Seelsorge oder Sozialdienst) wahr, und die Nächte verlaufen ruhiger als bisher.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Sicherer“, „nimmt wahr“, „ruhiger“ – woran erkennst du das am Tag 4? Das richtige Ziel macht es prüfbar: Sie äußert es im Gespräch, mind. 2x pro Woche Teilnahme, Klingelkontakte reduziert."
        },
        {
          id: "sz3b",
          text: "Frau Kara äußert in Gesprächen, dass sie sich sicherer fühlt. Sie nimmt mind. 2x pro Woche an einem Gesprächsangebot teil (Pflege, Seelsorge oder Sozialdienst), und die nächtlichen Klingelkontakte sind auf max. 1 pro Nacht reduziert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Inhaltlich sogar sehr gut formuliert – aber ohne „innerhalb von … Tagen“ weiß niemand, wann evaluiert wird. Ein Ziel ohne Termin wird leicht mitgeschleppt."
        },
        {
          id: "sz3c",
          text: "Frau Kara äußert innerhalb von 4 Tagen in Gesprächen, dass sie sich sicherer fühlt. Sie nimmt mind. 2x pro Woche an einem Gesprächsangebot teil (Pflege, Seelsorge oder Sozialdienst). Die nächtlichen Klingelkontakte sind reduziert.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Sicherheitserleben, Gesprächsangebote, Klingelverhalten. <em>Messbar:</em> Häufigkeit der Gespräche, subjektive Äußerungen, Klingelfrequenz. <em>Attraktiv:</em> Beruecksichtigt die Wünsche der Patientin. <em>Realistisch:</em> 'Sicherer fuehlen' statt 'keine Angst mehr'. <em>Terminiert:</em> 4 Tage, 2x pro Woche."
        }
      ]
    }
  ],

  // 6-W Pflegemaßnahmen: Lückentext mit Dropdowns
  sechsW: [
    {
      cluster: "sich-bewegen",
      clusterName: "Hautintegrität / Dekubitusrisiko",
      ziel: "Rötung am Sakrum innerhalb von 5 Tagen rückläufig",
      // Satzteile: text oder { luecke: true, id, correct, optionen }
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson", optionen: ["Pflegefachperson", "Ärztin", "Reinigungskraft"] },
        { text: " lagert Frau Kara " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "nach individuellem Bewegungsplan, auch nachts", optionen: ["nach individuellem Bewegungsplan, auch nachts", "nur tagsüber, wenn Zeit ist", "nur bei Schmerzen"] },
        { text: " in " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "30-Grad-Schräg-/Mikrolagerung", optionen: ["30-Grad-Schräg-/Mikrolagerung", "Flache Rückenlage", "Sitzende Position"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "in Intervallen, die nach Hautinspektion angepasst werden", optionen: ["in Intervallen, die nach Hautinspektion angepasst werden", "einmal pro Schicht", "starr alle 2 Stunden, unabhängig vom Hautbefund"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Lagerungskissen und Handtuchrollen", optionen: ["mit Lagerungskissen und Handtuchrollen", "mit Eisbeuteln zur Kühlung", "ganz ohne Hilfsmittel"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "behutsam und mit Beobachtung der Hautreaktion", optionen: ["behutsam und mit Beobachtung der Hautreaktion", "zügig, ohne auf Schmerzäußerungen zu achten", "nur, wenn die Patientin von selbst danach fragt"] },
        { text: ". Hautinspektion bei jedem Lagerungswechsel mit Dokumentation." }
      ],
      feedbackDetail: "Die 6 W machen eine Maßnahme konkret und überprüfbar: <strong>Wer</strong> (Pflegefachperson – Delegation an Hilfskräfte möglich, aber Verantwortung bleibt), <strong>Wann</strong> (nach individuellem Bewegungsplan, auch nachts – gerade nachts fehlte bisher der Positionswechsel), <strong>Was</strong> (30-Grad-Lagerung – entlastet den Sakralbereich gezielt), <strong>Wie oft</strong> (in individuell festgelegten Intervallen – der Expertenstandard Dekubitusprophylaxe kennt kein starres 2-Stunden-Schema; das Intervall richtet sich nach Hautinspektion, Risiko und Verträglichkeit), <strong>Womit</strong> (Lagerungskissen und Handtuchrollen – ermöglichen eine stabile, druckentlastende Position), <strong>Wie</strong> (behutsam und mit Beobachtung der Hautreaktion – so werden Schmerzen und neue Druckstellen frühzeitig erkannt). Ziel der Maßnahme: Auflagedruck am Sakrum reduzieren und Durchblutung fördern."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Flüssigkeit",
      ziel: "Trinkmenge auf mind. 1200 ml/24h steigern",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (und Pflegehilfskräfte)", optionen: ["Pflegefachperson (und Pflegehilfskräfte)", "Ärztin", "Küche/Hauswirtschaft"] },
        { text: " bietet Frau Kara " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zu jeder Mahlzeit und zwischen den Mahlzeiten", optionen: ["zu jeder Mahlzeit und zwischen den Mahlzeiten", "nur zum Mittagessen", "einmal pro Schicht"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Getränke nach Wunsch in kleinen Mengen (150-200 ml) an", optionen: ["Getränke nach Wunsch in kleinen Mengen (150-200 ml) an", "ausschließlich Wasser an", "Infusionslösung i.v. an"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "stündlich Trinkangebote, 3× täglich Mahlzeitenunterstützung", optionen: ["stündlich Trinkangebote, 3× täglich Mahlzeitenunterstützung", "nur wenn die Patientin selbst fragt", "einmal pro Schicht"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Trinkprotokoll zur Mengenerfassung", optionen: ["mit dem Trinkprotokoll zur Mengenerfassung", "mit einer Magensonde", "ohne jede Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "einladend und ohne Druck, mit Wunschgetränken", optionen: ["einladend und ohne Druck, mit Wunschgetränken", "bestimmend, notfalls auch gegen den Willen der Patientin", "kommentarlos hinstellen und wieder gehen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson und Hilfskräfte – Trinken anbieten kann delegiert werden), <strong>Wann</strong> (zu jeder Mahlzeit und dazwischen), <strong>Was</strong> (Wunschgetränke in kleinen Mengen – grosse Mengen werden bei Appetitlosigkeit abgelehnt), <strong>Wie oft</strong> (stündlich Trinkangebote, 3× täglich Mahlzeitenunterstützung – nur zu Mahlzeiten reicht bei 650 ml/24h nicht aus), <strong>Womit</strong> (Trinkprotokoll – macht die Bilanz transparent und evaluierbar), <strong>Wie</strong> (einladend, ohne Druck – erhöht die Wahrscheinlichkeit, dass sie tatsächlich trinkt). Ziel der Maßnahme: Flüssigkeitsbilanz verbessern und Dehydration ausgleichen."
    },
    {
      cluster: "psycho-sicherheit",
      clusterName: "Psychisches Befinden / Soziale Situation",
      ziel: "Frau Kara fühlt sich sicherer und weniger isoliert",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft", optionen: ["Bezugspflegekraft", "Stationsärztin", "Reinigungspersonal"] },
        { text: " führt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich im Frühdienst", optionen: ["täglich im Frühdienst", "nur bei Bedarf", "einmal pro Woche"] },
        { text: " ein " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "strukturiertes Gespräch (ca. 10-15 Min.) zu Befinden, Ängsten und Wünschen", optionen: ["strukturiertes Gespräch (ca. 10-15 Min.) zu Befinden, Ängsten und Wünschen", "medizinisches Aufklärungsgespräch", "Beschäftigungsangebot (Rätsel, Fernsehen)"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1× täglich, immer zur gleichen Zeit", optionen: ["1× täglich, immer zur gleichen Zeit", "nur wenn die Patientin weint", "2× pro Woche"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im Patientenzimmer, in ruhiger Atmosphäre ohne Zeitdruck", optionen: ["im Patientenzimmer, in ruhiger Atmosphäre ohne Zeitdruck", "auf dem Stationsflur zwischen Tür und Angel", "im Untersuchungsraum mit medizinischem Gerät"] },
        { text: " durch, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "zugewandt und aktiv zuhörend", optionen: ["zugewandt und aktiv zuhörend", "beiläufig, während anderer Tätigkeiten", "mit vorgefertigten Standardantworten"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – Kontinuität ist für den Beziehungsaufbau entscheidend), <strong>Wann</strong> (täglich im Frühdienst – Routine gibt Sicherheit, 'nur bei Bedarf' wäre zu passiv bei einer Patientin, die sich nicht meldet), <strong>Was</strong> (strukturiertes Gespräch – gibt dem Kontakt einen Rahmen und ist mehr als Small Talk), <strong>Wie oft</strong> (1× täglich, immer zur gleichen Zeit – Regelmäßigkeit und Kontinuität sind essentiell für Vertrauensaufbau), <strong>Womit</strong> (ruhige Atmosphäre ohne Zeitdruck – Voraussetzung für ein vertrauensvolles Gespräch), <strong>Wie</strong> (zugewandt und aktiv zuhörend – so entsteht Vertrauen und das Gefühl, ernst genommen zu werden). Ziel der Maßnahme: der Aussage 'Will niemandem zur Last fallen' aktiv begegnen."
    }
  ],

  evaluation: [
    {
      cluster: "sich-bewegen", clusterName: "Hautintegrität / Dekubitusrisiko",
      ziel: "Rötung am Sakrum innerhalb von 5 Tagen rückläufig (< 2x3 cm), Mikrobewegungen 3x tgl.",
      verlauf: "Tag 4: Frau Kara wurde regelmäßig nach Bewegungsplan positioniert, das Intervall wurde nach Hautinspektion angepasst. Die Rötung am Sakrum hat sich auf ca. 2x2 cm verkleinert, ist aber weiterhin nicht-wegdrückbar. Sie führt mit Anleitung 2x täglich Mikrobewegungen durch, lehnt die dritte Einheit oft ab wegen Schmerzen.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Gute Richtung, aber noch nicht ganz: Die Fläche ist zwar kleiner geworden, aber Mikrobewegungen nur 2x statt 3x täglich. Prüfe jedes Teilziel einzeln.", "Teilweise erreicht": "Richtig! Rötung rückläufig (2x2 < 2x3 cm) – dieser Teil ist erreicht. Mikrobewegungen nur 2x statt 3x täglich – hier besteht noch Handlungsbedarf.", "Nicht erreicht": "Schau nochmal genau hin: Die Rötung ist von 3x4 auf 2x2 cm zurückgegangen – das ist ein messbarer Fortschritt, den du anerkennen darfst." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die Lagerung wirkt, aber Mikrobewegungen scheitern an Schmerzen. Einfach weitermachen reicht nicht – Schmerzmanagement vor Mobilisation nötig.", "Anpassen": "Richtig! Lagerung beibehalten, Mobilisation anpassen: z.B. Schmerzmedikation 30 Min. vorher, kürzere Einheiten, andere Bewegungsformen.", "Beenden": "Die Maßnahme wirkt – Rötung geht zurück! Beenden wäre kontraproduktiv." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Der Dekubitus ist geheilt, weitere Maßnahmen nicht nötig." },
            { id: "bg1b", text: "Druckentlastung wirkt, aber Eigenmobilisation muss ans Schmerzmanagement angepasst werden." },
            { id: "bg1c", text: "Lagerung hat keinen Effekt, eine andere Matratze muss bestellt werden." }
          ],
          feedback: { "bg1a": "Die Rötung ist kleiner, aber nicht weg – und weiterhin nicht-wegdrückbar (Kategorie 1). Nicht geheilt.", "bg1b": "Genau! Lagerung zeigt Wirkung, Schmerzmanagement ist der Schlüssel für die Mobilisation.", "bg1c": "Die Lagerung wirkt – die Rötung ist kleiner. Matratze kann ergänzen, ist aber nicht die Hauptbegründung." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Flüssigkeit",
      ziel: "Trinkmenge mind. 1200 ml/24h, mind. 2 von 3 Mahlzeiten",
      verlauf: "Tag 4: Laut Trinkprotokoll hat Frau Kara gestern 1050 ml getrunken – eine deutliche Steigerung von 650 ml. Sie nimmt morgens und mittags kleine Portionen zu sich, das Abendessen lehnt sie weiterhin ab. Wunschkost (Milchreis, Joghurt) wird angenommen. BMI-Kontrolle am Tag 7.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Die Richtung stimmt, aber noch nicht vollständig: 1050 ml liegt unter den angepeilten 1200 ml. 2 von 3 Mahlzeiten passt allerdings – prüfe jedes Teilziel einzeln.", "Teilweise erreicht": "Richtig! Trinkmenge steigt deutlich (650 auf 1050 ml), erreicht aber die 1200 ml noch nicht. 2 von 3 Mahlzeiten – Teilziel erreicht. Positive Tendenz!", "Nicht erreicht": "Nicht unterschätzen: 400 ml mehr Flüssigkeit und 2 Mahlzeiten – das sind echte Fortschritte, auch wenn das Endziel noch nicht erreicht ist." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die Richtung stimmt, aber 1050 ml reichen nicht. Anpassung nötig – z.B. abends Trinkritual einführen.", "Anpassen": "Richtig! Wunschkost und stündliches Anbieten wirken teilweise. Anpassung: abendliches Trinkritual, warme Getränke, Ergänzungsnahrung zum Abendessen.", "Beenden": "Die Trinkmenge liegt noch unter dem Ziel. Jetzt aufhoeren wäre zu früh." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Die Patientin trinkt genug, Trinkprotokoll kann beendet werden." },
            { id: "bg2b", text: "Flüssigkeitszufuhr verbessert sich, aber das Abendessen muss gezielt adressiert werden." },
            { id: "bg2c", text: "Die Patientin verweigert die Mitarbeit, Infusionstherapie muss eingeleitet werden." }
          ],
          feedback: { "bg2a": "1050 ml ist noch unter 1200 ml. Trinkprotokoll ist gerade jetzt wichtig.", "bg2b": "Genau! Tendenz positiv, Lücke liegt beim Abendessen. Gezielte Anpassung kann die letzten 150 ml erreichen.", "bg2c": "Keine Verweigerung – 400 ml mehr und 2 Mahlzeiten. Infusion nur bei deutlicher Verschlechterung." }
        }
      }
    },
    {
      cluster: "psycho-sicherheit", clusterName: "Psychisches Befinden / Soziale Situation",
      ziel: "Frau Kara fühlt sich sicherer, 2x/Woche Gesprächsangebot, Klingelkontakte reduziert",
      verlauf: "Tag 4: Die Bezugspflegekraft führt seit 3 Tagen täglich ein kurzes Gespräch. Frau Kara hat gestern erstmals von sich aus erzaehlt, dass sie Angst hat, allein zu Hause nicht zurechtzukommen. Sie klingelt nachts noch, aber seltener (2x statt 5x). Auf die Frage, ob sie sich sicherer fuehle: 'Ein bisschen schon, die Schwester hört mir wenigstens zu.' Seelsorge angeboten, aber bisher abgelehnt.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Gute Richtung, aber noch nicht ganz: 'Ein bisschen sicherer' und weniger Klingeln sind positive Zeichen. Aber externe Angebote werden noch abgelehnt – prüfe jedes Teilziel einzeln.", "Teilweise erreicht": "Richtig! Positive Zeichen: öffnet sich, klingelt seltener, fühlt sich etwas sicherer. Aber Sicherheitserleben noch fragil und externe Angebote werden abgelehnt.", "Nicht erreicht": "Genauer hinsehen: Sie erzählt von sich aus, klingelt weniger, benennt die Pflegekraft positiv – das sind wichtige Schritte im Vertrauensaufbau." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die täglichen Gespräche bauen Vertrauen auf. Routine ändern wäre kontraproduktiv. Ergaenzend Sozialdienst für Entlassungsplanung einbeziehen.", "Anpassen": "Die Maßnahme wirkt – Patientin öffnet sich, klingelt weniger. Anpassung erst bei Stagnation nötig. Aktuell: Vertrauen festigen.", "Beenden": "Die Patientin hat gerade angefangen sich zu oeffnen. Beenden würde den Vertrauensaufbau zerstören." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Die Patientin hat keine Angst mehr, weitere Gespräche nicht nötig." },
            { id: "bg3b", text: "Vertrauensverhältnis entwickelt sich positiv. Gespräche fortsetzen. Für Entlassungsplanung Sozialdienst einbinden." },
            { id: "bg3c", text: "Patientin lehnt Seelsorge ab, deshalb Gespräche intensivieren und Psychiater hinzuziehen." }
          ],
          feedback: { "bg3a": "Sie sagt 'ein bisschen' – nicht angstfrei. Die Zukunftssorge ist noch praesent.", "bg3b": "Genau! Vertrauensaufbau traegt Fruechte. Sozialdienst adressiert die konkrete Zukunftssorge.", "bg3c": "Ablehnung der Seelsorge ist ihr Recht. Bezugspflege funktioniert. Psychiater erst bei klinisch relevanten Störungen." }
        }
      }
    }
  ],
};

const fall2 = {
  id: "kowalski-depression",
  titel: "Herr Dariusz Kowalski, 54 Jahre",
  setting: "Psychiatrie / Geschützte Station",
  schwierigkeit: "mittel",
  text: `Herr Dariusz Kowalski (54 Jahre) wurde vor zwei Tagen über die psychiatrische Notaufnahme aufgenommen. Seine Ehefrau hatte die Polizei gerufen, nachdem er gesagt hatte, er sehe keinen Sinn mehr. Er ist Geschäftsführer eines mittelständischen Betriebs und seit drei Monaten krankgeschrieben. Diagnose: Schwere depressive Episode mit somatischem Syndrom (d.h. mit körperlichen Begleitsymptomen wie Schlafstörungen, Gewichtsverlust und Antriebslosigkeit).

Bei der Übernahme im Frühdienst berichtet die Nachtwache: Herr Kowalski sei gegen 4 Uhr aufgewacht und habe danach nicht mehr geschlafen. Er liege im Bett, reagiere kaum auf Ansprache, Blickkontakt werde vermieden. Das Abendessen und das Frühstück habe er nicht angerührt. Medikation: Mirtazapin 30 mg zur Nacht (gestern neu angesetzt), Lorazepam 1 mg bei Bedarf.

Bei der Kontaktaufnahme wirkt Herr Kowalski psychomotorisch verlangsamt (er bewegt sich, spricht und reagiert deutlich langsamer als üblich), die Mimik ist starr. Er trägt seit der Aufnahme dieselbe Kleidung, hat sich offensichtlich nicht gewaschen, Bartstoppeln. Auf die Frage, wie es ihm gehe, antwortet er nach langer Pause leise: 'Mir kann keiner helfen.' Laut Akte hat er in den letzten drei Monaten 8 kg Gewicht verloren (aktuell 72 kg bei 180 cm, BMI 22,2). Das Suizidscreening bei Aufnahme ergab: Akute Suizidalität verneint, aber passive Todeswünsche ('Es wäre besser, wenn ich nicht mehr da wäre').

Seine Ehefrau besucht ihn täglich und wirkt sichtlich belastet. Zwei Kinder: Sohn (19, studiert auswärts), Tochter (16, lebt zu Hause).`,

  cues: [
    { id: "c1",  text: "54 Jahre, männlich, Geschäftsführer",                relevant: false, cluster: null,
      grund: "Demographische Daten – liefern Kontext, sind aber nicht direkt pflegerisch steuerbar.",
      clusterGrund: "" },
    { id: "c2",  text: "Schwere depressive Episode mit somatischem Syndrom",  relevant: true,  cluster: "kommunizieren",
      grund: "Die psychiatrische Diagnose erklärt die aktuelle Symptomatik und ist Grundlage der Pflegeplanung.",
      clusterGrund: "Die Depression betrifft zentral die Kommunikationsfähigkeit und das Sicherheitserleben des Patienten." },
    { id: "c3",  text: "Mirtazapin 30 mg, Lorazepam 1 mg b.B.",              relevant: false, cluster: null,
      grund: "Ärztliche Anordnung. Pflegerisch relevant wäre die Beobachtung von Wirkung und Nebenwirkungen.",
      clusterGrund: "" },
    { id: "c4",  text: "Früherwachen gegen 4 Uhr, danach schlaflos",          relevant: true,  cluster: "schlafen",
      grund: "Früherwachen ist ein Leitsymptom der schweren Depression und beeinträchtigt die ATL Schlafen direkt.",
      clusterGrund: "Klassisches depressives Schlafmuster – betrifft die ATL Schlafen direkt." },
    { id: "c5",  text: "Psychomotorisch verlangsamt, starre Mimik",           relevant: true,  cluster: "kommunizieren",
      grund: "Verlangsamung und fehlende Mimik sind Zeichen der Depression, die Kommunikation und Antrieb beeinträchtigen.",
      clusterGrund: "Psychomotorische Hemmung erschwert Kommunikation und soziale Interaktion – ATL Kommunizieren." },
    { id: "c6",  text: "Vermeidet Blickkontakt, spricht kaum",                relevant: true,  cluster: "kommunizieren",
      grund: "Rückzugsverhalten und eingeschränkte verbale Kommunikation sind pflegerisch relevant.",
      clusterGrund: "Direkter Ausdruck der beeinträchtigten Kommunikationsfähigkeit – ATL Kommunizieren." },
    { id: "c7",  text: "Abendessen und Frühstück nicht angerührt",            relevant: true,  cluster: "essen-trinken",
      grund: "Nahrungsverweigerung bei bestehendem Gewichtsverlust erfordert pflegerische Intervention.",
      clusterGrund: "Nahrungsverweigerung betrifft direkt die ATL Essen und Trinken." },
    { id: "c8",  text: "8 kg Gewichtsverlust in 3 Monaten",                   relevant: true,  cluster: "essen-trinken",
      grund: "Erheblicher Gewichtsverlust ist ein Warnsignal und somatisches Merkmal der Depression.",
      clusterGrund: "Objektiver Marker für ein Ernährungsdefizit – ATL Essen und Trinken." },
    { id: "c9",  text: "BMI 22,2 (aktuell 72 kg bei 180 cm)",                 relevant: true,  cluster: "essen-trinken",
      grund: "Der BMI ist noch im Normbereich, aber die Dynamik (8 kg Verlust) zeigt ein Risiko.",
      clusterGrund: "Der BMI zeigt das aktuelle Ernährungsniveau – ATL Essen und Trinken." },
    { id: "c10", text: "Trägt seit Aufnahme dieselbe Kleidung, ungepflegt",    relevant: true,  cluster: "sich-waschen",
      grund: "Vernachlässigte Körperhygiene ist ein wichtiges Zeichen für den Antriebsverlust und pflegerisch steuerbar.",
      clusterGrund: "Direkte Beeinträchtigung der ATL Sich waschen und kleiden." },
    { id: "c11", text: "Hat sich offensichtlich nicht gewaschen, Bartstoppeln", relevant: true,  cluster: "sich-waschen",
      grund: "Weitere Zeichen der vernachlässigten Körperpflege – bestätigt den Unterstützungsbedarf.",
      clusterGrund: "Sichtbare Zeichen der beeinträchtigten ATL Sich waschen und kleiden." },
    { id: "c12", text: "Aussage: 'Mir kann keiner helfen'",                    relevant: true,  cluster: "kommunizieren",
      grund: "Ausdruck von Hoffnungslosigkeit – zentrales Symptom der Depression, pflegerisch hochrelevant.",
      clusterGrund: "Hoffnungslosigkeit beeinflusst die gesamte Kommunikation und das Sicherheitserleben." },
    { id: "c13", text: "Passive Todeswünsche bei Aufnahme",                    relevant: true,  cluster: "kommunizieren",
      grund: "Passive Suizidalität erfordert besondere pflegerische Aufmerksamkeit und Sicherheitsmaßnahmen.",
      clusterGrund: "Betrifft zentral die ATL Für Sicherheit sorgen / Kommunizieren – erfordert Beziehungsgestaltung." },
    { id: "c14", text: "Ehefrau besucht täglich, wirkt belastet",              relevant: true,  cluster: "kommunizieren",
      grund: "Die Belastung der Angehörigen ist pflegerelevant – Einbeziehung und Entlastungsangebote sind nötig.",
      clusterGrund: "Angehörigenarbeit gehört zur ATL Kommunizieren und beeinflusst das Unterstützungsnetz." },
    { id: "c15", text: "Seit 3 Monaten krankgeschrieben",                      relevant: false, cluster: null,
      grund: "Liefert Kontext zur Krankheitsdauer, ist aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c16", text: "Reagiert kaum auf Ansprache",                          relevant: true,  cluster: "kommunizieren",
      grund: "Eingeschränkte Reagibilität zeigt den Schweregrad der Depression und den Unterstützungsbedarf.",
      clusterGrund: "Schwer beeinträchtigte Kommunikationsfähigkeit – ATL Kommunizieren." },
    { id: "c17", text: "Polizei wurde von Ehefrau gerufen",                    relevant: false, cluster: null,
      grund: "Aufnahmeumstand – liefert Kontext, ist aber nicht pflegerisch steuerbar.",
      clusterGrund: "" },
    { id: "c18", text: "Zwei Kinder (16, 19 Jahre)",                           relevant: false, cluster: null,
      grund: "Familiäre Information – relevant für Sozialdienst, aber kein pflegerischer Cue.",
      clusterGrund: "" },
  ],

  clusters: [
    {
      id: "kommunizieren",
      name: "ATL: Kommunizieren / Für Sicherheit sorgen",
      correctCues: ["c2", "c5", "c6", "c12", "c13", "c14", "c16"],
    },
    {
      id: "essen-trinken",
      name: "ATL: Essen und trinken",
      correctCues: ["c7", "c8", "c9"],
    },
    {
      id: "sich-waschen",
      name: "ATL: Sich waschen und kleiden",
      correctCues: ["c10", "c11"],
    },
    {
      id: "schlafen",
      name: "ATL: Ruhen und schlafen",
      correctCues: ["c4"],
    },
  ],

  pes: [
    {
      cluster: "kommunizieren",
      clusterName: "Hoffnungslosigkeit / Sicherheit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Hoffnungslosigkeit und Antriebsverlust mit passiven Todeswünschen", type: "P" },
        { id: "b1b", text: "Schwere depressive Episode, Verlust der beruflichen Rolle, eingeschränkte Krankheitsbewältigung", type: "E" },
        { id: "b1c", text: "Psychomotorische Verlangsamung, vermeidet Blickkontakt, Aussage 'Mir kann keiner helfen', passive Todeswünsche", type: "S" },
        { id: "b1e", text: "Nimmt Kontaktangebote wahr und bleibt im Gespräch; äußert Todeswünsche offen (Gesprächszugang vorhanden); Ehefrau als tägliche Bezugsperson", type: "R" },
        { id: "b1d", text: "Mirtazapin 30 mg zur Nacht", type: "X" },
      ],
      explanation: "Hoffnungslosigkeit mit passiven Todeswünschen ist das <strong>Problem</strong> (P) – es erfordert pflegerische Sicherheitsmaßnahmen und Beziehungsgestaltung. Die <strong>Ursachen</strong> (E) liegen in der schweren Depression und dem Verlust der bisherigen Identität als Geschäftsführer. Die <strong>Symptome</strong> (S) sind beobachtbar: Verlangsamung, Rückzug und die Aussagen des Patienten. Die Medikation ist eine ärztliche Anordnung, kein Bestandteil der Pflegediagnose."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Gewichtsverlust",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Unzureichende Nahrungsaufnahme mit progredientem Gewichtsverlust", type: "P" },
        { id: "b2b", text: "Appetitlosigkeit bei schwerer Depression, Antriebsmangel, fehlendes Hungergefühl", type: "E" },
        { id: "b2c", text: "8 kg Gewichtsverlust in 3 Monaten, Abendessen und Frühstück abgelehnt, BMI 22,2 (fallend)", type: "S" },
        { id: "b2e", text: "Ist kognitiv klar, versteht Erklärungen; fragt aktiv nach; hat familiäre Unterstützung", type: "R" },
        { id: "b2d", text: "Seit 3 Monaten krankgeschrieben", type: "X" },
      ],
      explanation: "Die unzureichende Nahrungsaufnahme ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der Depression: Appetitlosigkeit ist ein somatisches Begleitsymptom. Die <strong>Symptome</strong> (S) sind messbar: Gewichtsverlust, abgelehnte Mahlzeiten, fallender BMI. Dass er seit 3 Monaten krankgeschrieben ist, liefert Kontext, ist aber kein Bestandteil der Pflegediagnose."
    },
    {
      cluster: "sich-waschen",
      clusterName: "Körperpflege / Selbstversorgung",
      prioritaet: "Potenzielles Problem",
      bausteine: [
        { id: "b3a", text: "Risiko für ein Selbstversorgungsdefizit bei Körperpflege und Kleidung", type: "P" },
        { id: "b3b", text: "Antriebsverlust und psychomotorische Hemmung bei schwerer Depression", type: "E" },
        { id: "b3c", text: "Hauseigene Risikoeinschätzung Selbstversorgung, Tag 2: 3 von 4 Risikofaktoren erfüllt (ausgeprägte Antriebslosigkeit, kein eigenständiger Kleiderwechsel seit 2 Tagen, keine Eigeninitiative bei der Körperpflege) = erhöhtes Risiko", type: "S" },
        { id: "b3e", text: "Motorische Hygienefähigkeit grundsätzlich erhalten; Ehefrau besucht täglich und kann motivieren; nimmt Aufforderungen wahr", type: "R" },
        { id: "b3d", text: "Hat zwei Kinder (16 und 19 Jahre)", type: "X" },
      ],
      explanation: "Ein Risiko für ein Selbstversorgungsdefizit bei der Körperpflege ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist der Antriebsverlust – Herr Kowalski kann sich nicht aufraffen, nicht dass er es nicht weiß. Bei potenziellen Problemen gibt es keine Symptome im eigentlichen Sinn, sondern eine <strong>Risikoeinschätzung</strong> (S) mit Datum und Einstufung – hier: 3 von 4 Risikofaktoren erfüllt, erhöhtes Risiko. Die <strong>Ressourcen</strong> (R) sind die erhaltene körperliche Fähigkeit zur Pflege und die unterstützende Ehefrau. Die Familienkonstellation der Kinder ist biografischer Kontext, nicht Teil der Pflegediagnose."
    }
  ],

  smartZiele: [
    {
      cluster: "kommunizieren",
      clusterName: "Hoffnungslosigkeit / Sicherheit",
      diagnose: "Hoffnungslosigkeit und Antriebsverlust mit passiven Todeswünschen",
      optionen: [
        {
          id: "sz1a",
          text: "Herr Kowalski nimmt innerhalb von 5 Tagen regelmäßig an Kontaktgesprächen teil und öffnet sich zunehmend gegenüber der Bezugspflegekraft. Seine Suizidalität wird im Blick behalten und bei Veränderungen dokumentiert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Regelmäßig“, „zunehmend“, „im Blick behalten“ – das sind Absichten, keine prüfbaren Größen. Bei Suizidalität braucht es Verbindlichkeit: täglich 10 Minuten, tägliches standardisiertes Screening."
        },
        {
          id: "sz1b",
          text: "Herr Kowalski nimmt innerhalb von 5 Tagen täglich an einem kurzen Kontaktgespräch (10 Min.) teil und äußert sich auf Nachfrage zu seinem Befinden. Die Bezugspflegekraft führt täglich ein standardisiertes Suizidscreening durch.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Kontaktgespräch und Suizidscreening. <em>Messbar:</em> 10 Min. täglich, Screening dokumentiert. <em>Attraktiv:</em> Niedrigschwellig – es wird kein Therapieerfolg verlangt, nur Kontakt. <em>Realistisch:</em> Kurze Gespräche sind auch bei schwerer Depression möglich. <em>Terminiert:</em> 5 Tage."
        },
        {
          id: "sz1c",
          text: "Herr Kowalski nimmt innerhalb von 2 Tagen täglich an einem Gruppenangebot (60 Min.) teil, berichtet von sich aus über sein Befinden und äußert keine Todeswünsche mehr. Das Suizidscreening kann dann auf 1x wöchentlich reduziert werden.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Konkret, messbar, terminiert – aber bei schwerer Depression mit Antriebsverlust ist ein 60-minütiges Gruppenangebot nach 2 Tagen unerreichbar, und Todeswünsche verschwinden nicht auf Ansage. Das Screening zu reduzieren wäre zudem gefährlich."
        }
      ]
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Gewichtsverlust",
      diagnose: "Unzureichende Nahrungsaufnahme mit progredientem Gewichtsverlust",
      optionen: [
        {
          id: "sz2a",
          text: "Herr Kowalski isst innerhalb von 5 Tagen wieder etwas mehr als bisher (auch Teilportionen oder Wunschkost). Der Gewichtsverlauf wird beobachtet und im Pflegebericht beschrieben.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Etwas mehr“ und „beobachtet“ liefern keine Zahl. Das richtige Ziel sagt: mindestens eine Mahlzeit pro Tag, Gewichtskontrolle 2x wöchentlich – das lässt sich am Tag 5 eindeutig prüfen."
        },
        {
          id: "sz2b",
          text: "Herr Kowalski nimmt innerhalb von 5 Tagen mindestens eine Mahlzeit pro Tag zu sich (auch Teilportionen oder Wunschkost). Der Gewichtsverlust wird durch 2x wöchentliche Gewichtskontrolle dokumentiert.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Eine Mahlzeit, Gewichtskontrolle. <em>Messbar:</em> Mahlzeit ja/nein, Gewicht in kg. <em>Attraktiv:</em> Wunschkost und Teilportionen senken die Hürde. <em>Realistisch:</em> Eine Mahlzeit pro Tag ist bei schwerer Depression ein angemessenes Nahziel. <em>Terminiert:</em> 5 Tage, 2x wöchentlich."
        },
        {
          id: "sz2c",
          text: "Herr Kowalski nimmt innerhalb von 5 Tagen täglich drei vollständige Mahlzeiten zu sich (dokumentiert im Ernährungsprotokoll) und hat bis zum Ende der 2. Woche sein Ausgangsgewicht von vor der Erkrankung wieder erreicht.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert, ja – aber bei Appetitverlust durch die Depression sind drei volle Mahlzeiten nach 5 Tagen und 6 kg Gewichtszunahme in zwei Wochen nicht erreichbar. Kleine, erreichbare Schritte sind hier das Prinzip."
        }
      ]
    },
    {
      cluster: "sich-waschen",
      clusterName: "Körperpflege / Selbstversorgung",
      diagnose: "Risiko für ein Selbstversorgungsdefizit bei Körperpflege und Kleidung",
      optionen: [
        {
          id: "sz3a",
          text: "Herr Kowalski führt innerhalb von 4 Tagen täglich selbstständig eine vollständige Körperpflege durch (Duschen, Haare waschen, Rasur), wechselt täglich die Kleidung und benötigt dafür keine Erinnerung mehr.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Spezifisch, messbar, terminiert – aber „täglich, vollständig, selbstständig, ohne Erinnerung“ überspringt bei Antriebsverlust alle Zwischenschritte. Das richtige Ziel setzt tiefer an: jeden zweiten Tag Grundpflege, mit Anleitung."
        },
        {
          id: "sz3b",
          text: "Herr Kowalski führt mit Anleitung und Motivation mindestens jeden zweiten Tag eine Grundkörperpflege durch (Waschen, Zähne putzen) und wechselt dabei die Kleidung. Die Durchführung wird im Pflegebericht dokumentiert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Inhaltlich stimmt alles – aber ab wann soll das gelten, und wann wird evaluiert? „Innerhalb von 4 Tagen“ fehlt."
        },
        {
          id: "sz3c",
          text: "Herr Kowalski führt innerhalb von 4 Tagen mit Anleitung und Motivation mindestens jeden zweiten Tag eine Grundkörperpflege durch (Waschen, Zähne putzen) und wechselt die Kleidung.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Grundkörperpflege und Kleidungswechsel. <em>Messbar:</em> Jeden zweiten Tag, dokumentierbar. <em>Attraktiv:</em> 'Mit Anleitung und Motivation' – akzeptiert den Unterstützungsbedarf. <em>Realistisch:</em> Jeden zweiten Tag ist bei schwerer Antriebsstörung ein angemessener Einstieg. <em>Terminiert:</em> 4 Tage."
        }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "kommunizieren",
      clusterName: "Hoffnungslosigkeit / Sicherheit",
      ziel: "Tägliches Kontaktgespräch, Suizidscreening",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft", optionen: ["Bezugspflegekraft", "Stationsärztin", "Praktikantin"] },
        { text: " führt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich im Frühdienst", optionen: ["täglich im Frühdienst", "einmal pro Woche", "nur bei akuter Krise"] },
        { text: " ein " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "strukturiertes Kontaktgespräch (10-15 Min.) mit Suizidscreening", optionen: ["strukturiertes Kontaktgespräch (10-15 Min.) mit Suizidscreening", "ausführliches Therapiegespräch (60 Min.)", "kurzes Türgespräch im Vorbeigehen"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "nach Bedarf, mind. 4-stündlich evaluieren", optionen: ["nach Bedarf, mind. 4-stündlich evaluieren", "einmal täglich", "nur auf Anfrage"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "an einem ruhigen, ungestörten Ort (Zimmer oder Gesprächsraum)", optionen: ["an einem ruhigen, ungestörten Ort (Zimmer oder Gesprächsraum)", "auf dem Stationsflur", "im Gruppenraum mit anderen Patienten"] },
        { text: " durch, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "einfühlsam, direkt fragend und ohne Zeitdruck", optionen: ["einfühlsam, direkt fragend und ohne Zeitdruck", "beiläufig zwischen anderen Aufgaben", "mit geschlossenen Ja/Nein-Fragen im Vorbeigehen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – Beziehungskontinuität ist in der Psychiatrie zentral), <strong>Wann</strong> (täglich im Frühdienst – regelmäßiger Kontakt gibt Struktur und ermöglicht tägliche Einschätzung), <strong>Was</strong> (strukturiertes Kontaktgespräch mit Screening – nicht zu lang, aber gezielt und dokumentierbar), <strong>Wie oft</strong> (mind. 4-stündlich evaluieren – bei Suizidalität ist engmaschige Überwachung essentiell), <strong>Womit</strong> (ruhiger, ungestörter Ort – Voraussetzung für ein offenes Gespräch), <strong>Wie</strong> (einfühlsam und direkt fragend, ohne Zeitdruck – nur direktes Ansprechen erlaubt eine verlässliche Sicherheitseinschätzung). Ziel der Maßnahme: eine tragfähige Beziehung aufbauen und die Sicherheit des Patienten einschätzen."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Gewichtsverlust",
      ziel: "Mind. 1 Mahlzeit pro Tag, Gewichtskontrolle 2x wöchentlich",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson", optionen: ["Pflegefachperson", "Küchenpersonal", "Stationsärztin"] },
        { text: " bietet Herrn Kowalski " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zu jeder Mahlzeit und zwischendurch", optionen: ["zu jeder Mahlzeit und zwischendurch", "nur zum Mittagessen", "nur auf Nachfrage"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Wunschkost in kleinen Portionen und Zwischenmahlzeiten aktiv an", optionen: ["Wunschkost in kleinen Portionen und Zwischenmahlzeiten aktiv an", "ausschließlich Standardkost an", "Trinknahrung per Magensonde an"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1× täglich oder nach Anordnung", optionen: ["1× täglich oder nach Anordnung", "nur bei sichtbarer Durchnässung", "2× wöchentlich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Ernährungsprotokoll zur Verlaufskontrolle", optionen: ["mit dem Ernährungsprotokoll zur Verlaufskontrolle", "mit einer Magensonde", "ganz ohne Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "geduldig, ohne Druck und mit Anerkennung jedes kleinen Erfolgs", optionen: ["geduldig, ohne Druck und mit Anerkennung jedes kleinen Erfolgs", "bestimmend, bis der Teller leer ist", "kommentarlos hinstellen und wieder abholen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson – aktives Anbieten, nicht nur Tablett hinstellen), <strong>Wann</strong> (zu jeder Mahlzeit und zwischendurch – häufige kleine Angebote senken die Hürde), <strong>Was</strong> (Wunschkost in kleinen Portionen – Druck vermeiden, Wahlmöglichkeit geben), <strong>Wie oft</strong> (1× täglich oder nach ärztlicher Anordnung – regelmäßige Gewichtskontrollen überwachen den Erfolg), <strong>Womit</strong> (Ernährungsprotokoll – macht Verlauf sichtbar), <strong>Wie</strong> (geduldig, ohne Druck – erzwungenes Essen wäre bei Antriebslosigkeit kontraproduktiv). Ziel der Maßnahme: Gewichtsverlust stoppen und Nahrungsaufnahme schrittweise verbessern."
    },
    {
      cluster: "sich-waschen",
      clusterName: "Körperpflege / Selbstversorgung",
      ziel: "Jeden zweiten Tag Grundkörperpflege mit Anleitung",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft", optionen: ["Bezugspflegekraft", "Reinigungspersonal", "Mitpatient"] },
        { text: " motiviert und begleitet Herrn Kowalski " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "jeden Morgen nach dem Aufstehen", optionen: ["jeden Morgen nach dem Aufstehen", "nur auf ausdrücklichen Wunsch", "einmal pro Woche"] },
        { text: " bei der " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Grundkörperpflege (Waschen, Zähne putzen, frische Kleidung) am Waschbecken", optionen: ["Grundkörperpflege (Waschen, Zähne putzen, frische Kleidung) am Waschbecken", "vollständigen Ganzkörperpflege in der Badewanne", "Rasur und Haarstyling"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1× täglich im Frühdienst", optionen: ["1× täglich im Frühdienst", "nur bei Beschwerden", "2× pro Woche"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im eigenen Bad des Patientenzimmers", optionen: ["im eigenen Bad des Patientenzimmers", "im Gemeinschaftsbad auf dem Flur", "am Bett"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "motivierend, in kleinen Schritten und mit Anerkennung", optionen: ["motivierend, in kleinen Schritten und mit Anerkennung", "mit vollständiger Übernahme, ohne den Patienten selbst tun zu lassen", "auffordernd und ungeduldig, wenn es zu lange dauert"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – Vertrautheit senkt die Hemmschwelle), <strong>Wann</strong> (jeden Morgen nach dem Aufstehen – feste Routine gibt Struktur; der Umfang kann klein sein, der Zeitpunkt sollte verlässlich sein), <strong>Was</strong> (Grundkörperpflege am Waschbecken – niedrigschwellig, keine Überforderung), <strong>Wie oft</strong> (1× täglich im Frühdienst – Regelmäßigkeit hilft bei Antriebsstörungen), <strong>Womit</strong> (eigenes Bad – Intimsphäre gewahrt), <strong>Wie</strong> (motivierend, in kleinen Schritten, mit Anerkennung – Körperpflege ist ein Aktivierungsinstrument, keine Übernahme). Ziel der Maßnahme: Antrieb schrittweise fördern und Selbstwertgefühl stärken."
    }
  ],

  evaluation: [
    {
      cluster: "kommunizieren", clusterName: "Hoffnungslosigkeit / Sicherheit",
      ziel: "Tägliches Kontaktgespräch 10 Min., Suizidscreening, Patient äußert sich zu Befinden",
      verlauf: "Tag 5: Herr Kowalski nimmt seit 3 Tagen am täglichen Kontaktgespräch teil, wenn auch zunächst nur mit Ein-Wort-Antworten. Gestern sagte er erstmals einen ganzen Satz: 'Ich weiß nicht, ob das hier was bringt – aber schlimmer kann es nicht werden.' Die passiven Todeswünsche bestehen laut Screening weiter, aber er verneint aktive Suizidgedanken. Blickkontakt erfolgt kurzzeitig.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Gute Richtung, aber noch nicht vollständig: Das Gespräch findet statt – dieser Teil ist erreicht. Aber passive Todeswünsche bestehen weiter. Differenziere zwischen erreichtem und noch offenem Teilziel.", "Teilweise erreicht": "Richtig! Das Kontaktgespräch findet statt, er beginnt sich zu öffnen ('schlimmer kann es nicht werden' zeigt minimale Zukunftsorientierung). Aber die passiven Todeswünsche bestehen fort.", "Nicht erreicht": "Genauer hinsehen: Er nimmt am Gespräch teil und äußert sich – genau das war das Ziel. Die Aussage zeigt sogar einen Hauch von Ambivalenz, was bei passiven Todeswünschen ein wichtiges Zeichen ist." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Gespräche zeigen Wirkung – der Patient öffnet sich langsam. In der Psychiatrie braucht Beziehungsaufbau Zeit und Kontinuität. Jetzt ändern wäre kontraproduktiv.", "Anpassen": "Die Maßnahme wirkt – er spricht erstmals in ganzen Sätzen. Das ist genau der Prozess, den wir wollen. Anpassung erst, wenn Stagnation eintritt.", "Beenden": "Er hat gerade erst angefangen, sich zu öffnen. Die passiven Todeswünsche bestehen weiter – Beenden wäre fachlich nicht vertretbar." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Der Patient zeigt keine Suizidalität mehr, die Gespräche können reduziert werden." },
            { id: "bg1b", text: "Der Beziehungsaufbau zeigt erste Wirkung. Die Gespräche und das tägliche Screening werden fortgesetzt, um die Sicherheit zu gewährleisten und das Vertrauen weiter zu festigen." },
            { id: "bg1c", text: "Der Patient ist therapieresistent, eine Verlegung auf die Intensivstation muss geprüft werden." }
          ],
          feedback: { "bg1a": "Die passiven Todeswünsche bestehen weiter. Gespräche reduzieren wäre gefährlich.", "bg1b": "Genau! Erste positive Zeichen, aber der Prozess steht am Anfang. Kontinuität ist jetzt entscheidend.", "bg1c": "Von Therapieresistenz kann nach 5 Tagen keine Rede sein. Antidepressiva brauchen 2-4 Wochen Wirklatenz. Die Pflegemaßnahme zeigt bereits Wirkung." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Gewichtsverlust",
      ziel: "Mind. 1 Mahlzeit pro Tag, Gewichtskontrolle 2x wöchentlich",
      verlauf: "Tag 5: Herr Kowalski hat gestern zum ersten Mal eine halbe Portion Nudeln zum Mittagessen gegessen. Frühstück lehnt er weiterhin ab, nimmt aber auf Angebot einen Joghurt und Kaffee an. Gewichtskontrolle: 71,5 kg (Aufnahme 72 kg). Das Ernährungsprotokoll zeigt eine leicht steigende Tendenz bei der Kalorienzufuhr.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Gute Richtung, aber noch nicht ganz: Er isst wieder – das ist ein Fortschritt! Aber das Gewicht sinkt noch leicht. Prüfe alle Kriterien: Mahlzeit ja, Gewichtsstopp noch nicht.", "Teilweise erreicht": "Richtig! Er nimmt mindestens eine (Teil-)Mahlzeit zu sich und akzeptiert Zwischenmahlzeiten – positive Entwicklung. Aber der Gewichtsverlust ist noch nicht gestoppt (minus 0,5 kg).", "Nicht erreicht": "Nicht unterschätzen: Er isst wieder, die Tendenz steigt. Bei schwerer Depression ist das ein bedeutender Fortschritt – auch kleine Schritte zählen hier." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die Richtung stimmt, aber das Gewicht sinkt noch. Es lohnt sich, das Angebot auszubauen – z.B. Wunschkost gezielter erfragen, Zwischenmahlzeiten erweitern.", "Anpassen": "Richtig! Die Grundstrategie funktioniert (aktives Anbieten, Wunschkost). Anpassung: gezielt Wunschkost erfragen, energiereiche Zwischenmahlzeiten anbieten, Trinknahrung als Ergänzung.", "Beenden": "Das Gewicht sinkt noch – zu früh zum Beenden. Die Maßnahme zeigt erste Wirkung, muss aber optimiert werden." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Der Patient isst wieder, das Ernährungsprotokoll kann beendet werden." },
            { id: "bg2b", text: "Die Nahrungsaufnahme verbessert sich langsam. Das Angebot wird durch gezielte Wunschkost und energiereiche Zwischenmahlzeiten ergänzt." },
            { id: "bg2c", text: "Der Patient verweigert die Nahrung, eine Magensonde muss gelegt werden." }
          ],
          feedback: { "bg2a": "Das Gewicht sinkt noch – zu früh. Das Protokoll ist gerade jetzt wichtig, um den Trend zu überwachen.", "bg2b": "Genau! Die Tendenz stimmt, aber es braucht mehr. Wunschkost und energiereiche Ergänzungen können die Lücke schließen.", "bg2c": "Er isst eine halbe Portion und nimmt Joghurt an – das ist keine Nahrungsverweigerung. Eine Magensonde wäre hier nicht indiziert." }
        }
      }
    },
    {
      cluster: "sich-waschen", clusterName: "Körperpflege / Selbstversorgung",
      ziel: "Jeden 2. Tag Grundkörperpflege mit Anleitung",
      verlauf: "Tag 5: Herr Kowalski hat gestern nach Aufforderung und Begleitung durch die Bezugspflegekraft am Waschbecken Gesicht und Hände gewaschen und die Zähne geputzt. Frische Kleidung hat er mit Unterstützung angezogen. Heute Morgen lag er noch im Bett, sagte aber auf Nachfrage: 'Vielleicht gleich.' Die Rasur lehnt er bisher ab.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast geschafft, aber noch nicht stabil: Er hat gestern die Pflege durchgeführt – ein toller Schritt! Aber der Rhythmus 'jeden zweiten Tag' ist noch nicht etabliert.", "Teilweise erreicht": "Richtig! Er hat die Grundpflege mit Unterstützung einmal durchgeführt und zeigt heute zumindest Bereitschaft ('Vielleicht gleich'). Der Rhythmus ist noch nicht stabil, aber die Richtung stimmt.", "Nicht erreicht": "Genauer hinsehen: Er hat sich waschen lassen, Kleidung gewechselt und sagt 'Vielleicht gleich'. Für eine schwere Antriebsstörung ist das ein bedeutender Schritt – unterschätze das nicht." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Struktur (täglich, mit Begleitung) zeigt erste Erfolge. 'Vielleicht gleich' ist ein Zeichen von beginnendem Eigenantrieb. Jetzt die Routine festigen.", "Anpassen": "Die Maßnahme wirkt gerade erst – er hat sich zum ersten Mal gewaschen. Anpassung (z.B. tägliche Pflege) wäre jetzt Überforderung. Erst den Rhythmus stabilisieren.", "Beenden": "Er braucht weiterhin Anleitung und Motivation. Ohne die Begleitung würde er wahrscheinlich wieder aufhören." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Der Patient kann sich selbst versorgen, die Begleitung ist nicht mehr nötig." },
            { id: "bg3b", text: "Die begleitete Körperpflege funktioniert als Aktivierungsinstrument. Der Rhythmus wird beibehalten, um den Eigenantrieb schrittweise zu fördern." },
            { id: "bg3c", text: "Der Patient lehnt die Rasur ab, es muss ein Konfliktgespräch geführt werden." }
          ],
          feedback: { "bg3a": "Er brauchte Aufforderung und Begleitung – von Selbstversorgung kann noch keine Rede sein.", "bg3b": "Genau! Körperpflege als Aktivierung ist ein bewährtes Instrument in der psychiatrischen Pflege. Routine und Begleitung stärken den Antrieb schrittweise.", "bg3c": "Die Rasur ist optional und sein gutes Recht. Autonomie respektieren ist gerade in der Psychiatrie zentral – kein Grund für ein Konfliktgespräch." }
        }
      }
    }
  ],
};

const fall3 = {
  id: "haddad-neurodermitis",
  titel: "Amira Haddad, 11 Jahre",
  setting: "Pädiatrie / Kinderstation",
  schwierigkeit: "schwer",
  text: `Amira Haddad (11 Jahre) wurde vor vier Tagen mit einer diabetischen Ketoazidose (DKA) auf die Kinderintensivstation aufgenommen und gestern auf die Normalstation verlegt. Diagnose: Diabetes mellitus Typ 1, Erstmanifestation. Die Insulintherapie wird aktuell eingestellt (ICT mit Pen), die Blutzuckerwerte schwanken noch zwischen 80 und 280 mg/dl.

Bei der Übernahme im Frühdienst berichtet die Nachtwache: Amira habe wieder geweint und gefragt: 'Muss ich mir jetzt jeden Tag spritzen? Für immer?' Sie sei erst gegen Mitternacht eingeschlafen und um 5 Uhr wieder wach gewesen. Das Abendessen habe sie kaum angerührt, beim Frühstück nimmt sie nur ein halbes Brötchen ohne Belag. Sie sagt: 'Ich darf ja eh nichts mehr.' Gewicht: 34 kg bei 148 cm (BMI 15,5 – durch den Gewichtsverlust vor der Diagnose unter die 25. Perzentile abgerutscht).

Amira ist sonst eine aufgeweckte Fünftklässlerin, wirkt aber seit der Diagnose still und zurückgezogen. Sie liegt viel im Bett, hat die mitgebrachten Bücher und Spiele nicht angerührt. Das Blutzuckermessen lässt sie über sich ergehen, schaut dabei weg und verkrampft. Beim ersten Pen-Training mit der Diabetesberaterin hat sie sich geweigert, sich selbst zu spritzen.

Die Mutter ist alleinerziehend (Verkäuferin, Teilzeit) und übernachtet auf Station. Sie wirkt überfordert und fragt wiederholt: 'Wie soll das zu Hause funktionieren?' Ein älterer Bruder (14) ist zu Hause. Der Vater lebt getrennt und hat sich nicht gemeldet. Die Klassenlehrerin hat angerufen und fragt, wann Amira wiederkommt.`,

  cues: [
    { id: "c1",  text: "11 Jahre, Fünftklässlerin",                                    relevant: false, cluster: null,
      grund: "Demographische Daten liefern Kontext (Entwicklungsstand), sind aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c2",  text: "Diabetes mellitus Typ 1, Erstmanifestation",                    relevant: true,  cluster: "kommunizieren",
      grund: "Die Erstdiagnose einer chronischen Erkrankung bei einem Kind ist eine massive Belastung – Angst, Unsicherheit und Schulungsbedarf.",
      clusterGrund: "Die Diagnose löst Angst und Unsicherheit aus und erfordert umfassende Kommunikation – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c3",  text: "BZ-Werte schwanken zwischen 80 und 280 mg/dl",                  relevant: true,  cluster: "essen-trinken",
      grund: "Die instabilen Werte hängen mit der Ernährung zusammen und erfordern pflegerische Beobachtung und Edukation.",
      clusterGrund: "BZ-Schwankungen stehen in direktem Zusammenhang mit der Nahrungsaufnahme – ATL Essen und Trinken." },
    { id: "c4",  text: "ICT mit Pen wird eingestellt",                                  relevant: false, cluster: null,
      grund: "Ärztliche Therapieentscheidung. Pflegerisch relevant ist die Schulung, nicht die Verordnung selbst.",
      clusterGrund: "" },
    { id: "c5",  text: "Weint abends, fragt: 'Muss ich mir jeden Tag spritzen? Für immer?'", relevant: true, cluster: "kommunizieren",
      grund: "Ausdruck von Angst und Überforderung – zentral für die pflegerische Beziehungsgestaltung.",
      clusterGrund: "Angst und Zukunftssorgen betreffen direkt die ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c6",  text: "Erst gegen Mitternacht eingeschlafen, um 5 Uhr wach",           relevant: true,  cluster: "schlafen",
      grund: "Gestörter Schlaf bei einem Kind deutet auf emotionale Belastung hin und beeinträchtigt die Erholung.",
      clusterGrund: "Direkte Beeinträchtigung der ATL Ruhen und schlafen." },
    { id: "c7",  text: "Abendessen kaum angerührt, Frühstück nur halbes Brötchen",      relevant: true,  cluster: "essen-trinken",
      grund: "Unzureichende Nahrungsaufnahme bei einem wachsenden Kind mit Insulintherapie ist pflegerisch hochrelevant.",
      clusterGrund: "Betrifft direkt die ATL Essen und Trinken." },
    { id: "c8",  text: "Aussage: 'Ich darf ja eh nichts mehr'",                         relevant: true,  cluster: "essen-trinken",
      grund: "Fehlannahme über Diabetes und Ernährung – zeigt dringenden Edukationsbedarf.",
      clusterGrund: "Die Fehlannahme beeinflusst direkt das Essverhalten – ATL Essen und Trinken." },
    { id: "c9",  text: "BMI 15,5 (34 kg bei 148 cm), Gewichtsverlust vor Diagnose",     relevant: true,  cluster: "essen-trinken",
      grund: "Niedriger BMI und Gewichtsverlust zeigen Ernährungsdefizit – Wiederaufbau ist Pflegeziel.",
      clusterGrund: "Objektiver Marker für Ernährungsdefizit – ATL Essen und Trinken." },
    { id: "c10", text: "Liegt viel im Bett, Bücher und Spiele nicht angerührt",          relevant: true,  cluster: "raum-zeit",
      grund: "Rückzug und fehlende altersgemäße Aktivitäten zeigen die psychische Belastung und den Verlust von Tagesstruktur.",
      clusterGrund: "Fehlende Aktivität und Tagesstruktur betreffen die ATL Raum und Zeit gestalten." },
    { id: "c11", text: "Verkrampft beim BZ-Messen, schaut weg",                         relevant: true,  cluster: "kommunizieren",
      grund: "Die Abwehrhaltung zeigt Angst vor der Prozedur – erfordert einfühlsame Herangehensweise.",
      clusterGrund: "Angst vor Prozeduren betrifft das Sicherheitserleben – ATL Für Sicherheit sorgen." },
    { id: "c12", text: "Verweigert Selbstinjektion beim Pen-Training",                   relevant: true,  cluster: "kommunizieren",
      grund: "Die Verweigerung ist altersangemessen und zeigt, dass das Schulungstempo angepasst werden muss.",
      clusterGrund: "Verweigerung zeigt Angst und Überforderung – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c13", text: "Mutter alleinerziehend, übernachtet auf Station, wirkt überfordert", relevant: true, cluster: "kommunizieren",
      grund: "Die Belastung der Mutter ist pflegerelevant – Angehörigenarbeit und Entlastung sind zentral.",
      clusterGrund: "Angehörigenarbeit gehört zur ATL Kommunizieren." },
    { id: "c14", text: "Mutter fragt: 'Wie soll das zu Hause funktionieren?'",           relevant: true,  cluster: "kommunizieren",
      grund: "Die Frage zeigt Unsicherheit und Schulungsbedarf – betrifft die Entlassungsplanung.",
      clusterGrund: "Ausdruck von Unsicherheit und Hilfebedarf – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c15", text: "Bruder (14) zu Hause, Vater getrennt, meldet sich nicht",        relevant: false, cluster: null,
      grund: "Familiärer Kontext für Sozialdienst relevant, aber kein direkt pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c16", text: "Klassenlehrerin fragt nach Rückkehr",                            relevant: true,  cluster: "raum-zeit",
      grund: "Schulthema ist für eine 11-Jährige identitätsrelevant – Wiedereingliederung gehört zur Pflegeplanung.",
      clusterGrund: "Schule ist zentral für die Tagesstruktur und Normalität – ATL Raum und Zeit gestalten." },
    { id: "c17", text: "DKA-Behandlung auf Intensivstation (3 Tage)",                    relevant: false, cluster: null,
      grund: "Medizinische Vorgeschichte, abgeschlossene Akutbehandlung – kein aktuelles Pflegeproblem.",
      clusterGrund: "" },
    { id: "c18", text: "Still und zurückgezogen seit Diagnose",                           relevant: true,  cluster: "raum-zeit",
      grund: "Verhaltensänderung bei einem sonst aufgeweckten Kind zeigt die psychische Belastung und den Rückzug.",
      clusterGrund: "Rückzug aus gewohnten Aktivitäten – ATL Raum und Zeit gestalten." },
  ],

  clusters: [
    {
      id: "kommunizieren",
      name: "ATL: Kommunizieren / Für Sicherheit sorgen",
      correctCues: ["c2", "c5", "c11", "c12", "c13", "c14"],
    },
    {
      id: "essen-trinken",
      name: "ATL: Essen und trinken",
      correctCues: ["c3", "c7", "c8", "c9"],
    },
    {
      id: "raum-zeit",
      name: "ATL: Raum und Zeit gestalten, arbeiten und spielen",
      correctCues: ["c10", "c16", "c18"],
    },
    {
      id: "schlafen",
      name: "ATL: Ruhen und schlafen",
      correctCues: ["c6"],
    },
  ],

  pes: [
    {
      cluster: "kommunizieren",
      clusterName: "Angst / Krankheitsverarbeitung",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Angst und beeinträchtigte Krankheitsverarbeitung", type: "P" },
        { id: "b1b", text: "Erstdiagnose einer chronischen Erkrankung, altersbedingt eingeschränktes Krankheitsverständnis, Konfrontation mit lebenslanger Therapie", type: "E" },
        { id: "b1c", text: "Weint abends, fragt nach 'für immer spritzen', verweigert Selbstinjektion, verkrampft bei BZ-Messung, Mutter überfordert", type: "S" },
        { id: "b1e", text: "Mutter ist präsent und unterstützend, Amira ist sonst aufgeweckt und intelligent, kann komplexe Konzepte verstehen, hat Interesse an Schulunterricht", type: "R" },
        { id: "b1d", text: "Insulintherapie mit Pen (ICT)", type: "X" },
      ],
      explanation: "Angst und beeinträchtigte Krankheitsverarbeitung sind das <strong>Problem</strong> (P) – bei einem 11-jährigen Kind mit Erstdiagnose völlig nachvollziehbar. Die <strong>Ursachen</strong> (E) sind die plötzliche Konfrontation mit einer lebenslangen Erkrankung und die entwicklungsbedingt eingeschränkte Fähigkeit, das Ausmaß zu verarbeiten. Die <strong>Symptome</strong> (S) sind beobachtbar: Weinen, Verweigerung, Verkrampfen und die überlastete Mutter. Die Insulintherapie ist ärztliche Anordnung, nicht Bestandteil der Pflegediagnose."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / BZ-Management",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Unzureichende Nahrungsaufnahme bei Fehlvorstellungen über Diabetes und Ernährung", type: "P" },
        { id: "b2b", text: "Fehlannahme 'ich darf nichts mehr essen', Appetitlosigkeit durch emotionale Belastung, fehlendes Wissen über Kohlenhydrat-Management", type: "E" },
        { id: "b2c", text: "BMI 15,5, Gewichtsverlust, Mahlzeiten weitgehend abgelehnt, BZ-Schwankungen 80-280 mg/dl", type: "S" },
        { id: "b2e", text: "Intelligent, stellt Fragen zu KE-Werten, interessiert an Verstehen der Zusammenhänge, mag Nudeln/Joghurt/Obst (Vorlieben bekannt)", type: "R" },
        { id: "b2d", text: "Klassenlehrerin fragt nach Rückkehr", type: "X" },
      ],
      explanation: "Die unzureichende Nahrungsaufnahme ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) sind vielschichtig: Die Fehlannahme 'ich darf nichts mehr' ist typisch für Kinder mit Diabetes-Erstmanifestation und blockiert das Essen. Dazu kommt die emotionale Belastung, die den Appetit drückt. Die <strong>Symptome</strong> (S) sind messbar: niedriger BMI, Gewichtsverlust, abgelehnte Mahlzeiten und instabile BZ-Werte. Die Anfrage der Lehrerin gehört zum schulischen Kontext, nicht zur Ernährungsdiagnose."
    },
    {
      cluster: "raum-zeit",
      clusterName: "Rückzug / Tagesstruktur",
      prioritaet: "Potenzielles Problem",
      bausteine: [
        { id: "b3a", text: "Risiko für sozialen Rückzug und beeinträchtigte Tagesgestaltung", type: "P" },
        { id: "b3b", text: "Emotionale Belastung durch Diagnose, Krankenhausumgebung, Trennung vom gewohnten Alltag und Peers", type: "E" },
        { id: "b3c", text: "Hauseigene Risikoeinschätzung Tagesstruktur, Tag 2: 3 von 4 Risikofaktoren erfüllt (liegt viel im Bett, Bücher/Spiele unberührt, kein Kontakt zu Mitpatienten) = erhöhtes Risiko", type: "S" },
        { id: "b3e", text: "Ist sonst aufgeweckt und aktiv (Fünftklässlerin), hatte Schulunterricht, mag Lesen (mitgebrachte Bücher), Klassenlehrerin zeigt Interesse an Rückkehr", type: "R" },
        { id: "b3d", text: "Mutter übernachtet auf Station", type: "X" },
      ],
      explanation: "Ein Risiko für sozialen Rückzug und beeinträchtigte Tagesgestaltung ist das <strong>Problem</strong> (P). Für eine 11-Jährige ist Aktivität, Spielen und Schulbesuch normalerweise zentral – erste Anzeichen von Rückzug zeigen die Schwere der Belastung. Die <strong>Ursachen</strong> (E) liegen in der emotionalen Überforderung und dem Verlust der gewohnten Struktur. Bei potenziellen Problemen gibt es keine Symptome im eigentlichen Sinn, sondern eine <strong>Risikoeinschätzung</strong> (S) mit Datum und Einstufung – hier: 3 von 4 Risikofaktoren erfüllt. Dass die Mutter übernachtet, ist eine Ressource, gehört aber nicht zur Diagnose."
    }
  ],

  smartZiele: [
    {
      cluster: "kommunizieren",
      clusterName: "Angst / Krankheitsverarbeitung",
      diagnose: "Angst und beeinträchtigte Krankheitsverarbeitung",
      optionen: [
        {
          id: "sz1a",
          text: "Amira hat innerhalb von 5 Tagen weniger Angst vor der BZ-Messung und weiß mehr über ihren Diabetes. Die Mutter fühlt sich bis zur Entlassung besser informiert und auf die ambulante Diabetesberatung vorbereitet.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Weniger Angst“, „weiß mehr“, „besser informiert“ – woran erkennst du das? Das richtige Ziel macht es beobachtbar: Messung ohne Verkrampfen, 2 Dinge benennen, 3 Fragen formulieren."
        },
        {
          id: "sz1b",
          text: "Amira lässt innerhalb von 5 Tagen die BZ-Messung ohne Verkrampfen zu und benennt auf kindgerechte Nachfrage 2 Dinge, die sie über ihren Diabetes schon weiß. Die Mutter formuliert bis zur Entlassung 3 Fragen für die ambulante Diabetesberatung.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> BZ-Messung tolerieren, Wissen benennen, Mutter formuliert Fragen. <em>Messbar:</em> Verkrampfung ja/nein, 2 Wissenspunkte, 3 Fragen. <em>Attraktiv:</em> Altersangemessen und druckarm – es wird kein Spritzen verlangt, nur Toleranz. <em>Realistisch:</em> Kleine Schritte, die bei einem ängstlichen Kind erreichbar sind. <em>Terminiert:</em> 5 Tage / bis Entlassung."
        },
        {
          id: "sz1c",
          text: "Amira führt innerhalb von 3 Tagen die BZ-Messung und die Insulininjektion selbstständig durch, erklärt ihrer Mutter den Zusammenhang von Kohlenhydraten und Insulin und benötigt dabei keine pflegerische Unterstützung mehr.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Konkret und terminiert – aber ein elfjähriges, ängstliches Kind spritzt sich drei Tage nach Diagnose nicht selbstständig Insulin. Überforderung verstärkt die Angst statt sie abzubauen."
        }
      ]
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / BZ-Management",
      diagnose: "Unzureichende Nahrungsaufnahme bei Fehlvorstellungen",
      optionen: [
        {
          id: "sz2a",
          text: "Amira isst innerhalb von 4 Tagen wieder besser und traut sich an mehr Lebensmittel heran. Sie versteht, dass sie trotz Diabetes vieles essen darf. Das Gewicht wird im Blick behalten.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Besser“, „mehr“, „versteht“ – nichts davon lässt sich zählen. Das richtige Ziel nennt: 2 von 3 Hauptmahlzeiten, 3 Lebensmittel benennen, Gewichtskontrolle 2x wöchentlich."
        },
        {
          id: "sz2b",
          text: "Amira nimmt innerhalb von 4 Tagen mindestens 2 von 3 Hauptmahlzeiten zu sich (auch Teilportionen) und kann 3 Lebensmittel benennen, die sie trotz Diabetes essen darf. Gewichtskontrolle 2x wöchentlich.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 2 Mahlzeiten, 3 Lebensmittel benennen, Gewichtskontrolle. <em>Messbar:</em> Mahlzeiten dokumentiert, Wissensfrage, Gewicht. <em>Attraktiv:</em> 'Darf essen' statt 'darf nicht' – korrigiert die Fehlannahme positiv. <em>Realistisch:</em> Teilportionen erlaubt, 2 von 3 ist machbar. <em>Terminiert:</em> 4 Tage."
        },
        {
          id: "sz2c",
          text: "Amira nimmt mindestens 2 von 3 Hauptmahlzeiten zu sich (auch Teilportionen) und kann 3 Lebensmittel benennen, die sie trotz Diabetes essen darf. Das Gewicht wird 2x wöchentlich kontrolliert und dokumentiert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Messbar und realistisch – aber ohne „innerhalb von 4 Tagen“ fehlt der Zeitpunkt, an dem geprüft wird, ob das Ziel erreicht ist."
        }
      ]
    },
    {
      cluster: "raum-zeit",
      clusterName: "Rückzug / Tagesstruktur",
      diagnose: "Risiko für sozialen Rückzug und beeinträchtigte Tagesgestaltung",
      optionen: [
        {
          id: "sz3a",
          text: "Amira verlässt innerhalb von 4 Tagen wieder häufiger ihr Bett, beschäftigt sich mehr und hat Kontakt zu anderen Kindern auf der Station. Ihre Stimmung bessert sich spürbar.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Häufiger“, „mehr“, „spürbar“ – das sind Eindrücke, keine Kriterien. Das richtige Ziel sagt: täglich mindestens eine Aktivität außerhalb des Bettes, mindestens einmal Kontakt zu einem Gleichaltrigen."
        },
        {
          id: "sz3b",
          text: "Amira nimmt täglich an mindestens einer Aktivität außerhalb des Bettes teil (Aufenthaltsraum, Spielzimmer, Schulunterricht auf Station) und hat mindestens einmal Kontakt zu einem gleichaltrigen Kind.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Die Teilschritte sind gut gewählt und zählbar – es fehlt nur das „innerhalb von 4 Tagen“, damit klar ist, ab wann das gelten soll und wann evaluiert wird."
        },
        {
          id: "sz3c",
          text: "Amira nimmt innerhalb von 4 Tagen täglich an mindestens einer Aktivität außerhalb des Bettes teil (Aufenthaltsraum, Spielzimmer, Schulunterricht auf Station) und hat mindestens einmal Kontakt zu einem gleichaltrigen Kind.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Eine Aktivität außerhalb des Bettes, ein Peer-Kontakt. <em>Messbar:</em> Teilnahme ja/nein, dokumentierbar. <em>Attraktiv:</em> Bietet Wahlmöglichkeiten, kein Zwang. <em>Realistisch:</em> Eine Aktivität pro Tag ist auch bei Rückzug erreichbar. <em>Terminiert:</em> 4 Tage."
        }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "kommunizieren",
      clusterName: "Angst / Krankheitsverarbeitung",
      ziel: "BZ-Messung tolerieren, 2 Wissenspunkte, Mutter formuliert 3 Fragen",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (zusammen mit der Diabetesberaterin)", optionen: ["Bezugspflegekraft (zusammen mit der Diabetesberaterin)", "Stationsärztin", "Mutter allein"] },
        { text: " führt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich in ruhiger Atmosphäre (nicht vor oder nach BZ-Messung)", optionen: ["täglich in ruhiger Atmosphäre (nicht vor oder nach BZ-Messung)", "nur bei akuten Angstattacken", "einmal vor der Entlassung"] },
        { text: " eine " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "kindgerechte Diabetesschulung (15-20 Min., spielerisch mit Bildern und Materialien zum Anfassen) durch", optionen: ["kindgerechte Diabetesschulung (15-20 Min., spielerisch mit Bildern und Materialien zum Anfassen) durch", "ausführliche Frontalschulung (60 Min.) mit Fachliteratur durch", "Gespräch über die Notwendigkeit der Therapietreue durch"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich in kurzen Einheiten (insgesamt 15-20 Min. pro Tag)", optionen: ["täglich in kurzen Einheiten (insgesamt 15-20 Min. pro Tag)", "nur zweimal pro Woche in längeren Sitzungen", "einmal vor der Entlassung intensiv"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Bildern, Anschauungsmaterial zum Anfassen und im Spielzimmer oder am Bett (je nach Wunsch)", optionen: ["mit Bildern, Anschauungsmaterial zum Anfassen und im Spielzimmer oder am Bett (je nach Wunsch)", "mit Fachliteratur für Erwachsene im Arztzimmer", "ganz ohne Material, nur mündlich"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "spielerisch, mit viel Lob und ohne Zeitdruck", optionen: ["spielerisch, mit viel Lob und ohne Zeitdruck", "ernst und mahnend, mit Betonung der Therapietreue", "knapp und sachlich, wie bei Erwachsenen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft mit Diabetesberaterin – Vertrauensperson plus Fachexpertise, nicht die Mutter allein, die selbst überfordert ist), <strong>Wann</strong> (täglich, nicht an BZ-Messung gekoppelt – die Schulung soll angstfrei stattfinden, nicht mit unangenehmen Prozeduren verbunden werden), <strong>Was</strong> (kindgerechte Schulung, spielerisch – eine 11-Jährige lernt nicht durch Frontalsitzungen, sondern durch Anfassen, Ausprobieren, Bilder), <strong>Wie oft</strong> (täglich in kurzen Einheiten – Schulung in Häppchen ist für Kinder wirksamer als lange Sitzungen), <strong>Womit</strong> (Bilder und Anfassmaterial, Ort nach Wunsch – Autonomie wahren, kindgerechtes Lernen), <strong>Wie</strong> (spielerisch, mit Lob, ohne Zeitdruck – Kinder lernen am besten ohne Druck). Ziel der Maßnahme: Amiras Angst durch Wissen und Vertrautheit reduzieren und ein altersgerechtes Krankheitsverständnis aufbauen."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / BZ-Management",
      ziel: "Mind. 2 Mahlzeiten, 3 erlaubte Lebensmittel benennen, Gewichtskontrolle",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (in Absprache mit der Diabetesberaterin und Diätassistentin)", optionen: ["Pflegefachperson (in Absprache mit der Diabetesberaterin und Diätassistentin)", "Mutter", "Küchenpersonal"] },
        { text: " bietet Amira " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zu jeder Mahlzeit und als Zwischenmahlzeit", optionen: ["zu jeder Mahlzeit und als Zwischenmahlzeit", "nur zum Mittagessen", "nur auf Nachfrage des Kindes"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Wunschkost mit kindgerechter Erklärung ('Das darfst du alles essen, wir rechnen zusammen die Kohlenhydrate')", optionen: ["Wunschkost mit kindgerechter Erklärung ('Das darfst du alles essen, wir rechnen zusammen die Kohlenhydrate')", "streng kohlenhydratreduzierte Diätkost", "Standardkost ohne Kommentar"] },
        { text: " an und dokumentiert dies " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "zu jeder Mahlzeit und Zwischenmahlzeit (mindestens 5× täglich)", optionen: ["zu jeder Mahlzeit und Zwischenmahlzeit (mindestens 5× täglich)", "nur beim Mittagessen und einmal abends", "einmal täglich vor der Visite"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Ernährungsprotokoll (inkl. KE-Schätzung)", optionen: ["mit dem Ernährungsprotokoll (inkl. KE-Schätzung)", "mit dem Arztbrief", "ganz ohne Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "positiv und ermutigend, mit der Botschaft 'du darfst'", optionen: ["positiv und ermutigend, mit der Botschaft 'du darfst'", "mahnend, mit Verweis auf die Diabetes-Diagnose", "kommentarlos hinstellen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson mit Diätassistentin und Diabetesberaterin – interprofessionell, nicht die Mutter, die selbst noch lernt), <strong>Wann</strong> (zu jeder Mahlzeit und Zwischenmahlzeit – häufige kleine Gelegenheiten statt einer großen Schulung), <strong>Was</strong> (Wunschkost mit Erklärung 'du darfst' – aktiv die Fehlannahme korrigieren, Essen positiv besetzen), <strong>Wie oft</strong> (5× täglich mindestens – die Häufigkeit unterstreicht die Botschaft 'du darfst'), <strong>Womit</strong> (Ernährungsprotokoll mit KE – Grundlage für die Insulindosierung und Verlaufskontrolle), <strong>Wie</strong> (positiv und ermutigend – das nimmt der Situation die Bedrohlichkeit). Ziel der Maßnahme: die Fehlannahme 'ich darf nichts mehr' korrigieren und die Nahrungsaufnahme schrittweise verbessern."
    },
    {
      cluster: "raum-zeit",
      clusterName: "Rückzug / Tagesstruktur",
      ziel: "Täglich 1 Aktivität außerhalb Bett, 1 Peer-Kontakt",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (ggf. mit Erzieherin oder Klinikclown)", optionen: ["Bezugspflegekraft (ggf. mit Erzieherin oder Klinikclown)", "Mutter", "Physiotherapeutin"] },
        { text: " motiviert Amira " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich nach dem Mittagessen (Energieniveau am höchsten)", optionen: ["täglich nach dem Mittagessen (Energieniveau am höchsten)", "nur am Wochenende", "jeden Morgen um 7 Uhr"] },
        { text: " zu " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "einer altersgerechten Aktivität nach Wahl (Spielzimmer, Malen, Brettspiel, Klinikschule)", optionen: ["einer altersgerechten Aktivität nach Wahl (Spielzimmer, Malen, Brettspiel, Klinikschule)", "einem strukturierten Sportprogramm", "Fernsehen im Aufenthaltsraum"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich mindestens 1 Aktivität, idealerweise 2 kurze Einheiten", optionen: ["täglich mindestens 1 Aktivität, idealerweise 2 kurze Einheiten", "nur dreimal pro Woche", "nur wenn Amira es selbst möchte"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im Spielzimmer oder Aufenthaltsraum (wo andere Kinder sind)", optionen: ["im Spielzimmer oder Aufenthaltsraum (wo andere Kinder sind)", "im Patientenzimmer allein", "im Garten (unbeaufsichtigt)"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "spielerisch und ohne Zwang, mit viel Ermutigung", optionen: ["spielerisch und ohne Zwang, mit viel Ermutigung", "verpflichtend nach festem Programm", "beiläufig, ohne Begleitung"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft, ggf. Erzieherin/Klinikclown – niedrigschwellige Motivation durch vertraute Person), <strong>Wann</strong> (nach dem Mittagessen – Kinder haben dann am meisten Energie; 7 Uhr morgens wäre kontraproduktiv), <strong>Was</strong> (altersgerechte Aktivität nach Wahl – Autonomie wahren, kein Zwang; TV ist keine aktivierende Maßnahme), <strong>Wie oft</strong> (täglich 1–2 kurze Einheiten – regelmäßigkeit durchbricht den Rückzug; Häufigkeit signalisiert: 'Du wirst nicht vergessen'), <strong>Womit</strong> (Spielzimmer/Aufenthaltsraum mit anderen Kindern – Peer-Kontakt ist das eigentliche Ziel), <strong>Wie</strong> (spielerisch, ohne Zwang, mit Ermutigung – Druck würde den Rückzug eher verstärken). Ziel der Maßnahme: den Rückzug durchbrechen, Tagesstruktur schaffen und Kontakt zu Gleichaltrigen ermöglichen."
    }
  ],

  evaluation: [
    {
      cluster: "kommunizieren", clusterName: "Angst / Krankheitsverarbeitung",
      ziel: "BZ-Messung tolerieren, 2 Wissenspunkte, Mutter formuliert 3 Fragen",
      verlauf: "Tag 5: Amira lässt die BZ-Messung seit 2 Tagen ohne Verkrampfen zu und schaut manchmal sogar auf den Wert. Bei der spielerischen Schulung konnte sie benennen: 'Insulin ist wie ein Schlüssel' und 'Mein Körper macht das Insulin nicht mehr selbst.' Sie hat den Pen in der Hand gehalten und am Übungspad gedrückt, sich selbst aber noch nicht gespritzt. Die Mutter hat 4 Fragen aufgeschrieben, u.a. 'Was mache ich bei Unterzucker in der Schule?'",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast! BZ-Messung wird toleriert (erreicht), 2 Wissenspunkte benannt (erreicht), Mutter hat sogar 4 statt 3 Fragen (erreicht). Aber die Selbstinjektion steht noch aus – das war zwar nicht das Ziel, zeigt aber, dass der Prozess weitergeht.", "Teilweise erreicht": "Richtig differenziert! Die drei Teilziele sind tatsächlich erreicht (BZ-Messung, Wissen, Mutterfragen). Das Pen-Üben am Pad ist ein Bonus. Man könnte argumentieren: vollständig erreicht. Die Selbstinjektion war aber bewusst noch kein Ziel.", "Nicht erreicht": "Genauer hinsehen: Alle drei Teilziele sind erreicht – BZ-Messung wird toleriert, 2 Wissenspunkte benannt, Mutter hat Fragen formuliert. Das darfst du als Erfolg werten!" }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die bisherige Schulung hat funktioniert – aber jetzt steht der nächste Schritt an: Vom Pen-Üben am Pad zur begleiteten Selbstinjektion. Die Maßnahme sollte weiterentwickelt werden.", "Anpassen": "Richtig! Die Grundlage ist geschaffen (Vertrauen, Basiswissen). Jetzt Anpassung: begleitete Selbstinjektion in kleinen Schritten einführen, Mutter in Schulung aktiv einbeziehen, Entlassvorbereitung starten.", "Beenden": "Die Diabetesschulung hat gerade erst begonnen. Amira kann noch nicht selbst spritzen, die Mutter hat noch viele Fragen. Beenden wäre fahrlässig." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Amira hat keine Angst mehr, die Schulung kann beendet werden." },
            { id: "bg1b", text: "Das Vertrauen wächst und das Basiswissen ist vorhanden. Nächster Schritt: begleitete Selbstinjektion und Einbeziehung der Mutter in die praktische Schulung." },
            { id: "bg1c", text: "Amira verweigert weiterhin die Selbstinjektion, das Schulungskonzept ist gescheitert." }
          ],
          feedback: { "bg1a": "Sie hat den Pen am Pad geübt, sich aber noch nicht selbst gespritzt. Die Angst ist reduziert, nicht verschwunden. Die Schulung muss weitergehen.", "bg1b": "Genau! Die Basis stimmt. Jetzt können die nächsten Schritte folgen – altersgerecht, ohne Druck, mit der Mutter zusammen.", "bg1c": "Von Scheitern kann keine Rede sein. Vor 3 Tagen hat sie die BZ-Messung nicht ertragen, jetzt hält sie den Pen in der Hand. Das ist ein großer Fortschritt." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / BZ-Management",
      ziel: "Mind. 2 Mahlzeiten, 3 erlaubte Lebensmittel benennen, Gewichtskontrolle",
      verlauf: "Tag 5: Amira isst seit 2 Tagen Mittag- und Abendessen (kleine Portionen, Wunschkost: Nudeln, Joghurt, Obst). Frühstück: immerhin Kakao und ein halbes Brötchen. Sie hat gestern beim Essen gefragt: 'Wie viele Kohlenhydrate hat mein Joghurt?' Gewicht: 34,3 kg (Aufnahme: 34 kg). Auf die Frage, was sie trotz Diabetes essen darf, zählt sie auf: 'Nudeln, wenn ich spritze. Äpfel. Und sogar Schokolade, hat die Diabetesberaterin gesagt.'",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! 2 von 3 Mahlzeiten werden gegessen (Mittag + Abend, plus Teile vom Frühstück). 3 Lebensmittel korrekt benannt (Nudeln, Äpfel, Schokolade). Gewicht stabil bis leicht steigend. Alle Teilziele erreicht!", "Teilweise erreicht": "Etwas zu vorsichtig. Sie isst 2 Mahlzeiten (Ziel erreicht), benennt 3 Lebensmittel korrekt (erreicht) und das Gewicht steigt leicht (34 auf 34,3 kg). Das Ziel ist vollständig erreicht.", "Nicht erreicht": "Hier darfst du dich freuen: Alle drei Teilziele sind messbar erreicht!" }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die Grundmaßnahme funktioniert, aber Amira zeigt bereits Interesse am KE-Rechnen ('Wie viele Kohlenhydrate?'). Dieses Interesse sollte aufgegriffen und die Schulung erweitert werden.", "Anpassen": "Richtig! Amira zeigt Eigeninitiative ('Wie viele Kohlenhydrate?'). Jetzt die Maßnahme weiterentwickeln: gemeinsames KE-Schätzen bei den Mahlzeiten, Mutter einbeziehen, Frühstück weiter ausbauen.", "Beenden": "Das Essen funktioniert, aber die Ernährungsedukation für die Selbstständigkeit zu Hause steht noch am Anfang. Das KE-Rechnen muss noch geübt werden." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Amira isst wieder normal, das Ernährungsprotokoll kann beendet werden." },
            { id: "bg2b", text: "Die Nahrungsaufnahme verbessert sich und Amira zeigt Interesse am KE-Rechnen. Nächster Schritt: gemeinsames KE-Schätzen bei Mahlzeiten und Einbeziehung der Mutter." },
            { id: "bg2c", text: "Die BZ-Werte sind noch instabil, deshalb muss die Ernährung strenger kontrolliert werden." }
          ],
          feedback: { "bg2a": "Kleine Portionen und kein Frühstück sind noch nicht 'normal'. Das Ernährungsprotokoll ist weiterhin wichtig für die Insulinanpassung.", "bg2b": "Genau! Das Interesse aufgreifen, KE-Rechnen altersgerecht einführen und die Mutter einbeziehen – das bereitet auf zu Hause vor.", "bg2c": "BZ-Schwankungen in der Einstellungsphase sind normal. 'Strenger kontrollieren' würde die positive Entwicklung gefährden und das Essen wieder negativ besetzen." }
        }
      }
    },
    {
      cluster: "raum-zeit", clusterName: "Rückzug / Tagesstruktur",
      ziel: "Täglich 1 Aktivität außerhalb Bett, 1 Peer-Kontakt",
      verlauf: "Tag 5: Amira war gestern zum ersten Mal im Spielzimmer und hat dort ca. 30 Minuten mit einem gleichaltrigen Mädchen ein Kartenspiel gespielt. Heute Morgen hat sie gefragt, ob sie nach dem Mittagessen wieder dorthin kann. An der Klinikschule hat sie noch nicht teilgenommen, sagt aber: 'Vielleicht morgen.' Die Mutter berichtet, Amira habe gestern Abend zum ersten Mal wieder gelacht.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast! Peer-Kontakt hat stattgefunden (erreicht), und sie war im Spielzimmer (Aktivität außerhalb Bett). Aber 'täglich' ist noch nicht stabil – es war ein Tag. Und die Klinikschule steht noch aus.", "Teilweise erreicht": "Richtig! Erster Peer-Kontakt und Aktivität außerhalb des Bettes sind erfolgt – ein großer Schritt. Aber der Rhythmus ist noch nicht stabil (ein Tag) und die Klinikschule kommt erst noch. 'Vielleicht morgen' ist aber ein ermutigendes Signal.", "Nicht erreicht": "Genauer hinsehen: Sie war im Spielzimmer, hat gespielt, gelacht und fragt nach Wiederholung – das sind deutliche Fortschritte für ein Kind, das sich vorher zurückgezogen hat." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Der erste Erfolg muss jetzt zur Routine werden. Tägliche Motivation zum Spielzimmer fortsetzen, Klinikschule behutsam einführen. Nicht überstürzen – Amira zeigt selbst Initiative.", "Anpassen": "Die Maßnahme hat gerade erst erstmals funktioniert. Jetzt schon ändern wäre verfrüht – erst den Erfolg stabilisieren. Die Klinikschule kommt dann als nächster natürlicher Schritt.", "Beenden": "Ein einzelner Spielzimmer-Besuch ist ein guter Anfang, aber noch keine stabile Tagesstruktur. Die Maßnahme muss weiterlaufen." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Amira hat wieder Freude, die Aktivierung kann beendet werden." },
            { id: "bg3b", text: "Der erste Peer-Kontakt war erfolgreich und Amira zeigt Eigeninitiative. Die tägliche Aktivierung wird fortgesetzt, die Klinikschule schrittweise eingeführt." },
            { id: "bg3c", text: "Amira nimmt nicht an der Klinikschule teil, deshalb muss ein verpflichtender Tagesplan erstellt werden." }
          ],
          feedback: { "bg3a": "Ein Mal gelacht heißt nicht, dass die Tagesstruktur steht. Der Rückzug kann jederzeit wiederkehren – Kontinuität ist wichtig.", "bg3b": "Genau! Erfolg stabilisieren, nicht forcieren. Amira zeigt bereits Eigeninitiative – die Klinikschule kann als nächster Schritt folgen, wenn sie bereit ist.", "bg3c": "Verpflichtende Pläne sind kontraproduktiv. Amira sagt 'vielleicht morgen' – das ist Eigeninitiative, die man unterstützen sollte, nicht mit Zwang ersetzen." }
        }
      }
    }
  ],
};

const fall4 = {
  id: "esposito-langzeit",
  titel: "Herr Giovanni Esposito, 82 Jahre",
  setting: "Langzeitpflege / Pflegeheim",
  schwierigkeit: "mittel",
  text: `Herr Giovanni Esposito (82 Jahre) lebt seit acht Monaten im Wohnbereich 3 einer Altenpflegeeinrichtung. Sein Sohn hatte ihn angemeldet, nachdem er zu Hause zweimal den Herd angelassen und einmal nachts die Wohnung verlassen hatte. Diagnosen: Vaskuläre Demenz (mittleres Stadium), arterielle Hypertonie (Bluthochdruck), Kniegelenksarthrose (Gonarthrose) beidseits. Herr Esposito war bis vor zwei Jahren selbstständiger Restaurantbesitzer (italienische Küche), seine Frau Maria ist vor drei Jahren verstorben.

Die Nachtwache berichtet: Herr Esposito war nachts unruhig, stand dreimal auf und lief auf den Flur. Er suchte 'seine Küche' und wurde ärgerlich, als man ihn zurück ins Zimmer bringen wollte: 'Ich muss arbeiten, die Gäste warten!' Um 4 Uhr hat er sich schließlich hingelegt. Beim Frühstück im Speisesaal sitzt er vor dem Teller, rührt mit dem Löffel im Kaffee, isst aber nicht. Auf Ansprache lächelt er freundlich, antwortet aber oft zusammenhanglos. Er erkennt Pflegekräfte nicht immer und nennt eine Kollegin regelmäßig 'Maria' (Name seiner verstorbenen Frau).

Seit ca. drei Wochen lehnt er die Morgenpflege zunehmend ab, wehrt Berührungen ab und sagt: 'Gehen Sie weg!' Das Ankleiden dauert lange, er greift daneben und zieht das Hemd verkehrt an. Gewicht stabil (74 kg bei 172 cm), aber die Trinkmenge ist laut Protokoll auf ca. 800 ml/Tag gesunken. Sturzrisiko erhöht (drei Stürze in sechs Monaten, letzter vor zwei Wochen). Der Sohn besucht sonntags und wirkt zunehmend hilflos: 'Er erkennt mich manchmal nicht mehr.'`,

  cues: [
    { id: "c1",  text: "82 Jahre, vaskuläre Demenz (mittleres Stadium)",                relevant: true,  cluster: "kommunizieren",
      grund: "Die Demenz im mittleren Stadium erklärt die Verhaltensänderungen und den Unterstützungsbedarf in allen Lebensbereichen.",
      clusterGrund: "Die Demenz beeinträchtigt zentral Kommunikation, Orientierung und Sicherheitserleben – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c2",  text: "Arterielle Hypertonie, Gonarthrose beidseits",                   relevant: true,  cluster: "sich-bewegen",
      grund: "Die Gonarthrose beeinflusst die Mobilität und erhöht zusammen mit der Demenz das Sturzrisiko.",
      clusterGrund: "Gonarthrose beeinträchtigt direkt die Bewegungsfähigkeit – ATL Sich bewegen." },
    { id: "c3",  text: "War selbstständiger Restaurantbesitzer (italienische Küche)",     relevant: true,  cluster: "kommunizieren",
      grund: "Biographische Information – erklärt die Verkennung ('meine Küche', 'Gäste warten') und ist zentral für Validation.",
      clusterGrund: "Biographie ist Grundlage für validierende Kommunikation – ATL Kommunizieren." },
    { id: "c4",  text: "Ehefrau Maria vor 3 Jahren verstorben",                          relevant: true,  cluster: "kommunizieren",
      grund: "Erklärt, warum er eine Kollegin 'Maria' nennt – Trauer und Verkennung als Ausdruck unerledigter Emotionen.",
      clusterGrund: "Trauer und Verkennung betreffen das emotionale Erleben – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c5",  text: "Nachts dreimal aufgestanden, suchte 'seine Küche'",               relevant: true,  cluster: "kommunizieren",
      grund: "Nächtliches Umherlaufen mit Verkennung ist typisch für die Demenz und stellt ein Sicherheitsrisiko dar.",
      clusterGrund: "Weglauftendenz mit Orientierungsverlust betrifft direkt die Sicherheit – ATL Für Sicherheit sorgen." },
    { id: "c6",  text: "Wurde ärgerlich: 'Ich muss arbeiten, die Gäste warten!'",         relevant: true,  cluster: "kommunizieren",
      grund: "Die Agitation bei Zurückführung zeigt: Er lebt in seiner biographischen Realität. Korrektur verstärkt die Unruhe.",
      clusterGrund: "Agitation bei fehlender Validation – ATL Kommunizieren." },
    { id: "c7",  text: "Sitzt vor dem Teller, rührt im Kaffee, isst aber nicht",          relevant: true,  cluster: "essen-trinken",
      grund: "Handlungsplanungsstörung (Apraxie) – er weiß nicht mehr, wie Essen funktioniert, obwohl er motorisch könnte.",
      clusterGrund: "Beeinträchtigung der selbstständigen Nahrungsaufnahme – ATL Essen und Trinken." },
    { id: "c8",  text: "Trinkmenge auf 800 ml/Tag gesunken",                              relevant: true,  cluster: "essen-trinken",
      grund: "Zu geringe Flüssigkeitsaufnahme bei einem 82-Jährigen – Dehydrationsgefahr.",
      clusterGrund: "Reduzierte Flüssigkeitszufuhr – ATL Essen und Trinken." },
    { id: "c9",  text: "Erkennt Pflegekräfte nicht immer, nennt Kollegin 'Maria'",        relevant: true,  cluster: "kommunizieren",
      grund: "Personenverkennung ist ein Zeichen des fortschreitenden Demenzstadiums und beeinflusst die Beziehungsgestaltung.",
      clusterGrund: "Verkennung betrifft die Kommunikation und erfordert validierende Haltung – ATL Kommunizieren." },
    { id: "c10", text: "Lehnt Morgenpflege ab, wehrt Berührungen ab: 'Gehen Sie weg!'",   relevant: true,  cluster: "sich-waschen",
      grund: "Abwehr bei der Körperpflege ist ein häufiges Problem bei mittelschwerer Demenz – erfordert angepasste Pflege.",
      clusterGrund: "Direkte Beeinträchtigung der ATL Sich waschen und kleiden." },
    { id: "c11", text: "Zieht Hemd verkehrt an, greift daneben (Apraxie)",                relevant: true,  cluster: "sich-waschen",
      grund: "Apraxie beim Ankleiden zeigt den Unterstützungsbedarf bei der Selbstversorgung.",
      clusterGrund: "Beeinträchtigte Selbstständigkeit beim Kleiden – ATL Sich waschen und kleiden." },
    { id: "c12", text: "Drei Stürze in sechs Monaten, letzter vor 2 Wochen",              relevant: true,  cluster: "sich-bewegen",
      grund: "Wiederholte Stürze zeigen ein erhöhtes Sturzrisiko, das pflegerische Maßnahmen erfordert.",
      clusterGrund: "Sturzgefahr betrifft direkt die ATL Sich bewegen." },
    { id: "c13", text: "Gewicht 74 kg bei 172 cm, stabil",                                relevant: false, cluster: null,
      grund: "Das Gewicht ist stabil und der BMI normwertig – aktuell kein pflegerisches Problem.",
      clusterGrund: "" },
    { id: "c14", text: "Sohn besucht sonntags, wirkt hilflos: 'Er erkennt mich nicht mehr'", relevant: true, cluster: "kommunizieren",
      grund: "Belastung der Angehörigen ist pflegerelevant – der Sohn braucht Beratung und Unterstützung.",
      clusterGrund: "Angehörigenarbeit gehört zur ATL Kommunizieren." },
    { id: "c15", text: "Lebt seit 8 Monaten in der Einrichtung",                          relevant: false, cluster: null,
      grund: "Kontextinformation zur Aufenthaltsdauer – kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c16", text: "Antwortet oft zusammenhanglos, lächelt freundlich",                relevant: true,  cluster: "kommunizieren",
      grund: "Zeigt die Kommunikationsebene: verbale Ebene eingeschränkt, emotionale Ebene erhalten – relevant für Validation.",
      clusterGrund: "Die erhaltene emotionale Kommunikation ist die Basis für Validation – ATL Kommunizieren." },
    { id: "c17", text: "Sohn hat ihn ins Heim gebracht (Herd, nächtliches Weglaufen)",    relevant: false, cluster: null,
      grund: "Aufnahmegrund – liefert Kontext, ist aber kein aktuelles pflegerisches Problem.",
      clusterGrund: "" },
    { id: "c18", text: "Nächtliches Umherlaufen, erst um 4 Uhr hingelegt",                relevant: true,  cluster: "sich-bewegen",
      grund: "Nächtliches Laufen erhöht die Sturzgefahr in der Dunkelheit und stört den Tag-Nacht-Rhythmus.",
      clusterGrund: "Nächtliche Mobilität bei Orientierungsverlust ist ein Sturzrisikofaktor – ATL Sich bewegen." },
  ],

  clusters: [
    {
      id: "kommunizieren",
      name: "ATL: Kommunizieren / Für Sicherheit sorgen",
      correctCues: ["c1", "c3", "c4", "c5", "c6", "c9", "c14", "c16"],
    },
    {
      id: "essen-trinken",
      name: "ATL: Essen und trinken",
      correctCues: ["c7", "c8"],
    },
    {
      id: "sich-waschen",
      name: "ATL: Sich waschen und kleiden",
      correctCues: ["c10", "c11"],
    },
    {
      id: "sich-bewegen",
      name: "ATL: Sich bewegen",
      correctCues: ["c2", "c12", "c18"],
    },
  ],

  pes: [
    {
      cluster: "kommunizieren",
      clusterName: "Veränderte Wahrnehmung / Sicherheit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Veränderte Realitätswahrnehmung mit Weglauftendenz und Agitation", type: "P" },
        { id: "b1b", text: "Vaskuläre Demenz (mittleres Stadium), biographisch verankerte Handlungsmuster (Restaurantbetrieb), unverarbeitete Trauer (Ehefrau)", type: "E" },
        { id: "b1c", text: "Sucht nachts 'seine Küche', wird ärgerlich bei Zurückführung, Personenverkennung, zusammenhanglose Antworten, Sohn berichtet Nichtwiederkennen", type: "S" },
        { id: "b1e", text: "Erhaltene emotionale Kommunikation (lächelt, reagiert auf Ansprache); Biographie als Ressource (Restaurantbesitzer, Musik)", type: "R" },
        { id: "b1d", text: "Arterielle Hypertonie", type: "X" },
      ],
      explanation: "Die veränderte Wahrnehmung mit Weglauftendenz ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) sind die fortschreitende Demenz und die biographischen Muster: Er 'arbeitet' in seiner Erinnerungswelt im Restaurant. Die <strong>Symptome</strong> (S) sind beobachtbar: nächtliches Suchen, Agitation, Verkennung. Die Hypertonie ist eine medizinische Diagnose, kein Bestandteil der Pflegediagnose."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Flüssigkeit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Beeinträchtigte Nahrungsaufnahme durch Handlungsplanungsstörung und reduzierte Trinkmenge", type: "P" },
        { id: "b2b", text: "Demenzbedingte Apraxie (weiß nicht mehr, wie Essen abläuft), fehlende Handlungsimpulse, Ablenkbarkeit", type: "E" },
        { id: "b2c", text: "Sitzt vor dem Teller ohne zu essen, rührt nur im Kaffee, Trinkmenge 800 ml/Tag", type: "S" },
        { id: "b2e", text: "Nimmt Fingerfood selbstständig; biographisch verankerte Vorlieben für italienische Küche (Restaurantbesitzer); erhaltene Greiffähigkeit", type: "R" },
        { id: "b2d", text: "War Restaurantbesitzer", type: "X" },
      ],
      explanation: "Die beeinträchtigte Nahrungsaufnahme ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist die demenzbedingte Apraxie – Herr Esposito hat die Handlungssequenz des Essens verloren, nicht den Appetit. Die <strong>Symptome</strong> (S) sind sichtbar: Er sitzt vor dem Essen, handelt aber nicht. Dass er Restaurantbesitzer war, ist biographischer Kontext, keine Ursache der aktuellen Essproblematik."
    },
    {
      cluster: "sich-waschen",
      clusterName: "Körperpflege / Ankleiden",
      prioritaet: "Chronisches Problem",
      bausteine: [
        { id: "b3a", text: "Selbstversorgungsdefizit bei Körperpflege und Ankleiden mit Abwehrverhalten", type: "P" },
        { id: "b3b", text: "Demenzbedingte Apraxie, Kontrollverlusterleben bei Fremdberührung, fehlendes Situationsverständnis", type: "E" },
        { id: "b3c", text: "Wehrt Berührungen ab ('Gehen Sie weg!'), zieht Hemd verkehrt an, greift daneben, Morgenpflege zunehmend abgelehnt", type: "S" },
        { id: "b3e", text: "Wäscht Gesicht und Hände mit Handführung selbst; reduzierte Abwehr bei vertrauter Bezugspflegekraft", type: "R" },
        { id: "b3d", text: "Drei Stürze in sechs Monaten", type: "X" },
      ],
      explanation: "Das Selbstversorgungsdefizit mit Abwehr ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der Apraxie und dem Kontrollverlust: Herr Esposito versteht die Pflegesituation nicht und erlebt Berührungen als übergriffig. Die <strong>Symptome</strong> (S) sind die Abwehr und die Unfähigkeit, sich selbst anzukleiden. Die Stürze gehören zur ATL Sich bewegen, nicht zur Körperpflege."
    }
  ],

  smartZiele: [
    {
      cluster: "kommunizieren",
      clusterName: "Veränderte Wahrnehmung / Sicherheit",
      diagnose: "Veränderte Realitätswahrnehmung mit Weglauftendenz und Agitation",
      optionen: [
        {
          id: "sz1a",
          text: "Die nächtlichen Unruhephasen von Herrn Esposito werden innerhalb von 2 Wochen seltener. Er lässt sich durch validierende Gesprächsführung gut beruhigen. Die Bezugspflegekraft achtet auf Auslöser und bewährte Vorgehensweisen.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Seltener“ und „gut beruhigen“ lassen sich nicht nachweisen. Das richtige Ziel setzt Zahlen: max. 1x pro Nacht, Beruhigung innerhalb von 10 Minuten, Auslöser dokumentiert."
        },
        {
          id: "sz1b",
          text: "Die Häufigkeit nächtlicher Unruhephasen reduziert sich innerhalb von 2 Wochen auf max. 1x pro Nacht. Herr Esposito kann durch validierende Gesprächsführung innerhalb von 10 Minuten beruhigt werden. Die Bezugspflegekraft dokumentiert Auslöser und wirksame Interventionen.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Häufigkeit der Unruhe, Beruhigung durch Validation, Dokumentation. <em>Messbar:</em> Max. 1x/Nacht, 10 Minuten, Protokoll. <em>Attraktiv:</em> Respektiert sein Erleben statt es zu unterdrücken. <em>Realistisch:</em> Reduktion, nicht Elimination – das ist bei Demenz erreichbar. <em>Terminiert:</em> 2 Wochen."
        },
        {
          id: "sz1c",
          text: "Herr Esposito schläft innerhalb von 3 Tagen jede Nacht ohne Unruhephasen durch, bleibt im Zimmer und zeigt keine Weglauftendenz mehr. Die nächtliche Beobachtung durch die Bezugspflegekraft kann danach entfallen.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber bei fortgeschrittener Demenz verschwinden nächtliche Unruhe und Weglauftendenz nicht in drei Tagen vollständig. Realistisch ist Reduktion, nicht Verschwinden."
        }
      ]
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Flüssigkeit",
      diagnose: "Beeinträchtigte Nahrungsaufnahme und reduzierte Trinkmenge",
      optionen: [
        {
          id: "sz2a",
          text: "Herr Esposito isst innerhalb von 1 Woche mit Unterstützung (Handführung, verbale und nonverbale Impulse) wieder mehr und trinkt ausreichend. Die Mahlzeiten und die Trinkmenge werden im Pflegebericht beschrieben.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Mehr“ und „ausreichend“ sind keine Kriterien. Das richtige Ziel sagt: 2 von 3 Hauptmahlzeiten, mindestens 1000 ml/Tag, tägliches Trinkprotokoll."
        },
        {
          id: "sz2b",
          text: "Herr Esposito nimmt innerhalb von 1 Woche mit Unterstützung (Handführung, verbale und nonverbale Impulse) mindestens 2 von 3 Hauptmahlzeiten zu sich. Die Trinkmenge steigt auf mindestens 1000 ml/Tag. Trinkprotokoll wird täglich geführt.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 2 Mahlzeiten mit Unterstützung, 1000 ml, Trinkprotokoll. <em>Messbar:</em> Mahlzeiten, Trinkmenge, Protokoll. <em>Attraktiv:</em> Handführung nutzt seine erhaltenen Fähigkeiten. <em>Realistisch:</em> Mit Anleitung sind 2 Mahlzeiten und 1000 ml erreichbar. <em>Terminiert:</em> 1 Woche."
        },
        {
          id: "sz2c",
          text: "Herr Esposito nimmt innerhalb von 1 Woche selbstständig und ohne Impulse 3 von 3 Hauptmahlzeiten vollständig zu sich. Die Trinkmenge steigt auf mindestens 1800 ml/Tag. Trinkprotokoll wird täglich geführt.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Alles messbar und terminiert – aber „selbstständig ohne Impulse“ und 1800 ml bei einem Bewohner mit Demenz, der Impulse braucht, ist nicht erreichbar. Das Ziel muss zur Person passen."
        }
      ]
    },
    {
      cluster: "sich-waschen",
      clusterName: "Körperpflege / Ankleiden",
      diagnose: "Selbstversorgungsdefizit mit Abwehrverhalten",
      optionen: [
        {
          id: "sz3a",
          text: "Herr Esposito toleriert innerhalb von 2 Wochen die Grundkörperpflege (Gesicht, Hände, Intimbereich) mit deutlich weniger Abwehr. Das Ankleiden gelingt ruhiger als bisher, mit vorbereiteter Kleidung und Teilschritten.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Deutlich weniger Abwehr“ und „ruhiger“ sind Eindrücke. Das richtige Ziel macht es zählbar: max. 1x verbale Abwehr pro Pflegesituation."
        },
        {
          id: "sz3b",
          text: "Herr Esposito toleriert innerhalb von 2 Wochen die Grundkörperpflege (Gesicht, Hände, Intimbereich) mit reduziertem Abwehrverhalten (max. 1x verbale Abwehr pro Pflegesituation). Ankleiden erfolgt mit vorbereiteter Kleidung und Teilschritten.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Grundpflege mit reduzierten Abwehrepisoden, Ankleiden in Teilschritten. <em>Messbar:</em> Max. 1x Abwehr, Teilschritte dokumentiert. <em>Attraktiv:</em> Respektiert die Würde und Autonomie. <em>Realistisch:</em> Reduktion der Abwehr durch vertraute Abläufe ist erreichbar. <em>Terminiert:</em> 2 Wochen."
        },
        {
          id: "sz3c",
          text: "Herr Esposito führt innerhalb von 2 Wochen die Grundkörperpflege (Gesicht, Hände, Intimbereich) wieder selbstständig und ohne Abwehrverhalten durch. Ankleiden erfolgt eigenständig in der richtigen Reihenfolge.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Konkret und terminiert – aber bei fortgeschrittener Demenz kommt verlorene Selbstständigkeit nicht in zwei Wochen zurück. Realistisch ist Tolerieren mit Unterstützung, nicht Selbstständigkeit."
        }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "kommunizieren",
      clusterName: "Veränderte Wahrnehmung / Sicherheit",
      ziel: "Nächtliche Unruhe reduzieren, Validation, Auslöser dokumentieren",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (nachts: Nachtwache mit Übergabeinfo zur Biographie)", optionen: ["Bezugspflegekraft (nachts: Nachtwache mit Übergabeinfo zur Biographie)", "Nachtwache ohne weitere Infos", "Sicherheitsdienst"] },
        { text: " reagiert auf nächtliche Unruhephasen " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "sofort bei Auftreten, ohne den Bewohner zu korrigieren oder zurückzuführen", optionen: ["sofort bei Auftreten, ohne den Bewohner zu korrigieren oder zurückzuführen", "erst wenn er den Wohnbereich verlässt", "am nächsten Morgen im Nachgespräch"] },
        { text: " mit " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "validierender Kommunikation: Gefühl aufgreifen ('Sie haben viel zu tun'), Biographie nutzen, ins Erzählen bringen, zum Hinsetzen einladen", optionen: ["validierender Kommunikation: Gefühl aufgreifen ('Sie haben viel zu tun'), Biographie nutzen, ins Erzählen bringen, zum Hinsetzen einladen", "Realitätsorientierung: 'Es ist Nacht, Sie sind im Pflegeheim, es gibt keine Küche'", "Ablenkung durch Fernsehen im Aufenthaltsraum"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "bei jedem Auftreten nächtlicher Unruhe, mind. 1× pro Nacht", optionen: ["bei jedem Auftreten nächtlicher Unruhe, mind. 1× pro Nacht", "nur beim ersten Aufstehen", "einmal pro Woche"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "am jeweiligen Aufenthaltsort des Bewohners (Flur, Aufenthaltsbereich) – nicht durch Zurückführung ins Zimmer", optionen: ["am jeweiligen Aufenthaltsort des Bewohners (Flur, Aufenthaltsbereich) – nicht durch Zurückführung ins Zimmer", "durch Zurückführung ins Pflegezimmer", "durch Schließen der Zimmertür"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "einfühlsam, im ruhigen Tonfall und ohne zu korrigieren", optionen: ["einfühlsam, im ruhigen Tonfall und ohne zu korrigieren", "sachlich-korrigierend, mit Hinweis auf die tatsächliche Uhrzeit", "bestimmend, um die Situation schnell zu beenden"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft/Nachtwache mit Biographie-Info – Validation funktioniert nur, wenn die Pflegekraft die Lebensgeschichte kennt), <strong>Wann</strong> (sofort, ohne Korrektur – Korrektur verstärkt die Agitation bei Demenz, Validation deeskaliert), <strong>Was</strong> (Validation nach Feil: Gefühl aufgreifen statt Realität korrigieren – 'Sie haben viel zu tun' bestätigt sein Erleben, Biographie nutzen öffnet den Zugang), <strong>Wie oft</strong> (bei jedem Auftreten – regelmäßige Validation verhindert, dass die Agitation eskaliert), <strong>Womit</strong> (am jeweiligen Aufenthaltsort – Zurückführung erzeugt Widerstand und ist potenziell freiheitsentziehend), <strong>Wie</strong> (einfühlsam, ruhig, ohne Korrektur – so wird Agitation nachweislich besser reduziert als durch Realitätsorientierung). Ziel der Maßnahme: seine emotionale Realität respektieren und eine sichere Begleitung ohne Freiheitseinschränkung gewährleisten."
    },
    {
      cluster: "essen-trinken",
      clusterName: "Ernährung / Flüssigkeit",
      ziel: "2 Mahlzeiten mit Unterstützung, Trinkmenge mind. 1000 ml",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (immer dieselbe Bezugsperson am Tisch)", optionen: ["Pflegefachperson (immer dieselbe Bezugsperson am Tisch)", "Küchenpersonal", "wechselnde Pflegekräfte"] },
        { text: " unterstützt Herrn Esposito " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zu jeder Mahlzeit und regelmäßig zwischendurch", optionen: ["zu jeder Mahlzeit und regelmäßig zwischendurch", "nur zum Mittagessen", "nur wenn er selbst nach Essen fragt"] },
        { text: " beim Essen durch " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Handführung mit Initialimpuls (Hand führen, Handlungsimpulse geben, gemeinsam beginnen), Fingerfood anbieten, vertraute Gerichte (italienische Küche)", optionen: ["Handführung mit Initialimpuls (Hand führen, Handlungsimpulse geben, gemeinsam beginnen), Fingerfood anbieten, vertraute Gerichte (italienische Küche)", "vollständiges Anreichen (Mund zuführen) aller Mahlzeiten", "Essen pürieren und per Spritze eingeben"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "3× täglich zu den Mahlzeiten + Trinkangebote alle 1–2 Stunden", optionen: ["3× täglich zu den Mahlzeiten + Trinkangebote alle 1–2 Stunden", "nur zum Mittagessen", "einmal täglich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Ernährungs- und Trinkprotokoll zur Dokumentation", optionen: ["mit dem Ernährungs- und Trinkprotokoll zur Dokumentation", "nur mit dem Pflegebericht", "ganz ohne Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "geduldig, mit Zeit zum eigenständigen Greifen", optionen: ["geduldig, mit Zeit zum eigenständigen Greifen", "zügig, um Zeit zu sparen", "vollständig übernehmend, ohne eigene Handlung zuzulassen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugsperson am Tisch – Vertrautheit und Kontinuität sind bei Demenz essenziell, wechselnde Kräfte verwirren), <strong>Wann</strong> (zu jeder Mahlzeit und zwischendurch – regelmäßige Angebote), <strong>Was</strong> (Handführung mit Initialimpuls – aktiviert prozedurale Erinnerung, Fingerfood ermöglicht selbstständiges Greifen, italienische Küche nutzt biographische Vertrautheit), <strong>Wie oft</strong> (3× täglich Mahlzeiten + Trinkangebote alle 1–2 Stunden – bei Apraxie braucht es häufige Impulse), <strong>Womit</strong> (Ernährungs- und Trinkprotokoll – Grundlage für Verlaufskontrolle), <strong>Wie</strong> (geduldig, mit Zeit zum eigenständigen Greifen – kompensatorische statt übernehmende Pflege). Ziel der Maßnahme: vorhandene Fähigkeiten nutzen, Selbstständigkeit beim Essen erhalten und Flüssigkeitszufuhr sichern."
    },
    {
      cluster: "sich-waschen",
      clusterName: "Körperpflege / Ankleiden",
      ziel: "Grundpflege mit reduziertem Abwehrverhalten, Ankleiden in Teilschritten",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (immer dieselbe Person für die Morgenpflege)", optionen: ["Bezugspflegekraft (immer dieselbe Person für die Morgenpflege)", "wechselnde Pflegekräfte je nach Dienstplan", "Pflegehilfskraft allein"] },
        { text: " führt die Morgenpflege " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "nach dem natürlichen Aufwachen (nicht wecken), im gewohnten Rhythmus des Bewohners", optionen: ["nach dem natürlichen Aufwachen (nicht wecken), im gewohnten Rhythmus des Bewohners", "um 6:30 Uhr wie alle anderen Bewohner", "erst am Nachmittag, wenn er kooperativer ist"] },
        { text: " durch mit " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Ankündigung jedes Schrittes, Blickkontakt, Handführung ('Waschen Sie sich das Gesicht'), vorbereitete Kleidung in Reihenfolge hinlegen", optionen: ["Ankündigung jedes Schrittes, Blickkontakt, Handführung ('Waschen Sie sich das Gesicht'), vorbereitete Kleidung in Reihenfolge hinlegen", "zügiges Waschen und Ankleiden im Bett, um die Abwehr kurz zu halten", "vollständige Übernahme, damit es schnell vorbei ist"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1× täglich zur Morgenpflege", optionen: ["1× täglich zur Morgenpflege", "nur wenn der Bewohner selbst fragt", "3× wöchentlich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im eigenen Bad des Bewohners, mit seinen persönlichen Pflegeprodukten", optionen: ["im eigenen Bad des Bewohners, mit seinen persönlichen Pflegeprodukten", "im Duschbad auf dem Flur", "am Bett mit Waschschüssel"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig, mit viel Zeit und ohne Zeitdruck", optionen: ["ruhig, mit viel Zeit und ohne Zeitdruck", "zügig, damit die Prozedur schnell vorbei ist", "bestimmend, notfalls auch gegen Widerstand"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – bei Abwehrverhalten ist Vertrautheit der wichtigste Deeskalationsfaktor), <strong>Wann</strong> (nach natürlichem Aufwachen – Wecken erzeugt Desorientierung und verstärkt Abwehr), <strong>Was</strong> (Ankündigung, Blickkontakt, Handführung – gibt Kontrolle zurück, Kleidung vorbereiten kompensiert Apraxie), <strong>Wie oft</strong> (1× täglich zur Morgenpflege – tägliche Routine gibt Struktur und reduziert Resistenz), <strong>Womit</strong> (eigenes Bad mit vertrauten Produkten – Vertrautheit reduziert Verunsicherung, persönlicher Duft kann Erinnerungen aktivieren), <strong>Wie</strong> (ruhig, mit viel Zeit, ohne Zeitdruck – Hetze verstärkt Abwehr bei Demenz). Ziel der Maßnahme: Kontrollerleben stärken, Abwehr reduzieren und Restfähigkeiten bei der Selbstversorgung erhalten."
    }
  ],

  evaluation: [
    {
      cluster: "kommunizieren", clusterName: "Veränderte Wahrnehmung / Sicherheit",
      ziel: "Nächtliche Unruhe max. 1x/Nacht, Beruhigung durch Validation in 10 Min.",
      verlauf: "Tag 14: Die Nachtwache berichtet, dass Herr Esposito in den letzten 5 Nächten nur noch 1-2x aufgestanden ist (vorher 3x). Wenn er auf den Flur kommt und 'seine Gäste' sucht, setzt sich die Nachtwache zu ihm und sagt: 'Erzählen Sie mir von Ihrem Restaurant.' Er erzählt dann lebhaft, wird ruhig und lässt sich nach 10-15 Minuten in den Aufenthaltsbereich begleiten, wo er einen Tee trinkt und meist von selbst müde wird. Die Agitation ('Gehen Sie weg!') ist deutlich seltener geworden. Der Sohn berichtet, dass sein Vater am Sonntag ruhiger gewirkt habe.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast! Die Unruhe ist reduziert (1-2x statt 3x), aber 'max. 1x' ist noch nicht stabil erreicht (manchmal noch 2x). Die Validation wirkt, braucht aber etwas länger als 10 Minuten (10-15 Min.).", "Teilweise erreicht": "Richtig! Deutliche Verbesserung: weniger Unruhephasen, Validation wirkt, Agitation seltener. Aber das Ziel 'max. 1x/Nacht in 10 Min.' ist noch nicht stabil erreicht. Die Richtung stimmt klar.", "Nicht erreicht": "Genauer hinsehen: Von 3x auf 1-2x ist eine deutliche Reduktion, und die Validation funktioniert. Das Ziel ist noch nicht ganz erreicht, aber die Entwicklung ist klar positiv." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Validation zeigt Wirkung – die Unruhe nimmt ab, die Agitation ist seltener. Jetzt die erfolgreiche Strategie ('Erzählen Sie von Ihrem Restaurant') im Pflegeplan festhalten und allen Nachtwachen vermitteln.", "Anpassen": "Die Maßnahme funktioniert gerade sehr gut. Anpassung wäre verfrüht – erst die erfolgreiche Strategie stabilisieren und im Team verbreiten.", "Beenden": "Demenz ist eine progrediente Erkrankung – die Maßnahme muss dauerhaft fortgeführt werden. Beenden würde den Erfolg gefährden." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Die Demenz ist stabil, nächtliche Unruhe wird sich von selbst legen." },
            { id: "bg1b", text: "Die Validation zeigt Wirkung. Die erfolgreiche Strategie wird dokumentiert, im Team geschult und als Standard für die Nachtwache festgelegt." },
            { id: "bg1c", text: "Die Unruhe besteht weiterhin, deshalb muss eine Bedarfsmedikation angesetzt werden." }
          ],
          feedback: { "bg1a": "Vaskuläre Demenz ist progredient, nicht stabil. Ohne fortgeführte Maßnahmen wird die Unruhe zunehmen, nicht abnehmen.", "bg1b": "Genau! Erfolgreiche Validationsstrategien müssen dokumentiert und im Team geteilt werden, damit sie auch bei Personalwechsel wirken.", "bg1c": "Die nichtmedikamentöse Intervention wirkt! Medikation wäre nur indiziert, wenn Validation und Milieutherapie nicht ausreichen. Aktuell ist das Gegenteil der Fall." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Flüssigkeit",
      ziel: "2 Mahlzeiten mit Unterstützung, Trinkmenge mind. 1000 ml",
      verlauf: "Tag 7: Herr Esposito isst mit Handführung und verbalen Impulsen mittags und abends kleine Portionen. Fingerfood (Bruschetta, Käsewürfel, Trauben) nimmt er selbstständig. Beim Essen lächelt er und sagt manchmal 'Buono!' Die Trinkmenge ist auf 950 ml/Tag gestiegen. Gewicht unverändert bei 74 kg. Frühstück bleibt schwierig – morgens ist er oft noch desorientiert.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Gute Richtung, aber noch nicht ganz: 2 Mahlzeiten werden gegessen – das ist erreicht! Aber die Trinkmenge liegt bei 950 statt 1000 ml. Knapp dran, aber prüfe jedes Kriterium einzeln.", "Teilweise erreicht": "Richtig! 2 Mahlzeiten mit Unterstützung funktionieren, Fingerfood ist ein Erfolg. Trinkmenge fast am Ziel (950/1000 ml). Frühstück bleibt eine Baustelle. Positive Tendenz, aber noch nicht vollständig.", "Nicht erreicht": "Genauer hinsehen: Er isst 2 Mahlzeiten und nimmt Fingerfood selbstständig an. Es fehlen nur 50 ml zum Trinkziel – das ist ein klarer Fortschritt, den du anerkennen darfst." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Mittags und abends funktioniert es, aber morgens nicht. Die Maßnahme sollte angepasst werden – z.B. Frühstück zeitlich verschieben oder als Fingerfood im Aufenthaltsbereich anbieten.", "Anpassen": "Richtig! Das Grundkonzept (Handführung, Fingerfood, italienische Gerichte) wirkt. Anpassung: Frühstück flexibilisieren (z.B. als spätes Fingerfood-Frühstück im Aufenthaltsbereich), Trinkangebote morgens intensivieren.", "Beenden": "Die Trinkmenge ist noch unter dem Ziel und das Frühstück fehlt. Die Maßnahme muss weiterlaufen und optimiert werden." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Der Bewohner isst genug, das Ernährungsprotokoll kann beendet werden." },
            { id: "bg2b", text: "Handführung und Fingerfood funktionieren. Das Frühstück wird flexibler gestaltet (späterer Zeitpunkt, Fingerfood) und die Trinkangebote morgens erhöht." },
            { id: "bg2c", text: "Der Bewohner braucht vollständiges Anreichen bei allen Mahlzeiten." }
          ],
          feedback: { "bg2a": "950 ml sind noch unter dem Ziel, und das Frühstück fehlt. Das Protokoll bleibt wichtig.", "bg2b": "Genau! Die erfolgreiche Strategie beibehalten und für den Morgen anpassen. 'Buono!' zeigt, dass biographische Bezüge wirken.", "bg2c": "Er nimmt Fingerfood selbstständig – vollständiges Anreichen würde Restfähigkeiten zerstören. Kompensation statt Übernahme!" }
        }
      }
    },
    {
      cluster: "sich-waschen", clusterName: "Körperpflege / Ankleiden",
      ziel: "Grundpflege mit max. 1x verbaler Abwehr, Ankleiden in Teilschritten",
      verlauf: "Tag 14: Die Bezugspflegekraft berichtet: Seit sie nach dem natürlichen Aufwachen kommt und jeden Schritt ankündigt ('Jetzt waschen wir das Gesicht'), wehrt Herr Esposito sich deutlich seltener. Er wäscht sich mit Handführung Gesicht und Hände selbst. Beim Ankleiden greift er die vorbereitete Kleidung und zieht das Unterhemd mit verbaler Anleitung richtig an. 'Gehen Sie weg!' kommt nur noch selten vor (ca. 2x pro Woche, nicht mehr täglich). An manchen Tagen summt er dabei eine Melodie.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Die Abwehr ist von täglich auf 2x pro Woche gesunken – deutlich unter 'max. 1x pro Pflegesituation'. Er wäscht sich mit Handführung selbst, zieht sich mit Anleitung an. Das Summen zeigt Wohlbefinden – ein starkes Zeichen.", "Teilweise erreicht": "Etwas zu vorsichtig! 2x Abwehr pro Woche bei täglicher Morgenpflege bedeutet ca. 5 von 7 Tagen ohne Abwehr. Das Ziel 'max. 1x pro Pflegesituation' ist mehr als erreicht. Die Selbstständigkeit bei Gesicht/Hände und Ankleiden zeigt klaren Erfolg.", "Nicht erreicht": "Deutlich zu streng! Von täglicher Abwehr zu 2x pro Woche ist eine massive Verbesserung. Er führt Teilschritte selbst aus und zeigt Wohlbefinden." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Strategie funktioniert hervorragend. Jetzt im Pflegeplan festhalten: Bezugspflegekraft, nach natürlichem Aufwachen, Ankündigung, Handführung. Damit auch Vertretungskräfte es genauso machen können.", "Anpassen": "Die Maßnahme zeigt vollen Erfolg. Anpassung wäre nur nötig, wenn sich der Zustand ändert. Aktuell: Erfolgreiches Konzept stabilisieren und dokumentieren.", "Beenden": "Bei Demenz muss die Unterstützung dauerhaft fortgeführt werden – die Fähigkeiten werden ohne Routine wieder abnehmen." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Der Bewohner kann sich wieder selbst waschen, die Unterstützung ist nicht mehr nötig." },
            { id: "bg3b", text: "Die personzentrierte Pflege mit fester Bezugsperson, natürlichem Rhythmus und Handführung ist erfolgreich. Das Konzept wird im Pflegeplan fixiert und dem Team vermittelt." },
            { id: "bg3c", text: "Die Abwehr tritt immer noch auf, deshalb muss die Pflege auf eine andere Tageszeit verlegt werden." }
          ],
          feedback: { "bg3a": "Er wäscht sich mit Handführung – nicht selbstständig. Ohne die Unterstützung und Struktur würde die Abwehr zurückkehren.", "bg3b": "Genau! Erfolgreiche Konzepte müssen dokumentiert und im Team geteilt werden. Personalwechsel ist der häufigste Grund, warum erfolgreiche Strategien in der Langzeitpflege verloren gehen.", "bg3c": "2x Abwehr pro Woche statt täglich ist ein großer Erfolg. Die Tageszeit (nach natürlichem Aufwachen) ist gerade der Erfolgsfaktor – eine Verlegung wäre kontraproduktiv." }
        }
      }
    }
  ],
};

const fall5 = {
  id: "petrow-ambulant",
  titel: "Frau Nadja Petrow, 67 Jahre",
  setting: "Ambulante Pflege / Häusliche Versorgung",
  schwierigkeit: "schwer",
  text: `Frau Nadja Petrow (67 Jahre) wird seit der Entlassung aus der Reha einmal täglich (Frühdienst) durch den Pflegedienst versorgt (Pflegegrad 3). Diagnosen: Chronische Herzinsuffizienz (NYHA III), Diabetes mellitus Typ 2 (insulinpflichtig), Zustand nach Oberschenkelhalsfraktur rechts (TEP vor 6 Wochen). Sie lebt allein in einer Altbauwohnung im 2. OG ohne Aufzug. Ihr Mann ist vor 5 Jahren verstorben. Eine Tochter (42) lebt in der Nachbarstadt, arbeitet Vollzeit, kommt zweimal pro Woche, kauft ein und putzt. Eine Nachbarin schaut gelegentlich vorbei.

Beim heutigen Hausbesuch im Frühdienst fällt auf: Frau Petrow sitzt im Nachthemd im Sessel und hat offensichtlich nicht im Bett geschlafen. Sie sagt: 'Ich komme nicht mehr hoch, wenn ich mich hinlege – die Luft bleibt weg.' Beide Beine sind deutlich ödematös, Gewicht 89 kg (vor 2 Wochen: 86 kg, Zunahme 3 kg). Im Kühlschrank: kaum Lebensmittel, abgelaufener Joghurt, Fertiggerichte. Auf dem Tisch liegen ungeöffnete Briefe und eine Insulinpen-Packung. BZ nüchtern: 245 mg/dl. Sie gibt zu, das Insulin seit 3 Tagen nicht gespritzt zu haben: 'Ich vergesse das immer.'

Die Wohnung ist unordentlich, der Weg vom Schlafzimmer zum Bad mit Stolperfallen versehen (Kabel, Teppichkante). Der Rollator steht unbenutzt in der Ecke. Auf die Frage nach ihren Herztabletten sagt sie: 'Die Wassertablette lasse ich oft weg, sonst muss ich dauernd aufs Klo – das bringt doch nichts.' Die Tochter hat beim letzten Besuch gesagt: 'Mama wird immer dünner im Gesicht, aber die Beine werden immer dicker.'`,

  cues: [
    { id: "c1",  text: "Chronische Herzinsuffizienz NYHA III",                          relevant: true,  cluster: "atmen",
      grund: "NYHA III bedeutet Beschwerden bei geringer Belastung – erklärt die Dyspnoe und Orthopnoe.",
      clusterGrund: "Die Herzinsuffizienz beeinträchtigt direkt das Atmen – ATL Atmen." },
    { id: "c2",  text: "Diabetes mellitus Typ 2, insulinpflichtig",                     relevant: true,  cluster: "sicherheit",
      grund: "Der Diabetes erfordert Insulintherapie, die aktuell nicht durchgeführt wird – Sicherheitsrisiko.",
      clusterGrund: "Nicht durchgeführte Insulintherapie ist ein Sicherheitsproblem – ATL Für Sicherheit sorgen." },
    { id: "c3",  text: "Z.n. Oberschenkelhalsfraktur rechts, TEP vor 6 Wochen",         relevant: true,  cluster: "sich-bewegen",
      grund: "Die TEP beeinflusst die Mobilität und erhöht das Sturzrisiko, besonders in der Rekonvaleszenz.",
      clusterGrund: "Eingeschränkte Mobilität nach TEP – ATL Sich bewegen." },
    { id: "c4",  text: "Lebt allein, 2. OG ohne Aufzug",                                relevant: true,  cluster: "sicherheit",
      grund: "Alleinlebend im 2. OG ohne Aufzug: Sturzgefahr, soziale Isolation, eingeschränkte Versorgung.",
      clusterGrund: "Die Wohnsituation ist ein Sicherheitsrisiko und schränkt die Selbstversorgung ein – ATL Für Sicherheit sorgen." },
    { id: "c5",  text: "Hat nicht im Bett geschlafen, sitzt im Sessel",                  relevant: true,  cluster: "atmen",
      grund: "Schlafen im Sessel ist ein Zeichen für Orthopnoe – im Liegen bekommt sie keine Luft.",
      clusterGrund: "Orthopnoe (kann im Liegen nicht atmen) betrifft direkt die ATL Atmen." },
    { id: "c6",  text: "'Die Luft bleibt weg, wenn ich mich hinlege'",                   relevant: true,  cluster: "atmen",
      grund: "Aussage bestätigt die Orthopnoe als Symptom der dekompensierten Herzinsuffizienz.",
      clusterGrund: "Direkter Ausdruck der beeinträchtigten ATL Atmen." },
    { id: "c7",  text: "Beine deutlich ödematös, Gewichtszunahme 3 kg in 2 Wochen",      relevant: true,  cluster: "atmen",
      grund: "Ödeme und rasche Gewichtszunahme sind Zeichen der Flüssigkeitsretention bei dekompensierter Herzinsuffizienz.",
      clusterGrund: "Flüssigkeitsretention ist eine direkte Folge der Herzinsuffizienz – ATL Atmen." },
    { id: "c8",  text: "Kühlschrank fast leer, abgelaufene Lebensmittel, Fertiggerichte", relevant: true, cluster: "essen-trinken",
      grund: "Zeigt Versorgungsdefizit: Frau Petrow kann nicht selbst einkaufen und ernährt sich mangelhaft.",
      clusterGrund: "Mangelhafte Ernährungssituation – ATL Essen und Trinken." },
    { id: "c9",  text: "BZ nüchtern 245 mg/dl",                                         relevant: true,  cluster: "sicherheit",
      grund: "Stark erhöhter Nüchtern-BZ zeigt die Folge der ausgelassenen Insulingabe – akutes Risiko.",
      clusterGrund: "Entgleister BZ ist ein akutes Sicherheitsproblem – ATL Für Sicherheit sorgen." },
    { id: "c10", text: "Insulin seit 3 Tagen nicht gespritzt: 'Ich vergesse das immer'",  relevant: true,  cluster: "sicherheit",
      grund: "Non-Adhärenz bei der Insulintherapie – erfordert pflegerische Intervention (Edukation, Erinnerungshilfen).",
      clusterGrund: "Medikamenten-Non-Adhärenz ist ein zentrales Sicherheitsthema – ATL Für Sicherheit sorgen." },
    { id: "c11", text: "Stolperfallen in der Wohnung (Kabel, Teppichkante)",             relevant: true,  cluster: "sich-bewegen",
      grund: "Stolperfallen bei einer Patientin mit TEP und Herzinsuffizienz sind ein hohes Sturzrisiko.",
      clusterGrund: "Sturzgefahren in der Wohnung – ATL Sich bewegen." },
    { id: "c12", text: "Rollator steht unbenutzt in der Ecke",                           relevant: true,  cluster: "sich-bewegen",
      grund: "Das Hilfsmittel wird nicht genutzt – erhöht das Sturzrisiko und deutet auf fehlende Akzeptanz oder Schulung hin.",
      clusterGrund: "Nichtnutzung des Hilfsmittels beeinträchtigt die sichere Mobilität – ATL Sich bewegen." },
    { id: "c13", text: "Lässt das Diuretikum oft weg: 'Das bringt doch nichts'",          relevant: true,  cluster: "atmen",
      grund: "Das Auslassen des Diuretikums ist eine zentrale Ursache der Dekompensation (Ödeme, Gewichtszunahme, Orthopnoe). Die Aussage zeigt fehlendes Verständnis für den Zusammenhang – Edukation und Einnahmebegleitung sind pflegerisch steuerbar.",
      clusterGrund: "Ablehnung einer wichtigen Therapie bei Herzinsuffizienz – ATL Atmen (Flüssigkeitshaushalt)." },
    { id: "c14", text: "Tochter kommt 2x/Woche, arbeitet Vollzeit",                      relevant: true,  cluster: "essen-trinken",
      grund: "Die Tochter ist die Hauptressource für Einkauf und Haushalt, aber zeitlich begrenzt verfügbar.",
      clusterGrund: "Beeinflusst die Versorgung mit Lebensmitteln – ATL Essen und Trinken." },
    { id: "c15", text: "Mann vor 5 Jahren verstorben",                                   relevant: false, cluster: null,
      grund: "Biographischer Kontext – erklärt die Alleinlebens-Situation, aber kein aktuell steuerbares Problem.",
      clusterGrund: "" },
    { id: "c16", text: "Ungeöffnete Briefe auf dem Tisch",                               relevant: true,  cluster: "sicherheit",
      grund: "Zeichen für Überforderung im Alltag – möglicherweise werden wichtige Termine oder Rechnungen verpasst.",
      clusterGrund: "Alltagsüberforderung als Sicherheitsrisiko – ATL Für Sicherheit sorgen." },
    { id: "c17", text: "Tochter: 'Mama wird dünner im Gesicht, Beine dicker'",           relevant: true,  cluster: "essen-trinken",
      grund: "Zeigt Mangelernährung bei gleichzeitiger Flüssigkeitsretention – typisches Bild bei Herzinsuffizienz.",
      clusterGrund: "Hinweis auf Mangelernährung trotz Gewichtszunahme – ATL Essen und Trinken." },
    { id: "c18", text: "Nachbarin schaut gelegentlich vorbei",                           relevant: true, cluster: "sicherheit",
      grund: "Soziale Ressource im ambulanten Setting: niederschwellige Kontrollmöglichkeit (sieht Veränderungen, erinnert an Termine, holt Hilfe im Notfall). Pflege kann Nachbarschaftshilfe gezielt einbinden — z. B. Vereinbarung 'bei Sturz oder Atemnot Pflegedienst anrufen'.",
      clusterGrund: "Nachbarschaft ist ein Sicherheitsnetz — gehört zur ATL Für Sicherheit sorgen / Soziales Umfeld." },
  ],

  clusters: [
    { id: "atmen", name: "ATL: Atmen / Körpertemperatur regulieren", correctCues: ["c1", "c5", "c6", "c7", "c13"] },
    { id: "essen-trinken", name: "ATL: Essen und trinken", correctCues: ["c8", "c14", "c17"] },
    { id: "sich-bewegen", name: "ATL: Sich bewegen", correctCues: ["c3", "c11", "c12"] },
    { id: "sicherheit", name: "ATL: Für Sicherheit sorgen", correctCues: ["c2", "c4", "c9", "c10", "c16", "c18"] },
  ],

  pes: [
    {
      cluster: "atmen", clusterName: "Herzinsuffizienz / Flüssigkeitshaushalt",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Dekompensierte Herzinsuffizienz mit Orthopnoe und Flüssigkeitsretention", type: "P" },
        { id: "b1b", text: "Chronische Herzinsuffizienz NYHA III, unregelmäßige Einnahme des Diuretikums, fehlende Gewichtskontrolle, natriumreiche Fertiggerichte", type: "E" },
        { id: "b1c", text: "Schläft im Sessel (Orthopnoe), Beinödeme beidseits, Gewichtszunahme 3 kg/2 Wochen, Dyspnoe bei geringer Belastung", type: "S" },
        { id: "b1e", text: "Tochter kommt 2× pro Woche und ist organisatorisch unterstützend, Nachbarin zeigt Interesse, Pflegedienst kommt täglich", type: "R" },
        { id: "b1d", text: "Alleinlebend im 2. OG ohne Aufzug", type: "X" },
      ],
      explanation: "Die dekompensierte Herzinsuffizienz ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der Grunderkrankung, aber auch in der fehlenden Therapieadhärenz: Diuretikum wird ausgelassen, Gewicht nicht kontrolliert, salzreiche Fertiggerichte – alles pflegerisch beeinflussbar (Edukation, Einnahmebegleitung, Ernährung). Wichtig: Kompressionsstrümpfe wären hier keine Lösung – bei dekompensierter Herzinsuffizienz (NYHA III/IV) ist Kompressionstherapie kontraindiziert. Die <strong>Symptome</strong> (S) sind klar: Orthopnoe, Ödeme, Gewichtszunahme. Die Wohnsituation erschwert die Lage, ist aber kein Bestandteil der Pflegediagnose."
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Versorgungsdefizit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Unzureichende Ernährung bei eingeschränkter Selbstversorgung", type: "P" },
        { id: "b2b", text: "Immobilität (kann nicht einkaufen), begrenzte Unterstützung durch Tochter (2x/Woche), Fertiggerichte als Hauptnahrungsquelle", type: "E" },
        { id: "b2c", text: "Kühlschrank fast leer, abgelaufene Lebensmittel, überwiegend Fertiggerichte, Gewichtsverlust im Gesicht bei gleichzeitiger Ödembildung", type: "S" },
        { id: "b2e", text: "Tochter ist motiviert und hilft beim Einkaufen, Pflegedienst kommt täglich und kann Vorbereitungen übernehmen, Essen auf Rädern ist organisierbar", type: "R" },
        { id: "b2d", text: "Nachbarin schaut gelegentlich vorbei", type: "X" },
      ],
      explanation: "Die unzureichende Ernährung ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der eingeschränkten Selbstversorgung: Frau Petrow kommt nicht die Treppe hinunter und kann nicht einkaufen. Die <strong>Symptome</strong> (S) sind sichtbar: leerer Kühlschrank, Fertiggerichte, die Beobachtung der Tochter. Die Nachbarin ist eine Ressource, gehört aber nicht zur Pflegediagnose."
    },
    {
      cluster: "sicherheit", clusterName: "Medikamenten-Adhärenz / Alltagssicherheit",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Gefährdete Gesundheit durch Medikamenten-Non-Adhärenz und Alltagsüberforderung", type: "P" },
        { id: "b3b", text: "Komplexes Therapieregime (Insulin, Diuretikum, weitere Medikamente), kognitive Überforderung, fehlendes Verständnis für Therapiezusammenhänge", type: "E" },
        { id: "b3c", text: "Insulin 3 Tage nicht gespritzt, BZ 245 mg/dl, Diuretikum ausgelassen ('bringt nichts'), ungeöffnete Briefe", type: "S" },
        { id: "b3e", text: "Pflegedienst kommt täglich (Ausbau auf 2× täglich möglich – gut geeignet für strukturierte Medikamentengabe), Tochter interessiert und motiviert, Nachbarin schaut vorbei", type: "R" },
        { id: "b3d", text: "TEP vor 6 Wochen", type: "X" },
      ],
      explanation: "Die gefährdete Gesundheit durch Non-Adhärenz ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) sind die Komplexität des Therapieregimes und die Überforderung: Frau Petrow muss Insulin spritzen, Diuretikum und weitere Medikamente nehmen, Gewicht kontrollieren – allein, mit nur einem Pflegebesuch am Tag. Die <strong>Symptome</strong> (S) zeigen die Folgen: entgleister BZ, ausgelassenes Diuretikum, ungeöffnete Post. Die TEP ist eine Vorerkrankung, kein Bestandteil des Adhärenz-Problems."
    }
  ],

  smartZiele: [
    {
      cluster: "atmen", clusterName: "Herzinsuffizienz / Flüssigkeitshaushalt",
      diagnose: "Dekompensierte Herzinsuffizienz mit Orthopnoe und Flüssigkeitsretention",
      optionen: [
        { id: "sz1a", text: "Frau Petrow kontrolliert innerhalb von 1 Woche regelmäßig ihr Gewicht und nimmt die Wassertablette möglichst oft. Die Ödeme gehen zurück und das Gewicht steigt nicht weiter an. Die Werte werden im Pflegebericht beschrieben.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Regelmäßig“ und „möglichst oft“ kann man nicht prüfen. Das richtige Ziel legt fest: täglich morgens nüchtern wiegen, Diuretikum an mindestens 6 von 7 Tagen." },
        { id: "sz1b", text: "Frau Petrow führt innerhalb von 1 Woche eine tägliche Gewichtskontrolle durch (morgens, nüchtern) und nimmt das verordnete Diuretikum an mindestens 6 von 7 Tagen ein (Einnahme dokumentiert). Die Ödeme sind sichtbar reduziert, die Gewichtszunahme gestoppt.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Tägliches Wiegen, Diuretikum 6/7 Tagen, Ödeme reduziert. <em>Messbar:</em> Gewicht in kg, Einnahme ja/nein, Beinumfang. <em>Attraktiv:</em> Eigenverantwortung (Wiegen), nachvollziehbarer Nutzen (weniger Atemnot). <em>Realistisch:</em> 6 von 7 Tagen erlaubt eine Ausnahme. <em>Terminiert:</em> 1 Woche." },
        { id: "sz1c", text: "Frau Petrow führt innerhalb von 1 Woche eine tägliche Gewichtskontrolle durch (morgens, nüchtern) und nimmt das Diuretikum an 7 von 7 Tagen. Das Gewicht liegt nach 7 Tagen wieder bei 86 kg, die Ödeme sind vollständig verschwunden.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber 3 kg Wasser in einer Woche zu Hause abzubauen, bei vollständiger Compliance, ist bei einer dekompensierten Herzinsuffizienz nicht erreichbar und gehört in ärztliche Hand." }
      ]
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Versorgungsdefizit",
      diagnose: "Unzureichende Ernährung bei eingeschränkter Selbstversorgung",
      optionen: [
        { id: "sz2a", text: "Innerhalb von 2 Wochen ist die Lebensmittelversorgung von Frau Petrow verbessert: Sie bekommt regelmäßig warmes Essen, und die Tochter weiß, welche Lebensmittel für Herz und Diabetes geeignet sind.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Regelmäßig“ und „weiß“ sind nicht überprüfbar. Das richtige Ziel benennt: Essen auf Rädern organisiert, mind. 1 warme Mahlzeit täglich, Einkaufsliste übergeben." },
        { id: "sz2b", text: "Innerhalb von 2 Wochen ist die Lebensmittelversorgung gesichert: Essen auf Rädern ist organisiert (mind. 1 warme Mahlzeit täglich) und die Tochter erhält eine Einkaufsliste für herzgesunde, diabetesgerechte Grundnahrungsmittel.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Essen auf Rädern, 1 warme Mahlzeit, Einkaufsliste. <em>Messbar:</em> Lieferung ja/nein, Kühlschrankinhalt. <em>Attraktiv:</em> Entlastet Frau Petrow und die Tochter. <em>Realistisch:</em> Essen auf Rädern ist organisierbar. <em>Terminiert:</em> 2 Wochen." },
        { id: "sz2c", text: "Die Lebensmittelversorgung ist gesichert: Essen auf Rädern ist organisiert (mind. 1 warme Mahlzeit täglich) und die Tochter erhält eine Einkaufsliste für herzgesunde, diabetesgerechte Grundnahrungsmittel.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Konkret und realistisch – nur das „innerhalb von 2 Wochen“ fehlt. Ohne Termin bleibt offen, wann die Versorgung stehen muss." }
      ]
    },
    {
      cluster: "sicherheit", clusterName: "Medikamenten-Adhärenz / Alltagssicherheit",
      diagnose: "Gefährdete Gesundheit durch Non-Adhärenz und Alltagsüberforderung",
      optionen: [
        { id: "sz3a", text: "Innerhalb von 1 Woche ist das Medikamenten-Management verbessert: Frau Petrow vergisst das Insulin seltener, die BZ-Werte werden häufiger gemessen, und die Wohnung wird in den nächsten Wochen sicherer gestaltet. Die Tochter wird über die Absprachen informiert und in die abendliche Erinnerung einbezogen, sodass die Medikamentengabe im Alltag verlässlicher wird.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Seltener“, „häufiger“, „sicherer“ – nichts davon lässt sich prüfen. Das richtige Ziel legt fest: Pflegedienst morgens, Erinnerungshilfe abends, BZ 2x täglich, Wohnungsanpassung in 2 Wochen." },
        { id: "sz3b", text: "Innerhalb von 1 Woche ist ein Medikamenten-Management etabliert: Insulingabe wird durch den Pflegedienst (morgens) und eine vorbereitete Erinnerungshilfe (abends) sichergestellt. BZ-Werte werden 2x täglich gemessen und dokumentiert. Die Wohnungsanpassung (Stolperfallen beseitigen, Rollator bereitstellen) ist innerhalb von 2 Wochen abgeschlossen.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Insulin durch Pflegedienst, Erinnerungshilfe, BZ-Kontrolle, Wohnungsanpassung. <em>Messbar:</em> Insulin gegeben ja/nein, BZ-Werte, Stolperfallen beseitigt. <em>Attraktiv:</em> Entlastet die Patientin, statt Druck zu erzeugen. <em>Realistisch:</em> Pflegedienst kommt ohnehin täglich, abends greift die Erinnerungshilfe. <em>Terminiert:</em> 1 Woche / 2 Wochen." },
        { id: "sz3c", text: "Innerhalb von 1 Woche führt Frau Petrow ihr Medikamenten-Management wieder vollständig selbstständig durch: Sie spritzt das Insulin morgens und abends eigenständig, misst den BZ 4x täglich und dokumentiert alle Werte lückenlos. Die Wohnungsanpassung (Stolperfallen beseitigen, Rollator bereitstellen) erledigt sie ebenfalls selbstständig innerhalb von 2 Wochen.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber eine überforderte Patientin mit beginnenden kognitiven Einschränkungen wird in einer Woche nicht selbstständiger, als sie es vorher war. Das Ziel braucht Unterstützungsstrukturen." }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "atmen", clusterName: "Herzinsuffizienz / Flüssigkeitshaushalt",
      ziel: "Tägliche Gewichtskontrolle, Diuretikum 6/7 Tagen, Ödeme reduziert",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson des Frühdienstes", optionen: ["Pflegefachperson des Frühdienstes", "Tochter beim Wochenbesuch", "Hausärztin"] },
        { text: " führt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich beim Morgenbesuch (vor dem Frühstück)", optionen: ["täglich beim Morgenbesuch (vor dem Frühstück)", "einmal pro Woche", "nur bei sichtbaren Ödemen"] },
        { text: " eine " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Gewichtskontrolle durch, reicht das verordnete Diuretikum an und erklärt den Zusammenhang zwischen Wassertablette, Ödemen und Atemnot", optionen: ["Gewichtskontrolle durch, reicht das verordnete Diuretikum an und erklärt den Zusammenhang zwischen Wassertablette, Ödemen und Atemnot", "Gewichtskontrolle durch und erhöht selbst die Diuretika-Dosis", "Gewichtskontrolle durch und legt Kompressionsstrümpfe gegen die Ödeme an"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich, konsistent zur gleichen Zeit", optionen: ["täglich, konsistent zur gleichen Zeit", "nur 3× pro Woche", "nur bei sichtbarer Verschlechterung"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Gewichtsprotokoll in der Pflegedokumentation (Grenzwert: bei > 2 kg in 3 Tagen oder zunehmender Atemnot Hausärztin informieren)", optionen: ["mit dem Gewichtsprotokoll in der Pflegedokumentation (Grenzwert: bei > 2 kg in 3 Tagen oder zunehmender Atemnot Hausärztin informieren)", "mit dem Notizbuch der Patientin", "ganz ohne Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig erklärend, mit konkretem Bezug zur Atemnot im Alltag", optionen: ["ruhig erklärend, mit konkretem Bezug zur Atemnot im Alltag", "knapp anweisend, ohne weitere Erklärung", "mit Nachdruck, notfalls auch gegen ihren Willen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson Frühdienst – tägliche standardisierte Kontrolle, nicht die Tochter 2x/Woche), <strong>Wann</strong> (morgens nüchtern – nur so sind die Werte vergleichbar), <strong>Was</strong> (Gewichtskontrolle + Diuretikum anreichen + Edukation – die Einnahme wird mit Erklärung verbunden: 'Die Wassertablette holt das Wasser aus den Beinen und der Lunge, dann bekommen Sie besser Luft'. Achtung: Kompressionsstrümpfe sind bei dekompensierter Herzinsuffizienz NYHA III/IV kontraindiziert – das zusätzlich mobilisierte Volumen belastet das Herz. Die Dosis selbst zu ändern ist ärztliche Aufgabe), <strong>Wie oft</strong> (täglich, gleiche Zeit – Konsistenz ist der Schlüssel für vergleichbare Messwerte und zur Gewöhnung an das Ritual), <strong>Womit</strong> (Gewichtsprotokoll mit Grenzwert – > 2 kg in 3 Tagen ist das Warnzeichen aus der Herzinsuffizienz-Leitlinie; die akute Dekompensation heute wird ohnehin sofort der Hausärztin gemeldet), <strong>Wie</strong> (ruhig erklärend, mit Alltagsbezug – 'Das bringt doch nichts' zeigt, dass der Zusammenhang erklärt werden muss). Ziel der Maßnahme: Flüssigkeitseinlagerungen frühzeitig erkennen und die Adhärenz bei der Diuretikatherapie fördern."
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Versorgungsdefizit",
      ziel: "Essen auf Rädern, 1 warme Mahlzeit, Einkaufsliste für Tochter",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (in Absprache mit Sozialdienst und Tochter)", optionen: ["Pflegefachperson (in Absprache mit Sozialdienst und Tochter)", "Tochter allein", "Nachbarin"] },
        { text: " organisiert " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "innerhalb der ersten Woche", optionen: ["innerhalb der ersten Woche", "wenn der Kühlschrank ganz leer ist", "beim nächsten Pflegegradgutachten"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Essen auf Rädern (natriumarme, diabetesgerechte Kost), erstellt eine Einkaufsliste mit der Tochter und prüft beim Hausbesuch den Kühlschrankinhalt", optionen: ["Essen auf Rädern (natriumarme, diabetesgerechte Kost), erstellt eine Einkaufsliste mit der Tochter und prüft beim Hausbesuch den Kühlschrankinhalt", "einen Termin bei der Ernährungsberatung in der Klinik", "einen Vorrat an Fertiggerichten"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich 1 warme Mahlzeit durch Essen auf Rädern, 2× wöchentlich Kühlschrank-Check beim Hausbesuch", optionen: ["täglich 1 warme Mahlzeit durch Essen auf Rädern, 2× wöchentlich Kühlschrank-Check beim Hausbesuch", "nur dreimal pro Woche", "nur einmal monatlich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Pflegebericht und Maßnahmenplan (inkl. Info an die Hausärztin)", optionen: ["mit dem Pflegebericht und Maßnahmenplan (inkl. Info an die Hausärztin)", "nur mit dem Notizbuch der Patientin", "nur mündlich, ohne Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "zuverlässig organisiert und in enger Absprache mit der Tochter", optionen: ["zuverlässig organisiert und in enger Absprache mit der Tochter", "spontan, ohne feste Absprachen", "über den Kopf der Tochter hinweg"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson mit Sozialdienst und Tochter – interprofessionelle Koordination in der ambulanten Pflege), <strong>Wann</strong> (erste Woche – die Ernährungssituation ist akut schlecht), <strong>Was</strong> (Essen auf Rädern + Einkaufsliste + Kühlschrankkontrolle – natriumarm wegen Herzinsuffizienz, diabetesgerecht wegen Diabetes), <strong>Wie oft</strong> (täglich Mahlzeit, zweimal pro Woche Check – regelmäßigkeit sichert die Versorgung und ermöglicht Monitoring), <strong>Womit</strong> (Pflegebericht mit Info an Hausärztin), <strong>Wie</strong> (zuverlässig, in enger Absprache mit der Tochter – die Tochter kann nicht allein die Versorgung leisten). Ziel der Maßnahme: eine regelmäßige, herzgesunde Ernährung sicherstellen und die Tochter gezielt entlasten."
    },
    {
      cluster: "sicherheit", clusterName: "Medikamenten-Adhärenz / Alltagssicherheit",
      ziel: "Insulin durch Pflegedienst, Erinnerungshilfe, BZ-Kontrolle, Wohnungsanpassung",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (morgens) und Patientin mit Erinnerungshilfe (abends)", optionen: ["Pflegefachperson (morgens) und Patientin mit Erinnerungshilfe (abends)", "nur die Patientin selbst", "Tochter per Telefon"] },
        { text: " stellt die Insulingabe sicher: " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "morgens durch den Pflegedienst, abends durch eingerichteten Smart-Pen / Erinnerungsanruf der Tochter", optionen: ["morgens durch den Pflegedienst, abends durch eingerichteten Smart-Pen / Erinnerungsanruf der Tochter", "nur morgens, abends wird das Insulin weggelassen", "3x täglich durch den Pflegedienst"] },
        { text: ". Die Pflegefachperson " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "misst den BZ, injiziert Insulin, schult die Patientin schrittweise in der Selbstkontrolle und prüft die Wohnung auf Stolperfallen", optionen: ["misst den BZ, injiziert Insulin, schult die Patientin schrittweise in der Selbstkontrolle und prüft die Wohnung auf Stolperfallen", "misst den BZ und legt die Insulin-Dokumentation auf den Tisch", "ruft die Hausärztin an und überträgt die Insulingabe"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich morgens und abends für BZ-Messung, täglich Wohnungsprüfung beim Morgenbesuch, wöchentliche Schulung", optionen: ["täglich morgens und abends für BZ-Messung, täglich Wohnungsprüfung beim Morgenbesuch, wöchentliche Schulung", "nur dreimal pro Woche", "nur einmal monatlich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem BZ-Tagebuch (doppelt: Exemplar bei Patientin und im Pflegedienst) und dem Maßnahmenplan", optionen: ["mit dem BZ-Tagebuch (doppelt: Exemplar bei Patientin und im Pflegedienst) und dem Maßnahmenplan", "nur mit der Pflegedienstakte", "ganz ohne schriftliche Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "schrittweise anleitend, mit wachsender Eigenverantwortung der Patientin", optionen: ["schrittweise anleitend, mit wachsender Eigenverantwortung der Patientin", "vollständig übernehmend, ohne die Patientin einzubeziehen", "einmalig erklärend und danach sich selbst überlassen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegedienst morgens + Patientin mit Hilfe abends – geteilte Verantwortung, schrittweise Befähigung), <strong>Wann</strong> (morgens Pflegedienst, abends Erinnerungshilfe – nutzt die vorhandenen Besuchszeiten und baut Selbstständigkeit auf), <strong>Was</strong> (BZ-Messung, Insulin, Schulung, Wohnungscheck – vier Maßnahmen, die zusammen die Sicherheit erhöhen. Die Schulung ist Patientenedukation: nicht alles auf einmal, sondern schrittweise), <strong>Wie oft</strong> (täglich für BZ und Medikamente, wöchentliche Schulung – Häufigkeit sichert die Adhärenz und ermöglicht den Lernprozess), <strong>Womit</strong> (doppeltes BZ-Tagebuch – Patientin sieht ihre Werte, Pflegedienst hat die Übersicht, Hausärztin kann beim nächsten Besuch einsehen), <strong>Wie</strong> (schrittweise anleitend, mit wachsender Eigenverantwortung – Ziel ist Befähigung, nicht Abhängigkeit). Ziel der Maßnahme: die BZ-Einstellung sichern, Eigenständigkeit fördern und das Sturzrisiko in der Wohnung senken."
    }
  ],

  evaluation: [
    {
      cluster: "atmen", clusterName: "Herzinsuffizienz / Flüssigkeitshaushalt",
      ziel: "Tägliche Gewichtskontrolle, Diuretikum 6/7 Tagen, Ödeme reduziert",
      verlauf: "Tag 7: Die Hausärztin wurde am ersten Tag über die Dekompensation informiert und hat die Diuretika-Dosis angepasst. Frau Petrow wird seit einer Woche täglich gewogen. Das Gewicht ist von 89 kg auf 87,5 kg gesunken. Das Diuretikum hat sie an 6 von 7 Tagen genommen – an einem Tag sagte sie: 'Heute nicht, ich hatte Besuch und wollte nicht dauernd raus.' Die Beinödeme sind sichtbar reduziert. Sie hat gestern gesagt: 'Ich glaube, die Wassertablette hilft doch ein bisschen.' Nachts schläft sie mit 2 Kissen im Bett, nicht mehr im Sessel.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Alle Teilziele sind erreicht: tägliche Gewichtskontrolle (läuft), Diuretikum 6/7 Tagen (genau wie geplant), Gewicht gesunken (89 auf 87,5 kg), Ödeme sichtbar reduziert, schläft wieder im Bett. Die Aussage zeigt beginnende Einsicht.", "Teilweise erreicht": "Etwas zu vorsichtig! 6/7 Tagen war exakt das Ziel, Gewicht sinkt, Ödeme reduziert, schläft im Bett statt im Sessel. Alle Zielkriterien sind messbar erreicht.", "Nicht erreicht": "Deutlich zu streng: Von 89 auf 87,5 kg, Diuretikum 6/7, Ödeme reduziert, schläft im Bett – das sind klare Verbesserungen." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Maßnahme wirkt – Gewicht sinkt, Ödeme besser, das Diuretikum wird akzeptiert. Jetzt die Routine stabilisieren und die Edukation fortsetzen ('helfen doch ein bisschen' zeigt beginnende Einsicht).", "Anpassen": "Die Maßnahme zeigt vollen Erfolg nach nur einer Woche. Anpassung wäre verfrüht – erst die positive Entwicklung festigen.", "Beenden": "Herzinsuffizienz ist chronisch – Gewichtskontrolle und Einnahmebegleitung müssen dauerhaft fortgeführt werden. Beenden würde den Erfolg gefährden." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Die Ödeme sind weg, das Diuretikum kann weggelassen werden." },
            { id: "bg1b", text: "Die Maßnahme zeigt Wirkung und die Patientin entwickelt Verständnis für den Zusammenhang. Gewichtskontrolle und Einnahmebegleitung werden als Dauertherapie fortgeführt." },
            { id: "bg1c", text: "Das Gewicht ist noch nicht bei 86 kg, deshalb muss die Diuretika-Dosis erhöht werden." }
          ],
          feedback: { "bg1a": "Die Ödeme sind reduziert, nicht weg. Diuretika bei Herzinsuffizienz sind eine Dauertherapie – und ob sie reduziert werden, entscheidet die Ärztin, nicht die Pflege.", "bg1b": "Genau! Der Erfolg muss stabilisiert und als Dauertherapie etabliert werden. Die Edukation wirkt: von 'bringt doch nichts' zu 'helfen doch ein bisschen' ist ein Einstellungswandel.", "bg1c": "Diuretika sind ärztliche Verordnung, nicht pflegerische Maßnahme. Die pflegerische Intervention (Einnahmebegleitung, Edukation, Gewichtskontrolle) wirkt – das ist die Erfolgsstory." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung / Versorgungsdefizit",
      ziel: "Essen auf Rädern, 1 warme Mahlzeit, Einkaufsliste für Tochter",
      verlauf: "Tag 14: Essen auf Rädern wurde in der ersten Woche organisiert und läuft seit 5 Tagen. Frau Petrow bekommt natriumarme, diabetesgerechte Kost. Sie isst die warme Mahlzeit meist ganz auf und sagt: 'Es schmeckt besser als die Fertiggerichte.' Die Tochter hat die Einkaufsliste und bringt nun gezielt Joghurt, Obst und Vollkornbrot mit. Der Kühlschrank ist gefüllt. Abgelaufene Lebensmittel wurden entsorgt.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Essen auf Rädern läuft (1 warme Mahlzeit täglich), Tochter hat Einkaufsliste und bringt passende Lebensmittel, Kühlschrank ist gefüllt, keine abgelaufenen Sachen mehr. Alle Zielkriterien erfüllt.", "Teilweise erreicht": "Alle drei Teilziele sind messbar erreicht: Essen auf Rädern läuft, Einkaufsliste funktioniert, Kühlschrank gefüllt. Das ist vollständig.", "Nicht erreicht": "Die Versorgung ist gesichert: warme Mahlzeit täglich, Kühlschrank gefüllt, Tochter kauft gezielt ein. Das Ziel ist klar erreicht." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die Grundversorgung steht, aber jetzt kann der nächste Schritt kommen: Ernährungsedukation (natriumarm, diabetesgerecht), Trinkprotokoll, Gewichtsverlauf beobachten.", "Anpassen": "Richtig! Die Versorgung ist gesichert – jetzt den Fokus auf Ernährungsqualität legen: Edukation zu natriumarmer Kost, Flüssigkeitsbilanz besprechen, Tochter in Ernährungsberatung einbeziehen.", "Beenden": "Die Lieferung läuft, aber Ernährungsedukation und Monitoring müssen weitergehen. Ohne Begleitung könnten alte Muster zurückkehren." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Die Ernährung ist gesichert, das Thema ist abgeschlossen." },
            { id: "bg2b", text: "Die Versorgung funktioniert. Nächster Schritt: Ernährungsedukation zu Natrium und Diabetes, Einbeziehung der Tochter, Monitoring des Ernährungszustands." },
            { id: "bg2c", text: "Essen auf Rädern ist zu teuer, die Tochter soll die Versorgung komplett übernehmen." }
          ],
          feedback: { "bg2a": "Die Versorgung steht, aber Frau Petrow versteht noch nicht den Zusammenhang zwischen Ernährung, Herzinsuffizienz und Diabetes. Edukation muss folgen.", "bg2b": "Genau! Versorgung gesichert, jetzt Wissen aufbauen. In der ambulanten Pflege ist Edukation der Schlüssel zur Selbstständigkeit.", "bg2c": "Die Tochter arbeitet Vollzeit – die alleinige Versorgung ist nicht zumutbar. Essen auf Rädern wird von der Pflegekasse bezuschusst." }
        }
      }
    },
    {
      cluster: "sicherheit", clusterName: "Medikamenten-Adhärenz / Alltagssicherheit",
      ziel: "Insulin durch Pflegedienst, Erinnerungshilfe, BZ-Kontrolle, Wohnungsanpassung",
      verlauf: "Tag 14: Das Insulin wird morgens zuverlässig durch den Pflegedienst verabreicht. Abends hat Frau Petrow einen Wecker gestellt und spritzt sich 'meistens' selbst – 2x in 2 Wochen vergessen. BZ-Werte: morgens 130-170 mg/dl (vorher 245), abends 150-200 mg/dl. Die Stolperfallen in der Wohnung wurden beseitigt (Kabel mit Kabelkanal, Teppichkante mit Klebeband). Der Rollator steht neben dem Sessel. Sie nutzt ihn für den Weg zum Bad, nicht aber in der Küche.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast! BZ deutlich verbessert, Wohnungsanpassung erfolgt. Aber: 2x vergessen in 2 Wochen zeigt, dass die Abenddosis noch nicht zuverlässig ist. Der Rollator wird nicht durchgehend genutzt.", "Teilweise erreicht": "Richtig! Große Fortschritte: BZ von 245 auf 130-170, Stolperfallen beseitigt, Rollator teilweise genutzt. Aber: Abenddosis noch nicht 100% zuverlässig (2x vergessen), Rollator-Nutzung nicht konsequent. Gute Richtung, aber noch Optimierungsbedarf.", "Nicht erreicht": "Genauer hinsehen: Von BZ 245 auf 130-170, Wohnung angepasst, Rollator teilweise genutzt – das sind erhebliche Verbesserungen. Auch wenn nicht alles perfekt ist: der Weg stimmt." }
        },
    massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
  feedback: { 
    "Beibehalten": "Die Grundstruktur funktioniert, aber die Abenddosis ist noch nicht sicher und der Rollator wird nicht überall genutzt. Hier muss pflegerisch nachgesteuert werden.", 
    "Anpassen": "Richtig! Morgens-Insulin: funktioniert, beibehalten. Abends: Da die Selbstverwaltung nicht sicher ist, wird der Pflegedienst künftig zweimal täglich (auch abends) verordnet. Rollator: Schulung zur Nutzung in der Küche, ggf. Physiotherapie einbeziehen.", 
    "Beenden": "Die Abenddosis ist noch nicht zuverlässig und der Rollator wird nicht konsequent genutzt – Beenden wäre fahrlässig." 
  }
},
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Der BZ ist normalisiert, die Insulingabe kann komplett an die Patientin übergeben werden." },
            { id: "bg3b", text: "Das Morgens-Management funktioniert. Für den Abend wird die Erinnerungshilfe optimiert (Medikamentendose mit Timer). Für den Rollator wird eine Physiotherapie-Einheit zur Schulung in der Wohnung organisiert." },
            { id: "bg3c", text: "Die Patientin ist nicht adhärent, der Pflegedienst muss 3x täglich kommen." }
          ],
          feedback: { "bg3a": "130-170 mg/dl ist besser, aber noch nicht optimal. Und sie vergisst die Abenddosis noch gelegentlich – komplette Übergabe ist zu früh.", "bg3b": "Genau! Erfolge sichern (morgens), Schwachstellen gezielt beheben (abends: bessere Erinnerungshilfe, Rollator: Physiotherapie). Das ist ambulante Pflege: schrittweise Befähigung.", "bg3c": "2x vergessen in 2 Wochen ist keine generelle Non-Adhärenz. 3x täglich Pflegedienst wäre Überversorgung und fördert Abhängigkeit statt Selbstständigkeit." }
        }
      }
    }
  ],
};


// Fallauswahl: Jeder Fall wird erst gespielt, bevor einer wiederholt wird
const fall6 = {
  id: "weber-chirurgie",
  titel: "Herr Thomas Weber, 48 Jahre",
  setting: "Akutpflege / Chirurgie",
  schwierigkeit: "mittel",
  text: `Herr Thomas Weber (48 Jahre) wurde vor zwei Tagen wegen eines Darmkrebses (Kolonkarzinom) operiert – dabei wurde ein Teil des Dickdarms entfernt (Hemikolektomie rechts). Er befindet sich auf der chirurgischen Normalstation (Bauchoperationen). Zur Schmerztherapie lag ein Schmerzkatheter an der Wirbelsäule (Periduralkatheter / PDK), der heute Morgen wegen Verrutschens (Dislokation) vorzeitig entfernt wurde. Er erhält nun Schmerzmittel nach ärztlicher Bedarfsanordnung (Paracetamol, Novaminsulfon, Oxycodon b.B.).

Bei der Übergabe berichtet der Frühdienst: Herr Weber habe nachts sehr unruhig geschlafen und immer wieder gestöhnt.
Als du das Zimmer betrittst, liegt Herr Weber flach und völlig angespannt auf dem Rücken. Auf die Frage nach Schmerzen presst er hervor: 'Es zerreißt mich, 7 von 10!' Er atmet sehr flach und oberflächlich (Schonatmung – er vermeidet tiefes Atmen, um keine Schmerzen auszulösen). Die Vitalzeichen zeigen: RR 145/95 mmHg, Puls 102/min, Temperatur 37,8 °C. Er schwitzt stark und das Flügelhemd ist feucht.

Du bittest ihn, sich für die Körperpflege aufzusetzen und tief durchzuatmen. Er wehrt panisch ab: 'Nein, bloß nicht bewegen! Wenn ich aufstehe oder huste, reißt meine Naht auf!' Der Bauchverband ist jedoch trocken und völlig intakt. Seine Beine hat er seit gestern kaum bewegt, die Medizinischen Thromboseprophylaxestrümpfe (MTPS) rutschen leicht.
Er arbeitet als Buchhalter und spielt in seiner Freizeit gerne Schach. Seine Frau kommt täglich zu Besuch.`,

  cues: [
    { id: "c1",  text: "48 Jahre, Buchhalter, spielt Schach",                          relevant: false, cluster: null,
      grund: "Demographische und soziale Informationen, die für die akute postoperative Pflegeplanung in diesem Moment irrelevant sind.",
      clusterGrund: "" },
    { id: "c2",  text: "2. Tag nach Hemikolektomie rechts (große Bauch-OP)",           relevant: true,  cluster: "sich-bewegen",
      grund: "Die Bauch-OP ist der Ausgangspunkt für die Schmerzen, die Bewegungseinschränkung und die Risiken.",
      clusterGrund: "Das OP-Trauma im Bauchraum schränkt die Mobilität massiv ein – ATL Sich bewegen." },
    { id: "c3",  text: "PDK heute Morgen vorzeitig entfernt",                          relevant: true,  cluster: "schmerz",
      grund: "Erklärt den plötzlichen Wirkverlust der Analgesie und die Schmerzspitze am Morgen.",
      clusterGrund: "Fehlende regionale Schmerzausschaltung betrifft das Wohlbefinden und die Sicherheit." },
    { id: "c4",  text: "Schmerzangabe: NRS 7/10 ('Es zerreißt mich')",                  relevant: true,  cluster: "schmerz",
      grund: "Ein NRS-Wert von 7 ist ein akutes Handlungssignal für das Schmerzmanagement.",
      clusterGrund: "Ausdruck von akuten starken Schmerzen – ATL Kommunizieren / Für Sicherheit sorgen (Schmerz)." },
    { id: "c5",  text: "Atmet sehr flach und oberflächlich (Schonatmung)",             relevant: true,  cluster: "atmen",
      grund: "Schonatmung birgt ein massives Risiko für Atelektasen und eine postoperative Pneumonie.",
      clusterGrund: "Direkte Beeinträchtigung der Lungenbelüftung – ATL Atmen." },
    { id: "c6",  text: "Temperatur 37,8 °C (leicht erhöht)",                            relevant: true,  cluster: "atmen",
      grund: "Subfebrile Temperatur kann postoperativ normal sein, aber auch ein erstes Zeichen für Pneumonie oder Wundinfektion.",
      clusterGrund: "Beeinflusst die Temperaturregulation und weist ggf. auf Komplikationen der Atmung hin – ATL Körpertemperatur regulieren / Atmen." },
    { id: "c7",  text: "Schwitzt stark, feuchtes Hemd",                                relevant: true,  cluster: "schmerz",
      grund: "Schwitzen ist hier primär ein vegetatives Zeichen für starke Schmerzen und körperlichen Stress.",
      clusterGrund: "Vegetative Begleitsymptomatik des starken Schmerzes – ATL Für Sicherheit sorgen (Schmerz)." },
    { id: "c8",  text: "RR 145/95 mmHg, Puls 102/min",                                  relevant: true,  cluster: "schmerz",
      grund: "Tachykardie und erhöhter Blutdruck sind (bei fehlender kardialer Vorgeschichte) klassische vegetative Schmerzreaktionen.",
      clusterGrund: "Messbare körperliche Reaktion auf den nicht therapierten Schmerz – ATL Für Sicherheit sorgen." },
    { id: "c9",  text: "Panik bei Mobilisation ('Naht reißt auf!')",                   relevant: true,  cluster: "sich-bewegen",
      grund: "Die unbegründete Angst blockiert die dringend nötige Frühmobilisation.",
      clusterGrund: "Angst verhindert die selbstständige und pflegerisch angeleitete Bewegung – ATL Sich bewegen." },
    { id: "c10", text: "Angst vor dem Husten",                                          relevant: true,  cluster: "atmen",
      grund: "Fehlendes Abhusten erhöht das Pneumonierisiko weiter. Patient braucht Anleitung (Hustenschutz).",
      clusterGrund: "Angst behindert das Sekretmanagement der Lunge – ATL Atmen." },
    { id: "c11", text: "Liegt flach und angespannt auf dem Rücken",                     relevant: true,  cluster: "sich-bewegen",
      grund: "Die angespannte Haltung verstärkt muskuläre Verspannungen und zeigt Immobilität.",
      clusterGrund: "Ausdruck der schmerzbedingten Immobilität – ATL Sich bewegen." },
    { id: "c12", text: "Beine seit gestern kaum bewegt",                                relevant: true,  cluster: "sich-bewegen",
      grund: "Fehlende Wadenmuskelpumpe ist ein Hauptrisikofaktor für tiefe Beinvenenthrombosen (TVT).",
      clusterGrund: "Fehlende Beinbewegung erfordert dringend Thromboseprophylaxe – ATL Sich bewegen." },
    { id: "c13", text: "Medizinische Thromboseprophylaxestrümpfe (MTPS) rutschen leicht",                 relevant: true,  cluster: "sich-bewegen",
      grund: "Rutschende Strümpfe verlieren ihre Wirkung und können als Einschnürung sogar das Thromboserisiko erhöhen.",
      clusterGrund: "Ein Prophylaxe-Risiko – gehört zur Unterstützung bei der ATL Sich bewegen." },
    { id: "c14", text: "Bauchverband trocken und intakt",                               relevant: true,  cluster: "schmerz",
      grund: "Wichtiger objektiver Hinweis, dass chirurgisch alles in Ordnung ist und die Angst des Patienten unbegründet ist.",
      clusterGrund: "Wichtig für die Argumentation bei der Schmerz- und Angstedukation – ATL Kommunizieren / Für Sicherheit sorgen." },
    { id: "c15", text: "Frau kommt täglich zu Besuch",                                  relevant: true,  cluster: "schmerz",
      grund: "Soziale Ressource — wichtig für Motivation bei der Mobilisation, Schmerzedukation und Angstabbau. Pflege kann die Ehefrau gezielt einbeziehen (z. B. ablenkend bei Mobilisation, gemeinsame Gespräche zur Wundsorge).",
      clusterGrund: "Bezugsperson als Sicherheits- und Motivationsfaktor — gehört zur ATL Für Sicherheit sorgen / Kommunizieren." },
    { id: "c16", text: "Schmerzmittel-Bedarfsanordnung liegt vor",                      relevant: true,  cluster: "schmerz",
      grund: "Bei NRS 7/10 nach PDK-Entfernung ist die Bedarfsmedikation der erste pflegerische Hebel. Pflege beurteilt die Indikation, fordert die Medikation an und überwacht Wirkung und Nebenwirkungen — eine Kerntätigkeit, kein Hintergrund.",
      clusterGrund: "Schmerztherapie und Bedarfsmedikation gehören zur ATL Für Sicherheit sorgen / Schmerz." },
  ],

  clusters: [
    { id: "schmerz", name: "ATL: Für Sicherheit sorgen / Schmerz", correctCues: ["c3", "c4", "c7", "c8", "c14", "c15", "c16"] },
    { id: "atmen", name: "ATL: Atmen / Körpertemperatur regulieren", correctCues: ["c5", "c6", "c10"] },
    { id: "sich-bewegen", name: "ATL: Sich bewegen", correctCues: ["c2", "c9", "c11", "c12", "c13"] },
  ],

  pes: [
    {
      cluster: "schmerz", clusterName: "Akuter postoperativer Schmerz",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Akuter Schmerz mit starken vegetativen Begleitreaktionen", type: "P" },
        { id: "b1b", text: "Bauch-OP (OP-Wunde) und plötzlicher Wegfall der Analgesie durch entfernten Periduralkatheter", type: "E" },
        { id: "b1c", text: "NRS 7/10, starkes Schwitzen, RR 145/95 mmHg, Puls 102/min", type: "S" },
        { id: "b1e", text: "Ehefrau kommt täglich, Patient ist hochmotiviert (ansonsten aktiv), Bedarfsmedikation ist verordnet und verfügbar", type: "R" },
        { id: "b1d", text: "Angst, dass die Naht reißt", type: "X" },
      ],
      explanation: "Der akute Schmerz ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) sind die frische OP-Wunde gepaart mit dem Verlust des schmerzausschaltenden PDKs. Die <strong>Symptome</strong> (S) sind sowohl subjektiv (NRS 7) als auch objektiv messbar (RR, Puls, Schwitzen). Die Angst vor dem Nahtriss ist ein Problem für die Mobilisation, aber nicht die Ursache des Wundschmerzes."
    },
    {
      cluster: "atmen", clusterName: "Atmung / Pneumonierisiko",
      prioritaet: "Potenzielles Problem",
      bausteine: [
        { id: "b2a", text: "Gefahr einer Lungenkomplikation (Pneumonie/Atelektasen) durch beeinträchtigte Atemfunktion", type: "P" },
        { id: "b2b", text: "Schmerzbedingte Schonatmung und Zurückhalten von Hustenstoß wegen Schmerzangst", type: "E" },
        { id: "b2c", text: "Hauseigene Risikoeinschätzung Pneumonie/Atelektase, Tag 2: 3 von 3 Risikofaktoren erfüllt (flache Schonatmung, vermiedener Hustenstoß, subfebrile Temperatur 37,8 °C) = erhöhtes Risiko", type: "S" },
        { id: "b2e", text: "Bauchverband ist trocken und intakt (objektiver Beweis für Wundsicherheit), Patient ist intelligent und kann Techniken verstehen (Buchhalter, spielt Schach)", type: "R" },
        { id: "b2d", text: "Bauchverband ist trocken und intakt", type: "X" },
      ],
      explanation: "Die Gefahr der Lungenkomplikation (Pneumonierisiko) ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen im Schmerz: Es tut weh, also atmet er nicht tief ein und hustet nicht ab. Bei potenziellen Problemen gibt es keine Symptome im eigentlichen Sinn, sondern eine <strong>Risikoeinschätzung</strong> (S) mit Datum und Einstufung - hier: 3 von 3 Risikofaktoren erfüllt, erhöhtes Risiko. Der trockene Verband zeigt, dass die Wunde okay ist, gehört aber nicht in die Atem-Diagnose."
    },
    {
      cluster: "sich-bewegen", clusterName: "Immobilität / Thromboserisiko",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Beeinträchtigte körperliche Mobilität und hohes Thromboserisiko", type: "P" },
        { id: "b3b", text: "Starke Wundschmerzen, große OP-Höhle, unbegründete Angst vor einer Nahtdehiszenz ('Aufreißen')", type: "E" },
        { id: "b3c", text: "Liegt flach und angespannt, bewegt Beine nicht, weigert sich aufzustehen, MTPS rutschen", type: "S" },
        { id: "b3e", text: "Patient ist jung (48 Jahre) und vorher aktiv (Schach, mentale Agilität), Ehefrau zur Unterstützung vorhanden, Beruf ermöglicht Genesungszeit", type: "R" },
        { id: "b3d", text: "Puls 102/min", type: "X" },
      ],
      explanation: "Die beeinträchtigte Mobilität (mit Thromboserisiko) ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) sind neben dem Schmerz vor allem die Panik des Patienten, dass die OP-Naht aufreißt. Die <strong>Symptome</strong> (S) sind das absolute Vermeiden von Bewegung und die nicht korrekt sitzende Prophylaxe (MTPS). Ergänzend läuft die ärztlich verordnete medikamentöse Thromboseprophylaxe (Heparin s.c.). Der hohe Puls ist ein Schmerzzeichen, kein primäres Mobilitätssymptom."
    }
  ],

  smartZiele: [
    {
      cluster: "schmerz", clusterName: "Akuter postoperativer Schmerz",
      diagnose: "Akuter Schmerz mit starken vegetativen Begleitreaktionen",
      optionen: [
        { id: "sz1a", text: "Herr Weber äußert nach Gabe der Bedarfsmedikation zeitnah eine spürbare Schmerzlinderung. Seine Körperhaltung ist entspannter, und die vegetativen Begleitreaktionen gehen zurück.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Zeitnah“ und „spürbar“ sind keine Kriterien. Das richtige Ziel nennt: innerhalb von 45 Minuten, NRS < 4/10 – so lässt sich die Wirksamkeit der Bedarfsmedikation tatsächlich evaluieren." },
        { id: "sz1b", text: "Herr Weber äußert innerhalb von 45 Minuten nach Gabe der Bedarfsmedikation eine Schmerzlinderung auf NRS < 4/10. Seine Körperhaltung ist entspannter, Tachykardie und Schwitzen sind rückläufig.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Schmerzlinderung, Körperhaltung, Parameter. <em>Messbar:</em> NRS < 4, Pulsrückgang. <em>Attraktiv:</em> Erträglicher Schmerz. <em>Realistisch:</em> 45 Minuten entsprechen der Wirklatenz von Medikamenten wie Oxycodon oder Novamin. <em>Terminiert:</em> 45 Minuten." },
        { id: "sz1c", text: "Herr Weber ist innerhalb von 15 Minuten nach Gabe der Bedarfsmedikation vollständig schmerzfrei (NRS 0/10), Puls und Blutdruck liegen im Normbereich, und er schläft die restliche Nacht ohne Unterbrechung durch.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber vollständige Schmerzfreiheit in 15 Minuten am ersten postoperativen Tag ist pharmakologisch nicht erreichbar. Realistisch ist Linderung auf ein erträgliches Maß (NRS < 4)." }
      ]
    },
    {
      cluster: "atmen", clusterName: "Atmung / Pneumonierisiko",
      diagnose: "Gefahr einer Pneumonie durch Schonatmung",
      optionen: [
        { id: "sz2a", text: "Herr Weber atmet unter Schmerzschutz und nach Anleitung innerhalb der heutigen Schicht regelmäßig tief in den Bauch, ohne dass der Schmerz unerträglich wird. Die Atemübungen werden im Pflegebericht beschrieben.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Regelmäßig tief“ – wie oft, wie viele? Das richtige Ziel sagt: stündlich 5 tiefe Atemzüge. Nur so lässt sich am Schichtende prüfen, ob die Prophylaxe durchgeführt wurde." },
        { id: "sz2b", text: "Herr Weber führt unter Schmerzschutz und nach Anleitung innerhalb der heutigen Schicht stündlich 5 tiefe Atemzüge in den Bauch durch, ohne dass der Schmerz unerträglich wird.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 5 tiefe Atemzüge in den Bauch. <em>Messbar:</em> 5x stündlich. <em>Attraktiv:</em> 'Unter Schmerzschutz' nimmt die Angst. <em>Realistisch:</em> Kleine Intervalle (5 Atemzüge) strengen nicht zu sehr an. <em>Terminiert:</em> Heute / stündlich." },
        { id: "sz2c", text: "Herr Weber führt unter Schmerzschutz innerhalb der heutigen Schicht stündlich 20 tiefe Atemzüge mit dem Atemtrainer durch, hustet dabei kräftig ab und benötigt ab morgen keine Atemunterstützung mehr.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Konkret, messbar, terminiert – aber 20 tiefe Atemzüge pro Stunde mit kräftigem Abhusten bei akutem Wundschmerz am ersten Tag überfordern. Dosierung muss zur Schmerzsituation passen." }
      ]
    },
    {
      cluster: "sich-bewegen", clusterName: "Immobilität / Thromboserisiko",
      diagnose: "Beeinträchtigte Mobilität und hohes Thromboserisiko",
      optionen: [
        { id: "sz3a", text: "Herr Weber mobilisiert sich heute Vormittag (ca. 30 Min nach Analgesie) mit pflegerischer Anleitung in den Stand und geht allein bis zum Ende des Flurs und zurück. Er führt im Bett stündlich 10 Venenpump-Übungen (Fußkreisen) durch.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber allein über den gesamten Flur am ersten postoperativen Tag ist bei NRS 8 und Kreislaufreaktion ein Sturzrisiko. Erster Schritt ist der Stuhlsitz, nicht der Flur." },
        { id: "sz3b", text: "Herr Weber mobilisiert sich mit pflegerischer Anleitung in den Stuhlsitz, sobald die Analgesie wirkt. Er führt im Bett Venenpump-Übungen (Fußkreisen) durch und trägt die Thromboseprophylaxestrümpfe korrekt.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em> und nicht <em>messbar</em>.</strong> „Sobald die Analgesie wirkt“ ist kein Zeitpunkt, und wie oft Venenpumpen? Das richtige Ziel sagt: heute Vormittag, stündlich 10 Übungen." },
        { id: "sz3c", text: "Herr Weber mobilisiert sich heute Vormittag (ca. 30 Min nach Analgesie) mit pflegerischer Anleitung in den Stuhlsitz. Er führt im Bett stündlich 10 Venenpump-Übungen (Fußkreisen) durch.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Stuhlsitz, Venenpumpe. <em>Messbar:</em> 10 Übungen stündlich. <em>Attraktiv:</em> Timing ist mit Analgesie abgestimmt. <em>Realistisch:</em> Stuhlsitz (und Fußkreisen) sind am 2. Tag post-OP machbar. <em>Terminiert:</em> Heute Vormittag / stündlich." }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "schmerz", clusterName: "Akuter postoperativer Schmerz",
      ziel: "Schmerzlinderung auf NRS < 4 innerhalb von 45 Minuten, Rückgang der Tachykardie",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson", optionen: ["Pflegefachperson", "Physiotherapeutin", "Hausärztin"] },
        { text: " verabreicht " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "sofort (und idealerweise ca. 45 Min. vor geplanten Pflegehandlungen/Mobilisation)", optionen: ["sofort (und idealerweise ca. 45 Min. vor geplanten Pflegehandlungen/Mobilisation)", "erst heute Abend zur Nachtruhe", "nur wenn der Patient mehrfach nachfragt"] },
        { text: " die " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Bedarfsmedikation (z.B. Oxycodon/Novamin) nach ärztlicher Anordnung und evaluiert den NRS-Wert sowie Puls/RR", optionen: ["Bedarfsmedikation (z.B. Oxycodon/Novamin) nach ärztlicher Anordnung und evaluiert den NRS-Wert sowie Puls/RR", "die Morgenmedikation ohne Schmerzmittel", "einen feuchtwarmen Bauchwickel"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "sofort bei Anforderung und präemptiv vor pflegerischen Maßnahmen, dann alle 4–6 Stunden oder bei Bedarf", optionen: ["sofort bei Anforderung und präemptiv vor pflegerischen Maßnahmen, dann alle 4–6 Stunden oder bei Bedarf", "nur einmal täglich zur Nachtruhe", "erst wenn der Patient mehrmals nachfragt"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit der Kurve zur Dokumentation (NRS, RR, Puls, Uhrzeit)", optionen: ["mit der Kurve zur Dokumentation (NRS, RR, Puls, Uhrzeit)", "mit einer Notiz im Behandlungsraum", "ganz ohne Dokumentation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "konsequent, mit Wirkungskontrolle nach 30-45 Minuten", optionen: ["konsequent, mit Wirkungskontrolle nach 30-45 Minuten", "abwartend, erst bei wiederholter Nachfrage", "ohne anschließende Kontrolle der Wirkung"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson – BTM-Gabe/Bedarf ist delegierbar, aber Überwachung bleibt Fachaufgabe), <strong>Wann</strong> (Sofort und vor Pflegehandlungen – Prinzip 'Analgesie vor Aktivität'), <strong>Was</strong> (Bedarfsmedikation verabreichen & evaluieren – ohne Nachfrage bringt Schmerzmittel nichts), <strong>Wie oft</strong> (sofort bei Bedarf + präemptiv – in der Akutchirurgie ist Schmerzprophylaxe wichtiger als reaktive Gabe), <strong>Womit</strong> (Kurve mit Monitoring-Daten – erlaubt dem ärztlichen Team, die Wirksamkeit zu sehen), <strong>Wie</strong> (konsequent, mit Wirkungskontrolle – ohne Nachkontrolle bleibt unklar, ob die Dosis reicht). Ziel der Maßnahme: die akute Schmerzspitze durchbrechen, vegetativen Stress mindern und tiefe Atmung sowie Bewegung überhaupt erst ermöglichen."
    },
    {
      cluster: "atmen", clusterName: "Atmung / Pneumonierisiko",
      ziel: "5 tiefe Atemzüge stündlich, unter Schmerzschutz",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft", optionen: ["Bezugspflegekraft", "Reinigungsfachkraft", "Ehefrau"] },
        { text: " leitet Herrn Weber " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "nach Wirkeintritt der Schmerzmittel und danach bei jedem Betreten des Zimmers", optionen: ["nach Wirkeintritt der Schmerzmittel und danach bei jedem Betreten des Zimmers", "direkt nach dem Essen", "nur einmal am Tag an"] },
        { text: " zur " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "schmerzarmen Atem- und Hustentechnik an (Ein kleines Kissen mit beiden Händen sanft auf die Wunde pressen = Wundkompression)", optionen: ["schmerzarmen Atem- und Hustentechnik an (Ein kleines Kissen mit beiden Händen sanft auf die Wunde pressen = Wundkompression)", "oberflächlichen Hechelatmung an", "Inhalation mit ätherischen Ölen an"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "stündlich, mindestens 5 tiefe Atemzüge mit Wundkompression", optionen: ["stündlich, mindestens 5 tiefe Atemzüge mit Wundkompression", "nur dreimal täglich", "nur auf Nachfrage des Patienten"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit einem festen Kissen zur Wundkompression, im Bett mit aufgerichtetem Oberkörper", optionen: ["mit einem festen Kissen zur Wundkompression, im Bett mit aufgerichtetem Oberkörper", "ganz ohne Hilfsmittel, flach liegend", "mit einer Wärmflasche auf der Wunde"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig, mit Ermutigung und ohne Zeitdruck", optionen: ["ruhig, mit Ermutigung und ohne Zeitdruck", "bestimmend, damit er es schnell hinter sich bringt", "beiläufig, ohne Anwesenheit der Pflegekraft"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – Anleitung ist Fachaufgabe), <strong>Wann</strong> (Nach Analgesie – mit Schmerzen klappt kein tiefes Einatmen), <strong>Was</strong> (Wundkompression mit Kissen – ein einfacher, aber extrem effektiver Trick in der Bauchchirurgie, um Dehnungsschmerz beim Husten/Atmen zu nehmen), <strong>Wie oft</strong> (stündlich – regelmäßigkeit ist Schlüssel für Pneumonieprophylaxe), <strong>Womit</strong> (festes Kissen, aufgerichteter Oberkörper im Bett – erleichtert die Zwerchfellatmung), <strong>Wie</strong> (ruhig, mit Ermutigung – die Angst vor dem 'Aufreißen' blockiert sonst den Patienten). Ziel der Maßnahme: Zugkräfte auf die frische Naht minimieren, Angst nehmen und die Lunge tief belüften."
    },
    {
      cluster: "sich-bewegen", clusterName: "Immobilität / Thromboserisiko",
      ziel: "Mobilisation in Stuhlsitz (Vormittag), Venenpumpe im Bett",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (bei Erstmobilisation mit schmerzgeplagtem Pat. idealerweise zu zweit)", optionen: ["Pflegefachperson (bei Erstmobilisation mit schmerzgeplagtem Pat. idealerweise zu zweit)", "Ehefrau allein", "Krankenpflegeschüler im 1. Einsatz allein"] },
        { text: " mobilisiert Herrn Weber " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "im Wirkmaximum der Bedarfsmedikation (ca. 45 Min. nach Gabe)", optionen: ["im Wirkmaximum der Bedarfsmedikation (ca. 45 Min. nach Gabe)", "sofort auf nüchternen Magen", "mitten in der Nacht"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "über die En-bloc-Technik (rückenschonend für die Bauchdecke) an die Bettkante und dann in den Stuhl, MTPS vorher glattziehen", optionen: ["über die En-bloc-Technik (rückenschonend für die Bauchdecke) an die Bettkante und dann in den Stuhl, MTPS vorher glattziehen", "mit schnellem Ruck an den Händen hochziehend", "per Patientenlifter"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich mindestens 1× (idealerweise 1–2×), Venenpumpe (Fußkreisen) stündlich im Bett", optionen: ["täglich mindestens 1× (idealerweise 1–2×), Venenpumpe (Fußkreisen) stündlich im Bett", "nur alle 2–3 Tage", "nur wenn der Patient vollständig schmerzfrei ist"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit angezogenen MTPS (Thromboseprophylaxestrümpfen), auf kurzem Weg vom Bett in den Stuhl", optionen: ["mit angezogenen MTPS (Thromboseprophylaxestrümpfen), auf kurzem Weg vom Bett in den Stuhl", "ohne MTPS, direkt in den Rollstuhl für eine Raucherpause", "mit dem Patientenlifter in den Speisesaal"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig, schrittweise und mit Beobachtung des Kreislaufs", optionen: ["ruhig, schrittweise und mit Beobachtung des Kreislaufs", "zügig, um es schnell hinter sich zu bringen", "ohne Beobachtung, der Patient macht es allein"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Zu zweit – Patient hat starke Schmerzen und Kreislauf könnte bei Erstmobilisation instabil sein), <strong>Wann</strong> (Im Wirkmaximum – sonst blockiert der Schmerz jede Bewegung), <strong>Was</strong> (En-bloc-Technik – Rollen über die Seite, nicht über die Bauchmuskeln hochziehen; MTPS richten!), <strong>Wie oft</strong> (täglich + stündliche Venenpumpe – regelmäßigkeit ist wichtig für Thromboseprophylaxe post-OP), <strong>Womit</strong> (MTPS und kurzer, sicherer Weg vom Bett in den Stuhl – kleiner Radius am 2. Tag post-OP), <strong>Wie</strong> (ruhig, schrittweise, mit Kreislaufbeobachtung – Erstmobilisation kann kreislaufinstabil verlaufen). Ziel der Maßnahme: Kreislauf anregen, Lungenbelüftung verbessern, Dekubitus- und Thromboserisiko senken und Vertrauen in den eigenen Körper zurückgeben."
    }
  ],

  evaluation: [
    {
      cluster: "schmerz", clusterName: "Akuter postoperativer Schmerz",
      ziel: "NRS < 4 nach 45 Minuten, Rückgang Puls",
      verlauf: "Tag 2 (45 Minuten später): Herr Weber hat das angeordnete Oxycodon erhalten. Auf Nachfrage gibt er nun Schmerzen von NRS 3/10 an. Er stöhnt nicht mehr. Seine Körperhaltung ist deutlich entspannter, er liegt nicht mehr so verkrampft da. Die Vitalzeichenkontrolle zeigt: RR 130/80 mmHg, Puls 84/min. Das Schwitzen hat aufgehört.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Die Schmerzen sind auf NRS 3 (Ziel war <4) gesunken. Die vegetativen Parameter (Puls 84 statt 102, Blutdruck gesunken, kein Schwitzen mehr) bestätigen die Schmerzlinderung objektiv.", "Teilweise erreicht": "Etwas zu vorsichtig. NRS ist < 4, Haltung ist entspannt, Puls und RR sind runtergegangen. Alle Zielkriterien sind messbar erfüllt.", "Nicht erreicht": "Genauer hinsehen: NRS 3 statt 7, Puls 84 statt 102. Die Schmerzspitze ist durchbrochen!" }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Bedarfsmedikation war exakt die richtige Maßnahme. Das Prinzip 'Regelmäßige Evaluierung und Analgesie vor Aktivität' muss beibehalten werden, da die OP erst 2 Tage her ist.", "Anpassen": "Die Maßnahme hat perfekt funktioniert. Eine Anpassung (z.B. andere Medikamente) ist aktuell ärztlich nicht nötig.", "Beenden": "Die Schmerztherapie post-OP muss zwingend weiterlaufen, nur die Schmerzspitze ist gebrochen. Beenden wäre ein Fehler." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Der Patient ist schmerzfrei, die Bedarfsmedikation kann abgesetzt werden." },
            { id: "bg1b", text: "Das Schmerzmanagement hat hervorragend gewirkt (NRS und Vitalwerte gesenkt). Die Gabe von Schmerzmitteln vor pflegerischer Aktivität wird als Standard beibehalten." },
            { id: "bg1c", text: "Der Puls ist gesunken, deshalb muss ein Kardiologe konsiliarisch hinzugezogen werden." }
          ],
          feedback: { "bg1a": "Er hat NRS 3, nicht 0. Und nach Abklingen der Wirkung kommt der Schmerz zurück.", "bg1b": "Genau! Die vegetativen Zeichen und die NRS-Skala passen zusammen. Jetzt ist das Zeitfenster für Pflege und Mobilisation offen.", "bg1c": "Der gesunkene Puls ist positiv! Es ist das Nachlassen der schmerzbedingten Tachykardie, kein kardiologisches Problem." }
        }
      }
    },
    {
      cluster: "atmen", clusterName: "Atmung / Pneumonierisiko",
      ziel: "5 tiefe Atemzüge stündlich unter Schmerzschutz, Angstreduktion",
      verlauf: "Tag 2 (mittags): Nach der Schmerzmittelgabe hast du Herrn Weber ein kleines festes Kissen gegeben. Er presst es sanft auf den Bauch und schafft tatsächlich 5 tiefe Atemzüge. Danach hustet er einmal kräftig Sekret ab und sagt überrascht: 'Mit dem Kissen geht es viel besser, die Naht hat gehalten!' Die Temperatur liegt aktuell bei 37,5 °C.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Er atmet tief durch (5 Züge), nutzt den Hustenschutz (Kissen) und – ganz wichtig – die unbegründete Angst ist gebrochen ('Naht hat gehalten'). Sogar die subfebrile Temperatur sinkt leicht.", "Teilweise erreicht": "Alle Kriterien erfüllt: Atemzüge geschafft, Schmerzschutz genutzt, Angst reduziert. Das ist ein voller Erfolg in der Edukation.", "Nicht erreicht": "Im Gegenteil: Die Maßnahme hat sofort gewirkt. Er traut sich wieder zu husten." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Der Trick mit dem Kissen funktioniert. Jetzt muss diese Übung zur Routine werden ('stündlich'). Das Kissen bleibt griffbereit im Bett liegen.", "Anpassen": "Die Maßnahme wirkt perfekt. Jetzt etwas zu ändern, würde den Patienten nur verwirren.", "Beenden": "Einmal tief durchatmen reicht nicht zur Pneumonieprophylaxe. Die Übung muss regelmäßig fortgesetzt werden." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Die Lunge ist frei, Atemtraining kann beendet werden." },
            { id: "bg2b", text: "Die Wundkompression gibt Sicherheit und reduziert den Dehnungsschmerz. Die schmerzarme Hustentechnik wird als stündliche Routine beibehalten." },
            { id: "bg2c", text: "Der Patient hat Schleim abgehustet, es muss sofort abgesaugt werden." }
          ],
          feedback: { "bg2a": "Die Lunge muss freigehalten werden. Prophylaxe endet nicht nach einem Hustenstoß.", "bg2b": "Genau! Angst nehmen und Schmerz reduzieren sind die besten Mittel für gute Atmung in der Chirurgie.", "bg2c": "Er hustet es selbst ab – das ist das allerbeste Zeichen! Absaugen wäre invasiv, übergriffig und absolut kontraindiziert." }
        }
      }
    },
    {
      cluster: "sich-bewegen", clusterName: "Immobilität / Thromboserisiko",
      ziel: "Mobilisation in Stuhlsitz (Vormittag), Venenpumpe im Bett",
      verlauf: "Tag 2 (später Vormittag): Herr Weber wurde mit Hilfe von zwei Pflegekräften (En-bloc-Technik) an die Bettkante mobilisiert und setzte sich in den Stuhl. Nach etwa 8 Minuten klagte er über Schwindel, 'Sterne sehen' und Übelkeit. Er wollte sofort zurück ins Bett. Im Bett bewegt er nun auf Aufforderung die Füße (Venenpumpe). Die MTPS sitzen faltenfrei.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Nicht ganz. Er saß im Stuhl (erreicht), MTPS sitzen, Venenpumpe klappt. Aber er hat es keine 15-30 Minuten im Stuhl geschafft, weil sein Kreislauf (Orthostase) dekompensiert ist.", "Teilweise erreicht": "Richtig differenziert! Die Erstmobilisation in den Stuhl hat begonnen, scheiterte aber an der Kreislaufreaktion (Schwindel) vor Ablauf der Zielzeit. Die Venenpumpe im Bett funktioniert.", "Nicht erreicht": "Genauer hinsehen: Er ist aufgestanden und sitzt wieder! Dass der Kreislauf post-OP schwankt, ist normal. Die Maßnahme war kein totaler Reinfall." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Wenn du beim nächsten Mal genauso vorgehst, wird ihm wieder schwindelig. Der Kreislauf braucht eine langsamere Anpassung.", "Anpassen": "Richtig! Die Mobilisation war gut, aber zu schnell für den Kreislauf. Anpassung beim nächsten Versuch: Erst Bettkopfteil hoch, dann länger an der Bettkante sitzen lassen, Füße kreisen lassen (Kreislauftraining), bevor es in den Stuhl geht.", "Beenden": "Kreislaufprobleme post-OP sind extrem häufig. Deswegen die Mobilisation abzubrechen ('Bettruhe'), würde das Thromboserisiko massiv erhöhen." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Die Mobilisation ist gescheitert. Der Patient bleibt heute streng im Bett." },
            { id: "bg3b", text: "Klassische orthostatische Dysregulation post-OP. Nächste Mobilisation wird angepasst: Langsamer aufstehen, Zwischenstopp an der Bettkante, vorher ausreichend trinken." },
            { id: "bg3c", text: "Der Schwindel kommt von der OP-Naht, der Chirurg muss sofort informiert werden." }
          ],
          feedback: { "bg3a": "Strenge Bettruhe ist falsch! Er bewegt ja schon die Füße im Bett. Später am Tag ein neuer, langsamer Versuch.", "bg3b": "Genau! Der Körper lag lange flach, die Medikamente drücken den Blutdruck zusätzlich. Das ist ein pflegerisches Alltagsproblem, das durch langsamere Mobilisation gelöst wird.", "bg3c": "Schwindel beim Aufstehen ist Kreislauf (Orthostase) oder Opiat-Nebenwirkung, kein primäres chirurgisches Wundproblem." }
        }
      }
    }
  ]
};



const fall7 = {
  id: "nguyen-stroke",
  titel: "Frau Mai Nguyen, 68 Jahre",
  setting: "Akutpflege / Neurologie (Stroke Unit)",
  schwierigkeit: "schwer",
  text: `Frau Mai Nguyen (68 Jahre) wurde vor drei Tagen mit einem ischämischen Schlaganfall (Apoplex) der linken Hirnhemisphäre auf die Stroke Unit aufgenommen. Sie ist wach und orientiert, hat jedoch eine ausgeprägte Sensibilitätsstörung der rechten Körperhälfte (Hemihypästhesie rechts). Diagnosen: Hemiparese rechts, Hemihypästhesie rechts, motorische Aphasie (Sprachstörung), Verdacht auf Dysphagie (Schluckstörung). Vorher war sie voll selbstständig.

Bei der Morgenpflege sitzt Frau Nguyen im Bett. Sie wirkt extrem frustriert, weil sie sich nicht verständlich machen kann. Sie zeigt auf den Nachttisch und sagt immer wieder 'Tatu... Tatu...', meint aber das Wasserglas. Als die Pflegekraft ihr das Wasser reicht (klares Wasser), trinkt sie hastig, verschluckt sich sofort massiv und hustet stark mit tränenden Augen. Die Stimme klingt danach 'belegt' und gurgelnd.

Bei der Körperpflege fällt auf: Frau Nguyen wäscht sich mit der linken (gesunden) Hand das Gesicht, tut sich aber schwer, die rechte Gesichtshälfte zu waschen, da sie diese kaum spürt (Hemihypästhesie). Ihren rechten Arm bewegt sie nicht aktiv mit; auf Berührung reagiert sie dort deutlich verzögert und unsicher.
Die Vitalzeichen sind stabil: RR 135/85 mmHg, Puls 78/min, Temperatur 37,2 °C.
Der Ehemann sitzt am Bett und versucht, sie zu füttern, schiebt ihr den Löffel aber sehr schnell in den Mund, was erneutes Husten auslöst. Er sagt verzweifelt: 'Sie muss doch was essen, sie verhungert mir sonst!'`,

  cues: [
    { id: "c1",  text: "68 Jahre, ischämischer Schlaganfall links",                  relevant: true,  cluster: "kommunizieren",
      grund: "Die medizinische Diagnose erklärt die Symptome (Rechtsseitenlähmung, Sprachstörung) und bestimmt die Rehabilitationsziele.",
      clusterGrund: "Schlaganfall links führt typischerweise zu Problemen rechts und Sprachstörungen – ATL Kommunizieren / Sich bewegen." },
    { id: "c2",  text: "Verschluckt sich bei klarem Wasser, hustet stark",            relevant: true,  cluster: "essen-trinken",
      grund: "Klassisches Zeichen einer Dysphagie (Schluckstörung). Klares Wasser fließt zu schnell und löst Aspiration aus. Lernpunkt: Bei 'Verdacht auf Dysphagie' darf vor einem Schluckscreening (z. B. GUSS durch geschulte Pflegende/Logopädie) nichts oral gegeben werden – hier ist ein Fehler passiert.",
      clusterGrund: "Akute Aspirationsgefahr beim Trinken – ATL Essen und Trinken." },
    { id: "c3",  text: "Stimme klingt nach dem Trinken 'belegt' und gurgelnd",        relevant: true,  cluster: "essen-trinken",
      grund: "Ein 'gurgelnder' Stimmklang (wet voice) ist ein hochrisikoreicher Hinweis auf stille Aspiration (Flüssigkeit auf den Stimmbändern/in der Trachea).",
      clusterGrund: "Warnsignal für Aspiration – ATL Essen und Trinken." },
    { id: "c4",  text: "Sagt 'Tatu... Tatu...', meint Wasserglas (Aphasie)",          relevant: true,  cluster: "kommunizieren",
      grund: "Motorische Aphasie: Das Sprachverständnis ist oft intakt, aber die Wortbildung gestört. Erfordert Geduld und Ja/Nein-Fragen.",
      clusterGrund: "Sprachstörung beeinträchtigt die Mitteilung von Bedürfnissen – ATL Kommunizieren." },
    { id: "c5",  text: "Wirkt extrem frustriert",                                     relevant: true,  cluster: "kommunizieren",
      grund: "Psychische Folge der Aphasie. Frustration muss pflegerisch aufgefangen werden (Validieren, Zeit geben).",
      clusterGrund: "Emotionaler Ausdruck der Kommunikationsbarriere – ATL Kommunizieren." },
    { id: "c6",  text: "Wäscht rechte Gesichtshälfte nicht ausreichend wegen Taubheitsgefühl (Hemihypästhesie)", relevant: true,  cluster: "sich-waschen",
      grund: "Hemihypästhesie (Sensibilitätsstörung): Die Patientin spürt die rechte Seite kaum, weshalb sie sie beim Waschen vernachlässigt. Pflegerisch: Wahrnehmungsförderung durch Berührungsreize und Guiding (Bobath).",
      clusterGrund: "Sensibilitätsstörung beeinträchtigt die Selbstpflege massiv – ATL Sich waschen und kleiden." },
    { id: "c7",  text: "Bezieht rechten Arm nicht aktiv ein (Hemiparese)",            relevant: true,  cluster: "sich-waschen",
      grund: "Verletzungsgefahr für die gelähmte Schulter (Schulter-Hand-Syndrom). Muss korrekt gelagert und geführt werden.",
      clusterGrund: "Hemiparese und Hemihypästhesie – ATL Sich bewegen / Sich waschen." },
    { id: "c8",  text: "Ehemann füttert zu schnell, löst Husten aus",                 relevant: true,  cluster: "essen-trinken",
      grund: "Angehörigen-Edukation ist hier lebenswichtig. Falsches Anreichen gefährdet die Patientin (Aspiration).",
      clusterGrund: "Falsches Anreichen erhöht Aspirationsgefahr – ATL Essen und Trinken." },
    { id: "c9",  text: "Vitalzeichen stabil (RR 135/85, Puls 78, Temp 37,2)",         relevant: false, cluster: null,
      grund: "Aktuell keine akute Kreislaufinstabilität. Die Gefahr liegt in der Aspiration, nicht im Kreislauf.",
      clusterGrund: "" },
    { id: "c10", text: "Ehemann sagt: 'Sie muss doch was essen'",                     relevant: true,  cluster: "essen-trinken",
      grund: "Zeigt die Sorge und das Unwissen des Ehemanns. Er braucht Aufklärung über Aspirationsgefahr vs. Mangelernährung.",
      clusterGrund: "Sorge der Angehörigen beeinflusst das Essverhalten – ATL Essen und Trinken." },
    { id: "c11", text: "Vorher voll selbstständig",                                   relevant: true,  cluster: "sich-waschen",
      grund: "Ressource und Rehabilitationsziel: Sie kennt die Abläufe, kann diese aber motorisch/kognitiv gerade nicht abrufen.",
      clusterGrund: "Zielvorgabe für die reaktivierende Pflege – ATL Sich waschen und kleiden." },
    { id: "c12", text: "Befindet sich auf Stroke Unit",                               relevant: false, cluster: null,
      grund: "Kontextinformation zum Setting.",
      clusterGrund: "" },
    { id: "c13", text: "Zeigt auf den Nachttisch",                                    relevant: true,  cluster: "kommunizieren",
      grund: "Nonverbale Kommunikation (Gestik) funktioniert! Dies ist eine wichtige Ressource für die Verständigung.",
      clusterGrund: "Nutzbare Ressource zum Ausgleich der Aphasie – ATL Kommunizieren." },
  ],

  clusters: [
    { id: "essen-trinken", name: "ATL: Essen und trinken (Dysphagie)", correctCues: ["c2", "c3", "c8", "c10"] },
    { id: "sich-waschen", name: "ATL: Sich waschen und kleiden (Selbstversorgung)", correctCues: ["c6", "c7", "c11"] },
    { id: "kommunizieren", name: "ATL: Kommunizieren", correctCues: ["c1", "c4", "c5", "c13"] },
  ],

  pes: [
    {
      cluster: "essen-trinken", clusterName: "Schluckstörung / Aspirationsgefahr",
      prioritaet: "Potenzielles Problem",
      bausteine: [
        { id: "b1a", text: "Hohe Aspirationsgefahr (Verschlucken) bei Dysphagie", type: "P" },
        { id: "b1b", text: "Neurologische Schluckstörung nach Apoplex, herabgesetzter Schutzreflex, zu schnelle Nahrungsangabe durch Ehemann", type: "E" },
        { id: "b1c", text: "Hauseigene Risikoeinschätzung Aspiration, Aufnahmetag: 3 von 3 Risikofaktoren erfüllt (Husten bei Wasseraufnahme, gurgelnde Stimme nach dem Schlucken, Tränen in den Augen) = hohes Risiko", type: "S" },
        { id: "b1e", text: "Ehemann ist präsent und lernfähig, Temperatur stabil (kein Fieber), Patientin ist wach und orientiert", type: "R" },
        { id: "b1d", text: "Temperatur 37,2 °C", type: "X" },
      ],
      explanation: "Die Aspirationsgefahr ist das lebensbedrohliche <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist der Schlaganfall, verschlimmert durch ungeeignete Konsistenz (Wasser) und schnelles Füttern. Bei potenziellen Problemen gibt es keine Symptome im eigentlichen Sinn, sondern eine <strong>Risikoeinschätzung</strong> (S) mit Datum und Einstufung - hier: der beobachtete Verschluckvorgang (Husten, 'wet voice') als Risikoindikator, 3 von 3 Risikofaktoren erfüllt. Temperatur ist (noch) normal, also kein Hinweis auf eine bereits eingetretene Pneumonie."
    },
    {
      cluster: "sich-waschen", clusterName: "Selbstversorgungsdefizit / Hemihypästhesie",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Selbstversorgungsdefizit (Körperpflege) mit Sensibilitätsstörung (Hemihypästhesie rechts)", type: "P" },
        { id: "b2b", text: "Hemiparese rechts, Hemihypästhesie rechts (herabgesetztes Berührungs- und Tiefensensibilitätsgefühl) nach Apoplex, Verlust der Handlungskontrolle", type: "E" },
        { id: "b2c", text: "Wäscht die rechte Gesichtshälfte nicht ausreichend, rechter Arm wird nicht aktiv einbezogen, verzögerte Reaktion auf Berührungsreize rechts", type: "S" },
        { id: "b2e", text: "War vorher voll selbstständig, Ehemann unterstützt aktiv, visuelle Aufmerksamkeit ist erhalten (zeigt Blickkontakt), Vitalzeichen stabil", type: "R" },
        { id: "b2d", text: "Vitalzeichen stabil", type: "X" },
      ],
      explanation: "Das Selbstversorgungsdefizit ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) sind die Hemiparese und die Hemihypästhesie: Die Patientin kann die rechte Seite nicht nur nicht gut bewegen, sie spürt sie auch kaum – das führt dazu, dass sie die Seite beim Waschen vernachlässigt. Die <strong>Symptome</strong> (S) sind das unvollständige Waschen und der reaktionsarme Arm."
    },
    {
      cluster: "kommunizieren", clusterName: "Kommunikation / Aphasie",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Beeinträchtigte verbale Kommunikation (motorische Aphasie)", type: "P" },
        { id: "b3b", text: "Schädigung des Sprachzentrums (Broca-Areal) durch Ischämie", type: "E" },
        { id: "b3c", text: "Wortfindungsstörungen ('Tatu...'), Frustration, nutzt Gestik (Zeigen)", type: "S" },
        { id: "b3e", text: "Rezeptives Sprachverständnis ist erhalten, nutzt Gestik effektiv (zeigt auf Objekte), Ehemann engagiert und motiviert", type: "R" },
        { id: "b3d", text: "Schluckstörung", type: "X" },
      ],
      explanation: "Die beeinträchtigte Kommunikation ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist der Schlaganfall im Sprachzentrum. Die <strong>Symptome</strong> (S) sind die Fehlbenennungen und die Frustration. Die Schluckstörung ist ein begleitendes Problem, gehört aber zur ATL Essen & Trinken."
    }
  ],

  smartZiele: [
    {
      cluster: "essen-trinken", clusterName: "Schluckstörung / Aspirationsgefahr",
      diagnose: "Hohe Aspirationsgefahr bei Dysphagie",
      optionen: [
        { id: "sz1a", text: "Frau Nguyen nimmt innerhalb von 24h angedickte Flüssigkeiten und breiige Kost in aufrechter Sitzposition weitgehend ohne Probleme zu sich. Der Ehemann weiß, worauf er beim Anreichen achten muss.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Weitgehend ohne Probleme“ und „weiß, worauf er achten muss“ – das richtige Ziel benennt die Aspirationszeichen (Hustenreiz, gurgelnde Stimme) und lässt den Ehemann 3 Regeln nennen." },
        { id: "sz1b", text: "Frau Nguyen nimmt innerhalb von 24h angedickte Flüssigkeiten und breiige Kost in aufrechter Sitzposition ohne Hustenreiz oder gurgelnde Stimme zu sich. Der Ehemann kann 3 Regeln des sicheren Anreichens benennen.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Angedickt, breiig, aufrecht. <em>Messbar:</em> Kein Husten, keine 'wet voice'. <em>Attraktiv:</em> Sicherheit steht im Vordergrund. <em>Realistisch:</em> Mit Kostanpassung ist Aspirationsschutz machbar. <em>Terminiert:</em> 24h." },
        { id: "sz1c", text: "Frau Nguyen isst innerhalb von 24h wieder normale Kost und trinkt ungedickte Flüssigkeiten in aufrechter Sitzposition ohne Hustenreiz oder gurgelnde Stimme. Der Ehemann kann 3 Regeln des sicheren Anreichens benennen.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber bei frischer Dysphagie ist normale Kost mit dünnen Flüssigkeiten nach 24 Stunden genau das, was zur Aspiration führt. Die Konsistenz muss zum Befund passen." }
      ]
    },
    {
      cluster: "sich-waschen", clusterName: "Selbstversorgungsdefizit / Hemihypästhesie",
      diagnose: "Selbstversorgungsdefizit mit Hemihypästhesie rechts",
      optionen: [
        { id: "sz2a", text: "Frau Nguyen beteiligt sich im Rahmen der Morgenpflege so gut wie möglich an der Waschung. Die betroffene rechte Hand wird einbezogen, und sie wird immer wieder daran erinnert, zur rechten Seite zu schauen.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „So gut wie möglich“ und „immer wieder“ lassen sich nicht prüfen. Das richtige Ziel sagt: Gesicht und Oberkörper mit Guiding, mindestens 3x Blick zur betroffenen Seite." },
        { id: "sz2b", text: "Frau Nguyen wäscht im Rahmen der Morgenpflege ihr Gesicht und den Oberkörper mit pflegerischer Führung der betroffenen Hand (Guiding). Sie richtet ihren Blick mindestens 3x zur betroffenen rechten Seite.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Guiding, gezielte Berührungsreize rechts. <em>Messbar:</em> Durchführung der Waschung, 3x Reaktion auf Berührung. <em>Attraktiv:</em> Einbeziehung der betroffenen Seite fördert Sensibilitätswahrnehmung (Bobath). <em>Realistisch:</em> Mit Führung machbar. <em>Terminiert:</em> Morgenpflege." },
        { id: "sz2c", text: "Frau Nguyen wäscht sich im Rahmen der Morgenpflege innerhalb von 2 Tagen wieder vollständig selbstständig, nutzt dabei die rechte Hand ohne Führung und nimmt die rechte Körperseite durchgehend wahr.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Konkret und terminiert – aber eine Hemihypästhesie mit Neglect bildet sich nicht in zwei Tagen zurück. Realistisch ist Beteiligung mit Führung (Guiding), nicht Selbstständigkeit." }
      ]
    },
    {
      cluster: "kommunizieren", clusterName: "Kommunikation / Aphasie",
      diagnose: "Beeinträchtigte verbale Kommunikation",
      optionen: [
        { id: "sz3a", text: "Frau Nguyen kann sich mit Unterstützung besser verständlich machen und teilt ihre wichtigsten Bedürfnisse mit. Sie reagiert auf Fragen des Pflegepersonals passend und wirkt dabei weniger frustriert.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Besser“, „wichtigste Bedürfnisse“, „passend“ – das richtige Ziel macht es konkret: Bildtafel für Trinken, Schmerzen, Toilette; adäquates Nicken/Kopfschütteln auf geschlossene Fragen." },
        { id: "sz3b", text: "Frau Nguyen nutzt zur Mitteilung ihrer Grundbedürfnisse (Trinken, Schmerzen, Toilette) eine Bildtafel und antwortet auf geschlossene Fragen (Ja/Nein) adäquat per Kopfnicken/-schütteln.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Bildtafel, Ja/Nein-Fragen. <em>Messbar:</em> Bedürfnisse werden verstanden. <em>Attraktiv:</em> Reduziert Frustration sofort. <em>Realistisch:</em> Nonverbale Kommunikation ist oft erhalten. <em>Terminiert:</em> Ab sofort." },
        { id: "sz3c", text: "Frau Nguyen spricht innerhalb von 3 Tagen wieder in ganzen Sätzen, teilt ihre Grundbedürfnisse (Trinken, Schmerzen, Toilette) verbal mit und benötigt die Bildtafel nicht mehr.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber eine Aphasie nach Schlaganfall bildet sich nicht in drei Tagen zurück. Das Pflegeziel ist Verständigung mit Hilfsmitteln, die Sprachtherapie übernimmt den Rest." }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "essen-trinken", clusterName: "Schluckstörung / Aspirationsgefahr",
      ziel: "Aspirationsfreie Nahrungsaufnahme, Edukation Ehemann",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (nach Schluckscreening/Logopädie-Freigabe; Ehemann erst nach Anleitung)", optionen: ["Pflegefachperson (nach Schluckscreening/Logopädie-Freigabe; Ehemann erst nach Anleitung)", "Ehemann allein, ohne Anleitung", "Praktikant im ersten Einsatz"] },
        { text: " reicht Frau Nguyen " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "in ruhiger Umgebung, bei vollem Bewusstsein (nicht müde)", optionen: ["in ruhiger Umgebung, bei vollem Bewusstsein (nicht müde)", "nebenbei beim Fernsehen", "im Liegen vor dem Schlafen"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "angedickte Flüssigkeiten (Stufe 2) und homogene breiige Kost in kleinen Löffelportionen", optionen: ["angedickte Flüssigkeiten (Stufe 2) und homogene breiige Kost in kleinen Löffelportionen", "klare Suppe und Zwieback (Mischkonsistenz)", "Wasser aus der Schnabeltasse"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "zu allen Mahlzeiten und bei Durstäußerung, kontinuierliche Überwachung durch Logopädie", optionen: ["zu allen Mahlzeiten und bei Durstäußerung, kontinuierliche Überwachung durch Logopädie", "nur beim Mittagessen", "einmal täglich probieren"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Andickungsmittel (Stufe 2) und einem Teelöffel für kleine Portionen", optionen: ["mit Andickungsmittel (Stufe 2) und einem Teelöffel für kleine Portionen", "mit einem normalen Trinkbecher ohne Andickung", "mit einer Spritze zum schnellen Einflößen"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "in aufrechter Sitzposition (90°) mit leicht geneigtem Kopf (Chin-Tuck-Manöver), langsam und schluckweise", optionen: ["in aufrechter Sitzposition (90°) mit leicht geneigtem Kopf (Chin-Tuck-Manöver), langsam und schluckweise", "in Rückenlage mit erhöhtem Kopfteil, zügig", "mit Kopf weit in den Nacken gelegt"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Fachperson überwacht die Erstgabe – und zwar erst, nachdem ein Schluckscreening (z. B. GUSS) die Konsistenz freigegeben hat; Ehemann erst nach Anleitung), <strong>Wann</strong> (Wachheit ist essenziell für den Schluckreflex), <strong>Was</strong> (Andicken bremst die Fließgeschwindigkeit, gibt Zeit zum Schlucken. Mischkonsistenzen wie Suppe mit Einlage sind gefährlich!), <strong>Wie oft</strong> (zu den Mahlzeiten + Logopädie – Regelmäßigkeit mit professionellem Monitoring), <strong>Womit</strong> (Andickungsmittel und Teelöffel – kleine Portionen lassen sich sicherer schlucken), <strong>Wie</strong> (90° Sitz, Chin-Tuck-Manöver, langsam – verengt den Kehlkopfeingang und schützt die Luftröhre). Ziel der Maßnahme: den Atemweg schützen, die Schluckgeschwindigkeit verlangsamen und Aspiration verhindern."
    },
    {
      cluster: "sich-waschen", clusterName: "Selbstversorgungsdefizit / Hemihypästhesie",
      ziel: "Waschtraining mit Guiding, Sensibilitätsförderung rechts",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (Bobath-geschult)", optionen: ["Pflegefachperson (Bobath-geschult)", "Reinigungskraft", "Ehemann"] },
        { text: " führt das Waschtraining " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich zur Morgenpflege", optionen: ["täglich zur Morgenpflege", "nur bei Bedarf", "wöchentlich"] },
        { text: " mit " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Guiding-Technik (Führen der gelähmten Hand, gezielter Berührungsreiz rechts)", optionen: ["Guiding-Technik (Führen der gelähmten Hand, gezielter Berührungsreiz rechts)", "vollständiger Übernahme der Körperpflege", "ausschließlich verbaler Anleitung"] },
        { text: " durch, " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich, mehrfach gezielt auf die betroffene Seite fokussierend", optionen: ["täglich, mehrfach gezielt auf die betroffene Seite fokussierend", "nur einmal pro Woche", "nur wenn die Patientin danach fragt"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Annäherung von der betroffenen (rechten) Seite, um die Aufmerksamkeit dorthin zu lenken", optionen: ["mit Annäherung von der betroffenen (rechten) Seite, um die Aufmerksamkeit dorthin zu lenken", "mit Annäherung von der gesunden (linken) Seite, damit es einfacher ist", "von der Fußseite aus"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig und geduldig, damit die Berührung bewusst wahrgenommen werden kann", optionen: ["ruhig und geduldig, damit die Berührung bewusst wahrgenommen werden kann", "zügig, um die Pflegezeit zu verkürzen", "vollständig übernehmend, ohne die betroffene Hand zu führen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bobath-Schulung nötig – das Guiding-Prinzip muss korrekt angewendet werden, sonst keine therapeutische Wirkung), <strong>Wann</strong> (Morgenpflege – tägliche Routine schafft neuronale Lernbedingungen), <strong>Was</strong> (Guiding: Nicht *für* die Patientin waschen, sondern *mit* ihrer Hand. Das gibt sensorisches Feedback an das Gehirn), <strong>Wie oft</strong> (täglich mit mehrfachem Fokus – Häufigkeit ist kritisch für neuronale Plastizität), <strong>Womit</strong> (Annäherung von der betroffenen Seite setzt gezielt Berührungsreize auf der hypästhetischen Seite – Bobath-Prinzip), <strong>Wie</strong> (ruhig und geduldig – nur bewusst wahrgenommene Reize wirken therapeutisch). Ziel der Maßnahme: die Sensibilitätswahrnehmung der betroffenen Seite stimulieren und neuronale Plastizität fördern (Bobath-Konzept)."
    },
    {
      cluster: "kommunizieren", clusterName: "Kommunikation / Aphasie",
      ziel: "Bedürfnisse mitteilen mittels Bildtafel",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Alle an der Versorgung Beteiligten (Pflege, Ärzte, Ehemann)", optionen: ["Alle an der Versorgung Beteiligten (Pflege, Ärzte, Ehemann)", "Nur die Logopädin", "Nur die Pflege"] },
        { text: " nutzen bei der Kommunikation " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "immer bei Kontaktaufnahme", optionen: ["immer bei Kontaktaufnahme", "nur bei der Visite", "nur wenn die Patientin schreit"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "geschlossene Fragen (Ja/Nein), Bildkarten und geduldiges Warten auf Reaktion", optionen: ["geschlossene Fragen (Ja/Nein), Bildkarten und geduldiges Warten auf Reaktion", "lange, komplexe Sätze", "lautes Sprechen und mehrfaches Wiederholen"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "bei jeder Kontaktaufnahme, auch mehrfach pro Tag – Konsistenz ist wichtig", optionen: ["bei jeder Kontaktaufnahme, auch mehrfach pro Tag – Konsistenz ist wichtig", "nur einmal pro Schicht", "nur wenn die Patientin keine Antwort gibt"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "auf Augenhöhe, mit Blickkontakt und in möglichst reizarmer Umgebung", optionen: ["auf Augenhöhe, mit Blickkontakt und in möglichst reizarmer Umgebung", "vom Türrahmen aus", "während mehrere Personen gleichzeitig sprechen"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "geduldig, mit ausreichend Zeit zum Antworten", optionen: ["geduldig, mit ausreichend Zeit zum Antworten", "schnell nachfragend, wenn keine sofortige Reaktion kommt", "mit vorformulierten Antworten, die die Patientin nur bestätigen muss"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Kommunikationsstrategie muss im Team einheitlich sein – sonst wird Frau Nguyen jedes Mal neu überfordert), <strong>Wann</strong> (Konsequent bei jeder Kontaktaufnahme), <strong>Was</strong> (kurze Ja/Nein-Fragen, Bildkarten, Pausen lassen), <strong>Wie oft</strong> (konsequent + mehrfach täglich – Häufigkeit reduziert Frustration), <strong>Womit</strong> (Augenhöhe, Blickkontakt, reizarme Umgebung – unterstützen die Konzentration), <strong>Wie</strong> (geduldig, mit Zeit zum Antworten – Aphasie bedeutet nicht fehlendes Verstehen). Ziel der Maßnahme: Frustration senken und eine verlässliche Verständigung über Grundbedürfnisse ermöglichen."
    }
  ],

  evaluation: [
    {
      cluster: "essen-trinken", clusterName: "Schluckstörung / Aspirationsgefahr",
      ziel: "Aspirationsfreie Nahrungsaufnahme mit angedickter Kost, Edukation Ehemann",
      verlauf: "Später am Vormittag erhält Frau Nguyen angedickte Flüssigkeit (Stufe 2) in aufrechter Sitzposition. Sie trinkt langsam in kleinen Schlucken. Es kommt zu keinem Hustenreiz, die Stimme bleibt klar. Der Ehemann beobachtet die Maßnahme und kann anschließend drei Regeln benennen: aufrecht sitzen, kleine Portionen, langsam anreichen.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Keine Hustenattacke, keine gurgelnde Stimme und der Ehemann kann die Sicherheitsregeln benennen – alle Zielkriterien wurden erreicht.", "Teilweise erreicht": "Hier ist mehr gelungen als nur teilweise: Die Nahrungsaufnahme war aspiratonsfrei und die Angehörigenedukation war erfolgreich.", "Nicht erreicht": "Doch – genau die relevanten Zielkriterien wurden erreicht (sichere Konsistenz, Sitzposition, kein Husten, Wissen beim Ehemann)." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Maßnahme wirkt. Wichtig ist jetzt die konsequente Fortführung; die Logopädie steuert den weiteren Kostaufbau.", "Anpassen": "Aktuell gibt es keinen Grund zur Änderung – die Maßnahme hat genau das Problem adressiert.", "Beenden": "Zu früh. Das Aspirationsrisiko besteht weiterhin nach Schlaganfall; die Schutzmaßnahmen müssen fortgeführt werden." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Da Frau Nguyen jetzt trinken kann, darf sie wieder normales Wasser aus dem Glas trinken." },
            { id: "bg1b", text: "Die angepasste Konsistenz und das langsame Anreichen haben die Aspiration verhindert. Die Maßnahme wird beibehalten und der Ehemann weiter angeleitet." },
            { id: "bg1c", text: "Die Stimme war vorher gurgelnd, daher sollte die orale Ernährung grundsätzlich dauerhaft beendet werden." }
          ],
          feedback: { "bg1a": "Noch nicht. Bei Dysphagie ist die Konsistenzanpassung zentral – klares Wasser war ja der Auslöser des Verschluckens.", "bg1b": "Genau! Das ist pflegerisch sauber begründet und verbindet Patientensicherheit mit Angehörigenedukation.", "bg1c": "Zu radikal. Es geht um sichere orale Nahrungsaufnahme, nicht um pauschales Verbot." }
        }
      }
    },
    {
      cluster: "sich-waschen", clusterName: "Selbstversorgungsdefizit / Hemihypästhesie",
      ziel: "Waschtraining mit Guiding, Sensibilitätsförderung rechts",
      verlauf: "Bei der nächsten Teilkörperpflege führt die Pflegefachperson die rechte Hand von Frau Nguyen an einen Waschlappen (Guiding). Frau Nguyen wäscht mit Unterstützung beide Gesichtshälften. Auf Ansprache und durch Positionierung von rechts richtet sie den Blick mehrfach zur betroffenen Seite. Der rechte Arm wird anschließend korrekt gelagert.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Genau das Ziel wurde beschrieben: beidseitige Waschung mit Guiding und gezielte Berührungsreize auf der hypästhetischen Seite.", "Teilweise erreicht": "Die Zielkriterien sind vollständig erfüllt – mit Unterstützung zu waschen ist hier ausdrücklich Teil des Ziels.", "Nicht erreicht": "Doch. Es geht nicht um vollständige Selbstständigkeit, sondern um aktivierende Pflege mit Einbezug der betroffenen Seite zur Sensibilitätsförderung." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Guiding und Annäherung von rechts sind wirksam und sollten konsequent fortgeführt werden.", "Anpassen": "Eine Anpassung ist aktuell nicht nötig – die Maßnahmen greifen bereits.", "Beenden": "Das wäre kontraproduktiv. Die Sensibilitätsförderung braucht Wiederholung und konsequente taktile Stimulation." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Da die Patientin Unterstützung braucht, sollte die Pflege die Körperpflege künftig vollständig übernehmen." },
            { id: "bg2b", text: "Guiding und die Annäherung von rechts fördern Wahrnehmung und Aktivierung der betroffenen Seite. Deshalb werden diese Maßnahmen weitergeführt." },
            { id: "bg2c", text: "Da die Patientin die Seite selbst kaum spürt, ist weitere Stimulation zwecklos." }
          ],
          feedback: { "bg2a": "Das würde Reha-Potenzial verschenken. Aktivierung ist hier wichtiger als Schnelligkeit.", "bg2b": "Genau – das ist Bobath-orientierte, reaktivierende Pflege.", "bg2c": "Falsch. Gerade weil die Patientin die Seite kaum spürt, sind Berührungsreize und Guiding besonders wichtig, um die neuronale Plastizität zu nutzen." }
        }
      }
    },
    {
      cluster: "kommunizieren", clusterName: "Kommunikation / Aphasie",
      ziel: "Mitteilung von Grundbedürfnissen über Bildtafel / Ja-Nein",
      verlauf: "Im Spätdienst wird eine einfache Bildtafel eingesetzt (Trinken, Schmerzen, Toilette). Frau Nguyen zeigt auf 'Trinken' und nickt auf die Ja/Nein-Frage, ob sie Durst hat. Bei Zeitdruck durch eine andere Kollegin werden jedoch kurzzeitig wieder mehrere Fragen hintereinander gestellt; Frau Nguyen wirkt dann sichtbar frustriert und zieht sich zurück.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Nicht ganz. Die Verständigung klappt bereits teilweise, aber sie ist noch nicht durchgängig teamweit stabil umgesetzt.", "Teilweise erreicht": "Richtig! Die Patientin konnte ein Grundbedürfnis mitteilen, aber die Strategie wird noch nicht konstant von allen angewandt.", "Nicht erreicht": "Doch, es gab schon einen klaren Erfolg mit Bildtafel und Ja/Nein-Kommunikation." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Nicht ganz. Die Maßnahme ist grundsätzlich richtig, aber die Umsetzung muss im Team verbindlicher gemacht werden.", "Anpassen": "Richtig! Die Kommunikationshilfe funktioniert, aber sie muss als Teamstandard klar abgesprochen werden (kurze Fragen, Wartezeit, Bildtafel griffbereit).", "Beenden": "Auf keinen Fall – gerade die erste erfolgreiche Verständigung zeigt, dass die Maßnahme sinnvoll ist." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Da Frau Nguyen frustriert wirkt, sollte man Kommunikation auf das Nötigste reduzieren." },
            { id: "bg3b", text: "Die Strategie funktioniert, wenn sie konsequent angewandt wird. Daher wird sie teamweit vereinbart und die Bildtafel sichtbar am Bett platziert." },
            { id: "bg3c", text: "Aphasie kann nur die Logopädie behandeln, pflegerische Kommunikation spielt keine Rolle." }
          ],
          feedback: { "bg3a": "Frustration sinkt eher durch gelingende Kommunikation – nicht durch Rückzug.", "bg3b": "Genau! Der Knackpunkt ist die einheitliche Anwendung im Team.", "bg3c": "Falsch. Pflegekommunikation ist im Alltag zentral und ergänzt die logopädische Therapie." }
        }
      }
    }
  ]
};

const fall8 = {
  id: "schmidt-alterstrauma",
  titel: "Frau Erna Schmidt, 84 Jahre",
  setting: "Akutpflege / Alterstraumatologie",
  schwierigkeit: "mittel",
  text: `Frau Erna Schmidt (84 Jahre) ist vor drei Tagen in ihrer Wohnung nachts auf dem Weg zur Toilette gestürzt. Diagnose: Hüftnaher Oberschenkelbruch (mediale Schenkelhalsfraktur) rechts. Sie wurde am selben Tag mit einem künstlichen Hüftgelenk (Totalendoprothese / Hüft-TEP) versorgt. Laut ärztlicher Anordnung ist das rechte Bein vollbelastbar. Vor dem Sturz hat sie sich in ihrer Wohnung mit einem Gehstock noch selbstständig versorgt.

Bei der Übergabe berichtet der Nachtdienst, dass Frau Schmidt fast durchgehend auf dem Rücken liegt und sich kaum im Bett bewegt. Als du zur Morgenpflege ins Zimmer kommst, liegt sie völlig passiv im Bett. Du bietest ihr an, sie für die Wäsche am Waschbecken mit dem Rollator zu mobilisieren. Sie klammert sich sofort am Bettrand fest und ruft panisch: 'Nein, bloß nicht! Wenn ich aufstehe, falle ich wieder hin und breche mir noch mehr!' Der Rollator steht ungenutzt in der Ecke.

Bei der Inspektion der Haut fällt dir auf, dass die rechte Ferse leicht gerötet ist (Fingertest: Rötung ist nicht wegdrückbar). Der postoperative Wundverband an der rechten Hüfte ist reizlos.
Auf ihrem Nachttisch steht noch fast der gesamte Tee von gestern. Sie hat in den letzten 24 Stunden maximal 400 ml getrunken. Ihre Lippen sind trocken und rissig. Sie sagt: 'Ich habe keinen Durst. Und wenn ich trinke, muss ich wieder auf Toilette und falle hin.'`,

  cues: [
    { id: "c1",  text: "84 Jahre, Z.n. Sturz nachts in der Wohnung",                  relevant: true,  cluster: "sich-bewegen",
      grund: "Das Sturzereignis ist das Trauma, das die aktuelle extreme Sturzangst psychologisch erklärt.",
      clusterGrund: "Auslöser für die aktuelle Immobilität und Angst – ATL Sich bewegen." },
    { id: "c2",  text: "Hüft-TEP rechts vor 3 Tagen, vollbelastbar",                  relevant: true,  cluster: "sich-bewegen",
      grund: "Wichtige chirurgische Information: Körperlich DARF sie aufstehen und belasten. Die Barriere ist psychologisch (Angst) und muskulär.",
      clusterGrund: "Voraussetzung für die Mobilisation – ATL Sich bewegen." },
    { id: "c3",  text: "Vorher selbstständig mit Gehstock",                           relevant: true,  cluster: "sich-bewegen",
      grund: "Eine enorme Ressource! Sie kennt den aufrechten Gang mit Hilfsmitteln. Rehabilitationsziel ist die Rückkehr zu diesem Zustand.",
      clusterGrund: "Ressource für die Pflegeplanung – ATL Sich bewegen." },
    { id: "c4",  text: "Liegt fast durchgehend passiv auf dem Rücken",                relevant: true,  cluster: "haut",
      grund: "Absolute Immobilität ist der Hauptrisikofaktor für Dekubitus, Pneumonie und Thrombose.",
      clusterGrund: "Gefährdet die Hautdurchblutung an Prädilektionsstellen – ATL Für Sicherheit sorgen (Haut)." },
    { id: "c5",  text: "Klammert sich am Bettrand fest ('Ich falle wieder!')",          relevant: true,  cluster: "sich-bewegen",
      grund: "Post-Fall-Syndrom (Sturzangst). Diese Angst blockiert jede Pflegehandlung und muss validiert und schrittweise abgebaut werden.",
      clusterGrund: "Sichtbarer Ausdruck der Sturzangst – ATL Sich bewegen / Kommunizieren." },
    { id: "c6",  text: "Rechte Ferse leicht gerötet (nicht wegdrückbar)",             relevant: true,  cluster: "haut",
      grund: "Ein Dekubitus Kategorie 1! Alarmzeichen. Das rechte Bein ist durch die OP ohnehin schwerer beweglich, die Ferse liegt dauerhaft auf.",
      clusterGrund: "Manifestes Hautproblem, sofortiger Handlungsbedarf – ATL Für Sicherheit sorgen (Haut)." },
    { id: "c7",  text: "Postoperativer Wundverband an der rechten Hüfte ist reizlos",  relevant: true,  cluster: "haut",
      grund: "Wichtige Pflegebeobachtung und Ressource: Ein reizloser Verband zeigt komplikationsfreie Wundheilung an und ist Argument gegen Mobilisationsangst — die Wunde ist sicher. Pflege dokumentiert Wundzustand bei jedem Verbandwechsel.",
      clusterGrund: "Hautbeobachtung und Wundkontrolle — gehört zur ATL Für Sicherheit sorgen (Haut)." },
    { id: "c8",  text: "Trinkmenge in 24h: maximal 400 ml",                           relevant: true,  cluster: "essen-trinken",
      grund: "Akute Gefahr der Exsikkose. Bei alten Menschen führt das schnell zu Verwirrtheit (Delir) und verschlechtert die Hautturgor.",
      clusterGrund: "Deutliches Flüssigkeitsdefizit – ATL Essen und Trinken." },
    { id: "c9",  text: "Lippen sind trocken und rissig",                              relevant: true,  cluster: "essen-trinken",
      grund: "Klinisches Zeichen (Symptom) der beginnenden Exsikkose.",
      clusterGrund: "Körperliches Symptom des Flüssigkeitsmangels – ATL Essen und Trinken." },
    { id: "c10", text: "Vermeidet Trinken aus Angst vor dem Toilettengang",           relevant: true,  cluster: "essen-trinken",
      grund: "Hier verknüpfen sich zwei Probleme: Die Sturzangst ist die Ursache für die Mangeltrinkmenge. Klassisches geriatrisches Muster.",
      clusterGrund: "Erklärt die Ursache des Trinkverhaltens – ATL Essen und Trinken." },
    { id: "c11", text: "Rollator steht ungenutzt in der Ecke",                        relevant: true,  cluster: "sich-bewegen",
      grund: "Hilfsmittel ist vorhanden, wird aber nicht genutzt. Edukation und Anleitung fehlen.",
      clusterGrund: "Ungenutzte Ressource zur Sturzprophylaxe – ATL Sich bewegen." },
    { id: "c12", text: "Nachtdienst übergibt Passivität",                             relevant: false, cluster: null,
      grund: "Kontextinformation. Wichtig ist deine eigene Beobachtung am Morgen.",
      clusterGrund: "" }
  ],

  clusters: [
    { id: "sich-bewegen", name: "ATL: Sich bewegen (Mobilität & Sturzangst)", correctCues: ["c1", "c2", "c3", "c5", "c11"] },
    { id: "haut", name: "ATL: Für Sicherheit sorgen (Dekubitusrisiko)", correctCues: ["c4", "c6", "c7"] },
    { id: "essen-trinken", name: "ATL: Essen und trinken (Flüssigkeitsdefizit)", correctCues: ["c8", "c9", "c10"] },
  ],

  pes: [
    {
      cluster: "haut", clusterName: "Dekubitus (Kategorie 1)",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Gewebebeeinträchtigung: Dekubitus Kategorie 1 an der rechten Ferse", type: "P" },
        { id: "b2b", text: "Anhaltende Bettlägerigkeit (Rückenlage) und mangelnde Eigenbewegung des operierten Beins", type: "E" },
        { id: "b2c", text: "Nicht wegdrückbare Rötung (Fingertest positiv) an der Ferse", type: "S" },
        { id: "b2e", text: "Hüft-TEP ist vollbelastbar, Hüftverband reizlos, früher mobil mit Gehstock, noch kognitive Fähigkeit vorhanden", type: "R" },
        { id: "b2d", text: "Hüft-TEP ist vollbelastbar", type: "X" },
      ],
      explanation: "Hier liegt bereits ein manifestes <strong>Problem</strong> (P) vor: Ein Dekubitus Kategorie 1. Die <strong>Ursache</strong> (E) sind Druck und Scherkräfte durch die absolute Passivität im Bett. Das <strong>Symptom</strong> (S) ist die klassische nicht-wegdrückbare Rötung. Dass das Bein belastbar ist, ist eine Ressource, aber keine Ursache für den Druck."
    },
    {
      cluster: "essen-trinken", clusterName: "Flüssigkeitsdefizit / Exsikkosegefahr",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Flüssigkeitsdefizit und Gefahr einer Exsikkose (Austrocknung)", type: "P" },
        { id: "b3b", text: "Bewusste Trinkverweigerung aus Angst, zur Toilette gehen zu müssen (und dort zu stürzen)", type: "E" },
        { id: "b3c", text: "Maximal 400 ml Trinkmenge in 24h, trockene, rissige Lippen", type: "S" },
        { id: "b3e", text: "Kann Trinkmotivation durch Getränkewahl steigern (Lieblingstee), ist kognitiv present, klare Problemwahrnehmung zur Angstbegründung", type: "R" },
        { id: "b3d", text: "Rollator steht ungenutzt in der Ecke", type: "X" },
      ],
      explanation: "Das <strong>Problem</strong> (P) ist das klare Flüssigkeitsdefizit. Die <strong>Ursache</strong> (E) ist hier besonders: Sie trinkt nicht, weil sie Angst vor dem Toilettengang hat (Vermeidungsverhalten). Die <strong>Symptome</strong> (S) sind die gemessene Menge und die ausgetrockneten Lippen. Der Rollator hat hiermit primär nichts zu tun."
    },
    {
      cluster: "sich-bewegen", clusterName: "Beeinträchtigte Mobilität & Sturzangst",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Beeinträchtigte körperliche Mobilität und Post-Fall-Syndrom (Sturzangst)", type: "P" },
        { id: "b1b", text: "Traumatisches Sturzereignis, frische OP-Wunde, Verlust des Vertrauens in die eigene Kraft", type: "E" },
        { id: "b1c", text: "Weigert sich aufzustehen, klammert sich fest, äußert panische Angst ('Ich falle wieder')", type: "S" },
        { id: "b1e", text: "Hüft-TEP ist vollbelastbar, war früher mobil mit Gehstock (zeigt Rehabilitation ist erreichbar), Rollator vorhanden", type: "R" },
        { id: "b1d", text: "Trockene Lippen", type: "X" },
      ],
      explanation: "Das <strong>Problem</strong> (P) ist die Kombination aus Immobilität und starker Sturzangst. Die <strong>Ursache</strong> (E) ist das Sturztrauma selbst ('gebranntes Kind scheut das Feuer'). Die <strong>Symptome</strong> (S) sind die verbale Äußerung der Angst und das Abwehrverhalten. Trockene Lippen gehören zum Flüssigkeitsdefizit."
    }
  ],

  smartZiele: [
    {
      cluster: "haut", clusterName: "Dekubitus (Kategorie 1)",
      diagnose: "Dekubitus Kategorie 1 rechte Ferse",
      optionen: [
        { id: "sz2a", text: "Die Rötung an der rechten Ferse ist innerhalb von 3 Tagen deutlich zurückgegangen. Die Ferse wird möglichst druckentlastet gelagert, und die Haut wird regelmäßig auf neue Schäden kontrolliert.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Deutlich“, „möglichst“, „regelmäßig“ – das richtige Ziel sagt: vollständig abgeblasst (Fingertest negativ), Fersenfreilage, keine neuen Hautschäden." },
        { id: "sz2b", text: "Die Rötung an der rechten Ferse ist innerhalb von 3 Tagen vollständig abgeblasst (Fingertest negativ). Die Ferse wird druckfrei gelagert (Fersenfreilage), und es entstehen keine neuen Hautschäden.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Rötung rechte Ferse, Fingertest. <em>Messbar:</em> Vollständig abgeblasst, Fersenfreilage als Maßnahmen-Indikator. <em>Attraktiv:</em> Vermeidet offene Wunde und Schmerz. <em>Realistisch:</em> Bei strikter Druckentlastung erholt sich Kategorie 1 typischerweise in 1-3 Tagen — bei dieser sturzängstlichen Patientin sind 3 Tage realistisch (sie wird nicht zuverlässig spontan umlagern). <em>Terminiert:</em> 3 Tage." },
        { id: "sz2c", text: "Die Rötung an der rechten Ferse ist vollständig abgeblasst (Fingertest negativ). Die Ferse wird druckfrei gelagert (Fersenfreilage), und es entstehen keine neuen Hautschäden an den gefährdeten Stellen.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Spezifisch, messbar, realistisch – es fehlt nur das „innerhalb von 3 Tagen“. Ohne Termin gibt es keinen Zeitpunkt, an dem der Fingertest zur Evaluation gemacht wird." }
      ]
    },
    {
      cluster: "essen-trinken", clusterName: "Flüssigkeitsdefizit / Exsikkosegefahr",
      diagnose: "Gefahr der Exsikkose bei Trinkverweigerung",
      optionen: [
        { id: "sz3a", text: "Frau Schmidt trinkt bis 18:00 Uhr zusätzlich zur jetzigen Menge 2000 ml ihres Lieblingstees, geht dafür selbstständig zur Toilette im Flur und benötigt den Nachtstuhl nicht mehr.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber 2 Liter zusätzlich bis zum Abend bei einer 84-Jährigen mit Herzvorerkrankung ist riskant, und selbstständig zur Flurtoilette widerspricht der Sturzangst. Zu viel auf einmal." },
        { id: "sz3b", text: "Frau Schmidt trinkt bis 18:00 Uhr zusätzlich zur jetzigen Menge schrittweise 800 ml ihres Lieblingstees und nutzt für den Toilettengang angstfrei den Nachtstuhl direkt am Bett.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 800 ml Tee, Nutzung Nachtstuhl. <em>Messbar:</em> 800 ml bis 18 Uhr. <em>Attraktiv:</em> Lieblingstee und Nachtstuhl (nimmt die Sturzangst auf dem langen Weg zum Bad). <em>Realistisch:</em> 800 ml über den Tag verteilt sind machbar. <em>Terminiert:</em> Bis 18:00 Uhr." },
        { id: "sz3c", text: "Frau Schmidt trinkt im Laufe des Tages zusätzlich zur jetzigen Menge mehr von ihrem Lieblingstee und traut sich, für den Toilettengang den Nachtstuhl direkt am Bett zu benutzen.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em> und nicht <em>terminiert</em>.</strong> „Mehr“ und „im Laufe des Tages“ reichen nicht. Das richtige Ziel sagt: 800 ml bis 18:00 Uhr – dann weiß der Spätdienst, was zu prüfen ist." }
      ]
    },
    {
      cluster: "sich-bewegen", clusterName: "Beeinträchtigte Mobilität & Sturzangst",
      diagnose: "Beeinträchtigte Mobilität durch Sturzangst",
      optionen: [
        { id: "sz1a", text: "Frau Schmidt mobilisiert sich in der heutigen Frühschicht in Begleitung von 2 Pflegekräften und mit dem Rollator sicher bis in den Aufenthaltsraum am Ende des Flurs und zurück und äußert dabei keine Angst mehr.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Konkret, messbar, terminiert – aber nach einem Sturz mit Fraktur und ausgeprägter Sturzangst ist der Weg bis zum Aufenthaltsraum am ersten Tag zu weit. Erster Schritt: bis zum Waschbecken." },
        { id: "sz1b", text: "Frau Schmidt mobilisiert sich in der heutigen Frühschicht in Begleitung von 2 Pflegekräften und mit dem Rollator sicher bis vor das Waschbecken und äußert dabei ein Gefühl von Sicherheit.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 2 PK, Rollator, bis zum Waschbecken. <em>Messbar:</em> Zielort erreicht, verbale Äußerung der Sicherheit. <em>Attraktiv:</em> 2 PK geben ihr die nötige Sicherheit gegen die Angst. <em>Realistisch:</em> Der kurze Weg ist am 3. Tag machbar. <em>Terminiert:</em> Heutige Frühschicht." },
        { id: "sz1c", text: "Frau Schmidt mobilisiert sich in Begleitung von 2 Pflegekräften und mit dem Rollator sicher bis vor das Waschbecken und äußert dabei ein Gefühl von Sicherheit. Die Mobilisation wird im Pflegebericht dokumentiert.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Alles andere stimmt – nur „in der heutigen Frühschicht“ fehlt. Ohne Zeitangabe kann die Mobilisation von Schicht zu Schicht verschoben werden." }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "haut", clusterName: "Dekubitus (Kategorie 1)",
      ziel: "Vollständiges Abblassen der Fersenrötung",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson / Pflegehilfskraft", optionen: ["Pflegefachperson / Pflegehilfskraft", "Chirurg", "Reinigungsdienst"] },
        { text: " führt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "ab sofort und kontinuierlich (auch nachts)", optionen: ["ab sofort und kontinuierlich (auch nachts)", "nur nach dem Duschen", "einmal am Tag"] },
        { text: " eine " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "komplette Fersenfreilagerung (mit Kissen unter den Waden, Fersen 'schweben' in der Luft)", optionen: ["komplette Fersenfreilagerung (mit Kissen unter den Waden, Fersen 'schweben' in der Luft)", "Einreibung mit Vaseline", "Wickelung der Füße"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "kontinuierlich 24/7, spätestens alle 2 Stunden Positionskontrolle", optionen: ["kontinuierlich 24/7, spätestens alle 2 Stunden Positionskontrolle", "nur tagsüber", "nur einmal täglich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit weichen Kissen unter den Waden im Pflegebett", optionen: ["mit weichen Kissen unter den Waden im Pflegebett", "mit einem Fersenring aus Schaumstoff", "ganz ohne Hilfsmittel"] },
        { text: " durch, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "konsequent bei jeder Position, mit Hautkontrolle bei jedem Wechsel", optionen: ["konsequent bei jeder Position, mit Hautkontrolle bei jedem Wechsel", "nur wenn gerade Zeit ist", "ohne regelmäßige Hautkontrolle"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Basisaufgabe der Pflege), <strong>Wann</strong> (Ab sofort: Bei Kategorie 1 zählt jede Minute Druck), <strong>Was</strong> (Fersenfreilagerung [die Ferse muss hohlliegen] ist die einzige evidenzbasierte Maßnahme bei Fersendekubitus, Salben oder Ringe sind obsolet!), <strong>Wie oft</strong> (kontinuierlich – nicht einzelne Momente, sondern dauerhafte Entlastung), <strong>Womit</strong> (weiche Kissen im Pflegebett – Fersenringe sind evidenzbasiert obsolet), <strong>Wie</strong> (konsequent, mit Hautkontrolle bei jedem Wechsel). Ziel der Maßnahme: den Auflagedruck vollständig entfernen und die Durchblutung des Gewebes wiederherstellen."
    },
    {
      cluster: "essen-trinken", clusterName: "Flüssigkeitsdefizit / Exsikkosegefahr",
      ziel: "800ml Tee bis 18 Uhr, Nachtstuhl am Bett",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson", optionen: ["Pflegefachperson", "Diätassistentin", "Angehörige"] },
        { text: " stellt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "vor Beginn des Trinktrainings", optionen: ["vor Beginn des Trinktrainings", "erst wenn die Patientin muss", "nachts"] },
        { text: " den " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Nachtstuhl (Toilettenstuhl) direkt griffbereit ans Bett und füllt 800ml Lieblingstee in kleine, leichte Becher", optionen: ["Nachtstuhl (Toilettenstuhl) direkt griffbereit ans Bett und füllt 800ml Lieblingstee in kleine, leichte Becher", "Blasenkatheter bereit", "Kaffeeautomaten ein"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "kontinuierlich verfügbar, Becher wird alle 2–3 Stunden nachgefüllt und angeboten", optionen: ["kontinuierlich verfügbar, Becher wird alle 2–3 Stunden nachgefüllt und angeboten", "nur zweimal täglich", "einmal täglich probieren"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "in direkter Sicht- und Greifweite auf dem Nachttisch", optionen: ["in direkter Sicht- und Greifweite auf dem Nachttisch", "auf dem Fensterbrett außer Reichweite", "im Flur vor der Zimmertür"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "einladend und ohne Druck, mit kleinen wiederholten Angeboten", optionen: ["einladend und ohne Druck, mit kleinen wiederholten Angeboten", "bestimmend, mit Aufforderung den ganzen Becher auf einmal zu trinken", "kommentarlos hinstellen, ohne aktiv anzubieten"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wann & Was</strong> (Die Lösung für das Trinkproblem ist hier paradoxerweise die Toilette! Wenn der Nachtstuhl (mit Sitzerhöhung wegen der Hüft-TEP) direkt am Bett steht, ist der 'gefährliche' Weg zum Bad weg. Das nimmt die Sturzängste und die Patientin traut sich wieder, Flüssigkeit aufzunehmen. Kleine Becher sind leichter zu heben als volle Krüge.), <strong>Wie oft</strong> (kontinuierlich Verfügbarkeit + regelmäßige Angebote – Häufigkeit überwindet die Trinkverweigerung), <strong>Womit</strong> (Sicht- und Greifweite auf dem Nachttisch – nur was sichtbar ist, wird auch getrunken), <strong>Wie</strong> (einladend, ohne Druck – Zwang würde die Ablehnung eher verstärken)."
    },
    {
      cluster: "sich-bewegen", clusterName: "Beeinträchtigte Mobilität & Sturzangst",
      ziel: "Sicherer Transfer ans Waschbecken mit 2 PK",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson zusammen mit einer zweiten Kraft (Schüler/Hilfskraft)", optionen: ["Pflegefachperson zusammen mit einer zweiten Kraft (Schüler/Hilfskraft)", "Tochter der Patientin", "Physiotherapeut allein"] },
        { text: " mobilisiert Frau Schmidt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zur Morgenpflege (im ausgeruhten Zustand)", optionen: ["zur Morgenpflege (im ausgeruhten Zustand)", "direkt nach dem Mittagessen", "mitten in der Nacht"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "schrittweise über die Bettkante, lässt sie dort kurz sitzen (Kreislauf) und begleitet sie dann mit dem Rollator", optionen: ["schrittweise über die Bettkante, lässt sie dort kurz sitzen (Kreislauf) und begleitet sie dann mit dem Rollator", "durch hastiges Hochziehen an den Armen", "mit dem Rollstuhl"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich mindestens 1–2× (graduelles Aufbautraining)", optionen: ["täglich mindestens 1–2× (graduelles Aufbautraining)", "nur einmal pro Woche", "nur wenn der Patient es fordert"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Rollator, auf kurzem Weg vom Bett zum Waschbecken im Zimmer", optionen: ["mit dem Rollator, auf kurzem Weg vom Bett zum Waschbecken im Zimmer", "ohne Rollator, über den gesamten Flur", "mit dem Rollstuhl bis in den Speisesaal"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig, mit viel Zuspruch und in unmittelbarer Nähe", optionen: ["ruhig, mit viel Zuspruch und in unmittelbarer Nähe", "zügig, um den Transfer kurz zu halten", "aus einiger Entfernung beobachtend"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Zu zweit: Eine PK sichert den Rollator, die andere steht eng an der operierten Seite = maximale Sicherheit bei Panik), <strong>Wann</strong> (Morgens ist die meiste Energie da), <strong>Was</strong> (Schrittweise: Erst Kreislauf an Bettkante stabilisieren lassen! Dabei Luxationsprophylaxe nach Hüft-TEP beachten: Hüfte nicht über 90° beugen, Beine nicht überkreuzen, erhöhte Sitzgelegenheiten), <strong>Wie oft</strong> (täglich mit gradueller Steigerung – Häufigkeit überwindet die Sturzangst), <strong>Womit</strong> (Rollator, kurzer machbarer Weg zum Waschbecken), <strong>Wie</strong> (ruhig, mit Zuspruch, in unmittelbarer Nähe – Präsenz vermittelt Sicherheit). Ziel der Maßnahme: die Sturzangst abbauen und Thrombose/Pneumonie vorbeugen."
    }
  ],

  evaluation: [
    {
      cluster: "haut", clusterName: "Dekubitus (Kategorie 1)",
      ziel: "Vollständiges Abblassen der Fersenrötung",
      verlauf: "Tag 4 (Frühdienst): Du überprüfst die rechte Ferse. Sie lag die ganze Nacht hohl (auf einem Kissen ab den Waden). Die Haut an der Ferse ist intakt, die gestrige Rötung ist komplett verschwunden. Der Fingertest zeigt eine normale Durchblutung.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Das ist der Best-Case bei einem Dekubitus Kategorie 1. Durch 100%ige Druckentlastung hat sich das Gewebe über Nacht erholt.", "Teilweise erreicht": "Die Rötung ist komplett weg, also Ziel voll erreicht.", "Nicht erreicht": "Genauer lesen: Die Rötung ist verschwunden." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Ferse ist zwar jetzt wieder rosig, aber sobald sie wieder stundenlang aufliegt, entsteht sofort ein neuer Dekubitus. Die Freilagerung im Bett bleibt Standard.", "Anpassen": "Die Maßnahme funktioniert perfekt, keine Anpassung nötig.", "Beenden": "Gefährlich! Das Gewebe ist stark vorgeschädigt. Beenden der Freilagerung führt sofort zum Rückfall." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Der Dekubitus ist geheilt, die Ferse kann wieder normal auf der Matratze liegen." },
            { id: "bg2b", text: "Die konsequente Druckentlastung war erfolgreich. Da die Immobilität im Bett weiterhin hoch ist, muss die Freilagerung prophylaktisch beibehalten werden." },
            { id: "bg2c", text: "Wir wickeln den Fuß jetzt präventiv ein." }
          ],
          feedback: { "bg2a": "Kategorie 1 heilt schnell, kommt aber noch schneller zurück, wenn die Ursache (Druck im Bett) nicht beseitigt bleibt.", "bg2b": "Genau. Prophylaxe endet nicht, wenn das Problem gelöst ist, sondern erst, wenn das *Risiko* (Immobilität) weg ist.", "bg2c": "Einwickeln erzeugt neuen Druck/Scherkräfte." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Flüssigkeitsdefizit / Exsikkosegefahr",
      ziel: "800ml Tee bis 18 Uhr, Nutzung Nachtstuhl",
      verlauf: "Tag 3 (18:00 Uhr): Der Nachtstuhl steht direkt neben dem Bett. Frau Schmidt hat ihn heute zweimal mit deiner Hilfe genutzt. Auf dem Nachttisch steht eine Kanne Kamillentee. Von den angebotenen 800ml hat sie 600ml getrunken. Sie wirkt etwas wacher, die Lippen sind aber noch trocken.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Nicht ganz. Sie hat 600ml statt der geforderten 800ml getrunken und die Lippen sind noch trocken.", "Teilweise erreicht": "Richtig! Die Maßnahme (Nachtstuhl) hat die Angst genommen und sie trinkt wieder mehr (600ml). Aber das Mengen-Ziel (800ml) wurde noch nicht ganz erreicht.", "Nicht erreicht": "Sie hat getrunken und die Toilette genutzt. Das ist ein deutlicher Fortschritt." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig. Die Strategie (Nachtstuhl am Bett = Angst weg = Patientin trinkt) ist goldrichtig. Sie braucht nur noch etwas Zeit, um den Rückstand aufzuholen.", "Anpassen": "Die Strategie stimmt. Man könnte evtl. das Getränk variieren, aber das Grundprinzip bleibt.", "Beenden": "Wenn wir den Stuhl wegnehmen, hört sie wieder auf zu trinken." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Sie hat zu wenig getrunken, der Arzt muss eine Infusion anordnen." },
            { id: "bg3b", text: "Der Zusammenhang zwischen Toilettenangst und Trinkverweigerung wurde erfolgreich durchbrochen. Das Trinktraining wird mit viel Zuspruch fortgesetzt." },
            { id: "bg3c", text: "Wir zwingen sie abends, die restlichen 200ml schnell auszutrinken." }
          ],
          feedback: { "bg3a": "600ml oral sind besser als nichts. Eine Infusion ist aktuell nicht zwingend nötig, da sie auf dem richtigen Weg ist.", "bg3b": "Genau! Clinical Reasoning bedeutet hier: Das zugrundeliegende Problem (Angst) wurde gelöst, jetzt folgt die Besserung des Symptoms (Trinkmenge) nach und nach.", "bg3c": "Zwang ist ethisch unzulässig und führt zu Aspiration oder Ablehnung." }
        }
      }
    },
    {
      cluster: "sich-bewegen", clusterName: "Beeinträchtigte Mobilität & Sturzangst",
      ziel: "Sicherer Transfer ans Waschbecken mit 2 PK",
      verlauf: "Tag 3 (Morgenpflege): Du kommst mit einer Schülerin ins Zimmer. Frau Schmidt zögert, lässt sich aber an die Bettkante mobilisieren. Eine Pflegekraft steht eng an ihrer Seite, die andere hält den Rollator. Sie steht auf, zittert leicht, klammert sich aber an die Griffe. Nach drei Schritten am Waschbecken sagt sie tief durchatmend: 'Puh, das ging ja doch. Wenn Sie mich so gut festhalten, traue ich mich das heute Mittag nochmal.'",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Sie hat den Ort (Waschbecken) erreicht, 2 PK waren dabei und das Wichtigste: Sie hat ein Gefühl von Sicherheit geäußert ('traue ich mich nochmal'). Ein riesiger Erfolg bei Sturzangst!", "Teilweise erreicht": "Guck nochmal genau hin: Sie stand am Waschbecken, hat den Rollator genutzt und fühlte sich sicher. Alles Kriterien erfüllt.", "Nicht erreicht": "Im Gegenteil! Sie hat das Vermeidungsverhalten durchbrochen." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die 2-Personen-Begleitung gibt ihr aktuell die nötige Sicherheit. Das muss so beibehalten werden, bis sie muskulär und psychisch stabiler ist.", "Anpassen": "Jetzt auf 1 Pflegekraft zu reduzieren, würde die Angst sofort zurückbringen. Erst Vertrauen festigen!", "Beenden": "Bettruhe wäre hier fatal." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Sie kann jetzt wieder alleine laufen, wir lassen den Rollator am Bett." },
            { id: "bg1b", text: "Die physische Präsenz von 2 Pflegekräften hat die Sturzangst durchbrochen. Dieses sichere Setting wird für die nächsten Transfers beibehalten." },
            { id: "bg1c", text: "Das Zittern zeigt, dass die Muskeln zu schwach sind. Strenge Bettruhe ist nötig." }
          ],
          feedback: { "bg1a": "Viel zu früh! Sie braucht weiterhin Begleitung.", "bg1b": "Genau! In der Alterstraumatologie baut man Selbstvertrauen auf, indem man anfangs 'überversorgt' (2 PK) und die Hilfe dann langsam ausschleicht.", "bg1c": "Zittern (Tremor/Schwäche) ist nach Tagen im Bett normal. Das ist ein Grund FÜR das Training, nicht dagegen." }
        }
      }
    }
  ]
};

const fall9 = {
  id: "metzger-paediatrie",
  titel: "Luka Metzger, 9 Jahre",
  setting: "Pädiatrie / Kinderstation",
  schwierigkeit: "leicht",
  text: `Luka Metzger (9 Jahre) wurde gestern Nachmittag wegen eines akuten Neurodermitis-Schubs auf die Kinderstation aufgenommen. Diagnose: Neurodermitis (Atopische Dermatitis) Schweregrad III – das entspricht einem schweren Schub. Die Eltern berichten, der Schub habe sich in den letzten zehn Tagen trotz ambulanter Therapie verschlechtert.

Bei der Übergabe meldet der Nachtdienst: Luka habe die gesamte Nacht kaum geschlafen. Er habe sich trotz kurzgeschnittener Fingernägel und leichter Baumwollkleidung wiederholt an Ellenbeugen und Hals gekratzt. Die feuchten Umschläge (Feuchtverbände / Wet Wraps) seien gegen 3 Uhr abgerutscht und nicht mehr neu angelegt worden.

Am Morgen wirkt Luka erschöpft und weinerlich. Er isst kaum vom Frühstück und sagt: 'Ich will einfach nach Hause.' Bei der Hautinspektion zeigen sich in beiden Ellenbeugen nässende, aufgekratzte Hautstellen (Erosionen) mit frischen Kratzspuren sowie verkrustete Stellen am Hals. Die Haut ist großflächig gerötet, trocken und zeigt Lichenifikationen (Verdickungen durch chronisches Kratzen). Den Juckreiz gibt Luka auf einer Skala von 0–10 mit 8/10 an. Zur Nacht ist ein Antihistaminikum verordnet.

Die Mutter berichtet, Luka werde seit einigen Wochen in der Schule von Mitschülern gemieden. Er weigere sich, in der Turnhalle oder im Schwimmbad mitzumachen, weil er nicht möchte, dass andere seine Haut sehen. Morgens gehe er oft unkonzentriert und müde zur Schule. Der Vater ist als LKW-Fahrer beruflich unterwegs und kann nicht auf Station sein. Die Mutter fragt besorgt: 'Darf er so etwas wie Schokolade oder Pizza eigentlich noch essen?'`,

  cues: [
    { id: "c1",  text: "9 Jahre, Grundschüler",
      relevant: false, cluster: null,
      grund: "Demographische Angabe – liefert Entwicklungskontext, ist aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c2",  text: "Atopische Dermatitis Grad III, akuter Schub",
      relevant: true, cluster: "haut",
      grund: "Die Diagnose erklärt alle aktuellen Symptome und ist Ausgangspunkt der Pflegeplanung (Hautpflege, Antipruritus, Edukation).",
      clusterGrund: "Hauterkrankung betrifft direkt die ATL Sich waschen und kleiden / Hautintegrität." },
    { id: "c3",  text: "Juckreiz 8/10 (NRS)",
      relevant: true, cluster: "haut",
      grund: "Hoher Juckreiz ist das Leitsymptom der Neurodermitis und Auslöser des Juckreiz-Kratz-Zyklus – pflegerisch durch Kühlmaßnahmen und Verbände gut beeinflussbar.",
      clusterGrund: "Juckreiz als Hauptsymptom der beeinträchtigten Hautintegrität – ATL Sich waschen / Haut." },
    { id: "c4",  text: "Nässende Erosionen Ellenbeugen, frische Kratzspuren Hals",
      relevant: true, cluster: "haut",
      grund: "Objektiver Hautbefund – zeigt Ausmaß der Schädigung und den Bedarf für Wundpflege, Verbände und lokale Therapie.",
      clusterGrund: "Akute Hautschädigung als Symptom der beeinträchtigten Hautintegrität." },
    { id: "c5",  text: "Feuchte Verbände nachts abgerutscht, nicht neu angelegt",
      relevant: true, cluster: "haut",
      grund: "Abgerutschte Verbände bedeuten: Schutz und Kühlwirkung waren in der kritischsten Zeit (Nacht) nicht wirksam – erklärt das erneute unkontrollierte Kratzen.",
      clusterGrund: "Unwirksame Pflegemaßnahme führt zu ungebremstem Juckreiz-Kratz-Zyklus – ATL Haut." },
    { id: "c6",  text: "Kaum geschlafen, wiederholt gekratzt trotz Maßnahmen",
      relevant: true, cluster: "schlafen",
      grund: "Schlafstörung durch nächtlichen Pruritus ist ein Hauptproblem bei Neurodermitis – beeinträchtigt Erholung, Immunfunktion und Schulleistung.",
      clusterGrund: "Direkte Beeinträchtigung der ATL Ruhen und schlafen durch Pruritus nocturnus." },
    { id: "c7",  text: "Wirkt erschöpft und weinerlich am Morgen",
      relevant: true, cluster: "schlafen",
      grund: "Sichtbare Folge des gestörten Schlafs – Stimmung und Erholungszustand sind pflegerisch relevant und beeinflussbar.",
      clusterGrund: "Erschöpfung und emotionale Instabilität als Folge des gestörten Schlafs – ATL Schlafen." },
    { id: "c8",  text: "Isst kaum, sagt: 'Ich will einfach nach Hause'",
      relevant: true, cluster: "kommunizieren",
      grund: "Ausdruck von Frustration und emotionalem Rückzug – zeigt die psychische Belastung durch Schmerzen, Schlafmangel und Krankenhausaufenthalt.",
      clusterGrund: "Frustration und Rückzug als Ausdruck der psychosozialen Belastung – ATL Kommunizieren." },
    { id: "c9",  text: "Von Mitschülern wegen Haut gemieden",
      relevant: true, cluster: "kommunizieren",
      grund: "Soziale Ausgrenzung durch sichtbare Hautveränderungen beeinträchtigt Selbstwertgefühl und Lebensqualität erheblich.",
      clusterGrund: "Soziale Stigmatisierung beeinträchtigt die Teilhabe – ATL Kommunizieren / Soziale Sicherheit." },
    { id: "c10", text: "Verweigert Turnen und Schwimmen aus Scham",
      relevant: true, cluster: "kommunizieren",
      grund: "Vermeidungsverhalten aus Scham – altersgemäße Aktivitäten werden aufgegeben, was die soziale und körperliche Entwicklung beeinträchtigt.",
      clusterGrund: "Eingeschränkte soziale und körperliche Aktivitäten – ATL Kommunizieren / Sich bewegen." },
    { id: "c11", text: "Mutter fragt nach Ernährung (Schokolade, Pizza)",
      relevant: true, cluster: "kommunizieren",
      grund: "Zeigt Wissensmangel der Eltern über Triggerfaktoren und Alltagsmanagement bei Neurodermitis – klarer Edukationsbedarf.",
      clusterGrund: "Wissensmangel als pflegerisches Problem der Bezugsperson – ATL Kommunizieren / Edukation." },
    { id: "c12", text: "Fingernägel kurzgeschnitten, Baumwollkleidung vorhanden",
      relevant: true, cluster: "haut",
      grund: "Wichtige Pflegeressource: bereits umgesetzte Kratzprophylaxe schützt vor zusätzlichen Hautläsionen. Pflege erkennt das an, baut darauf auf (Lob, Verstärkung) und ergänzt nur, was noch fehlt — statt von Null zu beginnen.",
      clusterGrund: "Direkte Ressource gegen den Juckreiz-Kratz-Zyklus — gehört zur ATL Sich waschen und kleiden / Hautintegrität." },
    { id: "c13", text: "Stationäre Aufnahme seit gestern Nachmittag",
      relevant: false, cluster: null,
      grund: "Kontextinformation zur Aufnahme – kein eigenständig pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c14", text: "Großflächige Rötung, Trockenheit und Lichenifikationen",
      relevant: true, cluster: "haut",
      grund: "Lichenifikationen zeigen chronische Hautschädigung durch langfristiges Kratzen – wichtige Information für die Hautpflegeplanung (intensive Basistherapie nötig).",
      clusterGrund: "Chronische Hautveränderungen als Zeichen des länger bestehenden Juckreiz-Kratz-Zyklus – ATL Haut." },
    { id: "c15", text: "Schub 10 Tage trotz ambulanter Therapie verschlechtert",
      relevant: false, cluster: null,
      grund: "Anamnestische Information – erklärt die stationäre Aufnahme, ist aber kein eigenständig pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c16", text: "Antihistaminikum zur Nacht verordnet",
      relevant: false, cluster: null,
      grund: "Ärztliche Anordnung. Pflegerisch relevant wäre die Beobachtung von Wirkung (Juckreizreduktion) und Nebenwirkungen (Sedierung, Mundtrockenheit) – nicht die Verordnung selbst.",
      clusterGrund: "" },
    { id: "c17", text: "Morgens unkonzentriert und müde für die Schule (laut Mutter)",
      relevant: true, cluster: "schlafen",
      grund: "Schlafmangel führt zu Konzentrationsproblemen – für ein Schulkind ein häufiges und ernstzunehmendes Folgesymptom der Neurodermitis.",
      clusterGrund: "Konzentrationsprobleme als Folge des gestörten Schlafs – ATL Ruhen und schlafen." },
    { id: "c18", text: "Vater beruflich als LKW-Fahrer unterwegs, nicht auf Station",
      relevant: false, cluster: null,
      grund: "Familiärer Kontext – für Sozialdienst und Entlassungsplanung relevant, aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
  ],

  clusters: [
    { id: "haut",         name: "ATL: Sich waschen und kleiden (Hautintegrität)", correctCues: ["c2","c3","c4","c5","c12","c14"] },
    { id: "schlafen",     name: "ATL: Ruhen und schlafen",                    correctCues: ["c6","c7","c17"] },
    { id: "kommunizieren",name: "ATL: Kommunizieren / Soziale Teilhabe",          correctCues: ["c8","c9","c10","c11"] },
  ],

  pes: [
    {
      cluster: "haut", clusterName: "Hautintegrität / Juckreiz-Kratz-Zyklus",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Beeinträchtigte Hautintegrität mit aktivem Juckreiz-Kratz-Zyklus", type: "P" },
        { id: "b1b", text: "Akuter Neurodermitis-Schub (Grad III), nächtlicher Pruritus mit unkontrolliertem Kratzen, fehlender Verbandsschutz ab 3 Uhr", type: "E" },
        { id: "b1c", text: "Nässende Erosionen Ellenbeugen, Kratzspuren Hals, Juckreiz 8/10, Lichenifikationen, Verbände abgerutscht", type: "S" },
        { id: "b1e", text: "Kooperiert bei Verbandanlage wenn erklärt; Eltern motiviert und anleitungsfähig; Kratzschutz (Baumwollkleidung, kurze Nägel) bereits vorhanden", type: "R" },
        { id: "b1d", text: "Antihistaminikum zur Nacht verordnet", type: "X" },
      ],
      explanation: "Die beeinträchtigte Hautintegrität ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist der akute Schub mit dem typischen Juckreiz-Kratz-Zyklus: Juckreiz führt zum Kratzen, Kratzen schädigt die Haut, Hautschädigung verstärkt den Juckreiz. Dass die Verbände nachts abrutschen, macht diesen Zyklus unkontrollierbar. Die <strong>Symptome</strong> (S) sind direkt beobachtbar: Erosionen, Kratzspuren, Lichenifikationen, NRS 8/10. Das Antihistaminikum ist eine ärztliche Anordnung, kein Bestandteil der Pflegediagnose."
    },
    {
      cluster: "schlafen", clusterName: "Schlafstörung durch nächtlichen Pruritus",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Beeinträchtigter Schlaf durch nächtlichen Pruritus (Pruritus nocturnus)", type: "P" },
        { id: "b2b", text: "Anhaltender Juckreiz in der Nacht bei akutem Neurodermitis-Schub, Kratzreflex auch im Schlaf, fehlender Verbandsschutz nach 3 Uhr", type: "E" },
        { id: "b2c", text: "Kaum geschlafen, wiederholt gekratzt, erschöpft und weinerlich am Morgen, Konzentrationsprobleme in der Schule", type: "S" },
        { id: "b2e", text: "Nimmt Abendrituale an; Eltern präsent und unterstützend; Zimmer ist ruhig", type: "R" },
        { id: "b2d", text: "Vater beruflich unterwegs", type: "X" },
      ],
      explanation: "Der gestörte Schlaf ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist der Pruritus nocturnus: Der Kratzzwang ist im Schlaf unkontrolliert und wurde durch fehlende Verbände nach 3 Uhr verschlimmert. Die <strong>Symptome</strong> (S) zeigen sich am Morgen: Erschöpfung, emotionale Instabilität und – als Langzeitfolge – Konzentrationsprobleme in der Schule. Dass der Vater nicht auf Station ist, liefert Kontext, gehört aber nicht zur Pflegediagnose."
    },
    {
      cluster: "kommunizieren", clusterName: "Psychosoziale Belastung / Stigmatisierung",
      prioritaet: "Chronisches Problem",
      bausteine: [
        { id: "b3a", text: "Psychosoziale Belastung mit eingeschränkter sozialer Teilhabe durch Stigmatisierung", type: "P" },
        { id: "b3b", text: "Sichtbare Hautveränderungen mit sozialer Ausgrenzung durch Peers, Scham, fehlendes Alltagswissen bei Eltern über Neurodermitis-Management", type: "E" },
        { id: "b3c", text: "Meidet Turnen und Schwimmen, wird gemieden, äußert Frustration ('Will nach Hause'), Mutter verunsichert durch Fehlannahmen zur Ernährung", type: "S" },
        { id: "b3e", text: "Spricht über Schule auf Nachfrage; Mutter sehr engagiert und aufgeschlossen für Edukation", type: "R" },
        { id: "b3d", text: "Stationäre Aufnahme seit gestern", type: "X" },
      ],
      explanation: "Die psychosoziale Belastung ist das <strong>Problem</strong> (P). Für ein 9-jähriges Kind ist soziale Zugehörigkeit zentral – die sichtbare Erkrankung wirkt wie eine Barriere. Die <strong>Ursachen</strong> (E) liegen in der Stigmatisierung durch Peers und dem Wissensmangel der Eltern, der zu Fehlannahmen führt (z.B. 'darf keine Schokolade'). Die <strong>Symptome</strong> (S) sind beobachtbar: Vermeidungsverhalten, emotionaler Rückzug, verunsicherte Mutter. Die stationäre Aufnahme liefert Kontext, gehört aber nicht zur Diagnose."
    },
  ],

  smartZiele: [
    {
      cluster: "haut", clusterName: "Hautintegrität / Juckreiz-Kratz-Zyklus",
      diagnose: "Beeinträchtigte Hautintegrität mit Juckreiz-Kratz-Zyklus",
      optionen: [
        { id: "sz1a", text: "Luka hat innerhalb von 48 Stunden deutlich weniger Juckreiz. Die feuchten Verbände bleiben nachts möglichst lange an Ort und Stelle, und die Mutter weiß, was den Juckreiz auslösen kann.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Deutlich weniger“, „möglichst lange“, „weiß“ – das richtige Ziel setzt: NRS ≤ 5/10, Verbände halten die Nacht (keine frischen Blutspuren), Mutter benennt 2 Trigger." },
        { id: "sz1b", text: "Luka gibt den Juckreiz innerhalb von 48 Stunden mit ≤5/10 (NRS) an. Die feuchten Verbände halten die Nacht durch (Kontrolle morgens: keine frischen Blutspuren). Die Mutter benennt 2 bekannte Triggerfaktoren.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> NRS-Ziel, Verbandsstatus, Triggerwissen. <em>Messbar:</em> NRS ≤5, Verbände intakt ja/nein, 2 Trigger benennbar. <em>Attraktiv:</em> Einbezug der Mutter stärkt das häusliche Management. <em>Realistisch:</em> Juckreizreduktion (nicht -freiheit) in 48h ist erreichbar. <em>Terminiert:</em> 48 Stunden." },
        { id: "sz1c", text: "Luka gibt den Juckreiz innerhalb von 48 Stunden mit 0/10 (NRS) an und kratzt sich nicht mehr. Die Haut ist morgens vollständig abgeheilt, und die Mutter benennt alle relevanten Triggerfaktoren.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber Juckreiz 0/10 und abgeheilte Haut nach zwei Tagen gibt es bei Neurodermitis nicht. Unrealistische Ziele frustrieren gerade Kinder und Eltern." }
      ]
    },
    {
      cluster: "schlafen", clusterName: "Schlafstörung durch nächtlichen Pruritus",
      diagnose: "Beeinträchtigter Schlaf durch Pruritus nocturnus",
      optionen: [
        { id: "sz2a", text: "Luka schläft innerhalb von 2 Nächten mit pflegerischer Schlafvorbereitung (Hautpflege, feuchte Verbände, kühles Zimmer) besser und wacht seltener durch Kratzen auf. Der Nachtdienst behält ihn im Blick.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Besser“ und „seltener“ kann man nicht zählen. Das richtige Ziel sagt: mind. 5 Stunden am Stück, Raumtemperatur 18–20 °C, Kratzepisoden dokumentiert." },
        { id: "sz2b", text: "Luka schläft innerhalb von 2 Nächten mit pflegerischer Schlafvorbereitung (Hautpflege, feuchte Verbände, Raumtemperatur 18–20°C) mind. 5 Stunden am Stück. Der Nachtdienst dokumentiert Kratzepisoden.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Schlafvorbereitung konkret benannt. <em>Messbar:</em> 5 Stunden, Dokumentation von Kratzepisoden. <em>Attraktiv:</em> Zeigt, dass pflegerische Maßnahmen den Schlaf direkt verbessern können. <em>Realistisch:</em> 5 Stunden kontinuierlicher Schlaf mit Antipruritus-Maßnahmen erreichbar. <em>Terminiert:</em> 2 Nächte." },
        { id: "sz2c", text: "Luka schläft mit pflegerischer Schlafvorbereitung (Hautpflege, feuchte Verbände, Raumtemperatur 18–20°C) mind. 5 Stunden am Stück. Der Nachtdienst dokumentiert Kratzepisoden und Aufwachzeiten.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Konkret und messbar – es fehlt „innerhalb von 2 Nächten“. Ohne Termin weiß der Frühdienst nicht, ab wann das Schlafprotokoll bewertet wird." }
      ]
    },
    {
      cluster: "kommunizieren", clusterName: "Psychosoziale Belastung / Stigmatisierung",
      diagnose: "Psychosoziale Belastung mit eingeschränkter sozialer Teilhabe",
      optionen: [
        { id: "sz3a", text: "Luka weiß bis zur Entlassung, dass er trotz Neurodermitis vieles machen kann, was andere Kinder auch tun. Mutter und Luka sind über Trigger und Alltagstipps informiert und fühlen sich sicherer.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Weiß“, „informiert“, „sicherer“ – das richtige Ziel macht es prüfbar: Luka nennt 2 Alltagsaktivitäten, die Familie erhält eine schriftliche Kurzinformation." },
        { id: "sz3b", text: "Luka nennt bis zur Entlassung 2 Alltagsaktivitäten, die er trotz Neurodermitis durchführen kann (z.B. Schwimmen mit anschließender Nachfettung). Mutter und Luka erhalten eine schriftliche Kurzinformation zu häufigen Triggern und Alltagstipps.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 2 Aktivitäten benennen, schriftliche Info. <em>Messbar:</em> Aktivitäten benannt ja/nein, Info ausgehändigt. <em>Attraktiv:</em> Ermächtigt Kind und Familie – korrigiert Fehlannahmen positiv ('du darfst fast alles!'). <em>Realistisch:</em> Bis Entlassung gut erreichbar. <em>Terminiert:</em> Bis Entlassung." },
        { id: "sz3c", text: "Luka nennt 2 Alltagsaktivitäten, die er trotz Neurodermitis durchführen kann (z.B. Schwimmen mit anschließender Nachfettung). Mutter und Luka erhalten eine schriftliche Kurzinformation zu häufigen Triggern und Alltagstipps.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Inhaltlich identisch mit dem richtigen Ziel – nur „bis zur Entlassung“ fehlt. Gerade bei Beratungszielen ist der Zeitpunkt wichtig, sonst passiert es am Ende nicht mehr." }
      ]
    },
  ],

  sechsW: [
    {
      cluster: "haut", clusterName: "Hautintegrität / Juckreiz-Kratz-Zyklus",
      ziel: "Juckreiz auf ≤5/10 senken, Verbände nachts sichern",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (und anschließend angeleite Eltern)", optionen: ["Pflegefachperson (und anschließend angeleite Eltern)", "Reinigungspersonal", "Eltern allein ohne Anleitung"] },
        { text: " legt bei Luka " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich abends ca. 30 Min. vor dem Schlafen", optionen: ["täglich abends ca. 30 Min. vor dem Schlafen", "nur bei starkem Juckreiz tagsüber", "einmal morgens nach dem Aufstehen"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "feuchte Verbände (wet wraps) nach rückfettender Basiscreme auf betroffene Hautareale", optionen: ["feuchte Verbände (wet wraps) nach rückfettender Basiscreme auf betroffene Hautareale", "trockene Verbände ohne Creme", "Pflaster nur auf einzelne Kratzer"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "2× täglich (morgens und abends) + nach Bedarf bei Juckreizspitzen", optionen: ["2× täglich (morgens und abends) + nach Bedarf bei Juckreizspitzen", "nur abends", "einmal täglich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "an Ellenbeugen, Hals und allen weiteren betroffenen Arealen", optionen: ["an Ellenbeugen, Hals und allen weiteren betroffenen Arealen", "nur an der stärksten Stelle", "am gesamten Körper gleichzeitig"] },
        { text: " an, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig und behutsam, Luka altersgerecht einbezogen", optionen: ["ruhig und behutsam, Luka altersgerecht einbezogen", "zügig, ohne Erklärung, damit es schnell vorbei ist", "bestimmend, notfalls auch gegen seinen Widerstand"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson zunächst – wet wraps erfordern korrekte Technik; danach Eltern anleiten, damit sie die Maßnahme zu Hause fortführen können), <strong>Wann</strong> (abends vor dem Schlafen – die Nacht ist die kritischste Phase für das Kratzen), <strong>Was</strong> (wet wraps = zuerst die verordnete Creme/Basistherapie großzügig auftragen, direkt darüber den feuchten Innenverband, dann den trockenen Außenverband – Reihenfolge ist entscheidend!), <strong>Wie oft</strong> (2× täglich + nach Bedarf – konsequente Wiederholung verstärkt die Gewöhnung und reduziert den Kratzzwang), <strong>Womit</strong> (gezielt auf betroffene Areale – großflächige Wet Wraps am ganzen Körper kühlen stark aus und sind nur nach ärztlicher Absprache sinnvoll), <strong>Wie</strong> (ruhig und behutsam, Luka altersgerecht einbezogen – das senkt die Abwehr gegen die Prozedur). Ziel der Maßnahme: den Juckreiz durch Kühlung lindern, die Hautfeuchtigkeit erhöhen und das Kratzen in der Nacht reduzieren."
    },
    {
      cluster: "schlafen", clusterName: "Schlafstörung durch nächtlichen Pruritus",
      ziel: "5 Stunden Schlaf am Stück, Kratzepisoden reduzieren",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (in Zusammenarbeit mit Mutter)", optionen: ["Pflegefachperson (in Zusammenarbeit mit Mutter)", "Nachtdienst allein im Vorbeigehen", "Luka selbst"] },
        { text: " bereitet Lukas Nachtruhe " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich ca. 30–45 Min. vor dem Schlafen", optionen: ["täglich ca. 30–45 Min. vor dem Schlafen", "nur wenn Luka von selbst klagt", "kurz vor Mitternacht"] },
        { text: " durch " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Hautpflege (Eincremen), feuchte Verbände, Raumkühlung (18–20°C) und ruhige Einschlafroutine", optionen: ["Hautpflege (Eincremen), feuchte Verbände, Raumkühlung (18–20°C) und ruhige Einschlafroutine", "Gabe eines Sedativums ohne ärztliche Anordnung", "Fernseher anlassen damit er einschläft"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich, jede Nacht", optionen: ["täglich, jede Nacht", "nur bei Schlafstörungen", "2× wöchentlich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im abgedunkelten, kühlen Patientenzimmer", optionen: ["im abgedunkelten, kühlen Patientenzimmer", "auf dem beleuchteten Stationsflur", "im Aufenthaltsraum mit anderen Kindern"] },
        { text: " vor und dokumentiert Kratzepisoden, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "als feste, ruhige Abendroutine ohne Hektik", optionen: ["als feste, ruhige Abendroutine ohne Hektik", "spontan und je nach Tagesform unterschiedlich", "hastig, um Zeit zu sparen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegeperson und Mutter gemeinsam – Routine braucht Kontinuität), <strong>Wann</strong> (30–45 Min. vorher: Creme braucht Einziehzeit, bevor Verbände angelegt werden), <strong>Was</strong> (Dreiklang: Hautpflege + Kühlung + Routine – jede Maßnahme allein reicht nicht; Wärme ist ein Juckreiz-Trigger!), <strong>Wie oft</strong> (täglich, jede Nacht – Konsequenz ist bei Neurodermitis-Schlafstörungen der Schlüssel zur Besserung), <strong>Womit</strong> (kühles, ruhiges Zimmer: Wärme und Reizüberflutung verstärken den Pruritus), <strong>Wie</strong> (feste, ruhige Routine ohne Hektik – Konsequenz ist bei Neurodermitis-Schlafstörungen der Schlüssel). Ziel der Maßnahme: den Juckreiz-Kratz-Zyklus in der Nacht unterbrechen und die Schlafqualität systematisch verbessern."
    },
    {
      cluster: "kommunizieren", clusterName: "Psychosoziale Belastung / Stigmatisierung",
      ziel: "Selbstwirksamkeit stärken, Fehlannahmen korrigieren",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (ggf. mit Kinderpsychologie / Sozialdienst)", optionen: ["Pflegefachperson (ggf. mit Kinderpsychologie / Sozialdienst)", "Reinigungspersonal", "Mitpatienten auf der Station"] },
        { text: " führt " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich in ruhigen Momenten (z.B. nach der Morgenpflege)", optionen: ["täglich in ruhigen Momenten (z.B. nach der Morgenpflege)", "nur auf ausdrücklichen Wunsch der Mutter", "einmal kurz vor der Entlassung"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "altersgerechte Edukationsgespräche mit Luka und Mutter zu Triggern, Alltagsmanagement und möglichen Aktivitäten (z.B. Schwimmen mit Nachfettung)", optionen: ["altersgerechte Edukationsgespräche mit Luka und Mutter zu Triggern, Alltagsmanagement und möglichen Aktivitäten (z.B. Schwimmen mit Nachfettung)", "ausschließlich medizinische Fachgespräche mit der Mutter ohne Kind", "Schweigen, um Luka nicht zu belasten"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1–2× täglich in kurzen Einheiten (10–15 Min.)", optionen: ["1–2× täglich in kurzen Einheiten (10–15 Min.)", "einmal zur Entlassung", "nur bei Nachfrage"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im ruhigen Patientenzimmer, auf Augenhöhe mit Luka", optionen: ["im ruhigen Patientenzimmer, auf Augenhöhe mit Luka", "auf dem belebten Stationsflur", "ausschließlich beim Arztgespräch"] },
        { text: " durch, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "kindgerecht, ermutigend und ohne Fachsprache", optionen: ["kindgerecht, ermutigend und ohne Fachsprache", "mit medizinischer Fachsprache wie bei Erwachsenen", "beiläufig, ohne feste Zeit dafür einzuplanen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegeperson ist oft erste Anlaufstelle für Alltagsfragen – Kinderpsychologie oder Sozialdienst können ergänzen), <strong>Wann</strong> (täglich, nicht nur einmal: Wissen braucht Wiederholung und Vertrauen Zeit), <strong>Was</strong> (Kernbotschaft: 'Du darfst fast alles – du musst nur wissen wie.' Schwimmen mit Nachfettung ist möglich! Ernährung ist bei Neurodermitis individuell, selten pauschale Verbote), <strong>Wie oft</strong> (1–2× täglich in kurzen Einheiten – Kinder können sich nicht lange konzentrieren, Wiederholung ist wichtiger als Länge), <strong>Womit</strong> (ruhiges Zimmer, Augenhöhe mit dem Kind), <strong>Wie</strong> (kindgerecht, ermutigend, ohne Fachsprache – Alltagssprache statt Fachbegriffe). Ziel der Maßnahme: Fehlannahmen korrigieren, Handlungskompetenz stärken und Luka ermutigen, trotz Erkrankung am sozialen Leben teilzunehmen."
    },
  ],

  evaluation: [
    {
      cluster: "haut", clusterName: "Hautintegrität / Juckreiz-Kratz-Zyklus",
      ziel: "Juckreiz ≤5/10, keine frischen Blutspuren morgens, Mutter benennt 2 Trigger",
      verlauf: "Tag 2: Luka gibt den Juckreiz mit 5/10 an (gestern: 8/10). Die feuchten Verbände hielten bis 5 Uhr morgens. Die Pflegekraft findet keine frischen Blutspuren. Die Haut nässt deutlich weniger, zeigt aber weiterhin Rötung und Trockenheit. Die Mutter benennt spontan 'Schwitzen' und 'Stress in der Schule' als bekannte Trigger.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Alle drei Zielkriterien sind erfüllt: Juckreiz 5/10 (≤5 ✓), keine frischen Blutspuren (✓), Mutter nennt 2 Trigger (✓). Ein messbarer Erfolg.", "Teilweise erreicht": "Genauer hinschauen: Alle drei Kriterien sind tatsächlich erfüllt – NRS ≤5, keine Blutspuren, 2 Trigger benannt. Das ist vollständig erreicht.", "Nicht erreicht": "Doch: Juckreiz von 8 auf 5 gesenkt, keine Blutspuren, 2 Trigger benannt. Das sind klare, messbare Fortschritte." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Maßnahme wirkt – Konsequenz ist bei Neurodermitis entscheidend. Jetzt Eltern für die Heimanwendung der wet wraps anleiten.", "Anpassen": "Aktuell kein Grund zur Anpassung – alle Zielkriterien wurden erreicht. Anpassung erst bei Stagnation.", "Beenden": "Zu früh. Die Haut ist besser, aber noch nicht stabil. Chronische Erkrankung braucht konsequente Fortführung bis zur Entlassung und Anleitung für zu Hause." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Die Haut ist wieder normal, wet wraps sind nicht mehr nötig." },
            { id: "bg1b", text: "Die Kombination aus Basiscreme und wet wraps hat den Juckreiz-Kratz-Zyklus wirksam unterbrochen. Die Maßnahme wird fortgesetzt und die Eltern für die Heimanwendung angeleitet." },
            { id: "bg1c", text: "Juckreiz 5/10 ist noch zu hoch, deshalb müssen sofort stärkere Medikamente eingesetzt werden." }
          ],
          feedback: { "bg1a": "Die Haut zeigt noch Rötung und Trockenheit – sie ist noch nicht stabil. Das Ziel war Reduktion, nicht vollständige Abheilung.", "bg1b": "Genau! Die Maßnahme wirkt – und der Wissenstransfer an die Eltern ist das nächste wichtige Ziel.", "bg1c": "5/10 ist das vereinbarte Ziel und zeigt eine deutliche Verbesserung. Medikamentöse Eskalation ist eine ärztliche Entscheidung, keine pflegerische." }
        }
      }
    },
    {
      cluster: "schlafen", clusterName: "Schlafstörung durch nächtlichen Pruritus",
      ziel: "Mind. 5 Stunden Schlaf am Stück, Kratzepisoden dokumentiert",
      verlauf: "Tag 2: Laut Nachtdienst hat Luka ca. 5,5 Stunden geschlafen, mit einer Unterbrechung gegen 2 Uhr (kurze Kratzepisode, Verbände kurz gerutscht). Die Verbände wurden um 2 Uhr kontrolliert und neu befestigt. Morgens wirkt Luka deutlich erholter, isst sein Frühstück auf und sagt: 'Heute war's nicht so schlimm.'",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast! Gesamtschlafdauer ≥5h ist gut – aber das Ziel war '5 Stunden am Stück'. Die Unterbrechung durch eine Kratzepisode um 2 Uhr macht es zu einem Teilerfolg.", "Teilweise erreicht": "Richtig! Schlafdauer gesamt 5,5h (✓) – aber nicht durchgehend, da um 2 Uhr eine Kratzepisode mit Verbandskorrektur nötig war. Positive Tendenz, noch nicht vollständig.", "Nicht erreicht": "Nicht unterschätzen: 5,5 Stunden insgesamt ist deutlich besser als die erste Nacht. Und Luka selbst sagt: 'nicht so schlimm'. Das zählt." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Die Grundstrategie wirkt – aber der Schwachpunkt liegt bei 2 Uhr: Verbände rutschen. Eine gezielte Anpassung der Befestigung oder ein aktives Kontrollintervall des Nachtdienstes wäre sinnvoll.", "Anpassen": "Richtig! Der Schlaf verbessert sich, aber die Kratzepisode um 2 Uhr zeigt konkreten Handlungsbedarf: Verbandsfixierung optimieren oder Nachtdienstkontrolle zur kritischen Zeit einplanen.", "Beenden": "Noch zu früh. Die Nacht war besser, aber das Ziel '5h am Stück' ist noch nicht stabil erreicht." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Luka schläft jetzt gut, weitere Schlafmaßnahmen sind nicht nötig." },
            { id: "bg2b", text: "Die Schlafqualität verbessert sich deutlich. Die Verbandsfixierung wird optimiert und der Nachtdienst kontrolliert die Verbände aktiv gegen 2 Uhr." },
            { id: "bg2c", text: "Wegen der Unterbrechung um 2 Uhr braucht Luka jetzt ein Schlafmittel." }
          ],
          feedback: { "bg2a": "Das Ziel '5h am Stück' ist noch nicht stabil – und eine Kratzepisode hat die Nacht unterbrochen. Die Maßnahmen wirken, brauchen aber Anpassung.", "bg2b": "Genau! Gezielte Nachkontrolle und bessere Fixierung greifen das konkrete Problem auf – ohne Medikamente.", "bg2c": "Schlafmittel bei Kindern sind erste Wahl nur bei medizinischer Indikation und ärztlicher Entscheidung. Die pflegerische Schlafvorbereitung wirkt bereits – sie muss nur optimiert werden." }
        }
      }
    },
    {
      cluster: "kommunizieren", clusterName: "Psychosoziale Belastung / Stigmatisierung",
      ziel: "2 Aktivitäten trotz Neurodermitis benennen, schriftliche Info ausgehändigt",
      verlauf: "Tag 2: Im Gespräch sagt Luka: 'Ich wusste nicht, dass ich nach dem Schwimmen einfach eincremen kann.' Er nennt spontan 'Fußball spielen' als weitere Aktivität, die er trotz Erkrankung machen kann. Die Mutter erhält eine schriftliche Kurzinformation und sagt: 'Das mit der Pizza und Schokolade – das hab ich nicht gewusst, ich dachte er darf das alles nicht.' Auf die Frage, ob er sich anderen Kindern auf Station vorstellen möchte, reagiert Luka noch zurückhaltend.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Luka nennt 2 Aktivitäten (Schwimmen mit Nachfettung + Fußball) ✓, die schriftliche Information wurde ausgehändigt und verstanden ✓. Beide Zielkriterien erfüllt.", "Teilweise erreicht": "Schau nochmal: Er nennt Schwimmen (korrigierte Fehlannahme) + Fußball = 2 Aktivitäten. Info ausgehändigt, Mutter versteht sie. Alle Kriterien sind erfüllt.", "Nicht erreicht": "Doch. Beide Zielkriterien sind erfüllt – 2 Aktivitäten benannt, Info ausgehändigt. Die Zurückhaltung gegenüber Mitpatienten war kein Bestandteil des Ziels." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Edukation wirkt – Fehlannahmen wurden korrigiert. Das Thema Schule und sozialer Kontakt zu Peers braucht weitere Gespräche bis zur Entlassung.", "Anpassen": "Die Maßnahme wirkt gut und das Ziel ist erreicht. Anpassung wäre erst bei Stagnation sinnvoll.", "Beenden": "Das Ziel ist zwar erreicht, aber psychosoziale Unterstützung sollte bis zur Entlassung fortgeführt werden – das Schulthema ist noch nicht vollständig bearbeitet." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Luka und die Mutter wissen jetzt alles Wichtige, weitere Gespräche sind nicht nötig." },
            { id: "bg3b", text: "Der Wissenstransfer ist gelungen und das Ziel erreicht. Die Edukation wird bis zur Entlassung fortgesetzt – mit Fokus auf Schule, Peers und den Umgang mit Fragen der Mitschüler." },
            { id: "bg3c", text: "Luka ist noch zurückhaltend gegenüber Mitpatienten, daher muss sofort ein Kindertherapeut hinzugezogen werden." }
          ],
          feedback: { "bg3a": "Einmal Information geben ist ein Anfang – Verhaltensänderung braucht Wiederholung und Bestätigung. Das Schulthema und der Peer-Kontakt sind noch offen.", "bg3b": "Genau! Die Basis ist gelegt. Schule und Peers sind das nächste Thema – und das ist erreichbar.", "bg3c": "Zurückhaltung gegenüber Fremden ist bei einem 9-jährigen Kind völlig normal. Ein Therapeut wäre erst bei deutlichen psychischen Symptomen angezeigt." }
        }
      }
    },
  ],
};

const fall10 = {
  id: "berger-depression",
  titel: "Anna Berger, 34 Jahre",
  setting: "Psychiatrie / Akutstation",
  schwierigkeit: "mittel",
  text: `Anna Berger (34 Jahre) wurde gestern Abend durch ihren Hausarzt auf die psychiatrische Akutstation eingewiesen. Anlass war eine deutliche Verschlechterung einer bekannten wiederkehrenden (rezidivierenden) Depression in den letzten vier Wochen. Ihr Mann hatte den Arzt alarmiert, da Anna seit Tagen kaum das Bett verlassen und aufgehört hatte zu essen.

Bei der Aufnahme wirkt Anna apathisch, spricht sehr leise und mit langen Pausen. Sie vermeidet Augenkontakt und hat Mühe, Fragen vollständig zu beantworten. Sie sagt: „Es hat alles keinen Sinn mehr." Suizidale Gedanken verneint sie auf Nachfrage zunächst, gibt jedoch an, den Tod manchmal nicht mehr zu fürchten. Ein konkreter Suizidplan wird verneint, die Gedanken werden als passiv eingestuft.

Die Pflegekraft im Frühdienst berichtet: Anna habe die Nacht größtenteils wach verbracht und sei bereits um 4 Uhr in der Frühbeobachtung mit offenen Augen im Bett liegend vorgefunden worden. Das Frühstück blieb fast unberührt. Die morgendliche Körperpflege begann Anna nur nach mehrfacher Aufforderung und brach sie nach wenigen Minuten ab. Die Haare sind fettig, die Kleidung dieselbe wie bei der Aufnahme.

Im Aufnahmegespräch ergibt sich: Anna ist seit drei Wochen krankgeschrieben (Beruf: Lehrerin), hat den Kontakt zu Freundinnen vollständig abgebrochen und antwortet seit Wochen nicht mehr auf Nachrichten. Ihr BDI-II-Score bei Aufnahme beträgt 38 (schwere Depression). Der Stationsarzt hat heute Sertralin 50 mg neu angesetzt. Das Körpergewicht ist in den letzten vier Wochen um 4 kg gesunken. Die Stimmung sei morgens am schlimmsten, bessere sich nachmittags leicht.`,

  cues: [
    { id: "c1",  text: "34 Jahre, verheiratet, Lehrerin (seit 3 Wochen krankgeschrieben)",
      relevant: false, cluster: null,
      grund: "Demographische und biographische Angabe – liefert Kontext, ist aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c2",  text: "Bekannte rezidivierende Depression, aktuelle Episode seit ca. 4 Wochen",
      relevant: true,  cluster: "antrieb",
      grund: "Die Diagnose erklärt alle aktuellen Symptome (Antrieb, Schlaf, sozialer Rückzug) und ist Grundlage der Pflegeplanung.",
      clusterGrund: "Die Depression als Ursache der Antriebslosigkeit und Selbstvernachlässigung – direkte Beeinträchtigung der ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c3",  text: "BDI-II: 38 (schwere Depression)",
      relevant: true,  cluster: "antrieb",
      grund: "Ein BDI-II-Wert ≥ 29 gilt als schwere Depression – objektiviert das Ausmaß der Beeinträchtigung und ist relevant für die Pflegeintensität.",
      clusterGrund: "Objektiviertes Schweregradmaß der depressiven Symptomatik – betrifft die ATL Sich beschäftigen und Selbstfürsorge." },
    { id: "c4",  text: '„Es hat alles keinen Sinn mehr."',
      relevant: true,  cluster: "kommunizieren",
      grund: "Aussage der Hoffnungslosigkeit ist ein zentrales Depressionssymptom und Hinweis auf mögliche Suizidalität – hohe Relevanz für Sicherheit.",
      clusterGrund: "Ausdruck von Hoffnungslosigkeit betrifft das existenzielle Erleben – ATL Kommunizieren / Existenzielles Erleben." },
    { id: "c5",  text: "Passive Suizidgedanken (kein akuter Plan, kein konkreter Suizidplan)",
      relevant: true,  cluster: "kommunizieren",
      grund: "Passiver Suizidgedanke: 'Tod nicht mehr fürchten' – erfordert sofortige Einschätzung, Sicherheitsplan und engmaschige Beobachtung.",
      clusterGrund: "Suizidalität ist eine pflegerelevante Sicherheitsproblematik – ATL Kommunizieren / Existenzielles Erleben." },
    { id: "c6",  text: "Früherwachen: bereits um 4 Uhr wach, Nacht kaum geschlafen",
      relevant: true,  cluster: "schlafen",
      grund: "Früherwachen ist ein klassisches vegetatives Depressionssymptom (typisch für melancholische Depression) – pflegerisch durch Schlafrituale und Schlafprotokoll beeinflussbar.",
      clusterGrund: "Schlafstörung durch Früherwachen – direkte Beeinträchtigung der ATL Ruhen und schlafen." },
    { id: "c7",  text: "Apathisch, kein Augenkontakt, spricht sehr leise mit langen Pausen",
      relevant: true,  cluster: "kommunizieren",
      grund: "Psychomotorische Verlangsamung und Apathie sind typische Depressionssymptome – beeinflussen die pflegerische Kommunikation und das Beziehungsangebot.",
      clusterGrund: "Eingeschränkte verbale und nonverbale Kommunikationsfähigkeit – ATL Kommunizieren." },
    { id: "c8",  text: "Körperpflege nach Aufforderung begonnen, nach wenigen Minuten abgebrochen",
      relevant: true,  cluster: "antrieb",
      grund: "Zeigt das konkrete Selbstversorgungsdefizit: Anna kann zwar körperlich, aber hat nicht die Antriebsressourcen, die Pflege zu vollenden.",
      clusterGrund: "Selbstversorgungsdefizit bei der Körperpflege durch Antriebslosigkeit – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c9",  text: "Haare fettig, Kleidung noch von der Aufnahme",
      relevant: true,  cluster: "antrieb",
      grund: "Objektives Zeichen der Selbstvernachlässigung – zeigt den Grad des Antriebsverlusts und ist pflegerisch direkt adressierbar.",
      clusterGrund: "Äußeres Zeichen des Selbstversorgungsdefizits – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c10", text: "Frühstück fast unberührt gelassen",
      relevant: true,  cluster: "antrieb",
      grund: "Direkt beobachtbares Antriebs- und Anhedoniesymptom — pflegerisch wichtig zur Verlaufseinschätzung und für die Tagesstrukturierung (Mahlzeitenbegleitung, kleine Portionen, Wunschkost).",
      clusterGrund: "Mahlzeiteneinnahme als Teil der Tagesstruktur — gehört zur ATL Raum und Zeit gestalten / Selbstfürsorge." },
    { id: "c11", text: "Gewichtsabnahme 4 kg in 4 Wochen",
      relevant: true,  cluster: "antrieb",
      grund: "Kardinal-Symptom der schweren depressiven Episode (somatisches Syndrom). Pflegerisch relevant für Beobachtung, Wiegerhythmus und ggf. Trinknahrung — kein rein ärztliches Thema.",
      clusterGrund: "Gewichtsverlust als somatisches Depressionssymptom — pflegerische Beobachtung und Maßnahmen (Mahlzeitenbegleitung, Wiegen) gehören zur ATL Selbstfürsorge." },
    { id: "c12", text: "Sozialer Rückzug: Freundinnenkontakt abgebrochen, Nachrichten unbeantwortet",
      relevant: true,  cluster: "kommunizieren",
      grund: "Sozialer Rückzug ist ein Kernsymptom der Depression und pflegerisch durch schrittweisen Beziehungsaufbau beeinflussbar.",
      clusterGrund: "Sozialer Rückzug betrifft die ATL Kommunizieren / Soziale Teilhabe." },
    { id: "c13", text: "Ehemann hat den Hausarzt alarmiert",
      relevant: false, cluster: null,
      grund: "Informationsquelle und Kontext der Einweisung – kein pflegerisch eigenständiges Problem in dieser Akutphase.",
      clusterGrund: "" },
    { id: "c14", text: "Seit Tagen kaum das Bett verlassen",
      relevant: true,  cluster: "antrieb",
      grund: "Zeigt den Grad der Antriebslosigkeit: Kein Impuls, das Bett zu verlassen – pflegerisch durch Tagesstrukturierung und Begleitung beeinflussbar.",
      clusterGrund: "Fehlende Alltagsaktivität durch Antriebsverlust – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c15", text: "Tagsüber trotz langen Liegens keine Erholung (nicht-erholsamer Schlaf)",
      relevant: true,  cluster: "schlafen",
      grund: "Nicht-erholsamer Schlaf ist typisch für Depression: Die Schlafarchitektur ist gestört, Tiefschlafphasen fehlen – trotz Liegens keine Regeneration.",
      clusterGrund: "Nicht-erholsamer Schlaf trotz Bettruhe – Beeinträchtigung der ATL Ruhen und schlafen." },
    { id: "c16", text: "Keine Initiative zur Tagesstrukturierung (Mahlzeiten, Aufstehen)",
      relevant: true,  cluster: "antrieb",
      grund: "Fehlende Eigeninitiative ist Ausdruck des Antriebsverlusts – pflegerisch durch strukturierte Tagesplanung und Begleitung kompensierbar.",
      clusterGrund: "Initiativlosigkeit bei der Alltagsgestaltung – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c17", text: "Antidepressivum neu angesetzt (Sertralin 50 mg)",
      relevant: true,  cluster: "kommunizieren",
      grund: "Pflegerische Pflichtbeobachtung in den ersten 1–4 Wochen nach SSRI-Beginn (Wirklatenz): in dieser Zeit kann der Antrieb VOR der Stimmung wiederkehren — paradoxe Suizidgefahr. Außerdem Beobachtung von Nebenwirkungen (Übelkeit, Schlafstörungen, Unruhe). Keine reine Arzt-Aufgabe.",
      clusterGrund: "Engmaschige Beobachtung der Suizidalität und Wirkung gehört zur ATL Kommunizieren / Sicherheit (existenzielles Erleben)." },
    { id: "c18", text: "Stimmungstief morgens, leichte Besserung am Nachmittag (morgendliches Tief)",
      relevant: true,  cluster: "schlafen",
      grund: "Morgendliches Tief (circadianer Rhythmus der Depression) – hat direkte Konsequenz für Zeitplanung pflegerischer Interventionen und Aktivitäten.",
      clusterGrund: "Circadiane Stimmungsschwankung beeinflusst den Schlaf-Wach-Rhythmus und die Tagesplanung – ATL Ruhen und schlafen." },
  ],

  clusters: [
    { id: "antrieb",       name: "ATL: Raum und Zeit gestalten, arbeiten und spielen / Selbstfürsorge",         correctCues: ["c2","c3","c8","c9","c10","c11","c14","c16"] },
    { id: "schlafen",      name: "ATL: Ruhen und schlafen",                      correctCues: ["c6","c15","c18"] },
    { id: "kommunizieren", name: "ATL: Kommunizieren / Existenzielles Erleben",      correctCues: ["c4","c5","c7","c12","c17"] },
  ],

  pes: [
    {
      cluster: "antrieb",
      clusterName: "Antrieb / Selbstfürsorge",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Selbstversorgungsdefizit mit Antriebslosigkeit und Vernachlässigung der Körperpflege", type: "P" },
        { id: "b1b", text: "Schwere depressive Episode (Antriebsverlust, Anhedonie, psychomotorische Verlangsamung), fehlende Tagesstruktur", type: "E" },
        { id: "b1c", text: "Körperpflege abgebrochen, Haare fettig, Kleidung seit Aufnahme unverändert, tagelang nicht das Bett verlassen, keine Initiative bei Alltagsaktivitäten", type: "S" },
        { id: "b1e", text: "Kooperiert bei Begleitung; verbalisiiert positives Erleben ('tut mir gut'); hat unterstützenden Ehemann", type: "R" },
        { id: "b1d", text: "Krankschreibung seit 3 Wochen", type: "X" },
      ],
      explanation: "Das Selbstversorgungsdefizit mit Antriebslosigkeit ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der schweren depressiven Episode: Antriebsverlust und Anhedonie sind Kernsymptome und verhindern die Eigeninitiative zur Körperpflege. Die <strong>Symptome</strong> (S) sind beobachtbar: abgebrochene Körperpflege, Selbstvernachlässigung, Immobilität. Die Krankschreibung ist eine arbeitsrechtliche Folge der Erkrankung, keine Ursache des Pflegeproblems."
    },
    {
      cluster: "schlafen",
      clusterName: "Schlaf-Wach-Rhythmus",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Schlaf-Wach-Rhythmus-Störung mit Früherwachen und nicht-erholsamem Schlaf", type: "P" },
        { id: "b2b", text: "Schwere depressive Episode (neurobiologische Schlafarchitekturstörung, Früherwachen als vegetatives Depressionssymptom, morgendliches Stimmungstief)", type: "E" },
        { id: "b2c", text: "Früherwachen um 4 Uhr, tagsüber trotz Liegens keine Erholung, Stimmungstiefpunkt am Morgen", type: "S" },
        { id: "b2e", text: "Fordert Ruheritual aktiv ein; spricht über Schlaferleben; nimmt Tee und Musik an", type: "R" },
        { id: "b2d", text: "Sertralin 50 mg neu angesetzt", type: "X" },
      ],
      explanation: "Die Schlaf-Wach-Rhythmus-Störung ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist die neurobiologische Veränderung der Schlafarchitektur bei schwerer Depression: REM-Latenz verkürzt, Tiefschlafphasen reduziert, Früherwachen klassisch. Die <strong>Symptome</strong> (S) sind konkret messbar: Aufwachzeit, fehlende Erholung, morgendliches Tief. Das Antidepressivum ist eine ärztliche Maßnahme, die die Pflegediagnose nicht erklärt – es gehört nicht in die Ätiologie."
    },
    {
      cluster: "kommunizieren",
      clusterName: "Kommunikation / Existenzielles Erleben",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Sozialer Rückzug mit passiven Suizidgedanken und erschwerter Kommunikation", type: "P" },
        { id: "b3b", text: "Schwere depressive Episode (Hoffnungslosigkeit, Grübeln, emotionale Erschöpfung, Antriebsverlust)", type: "E" },
        { id: "b3c", text: '„Es hat alles keinen Sinn mehr", passiver Todeswunsch, kein Augenkontakt, sehr leises Sprechen, Kontaktabbruch zu Freundinnen', type: "S" },
        { id: "b3e", text: "Antwortet auf direkte Nachfrage; Ehemann als Sicherheits- und Bezugsressource verfügbar; bei früheren Episoden therapeutischer Zugang etabliert", type: "R" },
        { id: "b3d", text: "Ehemann hat den Hausarzt alarmiert", type: "X" },
      ],
      explanation: "Der soziale Rückzug mit passiven Suizidgedanken ist das <strong>Problem</strong> (P). Die <strong>Ursachen</strong> (E) liegen in der Depression selbst: Hoffnungslosigkeit und emotionale Erschöpfung lassen Kontakte als Belastung erleben. Die <strong>Symptome</strong> (S) sind die Aussagen, die eingeschränkte nonverbale Kommunikation und der vollständige Rückzug. Dass der Ehemann geholfen hat, ist eine stützende Ressource, keine Ursache des Problems."
    }
  ],

  smartZiele: [
    {
      cluster: "antrieb",
      clusterName: "Antrieb / Selbstfürsorge",
      diagnose: "Selbstversorgungsdefizit mit Antriebslosigkeit und Vernachlässigung der Körperpflege",
      optionen: [
        {
          id: "sz1a",
          text: "Anna bewältigt innerhalb von 3 Tagen die morgendliche Grundpflege mit Begleitung der Bezugspflegekraft zunehmend besser. Sie steht morgens früher auf und nimmt öfter an Mahlzeiten außerhalb des Zimmers teil. Der Verlauf wird täglich im Pflegebericht beschrieben, damit Fortschritte sichtbar werden.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Zunehmend besser“, „früher“, „öfter“ – das richtige Ziel legt fest: Waschen, Haare kämmen, Kleidung wechseln; bis 9 Uhr aufstehen; mindestens eine Mahlzeit außerhalb des Zimmers."
        },
        {
          id: "sz1b",
          text: "Anna bewältigt innerhalb von 3 Tagen die morgendliche Grundpflege (Waschen, Haare kämmen, Kleidung wechseln) mit Begleitung der Bezugspflegekraft. Sie steht täglich bis 9 Uhr auf und nimmt an mindestens einer Mahlzeit außerhalb des Zimmers teil. Fortschritt wird täglich im Pflegebericht dokumentiert.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Grundpflege-Schritte, Aufstehzeit, Teilnahme an Mahlzeit. <em>Messbar:</em> Uhrzeit, Teilnahme ja/nein, Pflegebericht. <em>Attraktiv:</em> Struktur gibt Halt, Begleitung reduziert Barriere. <em>Realistisch:</em> Mit Unterstützung ist das bei schwerer Depression in 3 Tagen erreichbar. <em>Terminiert:</em> 3 Tage."
        },
        {
          id: "sz1c",
          text: "Anna führt innerhalb von 3 Tagen die morgendliche Grundpflege (Duschen, Haare waschen, Kleidung wechseln) selbstständig und ohne Begleitung durch. Sie steht täglich um 7 Uhr auf und nimmt an allen 3 Mahlzeiten im Speisesaal teil. Fortschritt wird täglich im Pflegebericht dokumentiert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber „selbstständig, 7 Uhr, alle Mahlzeiten“ überspringt bei schwerer Antriebslosigkeit die Zwischenschritte. Begleitung und kleine Ziele sind hier der Weg."
        }
      ]
    },
    {
      cluster: "schlafen",
      clusterName: "Schlaf-Wach-Rhythmus",
      diagnose: "Schlaf-Wach-Rhythmus-Störung mit Früherwachen und nicht-erholsamem Schlaf",
      optionen: [
        {
          id: "sz2a",
          text: "Anna schläft innerhalb von 5 Tagen besser und länger durch, dokumentiert über das Schlafprotokoll. Ein abendliches Ruheritual (warmes Getränk, ruhige Musik, abgedunkeltes Zimmer, kurzes Gespräch) wird eingeführt. Die Wirkung des Rituals wird im Pflegebericht beschrieben und bei Bedarf angepasst.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Besser und länger“ – wie lange? Das richtige Ziel sagt: mindestens 5 Stunden zusammenhängend (22–4 Uhr), Ritual täglich um 21:30 Uhr. Das Protokoll allein macht ein Ziel noch nicht messbar."
        },
        {
          id: "sz2b",
          text: "Anna schläft innerhalb von 5 Tagen mindestens 5 Stunden zusammenhängend (22–4 Uhr), gemessen über das Schlafprotokoll (Ein- und Aufwachzeit, subjektives Erleben). Ein abendliches Ruheritual (warmes Getränk, ruhige Musik, abgedunkeltes Zimmer, kurzes Gespräch) wird täglich um 21:30 Uhr etabliert.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Schlafdauer, Zeitraum, Ruheritual mit Inhalten. <em>Messbar:</em> Schlafprotokoll mit Zeiten und subjektivem Erleben. <em>Attraktiv:</em> Nicht-pharmakologische Schlafförderung; Ritual reduziert Grübeln. <em>Realistisch:</em> 5 Stunden statt 8 – erreichbares Etappenziel. <em>Terminiert:</em> 5 Tage."
        },
        {
          id: "sz2c",
          text: "Anna schläft innerhalb von 5 Tagen jede Nacht 8 Stunden ohne Unterbrechung (22–6 Uhr), gemessen über das Schlafprotokoll, und wacht morgens erholt auf. Ein abendliches Ruheritual wird täglich um 21:30 Uhr etabliert. Das Ritual umfasst warmes Getränk, ruhige Musik, abgedunkeltes Zimmer und ein kurzes Gespräch.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber 8 Stunden Durchschlafen nach 5 Tagen ist bei depressivem Früherwachen nicht erreichbar. Das richtige Ziel setzt mit 5 Stunden einen erreichbaren ersten Schritt."
        }
      ]
    },
    {
      cluster: "kommunizieren",
      clusterName: "Kommunikation / Existenzielles Erleben",
      diagnose: "Sozialer Rückzug mit passiven Suizidgedanken und erschwerter Kommunikation",
      optionen: [
        {
          id: "sz3a",
          text: "Anna nimmt innerhalb von 3 Tagen regelmäßig an Pflegegesprächen teil und öffnet sich dabei zunehmend. Ihre Suizidalität wird aufmerksam beobachtet, und sie weiß, an wen sie sich im Notfall wenden kann. Die Gespräche und ihre Inhalte werden im Pflegebericht festgehalten, um Veränderungen im Verlauf erkennen zu können.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Regelmäßig“, „zunehmend“, „aufmerksam beobachtet“ – bei Suizidalität braucht es Verbindlichkeit: täglich 10–15 Minuten, Einschätzung bei jedem Kontakt, eine konkret benannte Notfallperson."
        },
        {
          id: "sz3b",
          text: "Anna nimmt innerhalb von 3 Tagen täglich an einem strukturierten Pflegegespräch (10–15 Min.) teil. Suizidalität wird bei jedem Kontakt eingeschätzt und dokumentiert. Am Ende jedes Gesprächs benennt Anna eine Person, die sie im Notfall kontaktieren würde (Sicherheitsplan-Element).",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Tägliches Gespräch, Suizideinschätzung, Sicherheitsplan-Element. <em>Messbar:</em> Teilnahme ja/nein, Dokumentation, Sicherheitsplan. <em>Attraktiv:</em> Respektiert das Erleben, fördert Vertrauen und Öffnung. <em>Realistisch:</em> Mit Struktur und Bezugspflegekraft erreichbar. <em>Terminiert:</em> 3 Tage."
        },
        {
          id: "sz3c",
          text: "Anna nimmt täglich an einem strukturierten Pflegegespräch (10–15 Min.) teil. Suizidalität wird bei jedem Kontakt eingeschätzt und dokumentiert. Am Ende jedes Gesprächs benennt Anna eine Person, die sie im Notfall kontaktieren würde. Dieses Sicherheitsplan-Element wird im Pflegebericht dokumentiert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Inhaltlich sehr gut – aber ohne „innerhalb von 3 Tagen“ fehlt der Evaluationszeitpunkt. Gerade bei Sicherheitszielen muss klar sein, ab wann die Vereinbarung gilt."
        }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "antrieb",
      clusterName: "Antrieb / Selbstfürsorge",
      ziel: "Morgendliche Grundpflege mit Begleitung, Aufstehen bis 9 Uhr, Teilnahme an Mahlzeit",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (für Kontinuität und Vertrauen)", optionen: ["Bezugspflegekraft (für Kontinuität und Vertrauen)", "wechselnde Pflegekräfte je nach Dienst", "Pflegehilfskraft allein"] },
        { text: " begleitet Anna " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich zwischen 8:30–9:00 Uhr (nicht früher – morgendliches Stimmungstief beachten)", optionen: ["täglich zwischen 8:30–9:00 Uhr (nicht früher – morgendliches Stimmungstief beachten)", "täglich um 6:30 Uhr wie alle anderen Patientinnen", "wenn Anna von selbst aufsteht"] },
        { text: " bei der Körperpflege durch " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "ruhige Ansprache, Schritte ankündigen ('Jetzt waschen wir das Gesicht'), Handtuch, Kleidung bereitgelegt, Eigenanteile einfordern ohne Druck", optionen: ["ruhige Ansprache, Schritte ankündigen ('Jetzt waschen wir das Gesicht'), Handtuch, Kleidung bereitgelegt, Eigenanteile einfordern ohne Druck", "vollständige Übernahme der Körperpflege, damit es schnell geht", "Anna allein lassen, bis sie eigenständig anfängt"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1× täglich", optionen: ["1× täglich", "nur wenn Anna darum bittet", "2× wöchentlich"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Pflegebericht zur Dokumentation (Eigenanteil, Stimmung)", optionen: ["mit dem Pflegebericht zur Dokumentation (Eigenanteil, Stimmung)", "nur mündlich in der Übergabe", "im Medikamentenblatt"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "geduldig und wertschätzend, im Tempo von Anna", optionen: ["geduldig und wertschätzend, im Tempo von Anna", "zügig, um Zeit zu sparen", "auffordernd, bis sie schneller mitmacht"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – bei Depression ist Vertrauen und Kontinuität essenziell; wechselnde Kräfte erzeugen zusätzliche Erschöpfung), <strong>Wann</strong> (8:30–9:00 Uhr – das morgendliche Tief ist neurobiologisch bedingt; früher zu kommen verschlechtert die Kooperation), <strong>Was</strong> (Ankündigen, Bereitlegung, Eigenanteile ohne Druck – aktiviert Restressourcen, stärkt Selbstwirksamkeit statt Abhängigkeit), <strong>Wie oft</strong> (1× täglich – regelmäßigkeit ist wichtig, tägliche Ritual gibt Halt), <strong>Womit</strong> (Pflegebericht mit Eigenanteil und Stimmung – Verlauf sichtbar machen, Pflegeplanung anpassen), <strong>Wie</strong> (geduldig, wertschätzend, im Tempo der Patientin – Druck würde bei Depression eher blockieren). Ziel der Maßnahme: Tagesstruktur etablieren, Selbstwirksamkeit stärken und Eigenanteile schrittweise fördern."
    },
    {
      cluster: "schlafen",
      clusterName: "Schlaf-Wach-Rhythmus",
      ziel: "Schlafprotokoll führen, abendliches Ruheritual etablieren, min. 5 Std. Schlaf",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegekraft Spätdienst (und Übergabe an Nachtdienst)", optionen: ["Pflegekraft Spätdienst (und Übergabe an Nachtdienst)", "Arzt/Ärztin auf Anordnung", "Anna selbst ohne Unterstützung"] },
        { text: " führt mit Anna " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich um 21:30 Uhr das abendliche Ruheritual und füllt danach das Schlafprotokoll aus", optionen: ["täglich um 21:30 Uhr das abendliche Ruheritual und füllt danach das Schlafprotokoll aus", "nur wenn Anna schlecht geschlafen hat", "wöchentlich zur Visite"] },
        { text: " mit " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "warmem Kräutertee, beruhigender Musik (nach Vorliebe), abgedunkeltem Zimmer, kurzem Gespräch über den Tag – kein Grübeln fördern", optionen: ["warmem Kräutertee, beruhigender Musik (nach Vorliebe), abgedunkeltem Zimmer, kurzem Gespräch über den Tag – kein Grübeln fördern", "körperlicher Aktivität direkt vor dem Schlafen", "vollständiger Stille und keinen Gesprächen mehr"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich, jede Nacht", optionen: ["täglich, jede Nacht", "nur bei Schlafklagen", "3× wöchentlich"] },
        { text: " und notiert " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im Schlafprotokoll (Einschlafzeit, Aufwachzeit, Schlafdauer, subjektive Qualität)", optionen: ["im Schlafprotokoll (Einschlafzeit, Aufwachzeit, Schlafdauer, subjektive Qualität)", "nur im Übergabebuch", "im Medikamentenblatt neben der Nachtmedikation"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "als feste Routine, ruhig und ohne Abweichung", optionen: ["als feste Routine, ruhig und ohne Abweichung", "unterschiedlich, je nach Tagesform", "hastig, damit es schnell vorbei ist"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Spätdienst mit Übergabe – Kontinuität beim Ritual ist wichtig; Nachtdienst muss wissen, was etabliert wurde), <strong>Wann</strong> (21:30 Uhr täglich – fester Zeitpunkt gibt dem Gehirn ein Signal; Unregelmäßigkeit zerstört das Ritual), <strong>Was</strong> (Tee, Musik, Gespräch – sensorische Ruhe signalisiert dem Nervensystem Sicherheit; kein Grübeln fördern heißt: aktiv lenken, nicht passiv zuhören), <strong>Wie oft</strong> (täglich, jede Nacht – Konsequenz ist der Schlüssel zu zirkadianer Stabilität), <strong>Womit</strong> (Schlafprotokoll – messbare Grundlage für Zielevaluation und Therapieentscheidungen), <strong>Wie</strong> (feste, ruhige Routine ohne Abweichung – Unregelmäßigkeit zerstört das Ritual). Ziel der Maßnahme: einen stabilen Schlaf-Wach-Rhythmus aufbauen und Grübeln vor dem Einschlafen reduzieren."
    },
    {
      cluster: "kommunizieren",
      clusterName: "Kommunikation / Existenzielles Erleben",
      ziel: "Tägliches Pflegegespräch, Suizideinschätzung dokumentieren, Sicherheitsplan",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (für Gesprächskontinuität und Vertrauensaufbau)", optionen: ["Bezugspflegekraft (für Gesprächskontinuität und Vertrauensaufbau)", "wechselnde Pflegekräfte je nach Verfügbarkeit", "ausschließlich der behandelnde Psychiater"] },
        { text: " führt täglich " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "nachmittags (nicht morgens – morgendliches Tief beachten), ca. 14–15 Uhr", optionen: ["nachmittags (nicht morgens – morgendliches Tief beachten), ca. 14–15 Uhr", "morgens direkt nach dem Aufwachen", "nur wenn Anna von sich aus das Gespräch sucht"] },
        { text: " ein strukturiertes Pflegegespräch " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Offene Fragen zum Befinden, Suizidgedanken direkt ansprechen ('Haben Sie heute Gedanken, sich etwas anzutun?'), Sicherheitsplan besprechen, eine Ressource benennen lassen", optionen: ["Offene Fragen zum Befinden, Suizidgedanken direkt ansprechen ('Haben Sie heute Gedanken, sich etwas anzutun?'), Sicherheitsplan besprechen, eine Ressource benennen lassen", "allgemeine Aufmunterung ('Es wird alles gut!') ohne direktes Ansprechen von Suizidalität", "nur Informationen über den Therapieplan weitergeben"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "1× täglich", optionen: ["1× täglich", "nur bei Suizidgedanken", "2× wöchentlich"] },
        { text: " und führt dies in einem ruhigen Raum " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Sichtschutz, ohne Ablenkungen und Zeitdruck", optionen: ["mit Sichtschutz, ohne Ablenkungen und Zeitdruck", "im Stationsflur zwischen anderen Tätigkeiten", "am Bett mit offener Zimmertür"] },
        { text: " durch, " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "direkt fragend, einfühlsam und ohne Zeitdruck", optionen: ["direkt fragend, einfühlsam und ohne Zeitdruck", "vorsichtig andeutend, ohne das Thema direkt zu benennen", "knapp abfragend, wie ein Formular"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – bei passiver Suizidalität ist Beziehungskontinuität lebensrettend; Anna muss wissen, wer morgen wieder fragt), <strong>Wann</strong> (nachmittags 14–15 Uhr – das morgendliche Tief ist dann abgeklungen; Anna kann besser kommunizieren), <strong>Was</strong> (Suizidgedanken direkt ansprechen – das ENTLASTET, es verleitet nicht. Sicherheitsplan: eine Person nennen lassen gibt konkreten Handlungsanker), <strong>Wie oft</strong> (1× täglich – kontinuierliche Präsenz und Verfügbarkeit ist bei suizidalen Patienten essentiell; Alltag wird zur Gelegenheit für Vertrauensaufbau), <strong>Womit</strong> (ruhiger Raum ohne Ablenkung – Geborgenheit und Privatheit ermöglichen Öffnung), <strong>Wie</strong> (direkt fragend, einfühlsam, ohne Zeitdruck – nur direktes Ansprechen erlaubt eine verlässliche Sicherheitseinschätzung). Ziel der Maßnahme: Vertrauen aufbauen, Suizidalität einschätzen, Hoffnung stärken und soziale Isolation durchbrechen."
    }
  ],

  evaluation: [
    {
      cluster: "antrieb", clusterName: "Antrieb / Selbstfürsorge",
      ziel: "Grundpflege mit Begleitung, Aufstehen bis 9 Uhr, Teilnahme an Mahlzeit",
      verlauf: "Tag 3: Die Bezugspflegekraft berichtet: Anna ist heute um 8:45 Uhr aufgestanden. Mit Begleitung hat sie sich vollständig gewaschen, die Haare gekämmt und frische Kleidung angezogen. Beim Frühstück war sie dabei und hat Tee und eine halbe Scheibe Toast gegessen. Sie hat nicht von allein begonnen, aber auf Ansprache reagiert und jeden Schritt mitgemacht. Anna sagt: 'Es fühlt sich seltsam an, aber ich glaube, es tut mir gut.'",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Grundpflege vollständig durchgeführt ✓, Aufstehen bis 9 Uhr ✓, Teilnahme am Frühstück ✓. Alle drei Zielkriterien erfüllt – trotz nötiger Begleitung. Das ist ein bedeutsamer Erfolg bei schwerer Depression.", "Teilweise erreicht": "Prüfe nochmal die Kriterien: Vollständige Körperpflege ✓, Aufstehen 8:45 Uhr ✓, Frühstücksteilnahme ✓. Dass Anna die Initiative nicht selbst ergriffen hat, war kein Bestandteil des Ziels – Begleitung war vorgesehen.", "Nicht erreicht": "Alle drei Kriterien sind erfüllt. Bei schwerer Depression ist das Erreichen dieser Alltagsstruktur mit Begleitung in 3 Tagen ein echter Therapieerfolg." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Begleitung wirkt. Weiterführen, bis Anna zunehmend eigeninitiativ handelt. Das nächste Ziel könnte sein: Aufstehen nach verbaler Aufforderung ohne körperliche Begleitung.", "Anpassen": "Die Maßnahme ist erfolgreich – jetzt ist der Moment, sie zu konsolidieren, nicht zu verändern. Anpassung wäre verfrüht.", "Beenden": "Noch zu früh. Drei Tage Erfolg bei schwerer Depression bedeuten nicht, dass die Struktur nicht mehr gebraucht wird. Eigeninitiative muss sich erst festigen." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Anna kann sich jetzt selbst versorgen, die Pflege ist nicht mehr nötig." },
            { id: "bg1b", text: "Die Begleitung hat Wirkung gezeigt. Die Tagesstruktur wird fortgeführt – nächstes Ziel: schrittweise mehr Eigeninitiative, z.B. Aufstehen auf verbale Aufforderung ohne Begleitung." },
            { id: "bg1c", text: "Anna braucht noch mehr Förderung, deshalb soll sie ab sofort zweimal täglich Pflegebegleitung erhalten." }
          ],
          feedback: { "bg1a": "Sie hat mit Begleitung begonnen – die Eigeninitiative fehlt noch. Zu früh, die Unterstützung zu entziehen.", "bg1b": "Genau! Erfolg konsolidieren und graduell aufbauen. Jeder neue Schritt sollte etwas mehr Eigenanteil fordern.", "bg1c": "Die Intensivierung wäre nicht begründet – das Ziel ist erreicht. Mehr Unterstützung kann Abhängigkeit fördern statt Selbstwirksamkeit." }
        }
      }
    },
    {
      cluster: "schlafen", clusterName: "Schlaf-Wach-Rhythmus",
      ziel: "Min. 5 Std. Schlaf (22–4 Uhr), Schlafprotokoll, Ruheritual etabliert",
      verlauf: "Tag 5: Das Schlafprotokoll zeigt: In 3 von 5 Nächten hat Anna bis 4:30–5:00 Uhr durchgeschlafen (ca. 6 Stunden). In 2 Nächten war sie bereits um 3 Uhr wach. Das Ruheritual (Tee, Musik, kurzes Gespräch) wird von Anna aktiv eingefordert. Sie sagt: 'Der Tee hilft mir, ruhiger zu werden.' Die morgendliche Stimmung ist leicht gebessert, das Tief weniger ausgeprägt.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast! In 3 von 5 Nächten wurde das Ziel erreicht – das sind 60 %. Prüfe alle Kriterien: In 2 Nächten war Anna schon um 3 Uhr wach (unter 5 Stunden). Das Ziel ist im Begriff erreicht zu werden, aber noch nicht stabil.", "Teilweise erreicht": "Richtig! 3 von 5 Nächten mit ≥ 5 Stunden ist ein deutlicher Fortschritt, aber noch nicht stabil erreicht. Das Ritual wirkt – der nächste Schritt ist die Stabilisierung auf 5 von 5 Nächten.", "Nicht erreicht": "3 von 5 Nächten mit 6 Stunden Schlaf ist ein klarer Fortschritt gegenüber dem Ausgangspunkt. Nicht erreicht wäre zu streng – die Tendenz ist positiv." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Das Grundprinzip funktioniert gut. Aber für die 2 schwierigen Nächte braucht es eine Ergänzung – z.B. eine kurze Atemübung (progressive Muskelentspannung), um das Grübeln besser zu unterbrechen.", "Anpassen": "Richtig! Das Ritual wirkt, aber in 2 Nächten reicht es noch nicht aus. Sinnvolle Ergänzung: eine kurze Entspannungstechnik (z.B. 4-7-8-Atemübung oder progressive Muskelentspannung) für Nächte mit frühem Erwachen.", "Beenden": "Das Ziel ist noch nicht stabil erreicht und die Depression ist nicht remittiert. Das Ruheritual sollte mindestens bis zur Entlassung fortgeführt werden." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Das Ritual wirkt, deshalb ist keine Veränderung nötig." },
            { id: "bg2b", text: "Das Ritual wirkt in 3 von 5 Nächten – eine Entspannungstechnik (z.B. Atemübung) wird ergänzt, um auch die 2 schwierigen Nächte zu stabilisieren." },
            { id: "bg2c", text: "Da das Ziel noch nicht vollständig erreicht ist, sollte sofort eine Schlafraumverlegung beantragt werden." }
          ],
          feedback: { "bg2a": "Das Ritual allein reicht noch nicht für alle Nächte. Eine Ergänzung durch Entspannungstechnik ist sinnvoll und gut begründet.", "bg2b": "Genau! Erfolgreiche Basis beibehalten, gezielt ergänzen. Die Atemübung gibt Anna ein Werkzeug für die frühen Morgenstunden.", "bg2c": "Eine Raumverlegung wäre eine Eskalation ohne Begründung. Das Ritual zeigt Wirkung – gezielte Ergänzung ist die richtige Antwort." }
        }
      }
    },
    {
      cluster: "kommunizieren", clusterName: "Kommunikation / Existenzielles Erleben",
      ziel: "Tägliches Pflegegespräch, Suizideinschätzung dokumentiert, Sicherheitsplan-Element",
      verlauf: "Tag 3: Anna hat an allen 3 Tagen am Pflegegespräch teilgenommen. Sie hat heute von sich aus begonnen zu erzählen: 'Ich glaube, ich habe meinen Mann lange nicht mehr richtig wahrgenommen.' Auf die Frage nach Suizidgedanken antwortet sie: 'Ich habe sie noch, aber sie sind leiser geworden.' Sie hat den Namen ihres Mannes als Sicherheitskontakt eingetragen. Der Kontaktabbruch zu Freundinnen wird als nächstes Thema besprochen.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Tägliches Gespräch ✓, Suizideinschätzung dokumentiert ✓, Sicherheitsplan-Element benannt ✓. Die Tatsache, dass Anna von sich aus erzählt und 'leisere Gedanken' angibt, zeigt zusätzlich eine positive Entwicklung.", "Teilweise erreicht": "Schau nochmal auf die Kriterien: Alle 3 Gespräche stattgefunden ✓, Suizideinschätzung dokumentiert ✓, Sicherheitskontakt benannt ✓. Das Ziel ist vollständig erreicht.", "Nicht erreicht": "Alle Kriterien sind erfüllt. Die Öffnung ('von sich aus erzählen') und die Selbstwahrnehmung ('Gedanken sind leiser') zeigen deutlichen Fortschritt." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Gesprächsstruktur wirkt. Das Vertrauen wächst – jetzt das Thema soziale Isolation (Freundinnen) einführen. Suizidalitätseinschätzung bleibt täglich.", "Anpassen": "Die Maßnahme zeigt klaren Erfolg. Anpassung des Formats wäre verfrüht – das nächste Thema (Freundinnen) kann innerhalb derselben Struktur eingeführt werden.", "Beenden": "Passiver Suizidgedanke besteht weiterhin. Das Gespräch bleibt das wichtigste Schutzinstrument – Beenden wäre zu früh." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Anna spricht jetzt offen, deshalb muss die Suizideinschätzung nicht mehr täglich erfolgen." },
            { id: "bg3b", text: "Das Vertrauen ist gewachsen und die Suizidgedanken sind rückläufig. Pflegegespräche werden fortgesetzt – nächstes Thema: schrittweise Wiederaufnahme sozialer Kontakte (Freundinnen)." },
            { id: "bg3c", text: "Da Suizidgedanken noch vorhanden sind, muss Anna sofort in eine geschlossene Station verlegt werden." }
          ],
          feedback: { "bg3a": "Offenheit ist kein Abbruchkriterium für die Suizideinschätzung. Passiver Suizidgedanke besteht weiter – tägliche Einschätzung bleibt Standard.", "bg3b": "Genau! Fortschritt nutzen, Thema erweitern, Schutzfaktor beibehalten. Die Wiederanbindung an soziale Kontakte ist ein wichtiger nächster Schritt.", "bg3c": "Passive Suizidgedanken ohne akuten Plan und mit rückläufiger Tendenz rechtfertigen keine Zwangsverlegung. Verhältnismäßigkeit und Offenheit der therapeutischen Beziehung sind jetzt wichtiger." }
        }
      }
    },
  ],
};

const fall11 = {
  id: "richter-anpassung",
  titel: "Ben Richter, 22 Jahre",
  setting: "Psychiatrie / Tagesklinik",
  schwierigkeit: "leicht",
  text: `Ben Richter (22 Jahre) ist Student der Wirtschaftswissenschaften im 3. Semester und lebt in einer Wohngemeinschaft. Er stellt sich auf Empfehlung seines Hausarztes in der psychiatrischen Tagesklinik vor. Vor drei Monaten hat sich seine Freundin nach einer zweijährigen Beziehung von ihm getrennt. Seitdem leidet Ben unter ausgeprägten Ein- und Durchschlafstörungen, Appetitlosigkeit und einem anhaltenden Gefühl innerer Leere.

Er besucht kaum noch Vorlesungen, meidet seinen Freundeskreis und verbringt die meiste Zeit in seinem Zimmer. Die Körperpflege vernachlässigt er zunehmend – er trägt seit zwei Tagen dieselbe Kleidung und duscht unregelmäßig. Abends greift er regelmäßig zu Energydrinks, „um wach zu bleiben", schläft dann erst gegen 2–3 Uhr ein und bleibt bis 11–12 Uhr im Bett, ohne sich erholt zu fühlen.

Im Erstgespräch der Tagesklinik wirkt Ben niedergeschlagen, aber kooperativ. Er sagt: „Ich weiß nicht mehr, wofür ich morgens aufstehen soll." Suizidalität wird auf Nachfrage verneint. Der PHQ-9-Score beträgt 12 (mittelgradige depressive Symptomatik). Als Diagnose wird eine Anpassungsstörung mit längerer depressiver Reaktion (ICD-10: F43.21) gestellt. Das Gewicht ist in den letzten drei Monaten um 3 kg gesunken; Ben isst häufig nur eine Mahlzeit pro Tag, oft erst am Abend.`,

  cues: [
    { id: "c1",  text: "22 Jahre, Student (Wirtschaftswissenschaften, 3. Semester), lebt in WG",
      relevant: false, cluster: null,
      grund: "Demographische und biographische Angabe – liefert Kontext zur Lebenssituation, ist aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c2",  text: "Trennung von der Freundin vor 3 Monaten (2-jährige Beziehung)",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Das auslösende Lebensereignis der Anpassungsstörung – erklärt die Ätiologie der gesamten Symptomatik und ist zentral für das Verständnis des Pflegeproblems.",
      clusterGrund: "Das kritische Lebensereignis (Trennung) ist die Ätiologie der eingeschränkten Alltagsgestaltung – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c3",  text: "PHQ-9: 12 (mittelgradige depressive Symptomatik)",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Der PHQ-9-Wert objektiviert den Schweregrad der depressiven Symptomatik und ist Grundlage für Pflegeintensität und Zielsetzung.",
      clusterGrund: "Objektiviertes Maß der depressiven Belastung – beeinflusst Tagesstruktur und Alltagsgestaltung (ATL Raum und Zeit gestalten, arbeiten und spielen)." },
    { id: "c4",  text: "Diagnose: Anpassungsstörung mit längerer depressiver Reaktion (F43.21)",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Die psychiatrische Diagnose erklärt Antriebsverlust, Rückzug und Alltagseinschränkungen – Grundlage der Pflegeplanung.",
      clusterGrund: "Die Diagnose begründet die Beeinträchtigung der Alltagsgestaltung und Teilhabe (ATL Raum und Zeit gestalten, arbeiten und spielen)." },
    { id: "c5",  text: '„Ich weiß nicht mehr, wofür ich morgens aufstehen soll."',
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Äußerung von Antriebslosigkeit und fehlender Perspektive – zeigt das subjektive Erleben der eingeschränkten Alltagsgestaltung und ist pflegerisch relevant.",
      clusterGrund: "Verbalisierter Antriebsverlust und fehlende Tagesstruktur – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c6",  text: "Ein- und Durchschlafstörungen: schläft erst gegen 2–3 Uhr ein, wacht nachts auf",
      relevant: true,  cluster: "schlafen",
      grund: "Einschlaf- und Durchschlafstörungen sind ein direktes Symptom der Anpassungsstörung und pflegerisch durch Schlafhygieneberatung und Rituale beeinflussbar.",
      clusterGrund: "Einschlaf- und Durchschlafstörungen beeinträchtigen die ATL Ruhen und schlafen direkt." },
    { id: "c7",  text: "Schläft bis 11–12 Uhr, fühlt sich nicht erholt (nicht-erholsamer Schlaf)",
      relevant: true,  cluster: "schlafen",
      grund: "Der verzögerte Schlaf-Wach-Rhythmus mit subjektiv nicht-erholsamem Schlaf zeigt eine Dysregulation des zirkadianen Rhythmus – pflegerisch durch Zeitstrukturierung beeinflussbar.",
      clusterGrund: "Gestörter Schlaf-Wach-Rhythmus und fehlende Erholung – Beeinträchtigung der ATL Ruhen und schlafen." },
    { id: "c8",  text: 'Greift abends regelmäßig zu Energydrinks (Koffein) „um wach zu bleiben"',
      relevant: true,  cluster: "schlafen",
      grund: "Koffeinkonsum am Abend ist ein direkt beeinflussbarer Verstärker der Einschlafstörung – pflegerisch durch Beratung zur Schlafhygiene adressierbar.",
      clusterGrund: "Koffeinkonsum am Abend als vermeidbarer Auslöser der Einschlafstörung – ATL Ruhen und schlafen." },
    { id: "c9",  text: "Appetitlosigkeit: isst häufig nur eine Mahlzeit pro Tag, oft erst abends",
      relevant: true,  cluster: "essen",
      grund: "Appetitlosigkeit mit massiv reduzierter Nahrungsaufnahme ist ein Kernsymptom der depressiven Reaktion und pflegerisch durch Strukturierung der Mahlzeiten beeinflussbar.",
      clusterGrund: "Unzureichende Nahrungsaufnahme durch Appetitlosigkeit – direkte Beeinträchtigung der ATL Essen und trinken." },
    { id: "c10", text: "Gewichtsabnahme 3 kg in 3 Monaten",
      relevant: true,  cluster: "essen",
      grund: "3 kg in 3 Monaten sind ein relevanter Gewichtsverlust als Folge der Appetitlosigkeit (ab > 5 % in 3 Monaten gilt er als signifikant) – der Trend muss pflegerisch beobachtet und ärztlich mitverfolgt werden.",
      clusterGrund: "Gewichtsverlust als objektives Zeichen der unzureichenden Nahrungsaufnahme – ATL Essen und trinken." },
    { id: "c11", text: "Vorlesungsbesuch stark reduziert (kaum noch Teilnahme)",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Der Rückzug aus dem Studium zeigt die konkrete Beeinträchtigung der sozialen Teilhabe und Tagesstruktur – pflegerisch durch Strukturierungsangebote beeinflussbar.",
      clusterGrund: "Ausfall der Haupttagesstruktur (Studium) durch Antriebslosigkeit – ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c12", text: "Verbringt die meiste Zeit in seinem Zimmer, meidet Freundeskreis",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Sozialer Rückzug und Passivität sind zentrale Symptome der depressiven Reaktion und verstärken den Kreislauf aus Antriebslosigkeit und Isolation.",
      clusterGrund: "Sozialer Rückzug und fehlende Aktivität – Beeinträchtigung der ATL Raum und Zeit gestalten, arbeiten und spielen." },
    { id: "c13", text: "Körperpflege vernachlässigt: seit 2 Tagen gleiche Kleidung, unregelmäßiges Duschen",
      relevant: true, cluster: "alltagsgestaltung",
      grund: "Vernachlässigte Körperpflege ist ein Selbstfürsorge-Defizit und damit pflegerisch direkt adressierbar – durch Tagesstruktur, Anleitung und Motivation. Auch bei einer Anpassungsstörung gehört sie in die Pflegeplanung.",
      clusterGrund: "Selbstfürsorge und Alltagsstruktur hängen eng zusammen: Wer den Tag nicht strukturiert, lässt auch die Körperpflege schleifen – ATL Raum und Zeit gestalten / Selbstfürsorge." },
    { id: "c14", text: "Kooperativ im Erstgespräch, zeigt Krankheitseinsicht",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Stärkste Therapieressource: Kooperation und Krankheitseinsicht ermöglichen Edukation, Tagesstrukturierung im Dialog und Verhaltensaktivierung. Pflege baut auf dieser Ressource gezielt auf.",
      clusterGrund: "Krankheitseinsicht ist Voraussetzung für die ATL-Zielarbeit Raum und Zeit gestalten / Selbstfürsorge." },
    { id: "c15", text: "Keine Suizidalität (auf Nachfrage verneint)",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Verneinung wirkt entwarnend, gehört aber dokumentiert und regelmäßig nachgefragt — Suizidalität kann sich gerade in der Ambivalenzphase einer depressiven Reaktion entwickeln. Kein einmaliges Häkchen, sondern fortlaufende pflegerische Risikoeinschätzung.",
      clusterGrund: "Sicherheitsbeobachtung im psychiatrischen Setting — gehört zur ATL Kommunizieren / Existenzielles Erleben (hier in alltagsgestaltung gemappt, weil Tagesstruktur und Gesprächsangebote zusammenhängen)." },
    { id: "c16", text: "Niedergeschlagene Stimmung, Gefühl innerer Leere seit 3 Monaten",
      relevant: true,  cluster: "alltagsgestaltung",
      grund: "Das subjektive Erleben von Leere und Niedergeschlagenheit ist das Leitsymptom der Anpassungsstörung und Grundlage für das pflegerische Beziehungsangebot.",
      clusterGrund: "Anhaltende Niedergeschlagenheit und innere Leere als Kernsymptom der Alltagsbeeinträchtigung – ATL Raum und Zeit gestalten, arbeiten und spielen." },
  ],

  clusters: [
    { id: "schlafen",          name: "ATL: Ruhen und schlafen",                                        correctCues: ["c6","c7","c8"] },
    { id: "alltagsgestaltung", name: "ATL: Raum und Zeit gestalten, arbeiten und spielen / Selbstfürsorge", correctCues: ["c2","c3","c4","c5","c11","c12","c13","c14","c15","c16"] },
    { id: "essen",             name: "ATL: Essen und trinken",                                         correctCues: ["c9","c10"] },
  ],

  pes: [
    {
      cluster: "schlafen",
      clusterName: "Schlafen / Ruhen und schlafen",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Schlafstörung mit Ein- und Durchschlafproblemen und nicht-erholsamem Schlaf", type: "P" },
        { id: "b1b", text: "Grübeln und emotionale Anspannung durch die Trennung, abendlicher Koffeinkonsum (Energydrinks), gestörter Schlaf-Wach-Rhythmus", type: "E" },
        { id: "b1c", text: "Schläft erst gegen 2–3 Uhr ein, wacht nachts mehrfach auf, steht erst 11–12 Uhr auf, fühlt sich nicht erholt", type: "S" },
        { id: "b1e", text: "Ben erkennt das Schlafproblem und ist bereit, Schlafgewohnheiten zu verändern; zeigt Kooperationsbereitschaft", type: "R" },
        { id: "b1d", text: "Überweisung durch den Hausarzt in die Tagesklinik", type: "X" },
      ],
      explanation: "Die Schlafstörung ist das <strong>Problem</strong> (P) – es beschreibt das konkret beobachtbare Pflegeproblem. Die <strong>Etiologie</strong> (E) benennt die veränderbaren Ursachen: Grübeln, Koffein und Rhythmusstörung – diese sind pflegerisch beeinflussbar. Die <strong>Symptome</strong> (S) sind messbar: Einschlafzeit, Aufwachzeit, subjektives Erleben. Der abendliche Koffeinkonsum gehört bewusst in die Ätiologie: Er ist zwar eine Reaktion auf die Erschöpfung, hält aber den Teufelskreis aufrecht – und genau deshalb ist er ein pflegerisch veränderbarer Ansatzpunkt. Die Überweisung durch den Hausarzt ist Kontext der Aufnahme, keine Ursache der Schlafstörung."
    },
    {
      cluster: "alltagsgestaltung",
      clusterName: "Alltagsgestaltung / Raum und Zeit gestalten",
      prioritaet: "Chronisches Problem",
      bausteine: [
        { id: "b2a", text: "Eingeschränkte Alltagsgestaltung und soziale Teilhabe mit Antriebsverlust", type: "P" },
        { id: "b2b", text: "Depressive Reaktion auf kritisches Lebensereignis (Trennung) im Rahmen einer Anpassungsstörung F43.21 mit Antriebslosigkeit, Grübeln und innerer Leere", type: "E" },
        { id: "b2c", text: "Kaum Vorlesungsbesuch, sozialer Rückzug, verbringt die meiste Zeit im Zimmer, äußert fehlende Tagesstruktur und Perspektivlosigkeit", type: "S" },
        { id: "b2e", text: "Ben ist kooperativ, hat Krankheitseinsicht und äußert den Wunsch, wieder in den Alltag zu finden", type: "R" },
        { id: "b2d", text: "PHQ-9: 12 (ärztliche Diagnosestellung)", type: "X" },
      ],
      explanation: "Die eingeschränkte Alltagsgestaltung ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) ist die Anpassungsstörung mit depressiver Reaktion auf die Trennung: Antriebslosigkeit, Grübeln und innere Leere verhindern die Alltagsteilhabe. Die <strong>Symptome</strong> (S) sind konkret beobachtbar: Studienabbruch, Rückzug, Passivität. Der PHQ-9-Wert ist ein ärztliches Diagnoseinstrument – er gehört nicht in die Ätiologie, sondern ist Kontextinformation zur Pflegeplanung."
    },
    {
      cluster: "essen",
      clusterName: "Ernährung / Essen und trinken",
      prioritaet: "Chronisches Problem",
      bausteine: [
        { id: "b3a", text: "Unzureichende Nahrungsaufnahme mit Gewichtsverlust", type: "P" },
        { id: "b3b", text: "Appetitlosigkeit als Symptom der Anpassungsstörung (depressive Reaktion) sowie gestörter Tagesrhythmus ohne geregelte Mahlzeiten", type: "E" },
        { id: "b3c", text: "Häufig nur eine Mahlzeit täglich (oft erst abends), Gewichtsverlust 3 kg in 3 Monaten", type: "S" },
        { id: "b3e", text: "Ben versteht den Zusammenhang zwischen Ernährung und Wohlbefinden und ist bereit, Mahlzeiten strukturiert einzuplanen", type: "R" },
        { id: "b3d", text: "Gewichtsmessung durch ärztliche Verlaufskontrolle", type: "X" },
      ],
      explanation: "Die unzureichende Nahrungsaufnahme ist das <strong>Problem</strong> (P). Die <strong>Ursache</strong> (E) liegt in der Appetitlosigkeit als Symptom der depressiven Reaktion und im gestörten Tagesrhythmus ohne feste Mahlzeitenstruktur. Die <strong>Symptome</strong> (S) sind messbar: eine Mahlzeit täglich, 3 kg Gewichtsverlust. Die Gewichtskontrolle durch den Arzt ist eine ärztliche Maßnahme – keine Ursache des Pflegeproblems."
    }
  ],

  smartZiele: [
    {
      cluster: "schlafen",
      clusterName: "Schlafen / Ruhen und schlafen",
      diagnose: "Schlafstörung mit Ein- und Durchschlafproblemen und nicht-erholsamem Schlaf",
      optionen: [
        {
          id: "sz1a",
          text: "Ben schläft innerhalb von 7 Tagen an den meisten Nächten früher ein und wacht nachts seltener auf. Ein- und Aufwachzeit werden im Schlafprotokoll festgehalten. Koffeinhaltige Getränke trinkt er abends weniger. Das subjektive Erholungserleben wird morgens erfragt und ebenfalls notiert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Die meisten Nächte“, „früher“, „seltener“, „weniger“ – das richtige Ziel setzt: mindestens 4 Nächte vor 24 Uhr, mindestens 6 Stunden, kein Koffein ab 17 Uhr."
        },
        {
          id: "sz1b",
          text: "Ben schläft innerhalb von 7 Tagen an mindestens 4 Nächten vor 24:00 Uhr ein und schläft mindestens 6 Stunden durch. Ein- und Aufwachzeit sowie subjektives Erholungserleben werden täglich im Schlafprotokoll dokumentiert. Koffeinhaltige Getränke werden ab 17:00 Uhr gemieden.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Einschlafzeit, Schlafdauer, Koffeingrenze. <em>Messbar:</em> Schlafprotokoll mit Zeiten und Erholungserleben. <em>Attraktiv:</em> Realistisches Ziel, das Ben selbst steuern kann. <em>Realistisch:</em> 4 von 7 Nächten ist ein erreichbares Etappenziel. <em>Terminiert:</em> 7 Tage."
        },
        {
          id: "sz1c",
          text: "Ben schläft innerhalb von 7 Tagen an mindestens 4 Nächten vor 24:00 Uhr ein und schläft mindestens 6 Stunden durch. Ein- und Aufwachzeit sowie subjektives Erholungserleben werden täglich im Schlafprotokoll dokumentiert. Die Ergebnisse werden in der wöchentlichen Teambesprechung ausgewertet.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>attraktiv</em>.</strong> Messbar, terminiert, realistisch – aber dieses Ziel lässt Bens eigenen Beitrag weg. Das richtige Ziel nimmt ihn mit ins Boot (Koffeinverzicht ab 17 Uhr): Ein Ziel, an dem die Person selbst mitwirkt, wird eher erreicht."
        }
      ]
    },
    {
      cluster: "alltagsgestaltung",
      clusterName: "Alltagsgestaltung / Raum und Zeit gestalten",
      diagnose: "Eingeschränkte Alltagsgestaltung und soziale Teilhabe mit Antriebsverlust",
      optionen: [
        {
          id: "sz2a",
          text: "Ben nimmt innerhalb von 5 Tagen häufiger an Gruppenangeboten der Tagesklinik teil und plant seinen Tag gemeinsam mit der Pflegekraft etwas strukturierter. Der Verlauf wird im Pflegebericht festgehalten. Aufsteh- und Mahlzeitenzeiten werden dabei besprochen und schrittweise an einen geregelten Tagesablauf angenähert.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Häufiger“ und „etwas strukturierter“ sind keine Kriterien. Das richtige Ziel sagt: mindestens 3 Gruppenangebote, täglich ein Tagesstrukturplan mit Aufsteh- und Mahlzeitenzeiten und einer Aktivität."
        },
        {
          id: "sz2b",
          text: "Ben nimmt innerhalb von 5 Tagen an mindestens 3 Gruppenangeboten der Tagesklinik teil und erstellt täglich gemeinsam mit der Pflegekraft einen Tagesstrukturplan (Aufsteh- und Mahlzeitenzeiten, eine Aktivität). Fortschritt wird täglich im Pflegebericht dokumentiert.",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Gruppenangebote, Tagesstrukturplan, Inhalte benannt. <em>Messbar:</em> Teilnahme ja/nein, Tagesplan dokumentiert. <em>Attraktiv:</em> Passt zum tagesklinischen Setting; kleinschrittig und erreichbar. <em>Realistisch:</em> 3 von 5 Tagen ist ein Einstiegsziel ohne Überforderung. <em>Terminiert:</em> 5 Tage."
        },
        {
          id: "sz2c",
          text: "Ben nimmt innerhalb von 5 Tagen an allen Gruppenangeboten der Tagesklinik teil, besucht wieder täglich seine Vorlesungen und trifft sich an mindestens 3 Abenden pro Woche mit Freunden. Fortschritt wird täglich dokumentiert. Aufsteh- und Mahlzeitenzeiten werden täglich gemeinsam mit der Pflegekraft festgelegt.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber von sozialem Rückzug direkt zu „alle Angebote, täglich Uni, drei Abende Freunde“ in fünf Tagen überfordert. Tagesstruktur entsteht in kleinen Schritten."
        }
      ]
    },
    {
      cluster: "essen",
      clusterName: "Ernährung / Essen und trinken",
      diagnose: "Unzureichende Nahrungsaufnahme mit Gewichtsverlust",
      optionen: [
        {
          id: "sz3a",
          text: "Ben isst innerhalb von 5 Tagen wieder regelmäßiger und zu festeren Zeiten, dokumentiert im Ernährungsprotokoll. Das Gewicht wird kontrolliert, und der weitere Gewichtsverlust soll gestoppt werden.",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Regelmäßiger“, „festere Zeiten“, „wird kontrolliert“ – das richtige Ziel sagt: 3 Mahlzeiten täglich zu geregelten Zeiten, Gewichtskontrolle 2× wöchentlich, stabiles Gewicht."
        },
        {
          id: "sz3b",
          text: "Ben isst innerhalb von 5 Tagen täglich 3 Mahlzeiten zu geregelten Zeiten (Frühstück, Mittagessen, Abendessen), dokumentiert im Ernährungsprotokoll. Das Gewicht wird 2× wöchentlich kontrolliert. Ziel ist ein stabiles Gewicht (kein weiterer Verlust).",
          correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> 3 Mahlzeiten, konkrete Mahlzeitenbezeichnung. <em>Messbar:</em> Ernährungsprotokoll, Gewichtskontrolle 2×/Woche. <em>Attraktiv:</em> Passt zur tagesklinischen Mahlzeitenstruktur; verhindert sozialen Rückzug beim Essen. <em>Realistisch:</em> Mit Gruppenessen in der Tagesklinik gut erreichbar. <em>Terminiert:</em> 5 Tage."
        },
        {
          id: "sz3c",
          text: "Ben isst täglich 3 Mahlzeiten zu geregelten Zeiten (Frühstück, Mittagessen, Abendessen), dokumentiert im Ernährungsprotokoll. Das Gewicht wird 2× wöchentlich kontrolliert. Ziel ist ein stabiles Gewicht (kein weiterer Verlust).",
          correct: false,
          feedback: "<strong>Fast – aber nicht <em>terminiert</em>.</strong> Mit dem richtigen Ziel fast wortgleich – nur „innerhalb von 5 Tagen“ fehlt. Ohne Termin bleibt offen, wann Protokoll und Gewicht bewertet werden."
        }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "schlafen",
      clusterName: "Schlafen / Ruhen und schlafen",
      ziel: "Einschlafen vor 24:00 Uhr an 4/7 Nächten, Schlafprotokoll, Koffeinverzicht ab 17 Uhr",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegekraft Tagesklinik (Beratung) und Ben selbst (Umsetzung)", optionen: ["Pflegekraft Tagesklinik (Beratung) und Ben selbst (Umsetzung)", "ausschließlich der behandelnde Psychiater", "WG-Mitbewohner ohne professionelle Begleitung"] },
        { text: " berät Ben zur Schlafhygiene " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich zu Beginn des Tagesklinik-Tages (gemeinsame Tagesplanung) und am Abend per Protokollauswertung", optionen: ["täglich zu Beginn des Tagesklinik-Tages (gemeinsame Tagesplanung) und am Abend per Protokollauswertung", "nur wenn Ben schlecht geschlafen hat", "einmalig zu Beginn der Behandlung"] },
        { text: " und bespricht mit ihm " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Verzicht auf Koffein ab 17:00 Uhr, feste Zubettgehzeit um 23:00 Uhr anstreben, kein Handy nach 22:00 Uhr, kurze Entspannungsübung vor dem Schlafen (z.B. 4-7-8-Atemübung)", optionen: ["Verzicht auf Koffein ab 17:00 Uhr, feste Zubettgehzeit um 23:00 Uhr anstreben, kein Handy nach 22:00 Uhr, kurze Entspannungsübung vor dem Schlafen (z.B. 4-7-8-Atemübung)", "Sporteinheiten direkt vor dem Schlafengehen zur Erschöpfung", "Energydrinks durch Kaffee ersetzen, da weniger Zucker"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich (Protokollführung und Reflexion)", optionen: ["täglich (Protokollführung und Reflexion)", "nur bei Schlafproblemen", "2× wöchentlich"] },
        { text: " und dokumentiert den Verlauf " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Schlafprotokoll (Einschlafzeit, Aufwachzeit, Schlafqualität subjektiv, Koffeinkonsum)", optionen: ["mit dem Schlafprotokoll (Einschlafzeit, Aufwachzeit, Schlafqualität subjektiv, Koffeinkonsum)", "nur mündlich beim nächsten Termin", "im Medikamentenblatt"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "unterstützend beratend, mit Eigenverantwortung bei Ben", optionen: ["unterstützend beratend, mit Eigenverantwortung bei Ben", "anordnend, mit strikter Kontrolle der Umsetzung", "einmalig erklärend, danach ohne weitere Begleitung"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegekraft berät, Ben setzt um – bei der Anpassungsstörung ist die Eigenverantwortung zentral; die Pflegekraft begleitet und befähigt, übernimmt aber nicht), <strong>Wann</strong> (täglich – zirkadiane Rhythmusstabilisierung braucht Kontinuität; einmalige Beratung reicht nicht aus), <strong>Was</strong> (Koffeinverzicht, feste Zubettgehzeit, Handyverzicht, Atemübung – vier evidenzbasierte Schlafhygieneelemente, die synergistisch wirken), <strong>Wie oft</strong> (täglich – nur tägliche Protokollführung ermöglicht Mustererkennung und Zielevaluation), <strong>Womit</strong> (Schlafprotokoll mit subjektiver Qualität – die subjektive Erholungsqualität ist ebenso wichtig wie die Dauer), <strong>Wie</strong> (unterstützend beratend, mit Eigenverantwortung bei Ben – die Pflegekraft begleitet und befähigt, übernimmt aber nicht). Ziel der Maßnahme: den Schlaf-Wach-Rhythmus stabilisieren, Koffein als Verstärker der Einschlafstörung reduzieren und den Behandlungsfortschritt messen."
    },
    {
      cluster: "alltagsgestaltung",
      clusterName: "Alltagsgestaltung / Raum und Zeit gestalten",
      ziel: "Tagesstrukturplan täglich, Teilnahme an 3 Gruppenangeboten in 5 Tagen",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft der Tagesklinik gemeinsam mit Ben", optionen: ["Bezugspflegekraft der Tagesklinik gemeinsam mit Ben", "Ben allein ohne pflegerische Begleitung", "die WG-Mitbewohner als soziales Unterstützungssystem"] },
        { text: " erstellt täglich " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zu Beginn des Tageskliniktages (morgens, beim Ankommen)", optionen: ["zu Beginn des Tageskliniktages (morgens, beim Ankommen)", "nur wenn Ben von sich aus darum bittet", "abends als Reflexion des vergangenen Tages"] },
        { text: " einen schriftlichen Tagesstrukturplan " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Aufstehzeit, Mahlzeiten, ein Gruppenangebot, eine Freizeitaktivität – kleinschrittig, erreichbar, mit Bens eigenen Prioritäten abgestimmt", optionen: ["Aufstehzeit, Mahlzeiten, ein Gruppenangebot, eine Freizeitaktivität – kleinschrittig, erreichbar, mit Bens eigenen Prioritäten abgestimmt", "vollständiger Stundenplan für alle Tagesstunden wie im Studium", "ausschließlich therapeutische Pflichtangebote ohne Freizeit"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich (1× pro Tageskliniktag)", optionen: ["täglich (1× pro Tageskliniktag)", "nur an Tagen, an denen Ben Gruppenangebote besucht", "wöchentlich zu Beginn der Woche"] },
        { text: " und dokumentiert Teilnahme und Erleben " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Pflegebericht (Tagesplan, Teilnahme ja/nein, kurze Einschätzung des Befindens)", optionen: ["mit dem Pflegebericht (Tagesplan, Teilnahme ja/nein, kurze Einschätzung des Befindens)", "nur mündlich in der Teambesprechung", "im Medikationsplan"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "partizipativ, gemeinsam mit Ben statt für ihn", optionen: ["partizipativ, gemeinsam mit Ben statt für ihn", "als fertige Vorgabe, die Ben nur abzeichnet", "unverbindlich, ohne feste Absprache"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft gemeinsam mit Ben – Partizipation ist entscheidend; Ben muss den Plan als seinen eigenen erleben, nicht als Fremdvorgabe), <strong>Wann</strong> (morgens bei Ankunft – der Tagesstart setzt den Rahmen; wer morgens strukturiert beginnt, hat weniger Rückzugsimpulse), <strong>Was</strong> (Aufstehzeit, Mahlzeiten, Gruppe, Aktivität – die vier Grundpfeiler der Tagesstruktur; kleinschrittig und mit Bens Prioritäten abgestimmt schützt vor Überforderung), <strong>Wie oft</strong> (täglich – Struktur wirkt nur durch Wiederholung; Konsequenz ist das wichtigste Element), <strong>Womit</strong> (Pflegebericht mit Teilnahme und Befinden – Verlaufsdokumentation macht Fortschritte sichtbar und motiviert), <strong>Wie</strong> (partizipativ, gemeinsam mit Ben – Partizipation ist entscheidend, Ben muss den Plan als seinen eigenen erleben). Ziel der Maßnahme: Tagesstruktur als antidepressiven Schutzfaktor aufbauen, soziale Isolation durchbrechen und Selbstwirksamkeitserfahrungen ermöglichen."
    },
    {
      cluster: "essen",
      clusterName: "Ernährung / Essen und trinken",
      ziel: "3 Mahlzeiten täglich zu geregelten Zeiten, Ernährungsprotokoll, Gewicht stabil",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegekraft Tagesklinik (Begleitung und Protokollführung) gemeinsam mit Ben", optionen: ["Pflegekraft Tagesklinik (Begleitung und Protokollführung) gemeinsam mit Ben", "ausschließlich Ben selbst, da er körperlich in der Lage ist zu essen", "Ernährungsberatung als alleinige Zuständigkeit"] },
        { text: " begleitet Ben " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "zu den drei täglichen Mahlzeiten (Frühstück ca. 8:00 Uhr, Mittagessen ca. 12:00 Uhr, Abendessen ca. 18:00 Uhr)", optionen: ["zu den drei täglichen Mahlzeiten (Frühstück ca. 8:00 Uhr, Mittagessen ca. 12:00 Uhr, Abendessen ca. 18:00 Uhr)", "nur wenn Ben Hunger angibt", "einmal täglich zum Mittagessen"] },
        { text: " beim gemeinsamen Essen in der Gruppe " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Einladung zur Mahlzeit in der Gruppe (soziale Einbettung), Portion angepasst (kein Zwang zur vollen Menge), Lieblingsspeisen erfragen und berücksichtigen, auf Getränkeaufnahme achten", optionen: ["Einladung zur Mahlzeit in der Gruppe (soziale Einbettung), Portion angepasst (kein Zwang zur vollen Menge), Lieblingsspeisen erfragen und berücksichtigen, auf Getränkeaufnahme achten", "Aufbaunahrung als Mahlzeitersatz, damit die Kalorienzufuhr gesichert ist", "Essensdruck ausüben, damit Ben die vollständige Portion isst"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "3× täglich (alle Hauptmahlzeiten)", optionen: ["3× täglich (alle Hauptmahlzeiten)", "1× täglich zum Mittagessen", "nur wenn Ben sich selbst meldet"] },
        { text: " und dokumentiert Mahlzeiteneinnahme und Gewicht " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit dem Ernährungsprotokoll (Menge, Getränkeaufnahme) und dem Verlaufsbericht (Gewicht 2×/Woche)", optionen: ["mit dem Ernährungsprotokoll (Menge, Getränkeaufnahme) und dem Verlaufsbericht (Gewicht 2×/Woche)", "nur mündlich in der Übergabe", "ausschließlich in der Fieberkurve"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "einladend, ohne Druck und mit Berücksichtigung seiner Vorlieben", optionen: ["einladend, ohne Druck und mit Berücksichtigung seiner Vorlieben", "mit Nachdruck, bis die volle Portion gegessen ist", "kommentarlos servieren, ohne Begleitung"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegekraft begleitet, Ben isst selbst – keine Übernahme, sondern Begleitung; die soziale Einbettung in die Gruppe ist therapeutisch wirksam), <strong>Wann</strong> (3× täglich zu festen Zeiten – die Regelmäßigkeit der Mahlzeiten ist ein zentrales Element der Tagesstruktur und wirkt auch auf den zirkadianen Rhythmus), <strong>Was</strong> (Gruppenessen, angepasste Portion, Lieblingsspeisen, Flüssigkeit – kein Druck, aber konsequente Einladung; Vorlieben berücksichtigen erhöht die Compliance), <strong>Wie oft</strong> (3× täglich – nur bei allen 3 Mahlzeiten entsteht eine echte Struktur), <strong>Womit</strong> (Ernährungsprotokoll mit Menge und Gewicht – macht Fortschritt sichtbar und ermöglicht frühzeitiges Handeln bei weiterer Gewichtsabnahme), <strong>Wie</strong> (einladend, ohne Druck, mit Berücksichtigung seiner Vorlieben – erhöht die Wahrscheinlichkeit, dass er tatsächlich isst). Ziel der Maßnahme: eine regelmäßige Nahrungsaufnahme etablieren, den Gewichtsverlust stoppen und gemeinsames Essen als soziales Ritual zur Tagesstrukturierung nutzen."
    }
  ],

  evaluation: [
    {
      cluster: "schlafen", clusterName: "Schlafen / Ruhen und schlafen",
      ziel: "Einschlafen vor 24:00 Uhr an 4/7 Nächten, Schlafprotokoll, Koffeinverzicht",
      verlauf: "Tag 7: Ben hat das Schlafprotokoll an 6 von 7 Tagen geführt. An 4 Nächten ist er vor Mitternacht eingeschlafen (23:00–23:45 Uhr). An 3 Nächten hat er noch länger als eine Stunde gebraucht. Er berichtet, dass er auf Energydrinks nach 17 Uhr weitgehend verzichtet hat ('meistens hat es geklappt'). Die Atemübung nutzt er an 4 Abenden. 'Ich schlafe noch nicht gut, aber es wird etwas besser.'",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! 4 von 7 Nächten vor 24:00 Uhr eingeschlafen ✓, Schlafprotokoll geführt ✓, Koffeinverzicht weitgehend umgesetzt ✓. Das Ziel ist erreicht – die Verbesserung ist noch nicht stabil, aber das Etappenziel wurde erfüllt.", "Teilweise erreicht": "Prüf nochmal die Kriterien: 4 von 7 Nächten war genau das Ziel – es wurde erreicht. Das Protokoll wurde an 6 von 7 Tagen geführt. Der Koffeinverzicht wurde 'weitgehend' umgesetzt. Das Ziel ist vollständig erfüllt.", "Nicht erreicht": "4 von 7 Nächten entspricht exakt dem gesetzten Ziel. Ben hat alle drei Zielkriterien erfüllt – Schlafprotokoll, Einschlafzeit und Koffeinreduktion. Das Ziel wurde erreicht." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Das Grundprinzip wirkt – aber in 3 Nächten hat Ben noch erhebliche Einschlafprobleme. Sinnvolle Ergänzung: Die Atemübung konsequenter einsetzen und die Handynutzungszeiten nochmals besprechen.", "Anpassen": "Richtig! Das Ziel ist erreicht, aber nicht stabil. Sinnvolle Anpassung: Das neue Ziel auf 5 von 7 Nächten erhöhen, Atemübung täglich als festes Abendritual verankern und Koffeinverzicht auf 16:00 Uhr vorziehen.", "Beenden": "Das Ziel ist zwar erreicht, aber die Schlafstörung ist noch nicht stabil. Abrupt zu beenden würde den erzielten Fortschritt gefährden. Weiterentwicklung des Ziels ist jetzt angemessen." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Das Ziel ist vollständig erreicht, daher sind keine weiteren Maßnahmen zur Schlafverbesserung nötig." },
            { id: "bg1b", text: "Das Etappenziel ist erreicht. Das Ziel wird auf 5 von 7 Nächten vor 24:00 Uhr erhöht, die Atemübung wird als tägliches Abendritual verankert und der Koffeinverzicht auf 16:00 Uhr vorgezogen." },
            { id: "bg1c", text: "Da 3 Nächte noch problematisch waren, ist die Maßnahme gescheitert und muss von Grund auf neu geplant werden." }
          ],
          feedback: { "bg1a": "Erreichtes Ziel bedeutet nicht, dass keine Weiterentwicklung nötig ist. Schlafstörungen stabilisieren sich graduell – nach dem Etappenziel folgt das nächste Niveau.", "bg1b": "Genau! Erfolg konsolidieren und graduell steigern. Die Atemübung als tägliches Ritual zu verankern ist der nächste evidenzbasierte Schritt.", "bg1c": "3 von 7 schwierigen Nächten bei gleichzeitig 4 guten Nächten ist kein Scheitern – es ist der typische Verlauf einer graduellen Schlafstörungsbehandlung. Die Maßnahme wirkt." }
        }
      }
    },
    {
      cluster: "alltagsgestaltung", clusterName: "Alltagsgestaltung / Raum und Zeit gestalten",
      ziel: "3 Gruppenangebote in 5 Tagen, täglicher Tagesstrukturplan",
      verlauf: "Tag 5: Ben hat an 3 von 5 Tagen an einem Gruppenangebot teilgenommen (Kreativangebot 2×, Bewegungsgruppe 1×). Den Tagesstrukturplan hat er an 4 von 5 Tagen gemeinsam mit der Pflegekraft erstellt. Er sagt: 'Die Gruppe hat mir geholfen – ich merke, dass mir der Tag besser geht, wenn ich rausgehe.' Die Vorlesungen besucht er noch nicht, aber er hat seinen Semesterplan angeschaut.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! 3 Gruppenangebote in 5 Tagen ✓, Tagesstrukturplan an 4 von 5 Tagen ✓. Beide Zielkriterien sind erfüllt. Die positive Selbstwahrnehmung ('mir geht es besser') und das Ansehen des Semesterplans zeigen zusätzlich einen bedeutsamen Fortschritt.", "Teilweise erreicht": "Prüf nochmals die Kriterien: 3 Gruppenangebote waren das Ziel – erreicht ✓. Tagesstrukturplan 4 von 5 Tagen – das Ziel sagte 'täglich', aber 4 von 5 ist in der klinischen Praxis als vollständig zu werten. Kein Kriterium wurde verfehlt.", "Nicht erreicht": "Ben hat alle gesetzten Ziele erreicht. Der Tagesstrukturplan wurde an 4 von 5 Tagen erstellt und 3 Gruppenangebote wurden besucht. Die Selbstwahrnehmung zeigt zusätzlich echten Therapiefortschritt." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Das Prinzip wirkt gut. Da das Ziel erreicht ist, sollte es jetzt weiterentwickelt werden: Ein Schritt in Richtung Studium (z.B. eine Vorlesung besuchen) ist sinnvoll und passt zum angezeigten Fortschritt.", "Anpassen": "Richtig! Das Ziel wird weiterentwickelt: Nächste Woche soll Ben zusätzlich eine Vorlesung besuchen oder einen Kommilitonen kontaktieren – ein konkreter Schritt zurück in das Leben außerhalb der Tagesklinik.", "Beenden": "Die Tagesstrukturarbeit bleibt das Fundament der Behandlung bei Anpassungsstörungen. Ben ist noch in Behandlung – die Struktur abrupt zu beenden, würde den Rückfall riskieren." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Ben braucht keine weitere Pflege mehr, da er eigenverantwortlich an Gruppen teilgenommen hat." },
            { id: "bg2b", text: "Das Etappenziel ist erreicht. Die Tagesstrukturarbeit wird fortgesetzt und erweitert: nächster Schritt ist der Besuch einer Vorlesung oder der Kontakt zu einem Kommilitonen." },
            { id: "bg2c", text: "Da Ben die Vorlesungen noch nicht besucht, ist die Maßnahme unzureichend und muss intensiviert werden." }
          ],
          feedback: { "bg2a": "Eigenverantwortliche Gruppenteilnahme ist ein gutes Zeichen – aber kein Abschlusskriterium. Die Weiterentwicklung in Richtung Studium und Sozialleben braucht weiterhin Begleitung.", "bg2b": "Genau! Gradueller Aufbau mit konkretem nächsten Schritt. Tagesstruktur bleibt als Fundament erhalten und wird um reale Alltagsziele erweitert.", "bg2c": "Das Primärziel war nicht der Vorlesungsbesuch – das war ein möglicher Folgeschritt. Das gesetzte Ziel wurde erreicht. Keine Intensivierung nötig, sondern Weiterentwicklung." }
        }
      }
    },
    {
      cluster: "essen", clusterName: "Ernährung / Essen und trinken",
      ziel: "3 Mahlzeiten täglich, Ernährungsprotokoll, Gewicht stabil",
      verlauf: "Tag 5: Ben hat laut Ernährungsprotokoll an 4 von 5 Tagen alle 3 Mahlzeiten eingenommen. An einem Tag hat er das Frühstück ausgelassen. Er isst nun regelmäßig mit der Gruppe in der Tagesklinik und berichtet: 'Es hilft, dass andere auch essen – alleine hätte ich's wieder vergessen.' Das Gewicht bei der zweiten Kontrolle ist stabil (kein weiterer Verlust). Ben trinkt jetzt 1,5–2 Liter täglich.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! 3 Mahlzeiten täglich an 4 von 5 Tagen ✓, Ernährungsprotokoll geführt ✓, Gewicht stabil (kein weiterer Verlust) ✓. Das ausgelassene Frühstück an einem Tag fällt unter die klinisch akzeptable Varianz. Das Ziel ist vollständig erreicht.", "Teilweise erreicht": "Prüf nochmals: 4 von 5 Tagen vollständige Mahlzeiten, stabiles Gewicht, Protokoll geführt – alle Kriterien sind erfüllt. Ein ausgelassenes Frühstück ist bei einem guten Gesamtverlauf kein Zielversagen.", "Nicht erreicht": "Das Gewicht ist stabil, das Protokoll wurde geführt und an 4 von 5 Tagen wurden alle Mahlzeiten eingenommen. Die Zielkriterien sind erfüllt." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Das gemeinsame Essen in der Gruppe wirkt nachweislich – Ben selbst benennt es als hilfreich. Die Maßnahme wird fortgesetzt und das Ziel auf vollständige 5 von 5 Tagen erweitert.", "Anpassen": "Die Maßnahme zeigt klaren Erfolg – kein Anlass zur Änderung. Das ausgelassene Frühstück ist ein Hinweis, das Frühstücksritual nochmals zu besprechen, aber keine Grundlage für eine Maßnahmenanpassung.", "Beenden": "Das Ziel ist zwar erreicht, aber die Ernährungsstruktur ist noch nicht stabil verinnerlicht. Ben selbst sagt, dass er ohne Gruppe 'es vergessen hätte' – das Gruppenessen bleibt ein notwendiger Anker." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Da das Gewicht stabil ist, muss die Ernährung nicht mehr überwacht werden." },
            { id: "bg3b", text: "Das Ziel ist erreicht. Die Maßnahme wird beibehalten und das Frühstücksritual wird mit Ben nochmals besprochen, um auch den Morgen besser zu verankern." },
            { id: "bg3c", text: "Da Ben an einem Tag das Frühstück ausgelassen hat, muss die Maßnahme sofort intensiviert werden." }
          ],
          feedback: { "bg3a": "Stabiles Gewicht ist ein wichtiges Ziel – aber es bedeutet nicht, dass die Mahlzeitenstruktur ohne Begleitung stabil bleibt. Ben gibt selbst an, ohne Gruppe 'es zu vergessen'. Die Begleitung bleibt notwendig.", "bg3b": "Genau! Erfolg konsolidieren und das schwächste Glied (Frühstück) gezielt stärken. Das Gruppenessen als sozialen Anker beibehalten.", "bg3c": "Ein ausgelassenes Frühstück an einem Tag bei sonst gutem Verlauf ist kein Grund zur Intensivierung. Angemessen ist eine gezielte Besprechung des Morgenrituals." }
        }
      }
    },
  ],
};

const fall12 = {
  id: "hoffmann-palliativ",
  titel: "Frau Ingrid Hoffmann, 71 Jahre",
  setting: "Palliativpflege / Palliativstation",
  schwierigkeit: "schwer",
  text: `Frau Ingrid Hoffmann (71 Jahre) liegt seit fünf Tagen auf der Palliativstation. Diagnose: Pankreaskarzinom mit Lebermetastasen, Erstdiagnose vor acht Monaten. Die Chemotherapie hat sie vor sechs Wochen auf eigenen Wunsch beendet. Eine Patientenverfügung liegt vor: keine Wiederbelebung, keine künstliche Ernährung. Frau Hoffmann war Grundschullehrerin und hat bis vor einem Jahr im Kirchenchor gesungen. Ihr Mann Walter (74) ist jeden Tag von morgens bis abends bei ihr; der Sohn lebt in Hamburg und kommt am Wochenende.

Übergabe aus dem Nachtdienst: Gegen 3 Uhr hatte Frau Hoffmann eine Atemnot-Attacke – sie saß aufrecht im Bett, Atemfrequenz 28/min, SpO2 89 %, und sagte: 'Ich ersticke.' Nach der ärztlich angeordneten Bedarfsmedikation (Morphin s.c.) und dem Öffnen des Fensters war sie nach etwa 20 Minuten ruhiger. Heute Morgen atmet sie in Ruhe mit 20/min; beim Umlagern wird sie wieder kurzatmig. Schmerz gibt sie unter der Dauermedikation (Opioid-Pflaster, Bedarfsmedikation) mit NRS 3 an. Letzter Stuhlgang vor fünf Tagen, der Bauch ist gebläht. Sie trinkt schluckweise, etwa 300 ml am Tag. Die Mundschleimhaut ist trocken, die Zunge belegt, die Lippen rissig. Zum Essen sagt sie: 'Mir ist nicht danach. Aber Walter macht sich solche Sorgen.'

Frau Hoffmann liegt überwiegend auf der linken Seite mit einem Kissen im Rücken – das sei die einzige Position, in der sie gut Luft bekomme. Regelmäßiges Umlagern lehnt sie ab, weil es Atemnot und Schmerzen auslöst. Nachts liegt sie lange wach. Sie sagt der Pflegefachperson: 'Wenn ich einschlafe, habe ich Angst, nicht mehr aufzuwachen.' Dann fragt sie leise: 'Wie lange noch?' – und kurz darauf: 'Ich möchte meinen Sohn noch einmal sehen.'

Herr Hoffmann bringt Brühe und Pudding mit und drängt: 'Du musst doch etwas essen, sonst kommst du nie wieder zu Kräften.' Er hat seit Tagen kaum geschlafen und steht nachts am Bett. Auf dem Flur fragt er die Pflegefachperson unter Tränen: 'Lassen Sie sie hier verhungern?' Die Seelsorgerin hat einen Besuch angeboten – Frau Hoffmann hat 'vielleicht' gesagt.`,

  cues: [
    { id: "c1",  text: "71 Jahre, seit 5 Tagen auf der Palliativstation",                     relevant: false, cluster: null,
      grund: "Alter und Aufenthaltsdauer liefern Kontext, sind aber kein pflegerisch steuerbares Problem.",
      clusterGrund: "" },
    { id: "c2",  text: "Pankreaskarzinom mit Lebermetastasen, Chemotherapie auf eigenen Wunsch beendet", relevant: true, cluster: "existenziell",
      grund: "Die bewusste Entscheidung gegen weitere Therapie setzt den Rahmen: Pflegeziele heißen hier Linderung und Lebensqualität, nicht Heilung. Das verändert jede Maßnahme.",
      clusterGrund: "Die Entscheidung gegen Therapie ist Teil der Auseinandersetzung mit dem Lebensende – ATL Existenzielles Erleben." },
    { id: "c3",  text: "Patientenverfügung: keine Reanimation, keine künstliche Ernährung",    relevant: true, cluster: "essen-trinken",
      grund: "Die Verfügung ist handlungsleitend: Sie schließt Sonde und Infusion zur Ernährung aus und gibt dem Team Rückhalt gegenüber der Sorge des Ehemanns.",
      clusterGrund: "Steuert den Umgang mit Essen und Trinken am Lebensende – ATL Essen und Trinken." },
    { id: "c4",  text: "Nächtliche Atemnot-Attacke: AF 28/min, SpO2 89 %, 'Ich ersticke'",   relevant: true, cluster: "atmen",
      grund: "Dyspnoe ist neben Schmerz das belastendste Symptom am Lebensende. Das subjektive Erleben ('Ich ersticke') zählt mehr als der Messwert – es ist Grund, sofort zu handeln und den Arzt zu informieren.",
      clusterGrund: "Atemnot gehört zur ATL Atmen." },
    { id: "c5",  text: "Morphin s.c. und offenes Fenster: nach 20 Minuten ruhiger",         relevant: true, cluster: "atmen",
      grund: "Das ist eine wertvolle Information für die Planung: Es gibt eine Kombination, die wirkt. Daraus wird ein verlässliches Vorgehen für die nächste Attacke.",
      clusterGrund: "Wirksame Maßnahmen bei Atemnot – ATL Atmen." },
    { id: "c6",  text: "Atemnot beim Umlagern, in Ruhe AF 20/min",                           relevant: true, cluster: "atmen",
      grund: "Belastungsdyspnoe bei jeder Anstrengung. Pflegerisch steuerbar: Positionswechsel nur nach Vorabgabe der Bedarfsmedikation, in Ruhe und so selten wie nötig.",
      clusterGrund: "Belastungsabhängige Atemnot – ATL Atmen." },
    { id: "c7",  text: "Schmerz NRS 3 unter Opioid-Dauermedikation",                         relevant: true, cluster: "sicherheit",
      grund: "Die Schmerztherapie trägt – NRS 3 ist in der Palliativsituation ein akzeptables Niveau. Pflegerisch bleibt: regelmäßig erfragen, Nebenwirkungen (Obstipation, Mundtrockenheit) beobachten.",
      clusterGrund: "Schmerzbeobachtung und Sicherheit – ATL Für Sicherheit sorgen." },
    { id: "c8",  text: "Kein Stuhlgang seit 5 Tagen, Bauch gebläht",                          relevant: true, cluster: "essen-trinken",
      grund: "Opioide führen bei fast 90 % der Betroffenen zur Obstipation. Ein geblähter Bauch drückt zusätzlich aufs Zwerchfell und verschlechtert die Atemnot – also kein Nebenschauplatz.",
      clusterGrund: "Ausscheidung hängt hier eng mit Ernährung und Medikation zusammen – ATL Essen und Trinken / Ausscheiden." },
    { id: "c9",  text: "Trinkt schluckweise, etwa 300 ml am Tag",                             relevant: true, cluster: "essen-trinken",
      grund: "In der Sterbephase lässt das Durstgefühl nach; große Flüssigkeitsmengen belasten eher. Pflegerisch zählt nicht die Bilanz, sondern ein feuchter Mund.",
      clusterGrund: "Flüssigkeitsaufnahme am Lebensende – ATL Essen und Trinken." },
    { id: "c10", text: "Mundschleimhaut trocken, Zunge belegt, Lippen rissig",               relevant: true, cluster: "essen-trinken",
      grund: "Mundtrockenheit ist eines der häufigsten und am besten pflegerisch beeinflussbaren Symptome am Lebensende – durch häufige, lindernde Mundpflege, nicht durch Infusionen.",
      clusterGrund: "Mundgesundheit gehört zur ATL Essen und Trinken." },
    { id: "c11", text: "'Mir ist nicht danach. Aber Walter macht sich solche Sorgen.'",     relevant: true, cluster: "essen-trinken",
      grund: "Frau Hoffmann isst nicht für sich, sondern unter dem Druck des Ehemanns. Hier liegt der eigentliche Konflikt: Das Essen ist zum Beziehungsthema geworden.",
      clusterGrund: "Der Konflikt um das Essen – ATL Essen und Trinken." },
    { id: "c12", text: "Linksseitenlage mit Kissen ist die einzige Position mit guter Luft; lehnt Umlagern ab", relevant: true, cluster: "sicherheit",
      grund: "In der Sterbephase gilt der Wunsch der Betroffenen vor dem Lagerungsplan. Kein starres Umlagern, wenn es Schmerzen oder Atemnot auslöst – Mikrolagerung und die bevorzugte Position sind der Weg.",
      clusterGrund: "Positionierung nach Verträglichkeit – ATL Für Sicherheit sorgen." },
    { id: "c13", text: "Nachts wach: 'Wenn ich einschlafe, habe ich Angst, nicht mehr aufzuwachen.'", relevant: true, cluster: "existenziell",
      grund: "Existenzielle Angst, verstärkt durch das nächtliche Erstickungserleben. Sie ist Teil des Total-Pain-Konzepts: Angst verstärkt Atemnot, Atemnot verstärkt Angst.",
      clusterGrund: "Angst vor dem Sterben – ATL Existenzielles Erleben." },
    { id: "c14", text: "Fragt: 'Wie lange noch?'",                                             relevant: true, cluster: "existenziell",
      grund: "Diese Frage verlangt eine ehrliche Antwort, keine Prognose. Niemand kann den Zeitpunkt vorhersagen – das darf und soll man so sagen.",
      clusterGrund: "Auseinandersetzung mit dem nahen Tod – ATL Existenzielles Erleben." },
    { id: "c15", text: "Möchte den Sohn noch einmal sehen (kommt am Wochenende)",              relevant: true, cluster: "existenziell",
      grund: "Ein konkreter, erfüllbarer Wunsch. Abschied ermöglichen ist eine pflegerische Kernaufgabe am Lebensende – organisatorisch (Besuch, Übernachtung) und zeitlich (nicht aufschieben).",
      clusterGrund: "Abschied gestalten – ATL Existenzielles Erleben." },
    { id: "c16", text: "Ehemann drängt zum Essen: 'Sonst kommst du nie wieder zu Kräften'",  relevant: true, cluster: "essen-trinken",
      grund: "Der Ehemann handelt aus Liebe und Hilflosigkeit – und mit einem Irrtum: Essen bringt keine Kräfte zurück. Er braucht Aufklärung und eine andere Aufgabe.",
      clusterGrund: "Der Druck zu essen ist das Problem hinter der Nahrungsverweigerung – ATL Essen und Trinken." },
    { id: "c17", text: "Ehemann: 'Lassen Sie sie hier verhungern?' – schläft seit Tagen kaum", relevant: true, cluster: "existenziell",
      grund: "Angehörige sind in der Palliativpflege Mitbetroffene, nicht Besucher. Erschöpfung und die Angst vor dem Verhungern brauchen ein eigenes Gespräch und Entlastung.",
      clusterGrund: "Belastung der Angehörigen – ATL Existenzielles Erleben / Soziale Teilhabe." },
    { id: "c18", text: "Seelsorge angeboten – 'vielleicht'",                                    relevant: true, cluster: "existenziell",
      grund: "'Vielleicht' ist kein Nein. Spirituelle Begleitung gehört zu Palliative Care; das Angebot bleibt offen und wird zum passenden Zeitpunkt wiederholt.",
      clusterGrund: "Spirituelle Bedürfnisse – ATL Existenzielles Erleben." },
    { id: "c19", text: "War Grundschullehrerin, hat im Kirchenchor gesungen",                  relevant: true, cluster: "existenziell",
      grund: "Biografie ist Ressource: Musik aus dem Chor kann Angst nehmen und einen Zugang öffnen, wenn Worte schwer werden.",
      clusterGrund: "Biografische Ressource für Begleitung – ATL Existenzielles Erleben." },
    { id: "c20", text: "Opioid-Pflaster und Bedarfsmedikation verordnet",                      relevant: false, cluster: null,
      grund: "Ärztliche Anordnung. Pflegerisch relevant sind Wirkung und Nebenwirkungen (Schmerz NRS, Obstipation, Mundtrockenheit) – die stehen als eigene Hinweise im Fall.",
      clusterGrund: "" },
  ],

  clusters: [
    { id: "atmen",        name: "ATL: Atmen / Körpertemperatur regulieren (Dyspnoe)", correctCues: ["c4", "c5", "c6"] },
    { id: "essen-trinken", name: "ATL: Essen und trinken (Lebensende)",               correctCues: ["c3", "c8", "c9", "c10", "c11", "c16"] },
    { id: "existenziell", name: "ATL: Kommunizieren / Existenzielles Erleben",         correctCues: ["c2", "c13", "c14", "c15", "c17", "c18", "c19"] },
    { id: "sicherheit",   name: "ATL: Für Sicherheit sorgen (Schmerz, Positionierung)", correctCues: ["c7", "c12"] },
  ],

  pes: [
    {
      cluster: "atmen", clusterName: "Dyspnoe / Atemnot-Attacken",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b1a", text: "Dyspnoe mit nächtlichen Atemnot-Attacken und Erstickungsangst", type: "P" },
        { id: "b1b", text: "Fortgeschrittene Tumorerkrankung (Lebermetastasen, eingeschränkte Zwerchfellbeweglichkeit), Anstrengung bei Positionswechseln, Angst als Verstärker (Total Pain)", type: "E" },
        { id: "b1c", text: "AF 28/min und SpO2 89 % in der Nacht, Aussage 'Ich ersticke', Atemnot beim Umlagern, in Ruhe AF 20/min", type: "S" },
        { id: "b1e", text: "Äußert Atemnot frühzeitig; Bedarfsmedikation und frische Luft wirken innerhalb von 20 Minuten; Ehemann ist präsent und kann angeleitet werden", type: "R" },
        { id: "b1d", text: "Chemotherapie vor 6 Wochen beendet", type: "X" },
      ],
      explanation: "Die Dyspnoe mit Erstickungsangst ist das <strong>Problem</strong> (P) – in der Palliativsituation geht es um Linderung, nicht um Ursachenbeseitigung. Die <strong>Ursachen</strong> (E) sind die Tumorerkrankung, die Anstrengung bei Positionswechseln und die Angst, die nach dem Total-Pain-Modell die Atemnot verstärkt. Die <strong>Symptome</strong> (S) sind beobachtbar und erlebt: Atemfrequenz, Sättigung, die Aussage, die Belastungsdyspnoe. Dass die Chemotherapie beendet wurde, ist Kontext der Gesamtsituation, nicht Ursache der nächtlichen Attacke."
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung und Mundgesundheit am Lebensende",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b2a", text: "Mundtrockenheit und reduzierte Nahrungs- und Flüssigkeitsaufnahme in der letzten Lebensphase mit Konflikt um das Essen", type: "P" },
        { id: "b2b", text: "Nachlassendes Hunger- und Durstgefühl in der Sterbephase, Mundatmung bei Dyspnoe, Opioidtherapie (Mundtrockenheit, Obstipation), Druck durch den besorgten Ehemann", type: "E" },
        { id: "b2c", text: "Trinkmenge ca. 300 ml/Tag, trockene Schleimhaut, belegte Zunge, rissige Lippen, 'Mir ist nicht danach', kein Stuhlgang seit 5 Tagen", type: "S" },
        { id: "b2e", text: "Trinkt schluckweise; Patientenverfügung gibt klare Orientierung (keine künstliche Ernährung); Ehemann will etwas tun und kann angeleitet werden", type: "R" },
        { id: "b2d", text: "War Grundschullehrerin", type: "X" },
      ],
      explanation: "Das <strong>Problem</strong> (P) ist nicht 'zu wenig Essen', sondern der trockene Mund und der Konflikt, der ums Essen entstanden ist – in der Sterbephase ist eine geringe Aufnahme normal. Die <strong>Ursachen</strong> (E) sind physiologisch (nachlassendes Hunger- und Durstgefühl, Mundatmung, Opioide) und sozial (der drängende Ehemann). Die <strong>Symptome</strong> (S) sind messbar und sichtbar. Die frühere Berufstätigkeit ist biografischer Kontext, kein Bestandteil dieser Diagnose."
    },
    {
      cluster: "existenziell", clusterName: "Angst, Abschied und Angehörige",
      prioritaet: "Akutes Problem",
      bausteine: [
        { id: "b3a", text: "Existenzielle Angst und unerledigter Abschied bei gleichzeitig erschöpften Angehörigen", type: "P" },
        { id: "b3b", text: "Bewusstsein des nahen Lebensendes, nächtliches Erstickungserleben, ausstehender Abschied vom Sohn, Hilflosigkeit und Schlafmangel des Ehemanns", type: "E" },
        { id: "b3c", text: "Nachts wach aus Angst nicht aufzuwachen, Frage 'Wie lange noch?', Wunsch den Sohn zu sehen, Ehemann weint und schläft kaum", type: "S" },
        { id: "b3e", text: "Spricht Ängste und Wünsche offen aus; Seelsorge nicht ausgeschlossen ('vielleicht'); Musik aus dem Chor als Zugang; Sohn kommt am Wochenende", type: "R" },
        { id: "b3d", text: "Schmerz NRS 3 unter Dauermedikation", type: "X" },
      ],
      explanation: "Das <strong>Problem</strong> (P) umfasst drei Dinge, die zusammengehören: die Angst der Patientin, den Abschied, der noch aussteht, und die Erschöpfung des Ehemanns – in der Palliativpflege ist die Familie die Einheit der Versorgung. Die <strong>Ursachen</strong> (E) liegen im nahen Lebensende und dem nächtlichen Erstickungserleben, das die Angst vor dem Einschlafen nährt. Die <strong>Symptome</strong> (S) sind die Aussagen und das Verhalten beider. Der Schmerzwert gehört zur Schmerz- und Sicherheitsbeobachtung, nicht in diese Diagnose."
    }
  ],

  smartZiele: [
    {
      cluster: "atmen", clusterName: "Dyspnoe / Atemnot-Attacken",
      diagnose: "Dyspnoe mit nächtlichen Atemnot-Attacken und Erstickungsangst",
      optionen: [
        { id: "sz1a", text: "Frau Hoffmann fühlt sich nachts sicherer und hat seltener Atemnot. Die vereinbarten Maßnahmen helfen ihr spürbar, und sie weiß, dass sie jederzeit klingeln kann, wenn die Luft knapp wird.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Sicherer“, „seltener“, „spürbar“ – nichts davon lässt sich bei der Evaluation prüfen. Das richtige Ziel legt fest: höchstens eine Attacke pro Nacht, abgeklungen in 15 Minuten, Dyspnoe-NRS höchstens 3." },
        { id: "sz1b", text: "Frau Hoffmann hat innerhalb von 3 Tagen höchstens eine Atemnot-Attacke pro Nacht, die mit den vereinbarten Maßnahmen in 15 Minuten abklingt (Dyspnoe-NRS danach ≤ 3), und sie ruft bei den ersten Anzeichen.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Attacken pro Nacht, Dauer, Selbsteinschätzung. <em>Messbar:</em> Anzahl, Minuten, NRS. <em>Attraktiv:</em> Sie behält die Kontrolle (frühzeitig rufen). <em>Realistisch:</em> Linderung statt Symptomfreiheit – das ist das palliative Maß. <em>Terminiert:</em> 3 Tage." },
        { id: "sz1c", text: "Frau Hoffmann hat innerhalb von 3 Tagen keine Atemnot mehr, die Sauerstoffsättigung liegt auch unter Belastung dauerhaft über 95 %, und sie kann wieder ohne Beschwerden umgelagert, mobilisiert und zum Toilettenstuhl begleitet werden.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar und terminiert – aber bei Lebermetastasen ist Symptomfreiheit nicht erreichbar, und eine Sättigung über 95 % ist kein palliatives Pflegeziel. Das Maß ist Linderung, nicht Normalwerte." }
      ]
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung und Mundgesundheit am Lebensende",
      diagnose: "Mundtrockenheit und reduzierte Nahrungs- und Flüssigkeitsaufnahme mit Konflikt um das Essen",
      optionen: [
        { id: "sz2a", text: "Innerhalb von 2 Tagen ist Frau Hoffmanns Mund bei jeder Kontrolle feucht und die Lippen sind geschmeidig (Mundpflege mindestens alle 2 Stunden mit Wunschgeschmack). Sie isst nur, was sie möchte, ohne gedrängt zu werden; der Ehemann führt die Mundpflege nach Anleitung durch.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> feuchter Mund, Lippen, Intervall, Rolle des Ehemanns. <em>Messbar:</em> Mundstatus bei jeder Kontrolle, Intervall eingehalten ja/nein. <em>Attraktiv:</em> Wohlbefinden statt Zwang, der Ehemann bekommt eine Aufgabe. <em>Realistisch:</em> Mundpflege ist immer möglich. <em>Terminiert:</em> 2 Tage." },
        { id: "sz2b", text: "Innerhalb von 2 Tagen trinkt Frau Hoffmann mindestens 1200 ml täglich und isst drei vollständige Mahlzeiten, damit sie wieder zu Kräften kommt und der Ehemann sich keine Sorgen mehr machen muss. Trink- und Essmengen werden im Protokoll dokumentiert und täglich mit der Ärztin besprochen.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em> (und nicht angemessen).</strong> Messbar und terminiert – aber in der Sterbephase lässt das Hunger- und Durstgefühl nach, und Kräfte kommen nicht zurück. Das Ziel übernimmt den Irrtum des Ehemanns und widerspricht der Patientenverfügung." },
        { id: "sz2c", text: "Frau Hoffmann hat keinen trockenen Mund mehr und fühlt sich beim Essen nicht unter Druck gesetzt. Der Ehemann versteht, dass sie nicht essen muss, beteiligt sich an der Pflege, so gut er kann, und fühlt sich dabei vom Team unterstützt.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em> und nicht <em>terminiert</em>.</strong> „Nicht mehr trocken“, „versteht“, „so gut er kann“ – das lässt sich nicht prüfen, und es fehlt der Zeitpunkt. Das richtige Ziel benennt Intervall, Mundstatus und die konkrete Rolle des Ehemanns." }
      ]
    },
    {
      cluster: "existenziell", clusterName: "Angst, Abschied und Angehörige",
      diagnose: "Existenzielle Angst und unerledigter Abschied bei erschöpften Angehörigen",
      optionen: [
        { id: "sz3a", text: "Frau Hoffmann hat innerhalb von 3 Tagen weniger Angst vor der Nacht und schläft ruhiger. Der Besuch des Sohnes wird möglich gemacht, und der Ehemann wird entlastet, damit er die Zeit mit seiner Frau besser durchsteht und auch selbst zur Ruhe kommt. Das Team behält beide im Blick.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>messbar</em>.</strong> „Weniger Angst“, „ruhiger“, „entlastet“ sind Absichten, keine prüfbaren Kriterien. Das richtige Ziel benennt: eine benannte Sicherheit für die Nacht, ruhige Nächte in Zahlen, Besuch organisiert, Entlastungsgespräch geführt." },
        { id: "sz3b", text: "Innerhalb von 3 Tagen benennt Frau Hoffmann eine Maßnahme, die ihr nachts Sicherheit gibt, und berichtet in 2 von 3 Nächten ruhigeren Schlaf. Der Besuch des Sohnes ist mit Übernachtung organisiert; der Ehemann hat ein Entlastungsgespräch geführt und eine Nacht zu Hause geschlafen.", correct: true,
          feedback: "<strong>SMART!</strong> <em>Spezifisch:</em> Nachtsicherheit, Besuch, Entlastung. <em>Messbar:</em> benannt ja/nein, 2 von 3 Nächten, Gespräch geführt, eine Nacht zu Hause. <em>Attraktiv:</em> greift ihre eigenen Wünsche auf. <em>Realistisch:</em> alles pflegerisch und organisatorisch erreichbar. <em>Terminiert:</em> 3 Tage." },
        { id: "sz3c", text: "Innerhalb von 3 Tagen ist Frau Hoffmann frei von Angst und hat ihren bevorstehenden Tod angenommen. Der Ehemann hat die Situation akzeptiert, ist mit dem Abschied im Reinen und braucht keine weitere Unterstützung durch das Team, weil er in Ruhe annehmen kann, was kommt, und selbst Kraft gefunden hat.", correct: false,
          feedback: "<strong>Fast – aber nicht <em>realistisch</em>.</strong> Messbar klingt es, terminiert ist es – aber Angstfreiheit und Annahme des Todes lassen sich nicht in drei Tagen herstellen und sind keine Pflegeziele, die man abhaken kann. Sterbephasen folgen keinem Zeitplan." }
      ]
    }
  ],

  sechsW: [
    {
      cluster: "atmen", clusterName: "Dyspnoe / Atemnot-Attacken",
      ziel: "Höchstens 1 Attacke pro Nacht, abgeklungen in 15 Min., Dyspnoe-NRS ≤ 3",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson (nachts: Nachtwache, Ehemann nach Anleitung als Unterstützung)", optionen: ["Pflegefachperson (nachts: Nachtwache, Ehemann nach Anleitung als Unterstützung)", "Ehemann allein, damit die Nachtwache nicht gestört wird", "Physiotherapie bei der nächsten Atemtherapie-Einheit"] },
        { text: " reagiert " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "bei den ersten Anzeichen von Atemnot – und vorbeugend vor jedem Positionswechsel", optionen: ["bei den ersten Anzeichen von Atemnot – und vorbeugend vor jedem Positionswechsel", "erst wenn die Sättigung unter 85 % fällt", "bei der Morgenvisite, wenn die Patientin es anspricht"] },
        { text: " mit " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "Arzt informieren und die verordnete Bedarfsmedikation geben, Fenster öffnen oder Handventilator einsetzen, Oberkörper erhöhen und am Bett bleiben", optionen: ["Arzt informieren und die verordnete Bedarfsmedikation geben, Fenster öffnen oder Handventilator einsetzen, Oberkörper erhöhen und am Bett bleiben", "Sauerstoff hoch aufdrehen, flach lagern und abwarten, bis es von selbst besser wird", "beruhigend zureden, das Zimmer verlassen und nach 30 Minuten wieder nachsehen"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "bei jeder Attacke; Positionswechsel nur nach Vorabgabe der Bedarfsmedikation und in Ruhe", optionen: ["bei jeder Attacke; Positionswechsel nur nach Vorabgabe der Bedarfsmedikation und in Ruhe", "einmal täglich nach Lagerungsplan, unabhängig von der Atmung", "nur auf ausdrückliche Bitte der Patientin"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Handventilator, Lagerungskissen und der Dyspnoe-Skala zur Verlaufsdokumentation", optionen: ["mit Handventilator, Lagerungskissen und der Dyspnoe-Skala zur Verlaufsdokumentation", "mit Absaugung und Dauer-Monitoring der Sättigung", "ohne Hilfsmittel, nur mit Zuspruch"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ruhig präsent, langsames Atmen vorsprechen, die Patientin nicht allein lassen", optionen: ["ruhig präsent, langsames Atmen vorsprechen, die Patientin nicht allein lassen", "zügig und mit Nachdruck, damit sie mitarbeitet", "vom Flur aus beobachten, um sie nicht zu beunruhigen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson, nachts die Nachtwache – der Ehemann kann nach Anleitung Fenster und Ventilator übernehmen, aber die Einschätzung und die Medikation bleiben Fachaufgabe), <strong>Wann</strong> (bei den ersten Anzeichen und vorbeugend vor Positionswechseln – Atemnot wartet nicht auf die Visite; bei subjektiver Luftnot wird immer unverzüglich der Arzt informiert), <strong>Was</strong> (Bedarfsmedikation, Luftzug, Oberkörperhochlage, Präsenz – die Kombination, die nachts bereits gewirkt hat. Sauerstoff hoch aufdrehen hilft bei dieser Atemnot oft nicht, die Sättigung ist nicht das Maß; ein kühler Luftzug im Gesicht lindert nachweislich), <strong>Wie oft</strong> (bei jeder Attacke; Umlagern nur mit Vorabgabe und in Ruhe – die Patientin bestimmt die Position), <strong>Womit</strong> (Handventilator, Kissen, Dyspnoe-Skala – die Selbsteinschätzung macht Linderung messbar), <strong>Wie</strong> (ruhig präsent, langsames Atmen vorsprechen, nicht allein lassen – Angst und Atemnot verstärken sich gegenseitig; Präsenz ist hier eine Maßnahme, keine Nettigkeit). Ziel der Maßnahme: die Attacke verkürzen, die Angst davor nehmen und der Patientin Kontrolle zurückgeben."
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung und Mundgesundheit am Lebensende",
      ziel: "Mund bei jeder Kontrolle feucht, Mundpflege alle 2 Std., Essen nur nach Wunsch, Ehemann pflegt mit",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Pflegefachperson und – nach Anleitung – der Ehemann", optionen: ["Pflegefachperson und – nach Anleitung – der Ehemann", "Ehemann allein, ohne Anleitung", "Diätassistentin bei der wöchentlichen Visite"] },
        { text: " befeuchtet " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "mindestens alle 2 Stunden, nachts bei Wachsein", optionen: ["mindestens alle 2 Stunden, nachts bei Wachsein", "zu den drei Mahlzeiten", "einmal morgens bei der Körperpflege"] },
        { text: " den Mund " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "mit dem Wunschgetränk (Sprühflasche, getränkte Watteträger, gefrorene Fruchtstücke), pflegt die Lippen und bietet kleine Häppchen nur auf Wunsch an", optionen: ["mit dem Wunschgetränk (Sprühflasche, getränkte Watteträger, gefrorene Fruchtstücke), pflegt die Lippen und bietet kleine Häppchen nur auf Wunsch an", "und legt eine Magensonde zur Flüssigkeitsgabe", "und stellt dreimal täglich ein volles Tablett hin, das später wortlos abgeräumt wird"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "alle 2 Stunden Mundpflege, Häppchen ausschließlich nach Wunsch der Patientin", optionen: ["alle 2 Stunden Mundpflege, Häppchen ausschließlich nach Wunsch der Patientin", "einmal pro Schicht", "nur wenn die Patientin danach fragt"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "mit Sprühflasche, Lieblingsgetränk (z. B. kalter Apfelsaft oder Tee), Lippenpflege und dem Mundstatus-Bogen", optionen: ["mit Sprühflasche, Lieblingsgetränk (z. B. kalter Apfelsaft oder Tee), Lippenpflege und dem Mundstatus-Bogen", "mit Zitronen-Glycerin-Stäbchen", "mit 1500 ml Infusion über Nacht"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ohne zu drängen, gemeinsam mit dem Ehemann – so bekommt seine Sorge eine Aufgabe", optionen: ["ohne zu drängen, gemeinsam mit dem Ehemann – so bekommt seine Sorge eine Aufgabe", "bestimmt und notfalls gegen ihren Willen", "schnell zwischen zwei anderen Aufgaben"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Pflegefachperson und der angeleitete Ehemann – Angehörige brauchen am Lebensende eine Aufgabe, und Mundpflege ist eine, die hilft statt schadet), <strong>Wann</strong> (mindestens alle 2 Stunden, bei Mundatmung ggf. häufiger – Ziel ist ein dauerhaft feuchter Mund), <strong>Was</strong> (Wunschgetränk, gefrorene Fruchtstücke, Lippenpflege; Häppchen nur auf Wunsch – niemand wird zum Essen überredet. Eine Magensonde widerspricht der Patientenverfügung und würde die Sterbende belasten), <strong>Wie oft</strong> (alle 2 Stunden – die Häufigkeit macht den Unterschied, nicht die Menge), <strong>Womit</strong> (Sprühflasche und Lieblingsgeschmack – Mundpflege ist Geschmackserlebnis; Zitronen-Glycerin-Stäbchen trocknen die Schleimhaut aus und gelten als überholt), <strong>Wie</strong> (ohne zu drängen, gemeinsam – der Ehemann erlebt, dass er etwas Gutes tun kann, und der Konflikt ums Essen verliert seine Spannung). Ziel der Maßnahme: Wohlbefinden im Mund, Entlastung des Konflikts und ein sinnvoller Platz für den Ehemann."
    },
    {
      cluster: "existenziell", clusterName: "Angst, Abschied und Angehörige",
      ziel: "Nachtsicherheit benannt, 2 von 3 Nächten ruhiger, Besuch des Sohnes organisiert, Ehemann entlastet",
      teile: [
        { text: "Die " },
        { luecke: true, id: "w1", wFrage: "Wer?", correct: "Bezugspflegekraft (bei Bedarf mit Seelsorge und Sozialdienst)", optionen: ["Bezugspflegekraft (bei Bedarf mit Seelsorge und Sozialdienst)", "der Ehemann, weil er sie am besten kennt", "der Oberarzt bei der Visite"] },
        { text: " bietet " },
        { luecke: true, id: "w2", wFrage: "Wann?", correct: "täglich am späten Nachmittag und zusätzlich bei nächtlichem Wachsein", optionen: ["täglich am späten Nachmittag und zusätzlich bei nächtlichem Wachsein", "nur, wenn die Patientin weint", "einmalig beim Aufnahmegespräch"] },
        { text: " " },
        { luecke: true, id: "w3", wFrage: "Was?", correct: "ein Gespräch an, in dem Angst und die Frage 'Wie lange noch?' ehrlich aufgegriffen werden, vereinbart konkrete Nachtsicherheit (Licht, Tür angelehnt, Zusage regelmäßiger Blicke), organisiert den Besuch des Sohnes mit Übernachtung und führt ein Entlastungsgespräch mit dem Ehemann", optionen: ["ein Gespräch an, in dem Angst und die Frage 'Wie lange noch?' ehrlich aufgegriffen werden, vereinbart konkrete Nachtsicherheit (Licht, Tür angelehnt, Zusage regelmäßiger Blicke), organisiert den Besuch des Sohnes mit Übernachtung und führt ein Entlastungsgespräch mit dem Ehemann", "eine genaue Prognose an ('etwa zwei Wochen'), damit die Familie planen kann", "den Verweis an den Psychologen an und beendet das Gespräch, um die Patientin nicht aufzuwühlen"] },
        { text: " " },
        { luecke: true, id: "w4", wFrage: "Wie oft?", correct: "täglich; nachts nach Bedarf; das Entlastungsgespräch mit dem Ehemann einmal, dann nach Bedarf", optionen: ["täglich; nachts nach Bedarf; das Entlastungsgespräch mit dem Ehemann einmal, dann nach Bedarf", "einmal pro Woche", "nur auf ausdrücklichen Wunsch der Familie"] },
        { text: " " },
        { luecke: true, id: "w5", wFrage: "Womit?", correct: "im Zimmer, auf Wunsch mit Musik aus ihrem Chor-Repertoire, mit Angehörigenzimmer für den Sohn", optionen: ["im Zimmer, auf Wunsch mit Musik aus ihrem Chor-Repertoire, mit Angehörigenzimmer für den Sohn", "im Stationszimmer mit dem Aufklärungsformular", "mit dem Fernseher zur Ablenkung"] },
        { text: ", " },
        { luecke: true, id: "w6", wFrage: "Wie?", correct: "ehrlich und ohne Zeitprognose, zugewandt – Hoffnung weder nehmen noch vorspiegeln", optionen: ["ehrlich und ohne Zeitprognose, zugewandt – Hoffnung weder nehmen noch vorspiegeln", "mit der Zusicherung, dass noch viel Zeit bleibt", "nüchtern-sachlich und ohne auf Gefühle einzugehen"] },
        { text: "." }
      ],
      feedbackDetail: "<strong>Wer</strong> (Bezugspflegekraft – Kontinuität ist in der Sterbebegleitung die Grundlage von Vertrauen; Seelsorge und Sozialdienst ergänzen, ersetzen aber das Pflegegespräch nicht), <strong>Wann</strong> (täglich am Nachmittag und nachts bei Wachsein – die Angst kommt nachts, also muss auch nachts jemand da sein), <strong>Was</strong> (ehrliches Gespräch, konkrete Nachtsicherheit, Besuch organisieren, Entlastungsgespräch – vier Dinge, die zusammen die Diagnose adressieren. Eine Zeitprognose gibt niemand: Den Todeszeitpunkt kann auch erfahrenes Fachpersonal nicht vorhersagen; ehrlich ist zu sagen, dass man es nicht weiß), <strong>Wie oft</strong> (täglich, nachts nach Bedarf – Verlässlichkeit ist das Gegenmittel gegen Angst), <strong>Womit</strong> (im Zimmer, Musik aus dem Chor, Angehörigenzimmer – Biografie als Zugang, Abschied braucht Raum und Zeit), <strong>Wie</strong> (ehrlich, ohne Prognose, zugewandt – Hoffnung weder nehmen noch vorspiegeln; 'Es bleibt noch viel Zeit' wäre eine Lüge, die das Vertrauen zerstört). Ziel der Maßnahme: Angst durch Verlässlichkeit mindern, den Abschied ermöglichen und den Ehemann als Mitbetroffenen auffangen."
    }
  ],

  evaluation: [
    {
      cluster: "atmen", clusterName: "Dyspnoe / Atemnot-Attacken",
      ziel: "Höchstens 1 Attacke pro Nacht, abgeklungen in 15 Min., Dyspnoe-NRS ≤ 3, ruft frühzeitig",
      verlauf: "Tag 3: In zwei der drei Nächte keine Attacke. In der dritten Nacht Atemnot nach dem Transfer auf den Toilettenstuhl – nach Bedarfsmedikation und Handventilator nach 10 Minuten abgeklungen, Dyspnoe-NRS danach 3. Frau Hoffmann sagt: 'Der kleine Ventilator ist mein Freund geworden.' Vor Positionswechseln fragt sie inzwischen von sich aus nach der Bedarfsmedikation. Tagsüber bleibt sie bei jeder Anstrengung kurzatmig.",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Alle Kriterien sind erfüllt: höchstens eine Attacke pro Nacht (eine in drei Nächten), in 10 statt 15 Minuten abgeklungen, NRS 3, und sie ruft von sich aus. Dass sie tagsüber kurzatmig bleibt, war nie Teil des Ziels – Linderung, nicht Symptomfreiheit.", "Teilweise erreicht": "Zu streng. Prüfe die Kriterien einzeln: eine Attacke in drei Nächten, 10 Minuten, NRS 3, frühzeitiges Rufen – alles erreicht. Die Belastungsdyspnoe am Tag stand nicht im Ziel.", "Nicht erreicht": "Schau genauer hin: Zwei ruhige Nächte, die dritte Attacke in 10 Minuten beherrscht, die Patientin steuert selbst mit. Das ist ein vollständig erreichtes palliatives Ziel." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Kombination wirkt und die Patientin hat sie sich zu eigen gemacht. Jetzt im Pflegeplan festhalten – Nachtwache, Ventilator griffbereit, Vorabgabe vor Transfers – damit es bei jeder Schicht gleich läuft.", "Anpassen": "Die Maßnahme wirkt genau wie geplant. Anpassung wäre jetzt Aktionismus – stabilisieren und für alle Schichten sichern ist die Aufgabe.", "Beenden": "Atemnot wird im Verlauf eher zunehmen. Die Maßnahme zu beenden hieße, auf die nächste Attacke zu warten." }
        },
        begruendung: { correct: "bg1b",
          optionen: [
            { id: "bg1a", text: "Weil sie tagsüber noch kurzatmig ist, sollte der Sauerstoff dauerhaft auf 6 Liter erhöht werden." },
            { id: "bg1b", text: "Die Maßnahmen wirken und die Patientin nutzt sie selbst – in der Palliativsituation ist Linderung das Ziel, nicht Symptomfreiheit. Das Vorgehen wird für alle Schichten verbindlich." },
            { id: "bg1c", text: "Weil es nachts besser läuft, kann die Bedarfsmedikation jetzt abgesetzt werden." }
          ],
          feedback: { "bg1a": "Sauerstoff lindert Dyspnoe am Lebensende oft nicht, und die Dosis ist ärztliche Entscheidung. Belastungsdyspnoe bei Anstrengung ist bei dieser Erkrankung zu erwarten – das Ziel war die Nacht.", "bg1b": "Genau! Linderung erreicht, Kontrolle bei der Patientin, Vorgehen bekannt – jetzt geht es um Verlässlichkeit über alle Schichten.", "bg1c": "Die Bedarfsmedikation ist der Grund, warum es besser läuft. Absetzen ist weder pflegerische Entscheidung noch sinnvoll." }
        }
      }
    },
    {
      cluster: "essen-trinken", clusterName: "Ernährung und Mundgesundheit am Lebensende",
      ziel: "Mund bei jeder Kontrolle feucht, Mundpflege alle 2 Std., Essen nur nach Wunsch, Ehemann pflegt mit",
      verlauf: "Tag 2: Die Mundpflege erfolgt tagsüber alle 2 Stunden – Herr Hoffmann übernimmt sie nach Anleitung selbst, mit Apfelsaft aus der Sprühflasche und gefrorenen Melonenstücken. Zunge weniger belegt, Lippen geschmeidig; bei 5 von 6 Kontrollen ist die Schleimhaut feucht, einmal morgens nach der Nacht trocken. Frau Hoffmann isst zwei Löffel Vanillepudding und sagt: 'Schmeckt wie früher.' Herr Hoffmann drängt nicht mehr, fragt aber die Pflegefachperson: 'Reicht das denn wirklich?' Nach dem abendlichen Laxans hatte sie Stuhlgang.",
      fragen: {
        zielErreicht: { correct: "Teilweise erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Fast: Mundstatus 5 von 6 statt 'bei jeder Kontrolle', und nachts klafft eine Lücke. Der Ehemann pflegt mit, aber seine Frage zeigt, dass die Unsicherheit bleibt. Prüfe jedes Kriterium.", "Teilweise erreicht": "Richtig! Tagsüber läuft es, der Ehemann hat seine Aufgabe, der Konflikt ums Essen ist entschärft – aber nachts bleibt der Mund trocken, und 'Reicht das wirklich?' zeigt, dass die Aufklärung noch nicht angekommen ist.", "Nicht erreicht": "Zu streng: Schleimhaut bei 5 von 6 Kontrollen feucht, Lippen geschmeidig, der Ehemann drängt nicht mehr und pflegt mit – das ist weitgehend erreicht." }
        },
        massnahme: { correct: "Anpassen", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Das Grundkonzept stimmt, aber zwei Lücken sind konkret benannt: die Nacht und die Unsicherheit des Ehemanns. Einfach weitermachen schließt sie nicht.", "Anpassen": "Richtig! Nachtwache in die Mundpflege einbinden (bei jedem Blick ins Zimmer befeuchten), und das Gespräch über Hunger und Durst am Lebensende mit Herrn Hoffmann wiederholen – einmal gesagt ist nicht verstanden.", "Beenden": "Mundpflege ist am Lebensende eine Daueraufgabe und wird eher häufiger als seltener nötig." }
        },
        begruendung: { correct: "bg2b",
          optionen: [
            { id: "bg2a", text: "Da sie jetzt wieder isst, sollte die Trinkmenge auf 1000 ml gesteigert und die Kalorienzufuhr protokolliert werden." },
            { id: "bg2b", text: "Die Mundpflege wirkt und gibt dem Ehemann eine Rolle. Die Lücke liegt in der Nacht und in seiner Unsicherheit – Nachtwache einbinden, Aufklärung wiederholen." },
            { id: "bg2c", text: "Der Ehemann versteht es offenbar nicht; die Mundpflege sollte wieder vollständig von der Pflege übernommen werden." }
          ],
          feedback: { "bg2a": "Zwei Löffel Pudding sind ein Geschmackserlebnis, kein Ernährungsumschwung. Mengenziele und Kalorienprotokolle widersprechen dem palliativen Ziel und würden den Druck zurückbringen.", "bg2b": "Genau! Was wirkt, bleibt; was fehlt, wird gezielt ergänzt. Die Frage des Ehemanns ist ein Gesprächsanlass, kein Scheitern.", "bg2c": "Ihm die Aufgabe wieder wegzunehmen wäre die schlechteste Antwort auf seine Unsicherheit. Er braucht Bestätigung und Wiederholung, nicht Entmündigung." }
        }
      }
    },
    {
      cluster: "existenziell", clusterName: "Angst, Abschied und Angehörige",
      ziel: "Nachtsicherheit benannt, 2 von 3 Nächten ruhiger, Besuch des Sohnes organisiert, Ehemann entlastet",
      verlauf: "Tag 3: Frau Hoffmann hat benannt, was ihr nachts hilft: Tür angelehnt, Flurlicht an, die Zusage, dass stündlich jemand hereinsieht. Zwei der drei Nächte beschreibt sie als 'ruhiger'. Der Sohn kommt am Freitag und übernachtet im Angehörigenzimmer; sie hat gebeten, dass die Seelsorgerin am Samstag kommt, 'wenn er da ist'. Herr Hoffmann hat nach dem Gespräch mit dem Sozialdienst eine Nacht zu Hause geschlafen und kam morgens 'wie ein anderer Mensch'. Auf 'Wie lange noch?' hat die Bezugspflegekraft gesagt, dass es niemand wisse – Frau Hoffmann: 'Danke, dass Sie mir nichts vormachen.'",
      fragen: {
        zielErreicht: { correct: "Vollständig erreicht", optionen: ["Vollständig erreicht", "Teilweise erreicht", "Nicht erreicht"],
          feedback: { "Vollständig erreicht": "Richtig! Nachtsicherheit benannt, 2 von 3 Nächten ruhiger, Besuch mit Übernachtung organisiert, Entlastungsgespräch geführt und eine Nacht zu Hause – jedes Kriterium ist erfüllt. Dass die Angst nicht weg ist, war nie das Ziel.", "Teilweise erreicht": "Zu vorsichtig. Geh die Kriterien durch: alle vier sind erfüllt. 'Angstfrei' stand bewusst nicht im Ziel – das wäre unrealistisch gewesen.", "Nicht erreicht": "Genauer hinsehen: Sie benennt, was hilft, schläft ruhiger, der Sohn kommt, der Ehemann hat geschlafen. Das ist Sterbebegleitung, die funktioniert." }
        },
        massnahme: { correct: "Beibehalten", optionen: ["Beibehalten", "Anpassen", "Beenden"],
          feedback: { "Beibehalten": "Richtig! Die Verlässlichkeit ist das Wirksame. Tägliches Gespräch, Nachtsicherheit, Präsenz – bleibt bis zuletzt. Der Besuch des Sohnes und die Seelsorge am Samstag sind schon eingeplant.", "Anpassen": "Es gibt nichts zu korrigieren – die Struktur trägt. Änderungen jetzt würden die Verlässlichkeit stören, die gerade erst Vertrauen geschaffen hat.", "Beenden": "Sterbebegleitung endet nicht, wenn es besser läuft – sie endet mit dem Tod, und auch danach gibt es Aufgaben gegenüber den Angehörigen." }
        },
        begruendung: { correct: "bg3b",
          optionen: [
            { id: "bg3a", text: "Da es ihr besser geht, können die täglichen Gespräche auf einmal pro Woche reduziert werden." },
            { id: "bg3b", text: "Ehrlichkeit und Verlässlichkeit haben Vertrauen geschaffen. Die Struktur bleibt bis zuletzt; Besuch und Seelsorge sind der nächste Schritt." },
            { id: "bg3c", text: "Der Ehemann sollte ab jetzt jede Nacht zu Hause schlafen, damit er Kraft für die Zeit danach hat." }
          ],
          feedback: { "bg3a": "Gerade weil es besser läuft, darf die Verlässlichkeit nicht wegfallen. Die Angst kommt nachts zurück, wenn niemand mehr fragt.", "bg3b": "Genau! 'Danke, dass Sie mir nichts vormachen' ist der Beleg: Die Beziehung trägt. Jetzt wird sie gehalten, nicht umgebaut.", "bg3c": "Wo der Ehemann schläft, entscheidet er. Entlastung anbieten ja – vorschreiben nein. Für viele Angehörige ist das Dabeisein am Ende wichtiger als Schlaf." }
        }
      }
    }
  ],
};

window.FAELLE = [fall1, fall2, fall3, fall4, fall5, fall6, fall7, fall8, fall9, fall10, fall11, fall12];

/* Eigene Lerntexte, D&D 2024. Erste Option ist die interne Musterlösung; Darstellung mischt die Reihenfolge. */
(function(root){
const chapters=[
  {
    "title": "Grundlagen von D&D",
    "lessons": [
      {
        "title": "Gemeinsam erzählen",
        "theory": "D&D ist ein gemeinsames Erzählspiel. Die Spielleitung beschreibt die Umgebung und spielt die Nichtspielerfiguren (NPCs). Du entscheidest, was deine Figur versucht. Die Regeln und Würfel helfen, ungewisse Ergebnisse zu bestimmen. Niemand muss eine Rolle mit verstellter Stimme spielen.",
        "example": "Eine Wache versperrt den Weg. Du beschreibst, dass du ihr einen Brief zeigst; die Spielleitung entscheidet, wie sie reagiert.",
        "questions": [
          {
            "prompt": "Wer beschreibt die Welt?",
            "options": [
              "Spielleitung",
              "Immer der Würfel",
              "Nur der Kämpfer"
            ],
            "id": "c01-l1-q1",
            "practice": false
          },
          {
            "prompt": "Wer entscheidet über die Absicht deiner Figur?",
            "options": [
              "Du",
              "Die Würfel",
              "Ein zufälliger NPC"
            ],
            "id": "c01-l1-q2",
            "practice": false
          },
          {
            "prompt": "Was bedeutet NPC?",
            "options": [
              "Nichtspielerfigur",
              "Neuer Spielercharakter",
              "Eine Schadensart"
            ],
            "id": "c01-l1-q3",
            "practice": false
          },
          {
            "prompt": "Muss jede Handlung gewürfelt werden?",
            "options": [
              "Nein",
              "Ja",
              "Nur in Städten"
            ],
            "id": "c01-l1-q4",
            "practice": false
          },
          {
            "prompt": "Die Gruppe erreicht eine offene, sichere Tür. Was tust du zuerst?",
            "options": [
              "Beschreiben, dass du hindurchgehst",
              "Automatisch Initiative würfeln",
              "Einen Zauberplatz abziehen"
            ],
            "id": "c01-l1-q5",
            "practice": true
          }
        ],
        "id": "c01-l1"
      },
      {
        "title": "Der Spielablauf",
        "theory": "Die Spielleitung schildert eine Lage, die Gruppe äußert Absichten, dann folgen bei Bedarf Regeln oder Würfel. Das Ergebnis verändert die Situation. Im Kampf gelten zusätzliche Regeln für Züge; außerhalb des Kampfes muss nicht jeder nacheinander handeln.",
        "example": "Beim Erkunden eines Tempels sucht eine Figur nach Fallen, eine andere betrachtet ein Wandbild.",
        "questions": [
          {
            "prompt": "Was kommt vor einem Würfelwurf?",
            "options": [
              "Eine erklärte Absicht",
              "Die Schadensberechnung",
              "Ein Stufenaufstieg"
            ],
            "id": "c01-l2-q1",
            "practice": false
          },
          {
            "prompt": "Wer legt den SG einer ungewissen Probe fest?",
            "options": [
              "Spielleitung bzw. Regel",
              "Der höchste Spielerwurf",
              "Der Würfelbeutel"
            ],
            "id": "c01-l2-q2",
            "practice": false
          },
          {
            "prompt": "Was geschieht nach einer Probe?",
            "options": [
              "Das Ergebnis wird in der Geschichte umgesetzt",
              "Die Szene beginnt zwingend neu",
              "Alle erhalten einen Zauberplatz"
            ],
            "id": "c01-l2-q3",
            "practice": false
          },
          {
            "prompt": "Was ist ein Abenteuer?",
            "options": [
              "Eine zusammenhängende Spielaufgabe",
              "Ein Attribut",
              "Ein Würfeltyp"
            ],
            "id": "c01-l2-q4",
            "practice": false
          },
          {
            "prompt": "Eine erfolglose Suche lässt die Gruppe Zeit verlieren. Wie geht es weiter?",
            "options": [
              "Die neue Lage gemeinsam erkunden",
              "Die Probe zwingend wiederholen",
              "Den Charakter löschen"
            ],
            "id": "c01-l2-q5",
            "practice": true
          }
        ],
        "id": "c01-l2"
      },
      {
        "title": "Würfelkunde – W4 bis W100",
        "theory": "In D&D steht W für Würfel (englisch d für die). Die Zahl danach bezeichnet die Anzahl möglicher Ergebnisse: Ein W8 liefert 1 bis 8. Die Zahl davor sagt, wie viele Würfel du wirfst. 2W6 + 3 bedeutet zwei unabhängige W6 addieren und 3 hinzurechnen. Ein Standardset enthält meist sieben physische Würfel: W4, W6, W8, W10, W12, W20 und einen zweiten W10 mit Zehnerzahlen für den W100. Nicht jeder Wurf nutzt den W20: Schaden, Heilung und Trefferwürfel hängen von der jeweiligen Regel ab. Für Vorteil/Nachteil bei einem W20-Test wirfst du zwei W20 und verwendest den höheren/niedrigeren. W2 oder W3 sind keine üblichen Standardwürfel; falls eine Regel sie verlangt, kann man einen W6 in zwei bzw. drei gleich große Ergebnisgruppen aufteilen. Ein echter W100 ist optional.",
        "example": "Ein Angriff mit 1W20 + 5 ergibt bei einer 13 insgesamt 18. Trifft der Angriff und beträgt der Schaden 2W6 + 3, ergeben die Würfe 4 und 2 zusammen 9 Schaden. Beim W100 ergeben Zehner 40 und Einer 7 den Wert 47; 00 und 0 ergeben 100.",
        "dice": [
          [
            "W4 / d4",
            "1–4",
            "Vierseitig (Pyramide)",
            "z. B. Dolchschaden oder Segnen (Bless)."
          ],
          [
            "W6 / d6",
            "1–6",
            "Sechsseitig (Würfel)",
            "z. B. Kurzschwert oder Hinterhältiger Angriff."
          ],
          [
            "W8 / d8",
            "1–8",
            "Achtseitig (zwei Pyramiden)",
            "z. B. Langschwert einhändig oder viele Trefferwürfel."
          ],
          [
            "W10 / d10",
            "1–10",
            "Zehnseitig (Kreisel)",
            "z. B. Feuerpfeil (Fire Bolt) oder Gleven-Schaden. Eine 0 zählt beim Einzelwurf als 10."
          ],
          [
            "W12 / d12",
            "1–12",
            "Zwölfseitig",
            "z. B. Großaxt oder Trefferwürfel des Barbaren."
          ],
          [
            "W20 / d20",
            "1–20",
            "Zwanzigseitig",
            "Attributsproben, Rettungswürfe, Angriffe und Initiative."
          ],
          [
            "W100 / d100",
            "1–100",
            "Prozentwurf, meist zwei W10",
            "Zufallstabellen oder prozentuale Chancen. Zehnerwürfel 00–90 und Einerwürfel 0–9; 00 + 0 bedeutet 100."
          ]
        ],
        "questions": [
          {
            "prompt": "Welcher Würfel wird normalerweise für einen Angriffswurf verwendet?",
            "options": [
              "W20",
              "W12",
              "W100"
            ],
            "id": "c01-l6-q1",
            "practice": false
          },
          {
            "prompt": "Was bedeutet 2W6 + 3?",
            "options": [
              "Zwei W6 werfen, addieren und 3 hinzurechnen",
              "Einen W6 werfen und das Ergebnis verdoppeln",
              "Drei W6 werfen und 2 addieren"
            ],
            "id": "c01-l6-q2",
            "practice": false
          },
          {
            "prompt": "Welche Zahl bedeutet 00 auf dem Zehnerwürfel zusammen mit 0 auf dem Einerwürfel beim W100?",
            "options": [
              "100",
              "0",
              "10"
            ],
            "id": "c01-l6-q3",
            "practice": false
          },
          {
            "prompt": "Wie liest du die 0 eines einzelnen W10 bei einem gewöhnlichen W10-Wurf?",
            "options": [
              "10",
              "0",
              "100"
            ],
            "id": "c01-l6-q4",
            "practice": false
          },
          {
            "prompt": "Du würfelst 2W8 + 2. Die Würfel zeigen 3 und 7. Wie hoch ist das Ergebnis?",
            "options": [
              "12",
              "10",
              "16"
            ],
            "id": "c01-l6-q5",
            "practice": true
          }
        ],
        "id": "c01-l6"
      },
      {
        "title": "Gruppe und Rollen",
        "theory": "Eine Gruppe profitiert von unterschiedlichen Stärken, aber feste Rollen sind kein Zwang. Kämpfen, Unterstützen, Erkunden und Verhandeln können sich überschneiden. Rücksicht und gemeinsame Entscheidungen sind wichtiger als eine perfekte Kombination.",
        "example": "Ein Druide entdeckt Spuren, eine Bardin spricht mit Einheimischen, ein Kämpfer sichert den Rückweg.",
        "questions": [
          {
            "prompt": "Was ist eine typische Unterstützungsaufgabe?",
            "options": [
              "Verbündete stärken",
              "Alle Gespräche verbieten",
              "Jeden Schatz allein behalten"
            ],
            "id": "c01-l3-q1",
            "practice": false
          },
          {
            "prompt": "Braucht jede Gruppe zwingend einen Kleriker?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei drei Spielern"
            ],
            "id": "c01-l3-q2",
            "practice": false
          },
          {
            "prompt": "Was hilft bei verschiedenen Plänen?",
            "options": [
              "Kurz gemeinsam absprechen",
              "Andere übergehen",
              "Immer würfeln lassen"
            ],
            "id": "c01-l3-q3",
            "practice": false
          },
          {
            "prompt": "Was ist eine Stärke bei Erkundung?",
            "options": [
              "Aufmerksam nach Hinweisen suchen",
              "Zauberplätze löschen",
              "Initiative ignorieren"
            ],
            "id": "c01-l3-q4",
            "practice": false
          },
          {
            "prompt": "Zwei Figuren wollen dieselbe Aufgabe lösen. Was ist sinnvoll?",
            "options": [
              "Absprechen, wer führt und wer hilft",
              "Beide anderen ausschließen",
              "Automatisch gegeneinander kämpfen"
            ],
            "id": "c01-l3-q5",
            "practice": true
          }
        ],
        "id": "c01-l3"
      },
      {
        "title": "Regeln und Hausregeln",
        "theory": "Wir lernen hauptsächlich die Ausgabe 2024. Ältere Optionen von 2014 können nach Absprache nutzbar sein; ihre Klassentexte und Sonderregeln können abweichen. Hausregeln sind vereinbarte Abweichungen. Bei Unklarheit zählt die Entscheidung der Spielleitung für die Runde.",
        "example": "Ein älterer Paladin bekommt seine Magie zu einem anderen Zeitpunkt als ein Paladin von 2024.",
        "questions": [
          {
            "prompt": "Welche Ausgabe ist Grundlage dieses Kurses?",
            "options": [
              "2024",
              "Ausschließlich 2014",
              "Eine eigene neue Edition"
            ],
            "id": "c01-l4-q1",
            "practice": false
          },
          {
            "prompt": "Was ist eine Hausregel?",
            "options": [
              "Eine vereinbarte Regelabweichung",
              "Eine Würfelseite",
              "Ein offizielles Attribut"
            ],
            "id": "c01-l4-q2",
            "practice": false
          },
          {
            "prompt": "Was prüfst du bei Legacy-Inhalten?",
            "options": [
              "Ausgabe und Freigabe",
              "Nur das Bild",
              "Nur den Namen"
            ],
            "id": "c01-l4-q3",
            "practice": false
          },
          {
            "prompt": "Wer klärt widersprüchliche Regeln am Tisch?",
            "options": [
              "Spielleitung mit der Gruppe",
              "Ein zufälliger Würfel",
              "Immer der lauteste Spieler"
            ],
            "id": "c01-l4-q4",
            "practice": false
          },
          {
            "prompt": "Ein Klassenmerkmal widerspricht deiner Lernkarte. Was ist sinnvoll?",
            "options": [
              "Den passenden Originaltext und die Ausgabe prüfen",
              "Beide Effekte immer addieren",
              "Den Text ignorieren"
            ],
            "id": "c01-l4-q5",
            "practice": true
          }
        ],
        "id": "c01-l4"
      },
      {
        "title": "Spielvereinbarungen",
        "theory": "Eine Session Zero dient dazu, Erwartungen, Ton, Grenzen, Regeln und Terminplanung zu besprechen. Spieler dürfen Fragen stellen oder eine Pause wünschen. Spielerwissen und Figurenwissen werden getrennt; die Gruppe soll gemeinsam Spaß haben.",
        "example": "Eine Spielerin möchte keine detaillierten Horrorszenen. Die Gruppe vereinbart eine weniger drastische Darstellung.",
        "questions": [
          {
            "prompt": "Wozu dient eine Session Zero?",
            "options": [
              "Gemeinsame Erwartungen klären",
              "Automatisch Stufe 2 erreichen",
              "Alle Gegner auswählen"
            ],
            "id": "c01-l5-q1",
            "practice": false
          },
          {
            "prompt": "Was bedeutet Figurenwissen?",
            "options": [
              "Was die Figur plausibel weiß",
              "Alles, was der Spieler gelesen hat",
              "Alle Monsterwerte"
            ],
            "id": "c01-l5-q2",
            "practice": false
          },
          {
            "prompt": "Darf man bei Unwohlsein um eine Pause bitten?",
            "options": [
              "Ja",
              "Nein",
              "Nur bei einer langen Rast"
            ],
            "id": "c01-l5-q3",
            "practice": false
          },
          {
            "prompt": "Was hilft neuen Mitspielern?",
            "options": [
              "Geduld und kurze Erklärungen",
              "Spott bei Fehlern",
              "Alle Entscheidungen übernehmen"
            ],
            "id": "c01-l5-q4",
            "practice": false
          },
          {
            "prompt": "Du kennst als Spieler das Rätsel aus einem Buch, deine Figur nicht. Was tust du?",
            "options": [
              "Figurenwissen beachten und Rücksprache halten",
              "Die Lösung als sicheres Figurenwissen ausgeben",
              "Den Spielleiter übergehen"
            ],
            "id": "c01-l5-q5",
            "practice": true
          }
        ],
        "id": "c01-l5"
      }
    ],
    "id": "c01"
  },
  {
    "title": "Würfel und Würfelproben",
    "lessons": [
      {
        "title": "Würfel lesen",
        "theory": "W4, W6, W8, W10, W12 und W20 bezeichnen die Seitenzahl. W100 liefert Werte von 1 bis 100; physisch geht das oft mit zwei W10 als Zehner und Einer. 2W6 bedeutet zwei unabhängige Würfe addieren.",
        "example": "Bei 2W6 fallen 2 und 5, also 7.",
        "questions": [
          {
            "prompt": "Wie viele Seiten hat ein W12?",
            "options": [
              "12",
              "10",
              "20"
            ],
            "id": "c02-l1-q1",
            "practice": false
          },
          {
            "prompt": "Was bedeutet 3W4?",
            "options": [
              "Drei vierseitige Würfe addieren",
              "Ein Würfel mit zwölf Seiten",
              "Vier dreiseitige Würfel"
            ],
            "id": "c02-l1-q2",
            "practice": false
          },
          {
            "prompt": "Kleinster Wert von 2W8?",
            "options": [
              "2",
              "0",
              "8"
            ],
            "id": "c02-l1-q3",
            "practice": false
          },
          {
            "prompt": "Größter Wert von 1W20?",
            "options": [
              "20",
              "19",
              "100"
            ],
            "id": "c02-l1-q4",
            "practice": false
          },
          {
            "prompt": "Bei 3W6 fallen 2, 4 und 6. Summe?",
            "options": [
              "12",
              "6",
              "18"
            ],
            "id": "c02-l1-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c02-l1"
      },
      {
        "title": "Würfelformeln",
        "theory": "Ein fester Bonus wird nach den Würfeln addiert oder abgezogen. Er ist selbst kein Würfel. Die mögliche Spanne ergibt sich aus den kleinsten und größten Augenzahlen samt Bonus.",
        "example": "1W8+3 reicht von 4 bis 11.",
        "questions": [
          {
            "prompt": "Was ist der feste Bonus in 2W6+4?",
            "options": [
              "4",
              "2",
              "6"
            ],
            "id": "c02-l2-q1",
            "practice": false
          },
          {
            "prompt": "Minimum von 2W6+3?",
            "options": [
              "5",
              "3",
              "9"
            ],
            "id": "c02-l2-q2",
            "practice": false
          },
          {
            "prompt": "Maximum von 1W10−2?",
            "options": [
              "8",
              "12",
              "10"
            ],
            "id": "c02-l2-q3",
            "practice": false
          },
          {
            "prompt": "Was bedeutet 1W4+1W6?",
            "options": [
              "Beide Würfelwerte addieren",
              "Nur den größeren wählen",
              "Einen W10 werfen"
            ],
            "id": "c02-l2-q4",
            "practice": false
          },
          {
            "prompt": "W8 zeigt 6, W4 zeigt 2, Bonus −1. Ergebnis?",
            "options": [
              "7",
              "9",
              "8"
            ],
            "id": "c02-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c02-l2"
      },
      {
        "title": "W20-Proben und SG",
        "theory": "Bei einer Attributsprobe addierst du zum W20 den passenden Modifikator und gegebenenfalls Übung. Erreichst du den Schwierigkeitsgrad (SG/DC), gelingt die Probe. Natürliche 1 und 20 sind bei gewöhnlichen Proben keine automatischen Ergebnisse.",
        "example": "Bei SG 15 genügen W20=12 und Bonus +3.",
        "questions": [
          {
            "prompt": "Was heißt SG?",
            "options": [
              "Schwierigkeitsgrad",
              "Schadensgröße",
              "Speziesgruppe"
            ],
            "id": "c02-l3-q1",
            "practice": false
          },
          {
            "prompt": "Reicht Gleichstand mit dem SG?",
            "options": [
              "Ja",
              "Nein",
              "Nur mit einer 20"
            ],
            "id": "c02-l3-q2",
            "practice": false
          },
          {
            "prompt": "W20=7, Bonus +2, SG 10. Ergebnis?",
            "options": [
              "Fehlschlag",
              "Erfolg",
              "Kritisch"
            ],
            "id": "c02-l3-q3",
            "practice": false
          },
          {
            "prompt": "Ist eine natürliche 20 bei einer normalen Probe immer erfolgreich?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei SG 30"
            ],
            "id": "c02-l3-q4",
            "practice": false
          },
          {
            "prompt": "Du würfelst 14 mit Bonus −1 gegen SG 13. Ergebnis?",
            "options": [
              "Erfolg mit 13",
              "Fehlschlag mit 13",
              "Erfolg mit 15"
            ],
            "id": "c02-l3-q5",
            "practice": true
          }
        ],
        "id": "c02-l3"
      },
      {
        "title": "Vorteil und Nachteil",
        "theory": "Bei Vorteil nutzt du den höheren von zwei W20, bei Nachteil den niedrigeren. Treffen beide Arten zusammen, gilt ein normaler Wurf. Mehrere Quellen derselben Art führen nicht zu weiteren Würfeln.",
        "example": "Die Würfel zeigen 6 und 17. Vorteil nutzt 17, Nachteil 6.",
        "questions": [
          {
            "prompt": "Vorteil bei 4 und 12?",
            "options": [
              "12",
              "4",
              "16"
            ],
            "id": "c02-l4-q1",
            "practice": false
          },
          {
            "prompt": "Nachteil bei 9 und 15?",
            "options": [
              "9",
              "15",
              "24"
            ],
            "id": "c02-l4-q2",
            "practice": false
          },
          {
            "prompt": "Zwei Vorteile ohne Nachteil ergeben wie viele W20?",
            "options": [
              "2",
              "3",
              "4"
            ],
            "id": "c02-l4-q3",
            "practice": false
          },
          {
            "prompt": "Vorteil und Nachteil gleichzeitig?",
            "options": [
              "Ein normaler W20",
              "Drei W20",
              "Immer Vorteil"
            ],
            "id": "c02-l4-q4",
            "practice": false
          },
          {
            "prompt": "Mit Nachteil fallen 16 und 8; Bonus +4, SG 12. Ergebnis?",
            "options": [
              "Erfolg mit 12",
              "Erfolg mit 20",
              "Fehlschlag mit 8"
            ],
            "id": "c02-l4-q5",
            "practice": true
          }
        ],
        "id": "c02-l4"
      },
      {
        "title": "Angriffe und Rettungswürfe unterscheiden",
        "theory": "Angriffe vergleichen ihren Gesamtwert mit der Rüstungsklasse (RK). Rettungswürfe widerstehen einer Gefahr und verwenden den SG des Effekts. Natürliche 1 und 20 haben bei Angriffen Sonderregeln, bei üblichen Rettungswürfen nicht.",
        "example": "Eine Feuerfalle verlangt GE-Rettungswurf, ein Pfeilschuss ist ein Angriff gegen RK.",
        "questions": [
          {
            "prompt": "Womit wird ein Angriff verglichen?",
            "options": [
              "RK",
              "Maximalen TP",
              "Gold"
            ],
            "id": "c02-l5-q1",
            "practice": false
          },
          {
            "prompt": "Wer würfelt bei einem Rettungswurf normalerweise?",
            "options": [
              "Betroffene Figur",
              "Immer der Angreifer",
              "Niemand"
            ],
            "id": "c02-l5-q2",
            "practice": false
          },
          {
            "prompt": "Was ist eine natürliche 1 beim Angriff?",
            "options": [
              "Automatischer Fehlschlag",
              "Automatischer Treffer",
              "Doppelter Schaden"
            ],
            "id": "c02-l5-q3",
            "practice": false
          },
          {
            "prompt": "Was ist eine natürliche 20 beim Angriff?",
            "options": [
              "Kritischer Treffer",
              "Nur ein Bonus von 20",
              "Automatischer Fehlschlag"
            ],
            "id": "c02-l5-q4",
            "practice": false
          },
          {
            "prompt": "Eine Falle verlangt KON SG 12. Du würfelst 9+3. Ergebnis?",
            "options": [
              "Rettungswurf gelingt",
              "Angriff verfehlt",
              "Kritischer Treffer"
            ],
            "id": "c02-l5-q5",
            "practice": true
          }
        ],
        "id": "c02-l5"
      }
    ],
    "id": "c02"
  },
  {
    "title": "Charaktere verstehen",
    "lessons": [
      {
        "title": "Charakterkonzept",
        "theory": "Ein Konzept verbindet Motivation, Persönlichkeit und eine ungefähre Spielweise. Klasse und Spezies helfen, es mechanisch umzusetzen. Du kannst einen Charaktertest als Ideenhilfe nutzen, ohne an sein Ergebnis gebunden zu sein.",
        "example": "Eine neugierige Waldreisende könnte Waldläuferin, Druidin oder Schurkin sein.",
        "questions": [
          {
            "prompt": "Womit beginnt ein Konzept sinnvollerweise?",
            "options": [
              "Mit einer Idee zur Figur",
              "Mit einem Pflichtschaden",
              "Mit einem PDF-Import"
            ],
            "id": "c03-l1-q1",
            "practice": false
          },
          {
            "prompt": "Ist ein Charaktertestergebnis verbindlich?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Magiern"
            ],
            "id": "c03-l1-q2",
            "practice": false
          },
          {
            "prompt": "Was ist eine Motivation?",
            "options": [
              "Ein Grund für das Handeln",
              "Ein Rettungswurf",
              "Ein Waffenmerkmal"
            ],
            "id": "c03-l1-q3",
            "practice": false
          },
          {
            "prompt": "Was sollte zur Kampagne passen?",
            "options": [
              "Das Konzept der Figur",
              "Nur die Würfelfarbe",
              "Nur die Schriftgröße"
            ],
            "id": "c03-l1-q4",
            "practice": false
          },
          {
            "prompt": "Du magst Natur und Zauberei. Wie nutzt du den Charaktertest?",
            "options": [
              "Vorschläge prüfen und frei entscheiden",
              "Den ersten Treffer zwingend wählen",
              "Alle Klassen gleichzeitig wählen"
            ],
            "id": "c03-l1-q5",
            "practice": true
          }
        ],
        "id": "c03-l1"
      },
      {
        "title": "Spezies",
        "theory": "Die Spezies beschreibt Herkunft und angeborene Merkmale, etwa Bewegung oder besondere Sinne. In 2024 kommen die normalen Erhöhungen der Startattribute aus dem Hintergrund, nicht der Spezies. Ältere Spezies können anders aufgebaut sein.",
        "example": "Eine Elfe mit Dunkelsicht kann in passenden Lichtverhältnissen besser sehen.",
        "questions": [
          {
            "prompt": "Was kann eine Spezies liefern?",
            "options": [
              "Dunkelsicht",
              "Immer alle Zauber",
              "Eine automatische Unterklasse"
            ],
            "id": "c03-l2-q1",
            "practice": false
          },
          {
            "prompt": "Woher kommen reguläre Start-Attributserhöhungen 2024?",
            "options": [
              "Hintergrund",
              "Immer Spezies",
              "Rüstung"
            ],
            "id": "c03-l2-q2",
            "practice": false
          },
          {
            "prompt": "Ist Spezies dasselbe wie Klasse?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Elfen"
            ],
            "id": "c03-l2-q3",
            "practice": false
          },
          {
            "prompt": "Was prüfst du bei einer alten Spezies?",
            "options": [
              "Merkmale und Kompatibilität",
              "Nur die Farbe",
              "Nur die TP"
            ],
            "id": "c03-l2-q4",
            "practice": false
          },
          {
            "prompt": "Eine Spezies hat 35 ft. Geschwindigkeit. Wo ist das relevant?",
            "options": [
              "Bei der Bewegung",
              "Bei der Höhe des Zauber-SG direkt",
              "Bei der Goldmenge"
            ],
            "id": "c03-l2-q5",
            "practice": true
          }
        ],
        "id": "c03-l2"
      },
      {
        "title": "Klassen",
        "theory": "Die Klasse definiert Kernfähigkeiten, Trefferwürfel, Übungen und mögliche Magie. Klassenstufen schalten weitere Fähigkeiten frei. Die Spielleitung bestimmt den Stufenaufstieg nach Meilensteinen oder XP.",
        "example": "Ein Kämpfer hat einen anderen Trefferwürfel und andere Fähigkeiten als ein Magier.",
        "questions": [
          {
            "prompt": "Was gehört zu einer Klasse?",
            "options": [
              "Klassenmerkmale",
              "Nur Haarfarbe",
              "Nur Heimatstadt"
            ],
            "id": "c03-l3-q1",
            "practice": false
          },
          {
            "prompt": "Was ist eine Klassenstufe?",
            "options": [
              "Fortschritt in einer Klasse",
              "Anzahl der Spieler",
              "Waffengewicht"
            ],
            "id": "c03-l3-q2",
            "practice": false
          },
          {
            "prompt": "Was ist XP?",
            "options": [
              "Erfahrungspunkte",
              "Rüstungsklasse",
              "Zauberdauer"
            ],
            "id": "c03-l3-q3",
            "practice": false
          },
          {
            "prompt": "Wer legt bei Meilensteinen den Aufstieg fest?",
            "options": [
              "Spielleitung",
              "Jeder Schadenswurf",
              "Zufällige Würfel"
            ],
            "id": "c03-l3-q4",
            "practice": false
          },
          {
            "prompt": "Du willst hauptsächlich schützen und kämpfen. Was vergleichst du?",
            "options": [
              "Klassenfähigkeiten und Spielweise",
              "Nur maximale Goldmenge",
              "Nur Namenslänge"
            ],
            "id": "c03-l3-q5",
            "practice": true
          }
        ],
        "id": "c03-l3"
      },
      {
        "title": "Unterklassen",
        "theory": "Eine Unterklasse spezialisiert die Grundklasse. Die Klassen des PHB 2024 wählen sie auf Stufe 3; bei älteren Klassen oder anderen Veröffentlichungen kann das abweichen. Lies die Voraussetzungen und konkreten Merkmale.",
        "example": "Ein Magier kann sich in eine Richtung der Magie spezialisieren, ohne aufzuhören, Magier zu sein.",
        "questions": [
          {
            "prompt": "Was ist eine Unterklasse?",
            "options": [
              "Spezialisierung einer Klasse",
              "Zweite Spezies",
              "Ein Hintergrund"
            ],
            "id": "c03-l4-q1",
            "practice": false
          },
          {
            "prompt": "Wann wählen PHB-2024-Klassen ihre Unterklasse?",
            "options": [
              "Stufe 3",
              "Immer Stufe 1",
              "Stufe 20"
            ],
            "id": "c03-l4-q2",
            "practice": false
          },
          {
            "prompt": "Gilt dies zwingend für jede alte Klasse?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Schurken"
            ],
            "id": "c03-l4-q3",
            "practice": false
          },
          {
            "prompt": "Ersetzt eine Unterklasse die Grundklasse?",
            "options": [
              "Nein",
              "Ja",
              "Immer bei Zauberern"
            ],
            "id": "c03-l4-q4",
            "practice": false
          },
          {
            "prompt": "Ein Legacy-Hexenmeister hat auf Stufe 1 einen Patron. Was prüfst du?",
            "options": [
              "Seine Regelwerksversion",
              "Ob der Würfel defekt ist",
              "Ob er zwei Spezies hat"
            ],
            "id": "c03-l4-q5",
            "practice": true
          }
        ],
        "id": "c03-l4"
      },
      {
        "title": "Hintergründe und Talente",
        "theory": "Ein Hintergrund beschreibt das frühere Leben. Im 2024-Grundsystem liefert er Attributsoptionen, Fertigkeits- und Werkzeugübungen sowie ein Ursprungstalent. Talente geben eigene Vorteile und können Voraussetzungen haben.",
        "example": "Ein Gelehrter bringt anderes Vorwissen mit als eine ehemalige Stadtwache.",
        "questions": [
          {
            "prompt": "Was beschreibt ein Hintergrund?",
            "options": [
              "Das frühere Leben",
              "Nur die Klasse",
              "Nur die RK"
            ],
            "id": "c03-l5-q1",
            "practice": false
          },
          {
            "prompt": "Was ist ein Ursprungstalent?",
            "options": [
              "Ein Talent aus der Herkunftsregel",
              "Ein Todesrettungswurf",
              "Ein Zauberplatz"
            ],
            "id": "c03-l5-q2",
            "practice": false
          },
          {
            "prompt": "Sind alle Talente ohne Voraussetzungen verfügbar?",
            "options": [
              "Nein",
              "Ja",
              "Nur für Elfen"
            ],
            "id": "c03-l5-q3",
            "practice": false
          },
          {
            "prompt": "Was ist Werkzeugübung?",
            "options": [
              "Übung mit bestimmten Werkzeugen",
              "Automatisch alle Fertigkeiten",
              "Ein zusätzlicher W20 immer"
            ],
            "id": "c03-l5-q4",
            "practice": false
          },
          {
            "prompt": "Deine Figur hat ein gewähltes Talent. Wo liest du seine Wirkung?",
            "options": [
              "Im konkreten Talenttext",
              "Nur bei der Spezies",
              "Im Würfelsimulator"
            ],
            "id": "c03-l5-q5",
            "practice": true
          }
        ],
        "id": "c03-l5"
      }
    ],
    "id": "c03"
  },
  {
    "title": "Attribute und Fertigkeiten",
    "lessons": [
      {
        "title": "Die sechs Attribute",
        "theory": "Stärke (STR) beschreibt Kraft, Geschicklichkeit (DEX) Beweglichkeit, Konstitution (CON) Widerstandskraft, Intelligenz (INT) Wissen, Weisheit (WIS) Wahrnehmung und Charisma (CHA) Auftreten. Die Anwendung hängt von der Situation ab.",
        "example": "Eine schwere Kiste kann STR verlangen, eine feine Fingerbewegung DEX.",
        "questions": [
          {
            "prompt": "Welches Attribut steht für körperliche Robustheit?",
            "options": [
              "CON",
              "CHA",
              "INT"
            ],
            "id": "c04-l1-q1",
            "practice": false
          },
          {
            "prompt": "Welches passt oft zu Wahrnehmung?",
            "options": [
              "WIS",
              "STR",
              "CHA"
            ],
            "id": "c04-l1-q2",
            "practice": false
          },
          {
            "prompt": "Welches passt oft zu Arkane Kunde?",
            "options": [
              "INT",
              "CON",
              "DEX"
            ],
            "id": "c04-l1-q3",
            "practice": false
          },
          {
            "prompt": "Was steht für soziale Ausstrahlung?",
            "options": [
              "CHA",
              "STR",
              "CON"
            ],
            "id": "c04-l1-q4",
            "practice": false
          },
          {
            "prompt": "Du willst eine schwere Falltür anheben. Naheliegendes Attribut?",
            "options": [
              "STR",
              "CHA",
              "WIS"
            ],
            "id": "c04-l1-q5",
            "practice": true
          }
        ],
        "id": "c04-l1"
      },
      {
        "title": "Modifikatoren",
        "theory": "Der Modifikator ist die abgerundete Hälfte von Attribut minus 10. Deshalb ergeben 10 und 11 jeweils +0, 12 und 13 jeweils +1, 8 und 9 jeweils −1. Abgerundet bedeutet auch bei negativen Zahlen Richtung kleinerer Ganzzahl.",
        "example": "STR 17 ergibt floor((17−10)/2)=+3.",
        "questions": [
          {
            "prompt": "Modifikator bei 18?",
            "options": [
              "+4",
              "+3",
              "+8"
            ],
            "id": "c04-l2-q1",
            "practice": false
          },
          {
            "prompt": "Modifikator bei 9?",
            "options": [
              "−1",
              "0",
              "+1"
            ],
            "id": "c04-l2-q2",
            "practice": false
          },
          {
            "prompt": "Modifikator bei 7?",
            "options": [
              "−2",
              "−1",
              "+2"
            ],
            "id": "c04-l2-q3",
            "practice": false
          },
          {
            "prompt": "Modifikator bei 11?",
            "options": [
              "0",
              "+1",
              "−1"
            ],
            "id": "c04-l2-q4",
            "practice": false
          },
          {
            "prompt": "Berechne den Modifikator von 15.",
            "options": [
              "+2",
              "+3",
              "+5"
            ],
            "id": "c04-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c04-l2"
      },
      {
        "title": "Übung und Expertise",
        "theory": "Der Übungsbonus hängt von der Gesamtstufe ab. Auf Stufe 1–4 beträgt er +2. Bei einer passenden Übung kommt er einmal hinzu, Expertise verdoppelt nur diesen Bonus. Andere Merkmale können weitere Boni liefern.",
        "example": "DEX +3 und Expertise mit Übung +2 ergeben +7.",
        "questions": [
          {
            "prompt": "Übungsbonus auf Stufe 1?",
            "options": [
              "+2",
              "+1",
              "+3"
            ],
            "id": "c04-l3-q1",
            "practice": false
          },
          {
            "prompt": "Was verdoppelt Expertise?",
            "options": [
              "Übungsbonus",
              "Attributswert",
              "W20"
            ],
            "id": "c04-l3-q2",
            "practice": false
          },
          {
            "prompt": "Fertigkeit ohne Übung, WIS +2: normaler Bonus?",
            "options": [
              "+2",
              "+4",
              "0"
            ],
            "id": "c04-l3-q3",
            "practice": false
          },
          {
            "prompt": "STR +1 und Übung +2: Bonus?",
            "options": [
              "+3",
              "+2",
              "+6"
            ],
            "id": "c04-l3-q4",
            "practice": false
          },
          {
            "prompt": "DEX +3, Expertise, Übungsbonus +3. Gesamt?",
            "options": [
              "+9",
              "+6",
              "+12"
            ],
            "id": "c04-l3-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c04-l3"
      },
      {
        "title": "Fertigkeiten und passive Werte",
        "theory": "Fertigkeiten sind konkrete Anwendungen von Attributen. Die Standardzuordnung kann bei besonderen Umständen angepasst werden. Passive Wahrnehmung ist gewöhnlich 10 plus Wahrnehmungsbonus; Vorteil oder Nachteil kann sie um 5 verändern.",
        "example": "Wahrnehmung +4 ergibt passiv 14 ohne weitere Effekte.",
        "questions": [
          {
            "prompt": "Welche Fertigkeit hilft oft beim Verstecken?",
            "options": [
              "Heimlichkeit",
              "Heilkunde",
              "Religion"
            ],
            "id": "c04-l4-q1",
            "practice": false
          },
          {
            "prompt": "Welche Fertigkeit passt oft zu Wunden untersuchen?",
            "options": [
              "Heilkunde",
              "Auftreten",
              "Athletik"
            ],
            "id": "c04-l4-q2",
            "practice": false
          },
          {
            "prompt": "Passive Wahrnehmung bei +3?",
            "options": [
              "13",
              "3",
              "10"
            ],
            "id": "c04-l4-q3",
            "practice": false
          },
          {
            "prompt": "Passiver Wert 14 mit Vorteil?",
            "options": [
              "19",
              "28",
              "9"
            ],
            "id": "c04-l4-q4",
            "practice": false
          },
          {
            "prompt": "Wahrnehmungsbonus +5, Nachteil für passiven Wert. Ergebnis?",
            "options": [
              "10",
              "15",
              "20"
            ],
            "id": "c04-l4-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c04-l4"
      },
      {
        "title": "Rettungswurfboni",
        "theory": "Ein Rettungswurf verwendet den Modifikator des verlangten Attributs plus Übungsbonus, wenn die Figur darin geübt ist. Fertigkeitsübung ersetzt keine Rettungswurfübung. Der Effekt bestimmt die Folge des Erfolgs.",
        "example": "Eine Magierin mit INT +3 und INT-Rettungswurfübung +2 hat +5.",
        "questions": [
          {
            "prompt": "Welche Übung zählt beim KON-Rettungswurf?",
            "options": [
              "KON-Rettungswurfübung",
              "Heilkundeübung",
              "Waffenübung"
            ],
            "id": "c04-l5-q1",
            "practice": false
          },
          {
            "prompt": "Wer legt das Rettungsattribut fest?",
            "options": [
              "Der auslösende Effekt",
              "Der Spieler immer frei",
              "Der höchste Modifikator automatisch"
            ],
            "id": "c04-l5-q2",
            "practice": false
          },
          {
            "prompt": "KON +2 ohne Übung: Bonus?",
            "options": [
              "+2",
              "+4",
              "0"
            ],
            "id": "c04-l5-q3",
            "practice": false
          },
          {
            "prompt": "WEI +3 mit Übung +2: Bonus?",
            "options": [
              "+5",
              "+3",
              "+6"
            ],
            "id": "c04-l5-q4",
            "practice": false
          },
          {
            "prompt": "CHA −1, Übungsbonus +2, W20=11, SG 12. Ergebnis?",
            "options": [
              "Erfolg mit 12",
              "Fehlschlag mit 10",
              "Erfolg mit 14"
            ],
            "id": "c04-l5-q5",
            "practice": true
          }
        ],
        "id": "c04-l5"
      }
    ],
    "id": "c04"
  },
  {
    "title": "Das Kampfsystem",
    "lessons": [
      {
        "title": "Initiative",
        "theory": "Initiative bestimmt die Reihenfolge. Normalerweise nutzt sie einen Geschicklichkeitswurf, ergänzt um mögliche Sonderboni. Die Beteiligten handeln vom höchsten zum niedrigsten Ergebnis. Eine Runde umfasst ungefähr sechs Sekunden.",
        "example": "Wache 16, Heldin 13, Goblin 8: Die Wache beginnt.",
        "questions": [
          {
            "prompt": "Wer beginnt bei 9, 17 und 12?",
            "options": [
              "17",
              "9",
              "12"
            ],
            "id": "c05-l1-q1",
            "practice": false
          },
          {
            "prompt": "Welches Attribut ist normalerweise Grundlage?",
            "options": [
              "DEX",
              "CHA",
              "STR"
            ],
            "id": "c05-l1-q2",
            "practice": false
          },
          {
            "prompt": "Wie lange dauert eine Runde ungefähr?",
            "options": [
              "6 Sekunden",
              "60 Sekunden",
              "1 Stunde"
            ],
            "id": "c05-l1-q3",
            "practice": false
          },
          {
            "prompt": "Können Talente Initiative beeinflussen?",
            "options": [
              "Ja",
              "Nein",
              "Nur bei 0 TP"
            ],
            "id": "c05-l1-q4",
            "practice": false
          },
          {
            "prompt": "W20=11, GE +2 und zusätzlicher Bonus +2. Initiative?",
            "options": [
              "15",
              "13",
              "11"
            ],
            "id": "c05-l1-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c05-l1"
      },
      {
        "title": "Aktionen und Bonusaktionen",
        "theory": "In deinem Zug kannst du gewöhnlich eine Aktion und Bewegung nutzen. Eine Bonusaktion ist nur verfügbar, wenn ein konkretes Merkmal sie ermöglicht. Du hast höchstens eine Bonusaktion pro Zug, und eine Aktion wird nicht automatisch zur Bonusaktion.",
        "example": "Eine Schurkin nutzt Angriff als Aktion und eine erlaubte Bonusaktion zum Rückzug.",
        "questions": [
          {
            "prompt": "Wie viele normale Aktionen pro Zug ohne Sondermerkmale?",
            "options": [
              "1",
              "2",
              "Unbegrenzt"
            ],
            "id": "c05-l2-q1",
            "practice": false
          },
          {
            "prompt": "Wann ist eine Bonusaktion erlaubt?",
            "options": [
              "Wenn eine Regel sie ermöglicht",
              "Immer beliebig",
              "Nur außerhalb des Kampfes"
            ],
            "id": "c05-l2-q2",
            "practice": false
          },
          {
            "prompt": "Welche Aktion erhöht verfügbare Bewegung um die Geschwindigkeit?",
            "options": [
              "Sprint (Dash)",
              "Ausweichen",
              "Suchen"
            ],
            "id": "c05-l2-q3",
            "practice": false
          },
          {
            "prompt": "Welche Aktion schützt vor Gelegenheitsangriffen durch Bewegung in diesem Zug?",
            "options": [
              "Rückzug (Disengage)",
              "Angriff",
              "Studieren"
            ],
            "id": "c05-l2-q4",
            "practice": false
          },
          {
            "prompt": "Du hast keine Fähigkeit mit Bonusaktion. Was gilt?",
            "options": [
              "Du kannst keine beliebige Bonusaktion erfinden",
              "Du bekommst einen zweiten Angriff",
              "Du verlierst deine Aktion"
            ],
            "id": "c05-l2-q5",
            "practice": true
          }
        ],
        "id": "c05-l2"
      },
      {
        "title": "Bewegung und Reaktionen",
        "theory": "Bewegung kann vor und nach einer Aktion aufgeteilt werden. Schwieriges Gelände kostet gewöhnlich einen zusätzlichen Fuß Bewegung pro Fuß Strecke. Eine Reaktion benötigt einen Auslöser und steht erst am Beginn des nächsten eigenen Zuges wieder zur Verfügung.",
        "example": "Bei 30 ft. Geschwindigkeit gehst du 10 ft., greifst an und nutzt noch 20 ft.",
        "questions": [
          {
            "prompt": "Darf Bewegung aufgeteilt werden?",
            "options": [
              "Ja",
              "Nein",
              "Nur beim Fliegen"
            ],
            "id": "c05-l3-q1",
            "practice": false
          },
          {
            "prompt": "Wie viel Bewegung kostet 10 ft. schwieriges Gelände gewöhnlich?",
            "options": [
              "20 ft.",
              "10 ft.",
              "5 ft."
            ],
            "id": "c05-l3-q2",
            "practice": false
          },
          {
            "prompt": "Wann erneuert sich eine verbrauchte Reaktion?",
            "options": [
              "Beginn des nächsten eigenen Zuges",
              "Nach jedem Angriff",
              "Nach jedem Gegnerzug"
            ],
            "id": "c05-l3-q3",
            "practice": false
          },
          {
            "prompt": "Was kann eine Reaktion auslösen?",
            "options": [
              "Ein definierter Auslöser",
              "Jede beliebige Bewegung ohne Regel",
              "Ein Goldstück"
            ],
            "id": "c05-l3-q4",
            "practice": false
          },
          {
            "prompt": "30 ft. Bewegung, davon 10 ft. schwieriges Gelände zurückgelegt. Rest?",
            "options": [
              "10 ft.",
              "20 ft.",
              "0 ft."
            ],
            "id": "c05-l3-q5",
            "practice": true
          }
        ],
        "id": "c05-l3"
      },
      {
        "title": "Angriffsbonus und RK",
        "theory": "Ein gewöhnlicher Waffenangriff nutzt den passenden Attributsmodifikator und bei Waffenübung den Übungsbonus. Ein Angriff trifft, wenn der Gesamtwert mindestens die RK erreicht, außer bei natürlicher 1. Natürliche 20 trifft kritisch.",
        "example": "STR +3 und Übung +2 ergeben +5. W20=11 reicht gegen RK 16.",
        "questions": [
          {
            "prompt": "RK bedeutet?",
            "options": [
              "Rüstungsklasse",
              "Ressourcenkonto",
              "Rettungskosten"
            ],
            "id": "c05-l4-q1",
            "practice": false
          },
          {
            "prompt": "STR +3 und Übung +2: Angriff?",
            "options": [
              "+5",
              "+3",
              "+6"
            ],
            "id": "c05-l4-q2",
            "practice": false
          },
          {
            "prompt": "W20=8, Bonus +5, RK 14?",
            "options": [
              "Verfehlt",
              "Trifft",
              "Kritisch"
            ],
            "id": "c05-l4-q3",
            "practice": false
          },
          {
            "prompt": "Natürliche 20 gegen RK 40?",
            "options": [
              "Kritischer Treffer",
              "Verfehlt immer",
              "Normaler Fehlschlag"
            ],
            "id": "c05-l4-q4",
            "practice": false
          },
          {
            "prompt": "W20=1, Bonus +15, RK 10. Ergebnis?",
            "options": [
              "Verfehlt",
              "Trifft mit 16",
              "Kritisch"
            ],
            "id": "c05-l4-q5",
            "practice": true
          }
        ],
        "id": "c05-l4"
      },
      {
        "title": "Schaden und kritische Treffer",
        "theory": "Waffenschaden besteht oft aus Würfeln und Attributsmodifikator. Der Übungsbonus wird normalerweise nicht addiert. Bei einem kritischen Treffer werden die Schadenswürfel des Angriffs doppelt geworfen, feste Boni nicht.",
        "example": "1W8+3 wird bei einem kritischen Treffer zu 2W8+3.",
        "questions": [
          {
            "prompt": "Kritische Formel für 1W6+2?",
            "options": [
              "2W6+2",
              "2W6+4",
              "1W6+4"
            ],
            "id": "c05-l5-q1",
            "practice": false
          },
          {
            "prompt": "Kommt Übung normalerweise auf Schaden?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei kritischen Treffern"
            ],
            "id": "c05-l5-q2",
            "practice": false
          },
          {
            "prompt": "W8=5, Bonus +3. Schaden?",
            "options": [
              "8",
              "5",
              "11"
            ],
            "id": "c05-l5-q3",
            "practice": false
          },
          {
            "prompt": "Kritisch mit 2W4+1 normaler Formel?",
            "options": [
              "4W4+1",
              "4W4+2",
              "2W4+2"
            ],
            "id": "c05-l5-q4",
            "practice": false
          },
          {
            "prompt": "Kritischer W8-Angriff +3: Würfel 4 und 7. Schaden?",
            "options": [
              "14",
              "17",
              "11"
            ],
            "id": "c05-l5-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c05-l5"
      }
    ],
    "id": "c05"
  },
  {
    "title": "Trefferpunkte und Heilung",
    "lessons": [
      {
        "title": "Trefferpunkte",
        "theory": "Maximale TP sind die Obergrenze gewöhnlicher Heilung. Aktuelle TP sinken durch Schaden und steigen durch Heilung. Wenige TP allein verursachen normalerweise keinen pauschalen Malus auf Angriffe.",
        "example": "Eine Heldin mit 14 maximalen TP hat nach 5 Schaden noch 9.",
        "questions": [
          {
            "prompt": "Was ist das TP-Maximum?",
            "options": [
              "Obergrenze normaler Heilung",
              "Rüstungsklasse",
              "Anzahl Zauber"
            ],
            "id": "c06-l1-q1",
            "practice": false
          },
          {
            "prompt": "12 TP minus 7 Schaden?",
            "options": [
              "5",
              "7",
              "19"
            ],
            "id": "c06-l1-q2",
            "practice": false
          },
          {
            "prompt": "Was passiert gewöhnlich bei Heilung über Maximum?",
            "options": [
              "Sie endet am Maximum",
              "Das Maximum steigt dauerhaft",
              "Überschuss wird Gold"
            ],
            "id": "c06-l1-q3",
            "practice": false
          },
          {
            "prompt": "Gibt es bei halben TP automatisch Nachteil auf Angriffe?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Magiern"
            ],
            "id": "c06-l1-q4",
            "practice": false
          },
          {
            "prompt": "8/14 TP und 10 Heilung. Neue TP?",
            "options": [
              "14",
              "18",
              "10"
            ],
            "id": "c06-l1-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c06-l1"
      },
      {
        "title": "Temporäre Trefferpunkte",
        "theory": "Temporäre TP sind ein eigener Puffer. Schaden trifft zuerst diesen Puffer. Neue temporäre TP werden nicht addiert; du entscheidest, welchen Vorrat du behältst. Sie sind keine Heilung und enden gewöhnlich bei Verbrauch oder langer Rast.",
        "example": "10 TP und 4 temporäre TP: 6 Schaden hinterlassen 8 TP und 0 temporäre TP.",
        "questions": [
          {
            "prompt": "Welche TP werden zuerst durch Schaden verbraucht?",
            "options": [
              "Temporäre",
              "Maximale",
              "Immer aktuelle"
            ],
            "id": "c06-l2-q1",
            "practice": false
          },
          {
            "prompt": "2 temporäre TP, du erhältst 5 neue. Maximaler Vorrat?",
            "options": [
              "5",
              "7",
              "3"
            ],
            "id": "c06-l2-q2",
            "practice": false
          },
          {
            "prompt": "Heilen temporäre TP eine Figur bei 0 TP auf?",
            "options": [
              "Nein",
              "Ja",
              "Immer auf 1"
            ],
            "id": "c06-l2-q3",
            "practice": false
          },
          {
            "prompt": "Wann endet der gewöhnliche temporäre Puffer spätestens?",
            "options": [
              "Bei langer Rast",
              "Nach jedem Zug",
              "Bei jeder kurzen Rast zwingend"
            ],
            "id": "c06-l2-q4",
            "practice": false
          },
          {
            "prompt": "12 TP, 3 temporäre TP, 8 Schaden. Aktuelle TP?",
            "options": [
              "7",
              "4",
              "9"
            ],
            "id": "c06-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c06-l2"
      },
      {
        "title": "Heilung und Schaden",
        "theory": "Heilung verändert aktuelle TP bis zum Maximum, nicht den temporären Puffer. Schaden kann durch Resistenz und andere Merkmale verändert werden. Bei 0 TP greifen besondere Regeln; diese Übung ignoriert Soforttod.",
        "example": "Mit 6/10 TP und 2 temporären TP führt Heilung 7 zu 10/10 und 2 temporären TP.",
        "questions": [
          {
            "prompt": "Was bleibt bei gewöhnlicher Heilung unverändert?",
            "options": [
              "Temporäre TP",
              "Aktuelle TP",
              "Alle TP"
            ],
            "id": "c06-l3-q1",
            "practice": false
          },
          {
            "prompt": "Bei 8 TP und 2 Schaden ohne Puffer?",
            "options": [
              "6",
              "10",
              "2"
            ],
            "id": "c06-l3-q2",
            "practice": false
          },
          {
            "prompt": "Was bestimmt eine Heilfähigkeit?",
            "options": [
              "Ihr eigener Regeltext",
              "Immer W20",
              "Immer ein voller TP-Vorrat"
            ],
            "id": "c06-l3-q3",
            "practice": false
          },
          {
            "prompt": "Ist eine Heilung um 0 gleich Stabilisierung?",
            "options": [
              "Nein",
              "Immer",
              "Nur bei Vorteil"
            ],
            "id": "c06-l3-q4",
            "practice": false
          },
          {
            "prompt": "4/12 TP, 2 temporäre TP, danach 5 Schaden und 3 Heilung (kein Soforttod). Aktuelle TP?",
            "options": [
              "4",
              "2",
              "6"
            ],
            "id": "c06-l3-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c06-l3"
      },
      {
        "title": "Bewusstlosigkeit und Stabilisierung",
        "theory": "Bei 0 TP wird eine Spielerfigur normalerweise bewusstlos, sofern sie nicht sofort stirbt oder eine Sonderregel greift. Stabilisierung stoppt Todesrettungswürfe, gibt aber nicht automatisch TP. Positive Heilung beendet gewöhnlich die Bewusstlosigkeit durch 0 TP.",
        "example": "Eine stabile Figur hat weiterhin 0 TP, bis sie sich erholt oder geheilt wird.",
        "questions": [
          {
            "prompt": "Stabile Figur: gewöhnliche aktuelle TP?",
            "options": [
              "0",
              "1",
              "Volle TP"
            ],
            "id": "c06-l4-q1",
            "practice": false
          },
          {
            "prompt": "Was beendet Bewusstlosigkeit durch 0 TP normalerweise?",
            "options": [
              "Positive Heilung",
              "Ein Goldstück",
              "Ein normaler Angriff"
            ],
            "id": "c06-l4-q2",
            "practice": false
          },
          {
            "prompt": "Macht eine stabile Figur weiter Todesrettungswürfe?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei W20=1"
            ],
            "id": "c06-l4-q3",
            "practice": false
          },
          {
            "prompt": "Kann massiver Schaden sofort töten?",
            "options": [
              "Ja",
              "Nein",
              "Nur bei Monstern"
            ],
            "id": "c06-l4-q4",
            "practice": false
          },
          {
            "prompt": "Eine Figur ist stabil bei 0 TP. Sie erhält 3 Heilung. Aktuelle TP bei Max. 10?",
            "options": [
              "3",
              "0",
              "10"
            ],
            "id": "c06-l4-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c06-l4"
      },
      {
        "title": "Todesrettungswürfe",
        "theory": "Am Beginn des Zuges bei 0 TP wird ein W20 geworfen, sofern die Figur nicht stabil ist. 10 oder mehr zählt als Erfolg, 9 oder weniger als Fehlschlag. Natürliche 1 zählt doppelt negativ, natürliche 20 bringt 1 TP. Drei Erfolge stabilisieren, drei Fehlschläge töten.",
        "example": "Zwei Erfolge und ein Wurf von 12 stabilisieren die Figur.",
        "questions": [
          {
            "prompt": "W20=10 beim Todesrettungswurf?",
            "options": [
              "Erfolg",
              "Fehlschlag",
              "Kritischer Schaden"
            ],
            "id": "c06-l5-q1",
            "practice": false
          },
          {
            "prompt": "Natürliche 1 zählt als?",
            "options": [
              "Zwei Fehlschläge",
              "Ein Erfolg",
              "Zwei Erfolge"
            ],
            "id": "c06-l5-q2",
            "practice": false
          },
          {
            "prompt": "Natürliche 20 bringt?",
            "options": [
              "1 TP",
              "Nur einen Erfolg",
              "Volle TP"
            ],
            "id": "c06-l5-q3",
            "practice": false
          },
          {
            "prompt": "Wie viele Erfolge stabilisieren normalerweise?",
            "options": [
              "3",
              "2",
              "4"
            ],
            "id": "c06-l5-q4",
            "practice": false
          },
          {
            "prompt": "Ein Fehlschlag vorhanden, jetzt natürliche 1. Ergebnis?",
            "options": [
              "Drei Fehlschläge, Figur stirbt",
              "Zwei Erfolge",
              "Nur zwei Fehlschläge"
            ],
            "id": "c06-l5-q5",
            "practice": true
          }
        ],
        "id": "c06-l5"
      }
    ],
    "id": "c06"
  },
  {
    "title": "Magiesystem",
    "lessons": [
      {
        "title": "Zaubertricks und Zaubergrade",
        "theory": "Zaubertricks sind Grad 0 und benötigen normalerweise keinen Zauberplatz. Andere Zauber besitzen einen Grad von 1 bis 9. Der Grad ist nicht die Charakterstufe. Ein Zauber höherer Grade kann erst mit passender Fähigkeit und passendem Platz verfügbar sein.",
        "example": "Ein Charakter der Stufe 3 kann gewöhnlich noch keine Zauber Grad 3 wirken.",
        "questions": [
          {
            "prompt": "Welchen Grad haben Zaubertricks?",
            "options": [
              "0",
              "1",
              "9"
            ],
            "id": "c07-l1-q1",
            "practice": false
          },
          {
            "prompt": "Ist Zaubergrad gleich Charakterstufe?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Druiden"
            ],
            "id": "c07-l1-q2",
            "practice": false
          },
          {
            "prompt": "Braucht ein gewöhnlicher Zaubertrick einen Platz?",
            "options": [
              "Nein",
              "Ja",
              "Immer Grad 1"
            ],
            "id": "c07-l1-q3",
            "practice": false
          },
          {
            "prompt": "Höchster regulärer Zaubergrad?",
            "options": [
              "9",
              "20",
              "10"
            ],
            "id": "c07-l1-q4",
            "practice": false
          },
          {
            "prompt": "Du hast keine Zauberplätze mehr. Ein bekannter Zaubertrick ist verfügbar. Darfst du ihn normalerweise wirken?",
            "options": [
              "Ja, sofern die übrigen Bedingungen erfüllt sind",
              "Nein, jeder Zauber braucht einen Platz",
              "Nur mit Goldzahlung"
            ],
            "id": "c07-l1-q5",
            "practice": true
          }
        ],
        "id": "c07-l1"
      },
      {
        "title": "Zauberplätze und Vorbereitung",
        "theory": "Zauberplätze sind Ressourcen, vorbereitete oder bekannte Zauber die verfügbaren Optionen. Ein Platz muss mindestens den Grad des gewirkten Zaubers haben. 2024 darf pro Zug nur ein Platz zum Zauberwirken ausgegeben werden. Sonderfähigkeiten können kostenlose Anwendungen ermöglichen.",
        "example": "Zwei Plätze Grad 1 sind nicht dasselbe wie zwei verschiedene vorbereitete Zauber.",
        "questions": [
          {
            "prompt": "Was ist ein Zauberplatz?",
            "options": [
              "Verbrauchbare Ressource",
              "Der Name eines Zaubers",
              "Ein Attribut"
            ],
            "id": "c07-l2-q1",
            "practice": false
          },
          {
            "prompt": "Kann Grad 2 mit Platz Grad 1 gewirkt werden?",
            "options": [
              "Nein",
              "Ja",
              "Immer mit Vorteil"
            ],
            "id": "c07-l2-q2",
            "practice": false
          },
          {
            "prompt": "Wie viele Plätze dürfen 2024 pro Zug fürs Zauberwirken ausgegeben werden?",
            "options": [
              "Höchstens einer",
              "Immer zwei",
              "Unbegrenzt"
            ],
            "id": "c07-l2-q3",
            "practice": false
          },
          {
            "prompt": "Ist ein vorbereiteter Zauberplatz dasselbe wie ein vorbereiteter Zauber?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Klerikern"
            ],
            "id": "c07-l2-q4",
            "practice": false
          },
          {
            "prompt": "Du hast 2 Plätze Grad 1. Du wirkst einen regulären Grad-1-Zauber. Verbleibend?",
            "options": [
              "1",
              "2",
              "0"
            ],
            "id": "c07-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c07-l2"
      },
      {
        "title": "Zauberangriff und Zauber-SG",
        "theory": "Ein Zauberangriffsbonus ist gewöhnlich Zauberattributsmodifikator plus Übungsbonus. Der Zauber-SG ist normalerweise 8 plus diese beiden Boni. Der Zaubertext bestimmt, ob ein Angriff oder ein Rettungswurf nötig ist.",
        "example": "WEI +3 und Übung +2 ergeben Angriff +5 und SG 13.",
        "questions": [
          {
            "prompt": "Grundwert der üblichen Zauber-SG-Formel?",
            "options": [
              "8",
              "10",
              "20"
            ],
            "id": "c07-l3-q1",
            "practice": false
          },
          {
            "prompt": "CHA +4, Übung +2: Zauberangriff?",
            "options": [
              "+6",
              "+4",
              "+14"
            ],
            "id": "c07-l3-q2",
            "practice": false
          },
          {
            "prompt": "Wer würfelt bei einem Rettungszauber?",
            "options": [
              "Ziel",
              "Immer der Zaubernde",
              "Niemand"
            ],
            "id": "c07-l3-q3",
            "practice": false
          },
          {
            "prompt": "INT +2, Übung +3: SG?",
            "options": [
              "13",
              "5",
              "15"
            ],
            "id": "c07-l3-q4",
            "practice": false
          },
          {
            "prompt": "WEI +5, Übung +2. SG?",
            "options": [
              "15",
              "17",
              "7"
            ],
            "id": "c07-l3-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c07-l3"
      },
      {
        "title": "Konzentration",
        "theory": "Du kannst normalerweise nur einen Konzentrationseffekt gleichzeitig aufrechterhalten. Bei Schaden ist ein KON-Rettungswurf nötig: SG 10 oder abgerundete Hälfte des Schadens, je nachdem was höher ist, maximal 30. Ein neuer Konzentrationseffekt beendet den alten.",
        "example": "26 Schaden bedeutet SG 13; 7 Schaden bedeutet SG 10.",
        "questions": [
          {
            "prompt": "Wie viele Konzentrationszauber gleichzeitig gewöhnlich?",
            "options": [
              "1",
              "2",
              "3"
            ],
            "id": "c07-l4-q1",
            "practice": false
          },
          {
            "prompt": "Welches Attribut beim Konzentrationswurf?",
            "options": [
              "KON",
              "CHA",
              "INT"
            ],
            "id": "c07-l4-q2",
            "practice": false
          },
          {
            "prompt": "SG bei 9 Schaden?",
            "options": [
              "10",
              "4",
              "9"
            ],
            "id": "c07-l4-q3",
            "practice": false
          },
          {
            "prompt": "SG bei 50 Schaden?",
            "options": [
              "25",
              "50",
              "10"
            ],
            "id": "c07-l4-q4",
            "practice": false
          },
          {
            "prompt": "Du erhältst 23 Schaden. Konzentrations-SG?",
            "options": [
              "11",
              "12",
              "23"
            ],
            "id": "c07-l4-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c07-l4"
      },
      {
        "title": "Reichweite, Komponenten und Rituale",
        "theory": "Zauber haben Reichweite, Wirkzeit, Dauer und Komponenten: verbal (V), somatisch (S) und materiell (M). Fokus oder Komponentenbeutel können geeignete Materialien ersetzen, nicht aber normalerweise Materialien mit Preisangabe oder Verbrauch. Ein Ritual benötigt die passende Regel und dauert 10 Minuten zusätzlich, verbraucht aber keinen Platz.",
        "example": "Ein Ritual mit normaler Wirkzeit 1 Minute dauert 11 Minuten.",
        "questions": [
          {
            "prompt": "Was steht für gesprochene Komponenten?",
            "options": [
              "V",
              "S",
              "M"
            ],
            "id": "c07-l5-q1",
            "practice": false
          },
          {
            "prompt": "Was steht für Gesten?",
            "options": [
              "S",
              "V",
              "RK"
            ],
            "id": "c07-l5-q2",
            "practice": false
          },
          {
            "prompt": "Ersetzt ein Fokus gewöhnlich teure vorgeschriebene Materialien?",
            "options": [
              "Nein",
              "Ja",
              "Nur mit W20"
            ],
            "id": "c07-l5-q3",
            "practice": false
          },
          {
            "prompt": "Wie viel länger dauert ein Ritual normalerweise?",
            "options": [
              "10 Minuten",
              "1 Stunde",
              "1 Runde"
            ],
            "id": "c07-l5-q4",
            "practice": false
          },
          {
            "prompt": "Ein als Ritual verfügbarer Zauber dauert normalerweise eine Aktion. Was sparst du beim Ritual?",
            "options": [
              "Den Zauberplatz",
              "Die gesamte Wirkzeit",
              "Alle Komponenten"
            ],
            "id": "c07-l5-q5",
            "practice": true
          }
        ],
        "id": "c07-l5"
      }
    ],
    "id": "c07"
  },
  {
    "title": "Ausrüstung",
    "lessons": [
      {
        "title": "Waffen und Eigenschaften",
        "theory": "Waffen unterscheiden sich in Schadenswürfel, Schadenstyp und Eigenschaften. Finesse erlaubt Stärke oder Geschicklichkeit, aber für Angriff und Schaden dasselbe gewählte Attribut. Reichweite und Waffeneigenschaften stehen im konkreten Eintrag.",
        "example": "Ein Dolch mit Finesse kann mit DEX statt STR verwendet werden.",
        "questions": [
          {
            "prompt": "Was ermöglicht Finesse?",
            "options": [
              "Wahl zwischen STR und DEX",
              "Beliebiges Attribut",
              "Doppelten Schaden immer"
            ],
            "id": "c08-l1-q1",
            "practice": false
          },
          {
            "prompt": "Was beschreibt eine Waffenreichweite?",
            "options": [
              "Wie weit ein Angriff möglich ist",
              "Gewicht der Rüstung",
              "Zauber-SG"
            ],
            "id": "c08-l1-q2",
            "practice": false
          },
          {
            "prompt": "Welche Werte gehören zum Waffeneintrag?",
            "options": [
              "Schaden und Eigenschaften",
              "Nur Gold",
              "Nur Spezies"
            ],
            "id": "c08-l1-q3",
            "practice": false
          },
          {
            "prompt": "Darfst du bei Finesse STR für Angriff und DEX für Schaden mischen?",
            "options": [
              "Nein",
              "Ja",
              "Immer bei Vorteil"
            ],
            "id": "c08-l1-q4",
            "practice": false
          },
          {
            "prompt": "STR +1, DEX +3, Übung +2, Finesse mit DEX. Angriff?",
            "options": [
              "+5",
              "+3",
              "+6"
            ],
            "id": "c08-l1-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c08-l1"
      },
      {
        "title": "Rüstung und Schilde",
        "theory": "Rüstungen bestimmen die RK nach ihrer Formel. Leichte Rüstung nutzt gewöhnlich den vollen GE-Modifikator, mittlere begrenzt ihn meist auf +2, schwere verwendet eine feste RK. Ein gewöhnlicher Schild gibt +2 RK, wenn er korrekt genutzt wird.",
        "example": "Lederrüstung mit Basis 11 und GE +3 ergibt RK 14.",
        "questions": [
          {
            "prompt": "Standard-Schildbonus?",
            "options": [
              "+2 RK",
              "+2 TP",
              "+2 Zauberplätze"
            ],
            "id": "c08-l2-q1",
            "practice": false
          },
          {
            "prompt": "Welche Rüstung nutzt gewöhnlich feste RK ohne DEX?",
            "options": [
              "Schwere",
              "Leichte",
              "Keine"
            ],
            "id": "c08-l2-q2",
            "practice": false
          },
          {
            "prompt": "Mittlere Rüstung begrenzt DEX meistens auf?",
            "options": [
              "+2",
              "+5",
              "0 zwingend"
            ],
            "id": "c08-l2-q3",
            "practice": false
          },
          {
            "prompt": "RK 11+DEX 3?",
            "options": [
              "14",
              "11",
              "16"
            ],
            "id": "c08-l2-q4",
            "practice": false
          },
          {
            "prompt": "Mittlere Rüstung Basis 14, DEX +4, Schild +2. RK?",
            "options": [
              "18",
              "20",
              "16"
            ],
            "id": "c08-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c08-l2"
      },
      {
        "title": "Ausrüstung nutzen",
        "theory": "Gegenstände können bei Erkundung helfen, z. B. Seil, Fackel und Werkzeuge. Für manche Gegenstände ist eine Aktion oder besondere Regel nötig. Ausrüstung und Mengen verwaltest du auf D&D Beyond.",
        "example": "Ein Seil erleichtert das Sichern eines Abstiegs, garantiert aber nicht jeden Erfolg.",
        "questions": [
          {
            "prompt": "Welches Hilfsmittel passt zu einem dunklen Raum?",
            "options": [
              "Fackel",
              "Goldring ohne Licht",
              "Ein leerer Bogen"
            ],
            "id": "c08-l3-q1",
            "practice": false
          },
          {
            "prompt": "Wer entscheidet, ob ein Gegenstand eine Probe erleichtert?",
            "options": [
              "Regel und Spielleitung",
              "Immer der Würfeltyp",
              "Die Inventarfarbe"
            ],
            "id": "c08-l3-q2",
            "practice": false
          },
          {
            "prompt": "Was überprüfst du vor Benutzung eines Verbrauchsguts?",
            "options": [
              "Verfügbare Menge und Regel",
              "Nur den Namen",
              "Die Klasse des Gegners"
            ],
            "id": "c08-l3-q3",
            "practice": false
          },
          {
            "prompt": "Wo verwalten wir das Figureninventar?",
            "options": [
              "D&D Beyond",
              "Im Charaktertest",
              "In der Lernprüfung"
            ],
            "id": "c08-l3-q4",
            "practice": false
          },
          {
            "prompt": "Du verwendest eine von drei Fackeln. Wie viele unbenutzte bleiben?",
            "options": [
              "2",
              "3",
              "4"
            ],
            "id": "c08-l3-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c08-l3"
      },
      {
        "title": "Magische Gegenstände und Bindung",
        "theory": "Magische Gegenstände haben eigene Aktivierungsregeln, manchmal Ladungen oder Bindung (Attunement). Gewöhnlich kann eine Figur höchstens drei Gegenstände gleichzeitig gebunden haben; Sondermerkmale können dies ändern. Nicht jeder magische Gegenstand braucht Bindung.",
        "example": "Ein Ring verlangt Bindung, ein gewöhnlicher Heiltrank nicht.",
        "questions": [
          {
            "prompt": "Normales Bindungslimit?",
            "options": [
              "3",
              "1",
              "Unbegrenzt"
            ],
            "id": "c08-l4-q1",
            "practice": false
          },
          {
            "prompt": "Braucht jeder magische Gegenstand Bindung?",
            "options": [
              "Nein",
              "Ja",
              "Nur Verbrauchsgüter"
            ],
            "id": "c08-l4-q2",
            "practice": false
          },
          {
            "prompt": "Wo steht die Erholung von Ladungen?",
            "options": [
              "Im Gegenstandstext",
              "Immer bei kurzer Rast",
              "Im Attributswert"
            ],
            "id": "c08-l4-q3",
            "practice": false
          },
          {
            "prompt": "Was prüfst du vor der Aktivierung?",
            "options": [
              "Voraussetzungen und verfügbare Ladungen",
              "Nur den Preis",
              "Nur den Namen"
            ],
            "id": "c08-l4-q4",
            "practice": false
          },
          {
            "prompt": "Drei Gegenstände sind gebunden, ein vierter benötigt Bindung. Ohne Sonderregel?",
            "options": [
              "Eine alte Bindung beenden, bevor die neue entsteht",
              "Alle vier automatisch binden",
              "Zwei Würfel addieren"
            ],
            "id": "c08-l4-q5",
            "practice": true
          }
        ],
        "id": "c08-l4"
      },
      {
        "title": "Gold und Verbrauch",
        "theory": "Die Standardwährungen sind Kupfer, Silber, Elektrum, Gold und Platin. Ein Gold entspricht 10 Silber oder 100 Kupfer; 1 Platin entspricht 10 Gold. Ein Verbrauchsgut wird nach Verwendung entsprechend seiner Regel abgezogen.",
        "example": "3 Gold und 5 Silber entsprechen 35 Silber.",
        "questions": [
          {
            "prompt": "Ein Gold entspricht wie viel Silber?",
            "options": [
              "10",
              "100",
              "1"
            ],
            "id": "c08-l5-q1",
            "practice": false
          },
          {
            "prompt": "Ein Gold entspricht wie viel Kupfer?",
            "options": [
              "100",
              "10",
              "1000"
            ],
            "id": "c08-l5-q2",
            "practice": false
          },
          {
            "prompt": "Ein Platin entspricht wie viel Gold?",
            "options": [
              "10",
              "5",
              "100"
            ],
            "id": "c08-l5-q3",
            "practice": false
          },
          {
            "prompt": "Sind Verbrauchsgüter unbegrenzt nutzbar?",
            "options": [
              "Nein",
              "Ja",
              "Nur im Kampf"
            ],
            "id": "c08-l5-q4",
            "practice": false
          },
          {
            "prompt": "Du hast 20 GP und kaufst für 7 GP. Rest?",
            "options": [
              "13",
              "27",
              "7"
            ],
            "id": "c08-l5-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c08-l5"
      }
    ],
    "id": "c08"
  },
  {
    "title": "Zustände und Schadensarten",
    "lessons": [
      {
        "title": "Schadensarten",
        "theory": "Schadensarten beschreiben die Wirkung eines Schadens, etwa Feuer, Kälte, Gift, Stich, Hieb, Wucht oder Energie. Sie sind für Resistenzen, Immunitäten und Verwundbarkeit wichtig. Ein Angriff kann verschiedene Schadensanteile haben.",
        "example": "Ein Gegner erhält 6 Feuer und 4 Stich. Nur der Feueranteil wird von Feuerresistenz betroffen.",
        "questions": [
          {
            "prompt": "Was ist eine Schadensart?",
            "options": [
              "Feuer",
              "Initiative",
              "Übungsbonus"
            ],
            "id": "c09-l1-q1",
            "practice": false
          },
          {
            "prompt": "Welche Art passt gewöhnlich zu einem Dolch?",
            "options": [
              "Stich",
              "Psychisch",
              "Donner"
            ],
            "id": "c09-l1-q2",
            "practice": false
          },
          {
            "prompt": "Welche Art passt zu einem Hammer?",
            "options": [
              "Wucht",
              "Säure",
              "Gleißend"
            ],
            "id": "c09-l1-q3",
            "practice": false
          },
          {
            "prompt": "Ändert eine Schadensart automatisch jeden Rettungswurf?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Feuer"
            ],
            "id": "c09-l1-q4",
            "practice": false
          },
          {
            "prompt": "6 Feuer und 4 Stich ohne Schutz. Gesamtschaden?",
            "options": [
              "10",
              "6",
              "4"
            ],
            "id": "c09-l1-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c09-l1"
      },
      {
        "title": "Resistenz und Immunität",
        "theory": "Resistenz halbiert passenden Schaden, abgerundet. Immunität verhindert den passenden Schaden. Mehrere gleiche Resistenzen halbieren nicht mehrfach. Verwundbarkeit verdoppelt den passenden Schaden. Bei mehreren Typen rechnest du die Anteile getrennt.",
        "example": "9 Feuerschaden mit Feuerresistenz ergibt 4.",
        "questions": [
          {
            "prompt": "Resistenz gegen 11 Schaden?",
            "options": [
              "5",
              "6",
              "0"
            ],
            "id": "c09-l2-q1",
            "practice": false
          },
          {
            "prompt": "Immunität gegen 12 passenden Schaden?",
            "options": [
              "0",
              "6",
              "12"
            ],
            "id": "c09-l2-q2",
            "practice": false
          },
          {
            "prompt": "Verwundbarkeit gegen 7 Schaden?",
            "options": [
              "14",
              "3",
              "7"
            ],
            "id": "c09-l2-q3",
            "practice": false
          },
          {
            "prompt": "Zwei gleiche Resistenzen gegen 12 Schaden?",
            "options": [
              "6",
              "3",
              "0"
            ],
            "id": "c09-l2-q4",
            "practice": false
          },
          {
            "prompt": "10 Feuer und 5 Stich, nur Feuerresistenz. Gesamtschaden?",
            "options": [
              "10",
              "7",
              "15"
            ],
            "id": "c09-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c09-l2"
      },
      {
        "title": "Liegend und festgehalten",
        "theory": "Liegend (Prone) erschwert eigene Angriffe; Angriffe gegen das Ziel haben innerhalb 5 ft. Vorteil, sonst Nachteil. Aufstehen kostet die Hälfte der Geschwindigkeit. Festgehalten (Grappled) setzt die Geschwindigkeit auf 0 und hat weitere Effekte nach 2024.",
        "example": "Eine Figur mit 30 ft. Bewegung benötigt 15 ft. zum Aufstehen.",
        "questions": [
          {
            "prompt": "Aufstehen bei Geschwindigkeit 30 ft. kostet?",
            "options": [
              "15 ft.",
              "30 ft.",
              "5 ft."
            ],
            "id": "c09-l3-q1",
            "practice": false
          },
          {
            "prompt": "Eigene Angriffe im Zustand Liegend?",
            "options": [
              "Nachteil",
              "Vorteil",
              "Immer kritisch"
            ],
            "id": "c09-l3-q2",
            "practice": false
          },
          {
            "prompt": "Angriff aus 5 ft. gegen Liegenden?",
            "options": [
              "Vorteil",
              "Nachteil",
              "Immer verfehlt"
            ],
            "id": "c09-l3-q3",
            "practice": false
          },
          {
            "prompt": "Geschwindigkeit bei Grappled?",
            "options": [
              "0",
              "Halbiert",
              "Verdoppelt"
            ],
            "id": "c09-l3-q4",
            "practice": false
          },
          {
            "prompt": "Du liegst und bist festgehalten mit Geschwindigkeit 0. Kannst du gewöhnlich aufstehen?",
            "options": [
              "Nein, solange Geschwindigkeit 0 ist",
              "Ja, kostenlos",
              "Ja, mit einem Goldstück"
            ],
            "id": "c09-l3-q5",
            "practice": true
          }
        ],
        "id": "c09-l3"
      },
      {
        "title": "Vergiftet, verängstigt und blind",
        "theory": "Vergiftet verursacht Nachteil auf Angriffe und Attributsproben. Verängstigt beeinträchtigt solche Würfe bei sichtbarer Furchtquelle und verhindert freiwillige Annäherung. Blindheit verhindert sichtabhängige Proben und beeinflusst Angriffe.",
        "example": "Eine vergiftete Figur greift mit Nachteil an; ein KON-Rettungswurf ist dadurch nicht automatisch betroffen.",
        "questions": [
          {
            "prompt": "Vergiftet: Angriffswurf?",
            "options": [
              "Nachteil",
              "Vorteil",
              "Automatisch 1"
            ],
            "id": "c09-l4-q1",
            "practice": false
          },
          {
            "prompt": "Vergiftet: Rettungswürfe automatisch mit Nachteil?",
            "options": [
              "Nein",
              "Ja",
              "Nur CHA"
            ],
            "id": "c09-l4-q2",
            "practice": false
          },
          {
            "prompt": "Verängstigt: freiwillig näher an die Furchtquelle?",
            "options": [
              "Nicht erlaubt",
              "Immer erlaubt",
              "Nur im Sprint"
            ],
            "id": "c09-l4-q3",
            "practice": false
          },
          {
            "prompt": "Blindheit: Sichtprobe möglich?",
            "options": [
              "Scheitert automatisch, wenn Sicht nötig ist",
              "Immer erfolgreich",
              "Nur mit W6"
            ],
            "id": "c09-l4-q4",
            "practice": false
          },
          {
            "prompt": "Du bist vergiftet und sollst normal KON retten. Was gilt allein durch Vergiftet?",
            "options": [
              "Kein automatischer Nachteil",
              "Immer Nachteil",
              "Automatischer Fehlschlag"
            ],
            "id": "c09-l4-q5",
            "practice": true
          }
        ],
        "id": "c09-l4"
      },
      {
        "title": "Handlungsunfähig und Erschöpfung",
        "theory": "Handlungsunfähig (Incapacitated) verhindert Aktionen, Bonusaktionen und Reaktionen, beendet Konzentration und hat weitere Folgen. Bewusstlosigkeit umfasst zusätzliche Einschränkungen. Erschöpfung 2024 reduziert W20-Tests um 2 je Stufe und Geschwindigkeit um 5 ft. je Stufe; Stufe 6 ist tödlich. 2014 verwendet andere Abstufungen.",
        "example": "Erschöpfung 2 bedeutet −4 auf W20-Tests und −10 ft. Geschwindigkeit.",
        "questions": [
          {
            "prompt": "Kann eine handlungsunfähige Figur reagieren?",
            "options": [
              "Nein",
              "Ja",
              "Nur einmal"
            ],
            "id": "c09-l5-q1",
            "practice": false
          },
          {
            "prompt": "Was geschieht mit Konzentration bei Handlungsunfähigkeit?",
            "options": [
              "Endet",
              "Bleibt immer",
              "Verdoppelt sich"
            ],
            "id": "c09-l5-q2",
            "practice": false
          },
          {
            "prompt": "Erschöpfung 1 in 2024: Malus auf W20-Tests?",
            "options": [
              "−2",
              "−1",
              "−5"
            ],
            "id": "c09-l5-q3",
            "practice": false
          },
          {
            "prompt": "Erschöpfung 3: Geschwindigkeitsabzug?",
            "options": [
              "15 ft.",
              "6 ft.",
              "3 ft."
            ],
            "id": "c09-l5-q4",
            "practice": false
          },
          {
            "prompt": "Geschwindigkeit 30 ft., Erschöpfung 2. Neue Geschwindigkeit?",
            "options": [
              "20 ft.",
              "26 ft.",
              "15 ft."
            ],
            "id": "c09-l5-q5",
            "practice": true
          }
        ],
        "id": "c09-l5"
      }
    ],
    "id": "c09"
  },
  {
    "title": "Rasten und Ressourcen",
    "lessons": [
      {
        "title": "Kurze Rast",
        "theory": "Eine kurze Rast dauert mindestens eine Stunde und dient der Erholung. Eine Figur kann Trefferwürfel ausgeben, um sich zu heilen, und erhält bestimmte Ressourcen zurück. Die konkrete Fähigkeit bestimmt die Anzahl.",
        "example": "Ein Trefferwürfel W8 zeigt 5; KON +2 ergibt 7 mögliche Heilung.",
        "questions": [
          {
            "prompt": "Mindestdauer kurze Rast?",
            "options": [
              "1 Stunde",
              "1 Minute",
              "8 Stunden"
            ],
            "id": "c10-l1-q1",
            "practice": false
          },
          {
            "prompt": "Was kannst du zur Heilung ausgeben?",
            "options": [
              "Trefferwürfel",
              "Zauber-SG",
              "Initiative"
            ],
            "id": "c10-l1-q2",
            "practice": false
          },
          {
            "prompt": "Werden alle Zauberplätze automatisch zurückgegeben?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Druiden"
            ],
            "id": "c10-l1-q3",
            "practice": false
          },
          {
            "prompt": "W8=4, KON +1: mögliche Heilung?",
            "options": [
              "5",
              "4",
              "3"
            ],
            "id": "c10-l1-q4",
            "practice": false
          },
          {
            "prompt": "Du hast 6/10 TP und würfelst 7 Heilung bei kurzer Rast. Neue TP?",
            "options": [
              "10",
              "13",
              "7"
            ],
            "id": "c10-l1-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c10-l1"
      },
      {
        "title": "Lange Rast",
        "theory": "Eine lange Rast dauert normalerweise mindestens acht Stunden mit mindestens sechs Stunden Schlaf für gewöhnliche Figuren. Nach 2024 erhältst du unter den Voraussetzungen alle TP und ausgegebenen Trefferwürfel zurück; Ressourcen folgen eigenen Regeln. 2014 hat abweichende Trefferwürfel-Erholung.",
        "example": "Ein Kämpfer mit 4 maximalen Trefferwürfeln und 0 verbleibenden erhält nach regulärer langer Rast 2024 alle 4 zurück.",
        "questions": [
          {
            "prompt": "Mindestdauer reguläre lange Rast?",
            "options": [
              "8 Stunden",
              "1 Stunde",
              "24 Stunden"
            ],
            "id": "c10-l2-q1",
            "practice": false
          },
          {
            "prompt": "Wie viele normale TP kehren zurück?",
            "options": [
              "Bis zum Maximum",
              "Nur 1",
              "Nur die Hälfte"
            ],
            "id": "c10-l2-q2",
            "practice": false
          },
          {
            "prompt": "Trefferwürfel nach langer Rast 2024?",
            "options": [
              "Alle ausgegebenen",
              "Immer nur einer",
              "Keine"
            ],
            "id": "c10-l2-q3",
            "practice": false
          },
          {
            "prompt": "Muss eine Figur zu Beginn normalerweise mindestens 1 TP haben?",
            "options": [
              "Ja",
              "Nein",
              "Immer volle TP"
            ],
            "id": "c10-l2-q4",
            "practice": false
          },
          {
            "prompt": "Du hast 2/5 Trefferwürfel vor abgeschlossener langer Rast 2024. Danach?",
            "options": [
              "5/5",
              "4/5",
              "2/5"
            ],
            "id": "c10-l2-q5",
            "practice": true
          }
        ],
        "id": "c10-l2"
      },
      {
        "title": "Klassenressourcen",
        "theory": "Klassenressourcen können Punkte oder Anwendungen sein. Ihre Erholung hängt von der Fähigkeit und Ausgabe ab. Ein Barbar 2024 gewinnt bei kurzer Rast eine verbrauchte Rage-Anwendung zurück, bei langer Rast alle. Auch Second Wind hat eigene Regeln.",
        "example": "Ein Barbar mit 0/2 Rage erhält nach einer kurzen Rast 1/2.",
        "questions": [
          {
            "prompt": "Sind alle Ressourcen identisch?",
            "options": [
              "Nein",
              "Ja",
              "Nur auf Stufe 1"
            ],
            "id": "c10-l3-q1",
            "practice": false
          },
          {
            "prompt": "Rage 2024: kurze Rast?",
            "options": [
              "Eine verbrauchte Anwendung zurück",
              "Immer alle",
              "Keine"
            ],
            "id": "c10-l3-q2",
            "practice": false
          },
          {
            "prompt": "Rage 2024: lange Rast?",
            "options": [
              "Alle Anwendungen",
              "Nur eine",
              "Keine"
            ],
            "id": "c10-l3-q3",
            "practice": false
          },
          {
            "prompt": "Wo steht die genaue Erholung?",
            "options": [
              "Merkmaltext",
              "Im Würfelbild",
              "Nur im Namen der Klasse"
            ],
            "id": "c10-l3-q4",
            "practice": false
          },
          {
            "prompt": "Barbar hat 1/2 Rage, beendet eine kurze Rast. Danach?",
            "options": [
              "2/2",
              "3/2",
              "1/2"
            ],
            "id": "c10-l3-q5",
            "practice": true
          }
        ],
        "id": "c10-l3"
      },
      {
        "title": "Magische Ressourcen",
        "theory": "Normale Zauberplätze regenerieren normalerweise bei langer Rast. Paktmagie des Hexenmeisters hat eine eigene Erholung bei kurzer oder langer Rast. Kostenlose Anwendungen können unabhängig von beiden sein. Achte auf den Merkmaltext.",
        "example": "Ein Hexenmeister mit verbrauchtem Paktplatz erhält ihn nach einer regulären kurzen Rast zurück.",
        "questions": [
          {
            "prompt": "Paktmagie erholt sich gewöhnlich wann?",
            "options": [
              "Kurze oder lange Rast",
              "Nur lange Rast",
              "Nie"
            ],
            "id": "c10-l4-q1",
            "practice": false
          },
          {
            "prompt": "Normale Zauberplätze regenerieren gewöhnlich wann?",
            "options": [
              "Lange Rast",
              "Nach jedem Zug",
              "Nach jedem Angriff"
            ],
            "id": "c10-l4-q2",
            "practice": false
          },
          {
            "prompt": "Sind kostenlose Anwendungen zwingend normale Plätze?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Grad 1"
            ],
            "id": "c10-l4-q3",
            "practice": false
          },
          {
            "prompt": "Wo verwaltest du diese Werte in unserem Projekt?",
            "options": [
              "D&D Beyond",
              "Im Charakterfindungstest",
              "Im Lexikon"
            ],
            "id": "c10-l4-q4",
            "practice": false
          },
          {
            "prompt": "Du hast einen kostenlosen Zauber und zwei Plätze. Du nutzt die kostenlose Anwendung. Normale Plätze danach?",
            "options": [
              "2",
              "1",
              "0"
            ],
            "id": "c10-l4-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c10-l4"
      },
      {
        "title": "Rast sinnvoll planen",
        "theory": "Rasten benötigen Zeit und einen geeigneten Ort. Die Spielleitung berücksichtigt Gefahren und Unterbrechungen. Nicht jede Rast ist in jeder Situation möglich. Sprich dich mit der Gruppe ab und prüfe auf D&D Beyond die zurückgewonnenen Ressourcen.",
        "example": "Vor dem nächsten Tempelraum sucht die Gruppe einen geschützten Rückzugsort.",
        "questions": [
          {
            "prompt": "Wer beurteilt Gefahren am Rastort?",
            "options": [
              "Spielleitung",
              "Würfelsimulator",
              "Charaktertest"
            ],
            "id": "c10-l5-q1",
            "practice": false
          },
          {
            "prompt": "Ist eine lange Rast mitten in jedem Kampf möglich?",
            "options": [
              "Nein",
              "Ja",
              "Nur mit W20=20"
            ],
            "id": "c10-l5-q2",
            "practice": false
          },
          {
            "prompt": "Was prüfst du nach der Rast?",
            "options": [
              "TP und Ressourcen",
              "Nur Spezies",
              "Nur Namen"
            ],
            "id": "c10-l5-q3",
            "practice": false
          },
          {
            "prompt": "Sind Unterbrechungen relevant?",
            "options": [
              "Ja",
              "Nein",
              "Nur bei Barden"
            ],
            "id": "c10-l5-q4",
            "practice": false
          },
          {
            "prompt": "Die Gruppe hat wenig Ressourcen und hört Gegner in der Nähe. Sinnvoller Plan?",
            "options": [
              "Rückzugsort suchen und Rast absprechen",
              "Sofort überall volle Werte eintragen",
              "Die Gegner ignorieren"
            ],
            "id": "c10-l5-q5",
            "practice": true
          }
        ],
        "id": "c10-l5"
      }
    ],
    "id": "c10"
  },
  {
    "title": "Rollenspiel und Erkundung",
    "lessons": [
      {
        "title": "Mit NPCs sprechen",
        "theory": "Sag der Spielleitung, was deine Figur erreichen will und wie sie vorgeht. Du kannst die Aussage direkt sprechen oder in dritter Person beschreiben. Überzeugen, Täuschen und Einschüchtern sind verschiedene Ansätze, die nicht immer dieselben Folgen haben.",
        "example": "Du erklärst der Händlerin ehrlich, warum ihr dringend Hilfe braucht.",
        "questions": [
          {
            "prompt": "Muss man eine Stimme nachahmen?",
            "options": [
              "Nein",
              "Ja",
              "Nur Barden"
            ],
            "id": "c11-l1-q1",
            "practice": false
          },
          {
            "prompt": "Welche Fertigkeit passt zu einer ehrlichen Bitte?",
            "options": [
              "Überzeugen",
              "Heimlichkeit",
              "Athletik"
            ],
            "id": "c11-l1-q2",
            "practice": false
          },
          {
            "prompt": "Welche Fertigkeit passt oft zu einer Lüge?",
            "options": [
              "Täuschen",
              "Heilkunde",
              "Akrobatik"
            ],
            "id": "c11-l1-q3",
            "practice": false
          },
          {
            "prompt": "Garantiert ein hoher Wurf jede Forderung?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei CHA 20"
            ],
            "id": "c11-l1-q4",
            "practice": false
          },
          {
            "prompt": "Eine Wache fürchtet um ihr Dorf. Was ist ein sinnvoller Gesprächseinstieg?",
            "options": [
              "Ihr Anliegen erfragen und Hilfe anbieten",
              "Ohne Anlass sofort würfeln",
              "Ihre Gedanken als Tatsache behaupten"
            ],
            "id": "c11-l1-q5",
            "practice": true
          }
        ],
        "id": "c11-l1"
      },
      {
        "title": "Hinweise und Wahrnehmung",
        "theory": "Wahrnehmung bemerkt Dinge, Nachforschungen können Hinweise untersuchen und Zusammenhänge erschließen. Die Spielleitung entscheidet, welche Probe sinnvoll ist. Eine genaue Beschreibung der Suche kann helfen.",
        "example": "Du bemerkst Kratzspuren mit Wahrnehmung und untersuchst ihren Verlauf mit Nachforschungen.",
        "questions": [
          {
            "prompt": "Welche Fertigkeit bemerkt häufig Geräusche?",
            "options": [
              "Wahrnehmung",
              "Religion",
              "Auftreten"
            ],
            "id": "c11-l2-q1",
            "practice": false
          },
          {
            "prompt": "Welche passt oft zum Analysieren eines Mechanismus?",
            "options": [
              "Nachforschungen",
              "Einschüchtern",
              "Tierkunde"
            ],
            "id": "c11-l2-q2",
            "practice": false
          },
          {
            "prompt": "Muss jede Suche dieselbe Fertigkeit nutzen?",
            "options": [
              "Nein",
              "Ja",
              "Nur Wahrnehmung"
            ],
            "id": "c11-l2-q3",
            "practice": false
          },
          {
            "prompt": "Wer nennt den SG?",
            "options": [
              "Spielleitung oder Regel",
              "Der Suchende immer",
              "Ein beliebiger NPC"
            ],
            "id": "c11-l2-q4",
            "practice": false
          },
          {
            "prompt": "Du siehst eine unauffällige Kante in der Wand. Was kannst du versuchen?",
            "options": [
              "Die Kante genauer untersuchen",
              "Automatisch alle Geheimtüren öffnen",
              "Einen Stufenaufstieg auslösen"
            ],
            "id": "c11-l2-q5",
            "practice": true
          }
        ],
        "id": "c11-l2"
      },
      {
        "title": "Heimlichkeit und Reise",
        "theory": "Verstecken setzt eine passende Gelegenheit voraus. 2024 hat die Aktion Verstecken konkrete Bedingungen und eine Probe; Sichtschutz, Gegner und Umgebung spielen eine Rolle. Reiseentscheidungen umfassen Route, Tempo, Ausrüstung und Gefahren.",
        "example": "Die Gruppe schleicht hinter einer dichten Hecke an einer Wache vorbei.",
        "questions": [
          {
            "prompt": "Ist Verstecken ohne passende Bedingungen garantiert?",
            "options": [
              "Nein",
              "Ja",
              "Nur mit DEX +5"
            ],
            "id": "c11-l3-q1",
            "practice": false
          },
          {
            "prompt": "Welche Fertigkeit passt häufig zum Schleichen?",
            "options": [
              "Heimlichkeit",
              "Religion",
              "Überzeugen"
            ],
            "id": "c11-l3-q2",
            "practice": false
          },
          {
            "prompt": "Was beeinflusst Reiseentscheidungen?",
            "options": [
              "Gelände und Gefahren",
              "Nur Klassenname",
              "Nur Haarfarbe"
            ],
            "id": "c11-l3-q3",
            "practice": false
          },
          {
            "prompt": "Kann lautes Verhalten Heimlichkeit gefährden?",
            "options": [
              "Ja",
              "Nein",
              "Nur im Dungeon"
            ],
            "id": "c11-l3-q4",
            "practice": false
          },
          {
            "prompt": "Ihr wollt ungesehen an einer offenen Wache vorbei. Was ist sinnvoll?",
            "options": [
              "Deckung suchen und Vorgehen beschreiben",
              "Unsichtbarkeit ohne Fähigkeit annehmen",
              "Automatisch Erfolg eintragen"
            ],
            "id": "c11-l3-q5",
            "practice": true
          }
        ],
        "id": "c11-l3"
      },
      {
        "title": "Zusammenarbeit und Hilfe",
        "theory": "Gemeinsame Pläne können Informationen und Fähigkeiten verbinden. Die Helfen-Aktion hat konkrete Voraussetzungen, etwa eine passende Übung für Hilfe bei einer Attributsprobe in 2024. Vorteil stapelt sich nicht. Klärt, wer die Probe ausführt.",
        "example": "Zwei Figuren untersuchen eine Maschine; die geübte Helferin unterstützt sinnvoll die andere.",
        "questions": [
          {
            "prompt": "Was kann passende Hilfe bei einer Probe geben?",
            "options": [
              "Vorteil",
              "Drei zusätzliche W20",
              "Automatischen Erfolg"
            ],
            "id": "c11-l4-q1",
            "practice": false
          },
          {
            "prompt": "Stapeln sich mehrere Vorteile?",
            "options": [
              "Nein",
              "Ja",
              "Immer bis fünf Würfel"
            ],
            "id": "c11-l4-q2",
            "practice": false
          },
          {
            "prompt": "Wer führt die unterstützte Probe aus?",
            "options": [
              "Die unterstützte Figur",
              "Jeder gleichzeitig zwingend",
              "Nur der Spielleiter"
            ],
            "id": "c11-l4-q3",
            "practice": false
          },
          {
            "prompt": "Muss Hilfe zur Aufgabe passen?",
            "options": [
              "Ja",
              "Nein",
              "Nur im Kampf"
            ],
            "id": "c11-l4-q4",
            "practice": false
          },
          {
            "prompt": "Zwei Verbündete helfen einer Probe jeweils mit Vorteil. Wie viele W20 insgesamt?",
            "options": [
              "2",
              "3",
              "4"
            ],
            "id": "c11-l4-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c11-l4"
      },
      {
        "title": "Entscheidungen und Konsequenzen",
        "theory": "Fehlschläge müssen nicht bedeuten, dass das Abenteuer endet. Sie können Kosten, Risiken oder neue Situationen erzeugen. Die Spielleitung beschreibt Konsequenzen, die Spieler reagieren darauf. Nicht jede Entscheidung verlangt einen Würfelwurf.",
        "example": "Ein gescheiterter Schlossversuch kostet Zeit, während eine Patrouille näher kommt.",
        "questions": [
          {
            "prompt": "Ist ein Fehlschlag immer Abenteuerende?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei SG 10"
            ],
            "id": "c11-l5-q1",
            "practice": false
          },
          {
            "prompt": "Was kann ein Fehlschlag kosten?",
            "options": [
              "Zeit oder neue Risiken",
              "Automatisch alle Stufen",
              "Immer sämtliches Gold"
            ],
            "id": "c11-l5-q2",
            "practice": false
          },
          {
            "prompt": "Wer beschreibt die Konsequenz?",
            "options": [
              "Spielleitung",
              "Der Würfel allein",
              "Nur der stärkste Charakter"
            ],
            "id": "c11-l5-q3",
            "practice": false
          },
          {
            "prompt": "Kann eine alternative Lösung sinnvoll sein?",
            "options": [
              "Ja",
              "Nein",
              "Nur außerhalb der Stadt"
            ],
            "id": "c11-l5-q4",
            "practice": false
          },
          {
            "prompt": "Eine Tür lässt sich nicht öffnen. Sinnvoller nächster Schritt?",
            "options": [
              "Andere Wege oder Werkzeuge besprechen",
              "Unendlich ohne Rücksprache neu würfeln",
              "Die Geschichte beenden"
            ],
            "id": "c11-l5-q5",
            "practice": true
          }
        ],
        "id": "c11-l5"
      }
    ],
    "id": "c11"
  },
  {
    "title": "D&D Beyond",
    "lessons": [
      {
        "title": "Konto und Charakterliste",
        "theory": "D&D Beyond dient in unserer Runde als maßgeblicher digitaler Charakterbogen. Öffne deine Charakterliste, melde dich mit deinem eigenen Konto an und wähle deine Figur. Das Archiv bietet nur Lernhilfen und Ideen; es synchronisiert keine Charakterdaten.",
        "example": "Über Charaktere → Meine Charaktere öffnest du den externen Dienst.",
        "questions": [
          {
            "prompt": "Wo liegen die tatsächlichen Charakterbögen?",
            "options": [
              "D&D Beyond",
              "Im PDF-Importer des Archivs",
              "Im Lernquiz"
            ],
            "id": "c12-l1-q1",
            "practice": false
          },
          {
            "prompt": "Synchronisiert das Archiv automatisch Charakterdaten?",
            "options": [
              "Nein",
              "Ja",
              "Nur offline"
            ],
            "id": "c12-l1-q2",
            "practice": false
          },
          {
            "prompt": "Was brauchst du für einen externen Dienst gewöhnlich?",
            "options": [
              "Internetverbindung und ggf. Konto",
              "Nur einen W20",
              "Eine lokale PDF-Datei"
            ],
            "id": "c12-l1-q3",
            "practice": false
          },
          {
            "prompt": "Solltest du das Passwort im Archiv eintragen?",
            "options": [
              "Nein",
              "Ja",
              "Nur beim Charaktertest"
            ],
            "id": "c12-l1-q4",
            "practice": false
          },
          {
            "prompt": "Du suchst deine gespeicherte Figur. Welcher Weg?",
            "options": [
              "Meine Charaktere auf D&D Beyond",
              "Würfelwerkstatt",
              "Abschlussprüfung"
            ],
            "id": "c12-l1-q5",
            "practice": true
          }
        ],
        "id": "c12-l1"
      },
      {
        "title": "Charaktererstellung",
        "theory": "Der offizielle Builder führt durch Klasse, Herkunft, Attribute und Ausrüstung. Die verfügbaren Inhalte hängen von Freischaltungen, gewählter Ausgabe und Kampagneneinstellungen ab. Prüfe jede Auswahl und kläre Regeln mit der Spielleitung.",
        "example": "Wähle erst eine erlaubte Klasse und anschließend passende Optionen im Builder.",
        "questions": [
          {
            "prompt": "Wo erstellst du deine Figur?",
            "options": [
              "Offizieller D&D-Beyond-Builder",
              "Lernfortschritt",
              "Offline-Status"
            ],
            "id": "c12-l2-q1",
            "practice": false
          },
          {
            "prompt": "Was beeinflusst auswählbare Inhalte?",
            "options": [
              "Freischaltungen und Einstellungen",
              "Nur Browserfarbe",
              "Nur Würfelgröße"
            ],
            "id": "c12-l2-q2",
            "practice": false
          },
          {
            "prompt": "Was prüfst du bei Attributen?",
            "options": [
              "Zugelassene Methode der Runde",
              "Nur die höchsten Werte",
              "Immer zufällige 20"
            ],
            "id": "c12-l2-q3",
            "practice": false
          },
          {
            "prompt": "Ist der Charaktervergleich ein verbindlicher Builder?",
            "options": [
              "Nein",
              "Ja",
              "Nur auf Stufe 1"
            ],
            "id": "c12-l2-q4",
            "practice": false
          },
          {
            "prompt": "Du findest eine gewünschte Unterklasse nicht. Was tust du?",
            "options": [
              "Ausgabe, Voraussetzungen und Freischaltung prüfen",
              "Passwort im Archiv eingeben",
              "Eine unbekannte Datei laden"
            ],
            "id": "c12-l2-q5",
            "practice": true
          }
        ],
        "id": "c12-l2"
      },
      {
        "title": "Charakterbogen lesen",
        "theory": "Im digitalen Bogen findest du Attribute, TP, RK, Initiative, Fertigkeiten, Angriffe, Zauber und Inventar. Je nach Gerät oder Layout sind Tabs anders angeordnet. Prüfe den konkreten Wert, statt ihn aus einer Lernfigur zu übernehmen.",
        "example": "Vor einem Angriff liest du den Angriffsbonus deiner eigenen Waffe ab.",
        "questions": [
          {
            "prompt": "Wo liest du deinen tatsächlichen Angriffsbonus?",
            "options": [
              "Eigenem Charakterbogen",
              "Beispielaufgabe",
              "Charaktertest-Ergebnis"
            ],
            "id": "c12-l3-q1",
            "practice": false
          },
          {
            "prompt": "Was bedeutet RK im Bogen?",
            "options": [
              "Rüstungsklasse",
              "Rastkonto",
              "Rundenkosten"
            ],
            "id": "c12-l3-q2",
            "practice": false
          },
          {
            "prompt": "Wo suchst du deine Ausrüstung?",
            "options": [
              "Inventar/Ausrüstung",
              "Abschlussprüfung",
              "Offline-Paket"
            ],
            "id": "c12-l3-q3",
            "practice": false
          },
          {
            "prompt": "Können mobile Tabs anders aussehen?",
            "options": [
              "Ja",
              "Nein",
              "Nur bei Zauberern"
            ],
            "id": "c12-l3-q4",
            "practice": false
          },
          {
            "prompt": "Deine Lernfigur hat +5 Angriff, deine eigene +3. Welchen Bonus verwendest du?",
            "options": [
              "+3 deiner Figur",
              "+5 aus dem Kurs",
              "+8 aus beiden"
            ],
            "id": "c12-l3-q5",
            "practice": true
          }
        ],
        "id": "c12-l3"
      },
      {
        "title": "Spielen und Ressourcen pflegen",
        "theory": "Während der Sitzung hältst du aktuelle TP, verbrauchte Zauberplätze, Fähigkeiten und Gegenstände auf D&D Beyond aktuell. Prüfe vor und nach Rasten, was wiederhergestellt wurde. Die Übungen des Archivs ändern deinen Charakterbogen nicht.",
        "example": "Nach einem Zauber trägst du den verbrauchten Platz im tatsächlichen Bogen ein.",
        "questions": [
          {
            "prompt": "Wo ziehst du tatsächlichen Schaden ab?",
            "options": [
              "D&D Beyond",
              "Im Lernquiz",
              "Im Charaktervergleich"
            ],
            "id": "c12-l4-q1",
            "practice": false
          },
          {
            "prompt": "Ändert eine Lernübung deinen echten Bogen?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Online-Nutzung"
            ],
            "id": "c12-l4-q2",
            "practice": false
          },
          {
            "prompt": "Was prüfst du nach einer Rast?",
            "options": [
              "Wiederhergestellte Ressourcen",
              "Nur Profilbild",
              "Nur Gold"
            ],
            "id": "c12-l4-q3",
            "practice": false
          },
          {
            "prompt": "Solltest du denselben Platz doppelt abziehen?",
            "options": [
              "Nein",
              "Ja",
              "Immer bei Zaubern"
            ],
            "id": "c12-l4-q4",
            "practice": false
          },
          {
            "prompt": "Du hast zwei Plätze und wirkst einen regulären Zauber. Was dokumentierst du?",
            "options": [
              "Einen Platz verbraucht",
              "Zwei Plätze verbraucht",
              "Einen neuen Platz erhalten"
            ],
            "id": "c12-l4-q5",
            "practice": true
          }
        ],
        "id": "c12-l4"
      },
      {
        "title": "Level-up und Kampagne",
        "theory": "Bei einem angekündigten Stufenaufstieg aktualisierst du die Figur im Builder. Prüfe neue Merkmale, TP, Zauber und Auswahlentscheidungen. Eine Kampagneneinladung kommt von deiner Spielleitung; teile nur die benötigten Informationen. Das Archiv braucht keinen Reimport.",
        "example": "Die Spielleitung kündigt Stufe 2 an; du passt den Bogen an und prüfst die neuen Fähigkeiten.",
        "questions": [
          {
            "prompt": "Wer kündigt Meilensteinaufstieg an?",
            "options": [
              "Spielleitung",
              "Lernakademie automatisch",
              "Offline-Paket"
            ],
            "id": "c12-l5-q1",
            "practice": false
          },
          {
            "prompt": "Musst du danach eine PDF ins Archiv importieren?",
            "options": [
              "Nein",
              "Ja",
              "Nur bei Magie"
            ],
            "id": "c12-l5-q2",
            "practice": false
          },
          {
            "prompt": "Was überprüfst du nach Level-up?",
            "options": [
              "Neue Fähigkeiten und Werte",
              "Nur Namen",
              "Nur Browsercache"
            ],
            "id": "c12-l5-q3",
            "practice": false
          },
          {
            "prompt": "Wer stellt eine Kampagneneinladung bereit?",
            "options": [
              "Spielleitung",
              "Würfelsimulator",
              "Ein zufälliger NPC"
            ],
            "id": "c12-l5-q4",
            "practice": false
          },
          {
            "prompt": "Deine Spielleitung sagt Stufe 3 und neue Unterklasse. Wo erledigst du die Auswahl?",
            "options": [
              "In D&D Beyond",
              "Im Archiv-Quiz",
              "Im Backup-Menü"
            ],
            "id": "c12-l5-q5",
            "practice": true
          }
        ],
        "id": "c12-l5"
      }
    ],
    "id": "c12"
  },
  {
    "title": "Abschlussprüfung und Wiederholung",
    "lessons": [
      {
        "title": "Fallstudie: Die Waldbrücke",
        "theory": "Wiederhole Proben, SG und Zusammenarbeit. Ein Erfolg erreicht mindestens den SG. Vorteil verwendet den höheren Würfel. Die Gruppe kann auch alternative Wege suchen.",
        "example": "Eine Heldin balanciert über eine Brücke, während ein Verbündeter sie absichert.",
        "questions": [
          {
            "prompt": "W20=10, Bonus +3, SG 13?",
            "options": [
              "Erfolg",
              "Fehlschlag",
              "Kritisch"
            ],
            "id": "c13-l1-q1",
            "practice": false
          },
          {
            "prompt": "Mit Vorteil fallen 5 und 12. Welcher zählt?",
            "options": [
              "12",
              "5",
              "17"
            ],
            "id": "c13-l1-q2",
            "practice": false
          },
          {
            "prompt": "DEX +2 und Übung +2: Bonus?",
            "options": [
              "+4",
              "+2",
              "+6"
            ],
            "id": "c13-l1-q3",
            "practice": false
          },
          {
            "prompt": "Bei misslungener Probe: sinnvolles Vorgehen?",
            "options": [
              "Konsequenz aufnehmen und neu planen",
              "Zwingend das Spiel beenden",
              "Immer Ergebnis ändern"
            ],
            "id": "c13-l1-q4",
            "practice": false
          },
          {
            "prompt": "Mit Vorteil 7 und 16, Bonus +2, SG 17. Ergebnis?",
            "options": [
              "Erfolg mit 18",
              "Fehlschlag mit 9",
              "Erfolg mit 25"
            ],
            "id": "c13-l1-q5",
            "practice": true
          }
        ],
        "id": "c13-l1"
      },
      {
        "title": "Fallstudie: Die Ruinenwache",
        "theory": "Wiederhole Initiative, Bewegung, Angriff und kritischen Schaden. Die Wache ist ein Übungsgegner, nicht Teil eines gespeicherten Charakterbogens.",
        "example": "Eine Heldin hat Angriff +4 und 1W6+2 Schaden, der Gegner RK 13.",
        "questions": [
          {
            "prompt": "W20=9, Bonus +4 gegen RK 13?",
            "options": [
              "Trifft",
              "Verfehlt",
              "Immer kritisch"
            ],
            "id": "c13-l2-q1",
            "practice": false
          },
          {
            "prompt": "Natürliche 1 gegen RK 13?",
            "options": [
              "Verfehlt",
              "Trifft",
              "Doppelter Schaden"
            ],
            "id": "c13-l2-q2",
            "practice": false
          },
          {
            "prompt": "Kritischer Schaden bei 1W6+2?",
            "options": [
              "2W6+2",
              "2W6+4",
              "1W6+4"
            ],
            "id": "c13-l2-q3",
            "practice": false
          },
          {
            "prompt": "30 ft. Bewegung, 20 ft. genutzt. Rest?",
            "options": [
              "10 ft.",
              "20 ft.",
              "0 ft."
            ],
            "id": "c13-l2-q4",
            "practice": false
          },
          {
            "prompt": "Kritischer Angriff: Würfel 3 und 5, Bonus +2. Schaden?",
            "options": [
              "10",
              "12",
              "8"
            ],
            "id": "c13-l2-q5",
            "practice": true,
            "numeric": true
          }
        ],
        "id": "c13-l2"
      },
      {
        "title": "Fallstudie: Das magische Siegel",
        "theory": "Wiederhole Zauber-SG, Konzentration und Plätze. Magie benötigt passende Regeln; ein Konzentrationseffekt kann durch Schaden enden.",
        "example": "Eine Druidin hat WEI +4, Übung +2 und zwei Plätze Grad 1.",
        "questions": [
          {
            "prompt": "Zauberangriff der Druidin?",
            "options": [
              "+6",
              "+4",
              "+14"
            ],
            "id": "c13-l3-q1",
            "practice": false
          },
          {
            "prompt": "Zauber-SG der Druidin?",
            "options": [
              "14",
              "6",
              "16"
            ],
            "id": "c13-l3-q2",
            "practice": false
          },
          {
            "prompt": "Ein Platz verbraucht. Rest?",
            "options": [
              "1",
              "2",
              "0"
            ],
            "id": "c13-l3-q3",
            "practice": false
          },
          {
            "prompt": "Konzentration bei 28 Schaden: SG?",
            "options": [
              "14",
              "10",
              "28"
            ],
            "id": "c13-l3-q4",
            "practice": false
          },
          {
            "prompt": "Ein neuer Konzentrationszauber wird gewirkt. Was passiert mit dem alten?",
            "options": [
              "Er endet",
              "Beide laufen immer",
              "Er wird automatisch stärker"
            ],
            "id": "c13-l3-q5",
            "practice": true
          }
        ],
        "id": "c13-l3"
      },
      {
        "title": "Fallstudie: Die sichere Rast",
        "theory": "Wiederhole temporäre TP, Heilung und Rastressourcen. Nicht jede Ressource kehrt bei jeder Rast zurück; lies den Merkmaltext.",
        "example": "Die Gruppe erreicht ein sicheres Lager und überprüft ihre Werte.",
        "questions": [
          {
            "prompt": "10 TP, 4 temporäre TP, 6 Schaden. Aktuelle TP?",
            "options": [
              "8",
              "4",
              "10"
            ],
            "id": "c13-l4-q1",
            "practice": false
          },
          {
            "prompt": "8/12 TP und 7 Heilung. Danach?",
            "options": [
              "12",
              "15",
              "8"
            ],
            "id": "c13-l4-q2",
            "practice": false
          },
          {
            "prompt": "Rage 2024 bei 0/2 nach kurzer Rast?",
            "options": [
              "1/2",
              "2/2",
              "0/2"
            ],
            "id": "c13-l4-q3",
            "practice": false
          },
          {
            "prompt": "Paktmagie erholt sich normalerweise bei?",
            "options": [
              "Kurzer oder langer Rast",
              "Nur nach Level-up",
              "Keiner Rast"
            ],
            "id": "c13-l4-q4",
            "practice": false
          },
          {
            "prompt": "Ein Charakter mit 1/4 Trefferwürfeln schließt reguläre lange Rast 2024 ab. Danach?",
            "options": [
              "4/4",
              "3/4",
              "1/4"
            ],
            "id": "c13-l4-q5",
            "practice": true
          }
        ],
        "id": "c13-l4"
      },
      {
        "title": "Prüfungsstrategie",
        "theory": "Lies Aufgaben genau, unterscheide Attribut, Übung, SG, RK und Schadenswürfel. Wiederhole unsichere Themen. Die Abschlussprüfung zieht Fragen aus den ersten zwölf Kapiteln; ihr Ergebnis ist eine Lernhilfe und kein offizieller D&D-Nachweis.",
        "example": "Vor einem Wurf prüfst du zuerst, welche Art von Wurf verlangt ist.",
        "questions": [
          {
            "prompt": "Was addierst du zu einem gewöhnlichen Angriff bei Waffenübung?",
            "options": [
              "Attributsmodifikator und Übungsbonus",
              "Nur Zauber-SG",
              "Gold"
            ],
            "id": "c13-l5-q1",
            "practice": false
          },
          {
            "prompt": "Wird Übung beim gewöhnlichen Waffenschaden addiert?",
            "options": [
              "Nein",
              "Ja",
              "Immer doppelt"
            ],
            "id": "c13-l5-q2",
            "practice": false
          },
          {
            "prompt": "Wo findest du konkrete Sonderregeln deiner Figur?",
            "options": [
              "Merkmaltext und D&D Beyond",
              "Nur Würfelwerkstatt",
              "Nur Abschlussprüfung"
            ],
            "id": "c13-l5-q3",
            "practice": false
          },
          {
            "prompt": "Was tun bei einem Fehler in der Prüfung?",
            "options": [
              "Erklärung lesen und wiederholen",
              "Figur löschen",
              "Alle Antworten zufällig ändern"
            ],
            "id": "c13-l5-q4",
            "practice": false
          },
          {
            "prompt": "Du kennst eine Regel nicht sicher. Was ist am Tisch sinnvoll?",
            "options": [
              "Originalregel prüfen oder Spielleitung fragen",
              "Eine Regel erfinden und als sicher ausgeben",
              "Immer einen W100 werfen"
            ],
            "id": "c13-l5-q5",
            "practice": true
          }
        ],
        "id": "c13-l5"
      }
    ],
    "id": "c13"
  }
];
root.DDAcademyCourse=chapters;if(typeof module!=="undefined")module.exports=chapters;
})(typeof window!=="undefined"?window:globalThis);

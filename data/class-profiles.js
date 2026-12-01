window.CLASS_PROFILES = {
  "Barbarian": {
    "armor": "Leicht, mittel, Schilde; auch ohne Rüstung",
    "weapons": "Einfache und Kriegswaffen",
    "saves": "Stärke, Konstitution",
    "magic": "Keine Grundklassen-Zauber",
    "core": [
      "Rage: Wut stärkt körperliche Angriffe und schützt vor vielen physischen Schäden",
      "Unarmored Defense: Verteidigung ohne Rüstung",
      "Reckless Attack: ab 2 offensiv auf Kosten der Sicherheit"
    ],
    "strength": "Robust, direkter Nahkampf, wenige Entscheidungen",
    "limit": "Wut begrenzt; auf Distanz weniger flexibel; Wut verhindert Zaubern und Konzentration",
    "turn": "Wut aktivieren, mit einer Waffe angreifen, Verbündete abschirmen.",
    "equipment": "Streitaxt, Handäxte, Entdeckerausrüstung",
    "concept": "Eine Wächterin eines uralten Drachenhains",
    "ratings": [
      5,
      2,
      0,
      0,
      5,
      4,
      5
    ],
    "levels": {
      "1": "Wut, Waffenmeisterschaft, rüstungslose Verteidigung",
      "2": "Riskanter Angriff, Gefahrensinn",
      "3": "Pfad und Urwissen",
      "5": "Zusatzangriff, schnelle Bewegung",
      "7": "Instinkt und schneller Vorstoß",
      "9": "Brutaler Schlag",
      "11": "Unermüdliche Wut",
      "13": "Brutaler Schlag verbessert",
      "15": "Anhaltende Wut",
      "17": "Brutaler Schlag verbessert",
      "18": "Unbezwingbare Stärke",
      "20": "Urzeitlicher Champion"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      10,
      14
    ],
    "image": "assets/classes/barbarian.svg",
    "spellIdeas": "Keine eigenen Klassenzauber; nutze Wut und passende Waffenmeisterschaft."
  },
  "Bard": {
    "armor": "Leichte Rüstung",
    "weapons": "Einfache Waffen",
    "saves": "Geschicklichkeit, Charisma",
    "magic": "Vollzauberklasse (CH); Zauber und Inspiration",
    "core": [
      "Bardic Inspiration: stärkt Würfe von Freunden",
      "Spellcasting: vielseitige Magie",
      "Expertise: ab 2 besonders gute Fertigkeiten"
    ],
    "strength": "Gesellschaftliche Szenen, Unterstützung, flexible Zauber",
    "limit": "Begrenzte Ressourcen und Konzentration; weniger direkte Robustheit",
    "turn": "Eine Verbündete inspirieren und einen passenden Kontroll- oder Heilzauber einsetzen.",
    "equipment": "Leichte Rüstung, Dolche, Musikinstrument",
    "concept": "Eine Sängerin, die alte Drachenlieder sammelt",
    "ratings": [
      2,
      2,
      5,
      4,
      2,
      5,
      3
    ],
    "levels": {
      "1": "Inspiration, Zauber",
      "2": "Expertise, Alleskönner",
      "3": "Kolleg",
      "5": "Inspiration erholt sich leichter",
      "7": "Gegencharme",
      "9": "Weitere Expertise",
      "10": "Magische Geheimnisse",
      "18": "Überragende Inspiration",
      "20": "Worte der Schöpfung"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      14
    ],
    "image": "assets/classes/bard.svg",
    "spellIdeas": "Healing Word (Heilung), Vicious Mockery (Schaden und Störung), Faerie Fire (Unterstützung)."
  },
  "Cleric": {
    "armor": "Leicht, mittel, Schilde; schwere Rüstung mit passender Divine Order",
    "weapons": "Einfache Waffen; Kriegswaffen mit Protector",
    "saves": "Weisheit, Charisma",
    "magic": "Vollzauberklasse (WE); Zauber vorbereiten",
    "core": [
      "Divine Order: magischer oder kämpferischer Schwerpunkt",
      "Channel Divinity: göttliche Kraft ab 2",
      "Heil- und Schutzzauber"
    ],
    "strength": "Heilung, Schutz, gute Vielseitigkeit",
    "limit": "Viele Zauberentscheidungen; Konzentration und Ressourcen",
    "turn": "Verbündete schützen, Gegner mit einem Zauber angreifen oder Verletzte heilen.",
    "equipment": "Schild, Rüstung, heiliges Symbol",
    "concept": "Eine Priesterin eines freundlichen Sternendrachen",
    "ratings": [
      3,
      2,
      5,
      5,
      4,
      3,
      3
    ],
    "levels": {
      "1": "Zauber, göttliche Ordnung",
      "2": "Göttliche Macht kanalisieren",
      "3": "Domäne",
      "5": "Untote mit göttlicher Macht schädigen",
      "7": "Gesegnete Schläge",
      "10": "Göttliches Eingreifen",
      "14": "Gesegnete Schläge verbessert",
      "20": "Verbessertes göttliches Eingreifen"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      17
    ],
    "image": "assets/classes/cleric.svg",
    "spellIdeas": "Bless (Unterstützung), Cure Wounds (Heilung), Sacred Flame (Schaden)."
  },
  "Druid": {
    "armor": "Leicht, Schilde; mittel mit Warden",
    "weapons": "Einfache Waffen; Kriegswaffen mit Warden",
    "saves": "Intelligenz, Weisheit",
    "magic": "Vollzauberklasse (WE); Zauber vorbereiten",
    "core": [
      "Primal Order: Naturmagie oder kämpferische Ausrichtung",
      "Wild Shape: ab 2 Tiergestalt",
      "Naturzauber für Kontrolle und Heilung"
    ],
    "strength": "Erkundung, Tiergestalten, Gelände und Heilung",
    "limit": "Tierwerte und Zauberauswahl erhöhen Aufwand",
    "turn": "Gelände mit Magie kontrollieren oder in Tiergestalt erkunden.",
    "equipment": "Druidenfokus, leichte Rüstung, Stab",
    "concept": "Eine Hüterin eines Waldes mit schlafenden Drachen",
    "ratings": [
      2,
      2,
      5,
      4,
      3,
      5,
      2
    ],
    "levels": {
      "1": "Zauber, Druidisch, Urordnung",
      "2": "Tiergestalt, Wild Companion",
      "3": "Zirkel",
      "5": "Wild Resurgence",
      "7": "Elementare Wut",
      "15": "Elementare Wut verbessert",
      "18": "Zaubern in Tiergestalt",
      "20": "Erzdruide"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      10,
      14
    ],
    "image": "assets/classes/druid.svg",
    "spellIdeas": "Entangle (Geländekontrolle), Goodberry (Versorgung), Produce Flame (Licht und Schaden)."
  },
  "Fighter": {
    "armor": "Alle Rüstungen, Schilde",
    "weapons": "Einfache und Kriegswaffen",
    "saves": "Stärke, Konstitution",
    "magic": "Keine Grundklassen-Zauber; Eldritch Knight lernt Magie",
    "core": [
      "Fighting Style: Kampfstil wählen",
      "Second Wind: eigene Erholung",
      "Weapon Mastery: Waffeneigenschaften",
      "Action Surge: ab 2 zusätzliche Aktion"
    ],
    "strength": "Zuverlässige Angriffe, flexible Ausrüstung, Verteidigung",
    "limit": "Weniger magische Lösungen ohne passende Unterklasse",
    "turn": "Mit Waffe angreifen, bei Bedarf Second Wind oder Action Surge nutzen.",
    "equipment": "Schwert und Schild oder Langbogen, passende Rüstung",
    "concept": "Eine elfische Grenzwächterin auf Drachenpatrouille",
    "ratings": [
      5,
      5,
      0,
      0,
      5,
      3,
      5
    ],
    "levels": {
      "1": "Kampfstil, Second Wind, Waffenmeisterschaft",
      "2": "Action Surge, Tactical Mind",
      "3": "Archetyp",
      "5": "Zusatzangriff, Tactical Shift",
      "9": "Indomitable, Tactical Master",
      "11": "Zwei Zusatzangriffe",
      "13": "Studied Attacks, Indomitable verbessert",
      "17": "Action Surge und Indomitable verbessert",
      "20": "Drei Zusatzangriffe"
    },
    "asi": [
      4,
      6,
      8,
      12,
      14,
      16
    ],
    "sublevels": [
      3,
      7,
      10,
      15,
      18
    ],
    "image": "assets/classes/fighter.svg",
    "spellIdeas": "Ohne Grundklassenzauber; als Eldritch Knight später z. B. Shield."
  },
  "Monk": {
    "armor": "Keine",
    "weapons": "Einfache Nahkampfwaffen, leichte Kriegs-Nahkampfwaffen",
    "saves": "Stärke, Geschicklichkeit",
    "magic": "Keine Grundklassen-Zauber; übernatürliche Fokusfähigkeiten",
    "core": [
      "Martial Arts: waffenlose Angriffe",
      "Unarmored Defense: GE und WE schützen",
      "Focus: ab 2 zusätzliche Techniken"
    ],
    "strength": "Mobilität, Kontrolle, viele Schläge",
    "limit": "Fokus begrenzt; Positionierung wichtig; keine Rüstung",
    "turn": "Angreifen, Bonusaktion für weitere Schläge oder Bewegung einsetzen.",
    "equipment": "Kampfstab, Wurfdolche, Reiseausrüstung",
    "concept": "Eine Schülerin eines Klosters der Winddrachen",
    "ratings": [
      4,
      2,
      1,
      1,
      3,
      4,
      3
    ],
    "levels": {
      "1": "Kampfkunst, rüstungslose Verteidigung",
      "2": "Fokus, schnelle Bewegung, Uncanny Metabolism",
      "3": "Tradition, Angriffe ablenken",
      "4": "Langsamer Fall",
      "5": "Zusatzangriff, Betäubender Schlag",
      "6": "Kraftvolle Schläge",
      "7": "Evasion",
      "9": "Akrobatische Bewegung",
      "10": "Verbesserter Fokus, Selbstwiederherstellung",
      "13": "Energie ablenken",
      "14": "Disziplinierter Überlebender",
      "15": "Perfekter Fokus",
      "18": "Überragende Verteidigung",
      "20": "Körper und Geist"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      11,
      17
    ],
    "image": "assets/classes/monk.svg",
    "spellIdeas": "Fokus-Techniken statt Zauberplätzen; Unterklassen können weitere übernatürliche Optionen bieten."
  },
  "Paladin": {
    "armor": "Alle Rüstungen, Schilde",
    "weapons": "Einfache und Kriegswaffen",
    "saves": "Weisheit, Charisma",
    "magic": "Halbzauberklasse (CH); ab Stufe 1",
    "core": [
      "Lay on Hands: Heilpool",
      "Weapon Mastery: Waffen beherrschen",
      "Divine Smite: ab 2 göttlicher Trefferzauber"
    ],
    "strength": "Nahkampf, Schutz, Heilung, Auren",
    "limit": "Mehrere wichtige Attribute; begrenzte Zauberplätze; oft Nahkampf",
    "turn": "Angreifen und bei Bedarf Smite einsetzen; Verletzte mit Handauflegen versorgen.",
    "equipment": "Schwert, Schild, schwere Rüstung, heiliges Symbol",
    "concept": "Eine Ritterin, die einem Drachenei Schutz geschworen hat",
    "ratings": [
      5,
      2,
      3,
      4,
      5,
      3,
      3
    ],
    "levels": {
      "1": "Handauflegen, Zauber, Waffenmeisterschaft",
      "2": "Kampfstil, göttliches Niederstrecken",
      "3": "Schwur, Channel Divinity",
      "5": "Zusatzangriff, treues Reittier",
      "6": "Schutzaura",
      "9": "Feinde abschwören",
      "10": "Mut-Aura",
      "11": "Strahlende Schläge",
      "14": "Wiederherstellende Berührung",
      "18": "Aura-Reichweite wächst"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      7,
      15,
      20
    ],
    "image": "assets/classes/paladin.svg",
    "spellIdeas": "Bless (Unterstützung), Cure Wounds (Heilung), Divine Smite ab Stufe 2."
  },
  "Ranger": {
    "armor": "Leicht, mittel, Schilde",
    "weapons": "Einfache und Kriegswaffen",
    "saves": "Stärke, Geschicklichkeit",
    "magic": "Halbzauberklasse (WE); ab Stufe 1",
    "core": [
      "Favored Enemy: Hunter’s Mark besonders verfügbar",
      "Weapon Mastery: Waffentechniken",
      "Deft Explorer: Expertise ab 2"
    ],
    "strength": "Fernkampf, Wildnis, Verfolgung, begrenzte Magie",
    "limit": "Konzentration konkurriert zwischen Zaubern; Begleiter erfordern Aufmerksamkeit",
    "turn": "Hunter’s Mark bei Bedarf nutzen und mit Bogen oder Nahkampfwaffe angreifen.",
    "equipment": "Langbogen, Klingen, Reiseausrüstung",
    "concept": "Eine Spurenleserin, die verschwundene Drachen sucht",
    "ratings": [
      4,
      5,
      3,
      2,
      3,
      5,
      3
    ],
    "levels": {
      "1": "Zauber, bevorzugter Feind, Waffenmeisterschaft",
      "2": "Kampfstil, Deft Explorer",
      "3": "Archetyp",
      "5": "Zusatzangriff",
      "6": "Beweglichkeit",
      "9": "Expertise",
      "10": "Unermüdlich",
      "13": "Relentless Hunter",
      "14": "Nature’s Veil",
      "17": "Precise Hunter",
      "18": "Wilde Sinne",
      "20": "Foe Slayer"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      7,
      11,
      15
    ],
    "image": "assets/classes/ranger.svg",
    "spellIdeas": "Hunter’s Mark (Jagd), Goodberry (Versorgung), Entangle (Kontrolle)."
  },
  "Rogue": {
    "armor": "Leichte Rüstung",
    "weapons": "Einfache Waffen, Kriegswaffen mit Finesse oder Light",
    "saves": "Geschicklichkeit, Intelligenz",
    "magic": "Keine Grundklassen-Zauber; Arcane Trickster lernt Magie",
    "core": [
      "Sneak Attack: Zusatzschaden bei geeigneten Voraussetzungen",
      "Expertise: zwei Übungsboni verdoppeln",
      "Cunning Action: ab 2 flexible Bonusaktion"
    ],
    "strength": "Fertigkeiten, Heimlichkeit, präzise Treffer",
    "limit": "Weniger Trefferpunkte; braucht günstige Position oder Verbündete",
    "turn": "Mit passender Waffe Sneak Attack ermöglichen, danach verstecken oder zurückziehen.",
    "equipment": "Rapier oder Dolche, Kurzbogen, Diebeswerkzeug",
    "concept": "Eine Schatzsucherin in vergessenen Elfenruinen",
    "ratings": [
      4,
      4,
      0,
      0,
      2,
      5,
      4
    ],
    "levels": {
      "1": "Expertise, Hinterhältiger Angriff, Diebeszeichen, Waffenmeisterschaft",
      "2": "Listige Aktion",
      "3": "Archetyp, Steady Aim",
      "5": "Uncanny Dodge, Cunning Strike",
      "6": "Expertise",
      "7": "Evasion, Reliable Talent",
      "11": "Improved Cunning Strike",
      "14": "Devious Strikes",
      "15": "Slippery Mind",
      "18": "Elusive",
      "20": "Stroke of Luck"
    },
    "asi": [
      4,
      8,
      10,
      12,
      16
    ],
    "sublevels": [
      3,
      9,
      13,
      17
    ],
    "image": "assets/classes/rogue.svg",
    "spellIdeas": "Ohne Grundklassenzauber; als Arcane Trickster später z. B. Mage Hand."
  },
  "Sorcerer": {
    "armor": "Keine",
    "weapons": "Einfache Waffen",
    "saves": "Konstitution, Charisma",
    "magic": "Vollzauberklasse (CH); ausgewählte Zauber",
    "core": [
      "Innate Sorcery: angeborene Magie kurz verstärken",
      "Sorcery Points und Metamagic ab 2: Zauber verändern"
    ],
    "strength": "Mächtige, flexible Magie in spezialisierten Bereichen",
    "limit": "Wenig Rüstung und Trefferpunkte; begrenzte Zauberauswahl; Punkte verwalten",
    "turn": "Aus sicherer Entfernung einen Zauber einsetzen und passende Metamagie nutzen.",
    "equipment": "Arkaner Fokus, leichte Reiseausrüstung, Dolch",
    "concept": "Eine Abenteurerin mit Drachenmagie im Blut",
    "ratings": [
      1,
      4,
      5,
      1,
      1,
      3,
      2
    ],
    "levels": {
      "1": "Zauber, angeborene Magie",
      "2": "Magiequelle, Metamagie",
      "3": "Ursprung",
      "5": "Sorcerous Restoration",
      "7": "Sorcery Incarnate",
      "20": "Arcane Apotheosis"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      14,
      18
    ],
    "image": "assets/classes/sorcerer.svg",
    "spellIdeas": "Fire Bolt (Schaden), Shield (Schutz), Magic Missile (Schaden)."
  },
  "Warlock": {
    "armor": "Leichte Rüstung",
    "weapons": "Einfache Waffen",
    "saves": "Weisheit, Charisma",
    "magic": "Paktmagie (CH); wenige Plätze, kurze Rast; Mystic Arcanum ab 11",
    "core": [
      "Pact Magic: besondere Zauberplätze",
      "Eldritch Invocations: frei gewählte magische Kräfte ab 1",
      "Patron ab 3"
    ],
    "strength": "Zuverlässige Zaubertricks, flexible Pakte, Geschichte",
    "limit": "Wenige Zauberplätze gleichzeitig; Invocations und Rastplanung",
    "turn": "Eldritch Blast oder andere Paktfähigkeit einsetzen, Plätze für wichtige Momente sparen.",
    "equipment": "Leichte Rüstung, arkaner Fokus, einfache Waffe",
    "concept": "Eine Botin einer mächtigen Feenkönigin",
    "ratings": [
      2,
      5,
      5,
      1,
      2,
      4,
      3
    ],
    "levels": {
      "1": "Paktmagie, Invocations",
      "2": "Magical Cunning",
      "3": "Patron",
      "9": "Contact Patron",
      "11": "Mystic Arcanum Grad 6",
      "13": "Mystic Arcanum Grad 7",
      "15": "Mystic Arcanum Grad 8",
      "17": "Mystic Arcanum Grad 9",
      "20": "Eldritch Master"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      10,
      14
    ],
    "image": "assets/classes/warlock.svg",
    "spellIdeas": "Eldritch Blast (Schaden), Hex (Fluch), Armor of Agathys (Schutz)."
  },
  "Wizard": {
    "armor": "Keine",
    "weapons": "Einfache Waffen",
    "saves": "Intelligenz, Weisheit",
    "magic": "Vollzauberklasse (IN); Zauberbuch und vorbereitete Zauber",
    "core": [
      "Spellbook: Zauber sammeln",
      "Ritual Adept: Rituale aus dem Buch",
      "Arcane Recovery: begrenzte Zauberplätze zurückgewinnen"
    ],
    "strength": "Sehr vielseitige Magie, Rituale, Kontrolle",
    "limit": "Schutz und Trefferpunkte gering; Vorbereitung braucht Zeit",
    "turn": "Einen Kontrollzauber einsetzen, Abstand halten, Zauberbuch für Probleme nutzen.",
    "equipment": "Zauberbuch, arkaner Fokus, Stab",
    "concept": "Eine Forscherin der ältesten Drachenschrift",
    "ratings": [
      1,
      4,
      5,
      1,
      1,
      5,
      2
    ],
    "levels": {
      "1": "Zauberbuch, Rituale, arkane Erholung",
      "2": "Scholar",
      "3": "Schule",
      "5": "Memorize Spell",
      "18": "Spell Mastery",
      "20": "Signature Spells"
    },
    "asi": [
      4,
      8,
      12,
      16
    ],
    "sublevels": [
      3,
      6,
      10,
      14
    ],
    "image": "assets/classes/wizard.svg",
    "spellIdeas": "Mage Hand (Hilfe), Shield (Schutz), Magic Missile (Schaden), Find Familiar (Gefährte)."
  },
  "Artificer": {
    "armor": "Leicht, mittel, Schilde",
    "weapons": "Einfache Waffen; optionale Feuerwaffen nach SL",
    "saves": "Konstitution, Intelligenz",
    "magic": "Halbzauberklasse (IN), Tasha 2020; Zauber ab 1",
    "core": [
      "Magical Tinkering: kleine magische Effekte",
      "Infuse Item ab 2: Gegenstände verbessern",
      "Werkzeuge als Fokus"
    ],
    "strength": "Gegenstände, Unterstützung, flexible Spezialisierung",
    "limit": "Viele Entscheidungen; ältere Regeln müssen abgestimmt werden",
    "turn": "Zauber zur Unterstützung einsetzen und vorher Infusionen passend vorbereiten.",
    "equipment": "Werkzeuge, Rüstung, leichte Armbrust",
    "concept": "Eine Runenschmiedin, die Drachenreliquien repariert",
    "ratings": [
      3,
      3,
      4,
      3,
      4,
      4,
      2
    ],
    "levels": {
      "1": "Magische Tüftelei, Zauber",
      "2": "Infusionen",
      "3": "Spezialgebiet, Right Tool for the Job",
      "6": "Werkzeugexpertise",
      "7": "Flash of Genius",
      "10": "Magic Item Adept",
      "11": "Spell-Storing Item",
      "14": "Magic Item Savant",
      "18": "Magic Item Master",
      "20": "Soul of Artifice"
    },
    "asi": [
      4,
      8,
      12,
      16,
      19
    ],
    "sublevels": [
      3,
      5,
      9,
      15
    ],
    "image": "assets/classes/artificer.svg",
    "spellIdeas": "Mending (Reparatur), Cure Wounds (Heilung), Faerie Fire (Unterstützung)."
  }
};
window.SUBCLASS_PROFILES = {
  "Barbarian|Berserker": {
    "summary": "Wuchtige Angriffe und kompromisslose Offensive."
  },
  "Barbarian|Wild Heart": {
    "summary": "Tierinspirierte Wut mit wechselnden Schutz- und Bewegungsoptionen."
  },
  "Barbarian|World Tree": {
    "summary": "Mystische Wurzeln, die Verbündete schützen und Gegner positionieren."
  },
  "Barbarian|Zealot": {
    "summary": "Göttlich inspirierte Wut und unerschütterlicher Kampfgeist."
  },
  "Barbarian|Ancestral Guardian": {
    "summary": "Ahnengeister lenken Feinde von der Gruppe weg."
  },
  "Barbarian|Storm Herald": {
    "summary": "Eine elementare Aura bringt Hitze, Kälte oder Sturm in den Nahkampf."
  },
  "Barbarian|Beast": {
    "summary": "Während der Wut entstehen tierartige natürliche Waffen."
  },
  "Barbarian|Wild Magic": {
    "summary": "Unberechenbare magische Effekte begleiten die Wut."
  },
  "Bard|Dance": {
    "summary": "Tanz und Bewegung verbinden Unterstützung mit körperlicher Kunst."
  },
  "Bard|Glamour": {
    "summary": "Feenhafte Präsenz beeinflusst Gegner und hilft Verbündeten beim Umpositionieren."
  },
  "Bard|Lore": {
    "summary": "Wissen, zusätzliche Fertigkeiten und vielseitige Zauber prägen die Rolle."
  },
  "Bard|Valor": {
    "summary": "Kampfunterstützung und Waffeneinsatz ergänzen die Magie."
  },
  "Bard|College of Swords": {
    "summary": "Waffenmanöver verbinden Schwertkunst mit Inspiration."
  },
  "Bard|College of Whispers": {
    "summary": "Geheimnisse, Einschüchterung und psychologische Tricks prägen die Magie."
  },
  "Bard|College of Creation": {
    "summary": "Kreative Magie belebt oder erschafft Gegenstände."
  },
  "Bard|College of Eloquence": {
    "summary": "Überzeugungskraft und zuverlässige Inspiration stehen im Mittelpunkt."
  },
  "Bard|College of the Road": {
    "summary": "Eine reisende Person, die unterwegs unterschiedliche Talente entwickelt."
  },
  "Bard|College of Fleshweaving": {
    "summary": "Veränderung lebender Körper durch ungewöhnliche Magie; Details prüfen."
  },
  "Bard|College of Cuisine": {
    "summary": "Magische Mahlzeiten und gemeinschaftliche Unterstützung; Details prüfen."
  },
  "Cleric|Life": {
    "summary": "Heilung und Lebenserhalt sind der Schwerpunkt."
  },
  "Cleric|Light": {
    "summary": "Licht und Feuer helfen gegen Feinde und Dunkelheit."
  },
  "Cleric|Trickery": {
    "summary": "Täuschung, Ablenkung und Heimlichkeit ergänzen göttliche Magie."
  },
  "Cleric|War": {
    "summary": "Waffen und göttliche Kampfunterstützung."
  },
  "Cleric|Forge Domain": {
    "summary": "Schmiedehandwerk, Rüstung und Feuer stehen im Zentrum."
  },
  "Cleric|Grave Domain": {
    "summary": "Wacht über den Übergang zwischen Leben und Tod."
  },
  "Cleric|Order Domain": {
    "summary": "Befehle und Disziplin fördern koordinierte Aktionen."
  },
  "Cleric|Peace Domain": {
    "summary": "Magische Bindungen stärken Zusammenhalt und Schutz."
  },
  "Cleric|Twilight Domain": {
    "summary": "Dämmerlicht, Sicherheit und schützende Magie."
  },
  "Cleric|Community Domain": {
    "summary": "Schützt Gemeinschaften und fördert Zusammenarbeit."
  },
  "Cleric|Night Domain": {
    "summary": "Nacht, Träume und geheimnisvolle göttliche Kräfte."
  },
  "Cleric|Hunt Domain": {
    "summary": "Jagd und Verfolgung als göttlicher Auftrag; Details prüfen."
  },
  "Druid|Land": {
    "summary": "Zauber, die verschiedene natürliche Landschaften widerspiegeln."
  },
  "Druid|Moon": {
    "summary": "Stärkere Tiergestalten machen den Nahkampf attraktiv."
  },
  "Druid|Sea": {
    "summary": "Meereskräfte und elementare Naturmagie."
  },
  "Druid|Stars": {
    "summary": "Sternbilder verleihen magische Formen und Unterstützung."
  },
  "Druid|Circle of Dreams": {
    "summary": "Feenmagie, Erholung und Schutz auf Reisen."
  },
  "Druid|Circle of the Shepherd": {
    "summary": "Geister und beschworene Kreaturen unterstützen die Gruppe."
  },
  "Druid|Circle of Spores": {
    "summary": "Sporen und Verfall verbinden Natur mit unheimlicher Magie."
  },
  "Druid|Circle of Wildfire": {
    "summary": "Ein Feuergeist verkörpert Zerstörung und Erneuerung."
  },
  "Druid|Circle of the Hive": {
    "summary": "Insekten und Schwarmthemen; Details prüfen."
  },
  "Fighter|Battle Master": {
    "summary": "Taktische Manöver eröffnen zusätzliche Angriffs- und Schutzoptionen."
  },
  "Fighter|Champion": {
    "summary": "Direkte Waffenoffensive mit wenig Zusatzverwaltung."
  },
  "Fighter|Eldritch Knight": {
    "summary": "Waffenfertigkeit ergänzt durch arkane Zauber."
  },
  "Fighter|Psi Warrior": {
    "summary": "Psionische Kräfte unterstützen Angriffe und Schutz."
  },
  "Fighter|Arcane Archer": {
    "summary": "Magische Spezialschüsse für den Bogen."
  },
  "Fighter|Cavalier": {
    "summary": "Schützt Verbündete und bindet Gegner im Nahkampf."
  },
  "Fighter|Samurai": {
    "summary": "Disziplinierter, entschlossener Waffenkampf."
  },
  "Fighter|Rune Knight": {
    "summary": "Riesenrunen und magisches Wachstum."
  },
  "Fighter|Scofflaw": {
    "summary": "Improvisierter, unkonventioneller Kampfstil."
  },
  "Fighter|Sorrow Knight": {
    "summary": "Trauer und Verzweiflung als übernatürliche Waffe; Abo prüfen."
  },
  "Monk|Mercy": {
    "summary": "Kampfkunst kann heilen oder schädigen."
  },
  "Monk|Shadow": {
    "summary": "Dunkelheit, Heimlichkeit und schattenhafte Bewegung."
  },
  "Monk|Elements": {
    "summary": "Elementare Energie erweitert Reichweite und Angriffe."
  },
  "Monk|Open Hand": {
    "summary": "Waffenlose Techniken bringen Gegner aus dem Gleichgewicht."
  },
  "Monk|Drunken Master": {
    "summary": "Täuschende Bewegungen und unberechenbare Fußarbeit."
  },
  "Monk|Kensei": {
    "summary": "Disziplinierte Meisterschaft bestimmter Waffen."
  },
  "Monk|Sun Soul": {
    "summary": "Strahlende Energie und Fernangriffe."
  },
  "Monk|Astral Self": {
    "summary": "Ein astrales Abbild erweitert körperliche Kampffähigkeiten."
  },
  "Paladin|Ancients": {
    "summary": "Ein Schwur zum Schutz von Leben, Hoffnung und Natur."
  },
  "Paladin|Devotion": {
    "summary": "Ehrlichkeit, Pflicht und Schutz sind zentrale Ideale."
  },
  "Paladin|Glory": {
    "summary": "Heldentaten und körperliche Leistung inspirieren andere."
  },
  "Paladin|Vengeance": {
    "summary": "Verfolgt gefährliche Feinde mit Entschlossenheit."
  },
  "Paladin|Oath of Conquest": {
    "summary": "Beherrschung und Furcht kontrollieren Gegner."
  },
  "Paladin|Oath of Redemption": {
    "summary": "Friedliche Lösungen und Schutz vor unnötiger Gewalt."
  },
  "Paladin|Oath of the Watchers": {
    "summary": "Wacht über Grenzen zu anderen Existenzebenen."
  },
  "Paladin|Oath of the Harvest": {
    "summary": "Ernte und Verwertung von Monstern als Schwur; Details prüfen."
  },
  "Ranger|Beast Master": {
    "summary": "Ein Tiergefährte begleitet die Abenteuer und Kämpfe."
  },
  "Ranger|Fey Wanderer": {
    "summary": "Feenmagie unterstützt soziale Szenen und Kämpfe."
  },
  "Ranger|Gloom Stalker": {
    "summary": "Überraschung und Dunkelheit begünstigen Hinterhalte."
  },
  "Ranger|Hunter": {
    "summary": "Vielseitige Jagdtechniken gegen unterschiedliche Gegner."
  },
  "Ranger|Horizon Walker": {
    "summary": "Ebenenreisen und übernatürliche Bewegung."
  },
  "Ranger|Monster Slayer": {
    "summary": "Spezialisiert auf die Abwehr gefährlicher Kreaturen."
  },
  "Ranger|Swarmkeeper": {
    "summary": "Ein Schwarm beeinflusst Bewegungen und Angriffe."
  },
  "Ranger|Trapper": {
    "summary": "Fallen und Vorbereitung von Jagdgebieten; Details prüfen."
  },
  "Rogue|Arcane Trickster": {
    "summary": "Heimlichkeit und Diebeskunst werden mit Magie kombiniert."
  },
  "Rogue|Assassin": {
    "summary": "Überraschung, Täuschung und gezielte Offensive."
  },
  "Rogue|Soulknife": {
    "summary": "Psionische Klingen und geistige Fähigkeiten."
  },
  "Rogue|Thief": {
    "summary": "Schnelle Interaktion, Klettern und einfallsreiche Gegenstandsnutzung."
  },
  "Rogue|Inquisitive": {
    "summary": "Scharfsinn und Beobachtung enthüllen Geheimnisse."
  },
  "Rogue|Mastermind": {
    "summary": "Intrigen, Verkleidung und taktische Hilfe."
  },
  "Rogue|Scout": {
    "summary": "Spurenlesen und Bewegung in der Wildnis."
  },
  "Rogue|Swashbuckler": {
    "summary": "Eleganter Einzelkampf und geschicktes Ausweichen."
  },
  "Rogue|Phantom": {
    "summary": "Geisterhafte Erinnerungen und Verbindung zu Verstorbenen."
  },
  "Sorcerer|Aberrant": {
    "summary": "Fremdartige geistige Kräfte und psychische Magie."
  },
  "Sorcerer|Clockwork": {
    "summary": "Ordnung und Gleichgewicht beeinflussen Zauber und Schutz."
  },
  "Sorcerer|Draconic": {
    "summary": "Drachenabstammung prägt Elementarmagie und Widerstandskraft."
  },
  "Sorcerer|Wild Magic": {
    "summary": "Unvorhersehbare Magie kann überraschende Effekte auslösen."
  },
  "Sorcerer|Divine Soul": {
    "summary": "Himmlische Magie erweitert die Möglichkeiten zur Heilung."
  },
  "Sorcerer|Shadow Magic": {
    "summary": "Schattenkräfte und Dunkelheit prägen die Magie."
  },
  "Sorcerer|Storm Sorcery": {
    "summary": "Sturm, Wind und Blitz stehen im Vordergrund."
  },
  "Sorcerer|Skinshifter": {
    "summary": "Körperveränderung und fremdartige Gestalten; Details prüfen."
  },
  "Warlock|Archfey": {
    "summary": "Pakt mit einem Feenwesen, Magie der Täuschung und Bewegung."
  },
  "Warlock|Celestial": {
    "summary": "Pakt mit einem himmlischen Wesen, Heilung und Licht."
  },
  "Warlock|Fiend": {
    "summary": "Pakt mit einer infernalen Macht, Offensive und Selbstschutz."
  },
  "Warlock|Great Old One": {
    "summary": "Pakt mit einer fremdartigen Macht, geistige Magie."
  },
  "Warlock|Hexblade": {
    "summary": "Ein übernatürlicher Waffenpakt unterstützt den Nahkampf."
  },
  "Warlock|Fathomless": {
    "summary": "Pakt mit einer Macht der Tiefsee und tentakelartigen Kräften."
  },
  "Warlock|Genie": {
    "summary": "Pakt mit einem mächtigen Elementarwesen und seinem Gefäß."
  },
  "Warlock|The Parasite": {
    "summary": "Ein parasitärer Pakt als unheimliches Charakterthema; Details prüfen."
  },
  "Wizard|Abjurer": {
    "summary": "Magische Barrieren und Gegenmaßnahmen schützen die Gruppe."
  },
  "Wizard|Diviner": {
    "summary": "Vorahnungen und Erkenntnis beeinflussen Entscheidungen."
  },
  "Wizard|Evoker": {
    "summary": "Schadenszauber und elementare Offensive."
  },
  "Wizard|Illusionist": {
    "summary": "Täuschende Bilder und magische Sinneseindrücke."
  },
  "Wizard|War Magic": {
    "summary": "Defensive Reaktionen und schneller Einsatz von Kampfmagie."
  },
  "Wizard|Bladesinging": {
    "summary": "Elegante Verbindung aus Klinge, Bewegung und Magie."
  },
  "Wizard|Order of Scribes": {
    "summary": "Ein besonders magisches Zauberbuch unterstützt flexible Forschung."
  },
  "Wizard|School of Biomancy": {
    "summary": "Magie lebender Organismen und biologischer Veränderung; Details prüfen."
  },
  "Artificer|Alchemist": {
    "summary": "Tränke und magische Mixturen unterstützen oder heilen."
  },
  "Artificer|Armorer": {
    "summary": "Eine magisch veränderte Rüstung bietet Kampf- oder Tarnoptionen."
  },
  "Artificer|Artillerist": {
    "summary": "Magische Geschütze unterstützen Angriff und Schutz."
  },
  "Artificer|Battle Smith": {
    "summary": "Ein mechanischer Gefährte und magische Waffen ergänzen sich."
  }
};

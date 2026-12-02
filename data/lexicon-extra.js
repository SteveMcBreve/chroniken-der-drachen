/* Eigenständige Kurzbeschreibungen. Waffen/Rüstungen/Ausrüstung: SRD 5.2.1, S. 91–95.
   Deutsche Bezeichnungen sind Orientierungshilfen, nicht zwingend offizielle Übersetzungen. */
(function(root){'use strict';
const entries=[];
const rows=s=>s.trim().split('\n').map(l=>l.split('|'));
const srd='System Reference Document 5.2.1', base='https://www.dndbeyond.com/srd';
function put(cat,en,de,desc,fields,section,extra={}){entries.push({cat,en,de,desc,fields,source:srd,edition:'2024',url:base,section,...extra});}
for(const [en,de,kind,damage,type,props,mastery,weight,price] of rows(`Club|Knüppel|Einfach · Nahkampf|1W4|Wucht|Light|Slow|2|1 SP
Dagger|Dolch|Einfach · Nahkampf|1W4|Stich|Finesse, Light, Thrown 20/60|Nick|1|2 GP
Greatclub|Großknüppel|Einfach · Nahkampf|1W8|Wucht|Two-Handed|Push|10|2 SP
Handaxe|Handaxt|Einfach · Nahkampf|1W6|Hieb|Light, Thrown 20/60|Vex|2|5 GP
Javelin|Wurfspeer|Einfach · Nahkampf|1W6|Stich|Thrown 30/120|Slow|2|5 SP
Light Hammer|Leichter Hammer|Einfach · Nahkampf|1W4|Wucht|Light, Thrown 20/60|Nick|2|2 GP
Mace|Streitkolben|Einfach · Nahkampf|1W6|Wucht|—|Sap|4|5 GP
Quarterstaff|Kampfstab|Einfach · Nahkampf|1W6|Wucht|Versatile 1W8|Topple|4|2 SP
Sickle|Sichel|Einfach · Nahkampf|1W4|Hieb|Light|Nick|2|1 GP
Spear|Speer|Einfach · Nahkampf|1W6|Stich|Thrown 20/60, Versatile 1W8|Sap|3|1 GP
Dart|Wurfpfeil|Einfach · Fernkampf|1W4|Stich|Finesse, Thrown 20/60|Vex|0.25|5 CP
Light Crossbow|Leichte Armbrust|Einfach · Fernkampf|1W8|Stich|Ammunition 80/320, Loading, Two-Handed|Slow|5|25 GP
Shortbow|Kurzbogen|Einfach · Fernkampf|1W6|Stich|Ammunition 80/320, Two-Handed|Vex|2|25 GP
Sling|Schleuder|Einfach · Fernkampf|1W4|Wucht|Ammunition 30/120|Slow|—|1 SP
Battleaxe|Streitaxt|Krieg · Nahkampf|1W8|Hieb|Versatile 1W10|Topple|4|10 GP
Flail|Flegel|Krieg · Nahkampf|1W8|Wucht|—|Sap|2|10 GP
Glaive|Glefe|Krieg · Nahkampf|1W10|Hieb|Heavy, Reach, Two-Handed|Graze|6|20 GP
Greataxe|Großaxt|Krieg · Nahkampf|1W12|Hieb|Heavy, Two-Handed|Cleave|7|30 GP
Greatsword|Zweihänder|Krieg · Nahkampf|2W6|Hieb|Heavy, Two-Handed|Graze|6|50 GP
Halberd|Hellebarde|Krieg · Nahkampf|1W10|Hieb|Heavy, Reach, Two-Handed|Cleave|6|20 GP
Lance|Lanze|Krieg · Nahkampf|1W10|Stich|Heavy, Reach, Two-Handed (außer beritten)|Topple|6|10 GP
Longsword|Langschwert|Krieg · Nahkampf|1W8|Hieb|Versatile 1W10|Sap|3|15 GP
Maul|Kriegshammer (zweihändig)|Krieg · Nahkampf|2W6|Wucht|Heavy, Two-Handed|Topple|10|10 GP
Morningstar|Morgenstern|Krieg · Nahkampf|1W8|Stich|—|Sap|4|15 GP
Pike|Pike|Krieg · Nahkampf|1W10|Stich|Heavy, Reach, Two-Handed|Push|18|5 GP
Rapier|Rapier|Krieg · Nahkampf|1W8|Stich|Finesse|Vex|2|25 GP
Scimitar|Krummsäbel|Krieg · Nahkampf|1W6|Hieb|Finesse, Light|Nick|3|25 GP
Shortsword|Kurzschwert|Krieg · Nahkampf|1W6|Stich|Finesse, Light|Vex|2|10 GP
Trident|Dreizack|Krieg · Nahkampf|1W8|Stich|Thrown 20/60, Versatile 1W10|Topple|4|5 GP
Warhammer|Kriegshammer|Krieg · Nahkampf|1W8|Wucht|Versatile 1W10|Push|5|15 GP
War Pick|Kriegspicke|Krieg · Nahkampf|1W8|Stich|Versatile 1W10|Sap|2|5 GP
Whip|Peitsche|Krieg · Nahkampf|1W4|Hieb|Finesse, Reach|Slow|3|2 GP
Blowgun|Blasrohr|Krieg · Fernkampf|1|Stich|Ammunition 25/100, Loading|Vex|1|10 GP
Hand Crossbow|Handarmbrust|Krieg · Fernkampf|1W6|Stich|Ammunition 30/120, Light, Loading|Vex|3|75 GP
Heavy Crossbow|Schwere Armbrust|Krieg · Fernkampf|1W10|Stich|Ammunition 100/400, Heavy, Loading, Two-Handed|Push|18|50 GP
Longbow|Langbogen|Krieg · Fernkampf|1W8|Stich|Ammunition 150/600, Heavy, Two-Handed|Slow|2|50 GP
Musket|Muskete|Krieg · Fernkampf|1W12|Stich|Ammunition 40/120, Loading, Two-Handed|Slow|10|500 GP
Pistol|Pistole|Krieg · Fernkampf|1W10|Stich|Ammunition 30/90, Loading|Vex|3|250 GP`))put('weapons',en,de,`${kind}. Grundschaden ${damage} ${type}; Meisterschaft ${mastery} nur mit entsprechender Freischaltung.`,{'Kategorie':kind,'Schaden':damage,'Schadensart':type,'Eigenschaften':props,'Meisterschaft':mastery,'Gewicht (lb.)':weight,'Preis':price},'S. 91');
for(const [en,de,kind,ac,str,stealth,weight,price] of rows(`Padded Armor|Gepolsterte Rüstung|Leicht|11 + GE-Mod.|—|Nachteil|8|5 GP
Leather Armor|Lederrüstung|Leicht|11 + GE-Mod.|—|—|10|10 GP
Studded Leather Armor|Beschlagene Lederrüstung|Leicht|12 + GE-Mod.|—|—|13|45 GP
Hide Armor|Fellrüstung|Mittel|12 + GE-Mod. (max. +2)|—|—|12|10 GP
Chain Shirt|Kettenhemd|Mittel|13 + GE-Mod. (max. +2)|—|—|20|50 GP
Scale Mail|Schuppenpanzer|Mittel|14 + GE-Mod. (max. +2)|—|Nachteil|45|50 GP
Breastplate|Brustplatte|Mittel|14 + GE-Mod. (max. +2)|—|—|20|400 GP
Half Plate Armor|Halbplatte|Mittel|15 + GE-Mod. (max. +2)|—|Nachteil|40|750 GP
Ring Mail|Ringpanzer|Schwer|14|—|Nachteil|40|30 GP
Chain Mail|Kettenrüstung|Schwer|16|13|Nachteil|55|75 GP
Splint Armor|Schienenpanzer|Schwer|17|15|Nachteil|60|200 GP
Plate Armor|Plattenrüstung|Schwer|18|15|Nachteil|65|1500 GP
Shield|Schild|Schild|+2|—|—|6|10 GP`))put('armor',en,de,kind==='Schild'?'Erhöht mit Schildübung die Rüstungsklasse um 2.':`${kind}e Rüstung. Rüstungsübung beachten; bei zu geringer Stärke (falls angegeben) sinkt das Tempo um 10 ft.`,{'Kategorie':kind,'RK':ac,'Stärke':str,'Heimlichkeit':stealth,'Gewicht (lb.)':weight,'Preis':price},'S. 92');
for(const [en,de,weight,price,desc] of rows(`Acid|Säure|1|25 GP|Verbrauchsgut für einen Säureangriff.
Alchemist’s Fire|Alchemistenfeuer|1|50 GP|Brennbare Flüssigkeit für einen Angriff.
Ammunition|Munition|Variabel|Variabel|Passende Geschosse für Fernkampfwaffen.
Antitoxin|Gegengift|—|50 GP|Hilft zeitweise gegen Gift.
Arcane Focus|Arkaner Fokus|Variabel|Variabel|Ersetzt bestimmte Materialkomponenten bei arkaner Magie.
Backpack|Rucksack|5|2 GP|Transportiert Ausrüstung.
Ball Bearings|Kugellager|2|1 GP|Kleine Kugeln erschweren das Überqueren eines Bodens.
Barrel|Fass|70|2 GP|Behälter für Vorräte oder Flüssigkeiten.
Basket|Korb|2|4 SP|Leichter Behälter.
Bedroll|Schlafrolle|7|1 GP|Unterlage für eine Rast.
Bell|Glocke|—|1 GP|Erzeugt ein hörbares Signal.
Blanket|Decke|3|5 SP|Wärmt bei einer Rast.
Block and Tackle|Flaschenzug|5|1 GP|Erleichtert das Heben von Lasten.
Book|Buch|5|25 GP|Träger von Wissen oder Geschichten.
Bottle, Glass|Glasflasche|2|2 GP|Behälter für Flüssigkeit.
Bucket|Eimer|2|5 CP|Transportiert Wasser oder andere Stoffe.
Burglar’s Pack|Einbrecherausrüstung|42|16 GP|Set für heimliches Eindringen.
Caltrops|Krähenfüße|2|1 GP|Stachelige Hindernisse für eine Bodenfläche.
Candle|Kerze|—|1 CP|Kleine Lichtquelle.
Case, Crossbow Bolt|Bolzenbehälter|1|1 GP|Schützt Armbrustbolzen.
Case, Map or Scroll|Karten- oder Schriftrollenbehälter|1|1 GP|Schützt Papier unterwegs.
Chain|Kette|10|5 GP|Zum Sichern und Befestigen.
Chest|Truhe|25|5 GP|Robuster Behälter für Schätze.
Climber’s Kit|Kletterausrüstung|12|25 GP|Hilfsmittel für abgesichertes Klettern.
Clothes, Fine|Feine Kleidung|6|15 GP|Formelle Kleidung für gesellschaftliche Anlässe.
Clothes, Traveler’s|Reisekleidung|4|2 GP|Alltagskleidung für unterwegs.
Component Pouch|Komponentenbeutel|2|25 GP|Enthält gewöhnliche Zaubermaterialien.
Costume|Kostüm|4|5 GP|Kleidung für eine andere Rolle oder Darstellung.
Crowbar|Brecheisen|5|2 GP|Hebel für festsitzende Gegenstände.
Diplomat’s Pack|Diplomatenausrüstung|39|39 GP|Set für Reisen und Verhandlungen.
Druidic Focus|Druidischer Fokus|Variabel|Variabel|Naturbezogener Zauberfokus.
Dungeoneer’s Pack|Gewölbeforscherausrüstung|55|12 GP|Set für unterirdische Erkundung.
Entertainer’s Pack|Unterhaltungsausrüstung|58.5|40 GP|Set für Auftritte unterwegs.
Explorer’s Pack|Entdeckerausrüstung|55|10 GP|Set für allgemeine Wildnisreisen.
Flask|Fläschchen|1|2 CP|Kleiner Flüssigkeitsbehälter.
Grappling Hook|Wurfhaken|4|2 GP|Befestigt ein Seil an einer geeigneten Stelle.
Healer’s Kit|Heilerausrüstung|3|5 GP|Hilft beim Stabilisieren verletzter Kreaturen.
Holy Symbol|Heiliges Symbol|Variabel|Variabel|Religiöser Zauberfokus.
Holy Water|Weihwasser|1|25 GP|Besonders gegen bestimmte übernatürliche Gegner nützlich.
Hunting Trap|Jagdfalle|25|5 GP|Falle zum Festsetzen eines Ziels.
Ink|Tinte|—|10 GP|Zum Schreiben.
Ink Pen|Schreibfeder|—|2 CP|Schreibwerkzeug.
Jug|Krug|4|2 CP|Gefäß für Getränke.
Ladder|Leiter|25|1 SP|Hilft beim Überwinden von Höhen.
Lamp|Lampe|1|5 SP|Ölbetriebene Lichtquelle.
Lantern, Bullseye|Richtlaterne|2|10 GP|Wirft Licht in eine Richtung.
Lantern, Hooded|Blendlaterne|2|5 GP|Lichtquelle mit Abdeckung.
Lock|Schloss|1|10 GP|Sichert Behälter oder Türen.
Magnifying Glass|Lupe|—|100 GP|Vergrößert kleine Details.
Manacles|Handschellen|6|2 GP|Fesseln geeignete Kreaturen.
Map|Karte|—|1 GP|Zeigt ein Gebiet.
Mirror|Spiegel|0.5|5 GP|Ermöglicht den Blick um Ecken oder hinter die Figur.
Net|Netz|3|1 GP|Kann geeignete Ziele festsetzen.
Oil|Öl|1|1 SP|Brennstoff oder rutschige Flüssigkeit.
Paper|Papier|—|2 SP|Material zum Schreiben.
Parchment|Pergament|—|1 SP|Haltbares Schreibmaterial.
Perfume|Parfüm|—|5 GP|Duft für gesellschaftliche Anlässe.
Poison, Basic|Einfaches Gift|—|100 GP|Verbrauchsgut für vergiftete Waffen.
Pole|Stange|7|5 CP|Erkundung und Prüfung schwer erreichbarer Stellen.
Pot, Iron|Eisentopf|10|2 GP|Zum Kochen.
Potion of Healing|Heiltrank|0.5|50 GP|Stellt Trefferpunkte wieder her.
Pouch|Beutel|1|5 SP|Kleiner Behälter.
Priest’s Pack|Priesterausrüstung|29|33 GP|Set für religiöse Reisen.
Quiver|Köcher|1|1 GP|Bewahrt Pfeile auf.
Ram, Portable|Tragbarer Rammbock|35|4 GP|Hilft beim Öffnen einer versperrten Tür.
Rations|Rationen|2|5 SP|Reiseverpflegung für einen Tag.
Robe|Robe|4|1 GP|Langes Gewand.
Rope|Seil|5|1 GP|Zum Sichern, Klettern und Ziehen.
Sack|Sack|0.5|1 CP|Einfacher Transportbehälter.
Scholar’s Pack|Gelehrtenausrüstung|22|40 GP|Set zum Schreiben und Studieren.
Shovel|Schaufel|5|2 GP|Zum Graben.
Signal Whistle|Signalpfeife|—|5 CP|Erzeugt ein weit hörbares Signal.
Spell Scroll (Cantrip)|Zauberschriftrolle (Zaubertrick)|—|30 GP|Verbrauchbarer Zaubertrick nach Schriftrollenregeln.
Spell Scroll (Level 1)|Zauberschriftrolle (Grad 1)|—|50 GP|Verbrauchbarer Zauber des ersten Grades.
Spikes, Iron|Eisenspitzen|5|1 GP|Zum Befestigen oder Verkeilen.
Spyglass|Fernrohr|1|1000 GP|Erleichtert die Betrachtung entfernter Dinge.
String|Schnur|—|1 SP|Zum Binden kleiner Gegenstände.
Tent|Zelt|20|2 GP|Schutz für eine Rast.
Tinderbox|Zunderkästchen|1|5 SP|Zum Entzünden einer Feuerquelle.
Torch|Fackel|1|1 CP|Tragbare Lichtquelle.
Vial|Phiole|—|1 GP|Kleiner Behälter für Flüssigkeit.
Waterskin|Wasserschlauch|5 (voll)|2 SP|Trinkwasser für unterwegs.`))put('gear',en,de,desc,{'Kategorie':'Abenteuerausrüstung','Gewicht (lb.)':weight,'Preis':price},'S. 95');
for(const [en,de,attr,weight,price,desc] of rows(`Alchemist’s Supplies|Alchemistenausrüstung|INT|8|50 GP|Stoffe untersuchen und alchemistische Produkte herstellen.
Brewer’s Supplies|Brauerwerkzeug|INT|9|20 GP|Getränke untersuchen und brauen.
Calligrapher’s Supplies|Kalligrafiewerkzeug|GE|5|10 GP|Schriftkunst und Schriftstücke.
Carpenter’s Tools|Zimmermannswerkzeug|ST|6|8 GP|Holzbauteile bearbeiten.
Cartographer’s Tools|Kartografenwerkzeug|WE|6|15 GP|Karten anfertigen.
Cobbler’s Tools|Schusterwerkzeug|GE|5|5 GP|Schuhe bearbeiten.
Cook’s Utensils|Kochgeschirr|WE|8|1 GP|Mahlzeiten zubereiten und untersuchen.
Glassblower’s Tools|Glasbläserwerkzeug|INT|5|30 GP|Glasgefäße herstellen.
Jeweler’s Tools|Juwelierwerkzeug|INT|2|25 GP|Edelsteine einschätzen und Schmuck fertigen.
Leatherworker’s Tools|Ledererwerkzeug|GE|5|5 GP|Leder bearbeiten.
Mason’s Tools|Steinmetzwerkzeug|ST|8|10 GP|Stein bearbeiten.
Painter’s Supplies|Malerausrüstung|WE|5|10 GP|Bilder malen.
Potter’s Tools|Töpferwerkzeug|INT|3|10 GP|Keramik herstellen und untersuchen.
Smith’s Tools|Schmiedewerkzeug|ST|8|20 GP|Metall bearbeiten.`))put('gear',en,de,desc,{'Kategorie':'Werkzeug','Attribut':attr,'Gewicht (lb.)':weight,'Preis':price},'S. 93');
// Nur verlässlich zugeordnete Eckdaten; kein vollständiger Monster-Statblock.
for(const [en,de,kind,hg,rk,hp,habitat,desc,page] of rows(`Aboleth|Aboleth|Aberration|10|17|150|Gewässer, Untergrund|Uraltes Wasserwesen mit mentaler Kontrolle.|258
Air Elemental|Luftelementar|Elementar|5|15|90|Luft, Elementarebenen|Fliegender Wirbel mit Donnerangriffen.|258
Animated Armor|Belebte Rüstung|Konstrukt|1|18|33|Ruinen, Gebäude|Magisch bewegte Rüstung mit Schlagangriffen.|259
Animated Flying Sword|Fliegendes Schwert|Konstrukt|1/4|17|14|Ruinen, Gebäude|Schwebende Waffe, die selbstständig angreift.|259
Animated Rug of Smothering|Würgeteppich|Konstrukt|2|12|27|Ruinen, Gebäude|Belebter Teppich, der Kreaturen einwickelt.|259
Ankheg|Ankheg|Monstrosität|2|14|45|Untergrund|Grabendes Insektenwesen mit Säureangriff.|259`))put('monsters',en,de,desc,{'Kreaturentyp':kind,'HG':hg,'RK':rk,'TP':hp,'Lebensraum (Anregung)':habitat},'S. '+page);
// Orientierungseinträge: keine unüberprüften exakten Werte.
for(const [en,de,kind,habitat,desc] of rows(`Wolf|Wolf|Tier|Wald|Jagt im Rudel und bedroht isolierte Reisende.
Dire Wolf|Schreckenswolf|Tier|Wald|Großer, kräftiger Rudeljäger.
Brown Bear|Braunbär|Tier|Wald|Massiges Wildtier mit Pranken und Biss.
Black Bear|Schwarzbär|Tier|Wald|Kletternder Allesfresser.
Giant Spider|Riesenspinne|Tier|Höhlen|Spinnennetze und Gift machen enge Wege gefährlich.
Giant Rat|Riesenratte|Tier|Kanalisation|Kleiner Schwarmgegner in dunklen Gängen.
Giant Bat|Riesenfledermaus|Tier|Höhlen|Fliegender Höhlenbewohner.
Crocodile|Krokodil|Tier|Sumpf|Lauert im Wasser auf Beute.
Giant Crocodile|Riesenkrokodil|Tier|Sumpf|Großer Wasserjäger.
Owl|Eule|Tier|Wald|Nachtaktiver Vogel.
Giant Eagle|Riesenadler|Tier|Gebirge|Großer fliegender Bewohner hoher Gipfel.
Giant Octopus|Riesenkrake|Tier|Meer|Kann mit Fangarmen Beute festhalten.
Hunter Shark|Jägerhai|Tier|Meer|Schneller Räuber im Wasser.
Skeleton|Skelett|Untoter|Gruft|Wiederbelebte Knochen.
Zombie|Zombie|Untoter|Gruft|Langsamer, zäher Untoter.
Ghoul|Ghul|Untoter|Gruft|Gefährlicher Grabräuber mit lähmenden Angriffen.
Wight|Wicht|Untoter|Gruft|Intelligenter Untoter, der Lebenskraft bedroht.
Wraith|Phantom|Untoter|Ruinen|Körperloser Gegner mit nekrotischen Kräften.
Ghost|Geist|Untoter|Ruinen|Spukgestalt, die Kreaturen beeinflussen kann.
Specter|Schreckgespenst|Untoter|Ruinen|Körperloser Untoter.
Mummy|Mumie|Untoter|Gruft|Konservierter Untoter mit Fluchkräften.
Vampire|Vampir|Untoter|Burg, Gruft|Mächtiger blutsaugender Untoter.
Lich|Leichnam-Magier|Untoter|Turm|Untoter Zauberkundiger.
Mimic|Mimik|Monstrosität|Gewölbe|Tarnt sich als alltäglicher Gegenstand.
Basilisk|Basilisk|Monstrosität|Höhlen|Sein Blick kann Versteinerung verursachen.
Cockatrice|Kakatrice|Monstrosität|Höhlen|Kleines Ungeheuer mit Versteinerungsgefahr.
Chimera|Chimäre|Monstrosität|Gebirge|Mehrköpfiges fliegendes Ungeheuer.
Hydra|Hydra|Monstrosität|Sumpf|Mehrköpfiges Ungeheuer mit Regeneration.
Bulette|Bulette|Monstrosität|Untergrund|Grabender Räuber, der aus dem Boden hervorbricht.
Owlbear|Eulenbär|Monstrosität|Wald|Kräftiges Tierungeheuer.
Gargoyle|Gargyl|Elementar|Ruinen|Steinartige Gestalt mit Flügeln.
Fire Elemental|Feuerelementar|Elementar|Elementarebenen|Lebendige Flammen.
Water Elemental|Wasserelementar|Elementar|Gewässer|Bewegliches Wasserwesen.
Earth Elemental|Erdelementar|Elementar|Untergrund|Massiver Körper aus Erde und Stein.
Clay Golem|Tongolem|Konstrukt|Ruinen|Magisch geschaffenes Tonwesen.
Flesh Golem|Fleischgolem|Konstrukt|Labor|Zusammengesetztes künstliches Wesen.
Iron Golem|Eisengolem|Konstrukt|Festung|Schweres magisches Wächterkonstrukt.
Stone Golem|Steingolem|Konstrukt|Ruinen|Belebter steinerner Wächter.
Dryad|Dryade|Fee|Wald|Baumverbundene Naturgestalt.
Satyr|Satyr|Fee|Wald|Feenwesen mit musikalischem und geselligem Wesen.
Blink Dog|Lidschlaghund|Fee|Wald|Hundartiges Wesen mit Teleportation.
Ogre|Oger|Riese|Wildnis|Großer, körperlich starker Gegner.
Hill Giant|Hügelriese|Riese|Hügel|Massiger Riese mit groben Waffen.
Frost Giant|Frostriese|Riese|Eisland|Riese kalter Regionen.
Fire Giant|Feuerriese|Riese|Gebirge|Riese, der mit großer Hitze vertraut ist.
Cloud Giant|Wolkenriese|Riese|Gebirge|Großer Bewohner luftiger Höhen.
Storm Giant|Sturmriese|Riese|Meer, Gebirge|Mächtiger Riese mit Sturmbezug.
Gelatinous Cube|Gallertwürfel|Schlick|Gewölbe|Würfelförmiger Schleim in Gängen.
Black Pudding|Schwarzer Pudding|Schlick|Höhlen|Ätzender dunkler Schleim.
Ochre Jelly|Ockergallerte|Schlick|Höhlen|Gelatinöse Kreatur.
Awakened Tree|Erwachter Baum|Pflanze|Wald|Magisch belebter Baum.
Awakened Shrub|Erwachter Strauch|Pflanze|Wald|Magisch belebter Strauch.
Treant|Baumhirte|Pflanze|Wald|Großer, denkender Baum.
Bandit|Bandit|Humanoider|Straße|Gesetzloser Straßenräuber.
Bandit Captain|Banditenhauptmann|Humanoider|Straße|Erfahrener Anführer von Räubern.
Cultist|Kultist|Humanoider|Tempel|Anhänger einer geheimen Gemeinschaft.
Cultist Fanatic|Kultfanatiker|Humanoider|Tempel|Fanatischer Kultanhänger mit Magie.
Commoner|Bürger|Humanoider|Siedlung|Gewöhnlicher Bewohner.
Guard|Wache|Humanoider|Siedlung|Bewaffneter Wachposten.
Assassin|Attentäter|Humanoider|Siedlung|Spezialisierter heimlicher Gegner.
Berserker|Berserker|Humanoider|Wildnis|Aggressiver Nahkämpfer.
Doppelganger|Doppelgänger|Monstrosität|Siedlung|Gestaltwandler, der andere nachahmt.
Imp|Imp|Unhold|Untere Ebenen|Kleiner teuflischer Diener.
Quasit|Quasit|Unhold|Untere Ebenen|Kleiner dämonischer Diener.
Balor|Balor|Unhold|Untere Ebenen|Sehr mächtiger Dämon.
Deva|Deva|Himmlischer|Obere Ebenen|Engelartiger Bote.
Couatl|Couatl|Himmlischer|Ruinen|Geflügeltes Schlangenwesen mit Magie.
Adult Red Dragon|Erwachsener roter Drache|Drache|Gebirge|Feueratmender chromatischer Drache.
Adult White Dragon|Erwachsener weißer Drache|Drache|Eisland|Kälteatmender chromatischer Drache.
Adult Green Dragon|Erwachsener grüner Drache|Drache|Wald|Giftatmender chromatischer Drache.
Adult Black Dragon|Erwachsener schwarzer Drache|Drache|Sumpf|Säureatmender chromatischer Drache.
Adult Blue Dragon|Erwachsener blauer Drache|Drache|Wüste|Blitzatmender chromatischer Drache.
Adult Gold Dragon|Erwachsener goldener Drache|Drache|Gebirge|Metallischer Drache mit Feueratem.
Adult Silver Dragon|Erwachsener silberner Drache|Drache|Gebirge|Metallischer Drache mit Kälteatem.
Dragon Turtle|Drachenschildkröte|Drache|Meer|Massiges Wasserwesen mit heißem Dampf.`))put('monsters',en,de,desc,{'Kreaturentyp':kind,'Lebensraum (Anregung)':habitat},'Monsterverzeichnis',{source:'D&D Monster – Orientierung',edition:'Original prüfen',url:'https://www.dndbeyond.com/monsters'});
for(const [en,de,type,rarity,att,desc] of rows(`Adamantine Armor|Adamantinrüstung|Rüstung|Ungewöhnlich|Nein|Kritische Treffer gegen den Träger werden zu normalen Treffern.
Amulet of Health|Amulett der Gesundheit|Wundersamer Gegenstand|Selten|Ja|Setzt die Konstitution auf 19, sofern sie nicht bereits höher ist.
Amulet of Proof against Detection and Location|Amulett gegen Entdeckung|Wundersamer Gegenstand|Ungewöhnlich|Ja|Schützt vor bestimmten magischen Ortungsversuchen.
Amulet of the Planes|Amulett der Ebenen|Wundersamer Gegenstand|Sehr selten|Ja|Ermöglicht eine riskante Reise auf andere Ebenen.
Animated Shield|Belebter Schild|Rüstung|Sehr selten|Ja|Schwebt nach Aktivierung schützend um den Träger.
Bag of Holding|Nimmervoller Beutel|Wundersamer Gegenstand|Ungewöhnlich|Nein|Besitzt einen größeren Innenraum als seine äußere Form vermuten lässt.
Boots of Elvenkind|Elfenstiefel|Wundersamer Gegenstand|Ungewöhnlich|Nein|Erleichtern lautlose Schritte.
Cloak of Elvenkind|Elfenumhang|Wundersamer Gegenstand|Ungewöhnlich|Ja|Erleichtert das unbemerkte Verbergen.
Cloak of Protection|Schutzumhang|Wundersamer Gegenstand|Ungewöhnlich|Ja|Verbessert Rüstungsklasse und Rettungswürfe um 1.
Ring of Protection|Schutzring|Ring|Selten|Ja|Verbessert Rüstungsklasse und Rettungswürfe um 1.
Gauntlets of Ogre Power|Ogerkrafthandschuhe|Wundersamer Gegenstand|Ungewöhnlich|Ja|Setzen Stärke auf 19, falls sie niedriger ist.
Headband of Intellect|Stirnreif des Intellekts|Wundersamer Gegenstand|Ungewöhnlich|Ja|Setzt Intelligenz auf 19, falls sie niedriger ist.
Pearl of Power|Perle der Macht|Wundersamer Gegenstand|Ungewöhnlich|Ja|Kann einen verbrauchten Zauberplatz begrenzt zurückbringen.
Winged Boots|Flügelstiefel|Wundersamer Gegenstand|Ungewöhnlich|Ja|Ermöglichen zeitweiliges Fliegen.
Broom of Flying|Fliegender Besen|Wundersamer Gegenstand|Ungewöhnlich|Ja|Dient als fliegendes Transportmittel.
Immovable Rod|Unbewegliche Rute|Rute|Ungewöhnlich|Nein|Kann nach Aktivierung an einer Position feststehen.
Bag of Tricks|Trickbeutel|Wundersamer Gegenstand|Ungewöhnlich|Nein|Erzeugt Tiere aus magischen Kugeln.
Decanter of Endless Water|Karaffe des endlosen Wassers|Wundersamer Gegenstand|Ungewöhnlich|Nein|Erzeugt auf Befehl Wasser.
Goggles of Night|Nachtsichtbrille|Wundersamer Gegenstand|Ungewöhnlich|Nein|Verleiht oder erweitert Dunkelsicht.
Hat of Disguise|Hut der Verkleidung|Wundersamer Gegenstand|Ungewöhnlich|Ja|Ermöglicht magisches Verkleiden.
Wand of Magic Missiles|Zauberstab der magischen Geschosse|Zauberstab|Ungewöhnlich|Nein|Verbraucht Ladungen für Magic Missile.
Wand of Fireballs|Feuerball-Zauberstab|Zauberstab|Selten|Ja|Ermöglicht Feuerbälle über Ladungen.
Wand of Lightning Bolts|Blitz-Zauberstab|Zauberstab|Selten|Ja|Ermöglicht Blitzstrahlen über Ladungen.
Staff of Power|Stab der Macht|Stab|Sehr selten|Ja|Starker magischer Fokus mit diversen Kräften.
Staff of the Magi|Stab der Magier|Stab|Legendär|Ja|Sehr mächtiger Stab mit Zaubern und Schutzwirkung.
Rod of Absorption|Absorptionsrute|Rute|Sehr selten|Ja|Kann bestimmte gegen den Träger gerichtete Zauber absorbieren.
Ring of Invisibility|Ring der Unsichtbarkeit|Ring|Legendär|Ja|Ermöglicht Unsichtbarkeit.
Ring of Swimming|Schwimmring|Ring|Ungewöhnlich|Nein|Verbessert Bewegung im Wasser.
Ring of Water Walking|Ring des Wasserwandelns|Ring|Ungewöhnlich|Nein|Erlaubt Bewegung auf Flüssigkeitsoberflächen.
Ring of Spell Storing|Zauberspeicherring|Ring|Selten|Ja|Speichert Zauber zur späteren Nutzung.
Robe of the Archmagi|Robe des Erzmagiers|Wundersamer Gegenstand|Legendär|Ja|Magisches Gewand mit Schutz und Zauberboni.
Belt of Dwarvenkind|Gürtel der Zwergenart|Wundersamer Gegenstand|Selten|Ja|Verleiht zwergenartige Eigenschaften und mehr Konstitution.
Necklace of Fireballs|Feuerball-Halskette|Wundersamer Gegenstand|Selten|Nein|Einzelne Perlen entfesseln Feuerbälle.
Potion of Healing|Heiltrank|Trank|Gewöhnlich|Nein|Heilt 2W4+2 Trefferpunkte.
Potion of Greater Healing|Trank der größeren Heilung|Trank|Ungewöhnlich|Nein|Heilt 4W4+4 Trefferpunkte.
Potion of Superior Healing|Trank der überlegenen Heilung|Trank|Selten|Nein|Heilt 8W4+8 Trefferpunkte.
Potion of Supreme Healing|Trank der höchsten Heilung|Trank|Sehr selten|Nein|Heilt 10W4+20 Trefferpunkte.
Potion of Climbing|Klettertrank|Trank|Gewöhnlich|Nein|Erleichtert zeitweilig das Klettern.
Potion of Flying|Flugtrank|Trank|Sehr selten|Nein|Verleiht vorübergehend Flugfähigkeit.
Potion of Speed|Geschwindigkeitstrank|Trank|Sehr selten|Nein|Verleiht vorübergehend einen Beschleunigungseffekt.
Potion of Invisibility|Unsichtbarkeitstrank|Trank|Sehr selten|Nein|Macht den Trinkenden zeitweilig unsichtbar.
Weapon, +1|Waffe +1|Waffe|Ungewöhnlich|Nein|Bonus +1 auf Angriffs- und Schadenswürfe dieser Waffe.
Weapon, +2|Waffe +2|Waffe|Selten|Nein|Bonus +2 auf Angriffs- und Schadenswürfe dieser Waffe.
Weapon, +3|Waffe +3|Waffe|Sehr selten|Nein|Bonus +3 auf Angriffs- und Schadenswürfe dieser Waffe.
Armor, +1|Rüstung +1|Rüstung|Selten|Nein|Erhöht die RK um 1 zusätzlich zum Rüstungswert.
Armor, +2|Rüstung +2|Rüstung|Sehr selten|Nein|Erhöht die RK um 2 zusätzlich zum Rüstungswert.
Armor, +3|Rüstung +3|Rüstung|Legendär|Nein|Erhöht die RK um 3 zusätzlich zum Rüstungswert.`))put('magic',en,de,desc,{'Typ':type,'Seltenheit':rarity,'Bindung':att},'Magische Gegenstände',{source:'D&D – magische Gegenstände (Kurzorientierung)',edition:'Original prüfen',url:'https://www.dndbeyond.com/magic-items'});
// Zusätzliche Zauber mit eigener deutscher Kurzorientierung; keine ungesicherten Klassenlisten.
for(const [en,de,grade,school,role,con,desc] of rows(`Chill Touch|Schauerberührung|0|Nekromantie|Schaden|Nein|Nekrotischer Angriff, der Heilung erschwert.
Dancing Lights|Tanzende Lichter|0|Illusion|Erkundung|Ja|Erzeugt bewegliche kleine Lichtquellen.
Poison Spray|Giftsprühen|0|Nekromantie|Schaden|Nein|Versprüht Giftmagie gegen eine Kreatur.
Produce Flame|Flamme erzeugen|0|Beschwörung|Schaden|Nein|Erzeugt eine Flamme als Licht oder Angriff.
Shillelagh|Shillelagh|0|Verwandlung|Schaden|Nein|Verstärkt Knüppel oder Kampfstab mit Zaubermagie.
True Strike|Zielsicherer Schlag|0|Erkenntnis|Schaden|Nein|Magisch unterstützter Waffenangriff.
Vicious Mockery|Bösartiger Spott|0|Verzauberung|Kontrolle|Nein|Psychischer Angriff, der den nächsten Angriff erschweren kann.
Blade Ward|Klingenschutz|0|Bannmagie|Schutz|Ja|Erschwert Treffer gegen den Zaubernden.
Friends|Freunde|0|Verzauberung|Kontrolle|Ja|Beeinflusst kurzzeitig die Haltung einer Kreatur.
Spare the Dying|Verschone die Sterbenden|0|Nekromantie|Heilung|Nein|Stabilisiert eine sterbende Kreatur.
Alarm|Alarm|1|Bannmagie|Erkundung|Nein|Warnt bei unerwünschtem Betreten eines Bereichs.
Animal Friendship|Tierfreundschaft|1|Verzauberung|Kontrolle|Nein|Besänftigt ein Tier magisch.
Armor of Agathys|Agathys' Rüstung|1|Bannmagie|Schutz|Nein|Verleiht temporäre TP und kann Angreifer mit Kälte treffen.
Arms of Hadar|Hadars Arme|1|Beschwörung|Schaden|Nein|Dunkle Tentakel treffen nahe Kreaturen.
Bane|Verderben|1|Verzauberung|Kontrolle|Ja|Schwächt bestimmte Würfe mehrerer Ziele.
Command|Befehl|1|Verzauberung|Kontrolle|Nein|Ein kurzer magischer Befehl beeinflusst ein Ziel.
Comprehend Languages|Sprachen verstehen|1|Erkenntnis|Erkundung|Nein|Ermöglicht das Verstehen fremder Sprache.
Detect Evil and Good|Gutes und Böses entdecken|1|Erkenntnis|Erkundung|Ja|Erkennt bestimmte übernatürliche Kreaturen.
Detect Poison and Disease|Gift und Krankheit entdecken|1|Erkenntnis|Erkundung|Ja|Spürt Gifte und Krankheiten auf.
Disguise Self|Selbstverkleidung|1|Illusion|Erkundung|Nein|Verändert das sichtbare Erscheinungsbild.
Divine Favor|Göttliche Gunst|1|Verwandlung|Schaden|Nein|Verstärkt Waffenangriffe mit strahlender Energie.
Entangle|Verstricken|1|Beschwörung|Kontrolle|Ja|Pflanzen behindern Kreaturen in einem Bereich.
Expeditious Retreat|Rascher Rückzug|1|Verwandlung|Erkundung|Ja|Erlaubt häufigeres Sprinten.
Faerie Fire|Feenfeuer|1|Hervorrufung|Unterstützung|Ja|Markiert Ziele und erleichtert Angriffe gegen sie.
False Life|Falsches Leben|1|Nekromantie|Schutz|Nein|Verleiht temporäre Trefferpunkte.
Feather Fall|Federfall|1|Verwandlung|Schutz|Nein|Verlangsamt den Fall von Kreaturen.
Fog Cloud|Nebelwolke|1|Beschwörung|Kontrolle|Ja|Nebel versperrt die Sicht.
Goodberry|Gute Beeren|1|Beschwörung|Heilung|Nein|Erschafft magische nährende Beeren.
Grease|Schmierfett|1|Beschwörung|Kontrolle|Nein|Macht einen Bodenabschnitt rutschig.
Guiding Bolt|Lenkendes Geschoss|1|Hervorrufung|Schaden|Nein|Strahlender Angriff, der einen Folgeangriff erleichtert.
Heroism|Heldenmut|1|Verzauberung|Schutz|Ja|Schützt vor Furcht und gewährt temporäre TP.
Identify|Identifizieren|1|Erkenntnis|Erkundung|Nein|Ermittelt Eigenschaften magischer Gegenstände.
Illusory Script|Illusionsschrift|1|Illusion|Erkundung|Nein|Verbirgt die Bedeutung eines Schriftstücks.
Inflict Wounds|Wunden verursachen|1|Nekromantie|Schaden|Nein|Fügt nekrotischen Schaden durch Berührung zu.
Jump|Springen|1|Verwandlung|Erkundung|Nein|Ermöglicht weite magische Sprünge.
Longstrider|Lange Schritte|1|Verwandlung|Erkundung|Nein|Erhöht die Bewegungsgeschwindigkeit.
Protection from Evil and Good|Schutz vor Gut und Böse|1|Bannmagie|Schutz|Ja|Schützt vor bestimmten übernatürlichen Kreaturen.
Purify Food and Drink|Nahrung und Wasser reinigen|1|Verwandlung|Erkundung|Nein|Reinigt Lebensmittel und Getränke.
Sanctuary|Heiligtum|1|Bannmagie|Schutz|Nein|Erschwert gezielte Angriffe auf eine geschützte Kreatur.
Speak with Animals|Mit Tieren sprechen|1|Erkenntnis|Erkundung|Nein|Ermöglicht Gespräche mit Tieren.
Thunderwave|Donnerwoge|1|Hervorrufung|Schaden|Nein|Donnerstoß kann Gegner zurückdrängen.
Unseen Servant|Unsichtbarer Diener|1|Beschwörung|Erkundung|Nein|Erschafft einen Helfer für einfache Aufgaben.
Aid|Beistand|2|Bannmagie|Heilung|Nein|Erhöht aktuelle und maximale TP ausgewählter Kreaturen.
Alter Self|Gestalt verändern|2|Verwandlung|Erkundung|Ja|Verändert körperliche Eigenschaften.
Arcane Lock|Arkanes Schloss|2|Bannmagie|Schutz|Nein|Sichert einen Verschluss magisch.
Augury|Vorzeichen|2|Erkenntnis|Erkundung|Nein|Gibt Hinweise zu einer geplanten Handlung.
Barkskin|Rindenhaut|2|Verwandlung|Schutz|Nein|Erzeugt einen magischen Rüstungsschutz.
Blindness/Deafness|Blindheit/Taubheit|2|Verwandlung|Kontrolle|Nein|Nimmt vorübergehend einen Sinn.
Blur|Verschwimmen|2|Illusion|Schutz|Ja|Erschwert Angriffe gegen die eigene Figur.
Calm Emotions|Gefühle besänftigen|2|Verzauberung|Kontrolle|Ja|Dämpft bestimmte Emotionen und Feindseligkeit.
Darkness|Dunkelheit|2|Hervorrufung|Kontrolle|Ja|Erschafft magische Dunkelheit.
Darkvision|Dunkelsicht|2|Verwandlung|Erkundung|Nein|Verleiht Sicht in Dunkelheit.
Detect Thoughts|Gedanken wahrnehmen|2|Erkenntnis|Erkundung|Ja|Liest Gedanken einer Kreatur.
Enhance Ability|Attribut verbessern|2|Verwandlung|Unterstützung|Ja|Hilft bei Proben eines Attributs.
Enlarge/Reduce|Vergrößern/Verkleinern|2|Verwandlung|Kontrolle|Ja|Ändert die Größe eines Ziels.
Flame Blade|Flammenklinge|2|Hervorrufung|Schaden|Ja|Erzeugt eine magische Feuerklinge.
Flaming Sphere|Flammenkugel|2|Beschwörung|Schaden|Ja|Beschwört eine bewegliche Feuerkugel.
Gentle Repose|Sanfte Ruhe|2|Nekromantie|Schutz|Nein|Schützt einen Leichnam vor Verfall.
Gust of Wind|Windstoß|2|Hervorrufung|Kontrolle|Ja|Erzeugt einen kräftigen Windstrom.
Heat Metal|Metall erhitzen|2|Verwandlung|Schaden|Ja|Erhitzt Metall und bedroht dessen Träger.
Knock|Klopfen|2|Verwandlung|Erkundung|Nein|Öffnet einen geeigneten Verschluss magisch.
Lesser Restoration|Schwache Genesung|2|Bannmagie|Heilung|Nein|Beendet ausgewählte Zustände.
Levitate|Schweben|2|Verwandlung|Kontrolle|Ja|Hebt ein Ziel in die Luft.
Locate Object|Gegenstand aufspüren|2|Erkenntnis|Erkundung|Ja|Gibt eine Richtung zu einem gesuchten Gegenstand an.
Magic Mouth|Magischer Mund|2|Illusion|Erkundung|Nein|Speichert eine auslösbare gesprochene Nachricht.
Magic Weapon|Magische Waffe|2|Verwandlung|Unterstützung|Nein|Verleiht einer Waffe magische Angriffsboni.
Mirror Image|Spiegelbilder|2|Illusion|Schutz|Nein|Erzeugt täuschende Abbilder des Zaubernden.
Moonbeam|Mondstrahl|2|Hervorrufung|Schaden|Ja|Erzeugt einen schädigenden Lichtstrahl.
Pass without Trace|Spurloses Gehen|2|Bannmagie|Erkundung|Ja|Unterstützt heimliche Bewegung der Gruppe.
Prayer of Healing|Gebet der Heilung|2|Bannmagie|Heilung|Nein|Heilt mehrere Kreaturen außerhalb hektischer Kampfrunden.
Protection from Poison|Schutz vor Gift|2|Bannmagie|Schutz|Nein|Hilft gegen Vergiftung und Giftschaden.
Rope Trick|Seiltrick|2|Verwandlung|Erkundung|Nein|Öffnet einen kleinen extradimensionalen Raum.
See Invisibility|Unsichtbares sehen|2|Erkenntnis|Erkundung|Nein|Ermöglicht Sicht auf unsichtbare Ziele.
Shatter|Zerbersten|2|Hervorrufung|Schaden|Nein|Schallwelle verursacht Donnerschaden.
Silence|Stille|2|Illusion|Kontrolle|Ja|Unterdrückt Geräusche in einem Bereich.
Spider Climb|Spinnenklettern|2|Verwandlung|Erkundung|Ja|Erlaubt Klettern an Wänden und Decken.
Suggestion|Einflüsterung|2|Verzauberung|Kontrolle|Ja|Beeinflusst ein Ziel durch einen Vorschlag.
Web|Netz|2|Beschwörung|Kontrolle|Ja|Erschafft klebrige Netze.
Animate Dead|Tote beleben|3|Nekromantie|Kontrolle|Nein|Erhebt geeignete Leichname oder Knochen zu Untoten.
Beacon of Hope|Leuchtfeuer der Hoffnung|3|Bannmagie|Heilung|Ja|Unterstützt Heilung und bestimmte Rettungswürfe.
Bestow Curse|Fluch verleihen|3|Nekromantie|Kontrolle|Ja|Belegt eine Kreatur mit einem Fluch.
Blink|Flimmern|3|Verwandlung|Schutz|Nein|Lässt die Figur zeitweise auf die Ätherebene wechseln.
Call Lightning|Blitze herbeirufen|3|Beschwörung|Schaden|Ja|Erzeugt wiederholt Blitze.
Clairvoyance|Hellsehen|3|Erkenntnis|Erkundung|Ja|Beobachtet einen entfernten Ort.
Create Food and Water|Nahrung und Wasser erschaffen|3|Beschwörung|Erkundung|Nein|Erzeugt Nahrung und Trinkwasser.
Daylight|Tageslicht|3|Hervorrufung|Erkundung|Nein|Erzeugt großflächiges helles Licht.
Fear|Furcht|3|Illusion|Kontrolle|Ja|Versetzt Ziele in Angst.
Gaseous Form|Gasförmige Gestalt|3|Verwandlung|Erkundung|Ja|Verwandelt eine Kreatur in eine gasförmige Gestalt.
Glyph of Warding|Glyphe des Schutzes|3|Bannmagie|Schutz|Nein|Speichert einen magischen Auslöser.
Haste|Hast|3|Verwandlung|Unterstützung|Ja|Beschleunigt eine Kreatur zeitweilig.
Hypnotic Pattern|Hypnotisches Muster|3|Illusion|Kontrolle|Ja|Lenkt mehrere Kreaturen mit einem hypnotischen Muster ab.
Lightning Bolt|Blitzstrahl|3|Hervorrufung|Schaden|Nein|Blitzenergie trifft Ziele entlang einer Linie.
Magic Circle|Magischer Kreis|3|Bannmagie|Schutz|Nein|Schützt einen Bereich gegen ausgewählte Kreaturentypen.
Major Image|Mächtiges Trugbild|3|Illusion|Erkundung|Ja|Erzeugt eine umfangreiche Sinnestäuschung.
Mass Healing Word|Massenheilendes Wort|3|Bannmagie|Heilung|Nein|Heilt mehrere Kreaturen aus der Entfernung.
Nondetection|Unauffindbarkeit|3|Bannmagie|Schutz|Nein|Schützt ein Ziel vor magischer Ortung.
Plant Growth|Pflanzenwachstum|3|Verwandlung|Kontrolle|Nein|Lässt Pflanzen dichter wachsen.
Protection from Energy|Schutz vor Energie|3|Bannmagie|Schutz|Ja|Verleiht Resistenz gegen eine gewählte Schadensart.
Remove Curse|Fluch brechen|3|Bannmagie|Heilung|Nein|Beendet geeignete Flüche.
Sending|Verständigung|3|Erkenntnis|Erkundung|Nein|Übermittelt eine kurze Nachricht über weite Distanz.
Slow|Verlangsamen|3|Verwandlung|Kontrolle|Ja|Bremst Kreaturen und ihre Handlungsmöglichkeiten.
Speak with Dead|Mit Toten sprechen|3|Nekromantie|Erkundung|Nein|Befragt einen geeigneten Leichnam.
Spirit Guardians|Geisterwächter|3|Beschwörung|Schaden|Ja|Umgeben die Figur mit schädigenden Geistern.
Tongues|Zungen|3|Erkenntnis|Erkundung|Nein|Ermöglicht sprachliche Verständigung.
Water Breathing|Wasseratmung|3|Verwandlung|Erkundung|Nein|Erlaubt Atmen unter Wasser.
Water Walk|Auf Wasser gehen|3|Verwandlung|Erkundung|Nein|Erlaubt Bewegung auf Flüssigkeitsoberflächen.
Arcane Eye|Arkanes Auge|4|Erkenntnis|Erkundung|Ja|Erkundet mit einem unsichtbaren magischen Auge.
Banishment|Verbannung|4|Bannmagie|Kontrolle|Ja|Verbannt eine Kreatur zeitweilig.
Blight|Dürre|4|Nekromantie|Schaden|Nein|Entzieht einem Ziel Lebenskraft.
Dimension Door|Dimensionstür|4|Beschwörung|Erkundung|Nein|Teleportiert über größere Entfernung.
Divination|Weissagung|4|Erkenntnis|Erkundung|Nein|Erbittet göttliche Hinweise.
Freedom of Movement|Bewegungsfreiheit|4|Bannmagie|Schutz|Nein|Schützt vor ausgewählten Bewegungseinschränkungen.
Greater Invisibility|Mächtige Unsichtbarkeit|4|Illusion|Schutz|Ja|Unsichtbarkeit bleibt auch bei vielen Handlungen bestehen.
Ice Storm|Eissturm|4|Hervorrufung|Schaden|Nein|Hagel trifft eine Fläche.
Polymorph|Verwandlung|4|Verwandlung|Kontrolle|Ja|Verwandelt eine Kreatur in ein Tier.
Stone Shape|Stein formen|4|Verwandlung|Erkundung|Nein|Verändert eine begrenzte Menge Stein.
Stoneskin|Steinhaut|4|Verwandlung|Schutz|Ja|Schützt gegen körperliche Schadensarten.
Wall of Fire|Feuerwand|4|Hervorrufung|Schaden|Ja|Errichtet eine schädigende Feuerwand.
Cloudkill|Todeswolke|5|Beschwörung|Schaden|Ja|Erzeugt eine giftige Wolke.
Cone of Cold|Kältekegel|5|Hervorrufung|Schaden|Nein|Kälteangriff in einem Kegel.
Greater Restoration|Mächtige Genesung|5|Bannmagie|Heilung|Nein|Beendet schwere ausgewählte Beeinträchtigungen.
Hold Monster|Monster festhalten|5|Verzauberung|Kontrolle|Ja|Lähmt ein geeignetes Ziel magisch.
Mass Cure Wounds|Massenwunden heilen|5|Bannmagie|Heilung|Nein|Heilt mehrere Kreaturen in einem Bereich.
Raise Dead|Tote erwecken|5|Nekromantie|Heilung|Nein|Bringt eine verstorbene Kreatur unter Bedingungen zurück.
Scrying|Ausspähung|5|Erkenntnis|Erkundung|Ja|Beobachtet ein entferntes Ziel.
Telekinesis|Telekinese|5|Verwandlung|Kontrolle|Ja|Bewegt Objekte oder Kreaturen magisch.
Teleportation Circle|Teleportationskreis|5|Beschwörung|Erkundung|Nein|Öffnet einen Zugang zu einem bekannten Kreis.
Wall of Force|Energiewand|5|Hervorrufung|Kontrolle|Ja|Erschafft eine magische Barriere.
Chain Lightning|Kettenblitz|6|Hervorrufung|Schaden|Nein|Blitz springt auf mehrere Ziele über.
Disintegrate|Auflösung|6|Verwandlung|Schaden|Nein|Strahl mit zerstörerischer Kraft.
Heal|Heilung|6|Bannmagie|Heilung|Nein|Heilt viele Trefferpunkte.
Heroes’ Feast|Heldenmahl|6|Beschwörung|Unterstützung|Nein|Magisches Mahl stärkt die Gruppe.
True Seeing|Wahrer Blick|6|Erkenntnis|Erkundung|Nein|Ermöglicht übernatürliche Sicht.
Wall of Ice|Eiswand|6|Hervorrufung|Kontrolle|Ja|Erschafft eine massive Eisbarriere.
Finger of Death|Finger des Todes|7|Nekromantie|Schaden|Nein|Nekrotischer Angriff mit gefährlichen Folgen.
Plane Shift|Ebenenwechsel|7|Beschwörung|Erkundung|Nein|Reise auf eine andere Existenzebene.
Regenerate|Regeneration|7|Verwandlung|Heilung|Nein|Heilt fortlaufend und kann Körperteile wiederherstellen.
Resurrection|Auferstehung|7|Nekromantie|Heilung|Nein|Bringt Tote unter Bedingungen zurück.
Teleport|Teleportieren|7|Beschwörung|Erkundung|Nein|Reise zu einem entfernten Ziel.
Antimagic Field|Antimagisches Feld|8|Bannmagie|Schutz|Ja|Unterdrückt viele magische Effekte in einem Bereich.
Earthquake|Erdbeben|8|Verwandlung|Kontrolle|Ja|Lässt den Boden großflächig beben.
Mind Blank|Gedankenleere|8|Bannmagie|Schutz|Nein|Schützt vor mentaler Beeinflussung und Erkenntnismagie.
Power Word Stun|Machtwort Betäubung|8|Verzauberung|Kontrolle|Nein|Betäubt ein Ziel nach den Zauberbedingungen.
Foresight|Voraussicht|9|Erkenntnis|Unterstützung|Nein|Verbessert die Reaktion auf zukünftige Gefahren.
Gate|Tor|9|Beschwörung|Erkundung|Ja|Öffnet einen Durchgang zwischen Ebenen.
Meteor Swarm|Meteoritenschwarm|9|Hervorrufung|Schaden|Nein|Verursacht enorme Flächenschäden.
Power Word Kill|Machtwort Tod|9|Verzauberung|Schaden|Nein|Tödliches Machtwort abhängig von den Trefferpunkten.
Time Stop|Zeitstopp|9|Verwandlung|Kontrolle|Nein|Gewährt zusätzliche Zeit für eigene Handlungen.
True Resurrection|Wahre Auferstehung|9|Nekromantie|Heilung|Nein|Mächtige Wiederbelebung unter besonderen Bedingungen.
Wish|Wunsch|9|Beschwörung|Erkundung|Nein|Sehr vielseitige, mächtige Magie mit möglichen Risiken.`))put('spells',en,de,desc,{'Grad':grade,'Schule':school,'Wirkung':role,'Konzentration':con},'Zauber – Kurzorientierung',{source:'D&D Zauber – Orientierung',edition:'2024 · Details prüfen',url:'https://www.dndbeyond.com/spells'});
for(const [en,de,desc] of rows(`Action|Aktion|Normalerweise steht dir in deinem Zug eine Aktion zur Verfügung.
Bonus Action|Bonusaktion|Nur nutzbar, wenn eine Fähigkeit oder Regel dir eine Bonusaktion erlaubt.
Reaction|Reaktion|Reagiert auf einen Auslöser; danach bis zum Beginn des nächsten eigenen Zugs nicht erneut verfügbar.
Dash|Spurt|Gewährt zusätzliche Bewegung in Höhe deiner Geschwindigkeit nach Modifikatoren.
Disengage|Rückzug|Verhindert normalerweise Gelegenheitsangriffe durch deine Bewegung in diesem Zug.
Dodge|Ausweichen|Erschwert sichtbaren Angreifern ihre Angriffe und hilft bei GE-Rettungswürfen.
Help|Helfen|Unterstützt eine andere Kreatur unter den jeweiligen Voraussetzungen.
Hide|Verstecken|Erfordert geeignete Deckung oder Sichtverhältnisse und eine Heimlichkeitsprobe.
Ready|Bereithalten|Bereitet eine Handlung mit Auslöser vor, die eine Reaktion benötigt.
Search|Suchen|Untersucht wahrnehmbare Hinweise mit einer passenden Weisheitsprobe.
Study|Studieren|Nutzt Wissen über Hinweise oder Kreaturen mit einer passenden Intelligenzprobe.
Influence|Beeinflussen|Versucht, die Haltung einer Kreatur mit sozialer Interaktion zu beeinflussen.
Utilize|Benutzen|Nutzt einen Gegenstand, wenn dessen Verwendung eine Aktion erfordert.
Magic|Magie|Wirkt einen Zauber mit entsprechender Wirkzeit oder nutzt magische Fähigkeiten.
Opportunity Attack|Gelegenheitsangriff|Kann als Reaktion ausgelöst werden, wenn ein sichtbarer Gegner den Nahkampfbereich durch eigene Bewegung verlässt.
Cover|Deckung|Halbe oder Dreivierteldeckung verbessert RK und GE-Rettungswürfe; vollständige Deckung verhindert viele direkte Angriffe.
Difficult Terrain|Schwieriges Gelände|Jeder Fuß Bewegung kostet normalerweise einen zusätzlichen Fuß Bewegungsbudget.
Concentration|Konzentration|Nur ein Konzentrationseffekt gleichzeitig; Schaden kann eine KON-Rettungsprobe auslösen.
Charmed|Bezaubert|Kann den Verursacher nicht angreifen; dieser hat Vorteil bei sozialen Interaktionen mit dem Ziel.
Blinded|Blind|Kann nicht sehen; eigene Angriffe haben Nachteil, Angriffe gegen die Kreatur Vorteil.
Deafened|Taub|Kann nicht hören und scheitert automatisch bei Proben, die Gehör erfordern.
Frightened|Verängstigt|Nachteil auf Proben und Angriffe bei sichtbarer Furchtquelle; freiwilliges Annähern ist eingeschränkt.
Grappled|Festgehalten|Geschwindigkeit ist 0; weitere Regeln betreffen Angriffe und Bewegung mit dem Festhalter.
Incapacitated|Handlungsunfähig|Keine Aktionen, Bonusaktionen oder Reaktionen; Konzentration endet.
Invisible|Unsichtbar|Erschwert Sicht und gewährt kampfrelevante Vorteile, sofern das Ziel nicht anderweitig gesehen wird.
Paralyzed|Gelähmt|Handlungsunfähig; ST- und GE-Rettungswürfe scheitern, nahe Treffer können kritisch sein.
Petrified|Versteinert|In feste Substanz verwandelt; besondere Schutz- und Handlungsunfähigkeitsregeln gelten.
Poisoned|Vergiftet|Nachteil auf Angriffe und Attributsproben.
Prone|Liegend|Angriffe der Kreatur erschwert; nahe Angreifer haben Vorteil, weiter entfernte Nachteil.
Restrained|Festgesetzt|Geschwindigkeit 0; Angriffe und GE-Rettungswürfe sind erschwert.
Stunned|Betäubt|Handlungsunfähig; ST- und GE-Rettungswürfe scheitern, Angriffe gegen das Ziel haben Vorteil.
Unconscious|Bewusstlos|Handlungsunfähig, liegend und ohne Wahrnehmung; besondere Trefferregeln gelten.
Exhaustion|Erschöpfung|Je Stufe werden D20-Proben um 2 und die Geschwindigkeit um 5 ft. gesenkt; die sechste Stufe ist tödlich.
Acid|Säureschaden|Schaden durch ätzende Stoffe oder Magie.
Bludgeoning|Wuchtschaden|Schaden durch stumpfe Schläge.
Cold|Kälteschaden|Schaden durch extreme Kälte.
Fire|Feuerschaden|Schaden durch Hitze oder Flammen.
Force|Energieschaden|Schaden durch rohe magische Kraft.
Lightning|Blitzschaden|Schaden durch elektrische Entladungen.
Necrotic|Nekrotischer Schaden|Schaden durch lebensfeindliche Energie.
Piercing|Stichschaden|Schaden durch spitze Gegenstände.
Poison|Giftschaden|Schaden durch giftige Substanzen.
Psychic|Psychischer Schaden|Schaden durch mentale Einwirkung.
Radiant|Gleißender Schaden|Schaden durch strahlende übernatürliche Energie.
Slashing|Hiebschaden|Schaden durch schneidende Waffen.
Thunder|Donnerschaden|Schaden durch starke Schallenergie.
Resistance|Resistenz|Halbiert Schaden einer betroffenen Art.
Immunity|Immunität|Verhindert den betroffenen Schaden oder Zustand.
Vulnerability|Verwundbarkeit|Verdoppelt den betroffenen Schaden.
Attunement|Gegenstandsbindung|Persönliche Verbindung zu einem magischen Gegenstand; normalerweise höchstens drei gleichzeitig.
Cleave|Spalten|Waffenmeisterschaft für einen möglichen zusätzlichen Angriff auf ein nahes zweites Ziel.
Graze|Streifen|Waffenmeisterschaft, die auch bei einem Fehlschlag begrenzten Schaden ermöglichen kann.
Nick|Kerbe|Verlegt den Zusatzangriff einer leichten Waffe in die Angriffsaktion.
Push|Stoßen|Erlaubt mit geeigneten Treffern das Zurückdrängen.
Sap|Schwächen|Erschwert den nächsten Angriff des getroffenen Ziels.
Slow|Verlangsamen|Verringert nach einem Treffer die Bewegungsgeschwindigkeit des Ziels.
Topple|Umwerfen|Ein Treffer kann nach einem misslungenen Rettungswurf das Ziel zu Boden werfen.
Vex|Reizen|Ein Treffer kann den folgenden Angriff gegen dasselbe Ziel erleichtern.`))put('rules',en,de,desc,{'Kategorie':'Regelbegriff'},'Regelglossar');
root.DDLexExtra=entries;if(typeof module!=='undefined')module.exports=entries;
})(typeof window==='undefined'?globalThis:window);

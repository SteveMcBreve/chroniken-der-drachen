/* Eigenständige Orientierungstexte; keine vollständigen Buchregeln. */
(function(root){'use strict';
const bg=`Acolyte|Akolyth|INT WIS CHA|Insight, Religion|Calligrapher’s Supplies|Magic Initiate|Cleric|Du hast in einem Tempel gelernt, anderen zu dienen.|Hüter eines elfischen Drachenschreins
Artisan|Handwerker|STR DEX INT|Investigation, Persuasion|Artisan’s Tools (Wahl)|Crafter||Du stellst Dinge her und kennst den Handel.|Lehrling einer Runenschmiede
Charlatan|Scharlatan|DEX CON CHA|Deception, Sleight of Hand|Forgery Kit|Skilled||Du kennst die Kunst der Täuschung.|Illusionskünstler auf einem Elfenmarkt
Criminal|Krimineller|DEX CON INT|Sleight of Hand, Stealth|Thieves’ Tools|Alert||Du kennst die verborgenen Wege einer Stadt.|Ehemaliger Dieb von Drachenreliquien
Entertainer|Unterhaltungskünstler|STR DEX CHA|Acrobatics, Performance|Musical Instrument (Wahl)|Musician||Du unterhältst Menschen mit deiner Kunst.|Sänger alter Drachenballaden
Farmer|Bauer|STR CON WIS|Animal Handling, Nature|Carpenter’s Tools|Tough||Du hast mit Land und Tieren gearbeitet.|Hof am Rand eines magischen Waldes
Guard|Wache|STR INT WIS|Athletics, Perception|Gaming Set (Wahl)|Alert||Du hast andere vor Gefahren geschützt.|Wache an einem Elfentor
Guide|Wegführer|DEX CON WIS|Stealth, Survival|Cartographer’s Tools|Magic Initiate|Druid|Du kennst Wege durch die Wildnis.|Pfadfinder in den Drachenbergen
Hermit|Einsiedler|CON WIS CHA|Medicine, Religion|Herbalism Kit|Healer||Du hast abseits der Gesellschaft gelebt.|Heiler in einem stillen Hain
Merchant|Händler|CON INT CHA|Animal Handling, Persuasion|Navigator’s Tools|Lucky||Du reist und handelst mit Waren.|Händler seltener Drachenschuppen
Noble|Adliger|STR INT CHA|History, Persuasion|Gaming Set (Wahl)|Skilled||Du kennst höfische Pflichten und Politik.|Kind eines elfischen Adelshauses
Sage|Gelehrter|CON INT WIS|Arcana, History|Calligrapher’s Supplies|Magic Initiate|Wizard|Du suchst Wissen und Zusammenhänge.|Forscher alter Drachenrunen
Sailor|Seemann|STR DEX WIS|Acrobatics, Perception|Navigator’s Tools|Tavern Brawler||Du hast auf Schiffen gearbeitet.|Seefahrer zwischen Elfeninseln
Scribe|Schreiber|DEX INT WIS|Investigation, Perception|Calligrapher’s Supplies|Skilled||Du arbeitest sorgfältig mit Schriftstücken.|Chronist eines Drachenarchivs
Soldier|Soldat|STR DEX CON|Athletics, Intimidation|Gaming Set (Wahl)|Savage Attacker||Du hast militärisches Training erfahren.|Veteran einer Grenzpatrouille
Wayfarer|Wanderer|DEX WIS CHA|Insight, Stealth|Thieves’ Tools|Lucky||Du hast gelernt, auf eigenen Füßen zu stehen.|Wanderer zwischen Waldsiedlungen`.split('\n').map(s=>{const [en,de,attrs,skills,tool,feat,choice,desc,idea]=s.split('|');return {en,de,attrs:attrs.split(' '),skills,tool,feat,choice,desc,idea,source:'PHB',kind:'background'};});
const legacyBg=`Haunted One|Heimgesuchter|COS|Zwei aus Arcana, Investigation, Religion, Survival|—||Eine düstere Erfahrung verfolgt dich.|Zeuge eines Drachenfluchs
Astral Drifter|Astralwanderer|SAIS|Insight, Religion|—|Magic Initiate|Du bist lange durch die Astralebene gereist.|Pilger der Sternendrachen
Wildspacer|Weltraumreisender|SAIS|Athletics, Survival|Navigator’s Tools; Vehicles (Space)|Tough|Du kennst Gefahren des Sternenraums.|Reisender auf einem Sternenschiff
Bandit Defector|Abtrünniger Bandit|HCS|Im Quellenbuch prüfen|Im Quellenbuch prüfen||Du hast ein Räuberleben hinter dir gelassen.|Ehemaliger Waldwegelagerer
Grounded|Bodenverbundener|HCS|Im Quellenbuch prüfen|Im Quellenbuch prüfen||Du bevorzugst als Vogelwesen das Leben am Waldboden.|Späher unter den Baumkronen
Wind-Touched|Windberührter|HCS|Im Quellenbuch prüfen|Im Quellenbuch prüfen||Dein Leben ist von einer besonderen Windverbindung geprägt.|Bote der Winddrachen`.split('\n').map(s=>{const [en,de,source,skills,tool,feat,desc,idea]=s.split('|');return {en,de,source,attrs:['STR','DEX','CON','INT','WIS','CHA'],skills,tool,feat,choice:en==='Astral Drifter'?'Cleric (Originalregel prüfen)':'',desc,idea,kind:'background',legacy:true,conditional:source==='HCS'};});
const feats=[];
function add(source,category,level,rows){for(const line of rows.trim().split('\n')){const [en,de,req,desc]=line.split('|');feats.push({en,de,req,desc,source,category,level,kind:'feat',conditional:source!=='PHB'});}}
add('PHB','Origin',1,`Alert|Wachsam|—|Reagiere schnell zu Kampfbeginn und tausche bei Bedarf deine Initiative.
Crafter|Handwerkskunst|—|Erlerne Werkzeuge und fertige einfache Ausrüstung.
Healer|Heiler|—|Versorge Verletzte mit einem Heilerset und verbessere Heilwürfe.
Lucky|Glückspilz|—|Nutze Glückspunkte, um Würfe zu deinen Gunsten zu beeinflussen.
Magic Initiate|Magieanfänger|—|Erlerne grundlegende Magie aus einer von drei Zauberlisten.
Musician|Musiker|—|Inspiriere Gefährten durch Musik nach einer Rast.
Savage Attacker|Wilder Angreifer|—|Erhalte eine zweite Chance beim Waffenschadenswurf.
Skilled|Geübt|—|Erlerne zusätzliche Fertigkeiten oder Werkzeuge.
Tavern Brawler|Tavernenschläger|—|Verbessere unbewaffnete und improvisierte Angriffe.
Tough|Zäh|—|Erhöhe deine maximalen Trefferpunkte.`);
add('PHB','General',4,`Ability Score Improvement|Attributsverbesserung|—|Verbessere deine Attributswerte.
Actor|Schauspieler|CHA 13+|Imitiere Stimmen und andere Personen.
Athlete|Athlet|STR oder DEX 13+|Verbessere Klettern, Springen und Aufstehen.
Charger|Stürmer|STR oder DEX 13+|Nutze Anlauf für einen energischen Angriff.
Chef|Koch|—|Bereite stärkende Speisen für die Gruppe zu.
Crossbow Expert|Armbrustexperte|DEX 13+|Setze Armbrüste flexibler ein.
Crusher|Zermalmer|—|Bewege Gegner mit Wuchtschaden und unterstütze Folgeangriffe.
Defensive Duelist|Defensiver Duellant|DEX 13+|Pariere Nahkampfangriffe mit einer Finessewaffe.
Dual Wielder|Zweiwaffenkämpfer|STR oder DEX 13+|Erweitere deine Möglichkeiten mit zwei Waffen.
Durable|Ausdauernd|—|Verbessere Überleben und Erholung.
Elemental Adept|Elementarexperte|Spellcasting oder Pact Magic|Spezialisiere dich auf eine elementare Schadensart.
Fey Touched|Feenberührt|—|Erhalte Feenmagie und kurze Teleportation.
Grappler|Ringkämpfer|STR oder DEX 13+|Verbinde Nahkampf mit Festhalten und Beweglichkeit.
Great Weapon Master|Meister großer Waffen|STR 13+|Verbessere Angriffe mit schweren Waffen.
Heavily Armored|Schwere Rüstung|Medium Armor Training|Erlerne das Tragen schwerer Rüstung.
Heavy Armor Master|Meister schwerer Rüstung|Heavy Armor Training|Verringere bestimmte Schäden in schwerer Rüstung.
Inspiring Leader|Inspirierender Anführer|WIS oder CHA 13+|Stärke die Gruppe mit einer inspirierenden Ansprache.
Keen Mind|Scharfer Verstand|INT 13+|Vertiefe Wissensfertigkeiten und Analyse.
Lightly Armored|Leichte Rüstung|—|Erhalte Training mit leichter Rüstung und Schilden.
Mage Slayer|Magierjäger|—|Bedränge Zaubernde und schütze dich vor mentalen Effekten.
Martial Weapon Training|Kriegswaffentraining|—|Erlerne den Umgang mit Kriegswaffen.
Medium Armor Master|Meister mittlerer Rüstung|Medium Armor Training|Nutze Geschicklichkeit besser in mittlerer Rüstung.
Moderately Armored|Mittlere Rüstung|Light Armor Training|Erlerne das Tragen mittlerer Rüstung.
Mounted Combatant|Berittener Kämpfer|—|Kämpfe effektiver vom Reittier aus und beschütze es.
Observant|Aufmerksam|INT oder WIS 13+|Schärfe Wahrnehmung oder Nachforschung.
Piercer|Durchbohrer|—|Verbessere Angriffe mit Stichschaden.
Poisoner|Giftmischer|—|Bereite Gifte vor und setze sie im Kampf ein.
Polearm Master|Stangenwaffenmeister|STR oder DEX 13+|Nutze Reichweite und Zusatzangriffe bestimmter Waffen.
Resilient|Widerstandsfähig|—|Verbessere einen bisher ungeübten Rettungswurf.
Ritual Caster|Ritualzauberer|INT, WIS oder CHA 13+|Lerne magische Rituale.
Sentinel|Wächter|STR oder DEX 13+|Halte Feinde in deiner Nähe auf.
Shadow Touched|Schattenberührt|—|Erhalte Unsichtbarkeit und zusätzliche Schattenmagie.
Sharpshooter|Scharfschütze|DEX 13+|Überwinde typische Hindernisse beim Fernkampf.
Shield Master|Schildmeister|Shield Training|Nutze deinen Schild für Angriffskontrolle und Schutz.
Skill Expert|Fertigkeitsexperte|—|Vertiefe eine Fertigkeit bis zur Expertise.
Skulker|Schleicher|DEX 13+|Verbessere Heimlichkeit und Sinne.
Slasher|Schlitzer|—|Schwäche die Beweglichkeit von Gegnern mit Hiebschaden.
Speedy|Flink|DEX oder CON 13+|Bewege dich schneller und entkomme leichter.
Spell Sniper|Zauberscharfschütze|Spellcasting oder Pact Magic|Verbessere die Reichweite und Flexibilität von Zauberangriffen.
Telekinetic|Telekinetisch|—|Bewege kleine Dinge oder Kreaturen mit Geisteskraft.
Telepathic|Telepathisch|—|Kommuniziere gedanklich und erkenne Gedanken.
War Caster|Kampfzauberer|Spellcasting oder Pact Magic|Halte Konzentration leichter aufrecht und wirke im Kampf.
Weapon Master|Waffenmeister|—|Erlerne eine Waffenmeisterschaft.`);
add('PHB','Fighting Style',null,`Archery|Bogenschießen|Fighting Style|Verbessere Fernkampf-Trefferwürfe.
Blind Fighting|Blindkampf|Fighting Style|Nimm Gegner in unmittelbarer Nähe ohne Sicht wahr.
Defense|Verteidigung|Fighting Style|Verbessere Schutz beim Tragen von Rüstung.
Dueling|Duellieren|Fighting Style|Verbessere Schaden mit einer einhändigen Nahkampfwaffe.
Great Weapon Fighting|Kampf mit großen Waffen|Fighting Style|Verbessere niedrige Schadenswürfe geeigneter Waffen.
Interception|Abfangen|Fighting Style|Reduziere Schaden gegen einen nahen Verbündeten.
Protection|Schutz|Fighting Style|Beschütze einen nahen Verbündeten mit dem Schild.
Thrown Weapon Fighting|Wurfwaffenkampf|Fighting Style|Verbessere Schaden mit Wurfwaffen.
Two-Weapon Fighting|Kampf mit zwei Waffen|Fighting Style|Verbessere den Zusatzangriff mit leichten Waffen.
Unarmed Fighting|Waffenloser Kampf|Fighting Style|Verstärke Faustkampf und Ringkampf.`);
add('PHB','Epic Boon',19,`Boon of Combat Prowess|Gabe der Kampfkunst|—|Verwandle bestimmte Fehlschläge bei Angriffen in Treffer.
Boon of Dimensional Travel|Gabe der Dimensionsreise|—|Teleportiere dich nach geeigneten Aktionen.
Boon of Energy Resistance|Gabe der Energieresistenz|—|Erhalte Schutz gegen ausgewählte Schadensarten.
Boon of Fate|Gabe des Schicksals|—|Beeinflusse entscheidende Würfe.
Boon of Fortitude|Gabe der Lebenskraft|—|Erhöhe deine Lebenskraft und Heilung.
Boon of Irresistible Offense|Gabe des unaufhaltsamen Angriffs|—|Überwinde bestimmte Resistenzen mit Waffenangriffen.
Boon of Recovery|Gabe der Erholung|—|Erhalte starke Möglichkeiten zur Selbstrettung.
Boon of Skill|Gabe des Könnens|—|Meistere zahlreiche Fertigkeiten.
Boon of Speed|Gabe der Geschwindigkeit|—|Bewege dich außergewöhnlich schnell.
Boon of Spell Recall|Gabe der Zaubererinnerung|Spellcasting|Bewahre unter Umständen einen Zauberplatz.
Boon of the Night Spirit|Gabe des Nachtgeistes|—|Nutze besondere Kräfte in Dunkelheit.
Boon of Truesight|Gabe der wahren Sicht|—|Durchschaue viele magische Täuschungen.`);
add('XGE','Legacy',null,`Bountiful Luck|Geteiltes Glück|Halfling|Hilf einem Gefährten bei einer natürlichen Eins.
Dragon Fear|Drachenfurcht|Dragonborn|Nutze eine furchterregende Drachenpräsenz.
Dragon Hide|Drachenhaut|Dragonborn|Entwickle Schuppen und natürliche Waffen.
Drow High Magic|Drow-Hochmagie|Drow|Vertiefe angeborene Drow-Zauber.
Dwarven Fortitude|Zwergische Zähigkeit|Dwarf|Erhole dich unter bestimmten Kampfbedingungen.
Elven Accuracy|Elfische Präzision|Elf oder Half-Elf|Verbessere bestimmte Angriffe mit Vorteil.
Fade Away|Verblassen|Gnome|Entziehe dich nach einem Treffer der Sicht.
Fey Teleportation|Feenteleportation|High Elf|Erlerne kurze Teleportation.
Flames of Phlegethos|Flammen von Phlegethos|Tiefling|Verstärke Feuermagie.
Infernal Constitution|Infernalische Konstitution|Tiefling|Erhalte zusätzliche Widerstandskraft.
Orcish Fury|Orkischer Zorn|Half-Orc|Entfessle besondere Kampfkraft.
Prodigy|Naturtalent|Human, Half-Elf oder Half-Orc|Erlerne und vertiefe Fertigkeiten.
Second Chance|Zweite Chance|Halfling|Erhalte eine zweite Chance gegen einen Angriff.
Squat Nimbleness|Kleine Wendigkeit|Dwarf oder Small|Verbessere Bewegung und Befreiung aus Griffen.
Wood Elf Magic|Waldelfenmagie|Wood Elf|Erlerne zusätzliche Naturzauber.`);
add('TCE','Legacy',null,`Artificer Initiate|Magieschmied-Anfänger|—|Erlerne einen kleinen Teil der Magieschmiedmagie.
Eldritch Adept|Paktadept|Spellcasting oder Pact Magic|Erlerne eine geeignete schaurige Anrufung.
Fighting Initiate|Kampfstil-Anfänger|Kriegswaffenübung|Erlerne einen Kampfstil nach älteren Regeln.
Gunner|Schütze|—|Spezialisiere dich auf Feuerwaffen.
Metamagic Adept|Metamagie-Adept|Spellcasting oder Pact Magic|Lerne, Zauber mit Metamagie anzupassen.`);
add('HCS','Legacy',null,`Aerial Expert|Flugexperte|Glide|Verbessere die Beweglichkeit beim Gleiten.
Bandit Cunning|Banditenschläue|Original prüfen|Analysiere Gegner und nutze Scharfsinn zur Verteidigung.
Heavy Glider|Schwerer Gleiter|Glide|Gleite mit schwererer Ausrüstung.
Opportunistic Thief|Gelegenheitsdieb|Original prüfen|Nutze Ablenkungen, um Gegenstände zu entwenden.
Perfect Landing|Perfekte Landung|Original prüfen|Verringere Risiken eines Sturzes.
Speech of the Ancient Beasts|Sprache alter Bestien|Original prüfen|Verbessere Kommunikation mit bestimmten Tieren.
Woodwise|Waldkundig|Original prüfen|Bewege dich sicherer in natürlichen Umgebungen.`);
const sourceNames={PHB:'Player’s Handbook 2024',COS:'Curse of Strahd: Character Options',SAIS:'Spelljammer',HCS:'Humblewood',XGE:'Xanathar’s Guide to Everything',TCE:'Tasha’s Cauldron of Everything',HOME:'Homebrew'};
const categories={Origin:'Herkunftstalent',General:'Allgemeines Talent','Fighting Style':'Kampfstiltalent','Epic Boon':'Epische Gabe',Legacy:'Ältere Erweiterung',Homebrew:'Eigenes Talent'};
const attrNames={STR:'Stärke',DEX:'Geschicklichkeit',CON:'Konstitution',INT:'Intelligenz',WIS:'Weisheit',CHA:'Charisma'};
const normal=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filter(items,{q='',source='',category='',attr='',level='',extra=true}={}){return items.filter(x=>(extra||!x.conditional)&&(!source||x.source===source)&&(!category||x.category===category)&&(!attr||(x.attrs||[]).includes(attr))&&(!level||x.level!==null&&x.level<=Number(level))&&normal([x.en,x.de,x.desc,x.skills,x.tool,x.feat,x.req,x.choice,x.idea,sourceNames[x.source],categories[x.category],(x.attrs||[]).map(a=>attrNames[a]).join(' ')].join(' ')).includes(normal(q)));}
function matchBackground(name,items=bg.concat(legacyBg)){return items.find(x=>normal(x.en)===normal(name)||normal(x.de)===normal(name));}
function matchFeats(text,items=feats){const n=normal(text);return items.filter(x=>{const needle=normal(x.en).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(?:^|\\n)\\s*\\*\\s*'+needle+'(?=\\s*(?:[•(]|$))','m').test(n);});}
const api={backgrounds:bg.concat(legacyBg),feats,sourceNames,categories,attrNames,filter,matchBackground,matchFeats};root.DDOrigins=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);

// Ponytail – App-Logik, 3D-Animations-Engine und Übungskatalog
{
const CAT={mob:'Mobilität',atem:'Atmung',kraft:'Kraft',stab:'Stabilität',dehn:'Dehnung',ent:'Entspannung',cardio:'Cardio',yoga:'Yoga'};
// po (Entspannen): Position für die Reihenfolge 1 Stand, 2 Sitz, 3 Vierfüßler/Knien, 4 Liegen; rx = auch im Modus Entspannen
// Cardio (c:'cardio'): hv = beinbetont (wechselt sich mit leichteren ab), lm = erst ab diesem Cardio-Level (Übungen mit Sprung)
// Yoga: yo = Teil der Einheit (a Ankommen, w Aufwärmen, f Fluss, s Stehen, b Boden, e Ende) und Platz darin; c:'yoga' = nur im Modus Yoga
// t: r = Wiederholungen, h = Halten (Sek.); b/m = Wert bei Level 1 / 10; s = pro Seite
const EX=[
{id:'katzekuh',yo:'w1',rx:1,po:3,n:'Katze-Kuh',mo:'home',c:'mob',t:'r',b:6,m:12,eq:'ohne',cu:['Vierfüßlerstand, Hände unter Schultern','Ausatmen: Rücken rund, Kinn zur Brust','Einatmen: Brustbein nach vorn, Blick leicht nach oben','Langsam, Wirbel für Wirbel']},
{id:'kinn',n:'Doppelkinn (Chin Tuck)',mo:'home',c:'mob',t:'r',b:8,m:15,eq:'ohne',cu:['Aufrecht sitzen oder stehen','Kinn gerade nach hinten schieben, nicht nach unten','2 Sekunden halten, Nacken wird lang']},
{id:'wandliegestuetz',n:'Wand-Liegestütz',mo:'home',c:'kraft',t:'r',b:8,m:20,eq:'Wand',cu:['Hände schulterbreit auf Schulterhöhe an die Wand','Körper bleibt eine Linie, Bauch leicht fest','Brust zur Wand senken, Ellbogen etwa 45° vom Körper','Oben die Schulterblätter auseinanderschieben']},
{id:'iyt',n:'I-Y-T vorgebeugt',mo:'home',c:'kraft',t:'r',b:4,m:10,eq:'ohne (oder 2 Wasserflaschen)',cu:['Knie leicht gebeugt, Oberkörper aus der Hüfte nach vorn','Arme nacheinander als I, Y und T heben','Daumen zeigen nach oben, Schulterblätter nach hinten unten','Nacken lang, Blick zum Boden']},
{id:'kobra',yo:'b2',n:'Kleine Kobra',mo:'home',c:'mob',t:'r',b:6,m:12,eq:'Matte',cu:['Bauchlage, Hände neben der Brust','Brustbein nach vorn oben schieben, Becken bleibt am Boden','Ellbogen bleiben gebeugt und nah am Körper','Nur so weit, wie es im unteren Rücken angenehm bleibt']},
{id:'welpe',yo:'w4',rx:1,po:3,n:'Welpen-Dehnung',mo:'home',c:'dehn',t:'h',b:20,m:45,eq:'Matte',cu:['Vierfüßlerstand, Hüfte bleibt über den Knien','Hände nach vorn wandern lassen, Brust sinkt Richtung Boden','Arme lang, Achseln öffnen sich','Ruhig in den Brustkorb atmen']},
{id:'einbeinbruecke',n:'Einbeiniges Beckenheben',mo:'home',c:'kraft',t:'r',b:5,m:12,s:1,eq:'ohne',cu:['Rückenlage, ein Fuß aufgestellt, das andere Bein gestreckt','Becken über die Ferse anheben','Becken bleibt waagerecht, kippt nicht zur Seite','Oben kurz halten, langsam absenken']},
{id:'goodmorning',n:'Good Morning',mo:'home',c:'kraft',t:'r',b:8,m:15,eq:'ohne',cu:['Hüftbreit stehen, Hände am Hinterkopf, Ellbogen weit','Knie leicht beugen, Po nach hinten schieben','Rücken bleibt gerade, bis es hinten im Oberschenkel zieht','Über die Hüfte aufrichten']},
{id:'ringrudern',n:'Ring-Rudern',mo:'home',c:'kraft',t:'r',b:6,m:15,eq:'Turnringe',rg:'neig',cu:['Ringe auf Bauchhöhe, Füße vor dem Ankerpunkt','Körper bleibt eine Linie von Kopf bis Ferse','Brust zu den Ringen ziehen, Ellbogen nah am Körper','Schulterblätter zuerst nach hinten unten, langsam ablassen']},
{id:'ringeinarm',n:'Einarmiges Ring-Rudern',mo:'home',c:'kraft',t:'r',b:4,m:10,s:1,eq:'Turnringe',rg:'neig',cu:['Ein Ring, Körper schräg zurückgelehnt','Becken und Schultern bleiben waagerecht, nicht aufdrehen','Freier Arm zeigt zum Ankerpunkt','Schwächere Seite zuerst, bei Skoliose mit der Physio abstimmen']},
{id:'ringfacepull',n:'Face Pull an den Ringen',mo:'home',c:'kraft',t:'r',b:6,m:15,eq:'Turnringe',rg:'neig',cu:['Ringe auf Brusthöhe, schräg zurücklehnen','Ringe zur Stirn ziehen, Ellbogen hoch und weit','Hände drehen nach außen, Daumen zeigen nach hinten','Kurz halten, Nacken lang']},
{id:'ringy',n:'Y-Raise an den Ringen',mo:'home',c:'kraft',t:'r',b:5,m:12,eq:'Turnringe',rg:'neig',cu:['Ringe auf Brusthöhe, Arme gestreckt','Arme gestreckt zu einem Y über den Kopf führen','Schulterblätter nach unten ziehen, Rippen bleiben unten','Langsam zurück, kein Hohlkreuz']},
{id:'ringscap',n:'Schulterblatt-Züge im Hang',mo:'home',c:'stab',t:'r',b:6,m:12,eq:'Turnringe',rg:'hang',cu:['Ringe hoch, Arme gestreckt, Füße bleiben am Boden','Erst locker hängen lassen, Schultern zu den Ohren','Nur die Schulterblätter nach unten ziehen, Arme bleiben gestreckt','2 Sekunden halten, langsam lösen']},
{id:'ringrollout',n:'Ring-Rollout im Kniestand',mo:'home',c:'stab',t:'r',b:5,m:12,eq:'Turnringe und Kissen',rg:'roll',cu:['Ringe tief, Kniestand auf einem Kissen','Bauch fest, Becken leicht eingerollt','Arme gestreckt nach vorn oben schieben, Körper bleibt eine Linie','Nur so weit, wie kein Hohlkreuz entsteht']},
{id:'nicken',n:'Kopfnicken in Rückenlage',mo:'home',c:'stab',t:'r',b:5,m:10,eq:'ohne',cu:['Rückenlage, Beine aufgestellt, Hinterkopf liegt auf','Ganz klein nicken, als würdest du leise „Ja“ sagen','Hinterkopf bleibt am Boden, 10 Sekunden halten','Vorne am Hals bleibt es weich, nicht hart anspannen']},
{id:'kopfheben',n:'Chin Tuck mit Kopfheben',mo:'home',c:'kraft',t:'h',b:10,m:30,eq:'ohne',cu:['Rückenlage, Beine aufgestellt','Erst Doppelkinn machen, dann den Kopf 1–2 cm anheben','Halten, solange das Kinn eingezogen bleibt','Schiebt sich das Kinn nach vorn: ablegen und Pause']},
{id:'isonacken',n:'Nacken-Isometrie mit der Hand',mo:'home',c:'stab',t:'h',b:6,m:15,eq:'ohne',cu:['Aufrecht stehen oder sitzen, Kinn leicht eingezogen','Hand an Stirn, Hinterkopf, dann jede Seite','Kopf drückt sanft gegen die Hand (etwa 30 %), bewegt sich aber nicht','Zeit gilt pro Richtung, ruhig weiteratmen']},
{id:'bauchkopf',n:'Kopfheben in Bauchlage',mo:'home',c:'kraft',t:'r',b:6,m:12,eq:'Handtuch',cu:['Bauchlage, Stirn auf einem gefalteten Handtuch','Kinn leicht einziehen, Stirn 1–2 cm anheben','Blick bleibt zum Boden, nicht nach vorn schauen','3 Sekunden halten, langsam ablegen']},
{id:'vfnacken',n:'Nackenstrecken im Vierfüßlerstand',mo:'home',c:'mob',t:'r',b:6,m:12,eq:'ohne',cu:['Vierfüßlerstand, Rücken lang, Blick zum Boden','Kopf langsam zur Brust sinken lassen','Wirbel für Wirbel zurück, bis der Kopf in Verlängerung der Wirbelsäule ist','Nicht über die Linie hinaus in den Nacken strecken']},
{id:'atem360',n:'360°-Atmung',mo:'home',c:'atem',t:'h',b:45,m:90,eq:'ohne',cu:['Rückenlage, Beine aufgestellt, Hände an die Rippen','In die Rippen atmen: seitlich und nach hinten weiten','Lang ausatmen, Rippen sinken weich','Gezielt in die flachere Rückenseite atmen, wenn deine Physio das empfiehlt']},
{id:'buch',n:'Aufrichten mit Buch',mo:'home',c:'atem',t:'h',b:30,m:75,eq:'Buch',cu:['Leichtes Buch auf den Kopf legen','Scheitel Richtung Decke schieben, als würde dich ein Zopf nach oben ziehen','Schultern breit und tief, ruhig weiteratmen']},
{id:'buchoffen',rx:1,po:4,n:'Offenes Buch',mo:'home',c:'mob',t:'r',b:5,m:10,s:1,eq:'ohne',cu:['Seitlage, Knie 90° gebeugt, Arme gestreckt nach vorn','Oberen Arm im Bogen nach hinten öffnen, Blick folgt','Knie bleiben aufeinander']},
{id:'besen',n:'Besenstiel-Durchzug',mo:'home',c:'mob',t:'r',b:6,m:12,eq:'Besenstiel',cu:['Besenstiel weit greifen, Arme gestreckt','Langsam über den Kopf nach hinten führen, soweit schmerzfrei','Rippen bleiben unten, kein Hohlkreuz']},
{id:'wandengel',n:'Wandengel',mo:'home',c:'kraft',t:'r',b:6,m:15,eq:'Wand',cu:['Rücken, Hinterkopf und Becken an der Wand','Arme wie ein Kaktus an die Wand','Langsam nach oben gleiten, nur so weit, wie Kontakt bleibt']},
{id:'birddog',yo:'w2',n:'Bird Dog',mo:'home',c:'stab',t:'r',b:5,m:12,s:1,eq:'ohne',cu:['Vierfüßlerstand, Rücken lang','Gegenüberliegenden Arm und Bein strecken','2 Sekunden halten, Becken bleibt waagerecht']},
{id:'bruecke',yo:'b6',n:'Beckenheben',mo:'home',c:'kraft',t:'r',b:8,m:20,eq:'ohne',cu:['Rückenlage, Füße hüftbreit','Becken anheben, bis Knie, Hüfte und Schultern eine Linie bilden','Oben Po fest anspannen, langsam absenken']},
{id:'deadbug',n:'Dead Bug',mo:'home',c:'stab',t:'r',b:5,m:12,s:1,eq:'ohne',cu:['Rückenlage, Arme zur Decke, Knie über der Hüfte','Unterer Rücken bleibt am Boden','Arm und gegenüberliegendes Bein langsam absenken']},
{id:'seitstuetz',yo:'b3',n:'Seitstütz auf den Knien',mo:'home',c:'stab',t:'h',b:15,m:45,s:1,eq:'ohne',cu:['Ellbogen unter der Schulter, Knie gebeugt','Becken anheben, Körper bildet eine Linie','Bei Skoliose: Seitenbetonung mit der Physio abstimmen']},
{id:'ytw',n:'Y-T-W in Bauchlage',mo:'home',c:'kraft',t:'r',b:4,m:10,eq:'ohne',cu:['Bauchlage, Stirn auf einem Handtuch','Arme als Y, dann T, dann W leicht anheben','Schulterblätter nach hinten unten ziehen, Nacken lang']},
{id:'schwimmer',n:'Schwimmer',mo:'home',c:'kraft',t:'h',b:15,m:40,eq:'ohne',cu:['Bauchlage, Arme lang nach vorn','Arme und Beine knapp über dem Boden flattern','Blick zum Boden, Bauch leicht fest']},
{id:'handtuch',n:'Handtuch-Rudern an der Tür',mo:'home',c:'kraft',t:'r',b:8,m:18,eq:'Handtuch und Tür',cu:['Handtuch um die Türklinke, Tür sicher geschlossen','Enden greifen, leicht zurücklehnen','Ellbogen nach hinten ziehen, Schulterblätter zusammen']},
{id:'flaschen',n:'Vorgebeugtes Rudern mit Wasserflaschen',mo:'home',c:'kraft',t:'r',b:8,m:16,eq:'2 Wasserflaschen',cu:['Hüftbreit stehen, Oberkörper aus der Hüfte nach vorn','Rücken gerade, Flaschen hängen unter den Schultern','Ellbogen eng zur Hüfte ziehen']},
{id:'rucksack',n:'Hüftbeuge mit Rucksack',mo:'home',c:'kraft',t:'r',b:8,m:15,eq:'Rucksack',cu:['Rucksack vor der Brust halten','Po nach hinten schieben, Rücken bleibt lang','Hüfte nach vorn bringen und aufrichten']},
{id:'wandsitz',n:'Wandsitz',mo:'home',c:'kraft',t:'h',b:20,m:60,eq:'Wand',cu:['Rücken an der Wand, Knie etwa 90°','Kopf und Becken an der Wand halten','Gewicht auf den Fersen']},
{id:'kind',yo:'w5',rx:1,po:3,n:'Kindhaltung zur Seite',mo:'home',c:'dehn',t:'h',b:20,m:40,s:1,eq:'ohne',cu:['Aus dem Fersensitz nach vorn ablegen','Beide Hände zu einer Seite wandern lassen','In die gedehnte Flanke atmen']},
{id:'hueftbeuger',yo:'b1',rx:1,po:3,n:'Hüftbeuger-Dehnung',mo:'home',c:'dehn',t:'h',b:20,m:45,s:1,eq:'Kissen',cu:['Halber Kniestand, Knie auf einem Kissen','Becken aufrichten, Po anspannen','Leicht nach vorn schieben, bis es in der Leiste zieht']},
{id:'brustdehn',rx:1,po:1,n:'Brustdehnung im Türrahmen',mo:'home',c:'dehn',t:'h',b:20,m:40,eq:'Türrahmen',cu:['Unterarme auf Schulterhöhe an den Rahmen','Einen Schritt nach vorn, Brust öffnet sich','Schultern bleiben tief']},
{id:'latzug',n:'Latzug',mo:'gym',c:'kraft',t:'r',b:8,m:12,eq:'Latzugmaschine',w:1,cu:['Griff etwas breiter als schulterbreit','Brust heraus, Stange zum oberen Brustbein ziehen','Kontrolliert nach oben lassen']},
{id:'kabelrudern',n:'Rudern am Kabel',mo:'gym',c:'kraft',t:'r',b:8,m:12,eq:'Kabelzug / Rudermaschine',w:1,cu:['Aufrecht sitzen, Knie leicht gebeugt','Griff zum Bauch ziehen, Schulterblätter zusammen','Oberkörper bleibt ruhig']},
{id:'facepull',n:'Face Pulls',mo:'gym',c:'kraft',t:'r',b:10,m:15,eq:'Kabelzug mit Seil',w:1,cu:['Seil auf Augenhöhe','Zum Gesicht ziehen, Hände nach außen drehen','Ellbogen hoch, kurz halten']},
{id:'reversefly',n:'Reverse Butterfly',mo:'gym',c:'kraft',t:'r',b:10,m:15,eq:'Butterfly-Maschine',w:1,cu:['Brust an das Polster','Arme leicht gebeugt nach hinten öffnen','Langsam zurück, Nacken entspannt']},
{id:'hyper',n:'Rückenstrecker',mo:'gym',c:'kraft',t:'r',b:8,m:15,eq:'Hyperextension-Bank',cu:['Polster knapp unter dem Hüftknochen','Aus der Hüfte absenken, Rücken gerade','Bis zur Linie aufrichten, nicht überstrecken']},
{id:'rdl',n:'Rumänisches Kreuzheben',mo:'gym',c:'kraft',t:'r',b:8,m:12,eq:'Kurzhanteln',w:1,cu:['Hanteln vor den Oberschenkeln','Hüfte nach hinten, Hanteln nah an den Beinen','Rücken neutral, über die Hüfte aufrichten']},
{id:'pallof',n:'Pallof Press',mo:'gym',c:'stab',t:'r',b:8,m:12,s:1,eq:'Kabelzug',w:1,cu:['Seitlich zum Kabel stehen, Griff an der Brust','Arme gerade nach vorn drücken','Nicht zur Seite drehen lassen']},
{id:'suitcase',n:'Einseitiges Tragen',mo:'gym',c:'stab',t:'h',b:20,m:45,s:1,eq:'Kurzhantel oder Kettlebell',w:1,cu:['Gewicht in einer Hand, aufrecht gehen','Schultern waagerecht, nicht zur Seite kippen','Seite wechseln']},
{id:'goblet',n:'Goblet Squat',mo:'kb',c:'kraft',t:'r',b:8,m:12,eq:'Kettlebell',w:1,cu:['Kettlebell vor der Brust','Tief in die Hocke, Brust bleibt offen','Knie folgen den Zehen']},
{id:'beinpresse',n:'Beinpresse',mo:'gym',c:'kraft',t:'r',b:10,m:15,eq:'Beinpresse',w:1,cu:['Unterer Rücken bleibt am Polster','Knie nicht ganz durchstrecken','Kontrolliert absenken']},
{id:'plankball',n:'Unterarmstütz',mo:'gym',c:'stab',t:'h',b:20,m:50,eq:'Matte',cu:['Ellbogen unter den Schultern','Körper eine Linie, Bauch fest','Nicht ins Hohlkreuz fallen']},
{id:'kbswing',n:'Kettlebell Swing',mo:'kb',c:'kraft',t:'r',b:10,m:20,eq:'Kettlebell',w:1,cu:['Füße etwas breiter als hüftbreit','Kettlebell zwischen den Beinen nach hinten schwingen, Hüfte nach hinten','Explosiv aus der Hüfte strecken, Arme nur führen','Oben aufrecht, Po und Bauch fest, kein Hohlkreuz']},
{id:'hipthrust',n:'Hip Thrust',mo:'gym',c:'kraft',t:'r',b:8,m:12,eq:'Bank und Langhantel',w:1,cu:['Oberer Rücken an der Bankkante, Stange auf der Hüfte','Füße so stellen, dass die Schienbeine oben senkrecht sind','Becken anheben, bis Schultern, Hüfte und Knie eine Linie bilden','Kinn leicht eingezogen, Rippen unten']},
{id:'einarmrudern',n:'Einarmiges Kurzhantel-Rudern',mo:'gym',c:'kraft',t:'r',b:8,m:12,s:1,eq:'Kurzhantel und Bank',w:1,cu:['Eine Hand auf der Bank, Rücken gerade','Hantel zur Hüfte ziehen, Ellbogen nah am Körper','Oberkörper dreht nicht auf','Schwächere Seite zuerst, bei Skoliose mit der Physio abstimmen']},
{id:'bulgarian',n:'Bulgarische Kniebeuge',mo:'gym',c:'kraft',t:'r',b:6,m:12,s:1,eq:'Kurzhanteln und Bank',w:1,cu:['Hinterer Fuß auf der Bank, vorderer Fuß weit vorn','Senkrecht nach unten absenken, Oberkörper aufrecht','Vorderes Knie folgt den Zehen','Über die vordere Ferse hochdrücken']},
{id:'aussenrot',n:'Außenrotation am Kabel',mo:'gym',c:'stab',t:'r',b:10,m:15,s:1,eq:'Kabelzug',w:1,cu:['Seitlich zum Kabel, Ellbogen 90° gebeugt am Körper','Unterarm vom Bauch nach außen drehen','Ellbogen bleibt an der Seite (Handtuch einklemmen)','Langsam zurück, leichtes Gewicht']},
{id:'nackenseit',n:'Nacken-Seitdehnung',mo:'home',c:'ent',t:'h',b:45,m:60,po:1,eq:'ohne',cu:['Aufrecht stehen oder sitzen, Schultern sinken lassen','Ohr langsam Richtung Schulter neigen, Blick bleibt nach vorn','Ein paar Atemzüge halten, dann die Seite wechseln','Nur ziehen lassen, nie drücken']},
{id:'kopfhalb',n:'Halbe Kopfkreise',mo:'home',c:'ent',t:'h',b:45,m:60,po:1,eq:'ohne',cu:['Kinn locker zur Brust sinken lassen','Kopf im Halbkreis von Schulter zu Schulter rollen','Nicht nach hinten in den Nacken kreisen','Langsam, mit dem Atem']},
{id:'schulterkreis',n:'Schulterkreisen',mo:'home',c:'ent',t:'h',b:45,m:60,po:1,eq:'ohne',cu:['Arme hängen locker','Schultern nach vorn, oben, hinten und unten kreisen','Hinten unten die Schulterblätter sanft zusammenführen','Groß und langsam kreisen']},
{id:'armpendel',n:'Armpendel im Vorbeugen',mo:'home',c:'ent',t:'h',b:30,m:45,s:1,po:1,eq:'Stuhl oder Tisch',cu:['Eine Hand auf Stuhl oder Tisch, Oberkörper nach vorn','Der freie Arm hängt schwer nach unten','Kleine Kreise aus dem Körper anstoßen, der Arm pendelt mit','Schulter bleibt ganz locker']},
{id:'nadeloehr',yo:'w3',n:'Nadelöhr im Vierfüßlerstand',mo:'home',c:'ent',t:'h',b:30,m:45,s:1,po:3,eq:'Matte',cu:['Vierfüßlerstand, Hüfte über den Knien','Einen Arm unter dem Körper zur anderen Seite schieben','Schulter und Schläfe sinken Richtung Boden','In den oberen Rücken atmen, dann zurück aufdrehen']},
{id:'sitzdrehung',n:'Sitzende Drehung',mo:'home',c:'ent',t:'h',b:45,m:60,po:2,eq:'Stuhl',cu:['Aufrecht auf der Stuhlkante, Füße fest am Boden','Einatmen: lang machen','Ausatmen: Oberkörper zur Seite drehen, Becken bleibt gerade','Abwechselnd zu beiden Seiten, ohne Schwung']},
{id:'halbmond',yo:'s5',n:'Seitneigung im Stand (Halbmond)',mo:'home',c:'ent',t:'h',b:45,m:60,po:1,eq:'ohne',cu:['Hüftbreit stehen, einen Arm über den Kopf','Oberkörper zur Gegenseite neigen, nicht nach vorn kippen','In die gedehnte Flanke atmen','Abwechselnd zu beiden Seiten']},
{id:'drehsitz',yo:'b8',n:'Liegender Drehsitz',mo:'home',c:'ent',t:'h',b:45,m:60,po:4,eq:'Matte',cu:['Rückenlage, Knie angestellt, Arme seitlich ausgebreitet','Knie gemeinsam langsam zu einer Seite sinken lassen','Schultern bleiben am Boden, Kopf darf zur Gegenseite schauen','Über die Mitte zur anderen Seite wechseln']},
{id:'hueftkreise',n:'Hüftkreise im Stand',mo:'home',c:'ent',t:'h',b:45,m:60,po:1,eq:'ohne',cu:['Hände an die Hüfte, Knie weich','Becken in großen, ruhigen Kreisen bewegen','Oberkörper bleibt ruhig über den Füßen','Nach der Hälfte die Richtung wechseln']},
{id:'kniebrust',yo:'b7',n:'Knie zur Brust',mo:'home',c:'ent',t:'h',b:45,m:60,po:4,eq:'Matte',cu:['Rückenlage, beide Knie zur Brust ziehen','Hände halten die Knie oder Schienbeine','Unterer Rücken wird lang und sinkt in den Boden','Sanft vor und zurück wiegen']},
{id:'huefte9090',yo:'b5',n:'90/90-Hüftrotation',mo:'home',c:'ent',t:'h',b:45,m:60,po:2,eq:'Matte',cu:['Sitzen, Hände hinter dem Körper aufstützen, Füße weit auseinander','Beide Knie langsam zu einer Seite sinken lassen','Über die Mitte zur anderen Seite wechseln','Oberkörper bleibt aufrecht, ohne Schwung']},
{id:'schmetterling',yo:'b4',n:'Schmetterling',mo:'home',c:'ent',t:'h',b:45,m:60,po:2,eq:'Matte',cu:['Fußsohlen aneinander, Knie fallen nach außen','Hände halten die Füße, Rücken lang','Mit dem Ausatmen leicht nach vorn neigen','Knie nicht nach unten drücken']},
{id:'wadenwand',n:'Waden-Dehnung an der Wand',mo:'home',c:'ent',t:'h',b:30,m:45,s:1,po:1,eq:'Wand',cu:['Hände an die Wand, ein Bein weit nach hinten','Hintere Ferse bleibt am Boden, Bein gestreckt','Hüfte sanft nach vorn schieben','Zehen zeigen gerade nach vorn']},
{id:'gelenkkreisen',n:'Fuß- und Handgelenkkreisen im Sitz',mo:'home',c:'ent',t:'h',b:45,m:60,po:2,eq:'Stuhl',cu:['Aufrecht sitzen, ein Bein leicht anheben','Fußgelenk langsam in großen Kreisen bewegen','Gleichzeitig die Handgelenke kreisen','Richtung und Seite wechseln']},
{id:'bauchatmung',n:'Bauchatmung in Rückenlage',mo:'home',c:'ent',t:'h',b:60,m:120,po:5,eq:'Matte',cu:['Rückenlage, Knie angestellt, Hände auf dem Bauch','4 Sekunden durch die Nase einatmen, der Bauch hebt sich','6 Sekunden lang ausatmen, der Bauch sinkt','Schultern und Kiefer bleiben locker']},
{id:'kbdeadlift',n:'Kettlebell-Kreuzheben',mo:'kb',c:'kraft',t:'r',b:8,m:15,eq:'Kettlebell',w:1,cu:['Füße hüftbreit, Kettlebell zwischen den Füßen','Hüfte nach hinten schieben, Knie leicht beugen, Rücken bleibt gerade','Griff mit beiden Händen, Schultern weg von den Ohren','Über Fersen und Gesäß aufrichten, oben nicht nach hinten lehnen']},
{id:'kbhalo',n:'Kettlebell Halo',mo:'kb',c:'mob',t:'r',b:4,m:8,eq:'leichte Kettlebell',w:1,cu:['Kettlebell kopfüber an den Griffhörnern vor der Brust','Langsam eng um den Kopf führen, Ellbogen dicht am Kopf','Bauch fest, Rippen nicht nach vorn schieben','Nach jeder Runde die Richtung wechseln']},
{id:'kbgorilla',n:'Gorilla-Rudern',mo:'kb',c:'kraft',t:'r',b:5,m:10,s:1,eq:'2 Kettlebells',w:1,cu:['Breiter Stand, zwei Kettlebells zwischen den Füßen','Hüfte nach hinten, Rücken gerade, Knie gebeugt','Eine Kettlebell zur Hüfte ziehen, die andere bleibt stehen','Der Rumpf bleibt ruhig, nur minimal mitdrehen']},
{id:'kbpress',n:'Einarmiges Drücken im Halbknien',mo:'kb',c:'stab',t:'r',b:5,m:10,s:1,eq:'Kettlebell und Kissen',w:1,cu:['Halber Kniestand, Kettlebell auf der Seite des hinteren Knies in Schulterhöhe','Gesäß anspannen, Bauch fest, Becken gerade','Kettlebell senkrecht über den Kopf drücken, ohne zur Seite zu kippen','Langsam zurück in die Ausgangsposition']},
{id:'kbsldl',n:'Einbeiniges Kreuzheben',mo:'kb',c:'stab',t:'r',b:5,m:10,s:1,eq:'Kettlebell',w:1,cu:['Auf einem Bein stehen, Kettlebell in der Gegenhand','Oberkörper nach vorn neigen, freies Bein streckt sich nach hinten','Becken bleibt waagerecht, nicht aufdrehen','Über das Gesäß des Standbeins aufrichten']},
{id:'kbmarsch',n:'Kettlebell-Marsch in Rack-Position',mo:'kb',c:'stab',t:'h',b:20,m:45,s:1,eq:'Kettlebell',w:1,cu:['Kettlebell auf einer Seite vor der Schulter halten','Aufrecht stehen, nicht zur Seite lehnen','Langsam auf der Stelle marschieren, Knie bis Hüfthöhe','Nach der Zeit die Seite wechseln']},
{id:'muschel',n:'Muschel (Clamshell)',mo:'home',c:'kraft',t:'r',b:8,m:20,s:1,eq:'Matte',cu:['Seitlage, Hüfte und Knie gebeugt, Füße zusammen','Becken bleibt senkrecht, nicht nach hinten kippen','Oberes Knie öffnen, Füße bleiben aneinander','Langsam schließen']},
{id:'seitbein',n:'Seitliches Beinheben',mo:'home',c:'kraft',t:'r',b:8,m:16,s:1,eq:'Matte',cu:['Seitlage, unteres Bein gebeugt, oberes gestreckt','Zehen zeigen nach vorn, nicht zur Decke','Oberes Bein langsam heben, leicht hinter der Körperlinie','Becken bleibt ruhig']},
{id:'stepdown',n:'Step-down von der Stufe',mo:'home',c:'kraft',t:'r',b:5,m:12,s:1,eq:'Treppenstufe',cu:['Auf einer Stufe stehen, ein Fuß über der Kante','Standbein langsam beugen, bis die Ferse des freien Beins den Boden antippt','Knie zeigt über die Zehen, nicht nach innen','Hände an die Hüfte oder ans Geländer']},
{id:'wadenheben',n:'Wadenheben an der Wand',mo:'home',c:'kraft',t:'r',b:10,m:25,eq:'Wand',cu:['Hände an die Wand, Füße hüftbreit','Langsam auf die Zehenspitzen hochdrücken','Oben kurz halten, Gewicht über dem Großzeh','Langsam absenken, schwerer: auf einem Bein']},
{id:'kurzerfuss',n:'Kurzer Fuß (Fußgewölbe)',mo:'home',c:'stab',t:'h',b:15,m:40,eq:'Stuhl',cu:['Aufrecht sitzen, Füße flach auf dem Boden','Großzehenballen Richtung Ferse ziehen, ohne die Zehen zu krallen','Das Längsgewölbe hebt sich leicht','Halten, ruhig weiteratmen, später im Stehen üben']},
{id:'einbeinstand',n:'Einbeinstand',mo:'home',c:'stab',t:'h',b:20,m:45,s:1,eq:'ohne',cu:['Neben einer Wand oder Stuhllehne stehen','Ein Bein leicht anheben, Becken bleibt waagerecht','Blick nach vorn, Standknie minimal gebeugt','Schwerer: Augen schließen oder auf einem Kissen stehen']},
{id:'fersenfall',n:'Fersenfall',mo:'home',c:'kraft',t:'r',b:10,m:20,eq:'ohne',cu:['Aufrecht stehen, Hand an Wand oder Stuhl','Auf die Zehenspitzen hochgehen','Fersen locker auf den Boden fallen lassen, kurzer Stoß','Nur ohne Schmerzen und auf festem Boden']},
{id:'wandslide',n:'Wand-Slide für die Schulterblätter',mo:'home',c:'stab',t:'r',b:6,m:12,eq:'Wand',cu:['Mit Blick zur Wand stehen, Unterarme an die Wand','Unterarme langsam nach oben gleiten lassen','Schulterblätter um den Brustkorb nach vorn und oben führen','Nur so hoch wie schmerzfrei, Schultern weg von den Ohren']},
{id:'beckenkipp',n:'Beckenkippen in Rückenlage',mo:'home',c:'mob',t:'r',b:8,m:15,eq:'Matte',cu:['Rückenlage, Knie angestellt','Ausatmen: unteren Rücken sanft in die Matte drücken, Becken kippt','Beckenboden und unterer Bauch spannen leicht mit','Einatmen und locker lassen']},
{id:'marsch',n:'Marschieren auf der Stelle',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Aufrecht stehen, Scheitel zur Decke','Knie abwechselnd bis höchstens Hüfthöhe heben','Arme gegengleich mitschwingen','Leise aufsetzen, Oberkörper bleibt ruhig']},
{id:'sidestep',n:'Seitschritte mit Armzug',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Großer Schritt zur Seite, den anderen Fuß heransetzen, dann zurück','Beim Schritt die Arme nach vorn strecken','Beim Heransetzen die Ellbogen nach hinten ziehen, Schulterblätter zusammen','Knie bleiben weich, Schultern waagerecht']},
{id:'stepjack',n:'Hampelmann ohne Sprung',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Einen Fuß zur Seite setzen, dabei beide Arme seitlich über den Kopf führen','Fuß zurück, Arme senken, dann die andere Seite','Ein Fuß bleibt immer am Boden','Rippen bleiben unten, kein Hohlkreuz']},
{id:'boxen',n:'Schattenboxen',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Hüftbreit stehen, Knie weich, Fäuste vor dem Kinn','Abwechselnd auf Schulterhöhe gerade nach vorn boxen','Der Oberkörper dreht leicht mit, das Becken bleibt vorn','Ellbogen nicht ganz durchstrecken, Schultern tief']},
{id:'fersenkick',n:'Fersen zum Po',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Breiter Stand, Gewicht von einem Bein auf das andere verlagern','Ferse des freien Beins Richtung Po ziehen, das Knie zeigt nach unten','Ellbogen dabei nach hinten ziehen','Oberkörper bleibt aufrecht']},
{id:'wandberg',n:'Bergsteiger an der Wand',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'Wand',cu:['Hände auf Schulterhöhe an die Wand, Füße weit zurück','Körper bleibt eine schräge Linie, Bauch fest','Knie abwechselnd Richtung Brust ziehen','Becken bleibt ruhig, Rücken wird nicht rund']},
{id:'kniezug',hv:1,n:'Knie-Zug im Stand',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Ein Fuß steht hinten, die Arme strecken sich schräg nach oben','Das hintere Knie nach vorn oben ziehen, die Hände kommen dabei zur Hüfte','Bauch fest, der Rücken bleibt lang','Bei jedem Zug die Seite wechseln']},
{id:'squatreach',hv:1,n:'Kniebeuge mit Strecken',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Füße etwas breiter als hüftbreit','Po nach hinten unten, nur halb in die Hocke, die Arme hängen','Zügig aufstehen und die Arme nach oben strecken','Knie zeigen über die Zehen, der Rücken bleibt gerade']},
{id:'skater',hv:1,n:'Skater-Schritt ohne Sprung',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Großer Schritt zur Seite, das andere Bein tippt schräg hinten auf','Standknie beugen, Oberkörper leicht nach vorn, Rücken gerade','Arme schwingen gegengleich wie beim Eislaufen','Das Knie zeigt über die Zehen, nicht nach innen']},
{id:'stufensteigen',hv:1,n:'Stufensteigen',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'Treppenstufe',cu:['Mit beiden Füßen auf der Stufe stehen','Einen Fuß hinten auf dem Boden absetzen, dann über das obere Bein wieder hoch','Bei jedem Schritt die Seite wechseln','Ganzer Fuß auf der Stufe, bei Bedarf ans Geländer fassen']},
{id:'joggen',hv:1,lm:5,n:'Joggen auf der Stelle',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Locker auf der Stelle laufen, kleine Schritte','Leise auf dem Vorfuß landen, Knie weich','Arme angewinkelt mitnehmen, Schultern locker','Zu viel? Einfach marschieren']},
{id:'hampelmann',hv:1,lm:5,n:'Hampelmann',mo:'home',c:'cardio',t:'h',b:30,m:45,eq:'ohne',cu:['Beine auseinander und zusammen springen','Arme seitlich über den Kopf und zurück führen','Leise und mit weichen Knien landen','Zu viel? Hampelmann ohne Sprung']},
{id:'auslaufen',n:'Ausgehen mit Atmung',mo:'home',c:'cardio',t:'h',b:30,m:60,eq:'ohne',cu:['Ganz langsam auf der Stelle gehen','Einatmen: Arme seitlich nach oben','Ausatmen: Arme langsam sinken lassen','Weitergehen, bis der Atem wieder ruhig ist']},
{id:'sitz',yo:'a1',n:'Schneidersitz',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'Kissen oder gefaltete Decke',cu:['Aufrecht auf einem Kissen sitzen, Beine locker gekreuzt','Hände auf die Knie, Schultern sinken lassen','Scheitel zur Decke, der Rücken wird lang','Unbequem? Setz dich auf einen Stuhl']},
{id:'sonne',yo:'f1',n:'Sanfter Sonnengruß',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'Matte',cu:['Bewege dich mit dem Atem von Haltung zu Haltung','Knie in der Vorbeuge und im Hund weich lassen','Hände schulterbreit, Finger weit gefächert','Zu schnell? Lass eine Haltung aus und steig beim nächsten Atemzug wieder ein']},
{id:'berg',yo:'s1',n:'Berghaltung',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'ohne',cu:['Hüftbreit stehen, Gewicht gleichmäßig auf beide Füße verteilen','Scheitel zur Decke schieben, Kinn leicht einziehen','Schultern sinken, Handflächen zeigen locker nach vorn','Beide Körperseiten gleich lang werden lassen']},
{id:'stuhlhalt',yo:'s2',n:'Stuhlhaltung',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'ohne',cu:['Po nach hinten unten schieben, als würdest du dich setzen','Knie zeigen über die Zehen, Gewicht auf den Fersen','Arme schräg nach oben, Schultern bleiben tief','Rücken lang, kein Hohlkreuz']},
{id:'krieger',yo:'s3',n:'Krieger II',mo:'home',c:'yoga',t:'h',b:30,m:60,s:1,eq:'ohne',cu:['Weiter Stand, vorderer Fuß zeigt nach vorn, hinterer zur Seite','Vorderes Knie beugen, es bleibt über dem Fußgelenk','Arme auf Schulterhöhe ausstrecken, Blick über die vordere Hand','Oberkörper bleibt aufrecht über dem Becken']},
{id:'flanke',yo:'s4',n:'Gestreckte Flanke',mo:'home',c:'yoga',t:'h',b:30,m:60,s:1,eq:'ohne',cu:['Aus dem Krieger den vorderen Unterarm auf den Oberschenkel legen','Den oberen Arm lang über den Kopf strecken','Vom hinteren Fuß bis zu den Fingern lang werden','In die gedehnte Seite atmen, nicht nach vorn kippen']},
{id:'baum',yo:'s6',n:'Baum',mo:'home',c:'yoga',t:'h',b:30,m:60,s:1,eq:'ohne',cu:['Gewicht auf ein Bein, den anderen Fuß innen an die Wade stellen','Nie gegen das Knie drücken','Hände vor der Brust, Blick auf einen festen Punkt','Wackelig? Zehen am Boden lassen oder an der Wand festhalten']},
{id:'vorbeuge',yo:'s7',n:'Stehende Vorbeuge',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'ohne',cu:['Knie deutlich beugen, Oberkörper aus der Hüfte nach vorn sinken lassen','Hände zum Boden oder auf die Schienbeine','Kopf und Nacken hängen locker','Langsam aufrichten, damit dir nicht schwindlig wird']},
{id:'hund',yo:'s8',n:'Herabschauender Hund',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'Matte',cu:['Aus dem Vierfüßlerstand die Hüfte nach hinten oben schieben','Knie gebeugt lassen, der lange Rücken ist wichtiger als gestreckte Beine','Hände fest in die Matte, Schultern weg von den Ohren','Fersen müssen den Boden nicht berühren']},
{id:'hundwand',yo:'s8',n:'Hund an der Wand',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'Wand',cu:['Hände auf Brusthöhe an die Wand, zwei Schritte zurückgehen','Hüfte nach hinten schieben, bis der Rücken lang wird','Knie weich, Füße unter der Hüfte','Nur so tief, wie es in der Schulter angenehm bleibt']},
{id:'savasana',yo:'e1',n:'Schlussentspannung',mo:'home',c:'yoga',t:'h',b:30,m:60,eq:'Matte',cu:['Leg dich auf den Rücken, Arme und Beine locker ausgestreckt','Lass den Atem kommen und gehen, du musst nichts tun','Unterer Rücken unangenehm? Leg ein Kissen unter die Knie','Zum Aufstehen über die Seite rollen']},
];
// Ausrüstung: was eine Übung braucht (a|b = eins von beiden). Wand, Boden und Matte gelten immer als vorhanden.
const EQH=[['handtuch','Handtuch'],['besen','Besenstiel'],['flaschen','Wasserflaschen'],['rucksack','Rucksack'],['buch','Buch'],['kissen','Kissen'],['stuhl','Stuhl'],['tuer','Türrahmen'],['ringe','Turnringe'],['stufe','Treppenstufe'],['kb','Kettlebell']];
const EQG=[['kabel','Kabelzug'],['latzug','Latzugmaschine'],['butterfly','Butterfly-Maschine'],['hyper','Hyperextension-Bank'],['beinpresse','Beinpresse'],['bank','Bank'],['langhantel','Langhantel'],['kh','Kurzhanteln'],['kb','Kettlebell']];
const NEED={bauchkopf:['handtuch'],handtuch:['handtuch','tuer'],besen:['besen'],flaschen:['flaschen'],rucksack:['rucksack'],buch:['buch'],hueftbeuger:['kissen'],ringrollout:['ringe','kissen'],ringrudern:['ringe'],ringeinarm:['ringe'],ringfacepull:['ringe'],ringy:['ringe'],ringscap:['ringe'],
 armpendel:['stuhl'],sitzdrehung:['stuhl'],gelenkkreisen:['stuhl'],brustdehn:['tuer'],stepdown:['stufe'],stufensteigen:['stufe'],kurzerfuss:['stuhl'],
 latzug:['latzug'],kabelrudern:['kabel'],facepull:['kabel'],pallof:['kabel'],aussenrot:['kabel'],reversefly:['butterfly'],hyper:['hyper'],rdl:['kh|kb'],suitcase:['kh|kb'],beinpresse:['beinpresse'],hipthrust:['bank','langhantel'],einarmrudern:['kh|kb','bank'],bulgarian:['kh|kb','bank']};
const needOf=e=>NEED[e.id]||(e.mo==='kb'?['kb']:[]);
const eqOk=(e,m)=>{const s=new Set(S.profile[m==='gym'?'eqGym':'eqHome']||[]);return needOf(e).every(n=>n.split('|').some(x=>s.has(x)))};
// Übung im Modus m (home/gym) einplanbar? Kettlebell-Übungen (mo:'kb') gehen zuhause und im Gym
const paused=e=>(S.profile.pause[e.id]||0)>Date.now();
const avail=(e,m)=>!S.profile.hidden.includes(e.id)&&!paused(e)&&!condAv().has(e.id)&&(e.mo===m||e.mo==='kb')&&eqOk(e,m);

// Beschwerden und Ziele: bevorzugte Übungen (pr), ungeeignete Übungen (av, werden nicht eingeplant), Hinweis (hi).
// ay / ax = nur im Modus Yoga / Entspannen weglassen, ez = leichtere Ausführung beim Yoga
const CONDG=[['ruecken','Rücken'],['nacken','Nacken und Schultern'],['huefte','Becken und Hüfte'],['knie','Knie und Füße'],['allg','Allgemein']];
const COND={
 haltung:{g:'ruecken',l:'Haltung allgemein',pr:'wandengel ytw buch birddog kinn brustdehn berg',av:'',hi:''},
 skoliose:{g:'ruecken',l:'Skoliose',pr:'seitstuetz suitcase kbmarsch kbpress birddog atem360 pallof halbmond deadbug krieger baum flanke hund hundwand',av:'drehsitz sitzdrehung nadeloehr',ay:'kobra',ax:'buchoffen',hi:'Einseitige Übungen immer auf beiden Seiten. Für gezielte Skoliose-Therapie (z. B. Schroth) mit der Physiotherapie absprechen.'},
 kreuz:{g:'ruecken',l:'Kreuzschmerzen',pr:'birddog deadbug bruecke katzekuh seitstuetz hueftbeuger kniebrust atem360 beckenkipp muschel',av:'',hi:'Bewegung hilft bei unspezifischem Kreuzschmerz meist besser als Schonung. Bei Taubheit, Lähmung oder Blasenproblemen sofort ärztlich abklären.'},
 rund:{g:'ruecken',l:'Rundrücken',pr:'buch wandengel ytw iyt brustdehn besen facepull ringy kobra nadeloehr buchoffen reversefly wandslide berg hund',av:'',hi:''},
 hohlkreuz:{g:'ruecken',l:'Hohlkreuz',pr:'deadbug hueftbeuger bruecke kind kniebrust plankball hipthrust beckenkipp',av:'kobra hyper',hi:'Bauch und Gesäß kräftigen, Hüftbeuger dehnen. Starke Rückbeugen werden weggelassen.'},
 bandscheibe:{g:'ruecken',l:'Bandscheibenvorfall (abgeklärt)',pr:'birddog deadbug seitstuetz bruecke plankball atem360 wandsitz beckenkipp muschel',av:'kbswing rdl goodmorning kbdeadlift kbgorilla hyper rucksack drehsitz sitzdrehung kbsldl skater joggen hampelmann vorbeuge sonne flanke',av2:1,ay:'nadeloehr kind kniebrust',hi:'Nur nach ärztlicher Abklärung trainieren. Belastetes Vorbeugen und Drehen wird weggelassen. Bei Schmerzen ins Bein sofort abbrechen.'},
 handynacken:{g:'nacken',l:'Handynacken / Kopf nach vorn',pr:'kinn nicken kopfheben isonacken bauchkopf vfnacken wandengel brustdehn',av:'',hi:''},
 verspannung:{g:'nacken',l:'Nackenverspannung / Spannungskopfschmerz',pr:'nackenseit kopfhalb schulterkreis kinn atem360 bauchatmung facepull ytw',av:'',hi:'Tipp: Der Modus „Entspannen“ passt gut an verspannten Tagen.'},
 impingement:{g:'nacken',l:'Schulter-Impingement',pr:'aussenrot facepull ringfacepull ytw wandengel ringscap armpendel flaschen wandslide',av:'kbpress kbhalo besen ringy stepjack hampelmann squatreach kniezug hund sonne',ay:'welpe halbmond stuhlhalt flanke',ez:{krieger:'Arme tiefer halten oder Hände an die Hüfte.'},hi:'Arme nur im schmerzfreien Bereich bewegen. Überkopf-Übungen werden weggelassen.'},
 schultern:{g:'nacken',l:'Nach vorn gerollte Schultern',pr:'brustdehn facepull reversefly ytw wandengel ringrudern flaschen buchoffen wandslide',av:'',hi:''},
 becken:{g:'huefte',l:'Beckenschiefstand (funktionell)',pr:'seitstuetz einbeinbruecke kbsldl bulgarian hueftkreise huefte9090 suitcase muschel seitbein',av:'',hi:'Ein echter Beinlängenunterschied lässt sich nicht wegtrainieren. Das bitte orthopädisch abklären.'},
 hueftbeugerK:{g:'huefte',l:'Verkürzte Hüftbeuger (viel Sitzen)',pr:'hueftbeuger bruecke hipthrust einbeinbruecke huefte9090',av:'',hi:''},
 buero:{g:'huefte',l:'Viel Sitzen / Büro',pr:'hueftbeuger brustdehn kinn wandengel buchoffen bruecke sitzdrehung',av:'',hi:''},
 isg:{g:'huefte',l:'ISG-Beschwerden',pr:'bruecke deadbug birddog seitstuetz kniebrust atem360 muschel beckenkipp',av:'bulgarian kbswing skater joggen hampelmann',ay:'krieger flanke',hi:'Große einseitige Belastungen werden zunächst weggelassen.'},
 hueftarth:{g:'huefte',l:'Beginnende Hüftarthrose',pr:'bruecke hueftkreise schmetterling huefte9090 einbeinbruecke wandsitz gelenkkreisen muschel seitbein',av:'kbswing bulgarian joggen hampelmann',hi:'Regelmäßige, schmerzarme Bewegung tut dem Gelenk gut. Stoß- und Sprungbelastung gibt es nicht.'},
 knie:{g:'knie',l:'Patellaspitze / Läuferknie',pr:'wandsitz einbeinbruecke bruecke hueftkreise seitstuetz wadenwand stepdown muschel seitbein',av:'bulgarian goblet squatreach skater stufensteigen joggen hampelmann stuhlhalt',ez:{krieger:'Vorderes Knie heute nur leicht beugen.',flanke:'Vorderes Knie heute nur leicht beugen.',sonne:'Leg eine gefaltete Decke unter die Knie.',hund:'Leg eine gefaltete Decke unter die Knie.'},hi:'Tiefe Kniebeugen werden zunächst weggelassen. Die Kniebelastung bitte langsam steigern.'},
 kniearth:{g:'knie',l:'Kniearthrose',pr:'wandsitz bruecke beinpresse gelenkkreisen wadenwand einbeinbruecke wadenheben muschel',av:'bulgarian kbswing goblet squatreach skater stufensteigen joggen hampelmann stuhlhalt',ez:{krieger:'Vorderes Knie heute nur leicht beugen.',flanke:'Vorderes Knie heute nur leicht beugen.',sonne:'Leg eine gefaltete Decke unter die Knie.',hund:'Leg eine gefaltete Decke unter die Knie.'},hi:''},
 xo:{g:'knie',l:'X- / O-Beine (funktionell)',pr:'seitstuetz einbeinbruecke wandsitz goblet hueftkreise kbsldl muschel seitbein stepdown',av:'',hi:''},
 fuss:{g:'knie',l:'Senk- / Spreizfuß',pr:'gelenkkreisen wadenwand kbsldl einbeinbruecke kbmarsch kurzerfuss wadenheben einbeinstand',av:'joggen hampelmann',hi:'Barfuß üben stärkt die Fußmuskeln. Dazu passen „Kurzer Fuß“, Wadenheben und Einbeinstand.'},
 osteoporose:{g:'allg',l:'Osteoporose',pr:'wandsitz rucksack suitcase kbmarsch birddog bruecke wandengel kbsldl fersenfall wadenheben einbeinstand baum berg',av:'kbswing drehsitz sitzdrehung katzekuh kniebrust nadeloehr kind goodmorning kbgorilla skater joggen hampelmann vorbeuge sonne flanke',hi:'Kraft- und Gleichgewichtstraining stärkt die Knochen. Starkes Vorbeugen und Drehen der Wirbelsäule wird weggelassen. Bitte mit der Ärztin oder dem Arzt absprechen.'},
 gleichgewicht:{g:'allg',l:'Gleichgewicht / Sturzvorbeugung',pr:'kbsldl einbeinbruecke kbmarsch birddog hueftkreise suitcase wandsitz einbeinstand wadenheben stepdown baum',av:'skater',hi:'Bei Einbeinübungen eine Wand oder Stuhllehne in Reichweite haben.'},
 beckenboden:{g:'allg',l:'Beckenboden',pr:'atem360 bauchatmung bruecke deadbug huefte9090 beckenkipp',av:'joggen hampelmann',hi:'Gezieltes Beckenbodentraining zeigt dir am besten eine Physiotherapie. Die App unterstützt mit Atmung und Rumpfübungen.'},
 beweglich:{g:'allg',l:'Steifheit / Beweglichkeit',pr:'katzekuh buchoffen nadeloehr huefte9090 schulterkreis halbmond kbhalo welpe hueftkreise hund flanke',av:'',hi:'Tipp: Die Modi „Entspannen“ und „Yoga“ sind genau dafür gemacht.'}};
const condList=()=>(S.profile.cond||[]).filter(k=>COND[k]);
const condSet=f=>{const s=new Set();for(const k of condList())for(const id of (COND[k][f]||'').split(' '))if(id)s.add(id);return s};
const AVM={yoga:'ay',relax:'ax'},avOf=k=>(COND[k].av+' '+(COND[k][AVM[S.profile.mode]]||'')).split(' ');
const condAv=()=>new Set(condList().flatMap(avOf)),condPr=()=>condSet('pr');
const condWhy=id=>condList().filter(k=>avOf(k).includes(id)).map(k=>COND[k].l);

// Muskeln: Name und Körperregion (für die Körperkarte)
const MUSC={dnf:['Tiefe Halsbeuger','nacken'],nst:['Nackenstrecker','nacken'],trO:['Oberer Trapezmuskel','nacken'],trM:['Mittlerer Trapezmuskel','oruecken'],trU:['Unterer Trapezmuskel','oruecken'],rho:['Rautenmuskeln','oruecken'],
 dlH:['Hintere Schulter','schulter'],dlV:['Vordere Schulter','schulter'],dlS:['Seitliche Schulter','schulter'],rot:['Rotatorenmanschette','schulter'],ser:['Sägemuskel (Serratus)','seite'],lat:['Breiter Rückenmuskel (Latissimus)','lat'],
 ers:['Rückenstrecker','uruecken'],ql:['Quadratischer Lendenmuskel','uruecken'],pec:['Brustmuskel','brust'],dia:['Zwerchfell und Atemmuskeln','brust'],rec:['Gerader Bauchmuskel','bauch'],trv:['Querer Bauchmuskel','bauch'],obl:['Schräge Bauchmuskeln','seite'],
 glm:['Großer Gesäßmuskel','gesaess'],gld:['Mittlerer Gesäßmuskel','gesaess'],hfl:['Hüftbeuger','huefte'],qua:['Oberschenkel vorne (Quadrizeps)','ovorne'],add:['Adduktoren','ovorne'],ham:['Oberschenkel hinten','ohinten'],wad:['Waden','waden'],
 fus:['Fußmuskeln (Fußgewölbe)','waden'],biz:['Bizeps','arme'],tri:['Trizeps','arme'],unt:['Unterarme und Griff','arme']};
const REG={nacken:'Nacken',schulter:'Schultern',brust:'Brust',oruecken:'Oberer Rücken',lat:'Breiter Rücken',uruecken:'Unterer Rücken',bauch:'Bauch',seite:'Flanken',arme:'Arme',huefte:'Hüftbeuger',gesaess:'Gesäß',ovorne:'Oberschenkel vorne',ohinten:'Oberschenkel hinten',waden:'Waden'};
// je Übung: [Hauptmuskeln, Nebenmuskeln]
const MUS={katzekuh:[['ers','rec'],['obl','nst']],kinn:[['dnf'],['nst']],nicken:[['dnf'],[]],kopfheben:[['dnf'],['rec']],isonacken:[['dnf','nst'],['trO']],bauchkopf:[['nst'],['trM','trU']],vfnacken:[['nst','dnf'],['ser','trv']],
 atem360:[['dia'],['trv','obl']],buch:[['ers','nst'],['trU','trv']],buchoffen:[['pec','obl'],['ers']],besen:[['pec','dlV'],['lat','trU']],wandengel:[['trU','trM'],['rot','rho']],birddog:[['ers','glm'],['trv','obl','dlH']],
 bruecke:[['glm'],['ham','ers']],deadbug:[['trv','rec'],['obl','hfl']],seitstuetz:[['obl','ql'],['gld','dlS']],ytw:[['trU','trM','rho'],['dlH','rot']],schwimmer:[['ers','glm'],['dlH','trU']],
 handtuch:[['lat','rho'],['biz','dlH','unt']],flaschen:[['lat','rho'],['biz','dlH','ers']],rucksack:[['glm','ham'],['ers','trv']],wandsitz:[['qua'],['glm','trv']],kind:[['lat','ql'],['obl']],hueftbeuger:[['hfl'],['qua','glm']],brustdehn:[['pec'],['dlV']],
 latzug:[['lat'],['biz','rho','trU']],kabelrudern:[['lat','rho','trM'],['biz','dlH','ers']],facepull:[['dlH','trM'],['rot','rho']],reversefly:[['dlH','rho'],['trM']],hyper:[['ers'],['glm','ham']],rdl:[['ham','glm'],['ers','unt']],
 pallof:[['obl','trv'],['rec','dlV']],suitcase:[['obl','ql'],['unt','trO','gld']],goblet:[['qua','glm'],['add','trv','ers']],beinpresse:[['qua'],['glm','add']],plankball:[['trv','rec'],['obl','dlV','ser']],
 ringrudern:[['lat','rho'],['biz','dlH','trv']],ringeinarm:[['lat','rho'],['obl','biz','dlH']],ringfacepull:[['dlH','trM'],['rot','rho','trv']],ringy:[['trU'],['trM','dlH','trv']],ringscap:[['trU','lat'],['unt','ser']],ringrollout:[['trv','rec'],['lat','ser','dlV']],
 wandliegestuetz:[['pec','ser'],['tri','dlV','trv']],iyt:[['trU','trM'],['dlH','rho','ers']],kobra:[['ers'],['rec','pec']],welpe:[['lat','pec'],['ers']],einbeinbruecke:[['glm'],['ham','gld','ers']],goodmorning:[['ham','ers'],['glm']],
 kbswing:[['glm','ham'],['ers','trv','unt']],hipthrust:[['glm'],['ham','qua']],einarmrudern:[['lat','rho'],['biz','dlH','obl']],bulgarian:[['qua','glm'],['gld','add','ham']],aussenrot:[['rot'],['dlH','trM']],
 kbdeadlift:[['glm','ham'],['ers','unt','qua']],kbhalo:[['dlS','trO'],['trv','unt']],kbgorilla:[['lat','rho'],['ers','biz','obl']],kbpress:[['dlV','dlS','tri'],['obl','trv','glm','ser']],kbsldl:[['glm','ham'],['gld','ers','obl']],kbmarsch:[['obl','trv'],['hfl','ql','gld']],
 muschel:[['gld'],['glm']],seitbein:[['gld'],['glm','obl']],stepdown:[['qua','gld'],['glm','wad']],wadenheben:[['wad'],['fus']],kurzerfuss:[['fus'],['wad']],einbeinstand:[['gld','fus'],['wad','obl','trv']],fersenfall:[['wad'],['fus','qua']],wandslide:[['ser','trU'],['rot','dlV']],beckenkipp:[['trv','rec'],['glm','dia']],
 nackenseit:[['trO'],['nst']],kopfhalb:[['nst','trO'],['dnf']],schulterkreis:[['trO','dlS'],['trM','rho']],armpendel:[['rot'],['dlH','trO']],nadeloehr:[['rho','dlH'],['trM','obl']],sitzdrehung:[['obl','ers'],['ql']],halbmond:[['obl','lat'],['ql','ser']],drehsitz:[['obl','glm'],['ers','pec']],
 hueftkreise:[['gld','hfl'],['ql','obl']],kniebrust:[['glm','ers'],['ham']],huefte9090:[['gld','glm'],['add','hfl']],schmetterling:[['add'],['gld','ers']],wadenwand:[['wad'],['hfl']],gelenkkreisen:[['unt','wad'],[]],bauchatmung:[['dia'],['trv']],
 marsch:[['hfl','qua'],['wad','trv','gld']],sidestep:[['gld','qua'],['rho','trM','wad']],stepjack:[['gld','dlS'],['wad','trU','qua']],boxen:[['dlV','ser'],['tri','obl','trv']],fersenkick:[['ham'],['wad','rho','gld']],wandberg:[['hfl','trv'],['ser','dlV','wad']],
 kniezug:[['hfl','rec'],['lat','glm','qua']],squatreach:[['qua','glm'],['dlV','trU','ers']],skater:[['gld','glm'],['qua','add','obl']],stufensteigen:[['qua','glm'],['wad','gld']],joggen:[['wad','qua'],['hfl','ham']],hampelmann:[['wad','gld'],['dlS','qua','add']],auslaufen:[['wad'],['dia','dlS']],
 sitz:[['dia'],['ers']],sonne:[['ham','lat'],['glm','dlV','trv','wad']],berg:[['ers','trv'],['glm','trU']],stuhlhalt:[['qua','glm'],['ers','dlV','trU']],krieger:[['qua','gld'],['dlS','add','glm']],flanke:[['obl','qua'],['lat','gld','add']],baum:[['gld','fus'],['wad','obl','trv']],
 vorbeuge:[['ham','ers'],['wad']],hund:[['ham','wad'],['lat','ser','dlV']],hundwand:[['lat','ham'],['ers','pec']],savasana:[['dia'],[]]};
const musOf=e=>MUS[e.id]||[[],[]];
const regOf=e=>{const[h,n]=musOf(e),H=new Set(h.map(k=>MUSC[k][1]));return{h:H,n:new Set(n.map(k=>MUSC[k][1]).filter(r=>!H.has(r)))}};
const musTxt=e=>{const[h,n]=musOf(e);return`<p class="mus"><b>Hauptmuskeln:</b> ${h.map(k=>MUSC[k][0]).join(', ')||'–'}${n.length?`<br><b>Nebenmuskeln:</b> ${n.map(k=>MUSC[k][0]).join(', ')}`:''}</p>`};
// Körperkarte vorne/hinten: Regionen zum Antippen (sel) oder Anzeige von Haupt-/Nebenregionen (h/n)
const BMN=['n','<ellipse cx="16.5" cy="124" rx="5" ry="7"/><ellipse cx="83.5" cy="124" rx="5" ry="7"/><ellipse cx="40" cy="206" rx="7" ry="3.5"/><ellipse cx="60" cy="206" rx="7" ry="3.5"/>'];
const BMF=[BMN,['n','<circle cx="50" cy="17" r="11"/>'],['nacken','<rect x="44" y="27" width="12" height="10" rx="3"/>'],['schulter','<ellipse cx="29" cy="45" rx="9" ry="8"/><ellipse cx="71" cy="45" rx="9" ry="8"/>'],
 ['brust','<rect x="34" y="39" width="15" height="20" rx="6"/><rect x="51" y="39" width="15" height="20" rx="6"/>'],['seite','<path d="M31 58h7v38h-6c-2-12-3-25-1-38zM62 58h7c2 13 1 26-1 38h-6z"/>'],['bauch','<rect x="39" y="61" width="22" height="36" rx="6"/>'],
 ['arme','<rect x="15" y="52" width="10" height="34" rx="5"/><rect x="75" y="52" width="10" height="34" rx="5"/><rect x="12" y="88" width="9" height="30" rx="4.5"/><rect x="79" y="88" width="9" height="30" rx="4.5"/>'],
 ['huefte','<path d="M37 99h12v11h-7zM51 99h12l-5 11h-7z"/>'],['ovorne','<rect x="33" y="112" width="15" height="50" rx="7"/><rect x="52" y="112" width="15" height="50" rx="7"/>'],['n','<rect x="35" y="165" width="11" height="40" rx="5"/><rect x="54" y="165" width="11" height="40" rx="5"/>']];
const BMB=[BMN,['n','<circle cx="50" cy="17" r="11"/>'],['n','<rect x="35" y="165" width="11" height="40" rx="5"/><rect x="54" y="165" width="11" height="40" rx="5"/>'],['nacken','<path d="M43 27h14l8 13H35z"/>'],['schulter','<ellipse cx="29" cy="45" rx="9" ry="8"/><ellipse cx="71" cy="45" rx="9" ry="8"/>'],['oruecken','<rect x="38" y="41" width="24" height="24" rx="6"/>'],
 ['lat','<path d="M31 52h6v32h-4c-3-10-3-21-2-32zM63 52h6c1 11 1 22-2 32h-4z"/>'],['uruecken','<rect x="39" y="67" width="22" height="30" rx="6"/>'],
 ['arme','<rect x="15" y="52" width="10" height="34" rx="5"/><rect x="75" y="52" width="10" height="34" rx="5"/><rect x="12" y="88" width="9" height="30" rx="4.5"/><rect x="79" y="88" width="9" height="30" rx="4.5"/>'],
 ['gesaess','<ellipse cx="42" cy="108" rx="9" ry="10"/><ellipse cx="58" cy="108" rx="9" ry="10"/>'],['ohinten','<rect x="33" y="119" width="15" height="44" rx="7"/><rect x="52" y="119" width="15" height="44" rx="7"/>'],['waden','<ellipse cx="40.5" cy="182" rx="6" ry="17"/><ellipse cx="59.5" cy="182" rx="6" ry="17"/>']];
function bodyMap(o){const one=(L,lab)=>`<figure><svg viewBox="0 0 100 212" role="img" aria-label="Körper ${lab}">${L.map(([r,g])=>r==='n'?`<g class="bn">${g}</g>`:`<g class="br-${r} ${o.sel&&o.sel.has(r)?'sel':''} ${o.h&&o.h.has(r)?'h':''} ${o.n&&o.n.has(r)?'nb':''}"${o.tap?` data-reg="${r}" role="button" tabindex="0" aria-pressed="${!!(o.sel&&o.sel.has(r))}" aria-label="${REG[r]}"`:''}><title>${REG[r]}</title>${g}</g>`).join('')}</svg><figcaption>${lab}</figcaption></figure>`;
 return`<div class="bm ${o.tap?'tap':''} ${o.small?'sm':''}">${one(BMF,'vorne')}${one(BMB,'hinten')}</div>`}
const DUR={kurz:{l:'Kurz',w:1,m:2,c:1},normal:{l:'Normal',w:2,m:4,c:1},lang:{l:'Lang',w:2,m:6,c:2}};
const KEY='ponytail.v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pad=n=>String(n).padStart(2,'0');
const dayKey=d=>{d=new Date(d);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fmtDate=d=>new Date(d).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});

let S={profile:{level:2,mode:'home',dur:'normal',goal:'skoliose',cond:['skoliose'],rest:1,rings:false,focus:[],name:'',hidden:[],weights:{},rl:{},xl:{},pause:{},seed:0,updated:0},sessions:[]};
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);S.profile=Object.assign(S.profile,o.profile||{});S.sessions=o.sessions||[]}}catch(e){}

if(!S.profile.eqHome)S.profile.eqHome=EQH.map(x=>x[0]).filter(k=>k!=='kb'&&(k!=='ringe'||S.profile.rings));
if(!S.profile.eqHome.includes('stufe')&&!S.profile.eqStufe){S.profile.eqHome.push('stufe');S.profile.eqStufe=1}
if(!S.profile.eqGym)S.profile.eqGym=EQG.map(x=>x[0]);
if(!S.profile.cond)S.profile.cond=S.profile.goal==='skoliose'?['skoliose']:S.profile.goal==='buero'?['buero']:['haltung'];
let db=null,uid=null;
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let profQ=Promise.resolve();
function saveProfile(){S.profile.updated=Date.now();saveLocal();if(db){const p=JSON.parse(JSON.stringify(S.profile));profQ=profQ.then(()=>db.doc('data/users/'+uid+'/profile').set(p)).catch(()=>{})}}
function saveSession(s){saveLocal();if(db)db.doc('data/users/'+uid+'/s_'+s.id).set(s).catch(()=>{})}

// Sicherung als Datei (Export/Import)
async function backupSave(){const o={app:'ponytail',v:1,saved:new Date().toISOString(),profile:S.profile,sessions:S.sessions},fn='ponytail-sicherung-'+dayKey(Date.now())+'.json',msg='Sicherung mit '+S.sessions.length+' Einheiten wurde heruntergeladen.';
 // Im Claude-Artifact: Download über die Plattform (direkte Downloads sind dort gesperrt)
 if(window.claude&&window.claude.use){const dl=await window.claude.use('downloads').catch(()=>null);if(dl){try{await dl.save({filename:fn,data:JSON.stringify(o,null,1)});$('#bkMsg').textContent=msg}catch(e){$('#bkMsg').textContent=e&&e.code==='declined'?'Sicherung abgebrochen.':e&&e.code==='host_unavailable'?'Speichern geht in dieser App nicht. Öffne Ponytail im Browser, um die Sicherung herunterzuladen.':'Die Sicherung konnte nicht gespeichert werden.'}return}}
 const url=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);$('#bkMsg').textContent=msg}
function backupLoad(file){const rd=new FileReader();rd.onload=()=>{let o;try{o=JSON.parse(rd.result)}catch(e){o=null}
 if(!o||o.app!=='ponytail'||!o.profile||!Array.isArray(o.sessions)){$('#bkMsg').textContent='Das ist keine Ponytail-Sicherung.';return}
 const have=new Set(S.sessions.map(s=>s.id)),add=o.sessions.filter(s=>s&&s.id&&s.ts&&!have.has(s.id));
 S.sessions=S.sessions.concat(add).sort((a,b)=>a.ts-b.ts);S.profile=Object.assign(S.profile,o.profile);saveProfile();for(const s of add)saveSession(s);
 cur=plan();swapOpen=-1;renderAll();$('#bkMsg').textContent='Wiederhergestellt: '+add.length+' Einheiten übernommen, Level '+S.profile.level.toFixed(1).replace('.',',')+'.'};rd.readAsText(file)}

// Samsung Health: Einheiten gehen per Link an die Zusatz-App (Repo: android/), die sie in Health Connect einträgt. Nur Android, nicht im Claude-Artifact.
const shOk=()=>/Android/.test(navigator.userAgent)&&!window.claude;
const shSend=a=>{if(a.length)location.href='ponytail://health?s='+a.map(s=>[s.id,s.ts,s.mins,s.mode].join()).join(';')};

// Auswahl
function rng(seed){let x=seed*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280}}
// Fokus-Regionen: Übungen mit passender Haupt- (2) oder Nebenregion (1) zuerst
// VB: Bonus für Körperregionen, die ihr Wochenziel noch nicht erreicht haben (nur beim Hauptteil gesetzt)
let VB=null;
function pickF(pool,n,r,F){const PR=condPr();if((!F||!F.size)&&!PR.size&&!VB)return pick(pool,n,r);F=F||new Set();const sc=e=>{const g=regOf(e);let v=PR.has(e.id)?2.5+r()*1.5:0;for(const x of F){if(g.h.has(x))v+=2;else if(g.n.has(x))v+=1}if(VB){for(const x of g.h)v+=VB[x]||0;for(const x of g.n)v+=(VB[x]||0)/3}return v};const a=pick(pool,pool.length,r).map(e=>[e,sc(e)]);a.sort((x,y)=>y[1]-x[1]);return a.slice(0,n).map(x=>x[0])}
function pick(pool,n,r){const a=pool.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
function dose(e,L){const f=(L-1)/9;const v=Math.round(e.b+(e.m-e.b)*f);const sets=L<3.5?2:3;return{v:e.t==='h'?Math.round(v/5)*5:v,sets}}
// Level je Körperregion (rl) und Abstand der einzelnen Übung dazu (xl). Noch nicht bewertete Regionen folgen dem Gesamtlevel, das ist der Schnitt der bewerteten.
const regL=r=>S.profile.rl[r]??S.profile.level;
const baseL=e=>{const h=[...regOf(e).h];return h.length?h.reduce((a,r)=>a+regL(r),0)/h.length:S.profile.level};
const exL=e=>clamp(baseL(e)+(S.profile.xl[e.id]||0),1,10);
// Cardio hat ein eigenes Level; xl verschiebt dort die Belastungszeit in 5-Sekunden-Schritten
function doseOf(e){if(e.c==='yoga')return yDose(e);if(e.c!=='cardio')return dose(e,exL(e));const d=dose(e,S.profile.clv||2);d.v=clamp(d.v+5*Math.round(S.profile.xl[e.id]||0),20,60);return d}
// Entspannen: ruhiger Fluss ohne Sätze, sortiert vom Stand zum Liegen, Bauchatmung als Abschluss
const RXN={kurz:5,normal:8,lang:10},RXS={kurz:45,normal:50,lang:60};
function planRelax(P,r,ok,F){
  const pool=EX.filter(e=>(e.c==='ent'||e.rx)&&e.id!=='bauchatmung'&&ok(e));
  const L=pickF(pool,RXN[P.dur]||9,r,F).sort((a,b)=>(a.po||3)-(b.po||3));
  const s=RXS[P.dur]||50,end=EX.find(e=>e.id==='bauchatmung');
  return [...L,...(end&&ok(end)?[end]:[])].map(e=>({e,ph:'rx',sets:1,v:e.id==='bauchatmung'?s*2:(e.s?s-15:s)}));
}
// Cardio: Aufwärmen, Zirkel in Runden (cir), Ausklang mit Wadendehnung. Eigenes Level P.clv: mehr Belastung, weniger Pause, ab lm auch Übungen mit Sprung
const CAN={kurz:[4,2],normal:[5,3],lang:[7,3]};
const lvl=()=>S.profile.mode==='cardio'?S.profile.clv||2:S.profile.mode==='yoga'?S.profile.ylv||2:S.profile.level;
const caOk=e=>e.c==='cardio'&&e.id!=='marsch'&&e.id!=='auslaufen'&&avail(e,'home')&&(e.lm||0)<=lvl();
function planCardio(P,r,F){
  const f=(lvl()-1)/9,[n,sets]=CAN[P.dur]||CAN.normal,ps=Math.round((30-15*f)/5)*5;
  const L=pickF(EX.filter(caOk),99,r,F),a=L.filter(e=>e.hv),b=L.filter(e=>!e.hv),mix=[];
  while(mix.length<n&&(a.length||b.length))mix.push((mix.length%2?a.shift()||b.shift():b.shift()||a.shift()));
  const one=(id,ph,v)=>{const e=EX.find(x=>x.id===id);return avail(e,'home')?[{e,ph,sets:1,v}]:[]};
  return[...one('marsch','ca',90),...mix.map(e=>({e,ph:'ca',cir:1,sets,v:doseOf(e).v,ps})),...one('auslaufen','ca',60),...one('wadenwand','rx',30)];
}
// Yoga: Ankommen, Aufwärmen, Sonnengruß, Stehen, Boden, Schlussentspannung. Eigenes Level P.ylv: länger halten, mehr Runden.
// Ein Atemzug = 10 s (4 ein, 6 aus). Eine Runde Sonnengruß = 24 Schritte im Atemtakt = 120 s, erst rechts, dann links
const YP={a:'Ankommen',w:'Aufwärmen',f:'Sonnengruß',s:'Im Stehen',b:'Am Boden',e:'Schlussentspannung'},YAN={kurz:[2,2,1,60,60],normal:[3,3,3,120,120],lang:[4,5,5,180,240]};
function yDose(e,yp){const P=S.profile,L=P.ylv||2,n=YAN[P.dur]||YAN.normal,p=e.yo&&e.c==='yoga'?e.yo[0]:yp||'b',ez=condList().map(k=>(COND[k].ez||{})[e.id]).find(Boolean),o={ph:'yo',yp:yp||p,sets:1,ps:12,...(ez?{ez}:{})};
 if(e.id==='sonne'){const rd=(L<4?2:L<7?3:4)+(P.dur==='kurz'?-1:P.dur==='lang'?1:0);return{...o,rd,v:rd*120}}
 if(p==='a'||p==='e')return{...o,v:n[p==='a'?3:4]};
 return{...o,v:10*(4+Math.round((L-1)/4.5)-(e.s||e.id==='stuhlhalt'?1:0))}}
const yOk=e=>e.yo&&avail(e,'home')&&(e.id!=='hundwand'||!avail(EX.find(x=>x.id==='hund'),'home'));
function planYoga(P,r,F){
  const [w,st,b]=YAN[P.dur]||YAN.normal,part=k=>EX.filter(e=>yOk(e)&&e.yo[0]===k),so=L=>L.sort((x,y)=>x.yo<y.yo?-1:1),f=part('f');
  const W=pickF(part('w'),9,r,F);W.sort((x,y)=>(y.id==='katzekuh')-(x.id==='katzekuh'));
  return[...part('a'),...so(W.slice(0,w)),...f,...so(pickF(part('s'),st+(f.length?0:2),r,F)),...so(pickF(part('b'),b,r,F)),...part('e')].map(e=>({e,...yDose(e,e.yo[0])}));
}
// ---------- Periodisierung ----------
// 4-Wochen-Block: Ankommen, Aufbauen, Fordern, Erholen. Das Level sagt, wie schwer eine Übung ist, die Woche, wie viele Sätze.
// Wochen ohne Kraft-Einheit zählen nicht; nach 14 Tagen Pause beginnt der Block neu. P.dl = vorgezogene Erholungswochen (Montag), P.cyc0 = Beginn.
const DAY=864e5;
const monOf=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
const nextMon=m=>monOf(m+8*DAY);
const WK=[null,
 {n:'Ankommen',t:'Diese Woche trainierst du auf deinem Level. Finde deinen Rhythmus.'},
 {n:'Aufbauen',t:'Diese Woche gibt es bei zwei Übungen einen Satz mehr.'},
 {n:'Fordern',t:'Die anstrengendste Woche im Block: ein Satz mehr bei allen Hauptübungen. Danach kommt die Erholungswoche.'},
 {n:'Erholen',t:'Weniger Sätze, kürzere Einheiten. Jetzt verarbeitet dein Körper die letzten drei Wochen, und genau dabei wirst du stärker.'}];
const MOON='<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M10 1.5a6.5 6.5 0 1 0 4.5 11A5.5 5.5 0 0 1 10 1.5z" fill="currentColor"/></svg>';
const isTr=s=>!['relax','cardio','yoga'].includes(s.mode);
if(!S.profile.cyc0){S.profile.cyc0=monOf(Date.now());saveLocal()}
function cycle(now){
 now=now||Date.now();const P=S.profile;if(P.per===false)return null;
 const cm=monOf(now),a0=Math.min(P.cyc0||cm,cm),dl=new Set(P.dl||[]);
 const tr=S.sessions.filter(s=>isTr(s)&&s.ts>=a0).sort((a,b)=>a.ts-b.ts);
 let pos=1,last=null,bs=a0;const blocks=[];
 for(let m=a0;m<cm;m=nextMon(m)){const nm=nextMon(m),w=tr.filter(s=>s.ts>=m&&s.ts<nm);if(!w.length)continue;
  if(last&&w[0].ts-last>=14*DAY){pos=1;bs=m}
  const p=dl.has(m)?4:pos;if(p===4){blocks.push({s:bs,e:nm});bs=nm;pos=1}else pos=p+1;last=w[w.length-1].ts}
 const w=tr.filter(s=>s.ts>=cm);let re=false;
 if(last&&(w.length?w[0].ts:now)-last>=14*DAY){pos=1;re=true;bs=cm}
 return{wk:dl.has(cm)?4:pos,n:w.length,freq:P.freq||3,re,mon:cm,bs,blocks,hard:w.filter(s=>s.rpe>=9||s.pain>=4).length};
}
// Sätze je Woche: x=1 ein Satz mehr (höchstens 4), x=-1 Erholung (ein Satz weniger, ca. 70 % Wiederholungen/Haltezeit)
function wkDose(ds,e,x){if(!x)return ds;if(x>0)return{...ds,sets:Math.min(4,ds.sets+1),x};const v=ds.v*.7;return{...ds,sets:Math.max(1,ds.sets-1),v:e.t==='h'?Math.max(5,Math.round(v/5)*5):Math.max(1,Math.round(v)),x}}
// Wochenziel pro Körperregion (Sätze im Hauptteil; Hauptregion voll, Nebenregion halb)
const HALT=['oruecken','lat','uruecken','bauch','seite','gesaess','ovorne','ohinten'];
function volTarget(cy){const F=new Set(S.profile.focus||[]),t={},k=cy&&cy.wk===4?.5:1;for(const r of Object.keys(REG)){const v=F.has(r)?8:HALT.includes(r)?4:0;if(v)t[r]=v*k}return t}
function weekVol(m){const v={};for(const s of S.sessions){if(!isTr(s)||s.ts<m)continue;for(const id of s.done||[]){const e=EX.find(x=>x.id===id);if(!e||(e.c!=='kraft'&&e.c!=='stab'))continue;const n=(s.sets&&s.sets[id])||dose(e,s.level||1).sets,g=regOf(e);for(const r of g.h)v[r]=(v[r]||0)+n;for(const r of g.n)v[r]=(v[r]||0)+n/2}}return v}
const fmtN=v=>String(Math.round(v*2)/2).replace('.',',');
const fmtMins=m=>m<60?m+' Min.':Math.floor(m/60)+' Std.'+(m%60?' '+(m%60)+' Min.':'');
function blockSum(b){const ss=S.sessions.filter(s=>isTr(s)&&s.ts>=b.s&&s.ts<b.e).sort((a,c)=>a.ts-c.ts);if(!ss.length)return null;return{n:ss.length,mins:ss.reduce((a,s)=>a+(s.mins||0),0),L0:ss[0].level,L1:ss[ss.length-1].lvlAfter||ss[ss.length-1].level}}
const lv=v=>(+v).toFixed(1).replace('.',',');
// Antworten nach der Einheit in Worten (intern weiter die Stufen 1 bis 10)
const EFFO=[{k:3,l:'Sehr leicht',d:'Ich hätte noch viel mehr geschafft.'},{k:5,l:'Leicht',d:'Noch 5 oder mehr Wiederholungen wären gegangen.'},{k:6,l:'Mittel',d:'Noch 3 bis 4 Wiederholungen wären gegangen.'},{k:7,l:'Fordernd',d:'Noch 1 bis 2 wären gegangen, sauber ausgeführt.',tag:'So soll es sich anfühlen'},{k:9,l:'Zu viel',d:'Ich musste abbrechen oder die Technik ging verloren.'}];
// Cardio: Sprechtest statt Wiederholungen
const CARO=[{k:3,l:'Sehr leicht',d:'Ich hätte dabei singen können.'},{k:5,l:'Leicht',d:'Ich konnte mich ganz normal unterhalten.'},{k:6,l:'Mittel',d:'Ganze Sätze gingen, aber ich habe deutlich geatmet.'},{k:7,l:'Fordernd',d:'Es gingen nur noch kurze Sätze.',tag:'So soll es sich anfühlen'},{k:9,l:'Zu viel',d:'Ich bekam kaum noch Luft oder musste abbrechen.'}];
// Yoga: Atemtest
const YOGO=[{k:3,l:'Sehr leicht',d:'Ich hätte alles noch viel länger halten können.'},{k:5,l:'Leicht',d:'Mein Atem blieb die ganze Zeit tief und ruhig.'},{k:6,l:'Mittel',d:'Ich musste mich ab und zu auf den Atem konzentrieren.'},{k:7,l:'Fordernd',d:'Anstrengend, aber ich konnte ruhig weiteratmen.',tag:'So soll es sich anfühlen'},{k:9,l:'Zu viel',d:'Ich habe die Luft angehalten oder musste abbrechen.'}];
const PAINO=[{k:0,l:'Nein'},{k:2,l:'Kaum, nur kurz gespürt'},{k:3,l:'Spürbar, aber auszuhalten'},{k:5,l:'Deutlich, hat gestört'},{k:7,l:'Stark oder strahlt aus'}];
const RLXO=[{k:2,l:'Noch angespannt'},{k:4,l:'Etwas lockerer'},{k:6,l:'Entspannt'},{k:8,l:'Sehr entspannt'},{k:10,l:'Tief entspannt'}];
const effL=v=>v==null?'Nicht bewertet':v<=4?'Sehr leicht':v<=5?'Leicht':v<=6?'Mittel':v<=8?'Fordernd':'Zu viel';
const painL=v=>v==null?'keine Angabe':!v?'keiner':v<=2?'kaum':v<=3?'spürbar':v<=5?'deutlich':'stark';
const rlxL=v=>v<=3?'Noch angespannt':v<=5?'Etwas lockerer':v<=7?'Entspannt':v<=9?'Sehr entspannt':'Tief entspannt';
const optBtns=(id,L,val)=>`<div class="opts" id="${id}">${L.map(o=>`<button data-v="${o.k}" aria-pressed="${val===o.k}"><b>${o.l}</b>${o.d?`<small>${o.d}</small>`:''}${o.tag?`<em>${o.tag}</em>`:''}</button>`).join('')}</div>`;
function plan(){
  const P=S.profile,d=DUR[P.dur],hid=new Set(P.hidden);
  const r=rng(S.sessions.length*7+P.seed*13+(P.mode==='gym'?3:P.mode==='relax'?5:P.mode==='cardio'?7:P.mode==='yoga'?9:1));
  const ok=e=>avail(e,'home')&&(e.mo!=='kb'||P.mode!=='gym'||eqOk(e,'gym'));
  if(P.mode==='relax')return planRelax(P,r,ok,new Set(P.focus||[]));
  if(P.mode==='cardio')return planCardio(P,r,new Set(P.focus||[]));
  if(P.mode==='yoga')return planYoga(P,r,new Set(P.focus||[]));
  const home=EX.filter(e=>ok(e));
  const F=new Set(P.focus||[]);const warm=pickF(home.filter(e=>e.c==='mob'||e.c==='atem'),d.w,r,F);
  const mainPool=(P.mode==='gym'?EX.filter(e=>avail(e,'gym')):home).filter(e=>e.c==='kraft'||e.c==='stab');
  // mindestens eine Stabilitätsübung
  const cy=cycle(),T=volTarget(cy),V=weekVol(monOf(Date.now()));VB={};for(const k in T){const need=T[k]-(V[k]||0);if(need>0)VB[k]=1.5*Math.min(1,need/T[k])}
  let main=pickF(mainPool,d.m,r,F);VB=null;
  if(!main.some(e=>e.c==='stab')){const st=pick(mainPool.filter(e=>e.c==='stab'),1,r);if(st.length&&main.length)main[main.length-1]=st[0]}
  const cool=pickF(home.filter(e=>e.c==='dehn'),d.c,r,F);
  const wk=cy?cy.wk:0;let j=0;
  return [...warm.map(e=>({e,ph:'warm'})),...main.map(e=>({e,ph:'main'})),...cool.map(e=>({e,ph:'cool'}))].map(x=>{let ds=doseOf(x.e);if(x.ph!=='main')ds.sets=x.e.s?1:(x.e.t==='h'?1:2);else{ds=wkDose(ds,x.e,wk===4?-1:wk===3?1:wk===2&&j<2?1:0);j++}return{...x,...ds}});
}
const restSec=p=>auto(p)?p.ps||10:Math.round((p.ph==='main'?(S.profile.mode==='gym'?75:35):15)*S.profile.rest);
function estMins(pl){let s=0;for(const p of pl){if(p.ph==='ca'){s+=p.sets*(p.v+restSec(p));continue}if(p.ph==='yo'){s+=(p.e.s?2*p.v+8:p.v)+restSec(p);continue}const per=(p.ph==='rx'?p.v:p.e.t==='h'?p.v+5:p.v*3.5)*(p.e.s?2:1);s+=p.sets*(per+restSec(p))+20}return Math.max(3,Math.round(s/60))}
// Ringe: Schwierigkeit über Körperwinkel / Rollweite / Fußentlastung, passend zum Level
const ringTxt=(e,L)=>{const f=Math.max(0,Math.min(1,(L-1)/9));if(e.rg==='neig')return'Körper ca. '+Math.round(20+40*f)+'° zurückgelehnt (Füße weiter nach vorn = schwerer)';if(e.rg==='roll')return'Rollweite: Rumpf bis ca. '+Math.round(25+40*f)+'° nach vorn neigen';if(e.rg==='hang')return'Füße tragen ca. '+Math.round(70-40*f)+' % des Gewichts';return''};
const doseTxt=p=>p.ph==='yo'?(p.rd?(p.rd===1?'1 Runde':p.rd+' Runden')+', etwa '+p.v/60+' Min.':'ae'.includes(p.yp)?p.v/60+' Min.':p.v/10+' Atemzüge'+(p.e.s?' je Seite':'')):p.cir?p.sets+' Runden × '+p.v+' Sek.':p.ph==='rx'||p.ph==='ca'?p.v+' Sek.'+(p.e.s?' je Seite':''):p.sets+' × '+(p.e.t==='h'?p.v+' Sek.':p.v+' Wdh.')+(p.e.s?' je Seite':'');

const MODEL={home:'Zuhause',gym:'Gym',relax:'Entspannen',cardio:'Cardio',yoga:'Yoga'};
let cur=plan(),swapOpen=-1;
// Einzelne Übung tauschen: Alternativen aus demselben Abschnitt der Einheit, gleiche Muskelpartien zuerst, dann Fokus und Beschwerden
// Ähnlichkeit 0–3 über die Hauptmuskeln von a: gleicher Muskel 3, gleiche Region 2, nur Nebenmuskel 1; 0 = kein gemeinsamer Hauptbereich.
// Zwerchfell und Sägemuskel zählen einzeln, sonst gälte Atmen als Brust- und Boxen als Flankenübung.
const partOf=m=>m==='dia'||m==='ser'?m:MUSC[m][1];
function simMus(a,b){const[h]=musOf(a),[H,N]=musOf(b),R=new Set(H.map(partOf));if(!h.some(m=>R.has(partOf(m))))return 0;
 return h.reduce((v,m)=>v+(H.includes(m)?3:R.has(partOf(m))?2:N.includes(m)?1:0),0)/h.length}
function poolFor(ph,yp){const P=S.profile,ok=e=>avail(e,'home')&&(e.mo!=='kb'||P.mode!=='gym'||eqOk(e,'gym')),home=EX.filter(ok);
 if(ph==='yo')return EX.filter(e=>'ae'.includes(yp)?['sitz','savasana','bauchatmung'].includes(e.id)&&ok(e):yOk(e)&&(yp==='f'?'fws':yp).includes(e.yo[0]));
 if(ph==='ca')return EX.filter(caOk);if(ph==='rx')return EX.filter(e=>(e.c==='ent'||e.rx)&&ok(e));if(ph==='warm')return home.filter(e=>e.c==='mob'||e.c==='atem');if(ph==='cool')return home.filter(e=>e.c==='dehn');
 return (P.mode==='gym'?EX.filter(e=>avail(e,'gym')):home).filter(e=>e.c==='kraft'||e.c==='stab')}
function altsFor(i){const p=cur[i],used=new Set(cur.map(x=>x.e.id)),F=new Set(S.profile.focus||[]),PR=condPr();const sc=e=>{const g=regOf(e);let v=PR.has(e.id)?2.5:0;for(const x of F){if(g.h.has(x))v+=2;else if(g.n.has(x))v+=1}return v};
 return poolFor(p.ph,p.yp).filter(e=>!used.has(e.id)).map(e=>[e,simMus(p.e,e),sc(e)+(e.c===p.e.c?.5:0)]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]||a[0].n.localeCompare(b[0].n,'de'))}
function altHtml(i){const all=altsFor(i),same=all.filter(x=>x[1]),rest=all.filter(x=>!x[1]),btns=l=>`<div class="altl">${l.map(([e])=>`<button data-pick="${e.id}"><b>${esc(e.n)}</b> <small>${CAT[e.c]}</small></button>`).join('')}</div>`;
 if(!all.length)return'<small class="muted">Keine passende Alternative.</small>';
 return(same.length?`<h4>Gleiche Bereiche: ${[...regOf(cur[i].e).h].map(r=>REG[r]).join(', ')}</h4>${btns(same)}`:'<small class="muted">Für dieselben Bereiche gibt es hier gerade keine andere Übung.</small>')+(rest.length?`<h4>Andere Bereiche</h4>${btns(rest)}`:'')}
function swapTo(i,id){const p=cur[i],e=EX.find(x=>x.id===id);if(!e)return;let n;
 if(p.ph==='ca')n={...p,e,...(p.cir?{v:doseOf(e).v}:{})};
 else if(p.ph==='yo')n={e,...yDose(e,p.yp)};
 else if(p.ph==='rx'){const s=RXS[S.profile.dur]||50;n={e,ph:'rx',sets:1,v:e.id==='bauchatmung'?s*2:(e.s?s-15:s)}}
 else{let ds=doseOf(e);if(p.ph!=='main')ds.sets=e.s?1:(e.t==='h'?1:2);else ds=wkDose(ds,e,p.x||0);n={e,ph:p.ph,...ds}}
 cur[i]=n;if(S.profile.mode==='relax')cur.sort((a,b)=>(a.e.po||3)-(b.e.po||3));swapOpen=-1;renderTraining()}
function renderTraining(){
  const P=S.profile;
  $('#segMode').innerHTML=[['home','Zuhause'],['gym','Gym'],['cardio','Cardio'],['yoga','Yoga'],['relax','Entspannen']].map(([k,l])=>`<button data-mode="${k}" aria-pressed="${P.mode===k}">${l}</button>`).join('');
  $('#segDur').innerHTML=Object.entries(DUR).map(([k,d])=>`<button data-dur="${k}" aria-pressed="${P.dur===k}">${d.l}</button>`).join('');
  $('#greet').textContent=P.name?`Hallo ${P.name}, heute wird's aufrecht.`:'Aufrichten, Schritt für Schritt.';
  const st=stats();
  $('#heroMeta').innerHTML=`<span><b>${st.streak}</b>Tage in Folge</span><span><b>${st.n}</b>Einheiten</span><span><b>${st.week}</b>diese Woche</span>`;
  $('#lvlTxt').textContent=(P.mode==='cardio'?'Cardio-Level ':P.mode==='yoga'?'Yoga-Level ':'Level ')+lv(lvl())+' von 10';
  $('#lvlBar').style.width=(lvl()*10)+'%';
  $('#planTitle').textContent=MODEL[P.mode]+' · '+DUR[P.dur].l;const cyT=isTr(P)?cycle():null;$('#condTxt').innerHTML=(cyT&&cyT.wk===4?'<b>Erholungswoche: bewusst weniger.</b> ':'')+(condList().length?'Angepasst an: '+esc(condList().map(k=>COND[k].l).join(', ')):'')+(P.mode==='yoga'?`<span class="yhint"><b>Bluthochdruck, grüner Star oder schwanger?</b> Frag vorher ärztlich nach, ob Haltungen mit dem Kopf nach unten für dich passen. Sonst tausche Sonnengruß, Hund und Vorbeuge.${'speechSynthesis' in window?'':'<br><b>Ohne Stimme:</b> Diese App kann nicht sprechen. Für die Audioanleitung öffne Ponytail im Browser.'}</span>`:'');
  $('#planList').innerHTML=cur.map((p,i)=>`<li><span class="dot c-${p.e.c}"></span><span class="exn" data-ex="${i}" role="button" tabindex="0" aria-label="${esc(p.e.n)}: Beschreibung öffnen"><b>${esc(p.e.n)}</b><br><small>${doseTxt(p)}${p.x>0?' · <b>+1 Satz</b>':''}${p.cir?' · '+p.ps+' Sek. Pause':''}${p.ph==='ca'?'':' · '+(p.ph==='yo'?YP[(p.e.yo||p.yp)[0]]:CAT[p.e.c])} · ${esc(p.e.eq)}</small></span><span><button class="sw" data-sw="${i}" aria-expanded="${swapOpen===i}" aria-label="${esc(p.e.n)} tauschen">Tauschen</button></span></li>${swapOpen===i?`<li class="alt">${altHtml(i)}</li>`:''}`).join('');
  $('#planMins').textContent='etwa '+estMins(cur)+' Minuten';
  renderBlock();
  const F=new Set(P.focus||[]);$('#focusMap').innerHTML=bodyMap({tap:1,sel:F});
  $('#focusTxt').innerHTML=F.size?'<b>Fokus:</b> '+[...F].map(r=>REG[r]).join(', '):'<span class="muted">Kein Fokus gewählt: ausgewogene Einheiten.</span>';$('#focusClear').hidden=!F.size;
}
// Karte „Dein Block“: Woche im Block, Einheiten diese Woche, Wochenziel pro Körperregion
function renderBlock(){
 const P=S.profile,cy=cycle(),m=monOf(Date.now()),freq=P.freq||3,n=cy?cy.n:S.sessions.filter(s=>isTr(s)&&s.ts>=m).length;
 $('#blkTitle').textContent=cy?`Woche ${cy.wk} von 4 · ${WK[cy.wk].n}`:'Diese Woche';
 $('#wkBar').hidden=!cy;$('#wkBar').innerHTML=cy?[1,2,3,4].map(k=>`<span class="${k===cy.wk?'on':k<cy.wk?'dn':''}">${k===4?MOON:''}${WK[k].n}</span>`).join(''):'';
 $('#blkTxt').textContent=cy?(cy.re?'Schön, dass du wieder da bist. Wir starten mit Woche 1.':WK[cy.wk].t):'';$('#blkTxt').hidden=!cy;
 $('#blkCnt').innerHTML=`Diese Woche: <b>${n} von ${freq}</b> ${freq===1?'Einheit':'Einheiten'}${n>=freq?' · Wochenziel erreicht':''}`;
 const T=volTarget(cy),V=weekVol(m),h=new Set(),nb=new Set(),open=[];
 for(const r of Object.keys(REG)){const v=V[r]||0,t=T[r];if(t&&v>=t)h.add(r);else if(v>0)nb.add(r);if(t&&v<t)open.push([r,v,t])}
 open.sort((a,b)=>a[1]/a[2]-b[1]/b[2]);
 $('#blkMap').innerHTML=bodyMap({h,n:nb});
 $('#blkOpen').textContent=open.length?'Noch offen: '+open.slice(0,3).map(([r,v,t])=>`${REG[r]} (${fmtN(v)} von ${fmtN(t)} Sätzen)`).join(', ')+(open.length>3?' und '+(open.length-3)+' weitere':''):'Alle Regionen haben ihr Wochenziel erreicht.';
 let act='';
 if(cy&&cy.wk<4&&cy.hard>=2)act+=`<div class="blkmsg">Zwei Einheiten waren diese Woche zu viel oder haben wehgetan. Eine Erholungswoche kann jetzt guttun.<button id="dlNow">Erholungswoche jetzt einlegen</button></div>`;
 const lb=cy&&cy.blocks.length?cy.blocks[cy.blocks.length-1]:null,sm=lb&&lb.e===cy.mon&&cy.wk===1&&!cy.n?blockSum(lb):null;
 if(sm)act+=`<div class="blkmsg">Dein letzter Block: ${sm.n} Einheiten in ${fmtMins(sm.mins)}, Level ${lv(sm.L0)} → ${lv(sm.L1)}. Jetzt beginnt der nächste.</div>`;
 $('#blkAct').innerHTML=act;
}
$('#blkAct').onclick=e=>{if(e.target.id!=='dlNow')return;const cy=cycle();if(!cy)return;const P=S.profile;P.dl=(P.dl||[]).filter(x=>x!==cy.mon).concat(cy.mon);saveProfile();cur=plan();swapOpen=-1;renderTraining();toast('Diese Woche ist jetzt deine Erholungswoche.')};
// Erklärseite „So wirst du stärker“
function openInfo(){const w=$('#exdw');
 w.innerHTML=`<div style="display:flex;justify-content:flex-end"><button id="exdX" style="background:rgba(255,255,255,.12);color:#fff">Schließen</button></div><div class="info"><h2>So wirst du stärker</h2>
 <p>Muskeln werden nicht beim Training stärker, sondern in der Pause danach. Training gibt den Anstoß, die Erholung baut auf. Ponytail sorgt dafür, dass beides im richtigen Verhältnis steht.</p>
 <h3>1. Dein Level sagt, wie schwer eine Übung ist.</h3><p>Es reicht von 1 bis 10. Je höher, desto mehr Wiederholungen, desto länger hältst du, desto steiler stehst du an den Ringen.</p>
 <h3>2. Deine Antwort nach jeder Übung stellt das Level ein.</h3><p>War sie leicht, wird genau diese Übung schwerer. Fühlte sie sich „fordernd“ an, bleibt sie, denn genau dort wirst du stärker. War sie zu viel oder hat etwas wehgetan, wird sie leichter. Jede Körperregion hat ihr eigenes Level: Übungen für dieselbe Region passen sich mit an, der Rest bleibt, wie er ist.</p>
 <h3>3. Die Woche sagt, wie viel du machst.</h3><p>Ein Block dauert 4 Wochen: Ankommen, Aufbauen, Fordern, Erholen. Drei Wochen wird es etwas mehr, in der vierten deutlich weniger. Die Erholungswoche ist kein Rückschritt. In ihr holt dein Körper nach, was er in den Wochen davor angefangen hat.</p>
 <h3>4. Jede Körperregion kommt dran.</h3><p>Ponytail zählt, wie viel jede Region pro Woche trainiert hat, und plant fehlende Regionen bevorzugt ein. Deinen Fokus und deine Beschwerden berücksichtigt die App dabei zuerst.</p>
 <h3>Schmerz ist ein Stoppschild.</h3><p>Muskelbrennen und Muskelkater sind normal. Stechender oder ausstrahlender Schmerz ist es nicht. Dann hörst du auf und lässt es abklären.</p></div>
 <div class="prow"><button class="big" id="exdOk">Verstanden</button></div>`;
 $('#exd').classList.add('on');document.body.style.overflow='hidden';$('#exdX').focus()}
$('#blkInfo').onclick=openInfo;
document.addEventListener('click',e=>{if(e.target.closest('[data-info]'))openInfo()});
const focusTap=e=>{const g=e.target.closest('[data-reg]');if(!g)return;const r=g.dataset.reg,f=S.profile.focus=S.profile.focus||[],i=f.indexOf(r);i<0?f.push(r):f.splice(i,1);saveProfile();cur=plan();swapOpen=-1;renderTraining()};
$('#focusMap').onclick=focusTap;$('#focusMap').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();focusTap(e)}};
$('#focusClear').onclick=()=>{S.profile.focus=[];saveProfile();cur=plan();swapOpen=-1;renderTraining()};
// Detailansicht einer geplanten Übung
function openEx(i){const p=cur[i];if(!p)return;const e=p.e,w=$('#exdw');
 w.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><small>Übung ${i+1} von ${cur.length}</small><button id="exdX" style="background:rgba(255,255,255,.12);color:#fff">Schließen</button></div>
 <span class="tag">${CAT[e.c]}</span><span class="tag">${esc(e.eq)}</span>${e.rg?'<span class="tag">Ringe</span>':''}<h2 style="margin-top:8px">${esc(e.n)}</h2><p style="margin:6px 0 0">Heute: ${doseTxt(p)}</p>${e.rg?`<p style="margin:4px 0 0"><small>Einstellung: ${ringTxt(e,exL(e))}</small></p>`:''}
 <div class="stage"><div class="figbox">${figTag(e.id)}${viewBtns()}</div></div><div class="musrow">${bodyMap({small:1,...regOf(e)})}${musTxt(e)}</div>
 <h3 style="margin-top:16px">So geht's</h3><ul class="cues">${e.cu.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><a class="vid" href="${vidUrl(e)}" target="_blank" rel="noopener">Video-Anleitungen ansehen ↗</a>
 <div class="prow"><button class="big" id="exdOk">Zurück zur Einheit</button><button id="exdSw" data-i="${i}">Diese Übung tauschen</button></div>`;
 $('#exd').classList.add('on');document.body.style.overflow='hidden';figMount(w);document.querySelectorAll('#exd .views').forEach(markViews);$('#exdX').focus()}
function closeEx(){$('#exd').classList.remove('on');$('#exdw').innerHTML='';document.body.style.overflow=''}
$('#exdw').onclick=e=>{const id=e.target.id;if(id==='exdX'||id==='exdOk')closeEx();else if(id==='exdSw'){const i=+e.target.dataset.i;closeEx();swapOpen=i;renderTraining();const b=document.querySelector(`#planList [data-sw="${i}"]`);if(b)b.scrollIntoView({block:'center'})}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#exd').classList.contains('on'))closeEx()});
$('#planList').onkeydown=e=>{const t=e.target.closest('[data-ex]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openEx(+t.dataset.ex)}};
$('#planList').onclick=e=>{const t=e.target.closest('[data-ex]');if(t){openEx(+t.dataset.ex);return}const b=e.target.closest('button');if(!b)return;if(b.dataset.sw!=null){const i=+b.dataset.sw;swapOpen=swapOpen===i?-1:i;renderTraining()}else if(b.dataset.pick){swapTo(swapOpen,b.dataset.pick)}};
$('#segMode').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.profile.mode=b.dataset.mode;saveProfile();cur=plan();swapOpen=-1;renderTraining()};
$('#segDur').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.profile.dur=b.dataset.dur;saveProfile();cur=plan();swapOpen=-1;renderTraining()};
$('#shuffle').onclick=()=>{S.profile.seed++;saveProfile();cur=plan();swapOpen=-1;renderTraining()};

// Statistik & Erfolge
function stats(){
  const ss=S.sessions.slice().sort((a,b)=>a.ts-b.ts);
  const days=new Set(ss.map(s=>dayKey(s.ts)));
  let streak=0,d=new Date();if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);
  while(days.has(dayKey(d))){streak++;d.setDate(d.getDate()-1)}
  let best=0,run=0,prev=null;[...days].sort().forEach(k=>{const t=new Date(k+'T12:00');run=prev&&Math.round((t-prev)/864e5)===1?run+1:1;best=Math.max(best,run);prev=t});
  const now=new Date(),mon=new Date(now);mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
  const week=ss.filter(s=>s.ts>=mon.getTime()).length;
  const mins=ss.reduce((a,s)=>a+(s.mins||0),0);
  return{ss,n:ss.length,streak,best,week,mins,days:days.size}
}
const ICON={
 star:'<path d="M18 4l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z"/>',
 flame:'<path d="M18 3c2 6 9 9 9 18a9 9 0 0 1-18 0c0-5 3-7 4-11 2 3 3 4 5 4-1-4-1-7 0-11z"/>',
 dumb:'<rect x="3" y="12" width="5" height="12" rx="1"/><rect x="28" y="12" width="5" height="12" rx="1"/><rect x="8" y="16" width="20" height="4"/>',
 spine:'<rect x="13" y="3" width="10" height="5" rx="2"/><rect x="13" y="10" width="10" height="5" rx="2"/><rect x="13" y="17" width="10" height="5" rx="2"/><rect x="13" y="24" width="10" height="5" rx="2"/>',
 leaf:'<circle cx="18" cy="18" r="13" fill="none" stroke="currentColor" stroke-width="4"/><path d="M12 18l4 4 8-9" fill="none" stroke="currentColor" stroke-width="4"/>'
};
function badges(){
  const st=stats(),ss=st.ss;
  const low=ss.filter(s=>s.pain<=2);
  let pf=0,b=0;ss.forEach(s=>{pf=s.pain<=2?pf+1:0;b=Math.max(b,pf)});
  return[
   ['Erster Schritt','Erste Einheit abgeschlossen',st.n>=1,'star'],
   ['Dranbleiben','3 Tage in Folge trainiert',st.best>=3,'flame'],
   ['Gewohnheit','7 Tage in Folge trainiert',st.best>=7,'flame'],
   ['Zehner','10 Einheiten geschafft',st.n>=10,'star'],
   ['Fünfundzwanzig','25 Einheiten geschafft',st.n>=25,'star'],
   ['Gym-Debüt','Erste Einheit im Gym',ss.some(s=>s.mode==='gym'),'dumb'],
   ['Beide Welten','5 Einheiten zuhause und 5 im Gym',ss.filter(s=>s.mode==='gym').length>=5&&ss.filter(s=>s.mode==='home').length>=5,'dumb'],
   ['Aufgerichtet','Level 5 erreicht',ss.some(s=>s.lvlAfter>=5),'spine'],
   ['Rückgrat','Level 8 erreicht',ss.some(s=>s.lvlAfter>=8),'spine'],
   ['Gut dosiert','5 Einheiten in Folge mit wenig Beschwerden',b>=5,'leaf'],
   ['Eine Stunde','60 Minuten Training gesamt',st.mins>=60,'star'],
   ['Ausdauernd','5 Stunden Training gesamt',st.mins>=300,'star']
  ].map(([t,d,g,i])=>({t,d,g,i}));
}
function renderProgress(){
  const st=stats();
  $('#progSub').textContent=st.n?`Seit ${fmtDate(st.ss[0].ts)} · bester Lauf ${st.best} Tage`:'Noch keine Einheit. Deine erste startest du unter Training.';
  $('#stats').innerHTML=[['Einheiten',st.n],['Tage in Folge',st.streak],['Minuten gesamt',st.mins],['Level jetzt',S.profile.level.toFixed(1).replace('.',',')]].map(([l,v])=>`<div class="stat"><b>${v}</b>${l}</div>`).join('');
  const last=st.ss.slice(-40);
  $('#chart').innerHTML=last.length?last.map(s=>`<div class="col" title="${esc(fmtDate(s.ts))}: Level ${lv(s.lvlAfter||s.level)}, ${s.mode==='relax'?rlxL(s.rlx):effL(s.rpe)}, Schmerz: ${painL(s.pain)}"><i class="${s.pain>=4?'p':''}" style="height:${(s.lvlAfter||s.level)*10}%"></i></div>`).join(''):'<p class="muted">Hier erscheint dein Verlauf nach der ersten Einheit.</p>';
  const RL=Object.keys(REG).filter(r=>S.profile.rl[r]!=null);$('#regLv').innerHTML=RL.length?RL.map(r=>`<div><span>${REG[r]}</span><i><b style="width:${regL(r)*10}%"></b></i><span>${lv(regL(r))}</span></div>`).join(''):'<p class="muted">Erscheint, sobald du Übungen bewertet hast.</p>';
  $('#badges').innerHTML=badges().map(b=>`<div class="badge ${b.g?'got':''}"><svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">${ICON[b.i]}</svg><h3>${b.t}</h3><small>${b.d}</small></div>`).join('');
  $('#hist').innerHTML=st.ss.slice().reverse().slice(0,30).map(s=>`<div class="card"><div><b>${esc(fmtDate(s.ts))}</b> · ${MODEL[s.mode]||'Zuhause'} · ${s.mins} Min.<br><small class="muted">${s.wk?'Woche '+s.wk+' · ':''}${s.mode==='relax'?rlxL(s.rlx):effL(s.rpe)} · Schmerz: ${painL(s.pain)}${s.areas&&s.areas.length?' ('+s.areas.map(esc).join(', ')+')':''}${s.note?' · '+esc(s.note):''}</small></div><div style="text-align:right"><b>${s.clv?'Cardio-L '+lv(s.clv):s.ylv?'Yoga-L '+lv(s.ylv):'L '+lv(s.lvlAfter||s.level)}</b></div></div>`).join('');
}



// ---------- 3D-Skelett (SVG, ohne WebGL) ----------
// Pose: bp Vorneigung des Beckens, ry Drehung um Längsachse, rl Seitkippung, px/pz Verschiebung
// sh/pr Schulterblatt heben/vorschieben (cm), bl = [Bauch vor, Rippen zur Seite] beim Einatmen (cm), ar = Fußgewölbe hebt sich (cm)
// sf/ss/st Wirbelsäule Beugung/Seitneigung/Rotation, nf/ns/nt Hals, hf Kopf
// aR/aL/lR/lL = [Flexion, Abduktion] proximal + [Flexion, Abduktion] distal (0 = Richtung Füße, 90 = nach vorn, 180 = Richtung Kopf)
const RD=Math.PI/180;
const LEN={sp:17.5,nk:7,hr:10,ua:27,fa:25,th:40,sh:38,ft:11,hd:7,hip:7.5,shw:12};
const P0={py:-1,wy:0,bp:0,ry:0,rl:0,px:0,pz:0,sf:0,ss:0,st:0,nf:0,ns:0,nt:0,hf:0,aR:[0,8,0,8],aL:[0,8,0,8],lR:[0,4,0,4],lL:[0,4,0,4],pfR:0,pfL:0,to:0,tR:0,tL:0,dnR:0,dnL:0,fo:0,faR:0,faL:0,sh:0,pr:0,bl:[0,0],ar:0,fh:0};
const v3={ad:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sb:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],ml:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dt:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],ln:a=>Math.hypot(a[0],a[1],a[2]),nm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},cr:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};
const {ad,sb,ml,dt,nm}=v3;
const ap=(M,v)=>[M[0][0]*v[0]+M[1][0]*v[1]+M[2][0]*v[2],M[0][1]*v[0]+M[1][1]*v[1]+M[2][1]*v[2],M[0][2]*v[0]+M[1][2]*v[1]+M[2][2]*v[2]];
const mm=(M,N)=>N.map(c=>ap(M,c));
const rX=a=>{a*=RD;const c=Math.cos(a),s=Math.sin(a);return[[1,0,0],[0,c,s],[0,-s,c]]};
const rY=a=>{a*=RD;const c=Math.cos(a),s=Math.sin(a);return[[c,0,-s],[0,1,0],[s,0,c]]};
const rZ=a=>{a*=RD;const c=Math.cos(a),s=Math.sin(a);return[[c,s,0],[-s,c,0],[0,0,1]]};
const ldir=(M,ph,al,sg)=>ap(M,[Math.sin(ph*RD)*Math.cos(al*RD),-Math.cos(ph*RD)*Math.cos(al*RD),sg*Math.sin(al*RD)]);
// Anatomische Grenzen (Grad). Proximale Gelenke als [Flexion, Abduktion]; Ellbogen/Knie als Scharnier in hinge()
const LIM={sf:[-30,45],ss:[-35,35],st:[-70,70],nf:[-50,60],ns:[-40,40],nt:[-75,75],hf:[-25,25],pfR:[-20,90],pfL:[-20,90]};
const LIMJ={a:[[-60,190],[-40,150]],l:[[-35,150],[-35,65]]};
const clampN=(v,[a,b])=>Math.max(a,Math.min(b,v));
function clampQ(q){for(const k in LIM)q[k]=clampN(q[k],LIM[k]);
  for(const k of['aR','aL','lR','lL']){const L=LIMJ[k[0]];q[k]=[clampN(q[k][0],L[0]),clampN(q[k][1],L[1]),q[k][2],q[k][3]]}return q}
// Scharniergelenk: beugt nur in eine Richtung (Ellbogen nach vorn sg=+1, Knie nach hinten sg=-1), maximal maxDeg, keine Überstreckung
function hinge(L,lat,sg,maxDeg){
  const u=nm(sb(L[1],L[0])),l2=v3.ln(sb(L[2],L[1]));let v=nm(sb(L[2],L[1]));
  const an=v3.cr(lat,u);if(v3.ln(an)<(sg<0?.6:.3))return L;const ant=nm(an);
  if(dt(v,ant)*sg<0)v=nm(sb(v,ml(ant,dt(v,ant))));
  const ang=Math.acos(Math.max(-1,Math.min(1,dt(u,v)))),mx=maxDeg*RD;
  if(ang>mx){const w=nm(sb(v,ml(u,dt(v,u))));v=nm(ad(ml(u,Math.cos(mx)),ml(w,Math.sin(mx))))}
  return[L[0],L[1],ad(L[1],ml(v,l2))];
}
const sm=u=>u*u*(3-2*u);
function fkR(q){
  const R=mm(mm(mm(rY(q.wy),rZ(-q.bp)),rY(q.ry)),rX(q.rl));
  const O=[q.px,q.py>0?q.py:0,q.pz];
  let M=R,p=ad(O,ml(R[1],2));const sp=[O,p];
  for(let i=0;i<3;i++){M=mm(mm(mm(M,rZ(-q.sf/3)),rX(q.ss/3)),rY(q.st/3));p=ad(p,ml(M[1],LEN.sp));sp.push(p)}
  const C=M,top=p,shc=sb(top,ml(C[1],3));
  const N=mm(mm(mm(C,rZ(-q.nf)),rX(q.ns)),rY(q.nt)),nt=ad(top,ml(N[1],LEN.nk));
  const H=mm(N,rZ(-q.hf)),head=ad(nt,ml(H[1],LEN.hr+2));
  // pr = Schulterblätter bewusst vorschieben (+) oder zusammenziehen (-), in cm
  // Schulterblatt folgt dem Arm: Heben ab 60° Elevation, Vorschieben beim Greifen nach vorn, Zurückziehen beim Rudern/Öffnen; Atmung hebt die Schultern leicht
  const scap=(a,sg)=>{const d=ldir(C,a[0],a[1],sg),el=Math.acos(Math.max(-1,Math.min(1,-dt(d,C[1]))))/RD;
    const up=3.2*sm(Math.max(0,Math.min(1,(el-60)/120)))+.6*(q.br||0)+(q.sh||0);
    let fw=a[0]>0?2.2*Math.max(0,Math.cos(a[1]*RD))*(a[0]<=90?Math.sin(a[0]*RD):Math.max(0,Math.min(1,(200-a[0])/30))):0;
    fw+=q.pr||0;if(a[0]<0)fw-=3*Math.min(1,-a[0]/45);if(a[1]>90)fw-=2.5*Math.min(1,(a[1]-90)/60);
    return ad(ad(ml(C[1],up),ml(C[0],fw)),ml(C[2],sg*(LEN.shw+Math.min(0,fw)*.4)))};
  const shR=ad(shc,scap(q.aR,1)),shL=ad(shc,scap(q.aL,-1));
  const hR=ad(O,ml(R[2],LEN.hip)),hL=ad(O,ml(R[2],-LEN.hip));
  const limb=(o,M,a,sg,l1,l2)=>{const j=ad(o,ml(ldir(M,a[0],a[1],sg),l1));return[o,j,ad(j,ml(ldir(M,a[2],a[3],sg),l2))]};
  // fh: Ellbogen ohne Scharniergrenze (Hände kreisen um den Kopf, Oberarm dreht mit)
  const hg=L=>q.fh?L:hinge(L,C[2],1,150);
  return{R,C,H,pf:[q.pfR,q.pfL],to:[q.to+q.tR,q.to+q.tL],dn:[q.dnR,q.dnL],fa:q.fo?[q.faR,q.faL]:0,bl:q.bl,ar:q.ar,O,sp,top,nt,head,shR,shL,hR,hL,
    aR:hg(limb(shR,C,q.aR,1,LEN.ua,LEN.fa)),aL:hg(limb(shL,C,q.aL,-1,LEN.ua,LEN.fa)),
    lR:hinge(limb(hR,R,q.lR,1,LEN.th,LEN.sh),R[2],-1,155),lL:hinge(limb(hL,R,q.lL,-1,LEN.th,LEN.sh),R[2],-1,155)};
}
function ends(f){
  // Fuß: bei senkrechtem Unterschenkel flach am Boden (Blickrichtung Becken), sonst rechtwinklig zum Unterschenkel; pf = Fußstreckung
  // to = Fußöffnung (Grad nach außen), damit Knie über den Zehen geführt werden können; tR/tL nur ein Fuß; dnR/dnL = Zehen zeigen nach unten (0 bis 1); fo:1 = Fuß folgt nur faR/faL (0 flach nach vorn, 90 Zehen unten, 180 Fußrücken am Boden)
  const foot=(L,pf,sg)=>{if(f.fa){const a=f.fa[sg>0?0:1]*RD;return ad(L[2],ml([Math.cos(a),-Math.sin(a),0],LEN.ft))}const d=nm(sb(L[2],L[1]));let fd;const t=f.to[sg>0?0:1]*RD,F=t?nm(ad(ml(f.R[0],Math.cos(t)),ml(f.R[2],sg*Math.sin(t)))):f.R[0];
    // Blickrichtung am Boden: im Liegen zeigen die Zehen vom Becken weg, in Vorlage nach vorn; weicher Übergang, damit der Fuß nicht umspringt
    const c=f.R[0],e=f.R[1];let g=[c[0]-4*c[1]*e[0],0,c[2]-4*c[1]*e[2]];if(v3.ln(g)<.05)g=[1,0,0];if(t)g=ad(ml(nm(g),Math.cos(t)),ml(f.R[2],sg*Math.sin(t)));
    let h=sb(F,ml(d,dt(F,d)));if(v3.ln(h)<.2)h=f.R[1];if(d[1]<-.35&&dt(nm(h),nm(g))<-.3)h=ml(h,-1);
    const w=sm(Math.max(0,Math.min(1,(-d[1]-.55)/.3)));fd=ad(ml(nm(g),w),ml(nm(h),1-w));if(v3.ln(fd)<.05)fd=g;
    fd=nm(fd);const a=(pf||0)*RD;fd=nm(ad(ml(fd,Math.cos(a)),ml(d,Math.sin(a))));const dn=f.dn[sg>0?0:1];if(dn)fd=nm(ad(ml(fd,1-dn),[0,-dn,0]));
    return ad(L[2],ml(fd,LEN.ft))};
  const hand=L=>ad(L[2],ml(nm(sb(L[2],L[1])),LEN.hd));
  f.fR=foot(f.lR,f.pf[0],1);f.fL=foot(f.lL,f.pf[1],-1);f.hnR=hand(f.aR);f.hnL=hand(f.aL);
  f.nose=ad(f.head,ml(f.H[0],9.5));
  f.tail=[ad(ad(f.head,ml(f.H[0],-8)),ml(f.H[1],3)),ad(ad(f.head,ml(f.H[0],-17)),ml(f.H[1],-3)),ad(ad(f.head,ml(f.H[0],-15)),ml(f.H[1],-16))];
  return f;
}
const ptsR=f=>[...f.sp,f.nt,ad(f.head,[0,-LEN.hr,0]),ad(f.head,[0,LEN.hr,0]),...f.aR,...f.aL,...f.lR,...f.lL,f.fR,f.fL,f.hnR,f.hnL,f.shR,f.shL];
function mapF(f,fn){const o={R:f.R,C:f.C,H:f.H,pf:f.pf,to:f.to,dn:f.dn,fa:f.fa,bl:f.bl,ar:f.ar};for(const k in f){if(k in o)continue;const v=f[k];o[k]=Array.isArray(v[0])?v.map(fn):fn(v)}return o}
// Körperteile mit Radius: [a, b, r]
function partsR(f){const o=[];for(let i=1;i<4;i++)o.push([f.sp[i],f.sp[i+1],9]);o.push([f.sp[0],f.sp[1],9],[f.hR,f.hL,6.5],[f.head,f.head,LEN.hr],[f.shR,f.shL,5]);
  for(const s of['R','L']){const a=f['a'+s],l=f['l'+s];o.push([a[0],a[1],4.6,0,1],[a[1],a[2],4,0,1],[a[2],f['hn'+s],3.2,1,1],[l[0],l[1],6.4],[l[1],l[2],5.2],[l[2],f['f'+s],3.6,0,0,1])}return o}
// Tiefste Körperoberfläche exakt auf y = 0 setzen (vorher: Mittelpunkte auf y = 4, dadurch sanken dicke Teile ein)
function snap(f){const mn=Math.min(...partsR(f).filter(p=>!p[3]).map(([a,b,r])=>Math.min(a[1],b[1])-r));return mapF(f,p=>[p[0],p[1]-mn,p[2]])}
// Hand- und Fußspitzen dürfen nicht durch den Boden: am Boden abknicken
function floorClamp(f){if(f.tail)f.tail=f.tail.map(p=>[p[0],Math.max(p[1],1.2),p[2]]);for(const[k,j,r,l]of[['fR','lR',3.6,LEN.ft],['fL','lL',3.6,LEN.ft],['hnR','aR',3.2,LEN.hd],['hnL','aL',3.2,LEN.hd]]){const b=f[j][2];if(f[k][1]>=r)continue;let d=sb(f[k],b);d[1]=Math.max(d[1],r-b[1]);d=nm(d);f[k]=ad(b,ml(d,l));if(f[k][1]<r){const h=[d[0],0,d[2]];f[k]=ad(b,ml(nm(v3.ln(h)<.1?[1,0,0]:h),l));f[k][1]=Math.max(f[k][1],r)}}return f}
function ik(L,t,l1,l2,hint){
  const a=L[0],d0=sb(t,a);let d=v3.ln(d0);const n=nm(d0);d=Math.max(Math.abs(l1-l2)+.5,Math.min(l1+l2-.02,d));
  const x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));
  // Pol: gebeugtes FK-Gelenk; ist das Glied fast gestreckt, anatomische Richtung (Knie nach vorn, Ellbogen nach hinten), sonst knickt es zufällig falsch ein
  const bent=1-dt(nm(sb(L[1],L[0])),nm(sb(L[2],L[1])));
  let pv=sb(L[1],a);pv=sb(pv,ml(n,dt(pv,n)));if(hint){const w=Math.max(0,Math.min(1,(v3.ln(pv)-1.5)/4))*Math.max(0,Math.min(1,(bent-.01)/.04));if(w<1){const h=ml(v3.cr(hint[0],n),hint[1]);pv=ad(ml(pv,w),ml(nm(sb(h,ml(n,dt(h,n)))),3*(1-w)))}}if(v3.ln(pv)<1e-3)pv=v3.cr(n,[0,0,1]);pv=nm(pv);
  return[a,ad(ad(a,ml(n,x)),ml(pv,h)),ad(a,ml(n,d))];
}
const EFF={hR:['aR',LEN.ua,LEN.fa],hL:['aL',LEN.ua,LEN.fa],fR:['lR',LEN.th,LEN.sh],fL:['lL',LEN.th,LEN.sh]};
function solve(q,pins,tg,pivot){
  let f=ends(fkR(q));
  if(q.py<0){
    // Höhe aus den Stützpunkten (fixierte Hände/Füße) statt nur aus dem tiefsten Punkt: Figur sitzt auf ihren Kontakten, schwebt nicht
    if(pins&&pins.length){const M={hR:f.aR[2],hL:f.aL[2],fR:f.lR[2],fL:f.lL[2]};let dy=0;let dv=[0,0,0];const hp=(pivot==='feet'||pivot==='feet3')&&pins.some(p=>p[0]==='f')?pins.filter(p=>p[0]==='f'):pins;for(const e of hp)dv=ad(dv,sb(tg[e],M[e]));dv=ml(dv,1/hp.length);if(!pivot||pivot==='feet'){dv[0]=0;dv[2]=0}f=mapF(f,p=>ad(p,dv));
      const mn=Math.min(...partsR(f).filter(p=>!p[3]&&!(p[4]&&pivot==='feet3')).map(([a,b,r])=>Math.min(a[1],b[1])-r));if(mn<0)f=mapF(f,p=>[p[0],p[1]-mn,p[2]])}
    else f=snap(f)}
  if(pins&&pins.length){for(const e of pins){const[k,l1,l2]=EFF[e];if(tg[e])f[k]=k[0]==='l'?hinge(ik(f[k],tg[e],l1,l2,[f.R[2],1]),f.R[2],-1,155):hinge(ik(f[k],tg[e],l1,l2,[f.C[2],-1]),f.C[2],1,150)}f=ends(f);
    // freie Arme gleiten auf dem Boden, statt den Körper anzuheben
    if(pivot==='feet3')for(const[k,e]of[['aR','hR'],['aL','hL']]){const L=f[k];if(pins.includes(e)||L[2][1]>=4&&L[1][1]>=4.6)continue;f[k]=ik([L[0],[L[1][0],L[1][1]+3*Math.max(0,4.6-L[1][1]),L[1][2]],L[2]],[L[2][0],Math.max(4,L[2][1]),L[2][2]],LEN.ua,LEN.fa)}
    f=ends(f);
    // Sicherung: nach der IK darf kein Körperteil im Boden stecken
    const mn=Math.min(...partsR(f).filter(p=>!p[3]&&!p[4]&&!(p[5]&&q.py>0)).map(([a,b,r])=>Math.min(a[1],b[1])-r));if(mn<0)f=mapF(f,p=>[p[0],p[1]-mn,p[2]])}
  return floorClamp(f);
}
// ---------- Übungen ----------
const B={aR:[0,8,0,8],aL:[0,8,0,8],lR:[0,4,0,4],lL:[0,4,0,4]};
const ALL='hR hL fR fL';
const QD={bp:78,aR:[78,6,78,6],aL:[78,6,78,6],lR:[78,6,-12,6],lL:[78,6,-12,6],pfR:80,pfL:80,pin:ALL};
const SUPK={bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:ALL};
const PR={bp:90,pfR:70,pfL:70,lR:[0,4,0,4],lL:[0,4,0,4],aR:[0,10,0,10],aL:[0,10,0,10]};
const SEATED={lR:[90,8,0,8],lL:[90,8,0,8],pin:'fR fL'};
const ANIM={
katzekuh:{k:[{...QD},{pfR:80,pfL:80,bp:48,aR:[48,6,48,6],aL:[48,6,48,6],lR:[48,6,-42,6],lL:[48,6,-42,6],pin:ALL,sf:45,nf:40,pr:4},{...QD},{pfR:80,pfL:80,bp:100,aR:[100,6,100,6],aL:[100,6,100,6],lR:[100,6,10,6],lL:[100,6,10,6],pin:ALL,sf:-30,nf:-30,hf:-12,pr:-3}],d:1.6,loop:1,pivot:'feet3'},
kinn:{k:[{nf:14,hf:-14},{nf:-18,hf:18}],d:1.2,foc:['nt',52]},
nackenseit:{k:[{},{ns:34,nt:4},{},{ns:-34,nt:-4}],d:2,loop:1},
kopfhalb:{k:[{nf:22,ns:30,nt:12},{nf:34,ns:0,nt:0},{nf:22,ns:-30,nt:-12}],d:2.2,slerp:1},
schulterkreis:{k:[{pr:5,sf:4},{sh:5},{pr:-5,sh:1,sf:-3},{sh:-2}],d:1.2,loop:1,cyc:1,foc:['sp3',62]},
armpendel:{k:[{bp:55,lR:[50,6,62,6],lL:[50,6,62,6],aL:[66,10,66,10],aR:[46,14,46,14],pin:'hL fR fL'},{bp:55,lR:[50,6,62,6],lL:[50,6,62,6],aL:[66,10,66,10],aR:[55,26,55,26],pin:'hL fR fL'},{bp:55,lR:[50,6,62,6],lL:[50,6,62,6],aL:[66,10,66,10],aR:[64,14,64,14],pin:'hL fR fL'},{bp:55,lR:[50,6,62,6],lL:[50,6,62,6],aL:[66,10,66,10],aR:[55,2,55,2],pin:'hL fR fL'}],d:.8,loop:1,cyc:1,slerp:1,p:'box',box:[['hL',40,32]]},
nadeloehr:{k:[{...QD},{pfR:80,pfL:80,bp:106,aR:[38,23,161,-34],aL:[62,7,151,-31],lR:[106,6,16,6],lL:[106,6,16,6],pin:'hL fR fL',sf:-6,st:26,nt:2,ns:-10,nf:6},{pfR:80,pfL:80,bp:124,aR:[102,-15,96,-23],aL:[59,-23,174,-21],lR:[124,6,34,6],lL:[124,6,34,6],pin:'hL fR fL',sf:-14,st:66,nt:5,ns:-34,nf:20}],d:2,p:'mat',slerp:1,pivot:'feet3',tempo:[1.1,1.8,1.2,.4]},
sitzdrehung:{k:[{...SEATED,aR:[38,34,140,-50],aL:[38,34,140,-50]},{...SEATED,st:42,nt:22,aR:[38,34,140,-50],aL:[38,34,140,-50]},{...SEATED,aR:[38,34,140,-50],aL:[38,34,140,-50]},{...SEATED,st:-42,nt:-22,aR:[38,34,140,-50],aL:[38,34,140,-50]}],d:2,loop:1,p:'stool'},
halbmond:{k:[{lR:[0,10,0,10],lL:[0,10,0,10],pin:'fR fL'},{lR:[0,10,0,10],lL:[0,10,0,10],pin:'fR fL',ss:28,ns:8,aR:[0,14,0,14],aL:[174,2,174,-18]},{lR:[0,10,0,10],lL:[0,10,0,10],pin:'fR fL'},{lR:[0,10,0,10],lL:[0,10,0,10],pin:'fR fL',ss:-28,ns:-8,aL:[0,14,0,14],aR:[174,2,174,-18]}],d:2.2,loop:1,slerp:1},
drehsitz:{k:[{bp:-90,lR:[55,1,-55,1],lL:[55,1,-55,1],aR:[0,80,0,80],aL:[0,80,0,80],pin:''},{bp:-90,aR:[0,80,0,80],aL:[0,80,0,80],ry:-72,st:70,nt:-25,lR:[62,17,-38,-11],lL:[62,-17,-38,11],pin:''},{bp:-90,lR:[55,1,-55,1],lL:[55,1,-55,1],aR:[0,80,0,80],aL:[0,80,0,80],pin:''},{bp:-90,aR:[0,80,0,80],aL:[0,80,0,80],ry:72,st:-70,nt:25,lR:[62,-17,-38,11],lL:[62,17,-38,-11],pin:''}],d:2.4,loop:1,p:'mat'},
hueftkreise:{k:[{lR:[26,10,-18,10],lL:[26,10,-18,10],aR:[-15,35,21,-19],aL:[-15,35,21,-19],pin:'fR fL',px:8,bp:-6},{lR:[26,10,-18,10],lL:[26,10,-18,10],aR:[-15,35,21,-19],aL:[-15,35,21,-19],pin:'fR fL',pz:8,rl:-6},{lR:[26,10,-18,10],lL:[26,10,-18,10],aR:[-15,35,21,-19],aL:[-15,35,21,-19],pin:'fR fL',px:-8,bp:6},{lR:[26,10,-18,10],lL:[26,10,-18,10],aR:[-15,35,21,-19],aL:[-15,35,21,-19],pin:'fR fL',pz:-8,rl:6}],d:1,loop:1,cyc:1},
kniebrust:{k:[{bp:-90,lR:[126,8,-6,8],lL:[126,8,-6,8],aR:[39,5,40,0],aL:[39,5,40,0]},{bp:-96,lR:[140,8,6,8],lL:[140,8,6,8],aR:[34,27,48,-23],aL:[34,27,48,-23]}],d:2,p:'mat',headRest:1},
huefte9090:{k:[{py:9,bp:-24,aR:[-40,20,-40,20],aL:[-40,20,-40,20],lR:[110,17,15,7],lL:[110,17,15,7],pin:ALL},{py:9,bp:-24,aR:[-40,20,-40,20],aL:[-40,20,-40,20],lR:[58,63,64,-29],lL:[62,-28,62,65],pin:ALL},{py:9,bp:-24,aR:[-40,20,-40,20],aL:[-40,20,-40,20],lR:[110,17,15,7],lL:[110,17,15,7],pin:ALL},{py:9,bp:-24,aR:[-40,20,-40,20],aL:[-40,20,-40,20],lR:[62,-28,62,65],lL:[58,63,64,-29],pin:ALL}],d:2.2,loop:1,p:'mat',tgt:{fR:[52,5.5,24],fL:[52,5.5,-24],hR:[-26,3.4,20],hL:[-26,3.4,-20]}},
schmetterling:{k:[{py:9,bp:16,lR:[102,58,154,-68],lL:[102,58,154,-68],aR:[20,2,59,-7],aL:[20,2,59,-7],pin:ALL},{py:9,bp:34,sf:6,lR:[121,58,111,-76],lL:[121,58,111,-76],aR:[30,24,75,-30],aL:[30,24,75,-30],pin:ALL}],d:1.8,p:'mat',tgt:{fR:[30,6,4.5],fL:[30,6,-4.5],hR:[34,12,10],hL:[34,12,-10]}},
wadenwand:{k:[{py:75.2,bp:10,aR:[70,18,120,-15],aL:[70,18,120,-15],lR:[47,0,11,0],lL:[-8,0,-23,0],pfR:8,pfL:8,pin:ALL},{py:71.2,px:8,bp:15,aR:[62,28,152,-25],aL:[62,28,152,-25],lR:[58,0,-1,0],lL:[-11,0,-23,0],pfR:8,pfL:8,pin:ALL}],d:2,p:'wallf',tgt:{fR:[25,5.3,8],fL:[-33,5.3,-8],hR:[56,121,14],hL:[56,121,-14]},palm:1},
gelenkkreisen:{k:[{...SEATED,lR:[90,8,50,8],pfR:30,to:0,aR:[60,14,80,14],aL:[60,14,80,14],pin:'fL'},{...SEATED,lR:[90,8,50,8],pfR:0,to:22,aR:[60,14,92,24],aL:[60,14,92,24],pin:'fL'},{...SEATED,lR:[90,8,50,8],pfR:-15,to:0,aR:[60,14,104,14],aL:[60,14,104,14],pin:'fL'},{...SEATED,lR:[90,8,50,8],pfR:0,to:-18,aR:[60,14,92,4],aL:[60,14,92,4],pin:'fL'}],d:.9,loop:1,cyc:1,p:'stool'},
bauchatmung:{k:[{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[0,44,49,-52],aL:[0,44,49,-52],pin:'fR fL'},{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[7,43,52,-51],aL:[7,43,52,-51],pin:'fR fL',bl:[4,0]}],d:3,p:'mat',tempo:[4,.3,6,.4]},
// Start: Arme gestreckt auf Schulterhöhe, Schulterblätter vorgeschoben (pr) -> neutral -> Brust zur Wand, Oberarme etwa 45° vom Rumpf
wandliegestuetz:{k:[{bp:6,pr:4,aR:[86,3,90,3],aL:[86,3,90,3],lR:[0,3,0,3],lL:[0,3,0,3],pfR:8,pfL:8,pin:ALL},{bp:7.4,aR:[76,8,98,-2],aL:[76,8,98,-2],lR:[0,3,0,3],lL:[0,3,0,3],pfR:8,pfL:8,pin:ALL},{bp:22.5,pr:-3,aR:[10,28,150,-34],aL:[10,28,150,-34],lR:[0,3,0,3],lL:[0,3,0,3],pfR:8,pfL:8,pin:ALL}],d:1.5,tempo:[.8,.6,1.4,.4],inv:1,p:'wallf',pivot:'feet3',palm:1},
iyt:{k:[{bp:60,lR:[75,6,40,6],lL:[75,6,40,6],pin:'fR fL',aR:[60,8,60,8],aL:[60,8,60,8]},{bp:60,lR:[75,6,40,6],lL:[75,6,40,6],pin:'fR fL',aR:[180,0,180,0],aL:[180,0,180,0]},{bp:60,lR:[75,6,40,6],lL:[75,6,40,6],pin:'fR fL',aR:[60,8,60,8],aL:[60,8,60,8]},{bp:60,lR:[75,6,40,6],lL:[75,6,40,6],pin:'fR fL',aR:[174,34,174,34],aL:[174,34,174,34]},{bp:60,lR:[75,6,40,6],lL:[75,6,40,6],pin:'fR fL',aR:[60,8,60,8],aL:[60,8,60,8]},{bp:60,lR:[75,6,40,6],lL:[75,6,40,6],pin:'fR fL',aR:[90,88,90,88],aL:[90,88,90,88]}],d:1.4,loop:1,slerp:1},
kobra:{k:[{pfR:70,pfL:70,lR:[0,4,0,4],lL:[0,4,0,4],py:9,bp:90,nf:-4,aR:[-35,2,101,19],aL:[-35,2,101,19],pin:'hR hL'},{pfR:70,pfL:70,lR:[0,4,0,4],lL:[0,4,0,4],py:9,bp:90,sf:-30,nf:-14,aR:[-26,13,91,6],aL:[-26,13,91,6],pin:'hR hL'}],d:1.8,p:'mat',tgt:{hR:[34,3.6,20],hL:[34,3.6,-20]}},
welpe:{k:[{...QD},{...QD,bp:128,sf:-24,nf:-6,lR:[128,6,38,6],lL:[128,6,38,6],aR:[178,12,178,12],aL:[178,12,178,12],pin:'fR fL'}],d:2,p:'mat',slerp:1,pivot:'feet3'},
einbeinbruecke:{k:[{bp:-90,lR:[55,6,-55,6],lL:[55,6,55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR',py:10},{bp:-118,lR:[25,6,-75,6],lL:[-2,6,-2,6],aR:[-32,14,-32,14],aL:[-32,14,-32,14],pin:'fR',py:35.8,nf:28}],d:1.8,p:'mat',arc:1,headRest:1},
goodmorning:{k:[{aR:[27,133,159,-70],aL:[27,133,159,-70],lR:[0,6,0,6],lL:[0,6,0,6],pin:'fR fL'},{bp:62,px:-12,lR:[78,5,64,5],lL:[78,5,64,5],aR:[27,133,159,-70],aL:[27,133,159,-70],pin:'fR fL'}],d:1.8,inv:1},
kbswing:{k:[{bp:65,px:-23,lR:[107,14,59,14],lL:[107,14,59,14],aR:[8,-11,8,-11],aL:[8,-11,8,-11],pin:'fR fL'},{bp:-2,lR:[0,14,0,14],lL:[0,14,0,14],aR:[88,-10,88,-10],aL:[88,-10,88,-10],pin:'fR fL'}],d:1,p:'kb',kba:1},
hipthrust:{k:[{py:42.6,bp:-90,lR:[0,10,-90,10],lL:[0,10,-90,10],aR:[15,27,15,0],aL:[15,27,15,0],pin:'fR fL'},{py:45,bp:-60,lR:[60,10,-30,10],lL:[60,10,-30,10],aR:[15,27,15,0],aL:[15,27,15,0],pin:'fR fL'}],d:1.6,inv:1,shPivot:1,headRest:1,p:['box','bar'],box:[['sh',30,110]]},
einarmrudern:{k:[{bp:70,px:-10,lR:[40,6,30,6],lL:[60,6,20,6],aR:[70,10,70,10],aL:[70,8,70,8],pin:'hR fR fL'},{bp:70,px:-10,lR:[40,6,30,6],lL:[60,6,20,6],aR:[70,10,70,10],aL:[-25,10,85,0],pin:'hR fR fL'}],d:1.5,p:['box','db1'],box:[['hR',40,32]]},
bulgarian:{k:[{lR:[20,6,10,6],lL:[-40,6,-90,6],pfL:70,aR:[0,10,0,10],aL:[0,10,0,10],pin:'fR fL'},{lR:[85,6,75,6],lL:[-10,6,-110,6],pfL:70,aR:[0,10,0,10],aL:[0,10,0,10],pin:'fR fL'}],d:1.6,inv:1,p:['box','db'],box:[['fL',36,40]]},
aussenrot:{k:[{aR:[0,5,90,-58],pin:'fR fL'},{aR:[0,5,90,55],pin:'fR fL'}],d:1.4,slerp:1,p:'cableside',cz:-70,ch:'R'},
ringrudern:{k:[{bp:-50,aR:[90,14,90,14],aL:[90,14,90,14],pin:'fR fL'},{bp:-20,aR:[-35,10,92,0],aL:[-35,10,92,0],pin:'fR fL'}],d:1.5,pivot:1,p:'rings',tether:130},
ringeinarm:{k:[{bp:-45,aR:[90,8,90,8],aL:[90,8,90,8],pin:'fR fL'},{bp:-20,aR:[-35,10,92,0],aL:[125,8,125,8],pin:'fR fL'}],d:1.5,pivot:1,p:'rings',tether:130,tetherHand:'R'},
ringfacepull:{k:[{bp:-35,aR:[100,12,100,12],aL:[100,12,100,12],pin:'fR fL'},{bp:-20,aR:[100,70,195,-20],aL:[100,70,195,-20],pin:'fR fL'}],d:1.5,pivot:1,p:'rings',tether:103},
ringy:{k:[{bp:-35,aR:[100,10,100,10],aL:[100,10,100,10],pin:'fR fL'},{bp:-20,aR:[165,35,165,35],aL:[165,35,165,35],pin:'fR fL'}],d:1.6,pivot:1,p:'rings',tether:103},
ringscap:{k:[{lR:[74,8,-20,8],lL:[74,8,-20,8],aR:[178,12,178,12],aL:[178,12,178,12],pin:'fR fL',py:52.1,sh:5},{lR:[74,8,-20,8],lL:[74,8,-20,8],aR:[178,12,178,12],aL:[178,12,178,12],pin:'fR fL',py:60.1,sh:-3}],d:1.4,p:'rings',rings:110},
ringrollout:{k:[{py:50,bp:8,pfR:88,pfL:88,lR:[0,6,0,6],lL:[0,6,0,6],aR:[40,8,40,8],aL:[40,8,40,8]},{py:50,bp:58,pfR:88,pfL:88,lR:[0,6,0,6],lL:[0,6,0,6],aR:[165,8,165,8],aL:[165,8,165,8]}],d:1.8,kneel:1,anchor:[8,150],p:'rings'},
nicken:{k:[{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL'},{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL',hf:20,nf:-8}],d:1.4,headRest:1,p:'mat',foc:['nt',56]},
kopfheben:{k:[{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL'},{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL',hf:18,nf:-9},{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL',hf:18,nf:-1}],d:1.6,p:'mat',foc:['nt',56]},
bauchkopf:{k:[{bp:90,pfR:70,pfL:70,lR:[0,4,0,4],lL:[0,4,0,4],aR:[0,10,0,10],aL:[0,10,0,10],nf:-8},{bp:90,pfR:70,pfL:70,lR:[0,4,0,4],lL:[0,4,0,4],aR:[0,10,0,10],aL:[0,10,0,10],nf:-22,hf:12}],d:1.6,p:'towel',foc:['nt',56]},
vfnacken:{k:[{...QD},{...QD,nf:42,hf:12}],d:1.6,p:'mat'},
isonacken:{k:[{nf:-4,hf:6,fh:1},{nf:-4,hf:6,fh:1,aR:[146,36,195,-78]},{nf:-4,hf:6,fh:1},{nf:-4,hf:6,fh:1,aR:[27,133,159,-70],aL:[27,133,159,-70]},{nf:-4,hf:6,fh:1},{nf:-4,hf:6,fh:1,aR:[118,6,247,-4]},{nf:-4,hf:6,fh:1},{nf:-4,hf:6,fh:1,aL:[118,6,247,-4]}],d:1.6,loop:1,tempo:[1.2,2.5,1.2,.3]},
atem360:{k:[{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[-13,66,52,-59],aL:[-13,66,52,-59],pin:'fR fL'},{bp:-90,lR:[55,6,-55,6],lL:[55,6,-55,6],aR:[-20,72,49,-48],aL:[-20,72,49,-48],pin:'fR fL',bl:[1.5,4]}],d:2.8,p:'mat',tempo:[4,.3,6,.4]},
buch:{k:[{sf:18,nf:7,hf:-25,pr:3,aR:[6,8,6,8],aL:[6,8,6,8]},{}],d:2.4,p:'book'},
buchoffen:{k:[
 {py:18,wy:90,rl:-90,lR:[90,0,0,0],lL:[90,0,0,0],aR:[90,2,90,2],aL:[90,2,90,2],nf:10,pin:ALL},
 {py:18,wy:90,rl:-90,lR:[90,0,0,0],lL:[90,0,0,0],st:-30,nt:-25,aR:[95,80,95,80],aL:[90,2,90,2],pin:ALL.replace('hR ','')},
 {py:18,wy:90,rl:-90,lR:[90,0,0,0],lL:[90,0,0,0],st:-60,nt:-50,aR:[105,140,105,140],aL:[90,2,90,2],pin:ALL.replace('hR ','')}],d:1.8},
besen:{k:[{aR:[25,32,25,32],aL:[25,32,25,32]},{aR:[180,28,180,28],aL:[180,28,180,28]},{aR:[190,30,190,30],aL:[190,30,190,30]}],d:1.6,p:'stick',grip:1},
wandengel:{k:[{bp:-.5,sf:2,nf:-2,hf:2,aR:[-60,85,182,0],aL:[-60,85,182,0]},{bp:-.5,sf:2,nf:-2,hf:2,aR:[5,155,170,30],aL:[5,155,170,30]}],d:2,p:'wall',wallTouch:1,wallArms:1},
birddog:{k:[{...QD},{...QD,aR:[168,6,168,6],lL:[-12,4,-12,4],pin:'hL fR'},{...QD},{...QD,aL:[168,6,168,6],lR:[-12,4,-12,4],pin:'hR fL'}],d:1.5,loop:1},
bruecke:{k:[{...SUPK,py:10,pin:'fR fL'},{...SUPK,py:35.8,nf:28,bp:-118,lR:[25,6,-75,6],lL:[25,6,-75,6],aR:[-32,14,-32,14],aL:[-32,14,-32,14],pin:'fR fL'}],d:1.8,p:'mat',arc:1,headRest:1},
deadbug:{k:[
 {bp:-90,sf:2,aR:[90,10,90,10],aL:[90,10,90,10],lR:[90,8,0,8],lL:[90,8,0,8]},
 {bp:-90,sf:2,aR:[172,10,172,10],aL:[90,10,90,10],lR:[90,8,0,8],lL:[14,8,14,8]},
 {bp:-90,sf:2,aR:[90,10,90,10],aL:[90,10,90,10],lR:[90,8,0,8],lL:[90,8,0,8]},
 {bp:-90,sf:2,aR:[90,10,90,10],aL:[172,10,172,10],lR:[14,8,14,8],lL:[90,8,0,8]}],d:1.4,loop:1,p:'mat'},
seitstuetz:{k:[{wy:90,py:12.6,rl:55,pfR:80,pfL:80,aR:[0,56,100,10],aL:[0,10,0,10],lR:[0,-35,-90,1],lL:[0,32,-94,-6],pin:'hR'},{wy:90,py:24.4,rl:68,pfR:80,pfL:80,aR:[0,69,100,10],aL:[0,90,0,90],lR:[0,-6,-90,1],lL:[0,3,-90,-3],pin:'hR'}],d:1.8,p:'mat',tgt:{hR:[55.5,4.3,-24.2]}},
ytw:{k:[
 {...PR,aR:[187,35,187,35],aL:[187,35,187,35],nf:-8},
 {...PR,aR:[-12,88,-12,88],aL:[-12,88,-12,88],nf:-8},
 {...PR,aR:[-25,55,150,55],aL:[-25,55,150,55],nf:-8}],d:1.5,p:'mat',slerp:1},
schwimmer:{k:[
 {...PR,nf:-8,aR:[187,15,187,15],aL:[180,15,180,15],lR:[-2,6,-2,6],lL:[-8,6,-8,6]},
 {...PR,nf:-8,aR:[180,15,180,15],aL:[187,15,187,15],lR:[-8,6,-8,6],lL:[-2,6,-2,6]}],d:.45,cyc:1,p:'mat'},
handtuch:{k:[{bp:-20,aR:[60,6,60,6],aL:[60,6,60,6],lR:[0,4,0,4],lL:[0,4,0,4],pin:'fR fL'},{bp:-8,aR:[-35,10,92,0],aL:[-35,10,92,0],pin:'fR fL'}],d:1.6,pivot:1,p:'door',tether:45},
flaschen:{k:[{bp:52,lR:[80,6,48,6],lL:[80,6,48,6],aR:[52,6,52,6],aL:[52,6,52,6],pin:'fR fL'},{bp:52,lR:[80,6,48,6],lL:[80,6,48,6],aR:[-20,12,52,6],aL:[-20,12,52,6],pin:'fR fL'}],d:1.4,p:'bottles'},
rucksack:{k:[{aR:[15,14,150,-25],aL:[15,14,150,-25],pin:'fR fL'},{bp:62,px:-21,lR:[80,6,45,6],lL:[80,6,45,6],aR:[15,14,150,-25],aL:[15,14,150,-25],pin:'fR fL'}],d:1.8,inv:1,p:'backpack'},
wandsitz:{k:[{bp:-1,sf:2,nf:4,hf:-4,lR:[90,8,0,8],lL:[90,8,0,8],aR:[0,12,0,12],aL:[0,12,0,12],pin:'fR fL'},{bp:-1,sf:2,nf:4,hf:-4,lR:[90,8,0,8],lL:[90,8,0,8],aR:[0,12,0,12],aL:[0,12,0,12],pin:'fR fL'}],d:2.4,p:'wall',wallTouch:1},
kind:{k:[{pfR:88,pfL:88,py:18.5,bp:62,sf:42,nf:10,lR:[133,10,-28,10],lL:[133,10,-28,10],pin:'fR fL',aR:[183,8,183,8],aL:[183,8,183,8]},{pfR:88,pfL:88,py:18.5,bp:62,sf:42,nf:10,lR:[133,10,-28,10],lL:[133,10,-28,10],pin:'fR fL',ss:-24,aR:[182,-14,182,-14],aL:[176,34,176,34]},{pfR:88,pfL:88,py:18.5,bp:62,sf:42,nf:10,lR:[133,10,-28,10],lL:[133,10,-28,10],pin:'fR fL',aR:[183,8,183,8],aL:[183,8,183,8]},{pfR:88,pfL:88,py:18.5,bp:62,sf:42,nf:10,lR:[133,10,-28,10],lL:[133,10,-28,10],pin:'fR fL',ss:24,aL:[182,-14,182,-14],aR:[176,34,176,34]}],d:1.8,loop:1,p:'mat',slerp:1},
hueftbeuger:{k:[{pfL:85,py:49.9,lR:[80,6,0,6],lL:[-20,4,-80,4],aR:[0,10,0,10],aL:[0,10,0,10],pin:'fR'},{pfL:85,px:8,py:45.9,bp:-3,sf:4,lR:[80,6,-10,6],lL:[-35,4,-83,4],aR:[0,10,0,10],aL:[0,10,0,10],pin:'fR'}],d:2,p:'pillow'},
brustdehn:{k:[{lR:[18,6,8,6],lL:[-8,4,-8,4],pfL:10,aR:[0,88,180,2],aL:[0,88,180,2],pin:'hR hL fR fL'},{px:8,bp:4,lR:[22,6,8,6],lL:[-16,4,-24,4],pfL:10,aR:[0,88,180,2],aL:[0,88,180,2],pin:'hR hL fR fL'}],d:2,p:'frame',frameArms:1,pivot:'feet'},
latzug:{k:[{lR:[90,8,0,8],lL:[90,8,0,8],pin:'fR fL',aR:[184,24,180,18],aL:[184,24,180,18]},{lR:[75,8,-15,8],lL:[75,8,-15,8],pin:'fR fL',bp:-15,aR:[20,30,170,0],aL:[20,30,170,0]}],d:1.5,p:'lat',grip:64},
kabelrudern:{k:[{py:36,bp:6,lR:[90,8,70,8],lL:[90,8,70,8],aR:[90,8,90,8],aL:[90,8,90,8],pin:'fR fL'},{py:36,bp:-2,lR:[90,8,70,8],lL:[90,8,70,8],aR:[-20,8,92,0],aL:[-20,8,92,0],pin:'fR fL'}],d:1.5,p:'row'},
facepull:{k:[{aR:[115,8,115,8],aL:[115,8,115,8],pin:'fR fL'},{aR:[100,70,195,-20],aL:[100,70,195,-20],pin:'fR fL'}],d:1.5,p:'cable'},
reversefly:{k:[{bp:22,lR:[112,8,22,8],lL:[112,8,22,8],aR:[104,6,124,6],aL:[104,6,124,6]},{bp:22,lR:[112,8,22,8],lL:[112,8,22,8],aR:[108,88,108,76],aL:[108,88,108,76]}],d:1.6,p:'pad'},
hyper:{k:[{py:84,bp:150,lR:[105,6,105,6],lL:[105,6,105,6],aR:[40,-10,160,-45],aL:[40,-10,160,-45],nf:10,pin:'fR fL'},{py:84,bp:40,lR:[0,6,0,6],lL:[0,6,0,6],aR:[40,-10,160,-45],aL:[40,-10,160,-45],pin:'fR fL'}],d:1.8,p:'bench'},
rdl:{k:[{aR:[16,0,22,0],aL:[16,0,22,0],pin:'fR fL'},{bp:72,px:-24,lR:[95,5,90,5],lL:[95,5,90,5],aR:[48,6,48,6],aL:[48,6,48,6],pin:'fR fL'}],d:1.8,inv:1,p:'db',dbx:'lat'},
pallof:{k:[{lR:[8,10,0,10],lL:[8,10,0,10],aR:[10,12,160,-28],aL:[10,12,160,-28],pin:'fR fL'},{lR:[8,10,0,10],lL:[8,10,0,10],aR:[90,-4,90,-4],aL:[90,-4,90,-4],pin:'fR fL'}],d:1.5,p:'cableside'},
suitcase:{k:[{lR:[25,2,8,2],lL:[-20,2,-38,2],aR:[-15,8,-5,8],aL:[0,8,0,8]},{lR:[-20,2,-38,2],lL:[25,2,8,2],aR:[18,8,28,8],aL:[0,8,0,8]}],d:.6,cyc:1,loop:1,gait:1,p:'db1'},
kbdeadlift:{k:[{lR:[0,8,0,8],lL:[0,8,0,8],aR:[8,-9,8,-9],aL:[8,-9,8,-9],pin:'fR fL'},{bp:70,px:-32,lR:[126,8,70,8],lL:[126,8,70,8],aR:[66,-9,66,-9],aL:[66,-9,66,-9],nf:-14,pin:'fR fL'}],d:1.8,inv:1,p:'kb',kba:1},
kbhalo:{k:[{nf:3,fh:1,aR:[44,17,179,-39],aL:[44,17,179,-39]},{nf:3,fh:1,aR:[53,52,186,-45],aL:[77,-7,221,-44]},{nf:3,fh:1,aR:[67,79,203,-47],aL:[124,-22,275,-39]},{nf:8,fh:1,aR:[160,36,295,-30],aL:[168,-14,316,-34]},{nf:8,fh:1,aR:[185,17,321,-39],aL:[185,17,321,-39]},{nf:8,fh:1,aR:[168,-14,316,-34],aL:[160,36,295,-30]},{nf:3,fh:1,aR:[124,-22,275,-39],aL:[67,79,203,-47]},{nf:3,fh:1,aR:[77,-7,221,-44],aL:[53,52,186,-45]}],d:.55,loop:1,cyc:1,slerp:1,p:'kbhalo'},
kbgorilla:{k:[{bp:70,px:-32,lR:[128,24,74,18],lL:[128,24,74,18],nf:-20,aR:[70,-2,70,-2],aL:[70,-2,70,-2],pin:ALL},{bp:70,px:-32,lR:[128,24,74,18],lL:[128,24,74,18],nf:-20,aR:[-25,10,85,0],aL:[70,-2,70,-2],st:-8,pin:'hL fR fL'},{bp:70,px:-32,lR:[128,24,74,18],lL:[128,24,74,18],nf:-20,aR:[70,-2,70,-2],aL:[70,-2,70,-2],pin:ALL},{bp:70,px:-32,lR:[128,24,74,18],lL:[128,24,74,18],nf:-20,aR:[70,-2,70,-2],aL:[-25,10,85,0],st:8,pin:'hR fR fL'}],d:1.1,loop:1,p:'kbs',pivot:'feet'},
kbpress:{k:[{pfL:85,py:49.9,lR:[80,6,0,6],lL:[-20,4,-80,4],pin:'fR',aR:[-15,35,21,-19],aL:[17,19,167,-28]},{pfL:85,py:49.9,lR:[80,6,0,6],lL:[-20,4,-80,4],pin:'fR',aR:[-15,35,21,-19],aL:[174,4,174,4]}],d:1.6,p:['pillow','kbL']},
kbsldl:{k:[{aR:[10,30,10,30],aL:[0,6,0,6],lR:[4,4,0,4],lL:[0,4,0,4],pin:'fR'},{bp:75,lR:[78,4,62,4],lL:[-15,4,-15,4],aR:[75,30,75,30],aL:[75,6,75,6],nf:-24,pin:'fR'}],d:2,inv:1,pivot:'feet',p:'kbL'},
kbmarsch:{k:[{aR:[17,19,167,-28],aL:[6,26,6,26],pin:'fR fL'},{aR:[17,19,167,-28],aL:[6,26,6,26],lL:[90,4,0,4],pin:'fR'},{aR:[17,19,167,-28],aL:[6,26,6,26],lR:[90,4,0,4],pin:'fL'},{aR:[17,19,167,-28],aL:[6,26,6,26],pin:'fR fL'}],d:.7,loop:1,cyc:1,p:'kbR'},
muschel:{k:[{py:18,wy:90,rl:-90,lR:[45,0,-45,0],lL:[45,0,-45,0],aR:[10,30,60,-20],aL:[90,2,90,2],nf:6,pin:'fR fL'},{py:18,wy:90,rl:-90,lR:[35,29,-35,-31],lL:[45,0,-45,0],aR:[10,30,60,-20],aL:[90,2,90,2],nf:6,pin:'fR fL'}],d:1.6,p:'mat'},
seitbein:{k:[{py:18,wy:90,rl:-90,lL:[30,0,-40,0],aR:[10,30,60,-20],aL:[90,2,90,2],nf:6,pin:'',lR:[-8,2,-8,2]},{py:18,wy:90,rl:-90,lL:[30,0,-40,0],aR:[10,30,60,-20],aL:[90,2,90,2],nf:6,pin:'',lR:[-8,32,-8,32]}],d:1.6,p:'mat'},
stepdown:{k:[{lR:[0,4,0,4],lL:[8,4,6,4],pfL:-10,aR:[-15,35,21,-19],aL:[-15,35,21,-19],pin:'fR'},{bp:18,lR:[58,4,-12,4],lL:[30,4,30,4],pfL:-15,aR:[-15,35,21,-19],aL:[-15,35,21,-19],pin:'fR'}],d:2,p:'box',box:[['fR',32,30]],tgt:{fR:[0,20,9]}},
wadenheben:{k:[{bp:4,lR:[4,4,4,4],lL:[4,4,4,4],aR:[39,25,119,-22],aL:[39,25,119,-22],pin:'hR hL'},{bp:4,lR:[4,4,4,4],lL:[4,4,4,4],pfR:36,pfL:36,px:2,aR:[39,25,119,-22],aL:[39,25,119,-22],pin:'hR hL'}],d:1.4,p:'wallf',palm:1,tgt:{hR:[40,124,14],hL:[40,124,-14]}},
kurzerfuss:{k:[{lR:[90,8,0,8],lL:[90,8,0,8],pin:'fR fL',aR:[30,10,80,-30],aL:[30,10,80,-30]},{lR:[90,8,0,8],lL:[90,8,0,8],pin:'fR fL',aR:[30,10,80,-30],aL:[30,10,80,-30],ar:3}],d:1.5,p:'stool',foc:['fR',30],sole:1},
einbeinstand:{k:[{aR:[6,30,6,30],aL:[6,30,6,30],pin:'fR fL'},{aR:[6,34,6,34],aL:[6,26,6,26],lL:[40,4,-30,4],px:1,pin:'fR'},{aR:[6,30,6,30],aL:[6,30,6,30],pin:'fR fL'},{aR:[6,26,6,26],aL:[6,34,6,34],lR:[40,4,-30,4],px:-1,pin:'fL'}],d:1.4,loop:1},
fersenfall:{k:[{aR:[-3,23,59,-1],aL:[2,10,2,10],pin:'hR'},{aR:[-3,23,59,-1],aL:[2,10,2,10],pin:'hR',pfR:36,pfL:36}],d:.6,tempo:[.7,.4,.18,.9],p:'box',box:[['hR',12,40]],tgt:{hR:[20,97,22]}},
wandslide:{k:[{bp:2,lR:[2,4,2,4],lL:[2,4,2,4],aR:[92,7,183,1],aL:[92,7,183,1],pin:'fR fL'},{bp:7,pr:3,sh:1,lR:[7,4,7,4],lL:[7,4,7,4],aR:[147,6,187,18],aL:[147,6,187,18],pin:'fR fL'}],d:1.8,p:'wallf',pivot:'feet3'},
beckenkipp:{k:[{bp:-70,sf:-30,nf:10,lR:[75,6,-35,6],lL:[75,6,-35,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL'},{bp:-97,sf:12,nf:-5,lR:[48,6,-62,6],lL:[48,6,-62,6],aR:[4,14,4,14],aL:[4,14,4,14],pin:'fR fL'}],d:1.6,p:'mat',headRest:1},
goblet:{k:[{to:25,lR:[0,10,0,10],lL:[0,10,0,10],aR:[0,20,150,-30],aL:[0,20,150,-30],pin:'fR fL'},{to:25,bp:38,lR:[120,44,6,20],lL:[120,44,6,20],aR:[0,20,150,-30],aL:[0,20,150,-30],pin:'fR fL'}],d:1.8,inv:1,pivot:1,p:'kb'},
beinpresse:{k:[{py:36,bp:-45,lR:[100,8,0,8],lL:[100,8,0,8],aR:[10,22,40,10],aL:[10,22,40,10]},{py:36,bp:-45,lR:[74,8,58,8],lL:[74,8,58,8],aR:[10,22,40,10],aL:[10,22,40,10]}],d:1.6,p:'sled',rail:1},
plankball:{pivot:1,k:[{bp:82,pfR:10,pfL:10,aR:[84,2,175,4],aL:[84,2,175,4],lR:[0,4,0,4],lL:[0,4,0,4],pin:ALL},{bp:82,pfR:10,pfL:10,aR:[84,2,175,4],aL:[84,2,175,4],lR:[0,4,0,4],lL:[0,4,0,4],pin:ALL,nf:-4}],d:2.2,p:'mat'}
};
// ---------- Cardio ----------
// Schrittfolgen mit fester Beckenhöhe (py) und Fußzielen je Keyframe (t, Knöchel [x, y, z]); y 5,2 = Fuß steht am Boden
Object.assign(ANIM,(()=>{
const G=5.2,FF={pin:'fR fL'},st=(z=10)=>({fR:[0,G,z],fL:[0,G,-z]});
const mir=k=>{const o={...k};for(const[a,b]of[['aR','aL'],['lR','lL'],['pfR','pfL']]){delete o[a];delete o[b];if(k[a]!==undefined)o[b]=k[a];if(k[b]!==undefined)o[a]=k[b]}
  for(const x of['pz','st','ss','nt','ns','rl'])if(k[x])o[x]=-k[x];const m=p=>[p[0],p[1],-p[2]];o.t={fR:m(k.t.fL),fL:m(k.t.fR)};return o};
const swF=[24,8,112,-6],swB=[-38,8,48,2],curl=[-42,12,60,-2],reach=[84,6,86,2],up=[0,150,0,168],dn=[0,10,2,10];
const both=a=>({aR:a,aL:a});
const o={};
{const a={...FF,py:82.9,...both([-6,8,60,0]),t:st()},b={...FF,py:83,pz:2,aR:swF,aL:swB,t:{fR:[0,G,10],fL:[34,45,-9]}};o.marsch={k:[a,b,a,mir(b)],d:.3}}
{const a={...FF,py:82,...both(dn),t:st()},m={...FF,py:82.4,pz:2,...both([0,85,0,90]),t:{fR:[0,G,10],fL:[14,18,-10]}},h={...FF,py:82,...both(up),t:st()};o.auslaufen={k:[a,m,h,mir(m)],d:1.1}}
{const a={...FF,py:80,pz:-17,...both(curl),pr:-3,t:{fR:[0,G,-10],fL:[0,G,-25]}},b={...FF,py:73,bp:6,...both(reach),pr:2,t:{fR:[0,G,25],fL:[0,G,-25]}};o.sidestep={k:[a,b,mir(a),b],d:.5}}
{const a={...FF,py:81.5,...both(dn),t:st(9)},b={...FF,py:77,pz:9,...both(up),t:{fR:[0,G,34],fL:[0,G,-9]}};o.stepjack={k:[a,b,a,mir(b)],d:.45}}
{const gd=[22,10,150,-22],a={...FF,py:78,bp:4,aR:gd,aL:gd,t:st(14)},b={...a,st:16,aR:[88,-10,90,-13],aL:gd,pr:2};o.boxen={k:[a,b,a,mir(b)],d:.24}}
{const a={...FF,py:79,...both(reach),t:st(15)},b={...FF,py:80,pz:8,...both(curl),pr:-3,lL:[0,4,-105,4],pfL:35,t:{fR:[0,G,15],fL:[-37,49,-12]}};o.fersenkick={k:[a,b,a,mir(b)],d:.36}}
{const H={hR:[60,127,15],hL:[60,127,-15]},A={...both([86,3,90,3]),pin:ALL,bp:22,px:-9,py:77.5,pr:2,pfR:20,pfL:20},F=[-40,8,10],a={...A,t:{fR:F,fL:[-40,8,-10]}},b={...A,pfL:10,t:{fR:F,fL:[14,34,-9]}};o.wandberg={k:[a,b,a,mir(b)],d:.36,p:'wallf',palm:1,tgt:H}}
{const a={...FF,py:78,px:-6,bp:8,...both([158,12,162,8]),pfL:32,t:{fR:[0,G,10],fL:[-36,12,-10]}},b={...FF,py:82,bp:-2,sf:14,...both([-12,14,62,-6]),t:{fR:[0,G,10],fL:[34,48,-9]}},c={...FF,py:82,...both([70,10,110,0]),t:st()};o.kniezug={k:[a,b,c,mir(a),mir(b),c],d:.4}}
{const a={...FF,to:18,px:-18,py:60,bp:36,nf:-14,...both([38,8,42,6]),lR:[90,18,-10,8],lL:[90,18,-10,8],t:st(18)},b={...FF,to:18,py:81,...both([172,10,174,8]),t:st(18)};o.squatreach={k:[a,b],d:.85}}
{const a={...FF,py:70,px:-6,pz:20,bp:26,nf:-10,aL:[58,-12,70,-26],aR:[-40,16,10,10],pfL:34,t:{fR:[0,G,26],fL:[-30,10,36]}},b={...FF,py:75,px:-2,bp:12,...both([10,14,50,0]),t:{fR:[0,G,26],fL:[0,G,-26]}};o.skater={k:[a,b,mir(a),b],d:.5}}
{const T=25.2,a={...FF,py:88,px:-10,bp:10,aR:swB,aL:swF,pfL:14,t:{fR:[0,T,10],fL:[-32,7,-10]}},b={...FF,py:101.5,...both([-6,8,60,0]),t:{fR:[0,T,10],fL:[0,T,-10]}};o.stufensteigen={k:[a,b,mir(a),b],d:.55,p:'box',box:[['fR',34,56,0]]}}
{const a={...FF,py:78,pz:2,bp:4,aR:swF,aL:swB,pfL:25,t:{fR:[0,G,8],fL:[-16,32,-9]}},b={...FF,py:85,bp:4,...both([-8,8,78,-2]),pfR:30,pfL:20,t:{fR:[-6,14,8],fL:[4,13,-8]}},c={...b,pfR:20,pfL:30,t:{fR:[4,13,8],fL:[-6,14,-8]}};o.joggen={k:[a,b,mir(a),c],d:.17}}
{const a={...FF,py:79,...both(dn),t:st(8)},b={...FF,py:87,...both([0,85,0,92]),pfR:30,pfL:30,t:{fR:[0,13,21],fL:[0,13,-21]}},c={...FF,py:74,...both(up),t:st(32)};o.hampelmann={k:[a,b,c,b],d:.22}}
for(const k in o)Object.assign(o[k],{loop:1,cyc:1});
return o})());
// ---------- Yoga ----------
// Haltungen des Sonnengrußes (Y) mit Hand- und Fußzielen (t); die zweite Hälfte ist gespiegelt
const mirY=k=>{const m=p=>[p[0],p[1],-p[2]];return{...k,aR:k.aL,aL:k.aR,lR:k.lL,lL:k.lR,faR:k.faL||0,faL:k.faR||0,t:{fR:m(k.t.fL),fL:m(k.t.fR),hR:m(k.t.hL),hL:m(k.t.hR)}}};
const Y={
 berg:{py:83,aR:[2,12,4,10],aL:[2,12,4,10],fo:1,lR:[4,2,-4,1],lL:[4,2,-4,1],pin:'fR fL',t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}},
 hoch:{py:83,aR:[172,12,174,8],aL:[172,12,174,8],fo:1,lR:[4,2,-4,1],lL:[4,2,-4,1],pin:'fR fL',t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}},
 beuge:{py:76,px:-13,bp:100,sf:32,nf:16,fo:1,lR:[132,4,87,-2],lL:[132,4,87,-2],aR:[96,17,146,-6],aL:[96,17,146,-6],pin:ALL,t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}},
 halb:{py:39.8,px:-22,bp:74,nf:-16,faR:180,fo:1,lR:[40,9,-13,-6],lL:[162,7,46,-5],aR:[50,13,82,-3],aL:[50,13,82,-3],pin:ALL,t:{fR:[-82,5.2,10],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}},
 hund:{py:76.5,px:-55,bp:134,sf:-8,nf:6,fo:1,lR:[125,3,101,0],lL:[125,3,101,0],aR:[163,13,176,-2],aL:[163,13,176,-2],pin:ALL,t:{fR:[-82,5.2,10],fL:[-82,5.2,-10],hR:[21,3.6,17],hL:[21,3.6,-17]}},
 vier:{py:46.2,px:-41,bp:80,nf:-4,faR:180,faL:180,fo:1,lR:[75,10,-7,-6],lL:[75,10,-7,-6],aR:[82,11,103,-1],aL:[82,11,103,-1],pin:ALL,t:{fR:[-82,5.2,10],fL:[-82,5.2,-10],hR:[21,3.6,17],hL:[21,3.6,-17]}},
 kind:{py:22,px:-79,bp:62,sf:34,nf:2,faR:180,faL:180,fo:1,lR:[124,11,-31,-7],lL:[124,11,-31,-7],aR:[160,8,162,3],aL:[160,8,162,3],pin:ALL,t:{fR:[-82,5.2,10],fL:[-82,5.2,-10],hR:[21,3.6,17],hL:[21,3.6,-17]}}};Y.halbL=mirY(Y.halb);
const halfY=(a,b)=>['berg','hoch','beuge',a,'hund','vier','kind','vier','hund',b,'beuge','hoch'].map(n=>Y[n]);
Object.assign(ANIM,{
sonne:{k:[...halfY('halb','halbL'),...halfY('halbL','halb')],loop:1,flow:1,slerp:1,p:'mat',mat:[-106,40,34]},
hund:{k:[Y.vier,Y.hund],p:'mat',mat:[-106,40,34]},
vorbeuge:{k:[Y.berg,Y.beuge]},
berg:{k:[{py:82.4,sf:16,nf:8,hf:-18,pr:3,aR:[8,8,10,8],aL:[8,8,10,8],fo:1,lR:[8,2,-8,0],lL:[8,2,-8,0],pin:'fR fL',t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}},{py:83,aR:[2,16,4,14],aL:[2,16,4,14],fo:1,lR:[4,2,-4,1],lL:[4,2,-4,1],pin:'fR fL',t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}}]},
stuhlhalt:{k:[{py:83,aR:[4,8,6,8],aL:[4,8,6,8],fo:1,lR:[4,2,-4,1],lL:[4,2,-4,1],pin:'fR fL',t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}},{py:62,px:-22,bp:34,nf:-14,aR:[168,10,172,6],aL:[168,10,172,6],fo:1,lR:[93,5,16,-3],lL:[93,5,16,-3],pin:'fR fL',t:{fR:[0,5.2,9],fL:[0,5.2,-9],hR:[21,3.6,17],hL:[21,3.6,-17]}}]},
hundwand:{k:[{py:81,px:2,bp:28,nf:-6,lR:[22,2,9,0],lL:[22,2,9,0],aR:[95,5,101,1],aL:[95,5,101,1],pin:ALL},{py:79.5,px:-28,bp:74,sf:-8,nf:0,lR:[98,3,70,-1],lL:[98,3,70,-1],aR:[166,5,170,2],aL:[166,5,170,2],pin:ALL}],p:'wallf',palm:1,tgt:{hR:[77,108,15],hL:[77,108,-15],fR:[-14,5.2,9],fL:[-14,5.2,-9]}},
krieger:{k:[{wy:-90,py:66,px:-9,aR:[0,12,0,10],aL:[0,12,0,10],lL:[0,51,0,21],lR:[23,33,-23,31],pin:'fR fL',tL:88,tR:-8},{wy:-90,py:60,px:4,aR:[0,89,0,90],aL:[0,89,0,90],nt:-62,lL:[0,65,0,-7],lR:[11,45,-11,44],pin:'fR fL',tL:88,tR:-8}],tgt:{fL:[43,5.2,0],fR:[-58,5.2,0]}},
flanke:{k:[{wy:-90,py:60,px:4,aR:[0,89,0,90],aL:[0,89,0,90],nt:-40,lL:[0,65,0,-7],lR:[11,45,-11,44],pin:'fR fL',tL:88,tR:-8},{wy:-90,py:58,px:2,rl:-24,ss:-34,ns:10,aL:[10,41,65,-9],aR:[176,4,178,2],lL:[180,83,0,18],lR:[9,20,-9,19],pin:'fR fL',tL:88,tR:-8}],tgt:{fL:[43,5.2,0],fR:[-58,5.2,0]},slerp:1},
baum:{k:[{py:83,pz:-3,lR:[3,-2,-4,-2],lL:[4,2,-4,0],aR:[21,27,129,-60],aL:[21,27,129,-60],pin:'fR fL',t:{fR:[0,5.2,1.5],fL:[0,5.2,-12]}},{py:83,pz:-6,rl:0,dnL:1,lR:[4,0,-4,0],lL:[19,36,-23,-54],aR:[21,27,129,-60],aL:[21,27,129,-60],pin:'fR fL',t:{fR:[0,5.2,1.5],fL:[2,32,-6.5]}}]},
sitz:{k:[{py:15,bp:-2,lR:[89,31,-42,-68],lL:[91,33,-5,-72],sf:3,aR:[34,17,39,15],aL:[34,19,39,17],pin:'fR fL'},{py:15,bp:-2,lR:[89,31,-42,-68],lL:[91,33,-5,-72],sf:-1,bl:[3,2],aR:[32,17,37,15],aL:[32,19,37,16],pin:'fR fL'}],p:['mat','kissen'],tgt:{fR:[25,5,-7],fL:[33,5,7]},d:3,tempo:[4,.3,6,.4]},
savasana:{k:[{bp:-90,lR:[0,11,0,11],lL:[0,11,0,11],to:20,aR:[0,30,2,28],aL:[0,30,2,28]},{bp:-90,lR:[0,11,0,11],lL:[0,11,0,11],to:20,aR:[0,30,2,28],aL:[0,30,2,28],bl:[3,1]}],p:'mat',headRest:1,d:3,tempo:[4,.3,6,.4]},
});
// Seite, die die Keyframes zeigen; die andere Seite entsteht durch Spiegeln. [gezeigte Seite, Beschriftung (# = link/recht), Keyframes nur dieser Seite]
const SIDE={
krieger:['L','#es Bein vorn'],flanke:['L','#es Bein vorn'],baum:['R','#es Standbein'],
birddog:['R','#er Arm',2],deadbug:['R','#er Arm',2],kbgorilla:['R','#er Arm',2],kind:['L','nach #s',2],einbeinstand:['R','#es Standbein',2],
einbeinbruecke:['R','#es Standbein'],ringeinarm:['R','#er Arm'],buchoffen:['R','#er Arm'],seitstuetz:['R','#er Arm stützt'],hueftbeuger:['L','#es Knie am Boden'],
pallof:['R','Kabel #s'],suitcase:['L','Gewicht #s'],einarmrudern:['L','#er Arm'],bulgarian:['R','#es Bein vorn'],aussenrot:['R','#er Arm'],
armpendel:['R','#er Arm'],nadeloehr:['R','#er Arm'],wadenwand:['L','#es Bein hinten'],gelenkkreisen:['R','#es Bein'],
kbpress:['L','#er Arm'],kbsldl:['R','#es Standbein'],kbmarsch:['R','Kettlebell #s'],muschel:['R','#es Bein'],seitbein:['R','#es Bein'],stepdown:['R','#es Standbein']};
const sideL=(id,sd)=>SIDE[id][1].replace('#',sd?'recht':'link');
// sd: 0 links, 1 rechts, undefined = beide Seiten im Wechsel
function figSetup(id,sd){
  const S1=SIDE[id],one=S1&&sd!==undefined;
  let a=ANIM[id];if(!a)return null;if(one&&S1[2])a={...a,k:a.k.slice(0,S1[2])};
  const ks=a.k.map(k=>{const o={...P0,...k};o.pin=(k.pin||'').split(' ').filter(Boolean);return o});
  let base=ends(fkR(ks[0]));if(ks[0].py<0)base=snap(base);
  const tg={hR:base.aR[2],hL:base.aL[2],fR:base.lR[2],fL:base.lL[2]};
  // feste Kontaktpunkte (Sitzen am Boden, Wand): Hände/Füße direkt vorgeben statt aus der Startpose
  if(a.tgt)Object.assign(tg,a.tgt);
  const seq=a.loop?ks.map((_,i)=>i):[...ks.keys(),...[...ks.keys()].reverse().slice(1,-1)];
  const s={a,ks,tg,seq};
  // Biomechanisches Tempo: konzentrisch zügig, Halten am Endpunkt, exzentrisch langsam, kurze Pause in der Ausgangsstellung
  const cat=a.cat||(typeof EX!=='undefined'&&(EX.find(e=>e.id===id)||{}).c)||'mob';
  const tp=a.tempo||TEMPO[cat]||TEMPO.mob;s.tl=[];let T0=0;
  const push=(i,j,dur,ty)=>{s.tl.push({i,j,t0:T0,dur,ty});T0+=dur};
  if(a.cyc){for(let m=0;m<seq.length;m++)push(seq[m],seq[(m+1)%seq.length],a.d||1,'s')}
  // flow: Schritte im Atemtakt (4 s ein, 6 s aus), erst bewegen, dann halten
  else if(a.flow)for(let i=0;i<ks.length;i++){const j=(i+1)%ks.length,d=i%2?6:4;push(i,j,d*.7,'s');push(j,j,d*.3,'h')}
  else for(let m=0;m<seq.length;m++){const i=seq[m],j=seq[(m+1)%seq.length];
    const away=a.loop?j%2===1:j>i;
    // away = Bewegung weg von der Ausgangsstellung (bei inv ist das die exzentrische Phase)
    const conc=a.inv?!away:away;
    push(i,j,conc?tp[0]:tp[2],conc?'c':'e');
    const peak=a.loop?j%2===1:j===ks.length-1;
    if(peak)push(j,j,a.inv?tp[3]:tp[1],'h');
    else if(a.loop?j%2===0:j===0)push(j,j,a.inv?tp[1]:tp[3],'h')}
  s.T=T0*1000;
  if(S1){const d=S1[0]==='R'?1:0;if(one){s.mir=sd!==d;s.lab=sideL(id,sd)}else if(!S1[2]){s.alt=Math.ceil(6000/s.T)*s.T;s.labs=[sideL(id,d),sideL(id,1-d)]}}
  const poses=ks.map(k=>solve(k,k.pin,k.t?{...tg,...k.t}:tg,a.pivot));
  const all=poses.flatMap(ptsR);
  const mn=[0,1,2].map(i=>Math.min(...all.map(p=>p[i]))),mx=[0,1,2].map(i=>Math.max(...all.map(p=>p[i])));
  s.c=mn.map((v,i)=>(v+mx[i])/2);s.c[1]=Math.max(s.c[1],mx[1]/2);
  s.R=Math.max(...all.map(p=>v3.ln(sb(p,s.c))))+12;s.A=poses[0];
  // foc = [Punkt, Radius]: Ausschnitt vergrößern, wenn die Bewegung nur wenige Zentimeter groß ist
  if(a.foc){const k=a.foc[0];s.c=k==='sp3'?s.A.sp[3]:s.A[k];s.R=a.foc[1]}
  // Griffbreite: engste Keyframe-Breite minus 2 cm, damit die Arme nie an ihr Reichweitenende stoßen
  // Seil/Handtuch: fester Ankerpunkt vor den Händen der Startstellung, Länge bleibt konstant
  if(a.tether){const P=poses[0],th=a.tetherHand,h=th?P['a'+th][2]:ml(ad(P.aR[2],P.aL[2]),.5),d=nm(sb(P['a'+(th||'R')][2],P['a'+(th||'R')][1]));s.L=a.tether;s.H=ad(h,ml(nm([d[0],d[1],0]),a.tether));if(!th)s.H[2]=0}
  // Ringe: Aufhängepunkt je Hand (Gurt), aus dem Anker (Seil) oder über der Ausgangsstellung (anchor = [dx, dy] ab Handmitte)
  // Hip Thrust: obere Brustwirbelsäule bleibt auf der Bankkante liegen (Drehpunkt)
  if(a.shPivot)s.S=poses[0].sp[3];
  if(a.kneel){const P=kneelFix(poses[0],null);s.K=ml(ad(P.lR[1],P.lL[1]),.5);s.K[1]=6.4}
  if(a.anchor){const P=a.kneel?kneelFix(poses[0],s.K):poses[0],h=ml(ad(P.aR[2],P.aL[2]),.5);s.H2=ad(h,[a.anchor[0],a.anchor[1],0]);s.L2=v3.ln(sb(h,s.H2))}
  if(a.p==='rings'){const P=a.kneel?kneelFix(poses[0],s.K):poses[0],A=s.H||s.H2;s.RA={};for(const sd of['R','L']){const w=P['a'+sd][2];s.RA[sd]=A?[A[0],A[1],a.tetherHand?w[2]:w[2]]:ad(w,[0,a.rings||120,0])}
    s.RL={};for(const sd of['R','L'])s.RL[sd]=v3.ln(sb(s.RA[sd],P['a'+sd][2]))}
  // Türrahmen: Unterarme liegen am Rahmen (Ebene x = Hand-x der Startstellung)
  if(a.frameArms)s.fx=(poses[0].aR[2][0]+poses[0].aL[2][0])/2;
  // Schlitten: Füße laufen auf einer Geraden (Schiene) zwischen Start- und Endstellung, Fußsohle bleibt parallel zur Platte
  if(a.rail){const P=poses[0],Q=poses[poses.length-1];s.rail={fR:[P.lR[2],Q.lR[2]],fL:[P.lL[2],Q.lL[2]]};const d=nm(sb(Q.lR[2],P.lR[2]));s.fd=nm([-d[1],d[0],0])}
  if(a.grip)s.W=a.grip>1?a.grip:Math.min(...poses.map(p=>v3.ln(sb(p.aR[2],p.aL[2]))))-2;
  // Wand direkt an Hinterkopf/Brustwirbelsäule/Becken (Kontaktübung), sonst 3,5 cm Abstand hinter dem Körper
  const A0=poses[0];
  if(a.wallTouch){let w=1e9;for(let i=0;i<60;i++){const f=frameAt(s,i/60*s.T);for(const[p,q,r]of partsR(f).slice(0,6))w=Math.min(w,Math.min(p[0],q[0])-r)}s.wx=w}
  else s.wx=Math.min(...partsR(A0).map(([p,q,r])=>Math.min(p[0],q[0])-r))-3.5;
  return s;
}
const lerp=(a,b,e)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*e):a+(b-a)*e;
// [konzentrisch, Halten oben, exzentrisch, Pause unten] in Sekunden
const TEMPO={yoga:[2.4,4,2.4,.8],ent:[2.2,1.4,2.4,.6],kraft:[1,.6,2,.5],stab:[1.3,1.2,1.7,.5],mob:[1.6,.4,1.9,.3],dehn:[2,1.6,2.2,.5],atem:[2.6,.5,3.6,.6]};
const conc=u=>1-Math.pow(1-sm(u),1.7),ecc=u=>sm(u);
// Richtungs-Interpolation auf der Kugel (Großkreis) statt Winkel einzeln: [Flexion, Abduktion] linear zu mischen
// führt sonst z. B. beim Y→T in Bauchlage durch "Arm senkrecht nach unten" (durch den Boden)
const dirPA=([p,a])=>[Math.sin(p*RD)*Math.cos(a*RD),-Math.cos(p*RD)*Math.cos(a*RD),Math.sin(a*RD)];
function slerpPA(A,B,e,ref){const u=dirPA(A),v=dirPA(B),c=Math.max(-1,Math.min(1,dt(u,v))),w=Math.acos(c);
  let d=w<1e-4?u:ad(ml(u,Math.sin((1-e)*w)/Math.sin(w)),ml(v,Math.sin(e*w)/Math.sin(w)));
  const a=Math.asin(Math.max(-1,Math.min(1,d[2])))/RD,p=Math.atan2(d[0],-d[1])/RD;
  // gleichwertige Darstellungen; die dem linearen Wert nächste wählen (stetig, innerhalb der Gelenkgrenzen)
  let best=null,bd=1e9;for(const[pp,aa]of[[p,a],[p+180,180-a],[p-180,180-a],[p+180,-180-a],[p-180,-180-a]])for(const k of[-360,0,360]){const c2=[pp+k,aa],dd=Math.abs(c2[0]-ref[0])+Math.abs(c2[1]-ref[1]);if(dd<bd){bd=dd;best=c2}}
  return best}
function qAt(s,t){
  const tt=((t%s.T)+s.T)%s.T;let g=s.tl[0];for(const x of s.tl)if(tt>=x.t0*1000)g=x;
  const A=s.ks[g.i],B=s.ks[g.j],u=Math.min(1,(tt-g.t0*1000)/(g.dur*1000));
  let e=g.ty==='h'?0:g.ty==='c'?conc(u):g.ty==='e'?ecc(u):(1-Math.cos(Math.PI*u))/2;
  const q={};for(const k in P0)q[k]=lerp(A[k],B[k],e);
  if(s.a.slerp)for(const k of['aR','aL','lR','lL'])q[k]=[...slerpPA(A[k].slice(0,2),B[k].slice(0,2),e,q[k].slice(0,2)),...slerpPA(A[k].slice(2),B[k].slice(2),e,q[k].slice(2))];
  // t = Fußziele je Keyframe (Schritte): Standfuß bleibt exakt stehen, der wandernde Fuß hebt sich dazwischen vom Boden, ebenso beim Abrollen über die Zehen (fa)
  let tg=s.tg;if(A.t){tg={...tg};for(const k in A.t){const a=A.t[k],b=B.t[k];tg[k]=lerp(a,b,e);tg[k][1]+=(Math.min(8,.3*Math.hypot(b[0]-a[0],b[2]-a[2]))+(A.fo&&k[0]==='f'?Math.abs(B['fa'+k[1]]-A['fa'+k[1]])/18:0))*Math.sin(Math.PI*e)}}
  return{q,tg,pins:A.pin.filter(p=>B.pin.includes(p))};
}
// Kniestand: Unterschenkel liegen waagerecht nach hinten am Boden, Knie bleiben am Ort (Drehpunkt), Rumpf kippt darüber
function kneelFix(f,K){for(const l of['lR','lL']){const L=f[l];f[l]=[L[0],L[1],ad(L[1],[-LEN.sh,0,0])]}f=ends(f);
  if(K){const m=ml(ad(f.lR[1],f.lL[1]),.5),dv=sb(K,m);f=mapF(f,p=>ad(p,dv))}return f}
function frameAt(s,t){
  const{q,pins,tg}=qAt(s,t);
  // Kopf und Hals folgen der Hauptbewegung mit 120 ms Verzögerung (Nachschwingen statt starrem Mitdrehen)
  // (liegt der Kopf auf, schwingt nichts nach: headRest)
  if(!s.a.headRest){const lag=qAt(s,t-120).q;for(const k of['nf','ns','nt','hf'])q[k]=lag[k]}
  // Atmung (4 s): Brustwirbelsäule streckt sich beim Einatmen, Schultern heben sich, Kopf gleicht aus
  const br=Math.sin(t/1000*Math.PI/2);q.br=br;if(!s.a.headRest)q.sf+=1.2*br;q.nf-=(s.a.wallTouch?3:.6)*br;
  // Arme über Kopf: leichte Streckung der Lendenwirbelsäule als Ausgleich
  // (nicht an der Wand: dort ist genau dieses Hohlkreuz der Übungsfehler)
  const ov=s.a.wallTouch?0:Math.max(0,(q.aR[0]+q.aL[0])/2-150);q.sf-=.06*ov;
  // Gehen: Brustkorb dreht gegen das Becken
  if(s.a.gait)q.st+=.12*(q.lR[0]-q.lL[0]);
  // Stand: minimales Ausbalancieren über den Füßen
  if(pins.includes('fR')&&pins.includes('fL')&&!pins.includes('hR')&&!pins.includes('hL')&&Math.abs(q.bp)<35&&q.py<0){q.px+=.5*Math.sin(t/1000*.9);q.pz+=.6*Math.sin(t/1000*.55+1)}
  // Brücke: Rumpf kippt um die Schulterblätter, Beckenhöhe folgt dem Sinus des Kippwinkels (bei linearer Interpolation sanken die Schultern zwischendurch in den Boden)
  if(s.a.arc){const k0=s.ks[0],k1=s.ks[s.ks.length-1],a1=Math.sin((k1.bp-k0.bp)*RD);if(Math.abs(a1)>1e-3)q.py=k0.py+(k1.py-k0.py)*Math.sin((q.bp-k0.bp)*RD)/a1}
  clampQ(q);
  // Handtuch bleibt gespannt: Rumpfneigung so lösen, dass der Abstand Hände–Anker = Handtuchlänge (Bisektion)
  if(s.H){const th=s.a.tetherHand,dist=b=>{const f=solve({...q,bp:b},pins,s.tg,s.a.pivot);if(s.RA&&!th)return s.L+((v3.ln(sb(f.aR[2],s.RA.R))-s.RL.R)+(v3.ln(sb(f.aL[2],s.RA.L))-s.RL.L))/2;return v3.ln(sb(th?f['a'+th][2]:ml(ad(f.aR[2],f.aL[2]),.5),s.H))};
    // nächstgelegene Lösung zur Keyframe-Neigung suchen (in 2°-Schritten nach beiden Seiten), dann Bisektion
    const g=b=>dist(b)-s.L,g0=g(q.bp);let lo=null,hi=null;if(Math.abs(g0)<1e-3)lo=hi=q.bp;else for(let k=2;k<=50&&lo===null;k+=2)for(const sg of[1,-1]){const b=q.bp+sg*k,b0=b-sg*2;if(g(b)*g(b0)<=0){lo=b0;hi=b;break}}
    if(lo!==null&&lo!==hi){for(let i=0;i<22;i++){const m=(lo+hi)/2;(g(lo)*g(m)<=0)?hi=m:lo=m}q.bp=(lo+hi)/2}}
  if(s.rail){const g=ends(fkR(q)),tg={...s.tg};for(const e of['fR','fL']){const[a0,b0]=s.rail[e],ab=sb(b0,a0),u=Math.max(0,Math.min(1,dt(sb(g[e==='fR'?'lR':'lL'][2],a0),ab)/dt(ab,ab)));tg[e]=ad(a0,ml(ab,u))}
    const f=solve(q,['fR','fL'],tg,s.a.pivot);f.fR=ad(f.lR[2],ml(s.fd,LEN.ft));f.fL=ad(f.lL[2],ml(s.fd,LEN.ft));return f}
  if(s.S){const g=fkR(q);q.px+=s.S[0]-g.sp[3][0];q.py+=s.S[1]-g.sp[3][1]}
  if(s.a.kneel){const mk=dq=>{const r={...q,aR:[q.aR[0]+dq,q.aR[1],q.aR[2]+dq,q.aR[3]],aL:[q.aL[0]+dq,q.aL[1],q.aL[2]+dq,q.aL[3]]};return kneelFix(ends(fkR(r)),s.K)};
    // Ringe am Gurt: Armwinkel so lösen, dass der Abstand Hände–Aufhängung = Gurtlänge (Ring schwingt auf einem Kreisbogen)
    if(s.H2){const g=dq=>v3.ln(sb(ml(ad(mk(dq).aR[2],mk(dq).aL[2]),.5),s.H2))-s.L2;let lo=-40,hi=40;if(g(lo)*g(hi)<0){for(let i=0;i<24;i++){const m=(lo+hi)/2;(g(lo)*g(m)<=0)?hi=m:lo=m}return floorClamp(mk((lo+hi)/2))}}
    return floorClamp(mk(0))}
  const f=solve(q,pins,tg,s.a.pivot);
  // Handflächen flach an der Wand, Finger nach oben
  if(s.a.palm)for(const k of['R','L'])f['hn'+k]=ad(f['a'+k][2],[0,LEN.hd,0]);
  if(s.a.wallArms&&s.wx!=null)return wallArms(f,s.wx);
  if(s.a.frameArms)return frameArms(f,s.fx,pins.includes('hR')?s.tg:null);
  return s.a.grip?grip(f,s.W):f;
}
// Wandkontakt (Wandengel): Ellbogen und Handrücken gleiten auf der Wandebene x = wx; die Keyframes geben nur die Richtung in der Wand vor
// Unterarm am Türrahmen: Hand bleibt fixiert, Ellbogen auf der Rahmenebene x = fx (Schnitt zweier Kreise in der Ebene)
function frameArms(f,fx,tg){
  for(const[k,h]of[['aR','hR'],['aL','hL']]){const L=f[k],S=L[0],H=tg?tg[h]:L[2],dx=fx-S[0];if(Math.abs(dx)>=LEN.ua)continue;
    const r1=Math.sqrt(LEN.ua*LEN.ua-dx*dx),r2=LEN.fa,c1=[S[1],S[2]],c2=[H[1],H[2]],dd=Math.hypot(c2[0]-c1[0],c2[1]-c1[1]);
    if(dd>r1+r2||dd<Math.abs(r1-r2)||dd<1e-6)continue;
    const a=(r1*r1-r2*r2+dd*dd)/(2*dd),hh=Math.sqrt(Math.max(0,r1*r1-a*a)),ex=[(c2[0]-c1[0])/dd,(c2[1]-c1[1])/dd],m=[c1[0]+a*ex[0],c1[1]+a*ex[1]];
    const p1=[m[0]-hh*ex[1],m[1]+hh*ex[0]],p2=[m[0]+hh*ex[1],m[1]-hh*ex[0]],side=Math.sign(S[2]-f.O[2])||1,E=(p1[1]-p2[1])*side>0?p1:p2;
    f[k]=[S,[fx,E[0],E[1]],[fx,H[1],H[2]]]}
  return floorClamp(ends(f));
}
function wallArms(f,wx,eo=4.7,ho=3.5){
  const place=(o,dir,len,x)=>{const dx=x-o[0],r=Math.sqrt(Math.max(0,len*len-dx*dx)),n=Math.hypot(dir[1],dir[2])||1;return[x,o[1]+dir[1]/n*r,o[2]+dir[2]/n*r]};
  for(const k of['aR','aL']){const L=f[k],E=place(L[0],sb(L[1],L[0]),LEN.ua,wx+eo);f[k]=[L[0],E,place(E,sb(L[2],L[1]),LEN.fa,wx+ho)]}
  return floorClamp(ends(f));
}
// Starrer Griff (Stab, Stange): Handabstand bleibt konstant, beide Arme per IK auf die Stabenden
function grip(f,W){const m=ml(ad(f.aR[2],f.aL[2]),.5),d=nm(sb(f.aR[2],f.aL[2]));
  f.aR=hinge(ik(f.aR,ad(m,ml(d,W/2)),LEN.ua,LEN.fa,[f.C[2],-1]),f.C[2],1,150);
  f.aL=hinge(ik(f.aL,sb(m,ml(d,W/2)),LEN.ua,LEN.fa,[f.C[2],-1]),f.C[2],1,150);
  return floorClamp(ends(f));
}
const VIEWS={'3d':[-38,16,'3D'],vorne:[-90,4,'Vorne'],seite:[0,4,'Seite'],hinten:[90,8,'Hinten'],oben:[-30,72,'Oben']};
let VIEW={yaw:-38,pitch:16};
try{const v=JSON.parse(localStorage.getItem('ponytail.view')||'null');if(v&&isFinite(v.yaw)&&isFinite(v.pitch))VIEW=v}catch(e){}
function saveView(){try{localStorage.setItem('ponytail.view',JSON.stringify(VIEW))}catch(e){}}
function projector(s){
  const y=VIEW.yaw*RD,p=VIEW.pitch*RD,cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p),sc=108/s.R,D=520;
  return P=>{const x=P[0]-s.c[0],yy=P[1]-s.c[1],z=(P[2]-s.c[2])*(s.mir?-1:1);const x1=x*cy+z*sy,z1=-x*sy+z*cy;const y2=yy*cp-z1*sp,z2=yy*sp+z1*cp;const f=D/(D-z2*sc*1.2);return[x1*sc*f,-y2*sc*f,z2,f*sc]};
}
function propItems(s,f){
  const A=s.A,PL=[].concat(s.a.p||[]),o=[],seg=(a,b,r,k)=>o.push({t:'s',a,b,r,k}),ball=(c,r,k)=>o.push({t:'b',p:c,r,k}),quad=(ps,k)=>o.push({t:'q',ps,k});
  const h1=f.aR[2],h2=f.aL[2],ch=s.a.ch,hm=ch?f['hn'+ch]:ml(ad(h1,h2),.5),Ah=ch?A['hn'+ch]:ml(ad(A.aR[2],A.aL[2]),.5);
  const allA=ptsR(A),mnx=Math.min(...allA.map(q=>q[0])),mxx=Math.max(...allA.map(q=>q[0]));
  const seat=(h=A.O,w=12)=>{const y=h[1]-16;seg([h[0]-w,y,h[2]],[h[0]+w,y,h[2]],7,'pr');seg([h[0],y,h[2]],[h[0],0,h[2]],3,'pr')};
  for(const p of PL)switch(p){
    // Bank/Kasten unter Kontaktpunkten der Startstellung: [Punkt, Länge x, Breite z]
    case'box':for(const[k,dx,dz,cz]of s.a.box){const c=k==='sh'?ad(A.sp[3],[0,-9,0]):k[0]==='h'?ad(A['a'+k[1]][2],[0,-3.4,0]):k[0]==='f'?[(A['l'+k[1]][2][0]+A['f'+k[1]][0])/2,Math.min(A['l'+k[1]][2][1],A['f'+k[1]][1])-3.6,A['l'+k[1]][2][2]]:A.O;if(cz!=null)c[2]=cz;const y=c[1],x0=c[0]-dx/2,x1=c[0]+dx/2,z0=c[2]-dz/2,z1=c[2]+dz/2;
      quad([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],'fp');for(const[x,z]of[[x0+3,z0+3],[x1-3,z0+3],[x0+3,z1-3],[x1-3,z1-3]])seg([x,y,z],[x,0,z],2,'pr')}break;
    // Wand vor den Händen (Wand-Liegestütz)
    case'wallf':{const x=Ah[0]+3.4;quad([[x,0,-45],[x,0,45],[x,185,45],[x,185,-45]],'pf');break}
    // Langhantel auf der Hüfte (Hip Thrust)
    case'bar':{const c=ad(f.O,ml(f.R[0],12)),z=[0,0,1];seg(ad(c,ml(z,-60)),ad(c,ml(z,60)),2.5,'pr');for(const sg of[-1,1])seg(ad(c,ml(z,sg*44)),ad(c,ml(z,sg*50)),16,'br');break}
    case'stool':seat(A.O,14);break;
    case'kissen':seg(ad(A.O,[-3,-11.5,-8]),ad(A.O,[-3,-11.5,8]),3.4,'ac');break;
    case'wall':{const x=s.wx;quad([[x,0,-45],[x,0,45],[x,185,45],[x,185,-45]],'pf');break}
    case'frame':{const x=Ah[0]+3,z=Math.abs(A.aR[2][2]-A.O[2]),zc=A.O[2],t=Math.max(A.aR[2][1],A.aL[2][1])+16;seg([x,0,zc+z],[x,t,zc+z],3,'pr');seg([x,0,zc-z],[x,t,zc-z],3,'pr');seg([x,t,zc-z],[x,t,zc+z],3,'pr');break}
    // Turnringe: Gurt vom Aufhängepunkt zum Ring, Ring hängt in der Hand (Griff unten am Ring); freie Ringe hängen senkrecht
    case'rings':{const RA=s.RA||{};const bar=[RA.R,RA.L].filter(Boolean);if(bar.length===2)seg(ad(bar[0],[0,0,12]),ad(bar[1],[0,0,-12]),2.5,'pr');
      for(const sd of['R','L']){const A=RA[sd];if(!A)continue;const free=s.a.tetherHand&&s.a.tetherHand!==sd;
        const g=free?sb(A,[0,s.RL[sd],0]):ml(ad(f['a'+sd][2],f['hn'+sd]),.5),u=nm(sb(A,g));let w=[0,0,1];w=nm(sb(w,ml(u,dt(w,u))));
        const c=ad(g,ml(u,8)),N=14;for(let i=0;i<N;i++){const a0=i/N*2*Math.PI,a1=(i+1)/N*2*Math.PI;seg(ad(c,ad(ml(u,-8*Math.cos(a0)),ml(w,8*Math.sin(a0)))),ad(c,ad(ml(u,-8*Math.cos(a1)),ml(w,8*Math.sin(a1)))),1.5,'ac')}
        seg(ad(c,ml(u,8)),A,1,'cb');ball(A,2,'br')}
      break}
    case'door':{const H=s.H||[Ah[0]+46,Ah[1],0],x=H[0];quad([[x,0,-22],[x,0,22],[x,195,22],[x,195,-22]],'pf');seg(hm,H,2.2,'ac');break}
    case'cable':{const x=Ah[0]+58;seg([x,0,0],[x,200,0],5,'pr');seg(hm,[x,Ah[1],0],1,'cb');break}
    // Rudermaschine: Kabel auf Griffhöhe, Sitz unter dem Becken, Fußplatte an den Sohlen
    case'row':{const x=Ah[0]+58;seg([x,0,0],[x,Ah[1]+12,0],5,'pr');seg(hm,[x,Ah[1],0],1,'cb');seat(A.O,16);
      {const an=ml(ad(A.lR[2],A.lL[2]),.5),to=ml(ad(A.fR,A.fL),.5),kn=ml(ad(A.lR[1],A.lL[1]),.5),u=nm(sb(to,an)),n=nm(sb(an,kn)),c=ad(ml(ad(an,to),.5),ml(n,4.2)),zw=Math.abs(A.lR[2][2]-A.lL[2][2])/2+12;
       quad([ad(ad(c,ml(u,-11)),[0,0,-zw]),ad(ad(c,ml(u,11)),[0,0,-zw]),ad(ad(c,ml(u,11)),[0,0,zw]),ad(ad(c,ml(u,-11)),[0,0,zw])],'fp');seg(ad(c,ml(u,-11)),[c[0]+8,0,c[2]],3,'pr')}
      break}
    case'cableside':{const z=Ah[2]+(s.a.cz||70);seg([Ah[0],0,z],[Ah[0],200,z],5,'pr');seg(hm,[Ah[0],Ah[1],z],1,'cb');break}
    case'lat':seg(hm,[hm[0],240,hm[2]],1,'cb');seg(ad(hm,[0,0,-26]),ad(hm,[0,0,26]),2.2,'ac');seat();break;
    case'pad':seat();seg(ad(A.sp[2],ml(A.C[0],15)),ad(A.sp[3],ml(A.C[0],15)),6,'pr');break;
    case'stick':{const d=sb(h1,h2),n=v3.ln(d)||1;seg(ad(h2,ml(d,-14/n)),ad(h1,ml(d,14/n)),2.2,'ac');break}
    case'book':{const top=ad(f.head,ml(f.H[1],LEN.hr+3.5));seg(ad(top,ml(f.H[0],-12)),ad(top,ml(f.H[0],12)),3.5,'acu');break}
    case'backpack':seg(ad(hm,ml(f.C[1],-9)),ad(hm,ml(f.C[1],9)),9,'ac');break;
    case'bottles':for(const h of[f.hnR,f.hnL])seg(ad(h,[0,2,0]),ad(h,[0,-14,0]),3.6,'ac');break;
    case'db':case'db1':const ax=s.a.dbx==='lat'?ml(f.C[2],10):[10,0,0];for(const h of p==='db'?[f.hnR,f.hnL]:[f.hnL]){const g=ml(ad(h,f[h===f.hnR?'aR':'aL'][2]),.5);seg(sb(g,ax),ad(g,ax),1.8,'pr');ball(sb(g,ax),4.5,'br');ball(ad(g,ax),4.5,'br')}break;
    case'kb':{const d=s.a.kba?ml(nm(sb(hm,ml(ad(f.aR[1],f.aL[1]),.5))),14):[6,-6,0];ball(ad(hm,d),8,'acb');break}
    case'kbR':case'kbL':case'kbs':for(const hn of p==='kbR'?[f.hnR]:p==='kbL'?[f.hnL]:[f.hnR,f.hnL]){seg(hn,ad(hn,[0,-4,0]),1.4,'pr');ball(ad(hn,[0,-10,0]),7,'acb')}break;
    case'kbhalo':ball(ad(hm,[0,7,0]),7.5,'acb');break;
    case'bench':{const z=A.O[2],ft=ml(ad(A.lR[2],A.lL[2]),.5);
      // Hüftpolster in der Hüftbeuge (Winkelhalbierende Rumpf/Oberschenkel der Startstellung), genau tangential an Rumpf und Oberschenkel
      const td=nm(sb(A.sp[4],A.O)),hd=nm(sb(A.lR[1],A.lR[0])),W2=Math.acos(Math.max(-1,Math.min(1,v3.dt(td,hd))));
      // Winkel θ ab dem Oberschenkel so, dass Abstand zum Oberschenkel 6,4+7 und zum Rumpf 9+7 cm ist
      let lo=.01,hi=W2-.01;for(let i=0;i<30;i++){const m=(lo+hi)/2;(Math.sin(W2-m)/Math.sin(m)>16/13.4)?lo=m:hi=m}
      const th=(lo+hi)/2,dir=nm(ad(ml(hd,Math.sin(W2-th)),ml(td,Math.sin(th)))),P=ad([A.O[0],A.O[1],z],ml(dir,13.4/Math.sin(th)));
      seg([P[0],P[1],z-12],[P[0],P[1],z+12],7,'pr');seg([P[0],P[1],z],[P[0]-24,0,z],3,'pr');seg([ft[0]-4,ft[1]-6,z-14],[ft[0]-4,ft[1]-6,z+14],4,'pr');seg([ft[0]-4,ft[1]-6,z],[ft[0]-10,0,z],3,'pr');break}
    case'pillow':{const k=A.lL[1],h=Math.max(2,k[1]-6.4)/2;seg([k[0],h,k[2]-10],[k[0],h,k[2]+10],h,'ac');break}
    case'sled':{const an=ml(ad(f.lR[2],f.lL[2]),.5),fd=s.fd||[0,1,0],n=[fd[1],-fd[0],0],c=ad(ad(an,ml(fd,LEN.ft/2)),ml(n,3.6+2)),zw=Math.abs(f.lR[2][2]-f.lL[2][2])/2+14;
      seg(ad(A.O,ml(A.C[0],-14)),ad(A.sp[3],ml(A.C[0],-14)),5,'pr');seat(A.O,10);
      quad([ad(ad(c,ml(fd,-12)),[0,0,-zw]),ad(ad(c,ml(fd,12)),[0,0,-zw]),ad(ad(c,ml(fd,12)),[0,0,zw]),ad(ad(c,ml(fd,-12)),[0,0,zw])],'fp');
      if(s.rail){const a0=s.rail.fR[0],b0=s.rail.fR[1],d=nm(sb(b0,a0));seg(ad(a0,ml(d,-10)),ad(b0,ml(d,25)),2,'pr')}break}
    case'mat':case'towel':{const xs=allA.map(q=>q[0]),zs=allA.map(q=>q[2]);const a=Math.min(...xs)-10,b=Math.max(...xs)+10,c=Math.min(...zs)-14,d=Math.max(...zs)+14,m=s.a.mat;quad(m?[[m[0],0,-m[2]],[m[1],0,-m[2]],[m[1],0,m[2]],[m[0],0,m[2]]]:[[a,0,c],[b,0,c],[b,0,d],[a,0,d]],'mt');
      // gefaltetes Handtuch unter der Stirn (Bauchlage)
      if(p==='towel'){const y=Math.max(.8,A.head[1]-LEN.hr),x=A.head[0],z=A.head[2];quad([[x-9,y,z-13],[x+9,y,z-13],[x+9,y,z+13],[x-9,y,z+13]],'fp')}break}
  }
  return o;
}
function render3d(s,f){
  const pr=projector(s),it=[];
  const seg=(a,b,r,k)=>it.push({t:'s',a,b,r,k}),ball=(p,r,k)=>it.push({t:'b',p,r,k});
  for(let i=1;i<4;i++)seg(f.sp[i],f.sp[i+1],i===3?9.5:8.5,'b');
  seg(f.sp[0],f.sp[1],9,'b');
  if(f.bl&&f.bl[0]>.1){const d=ml(f.C[0],f.bl[0]);seg(ad(f.sp[1],d),ad(f.sp[2],d),8.5,'b')}
  if(f.bl&&f.bl[1]>.1)for(const sg of[-1,1]){const d=ml(f.C[2],sg*f.bl[1]);seg(ad(f.sp[2],d),ad(f.sp[3],d),8.5,'b')}
  seg(f.shR,f.shL,5,'b');seg(f.hR,f.hL,6.5,'b');seg(f.sp[4],f.nt,4,'b');seg(f.nt,f.head,4,'b');
  for(const[L,hn]of[[f.aR,f.hnR],[f.aL,f.hnL]]){seg(L[0],L[1],4.6,'b');seg(L[1],L[2],4,'b');seg(L[2],hn,3.2,'b');ball(L[1],4.4,'jt');ball(L[2],3.6,'jt')}
  for(const[L,ft]of[[f.lR,f.fR],[f.lL,f.fL]]){seg(L[0],L[1],6.4,'b');seg(L[1],L[2],5.2,'b');if(s.a.sole){
    // ausgearbeiteter Fuß: Ferse, Längsgewölbe, Ballen, Zehen; ar hebt das Gewölbe und zieht den Ballen zur Ferse
    const u=nm(sb(ft,L[2])),q=(x,y)=>[L[2][0]+u[0]*x,y,L[2][2]+u[2]*x],w=f.ar||0;
    seg(L[2],q(-3,3.4),3.4,'b');seg(q(-3,3.4),q(4,4.4+w),2.2,'b');seg(q(4,4.4+w),q(12-w,2.6),2.2,'b');seg(q(12-w,2.2),q(17-w,2),2,'b')}
    else seg(L[2],ft,3.6,'b');ball(L[1],5.4,'jt');ball(L[2],4.4,'jt')}
  for(const p of[f.shR,f.shL,f.hR,f.hL])ball(p,5.2,'jt');
  for(let i=1;i<5;i++)ball(f.sp[i],3.4,'vt');
  ball(f.nt,3,'vt');
  ball(f.head,LEN.hr,'hd');ball(f.nose,2.6,'hd');
  seg(f.tail[0],f.tail[1],3.2,'tl');seg(f.tail[1],f.tail[2],2.6,'tl');
  it.push(...propItems(s,f));
  const P=pr,g=[],R=s.R,cx=s.c[0],cz=s.c[2],F=n=>n.toFixed(1);
  for(let k=-3;k<=3;k++){const d=k*R/3;const a=P([cx+d,0,cz-R]),b=P([cx+d,0,cz+R]),c=P([cx-R,0,cz+d]),e=P([cx+R,0,cz+d]);g.push(`<path class="gr" d="M${F(a[0])} ${F(a[1])}L${F(b[0])} ${F(b[1])}M${F(c[0])} ${F(c[1])}L${F(e[0])} ${F(e[1])}"/>`)}
  const shd=it.filter(x=>x.t==='s'&&x.k==='b').map(x=>{const a=P([x.a[0],0,x.a[2]]),b=P([x.b[0],0,x.b[2]]);return`<line class="sh" x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke-width="${F(x.r*2*a[3])}"/>`}).join('');
  const out=it.map(x=>{
    if(x.t==='s'){const a=P(x.a),b=P(x.b);return{z:(a[2]+b[2])/2,h:op=>`<line class="${x.k}" x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke-width="${F(x.r*2*(a[3]+b[3])/2)}"${op}/>`}}
    if(x.t==='b'){const a=P(x.p);return{z:a[2]+x.r*.6,h:op=>`<circle class="${x.k}" cx="${F(a[0])}" cy="${F(a[1])}" r="${F(x.r*a[3])}"${op}/>`}}
    const ps=x.ps.map(P);return{z:x.k==='mt'?-1e9:ps.reduce((s,q)=>s+q[2],0)/ps.length-(x.k==='pf'?40:0),h:()=>`<path class="${x.k}" d="M${ps.map(q=>F(q[0])+' '+F(q[1])).join('L')}Z"/>`};
  }).sort((a,b)=>a.z-b.z);
  const zs=out.map(o=>o.z).filter(z=>z>-1e8),z0=Math.min(...zs),z1=Math.max(...zs);
  return g.join('')+shd+out.map(o=>{const t=(o.z-z0)/((z1-z0)||1);return o.h(o.z>-1e8?` style="opacity:${(.55+.45*t).toFixed(2)}"`:'')}).join('');
}
const figs=new Set();let figRaf=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const vis=new WeakMap();
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>{for(const e of es)vis.set(e.target,e.isIntersecting)}):null;
function drawFig(el,t){const s=el._s;if(s.alt){const m=reduced?0:Math.floor(t/s.alt)%2;s.mir=!!m;s.lab=s.labs[m]}el.innerHTML=render3d(s,reduced?s.A:frameAt(s,t-(s.t0||0)))+(s.lab?`<text x="-156" y="-98">${s.lab}</text>`:'')}
function figLoop(t){figRaf=0;for(const el of figs){if(!el.isConnected){figs.delete(el);continue}if(vis.get(el)===false)continue;drawFig(el,t)}if(figs.size&&!reduced)figRaf=requestAnimationFrame(figLoop)}
function redrawAll(){for(const el of figs)if(el.isConnected)drawFig(el,performance.now())}
function figMount(root){
  root.querySelectorAll('svg[data-fig]').forEach(el=>{if(el._s)return;const s=figSetup(el.dataset.fig,el.dataset.side?+el.dataset.side:undefined);if(!s)return;el._s=s;figs.add(el);io&&io.observe(el);drawFig(el,performance.now());bindDrag(el)});
  root.querySelectorAll('.views').forEach(v=>markViews(v));
  if(!figRaf&&figs.size&&!reduced)figRaf=requestAnimationFrame(figLoop);
}
function markViews(v){const cur=Object.entries(VIEWS).find(([k,a])=>a[0]===VIEW.yaw&&a[1]===VIEW.pitch);v.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(!!cur&&cur[0]===b.dataset.view)))}
function setView(k){const a=VIEWS[k];if(!a)return;VIEW={yaw:a[0],pitch:a[1]};saveView();document.querySelectorAll('.views').forEach(markViews);redrawAll()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b){e.preventDefault();setView(b.dataset.view)}});
function bindDrag(el){
  let st=null;
  el.addEventListener('pointerdown',e=>{st={x:e.clientX,y:e.clientY,yaw:VIEW.yaw,pitch:VIEW.pitch};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!st)return;VIEW={yaw:st.yaw-(e.clientX-st.x)*.6,pitch:Math.max(-5,Math.min(85,st.pitch+(e.clientY-st.y)*.4))};document.querySelectorAll('.views').forEach(markViews);if(reduced)redrawAll()});
  const end=()=>{if(st){st=null;saveView()}};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
}
const viewBtns=()=>`<div class="views" role="group" aria-label="Perspektive">${Object.entries(VIEWS).map(([k,a])=>`<button data-view="${k}" aria-pressed="false">${a[2]}</button>`).join('')}</div>`;
const figTag=(id,sd)=>ANIM[id]?`<svg class="fig" data-fig="${id}"${sd===undefined?'':` data-side="${sd}"`} viewBox="-160 -112 320 224" role="img" aria-label="3D-Vorführung, zum Drehen ziehen"></svg>`:'';
const vidUrl=e=>'https://www.youtube.com/results?search_query='+encodeURIComponent(e.n.replace(/\s*\(.*\)/,'')+(e.c==='yoga'?' Yoga Anleitung für Anfänger':' Übung richtige Ausführung Physiotherapie'));

// Katalog
let filt='alle';
function renderCatalog(){
  const fs=[['alle','Alle'],['home','Zuhause'],['gym','Gym'],['kb','Kettlebell'],['vorh','Mit meiner Ausrüstung'],...(condList().length?[['cond','Für meine Beschwerden']]:[]),...Object.entries(CAT),...((S.profile.focus||[]).length?[['fokus','Mein Fokus']]:[])];
  $('#filters').innerHTML=fs.map(([k,l])=>`<button data-f="${k}" aria-pressed="${filt===k}">${l}</button>`).join('');
  const q=$('#q').value.trim().toLowerCase(),hid=new Set(S.profile.hidden);
  const FF=new Set(S.profile.focus||[]),inF=e=>{const g=regOf(e);for(const x of FF)if(g.h.has(x)||g.n.has(x))return true;return false};
  const list=EX.filter(e=>(filt==='alle'||e.mo===filt||e.c===filt||(filt==='yoga'&&e.yo)||(filt==='fokus'&&inF(e))||(filt==='cond'&&condPr().has(e.id)&&!condAv().has(e.id))||(filt==='vorh'&&(eqOk(e,e.mo==='gym'?'gym':'home')||(e.mo==='kb'&&eqOk(e,'gym')))))&&(!q||(e.n+' '+e.eq).toLowerCase().includes(q)));
  $('#exList').innerHTML=list.map(e=>{const d=doseOf(e);return`<div class="card ex ${hid.has(e.id)?'off':''}"><span class="tag">${e.mo==='gym'?'Gym':e.mo==='kb'?'Kettlebell':'Zuhause'}</span><span class="tag">${CAT[e.c]}</span>${e.rg?'<span class="tag">Ringe</span>':''}${e.lm?'<span class="tag">Mit Sprung, ab Cardio-Level '+e.lm+'</span>':''}${eqOk(e,e.mo==='gym'?'gym':'home')||(e.mo==='kb'&&eqOk(e,'gym'))?'':'<span class="tag" style="opacity:.7">Ausrüstung fehlt</span>'}${condAv().has(e.id)?`<span class="tag" style="background:var(--warn);color:#fff">Nicht eingeplant: ${esc(condWhy(e.id).join(', '))}</span>`:condPr().has(e.id)?'<span class="tag">Passt zu deinen Beschwerden</span>':''}<h3>${esc(e.n)}</h3><small class="muted">${esc(e.eq)}</small><div class="figbox">${figTag(e.id)}</div><div class="musrow">${bodyMap({small:1,...regOf(e)})}${musTxt(e)}</div><a class="vid" href="${vidUrl(e)}" target="_blank" rel="noopener">Video-Anleitungen ansehen ↗</a><ul class="cues">${e.cu.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><div class="row"><small>Bei deinem Level: ${doseTxt({e,...d})}${e.rg?'<br>'+ringTxt(e,exL(e)):''}${paused(e)?`<br><b>Pausiert bis ${fmtDate(S.profile.pause[e.id])}</b>`:''}</small>${paused(e)?`<button data-unp="${e.id}" style="min-height:40px;padding:6px 12px">Wieder einplanen</button>`:''}<button data-hide="${e.id}" style="min-height:40px;padding:6px 12px">${hid.has(e.id)?'Einblenden':'Ausblenden'}</button></div></div>`}).join('');
  $('#catViews').innerHTML=viewBtns();figMount($('#exList'));document.querySelectorAll('.views').forEach(markViews);
}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;filt=b.dataset.f;renderCatalog()};
$('#q').oninput=renderCatalog;
$('#exList').onclick=e=>{const u=e.target.closest('[data-unp]');if(u){delete S.profile.pause[u.dataset.unp];saveProfile();cur=plan();swapOpen=-1;renderCatalog();return}const b=e.target.closest('[data-hide]');if(!b)return;const id=b.dataset.hide,h=S.profile.hidden;const i=h.indexOf(id);i<0?h.push(id):h.splice(i,1);saveProfile();cur=plan();swapOpen=-1;renderCatalog()};

// Profil
function renderProfile(){
  const P=S.profile;$('#pName').value=P.name||'';renderCond();$('#pLvl').value=P.level;$('#pLvlTxt').textContent='Level '+P.level.toFixed(1).replace('.',',');$('#pRest').value=String(P.rest);renderEq();renderPer();
  $('#shCard').hidden=!shOk();$('#shOn').checked=!!P.sh;
  $('#syncInfo').textContent=db?'Deine Daten werden privat in deinem Claude-Konto gespeichert und sind auf allen Geräten verfügbar.':'Deine Daten werden in diesem Browser gespeichert.';
}
$('#pName').onchange=e=>{S.profile.name=e.target.value.trim().slice(0,40);saveProfile()};
function renderCond(){const s=new Set(condList());$('#condSel').innerHTML=CONDG.map(([g,gl])=>`<h3 style="font-size:16px;margin-top:12px">${gl}</h3><div class="filters" style="margin:8px 0">${Object.entries(COND).filter(([k,c])=>c.g===g).map(([k,c])=>`<button data-cond="${k}" aria-pressed="${s.has(k)}">${c.l}</button>`).join('')}</div>`).join('');
 const hs=condList().filter(k=>COND[k].hi);$('#condHints').innerHTML=hs.length?`<div class="note" style="margin-top:12px">${hs.map(k=>`<p style="margin:4px 0"><b>${COND[k].l}:</b> ${COND[k].hi}</p>`).join('')}</div>`:''}
$('#condSel').onclick=e=>{const b=e.target.closest('[data-cond]');if(!b)return;const a=S.profile.cond=S.profile.cond||[],k=b.dataset.cond,i=a.indexOf(k);i<0?a.push(k):a.splice(i,1);saveProfile();renderCond();cur=plan();swapOpen=-1;renderTraining();renderCatalog()};
$('#pLvl').oninput=e=>{$('#pLvlTxt').textContent='Level '+lv(e.target.value)};
// Verschiebt alle Regionen mit
$('#pLvl').onchange=e=>{const P=S.profile,v=+e.target.value;for(const r in P.rl)P.rl[r]=clamp(P.rl[r]+v-P.level,1,10);P.level=v;saveProfile();cur=plan()};
$('#pRest').onchange=e=>{S.profile.rest=+e.target.value;saveProfile()};
function renderPer(){const P=S.profile,f=P.freq||3;$('#pFreq').innerHTML=[1,2,3,4,5,6].map(k=>`<button data-fq="${k}" aria-pressed="${f===k}">${k}× pro Woche</button>`).join('');$('#pPer').checked=P.per!==false;
 const cy=cycle();$('#pPerTxt').textContent=cy?`Du bist in Woche ${cy.wk} von 4 (${WK[cy.wk].n}). Ausgeschaltet trainiert Ponytail ohne Wochenplan, nur nach deinem Level.`:'Ausgeschaltet: Ponytail trainiert ohne Wochenplan, nur nach deinem Level.';$('#pRestart').hidden=!cy}
$('#pFreq').onclick=e=>{const b=e.target.closest('[data-fq]');if(!b)return;S.profile.freq=+b.dataset.fq;saveProfile();renderPer();cur=plan();swapOpen=-1;renderTraining()};
$('#pPer').onchange=e=>{S.profile.per=e.target.checked;saveProfile();renderPer();cur=plan();swapOpen=-1;renderTraining()};
$('#pRestart').onclick=()=>{const P=S.profile;P.cyc0=monOf(Date.now());P.dl=[];saveProfile();renderPer();cur=plan();swapOpen=-1;renderTraining();$('#pRestartMsg').textContent='Neuer Block ab dieser Woche: Woche 1, Ankommen.'};
function renderEq(){const P=S.profile;for(const[m,L]of[['eqHome',EQH],['eqGym',EQG]]){const s=new Set(P[m]);$('#'+m).innerHTML=L.map(([k,l])=>`<button data-eq="${k}" aria-pressed="${s.has(k)}">${l}</button>`).join('')}}
for(const m of['eqHome','eqGym'])$('#'+m).onclick=e=>{const b=e.target.closest('[data-eq]');if(!b)return;const a=S.profile[m],k=b.dataset.eq,i=a.indexOf(k);i<0?a.push(k):a.splice(i,1);if(m==='eqHome')S.profile.rings=a.includes('ringe');saveProfile();renderEq();cur=plan();swapOpen=-1;renderTraining();renderCatalog()};
$('#shOn').onchange=e=>{S.profile.sh=e.target.checked;saveProfile()};$('#shAll').onclick=()=>{const n=S.sessions.length;$('#shMsg').textContent=n?(n===1?'1 Einheit wird':n+' Einheiten werden')+' an Ponytail Health übergeben. Passiert nichts, ist Ponytail Health nicht installiert.':'In dieser App ist noch keine Einheit gespeichert, deshalb gibt es nichts zu übertragen. Hast du bisher in Claude trainiert? Dann tippe dort im Profil auf „Daten sichern“ und hier auf „Daten wiederherstellen“.';shSend(S.sessions)};
$('#bkSave').onclick=backupSave;$('#bkLoad').onclick=()=>$('#bkFile').click();$('#bkFile').onchange=e=>{const f=e.target.files[0];if(f)backupLoad(f);e.target.value=''};
$('#reset').onclick=()=>{$('#resetAsk').innerHTML=' <button id="resetYes" class="ghost">Ja, wirklich löschen</button>'};
$('#resetAsk').onclick=async e=>{if(e.target.id!=='resetYes')return;const old=S.sessions;S.sessions=[];S.profile.level=2;S.profile.clv=2;S.profile.ylv=2;S.profile.weights={};S.profile.rl={};S.profile.xl={};S.profile.pause={};S.profile.cyc0=monOf(Date.now());S.profile.dl=[];saveProfile();if(db)for(const s of old)db.doc('data/users/'+uid+'/s_'+s.id).delete().catch(()=>{});$('#resetAsk').textContent=' Zurückgesetzt.';cur=plan();swapOpen=-1;renderAll()};

// Routing
function route(){const v=(location.hash||'#training').slice(1);const ok=['training','fortschritt','uebungen','profil'].includes(v)?v:'training';document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+ok));document.querySelectorAll('nav.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===ok));renderAll();window.scrollTo(0,0)}
function renderAll(){renderTraining();renderProgress();renderCatalog();renderProfile()}
addEventListener('hashchange',route);

// Player
let R=null,tick=null,actx=null;
function beep(f=880,ms=160){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+ms/1000)}catch(e){}}
function toast(t){const el=$('#toast');el.textContent=t;el.style.display='block';clearTimeout(el._t);el._t=setTimeout(()=>el.style.display='none',3500)}
// Bildschirm bleibt während der Einheit an (Cardio und Entspannen laufen ohne Antippen durch)
let wl=null;const wake=async()=>{try{const w=await navigator.wakeLock.request('screen');if(R){if(wl)wl.release();wl=w}else w.release()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(R&&!document.hidden)wake()});
$('#start').onclick=()=>{R={pl:cur.map(p=>({...p})),rt:{},skip:{},ask:null,i:0,set:1,side:0,phase:'ready',end:0,t0:Date.now(),done:[],kg:{}};beep(660,60);loadClips();wake();$('#player').classList.add('on');document.body.style.overflow='hidden';drawP()};
function stopTick(){clearInterval(tick);tick=null;stopBreath()}
// Entspannen: Stimme (Sprachausgabe des Geräts) und Atemkreis 4 s ein / 6 s aus
const voiceOn=()=>S.profile.voice!==false;
// Chrome auf Android verschluckt manchmal eine Ansage, die direkt auf cancel() folgt: kurz warten und einmal wiederholen, falls sie nicht anläuft
let sayT=0,utt=null;
function hush(){clearTimeout(sayT);sayT=0;if('speechSynthesis' in window)speechSynthesis.cancel()}
function say(t,force){
  if(!voiceOn()||!('speechSynthesis' in window))return;
  try{
    const ss=speechSynthesis,busy=ss.speaking||ss.pending;if(!force&&(busy||sayT))return;
    const go=again=>{
      sayT=0;const u=utt=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.9;const v=ss.getVoices().find(v=>/^de/i.test(v.lang));if(v)u.voice=v;
      let on=false;u.onstart=()=>{on=true;if(utt===u){clearTimeout(sayT);sayT=0}};ss.speak(u);
      if(again)sayT=setTimeout(()=>{if(on)return;ss.cancel();sayT=setTimeout(go,120)},1200)};
    clearTimeout(sayT);sayT=0;if(busy){ss.cancel();sayT=setTimeout(()=>go(force),120)}else go(force);
  }catch(e){}}
// Countdown der letzten 5 Sekunden. Ohne Sprachausgabe (z. B. Android-WebView in Apps) spielen eingebettete Aufnahmen „Eins“ bis „Fünf“
const ZAHL=['Eins','Zwei','Drei','Vier','Fünf'];
const CLIP=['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'];
let clipB=null;
function loadClips(){if('speechSynthesis' in window||clipB||!actx)return;clipB=[];CLIP.forEach((b,i)=>actx.decodeAudioData(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,x=>clipB[i]=x,()=>{}))}
function count(n){beep(520,80);if(!voiceOn())return;if('speechSynthesis' in window)say(ZAHL[n-1],R.phase==='work'||(R.phase==='prep'&&!R.sw));else if(clipB&&clipB[n-1]){const o=actx.createBufferSource();o.buffer=clipB[n-1];o.connect(actx.destination);o.start()}}
let brT=null;
// Sonnengruß: Schritte im Wechsel ein (4 s) und aus (6 s), # = Seite. Reihenfolge wie halfY bei den Figuren, ohne die Ausgangsstellung
const FLOW=['Arme nach oben','Vorbeuge, Knie weich','#es Bein zurück, Knie ablegen','Herabschauender Hund','Vierfüßlerstand','Kindhaltung','Vierfüßlerstand','Herabschauender Hund','#es Bein nach vorn','Vorbeuge, Knie weich','Aufrichten, Arme nach oben','Arme senken'];
// Audioanleitung: Im Übergang nennt die Stimme die Haltung und wie man hineinkommt. Beim Halten kommt mit jedem Ausatmen ein weiterer Hinweis (R.cu),
// danach nur noch der Atem. Nach dem Antippen (R.told = 0) gab es keinen Übergang, dann wird die Haltung zu Beginn erklärt.
const REISE=[[0,'Lass den Atem kommen und gehen, du musst nichts tun.'],[14,'Füße und Beine werden schwer.'],[26,'Becken und Rücken sinken in die Matte.'],[38,'Schultern, Arme und Hände lassen los.'],[60,'Stirn und Kiefer werden weich.'],[80,'Bleib einfach liegen und ruh dich aus.']];
function startGuide(p){stopBreath();const e=p.e,t0=Date.now(),intro=!R.told;let last=-1,j=0;if(!R.side)R.cu=e.cu.slice(1).filter(c=>!c.includes('Physio'));
 if(intro)say((R.i?'':'Willkommen zu deiner Yogaeinheit. ')+e.n+(e.s?', '+sideL(e.id,R.side):'')+'. '+e.cu[0],1);
 if(e.id==='savasana'){const L=[...REISE.filter(x=>x[0]<p.v-24&&(x[0]||!intro)),[p.v-14,'Atme wieder tiefer ein. Bewege langsam Finger und Zehen.']];brT=setInterval(()=>{if(j<L.length&&Date.now()-t0>=L[j][0]*1000)say(L[j++][1],1)},200);return}
 const f=()=>{const t=(Date.now()-t0)/1000,c=Math.floor(t/10),k=2*c+(t%10<4?0:1),el=$('#breath');if(!el||k===last||t>=p.v)return;last=k;
  const ein=!(k%2),a=ein?'Einatmen':'Ausatmen';el.classList.toggle('in',ein);$('#brTxt').textContent=a;if(intro&&!c)return;
  const q=R.cu[0],eq=/^Einatmen/.test(q||'');let x=a;if(q&&ein===eq){R.cu.shift();x=q.startsWith(a)?q:a+'. '+q}
  say(x,x!==a)};brT=setInterval(f,100);f()}
function startFlow(p){stopBreath();const t0=Date.now(),svg=$('#pw svg.fig'),s=svg&&svg._s;let last=-1;if(s)s.t0=performance.now();
 const f=()=>{const t=(Date.now()-t0)/1000,c=Math.floor(t/10),k=2*c+(t%10<4?0:1),el=$('#breath');if(!el||k===last||t>=p.v)return;last=k;
  const n=k%24,ein=!(k%2),x=FLOW[n%12].replace('#',n<12?'recht':'link'),a=ein?'Einatmen':'Ausatmen';
  el.classList.toggle('in',ein);$('#brTxt').textContent=a;$('#flowT').textContent=x[0].toUpperCase()+x.slice(1);$('#flowR').textContent='Runde '+(Math.floor(k/24)+1)+' von '+p.rd;
  if(reduced&&s){const j=(n+1)%24;s.A=solve(s.ks[j],s.ks[j].pin,{...s.tg,...s.ks[j].t});drawFig(svg,0)}
  say(a+': '+x,1)};brT=setInterval(f,100);f()}
function stopBreath(){clearInterval(brT);brT=null}
function startBreath(){stopBreath();const t0=Date.now();let last='';const f=()=>{const el=$('#breath');if(!el)return;const c=((Date.now()-t0)/1000)%10,ph=c<4?'in':'out';if(ph!==last){last=ph;el.classList.toggle('in',ph==='in');$('#brTxt').textContent=ph==='in'?'Einatmen':'Ausatmen';if(R.end-Date.now()>6500)say(ph==='in'?'Einatmen':'Ausatmen')}};brT=setInterval(f,200);setTimeout(f,60)}
const quiet=()=>R.phase==='rest'&&R.sw;
const isYo=()=>R.pl[R.i]&&R.pl[R.i].ph==='yo';
const fmtS=n=>n>90?Math.floor(n/60)+':'+pad(n%60):n;
function startTimer(sec,next){R.end=Date.now()+sec*1000;R.dur=sec;R.lb=0;stopTick();tick=setInterval(()=>{const left=Math.ceil((R.end-Date.now())/1000);if(!quiet()&&(!isYo()||R.phase==='prep')&&left<=5&&left>0&&left!==R.lb){R.lb=left;count(left)}if(Date.now()>=R.end){stopTick();if(isYo()&&R.phase!=='prep')beep(396,900);else beep(990,240);next()}else updRing()},200);updRing()}
function updRing(){const el=$('#ringv'),c=$('#ringc');if(!el)return;const left=Math.max(0,(R.end-Date.now())/1000);if(!quiet()){el.textContent=fmtS(Math.ceil(left));el.classList.toggle('lg',left>90)}c.style.strokeDashoffset=String(2*Math.PI*100*(1-left/R.dur))}
function ringSvg(txt,sub,col='#ff6b4a'){return`<div class="ring"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" stroke="rgba(255,255,255,.15)" stroke-width="14" fill="none"/><circle id="ringc" cx="110" cy="110" r="100" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="${2*Math.PI*100}" stroke-dashoffset="0"/></svg><div class="v"><b id="ringv"${/:/.test(txt)?' class="lg"':''}>${txt}</b><span>${sub}</span></div></div>`}
function drawP(){
  const p=R.pl[R.i],e=p.e,pw=$('#pw');
  const bar=`<div class="pbar">${R.pl.map((_,k)=>`<i class="${k<R.i?'d':k===R.i?'c':''}"></i>`).join('')}</div>`;
  const head=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><small>Übung ${R.i+1} von ${R.pl.length}</small><span style="display:flex;gap:8px"><button id="pVoice" aria-pressed="${voiceOn()}" style="background:rgba(255,255,255,.12);color:#fff">${voiceOn()?'Stimme an':'Stimme aus'}</button><button id="pQuit" style="background:rgba(255,255,255,.12);color:#fff">Beenden</button></span></div>${bar}`;
  const side=e.s?R.side:undefined,sideTxt=e.s?' · '+sideL(e.id,side):'';
  let mid='',dock='';
  if(R.phase==='rest'){
    const nx=R.nextLabel||'';
    mid=`${R.ask?`<div id="rate">${rateHtml(R.ask,1)}</div><p id="rHold" role="status" hidden><b>Pause vorbei.</b> Bewerte noch kurz oder tippe auf „Weiter“.</p><h3 style="margin-top:22px">Pause</h3>`:`<h2>${R.sw?'Seite wechseln':p.ph==='yo'?'Übergang':'Pause'}</h2>`}<p>Als Nächstes: ${esc(nx)}</p><div class="stage">${R.nextId?`<div class="figbox">${figTag(R.nextId,R.nextSide)}${viewBtns()}</div>`:''}</div>`;
    dock=`${R.sw?ringSvg('⇄','Gleich weiter'):ringSvg('',p.ph==='yo'?'Sekunden':'Sek. Pause')}<div class="prow"><button class="big" id="pSkipRest">Weiter</button><button id="pPlus">+15 Sek.</button></div>`;
  }else if(R.phase==='skip'){
    mid=`<h2>Warum überspringst du die Übung?</h2><p>${esc(e.n)}</p>${R.sk==='weh'?areaHtml(R.ska)+painHint(5,R.ska):optBtns('skWhy',skipO())}`;
    dock=`<div class="prow">${R.sk==='weh'?'<button class="big" id="skOk">Übung überspringen</button>':''}<button id="skNo">Doch weitermachen</button></div>`;
  }else{
    const last=S.profile.weights[e.id];
    const kg=e.w?`<div class="kgbox"><div class="kg"><label for="kg">Gewicht (kg)</label><input id="kg" type="number" inputmode="decimal" step="0.5" min="0" value="${R.kg[e.id]??(last?last.sug:'')}"></div><p style="text-align:center;margin:4px 0 0"><small>${last?`Letztes Mal ${String(last.kg).replace('.',',')} kg · Vorschlag ${String(last.sug).replace('.',',')} kg`:'Wähle ein Gewicht, bei dem 2 bis 3 Wiederholungen in Reserve bleiben.'}</small></p></div>`:'';
    const yo=p.ph==='yo',rx=p.ph==='rx'||yo,ca=p.ph==='ca',isHold=e.t==='h'||rx;
    const ring0=R.phase==='prep'?ringSvg('','Gleich los','#ffd23f'):isHold?ringSvg(R.phase==='work'?'':fmtS(p.v),R.phase==='work'||ca||yo?(p.v>90?'Restzeit':'Sekunden'):0?'Sekunden':'Sek. halten'):`<div class="ring"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" stroke="#ff6b4a" stroke-width="14" fill="none"/></svg><div class="v"><b>${p.v}</b><span>Wdh.</span></div></div>`;
    const ring=`<div class="stage"><div class="figbox">${figTag(e.id,side)}${viewBtns()}</div></div>`;
    mid=`<h2>${esc(e.n)}</h2>${R.sw&&R.phase!=='work'?`<p class="swp" role="status">Seite wechseln: ${sideL(e.id,side)}</p>`:''}<p style="margin:6px 0 0">${ca?(p.cir?`Runde ${R.set} von ${p.sets}`:R.i?'Ausklang':'Aufwärmen, locker beginnen'):p.rd?`<span id="flowR">Runde 1 von ${p.rd}</span>`:rx?(e.s?sideTxt.slice(3):'Langsam, mit dem Atem'):`Satz ${R.set} von ${p.sets}${sideTxt}`}</p>${e.rg?`<p style="margin:4px 0 0"><small>Einstellung: ${ringTxt(e,exL(e))}</small></p>`:''}${p.ez?`<p style="margin:4px 0 0"><small>${esc(p.ez)}</small></p>`:''}${p.rd&&R.phase==='work'?'<p class="swp" id="flowT"></p>':''}${ring}<span class="tag">${CAT[e.c]}</span><span class="tag">${esc(e.eq)}</span><div class="musrow">${bodyMap({small:1,...regOf(e)})}${musTxt(e)}</div><ul class="cues">${e.cu.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><a class="vid" href="${vidUrl(e)}" target="_blank" rel="noopener">Video-Anleitungen ansehen ↗</a>
    <p style="text-align:center;margin-top:16px"><small>${ca?'Druck auf der Brust, Schwindel oder starke Atemnot? Sofort aufhören und ärztlich abklären lassen.':'Schmerz, der stechend ist oder ausstrahlt? Übung überspringen und Einheit lieber beenden.'}</small></p>`;
    dock=`${rx&&R.phase==='work'&&e.id!=='savasana'?'<div class="breath" id="breath"><i></i><span id="brTxt">Einatmen</span></div>':''}${kg}${ring0}<div class="prow">${isHold?(R.phase==='prep'?'<button class="big" id="pNow">Sofort starten</button>':R.phase==='work'?`<button class="big" id="pDone">Fertig</button>`:`<button class="big" id="pGo">${ca||yo?'Los geht\'s':'Halten starten'}</button>`):`<button class="big" id="pDone">Satz geschafft</button>`}<button id="pSkip">Übung überspringen</button></div>`;
  }
  pw.innerHTML=`<div>${head+mid}</div><div class="dock">${dock}</div>`;$('#player').scrollTop=0;figMount(pw);
  if(['rest','work','prep'].includes(R.phase))updRing();
}
function labelFor(i,set,side){const p=R.pl[i];if(!p)return'Abschluss';return p.e.n+(p.e.s?' · '+sideL(p.e.id,side):'')+(p.cir?' · Runde '+set:p.sets>1?' · Satz '+set:'')}
// Zirkel: erst alle Übungen einer Runde, dann die nächste Runde
function circ(i,set){const pl=R.pl,ok=x=>x.cir&&!R.skip[x.e.id];let k=i+1;for(;pl[k]&&pl[k].cir;k++)if(ok(pl[k]))return[k,set];const a=pl.findIndex(ok);return set<pl[i].sets&&a>=0?[a,set+1]:[k,1]}
const auto=p=>p.ph==='rx'||p.ph==='ca'||p.ph==='yo';
function advance(){
  const p=R.pl[R.i],e=p.e;R.n=(R.n||0)+1;
  if(e.w){const v=parseFloat(($('#kg')||{}).value);if(!isNaN(v))R.kg[e.id]=v}
  let i=R.i,set=R.set,side=R.side;
  R.ask=rates(p)&&set>=p.sets&&!(e.s&&side===0)?e:null;
  if(e.s&&side===0){side=1}else{side=0;if(p.cir){if(!R.done.includes(e.id))R.done.push(e.id);[i,set]=circ(i,set)}else if(set<p.sets)set++;else{if(!R.done.includes(e.id))R.done.push(e.id);i++;set=1}}
  if(i>=R.pl.length){finish();return}
  const sw=e.s&&side===1,rs=sw?8:restSec(p);R.sw=sw;
  // Seitenwechsel: ansagen und ohne Pause und Countdown warten, bis angetippt wird. Entspannen läuft ohne Antippen weiter (8 s, ebenfalls ohne Countdown)
  if(sw){say('Seite wechseln: '+sideL(e.id,side),1);if(!auto(p)){R.side=side;R.swT=Date.now();R.phase='ready';drawP();return}}
  R.phase='rest';R.nextLabel=labelFor(i,set,side);R.nextId=R.pl[i].e.id;R.nextSide=R.pl[i].e.s?side:undefined;drawP();
  if(e.s&&i===R.i&&!sw)say('Pause. Danach Seite wechseln: '+sideL(e.id,side),1);else if(auto(p)&&!sw)say((set>1&&set!==R.set?'Runde '+set+'. ':'')+'Als Nächstes: '+R.nextLabel+(R.pl[i].ph==='yo'?'. '+R.pl[i].e.cu[0]:''),1);R.told=1;
  const go=tap=>{stopTick();if(R.ask){ease(R.ask);R.ask=null}R.i=i;R.set=set;R.side=side;R.phase='ready';drawP();if(auto(R.pl[i]))goHold(tap)};
  // Ohne Bewertung wartet die App nach der Pause; Cardio läuft weiter, dort geht das Bewerten auch am Schluss
  startTimer(rs,()=>{if(R.ask&&!rated(R.ask.id)&&!auto(p)){$('#rHold').hidden=false;$('#pPlus').remove()}else go()});
  R.skipTo=()=>go(!sw);
}
$('#pw').onclick=e=>{
  const id=e.target.id,o=e.target.closest('button');
  if(o&&o.closest('#rate')){rateTap(o);return}
  if(R.phase==='skip'&&o){if(o.closest('#skWhy')){R.sk=o.dataset.v;if(R.sk==='weh')drawP();else doSkip();return}if(o.dataset.a){flip(R.ska,o.dataset.a);drawP();return}}
  // Doppeltipp auf „Fertig“ soll die zweite Seite nicht gleich mit abhaken oder starten
  if((id==='pDone'||id==='pGo')&&R.phase==='ready'&&Date.now()-(R.swT||0)<800)return;
  if(id==='pQuit'){stopTick();if(R.n||R.done.length||R.i>0){finish(true)}else closeP()}
  else if(id==='pGo')goHold(1);
  else if(id==='pNow')goHold();
  else if(id==='skOk')doSkip();
  else if(id==='skNo'){R.phase='ready';drawP()}
  else if(id==='pVoice'){S.profile.voice=!voiceOn();saveProfile();if(!voiceOn())hush();e.target.textContent=voiceOn()?'Stimme an':'Stimme aus';e.target.setAttribute('aria-pressed',voiceOn())}
  else if(id==='pDone'){stopTick();advance()}
  else if(id==='pSkip'){stopTick();hush();R.skKg=parseFloat(($('#kg')||{}).value);R.sk=null;R.ska=[];R.phase='skip';drawP()}
  else if(id==='pSkipRest'){R.skipTo&&R.skipTo()}
  else if(id==='pPlus'){R.end+=15000;R.dur+=15;updRing()}
};
$('#pw').oninput=e=>{if(e.target.id==='kg'){const v=parseFloat(e.target.value);if(!isNaN(v))R.kg[R.pl[R.i].e.id]=v}};
// tap: von Hand gestartet, dann 5 Sekunden zum Einnehmen der Position. Nach einer Pause, die von selbst endet, geht es direkt los
function goHold(tap){const p=R.pl[R.i];if(tap){R.told=0;R.phase='prep';drawP();startTimer(5,()=>goHold());return}R.phase='work';drawP();startTimer(p.v,()=>{advance()});if(p.rd)startFlow(p);else if(p.ph==='yo')startGuide(p);else if(p.ph==='rx'){say(p.e.n+(p.e.s?', '+sideL(p.e.id,R.side):'')+'. '+p.e.cu[0],1);startBreath()}else if(p.ph==='ca')say(p.e.n+(R.set>1?'':'. '+p.e.cu[0]),1)}
function closeP(){hush();stopTick();$('#player').classList.remove('on');document.body.style.overflow='';R=null;if(wl){wl.release();wl=null}route()}

// Feedback & Anpassung
const AREAS=['Nacken','Oberer Rücken','Unterer Rücken','Schulter','Hüfte','Knie','Ausstrahlend / Kribbeln'];
const AUS=AREAS[6],AREG={Nacken:'nacken','Oberer Rücken':'oruecken','Unterer Rücken':'uruecken',Schulter:'schulter','Hüfte':['huefte','gesaess'],Knie:'ovorne'};
const WARN='Das klingt nach mehr als normalem Muskelkater. Pausiere ein paar Tage und lass die Beschwerden ärztlich oder physiotherapeutisch abklären, bevor du weitermachst.';
// Gründe beim Überspringen; Tage = so lange wird die Übung nicht eingeplant
const SKIPO=[{k:'weh',l:'Sie tut weh',d:'Pausiert 2 Wochen, der Bereich wird leichter.',days:14},{k:'schwer',l:'Zu schwer',d:'Wird nächstes Mal leichter.'},{k:'leicht',l:'Zu leicht',d:'Wird nächstes Mal fordernder.'},{k:'geraet',l:'Gerät oder Platz fehlt',d:'Dein Level bleibt gleich.'},{k:'zeit',l:'Keine Zeit',d:'Dein Level bleibt gleich.'},{k:'mag',l:'Mag ich nicht',d:'Kommt 4 Wochen nicht mehr vor.',days:28},{k:'sonst',l:'Anderer Grund',d:'Dein Level bleibt gleich.'}];
// Beim Yoga zählt eine zu schwere Haltung für das Yoga-Level, einzelne Bereiche ändern sich nicht
const YSKIP=SKIPO.filter(o=>o.k!=='leicht').map(o=>o.k==='weh'?{...o,d:'Pausiert 2 Wochen.'}:o.k==='schwer'?{...o,d:'Nächstes Mal hältst du alles etwas kürzer.'}:o),skipO=()=>S.profile.mode==='yoga'?YSKIP:SKIPO;
const flip=(L,x)=>{const i=L.indexOf(x);i<0?L.push(x):L.splice(i,1)};
const bad=q=>q.p>=6||q.a.includes(AUS),hurt=q=>q.p>=4||bad(q);
// Einzeln bewertet wird alles außer Entspannung und Yoga sowie Aufwärmen und Ausklang beim Cardio
const rates=p=>p.ph!=='rx'&&p.ph!=='yo'&&(p.ph!=='ca'||!!p.cir);
// Bewertung einer Übung {r: Anstrengung, p: Schmerz, a: Stellen}; manche Gründe beim Überspringen zählen wie eine Bewertung
function rated(id){const s=R.skip[id];if(s)return s.k==='weh'?{r:null,p:5,a:s.a}:s.k==='schwer'?{r:9,p:0,a:[]}:s.k==='leicht'?{r:3,p:0,a:[]}:null;const q=R.rt[id];return q&&(q.r!=null||q.p>0)?q:null}
const areaHtml=A=>`<h3 style="margin-top:18px">Wo?</h3><div class="chips">${AREAS.map(x=>`<button data-a="${x}" aria-pressed="${A.includes(x)}">${x}</button>`).join('')}</div>`;
const painHint=(p,a)=>bad({p,a})?`<div class="alert">${WARN}</div>`:p>=4&&S.profile.mode!=='yoga'?'<p><small>Ponytail macht diese Übung leichter und alles, was dieselbe Stelle belastet.</small></p>':'';
function rateHtml(e,head){const q=R.rt[e.id]||{r:null,p:0,a:[]};R.rid=e.id;
 return`${head?`<h2>Wie war „${esc(e.n)}“?</h2>`:''}${optBtns('rEff',e.c==='cardio'?CARO:EFFO,q.r)}<h3 style="margin-top:18px">Hat etwas wehgetan?</h3><p style="margin:4px 0 8px"><small>Muskelbrennen zählt nicht.</small></p><div class="chips" id="rPain">${PAINO.map(o=>`<button data-v="${o.k}" aria-pressed="${q.p===o.k}">${o.l}</button>`).join('')}</div>${q.p>0?areaHtml(q.a):''}${painHint(q.p,q.a)}`}
function rateTap(b){const id=R.rid,q=R.rt[id]=R.rt[id]||{r:null,p:0,a:[]};
 if(b.closest('#rEff'))q.r=+b.dataset.v;else if(b.closest('#rPain')){q.p=+b.dataset.v;if(!q.p)q.a=[]}else if(b.dataset.a)flip(q.a,b.dataset.a);
 if(R.phase==='fb'){R.fb.note=$('#fNote').value;drawFB()}else $('#rate').innerHTML=rateHtml(EX.find(e=>e.id===id),1)}
function doSkip(){const p=R.pl[R.i],e=p.e;R.skip[e.id]={k:R.sk,a:R.ska};if(R.sk==='schwer'&&!isNaN(R.skKg))R.kg[e.id]=R.skKg;ease(e);
 [R.i,R.set]=p.cir?circ(R.i,R.set):[R.i+1,1];R.side=0;R.sw=false;R.ask=null;R.phase='ready';if(R.i>=R.pl.length)finish();else drawP()}
const delta=q=>bad(q)?-2:q.p>=4?-1:q.r>=9?-.7:q.p>2||q.r==null?0:q.r<=4?.8:q.r<=5?.5:q.r<=6?.25:0;
// Betroffene Regionen mit Gewicht: bei Schmerz die angegebenen Stellen, sonst Haupt- (1) und Nebenregionen (½) der Übung
const regsOf=(e,q)=>{const s=hurt(q)?q.a.flatMap(x=>AREG[x]||[]):[],g=regOf(e);return s.length?s.map(r=>[r,1]):[...[...g.h].map(r=>[r,1]),...[...g.n].map(r=>[r,.5])]};
// Noch heute: war eine Übung zu viel oder schmerzhaft, fällt bei den folgenden Hauptübungen derselben Region ein Satz weg
function ease(e){const q=rated(e.id);if(!q||delta(q)>=0)return;const rs=regsOf(e,q).filter(x=>x[1]===1).map(x=>x[0]);
 for(const p of R.pl.slice(R.i+1))if(p.ph==='main'&&!p.ez&&p.sets>1&&rs.some(r=>regOf(p.e).h.has(r))){p.sets--;p.ez=`Heute ein Satz weniger, weil „${e.n}“ ${hurt(q)?'wehgetan hat':'zu viel war'}.`}}
// Bewertungen übernehmen. Die Übung selbst folgt nur ihrer eigenen Bewertung, die Region dem Schnitt ihrer Übungen (Schmerz geht vor). up=false: Erholungswoche, nichts steigt
function learn(Q,up){
 const P=S.profile,D={},X=Q.map(([e,q])=>{const d=up?delta(q):Math.min(0,delta(q));
  if(e.c==='kraft'||e.c==='stab'||(hurt(q)&&e.c!=='cardio'))for(const[r,w]of regsOf(e,q)){const x=D[r]=D[r]||{s:0,w:0,p:0};x.s+=w*d;x.w+=w;if(hurt(q))x.p=Math.min(x.p,w*d)}
  return{e,d,L:exL(e),b:doseOf(e)}});
 const regs=Object.entries(D).map(([r,x])=>[r,regL(r),Math.round(clamp(regL(r)+(x.p||x.s/Math.max(1,x.w)),1,10)*100)/100]);
 for(const[r,,n]of regs)P.rl[r]=n;
 if(regs.length){const v=Object.values(P.rl);P.level=Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10}
 const c=X.filter(x=>x.e.c==='cardio');if(c.length)P.clv=Math.round(clamp((P.clv||2)+c.reduce((a,x)=>a+x.d,0)/c.length,1,10)*10)/10;
 for(const{e,d,L}of X){
  if(e.c==='cardio'){P.xl[e.id]=clamp((P.xl[e.id]||0)+d,-3,3);continue}
  // mindestens eine sichtbare Stufe (1 Wdh. / 5 Sek.); mit eingetragenem Gewicht ändert sich das Gewicht statt der Wiederholungen
  const step=(e.t==='h'?5:1)*9/(e.m-e.b),x=R.kg[e.id]!=null&&d>-1?0:Math.abs(d)<.5?2*d:Math.sign(d)*Math.max(2*Math.abs(d),step);
  P.xl[e.id]=Math.round((clamp(L+x,1,10)-baseL(e))*100)/100}
 return{regs,X}}
const sgn=v=>(v>0?'+':'−')+String(Math.abs(v)).replace('.',',');
// Was sich bei einer bewerteten Übung ändert, in Worten
function change({e,d,b}){const P=S.profile,a=doseOf(e),w=R.kg[e.id]!=null&&P.weights[e.id],main=R.pl.some(p=>p.e===e&&p.ph==='main'),o=[];
 if(paused(e))return'pausiert bis '+fmtDate(P.pause[e.id]);
 if(w&&w.sug!==w.kg)o.push(sgn(w.sug-w.kg)+' kg');if(a.v!==b.v)o.push(sgn(a.v-b.v)+(e.t==='h'?' Sek.':' Wdh.'));if(main&&a.sets!==b.sets)o.push(sgn(a.sets-b.sets)+' Satz');
 return o.join(', ')||(d>=.5?'schon auf der höchsten Stufe':d<0?'schon auf der leichtesten Stufe':'bleibt gleich')}
function finish(early){
  stopTick();
  R.phase='fb';R.fb={rlx:null,pain:null,areas:[],note:'',early:!!early,rx:['relax','yoga'].includes(S.profile.mode),yo:S.profile.mode==='yoga',ca:S.profile.mode==='cardio',open:R.ask&&!rated(R.ask.id)?R.ask.id:null};$('#player').scrollTop=0;if(R.fb.rx)say(early?'Einheit beendet.':R.fb.yo?'Geschafft. Roll dich über die Seite und komm langsam hoch.':'Geschafft. Bleib noch einen Moment liegen und spür nach.',1);
  drawFB();
}
const doneEx=()=>[...new Set(R.pl.filter(p=>rates(p)&&R.done.includes(p.e.id)&&!R.skip[p.e.id]).map(p=>p.e))].reverse(); // zuletzt gemachte zuerst
function drawFB(){
  const f=R.fb,L=f.rx?[]:doneEx(),open=L.filter(e=>!rated(e.id)).length,sk=Object.entries(R.skip);
  $('#pw').innerHTML=`<h2 style="margin-top:12px">${f.early?'Einheit beendet':'Geschafft!'}</h2><p>${R.done.length} von ${R.pl.length} Übungen · ${Math.max(1,Math.round((Date.now()-R.t0)/60000))} Minuten</p>
  ${f.rx?`<h3 style="margin-top:22px">${f.yo?'Wie war deine Yogaeinheit?':'Wie entspannt fühlst du dich?'}</h3>${optBtns('fRlx',f.yo?YOGO:RLXO,f.rlx)}
  <h3 style="margin-top:22px">Hat etwas wehgetan?</h3><p style="color:#d9c9dd;margin:4px 0 0">Muskelbrennen und Muskelkater zählen nicht.</p>${optBtns('fPain',PAINO,f.pain)}
  ${f.pain>0?`<div id="fAreas">${areaHtml(f.areas)}</div>`:''}`
  :L.length?`<h3 style="margin-top:22px">Deine Bewertungen</h3><p style="color:#d9c9dd;margin:4px 0 0">${open?(open===1?'Eine Übung ist':open+' Übungen sind')+' noch nicht bewertet. Tippe zum Bewerten darauf.':'Zum Ändern antippen.'}</p>
  <div class="opts">${L.map(e=>{const q=rated(e.id);return`<button data-open="${e.id}" aria-expanded="${f.open===e.id}"><b>${esc(e.n)}</b><small>${q?effL(q.r)+(q.p?' · Schmerz: '+painL(q.p):''):'Noch nicht bewertet'}</small></button>${f.open===e.id?`<div id="rate">${rateHtml(e)}</div>`:''}`}).join('')}</div>`:''}
  ${sk.length?`<p><small>Übersprungen: ${sk.map(([id,s])=>esc(EX.find(e=>e.id===id).n)+' ('+skipO().find(o=>o.k===s.k).l+')').join(', ')}</small></p>`:''}
  <h3 style="margin-top:18px">Notiz</h3><textarea id="fNote" maxlength="300" placeholder="Was lief gut, was war schwierig?">${esc(f.note)}</textarea>
  <div class="prow"><button class="big" id="fSave" ${!f.rx||(f.rlx&&f.pain!==null)?'':'disabled style="opacity:.5"'}>Speichern</button><button id="fDiscard">Nicht speichern</button></div>`;
}
// Entspannen ändert das Level nicht; Schmerzhinweise gelten trotzdem
// Yoga stellt nur das eigene Yoga-Level. Nach einer abgebrochenen Einheit steigt es nicht
function yogaLearn(f){const P=S.profile,L=P.ylv||2,q={r:f.rlx,p:f.pain,a:f.areas},n=Object.values(R.skip).filter(s=>s.k==='schwer').length;let d=delta(q);if(f.early||n)d=Math.min(0,d);
 P.ylv=Math.round(clamp(L+d-.3*n,1,10)*10)/10;const u=P.ylv-L;
 return{alarm:bad(q),msg:bad(q)?WARN:u>0?'Nächstes Mal wird es etwas fordernder.':u<0?'Nächstes Mal wird es etwas leichter.':'Dein Yoga-Level bleibt, wie es ist.'}}
function relaxMsg(rlx,p,a){const k=' Dein Trainingslevel bleibt unverändert.';if(p>=4&&bad({p,a}))return{msg:WARN+k,alarm:true};return{msg:(p>=4?'Spürbare Beschwerden: Wenn es wiederkommt, sprich mit deiner Physiotherapie.':rlx>=7?'Schön, du bist gut runtergekommen.':'Danke. Probier beim nächsten Mal die lange Variante und atme noch etwas länger aus.')+k,alarm:false}}
$('#pw').addEventListener('click',e=>{
  if(!R||R.phase!=='fb')return;const f=R.fb,b=e.target.closest('button');if(!b||b.closest('#rate'))return;
  const note=$('#fNote');if(note)f.note=note.value;
  if(b.dataset.open){f.open=f.open===b.dataset.open?null:b.dataset.open;drawFB()}
  else if(b.closest('#fRlx')){f.rlx=+b.dataset.v;drawFB()}
  else if(b.closest('#fPain')){f.pain=+b.dataset.v;if(f.pain===0)f.areas=[];drawFB()}
  else if(b.dataset.a){flip(f.areas,b.dataset.a);drawFB()}
  else if(b.id==='fDiscard')closeP();
  else if(b.id==='fSave'&&(!f.rx||(f.rlx&&f.pain!==null))){
    const P=S.profile,before=lvl(),cy=f.rx||f.ca?null:cycle(),up=!(cy&&cy.wk===4),wait=d=>Date.now()+d*DAY,yl=f.yo?yogaLearn(f):null;
    const Q=f.rx?[]:[...new Set(R.pl.map(p=>p.e))].map(e=>[e,rated(e.id)]).filter(x=>x[1]);
    for(const[id,s]of Object.entries(R.skip)){const o=skipO().find(o=>o.k===s.k);if(o.days)P.pause[id]=wait(o.days)}
    for(const[e,q]of Q)if(bad(q))P.pause[e.id]=wait(14);
    for(const[id,kg]of Object.entries(R.kg)){const q=rated(id);P.weights[id]={kg,sug:!q?kg:hurt(q)||q.r>=9?Math.max(0,kg-2.5):q.r&&q.r<=6&&q.p<=2&&up?kg+2.5:kg}}
    const ch=learn(Q,up);
    // Für Verlauf und Wochenplan: mittlere Anstrengung der Hauptübungen, stärkster Schmerz
    const mq=Q.filter(([e])=>['kraft','stab','cardio'].includes(e.c)),es=(mq.length?mq:Q).map(x=>x[1].r).filter(v=>v!=null).sort((x,y)=>x-y);
    if(!f.rx){f.pain=Q.length?Math.max(...Q.map(x=>x[1].p)):null;f.areas=[...new Set(Q.flatMap(x=>x[1].a))]}
    const after=lvl(),own=f.ca?'Cardio-Level':f.yo?'Yoga-Level':'Level',a=yl||(f.rx?relaxMsg(f.rlx,f.pain,f.areas):{alarm:Q.some(x=>bad(x[1])),msg:Q.some(x=>bad(x[1]))?WARN:!Q.length?'Ohne Bewertung bleibt dein Plan, wie er ist.':up?'So geht es bei deinen Übungen weiter:':'Erholungswoche: Heute steigt nichts. Das ist Absicht.'});
    const sets={};for(const p of R.pl)if(p.ph==='main'&&R.done.includes(p.e.id))sets[p.e.id]=p.sets;
    const s={id:Date.now().toString(36),ts:Date.now(),mode:P.mode,dur:S.profile.dur,level:f.ca||f.yo?P.level:before,lvlAfter:P.level,...(f.ca?{clv:after}:{}),...(f.yo?{ylv:after}:{}),rpe:f.yo?f.rlx:es.length?es[es.length-1>>1]:null,ex:Object.fromEntries(Q.filter(([e])=>!R.skip[e.id]).map(([e,q])=>[e.id,{r:q.r,p:q.p,a:q.a}])),skip:Object.fromEntries(Object.entries(R.skip).map(([id,s])=>[id,s.k])),...(f.rx&&!f.yo?{rlx:f.rlx}:{}),pain:f.pain,areas:f.areas.slice(),note:f.note.trim().slice(0,300),mins:Math.max(1,Math.round((Date.now()-R.t0)/60000)),done:R.done.slice(),kg:{...R.kg},...(cy?{wk:cy.wk,sets}:{sets})};
    S.sessions.push(s);saveSession(s);saveProfile();cur=plan();swapOpen=-1;
    let wkTxt='',bil='';if(cy){const c2=cycle(),fq=c2?c2.freq:3,nn=cy.n+1;wkTxt=`<p style="margin:0 0 8px">Woche ${cy.wk} von 4: ${nn} von ${fq} ${fq===1?'Einheit':'Einheiten'} geschafft.${nn>=fq?' Wochenziel erreicht!':''}</p>`;
     if(cy.wk===4&&nn===fq){const sm=blockSum({s:cy.bs,e:nextMon(cy.mon)});if(sm)bil=`<div class="alert" style="background:var(--ok)"><b>Block geschafft!</b> ${sm.n} Einheiten in ${fmtMins(sm.mins)}, Level ${lv(sm.L0)} → ${lv(sm.L1)}. Ab Montag startet dein nächster Block.</div>`}}
    $('#pw').innerHTML=`<h2 style="margin-top:12px">Gespeichert</h2>${a.alarm?`<div class="alert">${a.msg}</div>`:`<p style="font-size:18px">${a.msg}</p>`}
    ${ch.X.length?`<ul class="chg">${ch.X.map(x=>`<li><span>${esc(x.e.n)}</span><b>${change(x)}</b></li>`).join('')}</ul>`:''}${ch.regs.some(x=>x[1]!==x[2])?`<h3>Deine Bereiche</h3><ul class="chg">${ch.regs.filter(x=>x[1]!==x[2]).map(([r,b,n])=>`<li><span>${REG[r]}</span><b>Level ${lv(b)} → ${lv(n)}</b></li>`).join('')}</ul>`:''}
    ${bil}<div class="stats" style="margin:18px 0"><div class="stat" style="background:rgba(255,255,255,.08);border:0"><b>${lv(before)}</b>${own} vorher</div><div class="stat" style="background:var(--hero);color:#1d1526;border:0"><b>${lv(after)}</b>${own} nächste Einheit</div></div>${f.ca||f.yo?'<p>Dein Trainingslevel und dein Wochenplan bleiben unverändert.</p>':''}${wkTxt}
    <div class="prow"><button class="big" id="fClose">Fertig</button></div>`;
    if(S.profile.sh&&shOk())shSend([s]);
    const got=badges().filter(x=>x.g).length;if(got>(R.badges||0))toast('Neuer Erfolg freigeschaltet');
  }
  else if(b.id==='fClose'){closeP();location.hash='#fortschritt'}
});
$('#start').addEventListener('click',()=>{R.badges=badges().filter(x=>x.g).length});
addEventListener('keydown',e=>{if(e.key==='Escape'&&R&&R.phase!=='fb'){stopTick();R.n||R.done.length||R.i>0?finish(true):closeP()}});

route();

// Konto-Speicher (falls verfügbar)
(async()=>{
  try{
    if(!window.claude||!claude.use)return;
    const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!d||!u)return;const id=await u.id();if(!id)return;
    const snap=await d.collection('data/users/'+id).get();
    db=d;uid=id;
    const remote={};let rp=null;
    for(const doc of snap.docs){const v=doc.data();const k=doc.id||'';if(k==='profile')rp=v;else if(v&&v.id)remote[v.id]=v}
    const localIds=new Set(S.sessions.map(s=>s.id));
    for(const s of Object.values(remote))if(!localIds.has(s.id))S.sessions.push(JSON.parse(JSON.stringify(s)));
    for(const s of S.sessions)if(!remote[s.id])d.doc('data/users/'+id+'/s_'+s.id).set(s).catch(()=>{});
    if(rp&&(rp.updated||0)>(S.profile.updated||0)){S.profile=Object.assign(S.profile,JSON.parse(JSON.stringify(rp)));saveLocal()}
    else if(!snap.metadata||!snap.metadata.fromCache||rp)saveProfile();
    $('#sync').textContent='Gespeichert im Konto';
    cur=plan();swapOpen=-1;if(!R)renderAll();
  }catch(e){}
})();
}

/* Clues for the games in the Playtime (Spiele) tab.
   One word per line. Write the German word as in Vocabulary/words.js, but without the article and the plural.
     Hund = 🐶                 a picture (an emoji, drawn from the img folder)
     Montag = Mo               a very short text on the card
     Lohn = Das Geld ...       a short German sentence
   Words without a line here are left out of the games that need a clue.
   A new emoji needs its drawing in the img folder (see README). */
const CLUES = `
## A0 Essen und Trinken
Brot = 🍞
Käse = 🧀
Wurst = 🌭
Schinken = 🥓
Butter = 🧈
Ei = 🥚
Apfel = 🍎
Banane = 🍌
Gemüse = 🥦
Kartoffel = 🥔
Tomate = 🍅
Suppe = 🍲
Fleisch = 🥩
Pizza = 🍕
Spaghetti = 🍝
Schokolade = 🍫
Kuchen = 🍰
Eis = 🍦
Wasser = 💧
Milch = 🥛
Tee = 🍵
Saft = 🧃
Salat = 🥗
essen = 🍽️

## A0 Farben
rot = 🔴
blau = 🔵
grün = 🟢
gelb = 🟡
schwarz = ⚫
weiß = ⚪
braun = 🟤
orange = 🟠
lila = 🟣
rosa = 🩷
grau = 🩶
hellblau = 🩵
Farbe = 🎨
Pinsel = 🖌️
Bild = 🖼️
Papier = 📄
Buntstift = 🖍️

## A0 Hallo! Ich bin …
Hallo! = 👋
Guten Morgen! = 🌅
Gute Nacht! = 🌙
Junge = 👦
Mädchen = 👧
ja = ✅
nein = ❌
gut = 👍
bitte = 🙏

## A0 Hobbys
Fußball = ⚽
Basketball = 🏀
Tennis = 🎾
Musik = 🎵
Gitarre = 🎸
Klavier = 🎹
Film = 🎬
Spiel = 🎲
Computerspiel = 🎮
Fahrrad = 🚲
lesen = 📖
schreiben = ✍️
singen = 🎤
tanzen = 💃
schwimmen = 🏊
laufen = 🏃
kochen = 🍳
hören = 🎧
reiten = 🏇
telefonieren = 📞
Karten spielen = 🃏
Skateboard fahren = 🛹
Rad fahren = 🚴
cool = 😎

## A0 Meine Familie
Familie = 👪
Oma = 👵
Opa = 👴
Kind = 🧒
Baby = 👶
Mann = 👨
Frau = 👩
groß = nicht klein
klein = nicht groß
lieben = ❤️

## A0 Meine Schultasche
Rucksack = 🎒
Heft = 📓
Buch = 📕
Bleistift = ✏️
Kuli = 🖊️
Füller = 🖋️
Lineal = 📏
Schere = ✂️
Handy = 📱
Schlüssel = 🔑
suchen = 🔎

## A0 Tage und Monate
Montag = Mo
Dienstag = Di
Mittwoch = Mi
Donnerstag = Do
Freitag = Fr
Samstag = Sa
Sonntag = So
Januar = 1. Monat
Februar = 2. Monat
März = 3. Monat
April = 4. Monat
Mai = 5. Monat
Juni = 6. Monat
Juli = 7. Monat
August = 8. Monat
September = 9. Monat
Oktober = 10. Monat
November = 11. Monat
Dezember = 12. Monat
Woche = 7 Tage
Geburtstag = 🎂

## A0 Tiere
Hund = 🐶
Katze = 🐱
Hamster = 🐹
Kaninchen = 🐰
Vogel = 🐦
Papagei = 🦜
Fisch = 🐟
Schildkröte = 🐢
Schlange = 🐍
Maus = 🐭
Pferd = 🐴
Kuh = 🐮
Schwein = 🐷
Schaf = 🐑
Huhn = 🐔
Elefant = 🐘
Löwe = 🦁
Affe = 🐵
Ziege = 🐐
Giraffe = 🦒
Zebra = 🦓
Bär = 🐻
Spinne = 🕷️

## A0 Woher kommst du?
Deutschland = 🇩🇪
Österreich = 🇦🇹
die Schweiz = 🇨🇭
Tschechien = 🇨🇿
die Slowakei = 🇸🇰
Polen = 🇵🇱
die Ukraine = 🇺🇦
Kroatien = 🇭🇷
Litauen = 🇱🇹
Italien = 🇮🇹
Frankreich = 🇫🇷
England = 🏴󠁧󠁢󠁥󠁮󠁧󠁿
Spanien = 🇪🇸
Stadt = 🏙️

## A0 Zahlen und Alter
null = 0
eins = 1
zwei = 2
drei = 3
vier = 4
fünf = 5
sechs = 6
sieben = 7
acht = 8
neun = 9
zehn = 10
elf = 11
zwölf = 12
dreizehn = 13
vierzehn = 14
fünfzehn = 15
sechzehn = 16
siebzehn = 17
achtzehn = 18
neunzehn = 19
zwanzig = 20
Jahr = 12 Monate

## A1 Am Kiosk
Euro = 💶
Zeitung = 📰
Briefmarke = Sie klebt auf der Postkarte.
Postkarte = Du schreibst sie in den Ferien.
Bonbon = 🍬
Pommes = 🍟
Hamburger = 🍔
Honig = 🍯
Becher = 🥤
Tüte = 🛍️
kaufen = 🛒
teuer = Es kostet sehr viel.
billig = Es kostet nicht viel.

## A1 Familie und Berufe
Ärztin = 👩‍⚕️
Koch = 👨‍🍳
Polizist = 👮‍♂️
Informatiker = 👨‍💻
Mechaniker = 👨‍🔧
Krankenhaus = 🏥
Büro = 🏢
Brille = 👓
Bart = 🧔
Zwillinge = Zwei Kinder, ein Geburtstag.
lustig = 🤡
sportlich = 🤸
fleißig = Er arbeitet viel und gern.

## A1 Freizeit und Freunde
Party = 🥳
Einladung = ✉️
Geschenk = 🎁
Kino = 🍿
Stadion = 🏟️
chatten = 💬
anrufen = ☎️
faulenzen = Du machst nichts und das ist schön.
allein = Kein Freund ist da.
Freizeit = Du hast keine Schule und keine Arbeit.

## A1 Gesund und fit
Auge = 👁️
Ohr = 👂
Nase = 👃
Mund = 👄
Zahn = 🦷
Arm = 💪
Hand = ✋
Bein = 🦵
Fuß = 🦶
Finger = ☝️
Fieber = 🤒
krank = 😷
Schnupfen = 🤧
Medikament = 💊
Kopfschmerzen = 🤕
Knie = Es ist in der Mitte vom Bein.
Hals = Dort trägst du einen Schal.
Rücken = Dort trägst du deinen Rucksack.

## A1 In den Ferien
Strand = 🏖️
Berg = ⛰️
Insel = 🏝️
Wald = 🌲
Burg = 🏰
Zelt = ⛺
Foto = 📷
Badehose = 🩳
Badeanzug = 🩱
fliegen = 🛫
wandern = 🥾
Hotel = 🏨
packen = 🧳

## A1 Kleidung und Wetter
Hose = 👖
T-Shirt = 👕
Bluse = 👚
Kleid = 👗
Jacke = 🧥
Schuh = 👟
Stiefel = 👢
Socke = 🧦
Schal = 🧣
Handschuh = 🧤
Regenschirm = ☂️
Sonnenbrille = 🕶️
Sonne = ☀️
Regen = 🌧️
Schnee = ❄️
Wind = 💨
Wolke = ☁️
Mütze = Sie sitzt im Winter auf dem Kopf.
kalt = 🥶
warm = 🥵

## A1 Meine Schule
Schule = 🏫
Lehrer = 👨‍🏫
Lehrerin = 👩‍🏫
Chemie = 🧪
Mathematik = ➗
Kunst = 🎨
Pause = Du hast zehn Minuten frei und isst dein Brot.
Zeugnis = Alle deine Noten stehen dort.
Tafel = Die Lehrerin schreibt mit Kreide auf sie.
Stundenplan = Dort steht: Montag, 8 Uhr, Deutsch.
richtig = ✔️
falsch = ✖️
langweilig = 🥱

## A1 Mein Tag
Nacht = 🌃
Uhr = 🕒
Wecker = ⏰
duschen = 🚿
Zähne putzen = 🪥
schlafen = 😴
fernsehen = 📺
Minute = Sie hat 60 Sekunden.
Stunde = Sie hat 60 Minuten.
Frühstück = Du isst es am Morgen.
Mittagessen = Du isst es um zwölf oder um eins.
Abendessen = Du isst es am Abend.
nie = 0 %
immer = 100 %

## A1 Mein Zimmer
Haus = 🏠
Bad = 🛁
Bett = 🛏️
Stuhl = 🪑
Lampe = 💡
Fenster = 🪟
Tür = 🚪
Fernseher = 📺
Papierkorb = 🗑️
Küche = Dort kochst du.
Schrank = Deine Kleidung wohnt dort.
Regal = Deine Bücher stehen dort.
Teppich = Er liegt im Zimmer unter deinen Füßen.

## A1 Wie komme ich …?
Bus = 🚌
Haltestelle = 🚏
Straßenbahn = 🚋
U-Bahn = 🚇
Zug = 🚆
Auto = 🚗
Taxi = 🚕
Schiff = 🚢
Flugzeug = ✈️
Fahrkarte = 🎫
Kirche = ⛪
Post = 🏤
Bank = 🏦
Brücke = 🌉
links = ⬅️
rechts = ➡️
geradeaus = ⬆️
Straße = 🛣️
Apotheke = Dort kaufst du Medikamente.
Supermarkt = Dort kaufst du Brot, Milch und Obst.
langsam = 🐌
schnell = 🚀

## A2 Beste Freunde
lachen = 😂
weinen = 😭
umarmen = 🤗
böse = 😡
traurig = 😢
glücklich = 😊
Geheimnis = 🤫
lügen = 🤥
Streit = Zwei Freunde sind böse und reden laut.
treu = So ist ein guter Freund: Er bleibt immer bei dir.
schüchtern = So ist ein Mensch, wenn er nicht gern mit neuen Leuten spricht.
neugierig = So ist ein Mensch, wenn er alles wissen will.
ehrlich = So ist ein Mensch, wenn er nicht lügt.

## A2 Einkaufen und Taschengeld
Taschengeld = Du bekommst es von deinen Eltern, zum Beispiel jede Woche.
Portemonnaie = 👛
Geschäft = 🏬
Kassenbon = 🧾
Sparschwein = Ein Tier für dein Geld.
kostenlos = Es kostet 0 Euro.
Kasse = Dort bezahlst du im Supermarkt.
Kunde = Er kauft im Geschäft etwas.
Umkleidekabine = Dort probierst du im Geschäft die Hose an.
Bäckerei = Dort kaufst du Brot und Brötchen.
Buchhandlung = Dort kaufst du Bücher.
sparen = Du gibst dein Geld nicht aus.
leihen = Du gibst einem Freund dein Buch, aber nur für eine Woche.

## A2 Ein Märchen der Brüder Grimm
Prinz = 🤴
Prinzessin = 👸
Hexe = 🧙‍♀️
Wolf = 🐺
Frosch = 🐸
Esel = 🫏
Hahn = 🐓
Krone = 👑
küssen = 😘
Zwerg = Er ist sehr klein und hat oft einen langen Bart.
Riese = Er ist sehr, sehr groß.
König = Er trägt eine Krone und wohnt im Schloss.
Brunnen = Dort holt man im Märchen Wasser.
Schatz = Eine Kiste voll Gold.
reich = So ist ein Mensch mit sehr viel Geld.
arm = So ist ein Mensch ohne Geld.

## A2 Feste in D-A-CH
Weihnachtsbaum = 🎄
Kerze = 🕯️
Feuerwerk = 🎆
Maske = 🎭
Lied = 🎶
Osterei = Es ist bunt und du suchst es im Garten.
Osterhase = Er versteckt im Frühling Eier.
Adventskranz = Er hat vier Kerzen.
Silvester = Das ist der letzte Tag im Jahr.
Heiligabend = Das ist der 24. Dezember.
Gast = Er kommt zu deiner Party.
backen = So macht man einen Kuchen.
verstecken = Du legst etwas an einen geheimen Ort.

## A2 Filme, Serien und Musik
Sänger = 👨‍🎤
Sängerin = 👩‍🎤
romantisch = 💘
gruselig = 👻
Komödie = Ein Film, und alle lachen.
Krimi = Ein Film mit Polizei und Dieben.
Publikum = Diese Leute sitzen im Theater und schauen zu.
Bühne = Dort steht die Band beim Konzert.
Ende = Dann ist der Film vorbei.
Fan = Er liebt eine Band und kennt alle Lieder.
Schauspieler = Er spielt im Film eine Rolle.
Hauptrolle = Die wichtigste Rolle im Film.
Zeichentrickfilm = Ein Film, und alle Figuren sind gezeichnet.

## A2 Handy und Internet
Nachricht = 📩
Notebook = 💻
Akku = 🔋
Ladekabel = 🔌
Bildschirm = 🖥️
Internet = 🌐
Link = 🔗
sicher = 🔒
Passwort = Das ist geheim. Du brauchst es, wenn du dich anmeldest.
löschen = Dann ist die Nachricht weg.
gefährlich = ☠️
Gruppe = 👥
ausdrucken = 🖨️
speichern = 💾

## A2 Mein Traumberuf
Pilot = 👨‍✈️
Feuerwehrmann = 👨‍🚒
Gärtnerin = 👩‍🌾
Wissenschaftlerin = 👩‍🔬
Universität = 🎓
Zahnarzt = Er repariert deine Zähne.
Tierärztin = Sie hilft kranken Hunden und Katzen.
Schriftsteller = Er schreibt Bücher.
Erzieher = Er arbeitet mit kleinen Kindern im Kindergarten.
Lohn = Das Geld für deine Arbeit.
Chef = Er sagt den anderen, was sie machen sollen.
Prüfung = Vor diesem Tag muss man viel lernen.
Zukunft = Morgen, nächstes Jahr und in zehn Jahren.
Praktikum = Schüler arbeiten zwei Wochen in einer Firma und lernen den Beruf kennen.

## A2 Müll und Umwelt
Recycling = ♻️
Baum = 🌳
Pflanze = 🪴
Dose = 🥫
Strom = ⚡
Fabrik = 🏭
reparieren = 🔧
Umwelt = 🌍
sauber = ✨
Mülleimer = Dort wirfst du alte Sachen hinein.
Biomüll = Bananenschalen und altes Gemüse.
Altpapier = Alte Zeitungen und alte Hefte.
Licht = Du machst es an, wenn es dunkel ist.
Heizung = Sie macht das Zimmer im Winter warm.
wegwerfen = Du brauchst etwas nicht mehr, also kommt es in den Müll.

## A2 Stadt oder Land?
Ampel = 🚦
Bauernhof = 🚜
Feld = 🌾
Theater = 🎭
laut = 📢
Spielplatz = 🛝
Landschaft = 🏞️
Stau = Viele Autos stehen auf der Straße und niemand fährt weiter.
Hochhaus = Es ist sehr hoch und hat viele Wohnungen oder Büros.
Nachbar = Er wohnt in der Wohnung neben dir.
Radweg = Hier dürfen nur Fahrräder fahren.
Balkon = Du bist draußen, aber noch in deiner Wohnung.
umziehen = Du packst alles ein und wohnst dann in einer anderen Wohnung.
leer = Es ist nichts drin.

## A2 Unterwegs in Wien
Koffer = 🧳
Schloss = 🏰
Riesenrad = 🎡
Stadtplan = 🗺️
Eintrittskarte = 🎟️
Kaffeehaus = ☕
Denkmal = 🗿
Bahnsteig = Dort wartest du auf den Zug.
Verspätung = Der Zug kommt nicht um 8 Uhr, er kommt um 8:20 Uhr.
Fahrplan = Dort steht, wann der Zug fährt.
Andenken = Du kaufst es in Wien und nimmst es mit nach Hause.
Jugendherberge = Dort können junge Leute billig schlafen.
verpassen = Du kommst zu spät und der Bus ist weg.
sich verlaufen = Du gehst durch die Stadt und weißt nicht mehr, wo du bist.
pünktlich = Du kommst nicht zu spät und nicht zu früh.
Servus! = So sagt man in Österreich „Hallo“ und „Tschüs“.
`;

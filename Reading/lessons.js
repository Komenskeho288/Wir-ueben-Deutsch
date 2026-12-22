/* Texts for the Reading (Lesen) tab. This is the only file you edit to change or add texts.

   level       "A0", "A1" or "A2"
   title       the topic, the same name as in the Vocabulary tab
   headline    the title of this text
   grammar     shown only when "Grammatik zeigen" is on
   text        an empty line starts a new paragraph
   questions   * marks the right answer (the page mixes the order). A picture (emoji) at the start of an answer is shown large.
   words       "der Bruder"                    = the meaning comes from the Vocabulary tab, in the student's language
               ["der Schulhof", "Erklärung"]   = the meaning is a short German explanation
   gaps        "Das [ist](sein) Emil."         = [right answer](clue). Two right answers: [mag/liebt](mögen)
   speaker     "w" (woman) or "m" (man): the voice that reads first. You can leave it out: then it is "w".
   writing     the writing task
   starters    beginnings of sentences that help with writing (you can leave them out) */
const LESSONS = [
{
  id: "essen",
  level: "A0",
  speaker: "m",
  title: "Essen und Trinken",
  headline: "Magst du Suppe?",
  pic: "🍕",
  grammar: ["ich mag", "nicht", "trinken, kochen"],
  intro: "Papa kocht heute. Was mag Theo?",
  text: `Ich bin Theo. Ich habe Hunger. Papa kocht heute.

„Magst du Suppe?“ „Nein, danke.“

„Magst du Salat?“ „Nein, danke.“

„Magst du Fleisch?“ „Heute nicht.“

„Was magst du, Theo?“ „Ich mag Pizza und Eis!“

Papa sagt: „Gut. Das ist eine Pizza.“ Die Pizza ist grün. Das ist Gemüse!

Oh! Die Pizza ist gut. Ich trinke Wasser.`,
  questions: [
    { q: "Wer kocht heute?", options: ["*👨 der Papa", "👩 die Mama", "👴 der Opa"] },
    { q: "Was mag Theo nicht?", options: ["*🍲 Suppe", "🍕 Pizza", "🍦 Eis"] },
    { q: "Was mag Theo?", options: ["*🍕 Pizza", "🥗 Salat", "🍲 Suppe"] },
    { q: "Was ist grün?", options: ["*🍕 die Pizza", "🍦 das Eis", "🍲 die Suppe"] },
    { q: "Wie ist die Pizza?", options: ["*gut", "nicht gut", "alt"] },
    { q: "Was trinkt Theo?", options: ["*Wasser", "Tee", "Milch"] }
  ],
  words: ["der Hunger", "die Suppe", "das Fleisch", "das Gemüse", "das Eis", "trinken"],
  gaps: [
    "Ich [mag](mögen) Pizza.",
    "[Magst](mögen) du Suppe?",
    "Papa [kocht](kochen) heute.",
    "Ich [trinke](trinken) Wasser.",
    "Theo [hat](haben) Hunger.",
    "Die Pizza [ist](sein) gut."
  ],
  writing: "Was magst du? Was magst du nicht? Schreib 3 bis 5 Sätze.",
  starters: ["Ich mag …", "Ich mag … nicht.", "Ich trinke gern …"]
},
{
  id: "farben",
  level: "A0",
  title: "Farben",
  headline: "Mein Bild",
  pic: "🎨",
  grammar: ["ist + Adjektiv", "der, die, das"],
  intro: "Juna malt gern. Aber was ist das?",
  text: `Ich bin Juna. Ich male gern. Meine Lieblingsfarbe ist Blau.

Das ist mein Bild. Der Apfel ist blau. Die Banane ist rosa. Das Pferd ist grün. Die Katze ist lila. Der Hund ist grau.

Mein Bruder fragt: „Nicht rot?“

„Nein“, sage ich. „Nicht heute!“

Mein Bruder sagt: „Sehr schön!“`,
  questions: [
    { q: "Was ist Junas Lieblingsfarbe?", options: ["*🔵 Blau", "🔴 Rot", "🟢 Grün"] },
    { q: "Wie ist der Apfel?", options: ["*blau", "rot", "gelb"] },
    { q: "Wie ist die Banane?", options: ["*rosa", "gelb", "lila"] },
    { q: "Was ist grün?", options: ["*🐴 das Pferd", "🐱 die Katze", "🍎 der Apfel"] },
    { q: "Was ist lila?", options: ["*🐱 die Katze", "🐴 das Pferd", "🍌 die Banane"] },
    { q: "Wie ist das Bild?", options: ["*schön", "hässlich", "schwarz"] }
  ],
  words: ["malen", "die Lieblingsfarbe", "das Bild", "grün", "grau", "schön"],
  gaps: [
    "Ich [male](malen) gern.",
    "[Der](der / die / das) Apfel ist blau.",
    "[Die](der / die / das) Katze ist lila.",
    "[Das](der / die / das) Pferd ist grün.",
    "[Meine](mein) Lieblingsfarbe ist Blau.",
    "Das Bild [ist](sein) schön."
  ],
  writing: "Wie ist dein Fantasie-Bild? Schreib 3 bis 5 Sätze.",
  starters: ["Der Hund ist …", "Die Kuh ist …", "Meine Lieblingsfarbe ist …"]
},
{
  id: "hallo",
  level: "A0",
  title: "Hallo! Ich bin …",
  headline: "Nele ist neu",
  pic: "👋",
  grammar: ["sein", "heißen"],
  intro: "Nele ist neu in der Klasse. Wer sagt Hallo?",
  text: `„Guten Morgen! Ich heiße Nele. Ich bin neu.“

„Hallo, Nele! Ich bin Ben. Wie geht's?“

„Gut, danke! Und wer ist das?“

„Das ist Lotte. Lotte ist meine Freundin. Sie ist nett.“

„Hallo, Lotte!“

„Guten Tag! Mein Name ist Frau Sommer. Wie heißt du?“

„Ich heiße Nele Winter.“

„Winter und Sommer? Super!“

„Tschüs, Nele! Bis bald!“`,
  questions: [
    { q: "Wer ist neu?", options: ["*👧 Nele", "👦 Ben", "👩 Frau Sommer"] },
    { q: "Wie geht es Nele?", options: ["*😀 gut", "😐 nicht so gut", "😢 nicht gut"] },
    { q: "Wer ist Lotte?", options: ["*Bens Freundin", "Bens Mama", "Bens Oma"] },
    { q: "Wie ist Lotte?", options: ["*nett", "neu", "alt"] },
    { q: "Wie heißt die Frau?", options: ["*Frau Sommer", "Frau Winter", "Frau Lotte"] },
    { q: "Wie ist Neles Familienname?", options: ["*❄️ Winter", "☀️ Sommer", "🌷 Frühling"] }
  ],
  words: ["Guten Morgen!", "danke", "die Freundin", "der Name", "Tschüs!", "Bis bald!"],
  gaps: [
    "Ich [heiße](heißen) Nele.",
    "Ich [bin](sein) neu.",
    "Lotte [ist](sein) nett.",
    "Wie [heißt](heißen) du?",
    "[Bist](sein) du Ben?",
    "Wir [sind](sein) Freunde."
  ],
  writing: "Du bist neu in der Klasse. Was sagst du? Schreib 3 bis 5 Sätze.",
  starters: ["Hallo! Ich heiße …", "Ich bin …", "Wie heißt …?"]
},
{
  id: "hobbys",
  level: "A0",
  title: "Hobbys",
  headline: "Meine Band",
  pic: "🎸",
  grammar: ["Verben: ich, du, er, sie, wir", "gern"],
  intro: "Mila und ihre Freunde sind eine Band. Wer macht was?",
  text: `Ich heiße Mila. Mein Hobby ist Musik.

Ich singe gern. Frieda spielt Gitarre. Noah spielt Klavier. Wir sind eine Band!

Mein Bruder Paul singt auch gern. Aber er singt nicht gut. Der Hund singt auch!

„Paul, tanzt du gern?“, frage ich.

„Ja!“, sagt Paul. Er tanzt super. Jetzt singe ich, und Paul tanzt.`,
  questions: [
    { q: "Was ist Milas Hobby?", options: ["*🎵 Musik", "⚽ Sport", "🎮 Computerspiele"] },
    { q: "Was spielt Frieda?", options: ["*🎸 Gitarre", "🎹 Klavier", "🎾 Tennis"] },
    { q: "Was spielt Noah?", options: ["*🎹 Klavier", "🎸 Gitarre", "🏀 Basketball"] },
    { q: "Wer singt nicht gut?", options: ["*Paul", "Mila", "Frieda"] },
    { q: "Was macht Paul sehr gut?", options: ["*🕺 Er tanzt.", "🎤 Er singt.", "🍳 Er kocht."] }
  ],
  words: ["die Musik", "singen", "tanzen", "die Gitarre", "das Klavier", "spielen"],
  gaps: [
    "Ich [singe](singen) gern.",
    "Frieda [spielt](spielen) Gitarre.",
    "Wir [sind](sein) eine Band.",
    "[Tanzt](tanzen) du gern?",
    "Paul [singt](singen) nicht gut.",
    "Wir [spielen](spielen) Fußball."
  ],
  writing: "Was machst du gern? Schreib 3 bis 5 Sätze.",
  starters: ["Mein Hobby ist …", "Ich spiele gern …", "Mein Freund … gern."]
},
{
  id: "familie",
  level: "A0",
  title: "Meine Familie",
  headline: "Das ist meine Familie",
  pic: "👵",
  grammar: ["mein, meine", "sein, heißen", "gern"],
  intro: "Wer ist in Idas Familie?",
  text: `Hallo! Ich bin Ida. Ich bin 13 Jahre alt. Das ist meine Familie.

Meine Mama heißt Karin. Mein Papa heißt Jan. Sie sind nett.

Das ist mein Bruder Emil. Er ist 6 Jahre alt. Er ist klein.

Das ist meine Oma. Sie spielt gern Fußball! Mein Opa kocht gern.

Wer ist das? Das ist mein Hund Bello. Er ist groß!`,
  questions: [
    { q: "Wie alt ist Ida?", options: ["*13 Jahre", "6 Jahre", "30 Jahre"] },
    { q: "Wie heißt die Mama?", options: ["*Karin", "Ida", "Emil"] },
    { q: "Wer ist Emil?", options: ["*👦 der Bruder", "👨 der Papa", "👴 der Opa"] },
    { q: "Was spielt die Oma gern?", options: ["*⚽ Fußball", "🎾 Tennis", "🎸 Gitarre"] },
    { q: "Was macht der Opa gern?", options: ["*🍳 Er kocht.", "🏊 Er schwimmt.", "🕺 Er tanzt."] },
    { q: "Wer ist Bello?", options: ["*🐶 der Hund", "🐱 die Katze", "🐴 das Pferd"] }
  ],
  words: ["die Familie", "der Bruder", "die Oma", "klein", "groß", "kochen"],
  gaps: [
    "Das ist [meine](mein) Familie.",
    "Ich [bin](sein) 13 Jahre alt.",
    "[Mein](mein) Papa heißt Jan.",
    "Mein Bruder [heißt](heißen) Emil.",
    "Meine Oma [spielt](spielen) gern Fußball.",
    "Mein Opa [kocht](kochen) gern."
  ],
  writing: "Wie ist deine Familie? Oder wie ist deine Fantasie-Familie? Schreib 3 bis 5 Sätze.",
  starters: ["Das ist …", "Er heißt …", "Sie ist …", "Mein Opa spielt gern …"]
},
{
  id: "schultasche",
  level: "A0",
  speaker: "m",
  title: "Meine Schultasche",
  headline: "Wo ist mein Heft?",
  pic: "🎒",
  grammar: ["der, die, das", "ein, eine", "mein, meine"],
  intro: "Bens Rucksack ist schwer. Was ist da?",
  text: `Ich bin Ben. Mein Rucksack ist sehr schwer. Was ist da?

Das ist ein Buch. Das ist eine Schere. Das ist mein Mäppchen. Es ist neu.

Und das? Das ist eine Banane. Sie ist alt und schwarz!

Aber wo ist mein Heft? Ich suche. Das Heft ist nicht da.

Mein Hund ist da. Oh nein! Rex, wo ist mein Heft?`,
  questions: [
    { q: "Wie ist der Rucksack?", options: ["*schwer", "leicht", "neu"] },
    { q: "Was ist neu?", options: ["*das Mäppchen", "das Buch", "die Schere"] },
    { q: "Was ist alt?", options: ["*🍌 die Banane", "📕 das Buch", "✂️ die Schere"] },
    { q: "Was sucht Ben?", options: ["*das Heft", "das Mäppchen", "die Schere"] },
    { q: "Wer ist auch da?", options: ["*🐶 der Hund", "🐱 die Katze", "👵 die Oma"] }
  ],
  words: ["der Rucksack", "die Schere", "das Mäppchen", "das Heft", "schwer", "suchen"],
  gaps: [
    "Das ist [ein](ein / eine) Buch.",
    "Das ist [eine](ein / eine) Schere.",
    "[Das](der / die / das) Mäppchen ist neu.",
    "[Der](der / die / das) Rucksack ist schwer.",
    "Ben [sucht](suchen) das Heft.",
    "Wo ist [meine](mein) Banane?"
  ],
  writing: "Was ist in deiner Schultasche? Schreib 3 bis 5 Sätze.",
  starters: ["Das ist mein …", "Das ist meine …", "Es ist neu.", "Er ist alt."]
},
{
  id: "tage",
  level: "A0",
  speaker: "m",
  title: "Tage und Monate",
  headline: "Mein Geburtstag",
  pic: "🎂",
  grammar: ["am, im", "Verb auf Position 2"],
  intro: "Emil hat Geburtstag. Aber wann?",
  text: `Ich bin Emil. Mein Geburtstag ist im Mai. Heute ist Montag.

Am Dienstag spiele ich Fußball. Am Mittwoch spiele ich Gitarre. Am Donnerstag koche ich.

Und am Freitag? Am Freitag ist mein Geburtstag! Ich bin sieben!

Am Samstag ist die Party. Am Sonntag schlafe ich.

Und meine Schwester Ida? Idas Geburtstag ist im Dezember.`,
  questions: [
    { q: "Welcher Tag ist heute?", options: ["*Montag", "Dienstag", "Freitag"] },
    { q: "Was spielt Emil am Dienstag?", options: ["*⚽ Fußball", "🎸 Gitarre", "🎾 Tennis"] },
    { q: "Was macht Emil am Donnerstag?", options: ["*🍳 Er kocht.", "🏊 Er schwimmt.", "🎤 Er singt."] },
    { q: "Emils Geburtstag ist am …", options: ["*Freitag", "Samstag", "Sonntag"] },
    { q: "Was ist am Samstag?", options: ["*🎉 die Party", "🏫 die Schule", "🎬 der Film"] },
    { q: "Idas Geburtstag ist im …", options: ["*Dezember", "Mai", "Januar"] }
  ],
  words: ["der Geburtstag", "heute", "der Dienstag", "der Mittwoch", "der Samstag", "der Dezember"],
  gaps: [
    "Mein Geburtstag ist [im](am / im) Mai.",
    "[Am](am / im) Freitag ist mein Geburtstag.",
    "Die Party ist [am](am / im) Samstag.",
    "Idas Geburtstag ist [im](am / im) Dezember.",
    "Am Mittwoch [spiele](spielen) ich Gitarre.",
    "Heute [ist](sein) Montag."
  ],
  writing: "Wie ist deine Woche? Schreib 3 bis 5 Sätze.",
  starters: ["Am Montag spiele ich …", "Am Samstag …", "Mein Geburtstag ist im …"]
},
{
  id: "tiere",
  level: "A0",
  title: "Tiere",
  headline: "Koko, der Papagei",
  pic: "🦜",
  grammar: ["haben", "ich mag"],
  intro: "Lottes Papagei ist sehr laut.",
  text: `Ich bin Lotte. Ich mag Tiere. Ich habe eine Katze. Ich habe zwei Kaninchen.

Mein Lieblingstier ist Koko. Koko ist mein Papagei. Er ist grün und gelb.

Koko sagt: „Guten Morgen!“ Aber es ist Nacht!

Koko sagt: „Wau, wau!“ Die Katze hat Angst!

Mein Bruder sagt: „Ich mag Fische. Fische sagen nichts!“`,
  questions: [
    { q: "Was hat Lotte?", options: ["*🐱 eine Katze", "🐭 eine Maus", "🐍 eine Schlange"] },
    { q: "Wie viele Kaninchen hat Lotte?", options: ["*zwei", "drei", "eins"] },
    { q: "Was ist Koko?", options: ["*🦜 ein Papagei", "🐱 eine Katze", "🐰 ein Kaninchen"] },
    { q: "Wie ist Koko?", options: ["*grün und gelb", "rot und blau", "schwarz und weiß"] },
    { q: "Was sagt Koko?", options: ["*„Wau, wau!“", "„Tschüs!“", "„Danke!“"] },
    { q: "Was mag der Bruder?", options: ["*🐟 Fische", "🐶 Hunde", "🐴 Pferde"] }
  ],
  words: ["das Tier", "das Lieblingstier", "die Katze", "das Kaninchen", "der Papagei", "der Fisch"],
  gaps: [
    "Ich [habe](haben) eine Katze.",
    "[Hast](haben) du ein Pferd?",
    "Lotte [hat](haben) zwei Kaninchen.",
    "Koko [sagt](sagen): „Guten Morgen!“",
    "Ich [mag](mögen) Tiere.",
    "Koko [ist](sein) grün und gelb."
  ],
  writing: "Was ist dein Lieblingstier? Schreib 3 bis 5 Sätze.",
  starters: ["Mein Lieblingstier ist …", "Es ist …", "Ich habe …", "Ich mag …"]
},
{
  id: "woher",
  level: "A0",
  title: "Woher kommst du?",
  headline: "Vier Freunde im Chat",
  pic: "🌍",
  grammar: ["kommen aus", "wohnen in"],
  intro: "Vier Freunde, vier Länder. Wer kommt woher?",
  text: `Hallo! Ich heiße Leni. Ich komme aus Deutschland. Ich wohne in Berlin.

Ich bin Luis. Ich komme aus Österreich. Ich wohne in Wien.

Mein Name ist Reto. Ich komme aus der Schweiz. Mein Dorf ist klein.

Ich heiße Tereza. Ich wohne in Prag. Prag ist in Tschechien.

Wir sind Freunde. Wir lernen Deutsch und Englisch. Und du? Woher kommst du?`,
  questions: [
    { q: "Woher kommt Leni?", options: ["*aus Deutschland", "aus Österreich", "aus Tschechien"] },
    { q: "Wo wohnt Luis?", options: ["*in Wien", "in Berlin", "in Prag"] },
    { q: "Woher kommt Reto?", options: ["*aus der Schweiz", "aus Deutschland", "aus Österreich"] },
    { q: "Wie ist Retos Dorf?", options: ["*klein", "groß", "neu"] },
    { q: "Wo ist Prag?", options: ["*in Tschechien", "in Österreich", "in der Schweiz"] },
    { q: "Wer sind die vier?", options: ["*Freunde", "Geschwister", "Eltern"] }
  ],
  words: ["kommen", "wohnen", "das Dorf", "die Schweiz", "Tschechien", "Österreich"],
  gaps: [
    "Ich [komme](kommen) aus Deutschland.",
    "Woher [kommst](kommen) du?",
    "Luis [wohnt](wohnen) in Wien.",
    "Tereza [kommt](kommen) aus Tschechien.",
    "Ich [wohne](wohnen) in Berlin.",
    "Wir [sind](sein) Freunde."
  ],
  writing: "Du bist neu im Chat. Schreib 3 bis 5 Sätze. Schreib nicht deine Adresse!",
  starters: ["Ich komme aus …", "Ich wohne in …", "Mein Dorf ist …", "Meine Stadt ist …"]
},
{
  id: "zahlen",
  level: "A0",
  speaker: "m",
  title: "Zahlen und Alter",
  headline: "Wie alt ist Rudi?",
  pic: "🔢",
  grammar: ["Wie alt bist du?", "sein", "Zahlen 0 bis 20"],
  intro: "Finn hat drei Geschwister. Und wer ist Rudi?",
  text: `Hallo! Ich bin Finn. Ich bin vierzehn Jahre alt.

Meine Schwester Jule ist siebzehn. Mein Bruder Tom ist zwölf. Das Baby heißt Maja. Maja ist eins.

Und Rudi? Rudi ist zwanzig. Er ist sehr klein. Rudi ist meine Schildkröte!

Wie alt bist du? Und deine Telefonnummer? Meine Nummer? Null, acht, drei, fünf.`,
  questions: [
    { q: "Wie alt ist Finn?", options: ["*14", "4", "17"] },
    { q: "Wie alt ist Jule?", options: ["*17", "7", "12"] },
    { q: "Wie alt ist Tom?", options: ["*12", "2", "20"] },
    { q: "Wer ist Maja?", options: ["*👶 das Baby", "👩 die Mama", "👵 die Oma"] },
    { q: "Wer ist Rudi?", options: ["*🐢 die Schildkröte", "🐶 der Hund", "🐟 der Fisch"] },
    { q: "Wie ist Finns Nummer?", options: ["*0 8 3 5", "0 5 3 8", "8 0 3 5"] }
  ],
  words: ["vierzehn", "zwölf", "zwanzig", "das Baby", "die Schildkröte", "die Telefonnummer"],
  gaps: [
    "Ich [bin](sein) vierzehn Jahre alt.",
    "Wie alt [bist](sein) du?",
    "Mein Bruder [ist](sein) zwölf.",
    "Fünf und fünf ist [zehn](10).",
    "Das Baby [heißt](heißen) Maja.",
    "Zehn und zwei ist [zwölf](12)."
  ],
  writing: "Wer ist in deiner Familie, und wie alt sind sie? Oder schreib über eine Fantasie-Familie. Schreib 3 bis 5 Sätze. Schreib die Zahlen als Wörter.",
  starters: ["Ich bin … Jahre alt.", "Mein Bruder ist …", "Meine Oma ist …"]
},
{
  id: "kiosk",
  level: "A1",
  title: "Am Kiosk",
  headline: "Sieben Euro",
  pic: "🍟",
  grammar: ["Akkusativ", "nehmen", "möchten"],
  intro: "Jonas und Marie haben Hunger, aber nicht viel Geld.",
  text: `Es ist Freitag, und die Schule ist aus. Jonas und Marie haben Hunger. An der Haltestelle gibt es einen Kiosk.

„Guten Tag! Was möchtet ihr?“, fragt der Verkäufer.

„Ich nehme ein Würstchen mit Senf“, sagt Jonas. „Was kostet das?“ „Drei Euro.“ Jonas hat vier Euro. Super!

Marie möchte Pommes. Die Pommes kosten vier Euro. Aber Marie hat nur drei Euro. Schade!

„Warte“, sagt Jonas. „Ich habe noch einen Euro.“ Jetzt kann Marie die Pommes kaufen. Toll!

„Noch etwas?“, fragt der Verkäufer. „Eine Limonade?“ „Nein, danke. Wir haben kein Geld mehr.“

Der Verkäufer lacht. „Hier sind zwei Becher Wasser. Das Wasser kostet nichts!“

Jonas isst auch ein paar Pommes. Sie schmecken super!`,
  questions: [
    { q: "Wo ist der Kiosk?", options: ["*An der Haltestelle", "In der Schule", "Am Bahnhof"] },
    { q: "Was nimmt Jonas?", options: ["*Ein Würstchen mit Senf", "Einen Hamburger", "Pommes mit Senf"] },
    { q: "Was kostet das Würstchen?", options: ["*Drei Euro", "Vier Euro", "Einen Euro"] },
    { q: "Was möchte Marie?", options: ["*Pommes", "Ein Würstchen", "Kaugummi"] },
    { q: "Was ist Maries Problem?", options: ["*Sie hat nicht genug Geld.", "Sie hat keinen Hunger.", "Sie hat keine Zeit."] },
    { q: "Was bekommt Marie von Jonas?", options: ["*Einen Euro", "Ein Würstchen", "Eine Limonade"] },
    { q: "Warum kaufen sie keine Limonade?", options: ["*Sie haben kein Geld mehr.", "Sie haben keinen Durst.", "Die Limonade schmeckt nicht."] },
    { q: "Was trinken die Freunde?", options: ["*Wasser", "Apfelsaft", "Limonade"] }
  ],
  words: ["der Kiosk", "das Würstchen", "der Senf", "die Pommes", "der Becher", "kosten", "kaufen", "schmecken"],
  gaps: [
    "An der Haltestelle gibt es [einen](ein) Kiosk.",
    "Jonas [nimmt](nehmen) ein Würstchen mit Senf.",
    "Ich habe noch [einen](ein) Euro.",
    "Was [kostet](kosten) das?",
    "Die Pommes [kosten](kosten) vier Euro.",
    "Marie [möchte](möchten) Pommes.",
    "Jetzt [kann](können) Marie die Pommes kaufen.",
    "Wir haben [kein](kein) Geld mehr."
  ],
  writing: "Du hast zehn Euro und bist am Kiosk. Was kaufst du? Schreib 5 bis 7 Sätze.",
  starters: ["Ich nehme einen …", "Das kostet …", "Ich möchte auch …"]
},
{
  id: "berufe",
  level: "A1",
  title: "Familie und Berufe",
  headline: "Mein Vater ist Koch, aber …",
  pic: "👨‍🍳",
  grammar: ["arbeiten als", "mein, sein, ihr"],
  intro: "Klaras Familie hat interessante Berufe.",
  text: `Ich heiße Klara. Meine Familie ist groß und lustig.

Meine Mutter ist Ärztin. Sie arbeitet in einem Krankenhaus. Manchmal muss sie auch in der Nacht arbeiten. Sie ist sehr fleißig.

Mein Vater arbeitet als Koch. Seine Suppen sind bekannt. Aber zu Hause kocht er nie! Zu Hause kocht mein Bruder. Leider kann er nur Spaghetti kochen.

Mein Onkel Uwe ist Fotograf. Er hat blonde Haare und einen Bart. Seine Kinder sind Zwillinge. Sie heißen Nina und Nico. Ihre Haare sind auch blond.

Meine Oma arbeitet nicht mehr. Aber sie ist sehr sportlich. Sie läuft jeden Morgen durch den Park.

Und ich? Ich möchte Köchin werden. Dann gibt es zu Hause nicht immer Spaghetti!`,
  questions: [
    { q: "Was ist Klaras Mutter von Beruf?", options: ["*Ärztin", "Köchin", "Lehrerin"] },
    { q: "Wo arbeitet sie?", options: ["*Im Krankenhaus", "Im Büro", "In der Schule"] },
    { q: "Was macht der Vater zu Hause nie?", options: ["*Kochen", "Schlafen", "Fernsehen"] },
    { q: "Was kann der Bruder kochen?", options: ["*Spaghetti", "Suppe", "Fleisch"] },
    { q: "Wie sieht Onkel Uwe aus?", options: ["*Er hat einen Bart.", "Er hat eine Brille.", "Er hat schwarze Haare."] },
    { q: "Wer sind Nina und Nico?", options: ["*Zwillinge", "Klaras Geschwister", "Klaras Eltern"] },
    { q: "Was macht die Oma jeden Morgen?", options: ["*Sie läuft durch den Park.", "Sie arbeitet im Krankenhaus.", "Sie kocht Suppe."] },
    { q: "Was möchte Klara werden?", options: ["*Köchin", "Ärztin", "Fotografin"] }
  ],
  words: ["die Ärztin", "das Krankenhaus", "der Koch", "der Fotograf", "die Zwillinge", "der Bart", "fleißig", "sportlich"],
  gaps: [
    "Mein Vater [arbeitet](arbeiten) als Koch.",
    "[Meine](mein) Mutter ist Ärztin.",
    "Der Koch ist bekannt. [Seine](sein) Suppen sind gut.",
    "Sie [muss](müssen) auch in der Nacht arbeiten.",
    "Mein Onkel hat [einen](ein) Bart.",
    "Das sind die Zwillinge. [Ihre](ihr) Haare sind blond.",
    "Meine Oma [läuft](laufen) jeden Morgen durch den Park.",
    "Mein Bruder [kann](können) nur Spaghetti kochen."
  ],
  writing: "Was sind die Leute in deiner Familie von Beruf? Du kannst auch eine Familie erfinden. Schreib 5 bis 7 Sätze.",
  starters: ["Mein Onkel arbeitet als …", "Seine Arbeit ist …", "Ich möchte … werden."]
},
{
  id: "freizeit",
  level: "A1",
  speaker: "m",
  title: "Freizeit und Freunde",
  headline: "Kommst du mit?",
  pic: "🎬",
  grammar: ["möchten", "am liebsten", "trennbare Verben"],
  intro: "Luis plant den Samstag. Das ist nicht einfach!",
  text: `Luis schreibt in den Chat: „Hallo, Leute! Am Samstag habe ich Zeit. Kommt ihr mit ins Kino?“

Hanna antwortet: „Tolle Idee! Aber am Nachmittag besuche ich meine Oma. Geht es am Abend?“

„Am Abend kann ich nicht“, schreibt Noah. „Da hat mein Bruder ein Konzert. Und am liebsten gehe ich schwimmen!“

„Das Schwimmbad ist am Samstag zu“, schreibt Luis. „Schade!“

Dann hat Hanna einen Vorschlag. „Heute ist Freitag. Was macht ihr heute?“

„Nichts!“, schreibt Luis. „Ich auch nichts!“, schreibt Noah.

„Super! Dann gehen wir jetzt ins Schwimmbad. Ich rufe Marie an. Vielleicht kommt sie auch mit.“

„Und morgen?“, fragt Luis. „Morgen möchte ich faulenzen“, schreibt Noah. „Aber heute hole ich euch um drei Uhr ab!“`,
  questions: [
    { q: "Was möchte Luis am Samstag machen?", options: ["*Ins Kino gehen", "Ins Schwimmbad gehen", "Seine Oma besuchen"] },
    { q: "Was macht Hanna am Samstagnachmittag?", options: ["*Sie besucht ihre Oma.", "Sie geht ins Konzert.", "Sie geht ins Kino."] },
    { q: "Warum kann Noah am Abend nicht?", options: ["*Sein Bruder hat ein Konzert.", "Er muss lernen.", "Er ist krank."] },
    { q: "Was macht Noah am liebsten?", options: ["*Schwimmen", "Chatten", "Gitarre spielen"] },
    { q: "Welcher Tag ist heute?", options: ["*Freitag", "Samstag", "Sonntag"] },
    { q: "Wohin gehen die Freunde heute?", options: ["*Ins Schwimmbad", "Ins Kino", "Ins Stadion"] },
    { q: "Wen ruft Hanna an?", options: ["*Marie", "Noah", "Ihre Oma"] },
    { q: "Was möchte Noah morgen machen?", options: ["*Faulenzen", "Schwimmen", "Lernen"] }
  ],
  words: ["das Kino", "das Konzert", "das Schwimmbad", "der Vorschlag", "besuchen", "faulenzen", "vielleicht", "schade"],
  gaps: [
    "Morgen [möchte](möchten) ich faulenzen.",
    "Hanna [besucht](besuchen) ihre Oma.",
    "Hanna [ruft](anrufen) Marie an.",
    "[Kommst](mitkommen) du mit ins Kino?",
    "Hanna hat [einen](ein) Vorschlag.",
    "Am Abend [kann](können) ich nicht.",
    "Noah [holt](abholen) die Freunde um drei Uhr ab.",
    "Heute [gehen](gehen) wir ins Schwimmbad."
  ],
  writing: "Was machst du am Wochenende? Schreib eine Nachricht an deine Freunde. Schreib 5 bis 7 Sätze.",
  starters: ["Hallo, Leute! Am Samstag …", "Kommt ihr mit?", "Am liebsten …"]
},
{
  id: "gesund",
  level: "A1",
  speaker: "m",
  title: "Gesund und fit",
  headline: "Ist Ben krank?",
  pic: "🤒",
  grammar: ["Mir tut … weh", "man", "Imperativ"],
  intro: "Heute ist ein Test, und Ben ist krank. Oder nicht?",
  text: `Es ist Montagmorgen. Heute schreibt die Klasse einen Test. Aber Ben liegt im Bett.

„Mama, ich bin krank“, sagt er. „Mir tut der Kopf weh. Und mir tut der Hals weh. Und das Knie!“

„Das Knie auch?“, fragt Mama. „Hast du Fieber?“ „Nein“, sagt Ben leise.

„Gut“, sagt Mama. „Bei Kopfschmerzen muss man im Bett bleiben. Fernsehen ist nicht gut. Spielen ist auch nicht gut. Trink viel Tee und schlaf!“

Ben denkt nach. Heute Nachmittag hat er Fußballtraining. Er trainiert so gern!

„Und das Training?“, fragt er. „Heute nicht“, sagt Mama. „Du bist doch krank.“

Ben steht auf. „Mama! Mein Kopf ist gesund. Mein Hals auch. Wo ist mein Rucksack?“`,
  questions: [
    { q: "Was ist heute in der Schule?", options: ["*Ein Test", "Ein Ausflug", "Ein Konzert"] },
    { q: "Wo ist Ben?", options: ["*Im Bett", "In der Schule", "Beim Training"] },
    { q: "Was tut Ben weh? Er sagt: …", options: ["*Der Kopf, der Hals und das Knie", "Der Bauch und der Rücken", "Die Hand und das Ohr"] },
    { q: "Hat Ben Fieber?", options: ["*Nein", "Ja, ein bisschen", "Ja, viel"] },
    { q: "Was sagt Mama?", options: ["*Man muss im Bett bleiben.", "Man muss joggen.", "Man muss viel essen."] },
    { q: "Was muss Ben trinken?", options: ["*Tee", "Milch", "Kakao"] },
    { q: "Was hat Ben am Nachmittag?", options: ["*Fußballtraining", "Eine Party", "Einen Test"] },
    { q: "Was macht Ben am Ende?", options: ["*Er geht in die Schule.", "Er schläft.", "Er geht zum Arzt."] }
  ],
  words: ["krank", "gesund", "der Kopf", "der Hals", "das Knie", "das Fieber", "die Kopfschmerzen", "trainieren"],
  gaps: [
    "Mir [tut](tun) der Kopf weh.",
    "Mir [tun](tun) die Beine weh.",
    "[Hast](haben) du Fieber?",
    "Man [muss](müssen) im Bett bleiben.",
    "[Trink](trinken) viel Tee, Ben!",
    "Ben [liegt](liegen) im Bett.",
    "Mama [fragt](fragen): „Das Knie auch?“",
    "Heute [schreibt](schreiben) die Klasse einen Test."
  ],
  writing: "Dein Freund ist krank. Was muss er machen? Gib Tipps. Schreib 5 bis 7 Sätze.",
  starters: ["Trink …", "Man muss …", "Bleib …", "Gute Besserung!"]
},
{
  id: "ferien",
  level: "A1",
  title: "In den Ferien",
  headline: "Eine Woche im Zelt",
  pic: "⛺",
  grammar: ["war, hatte", "Perfekt"],
  intro: "Leni schreibt eine Postkarte aus den Ferien.",
  text: `Liebe Oma,

wir sind am See! Letzte Woche war das Wetter leider schlecht. Wir hatten jeden Tag Regen. Das Zelt war nass, und meine Socken waren auch nass.

Ich habe mit Papa Karten gespielt. Mama hat drei Bücher gelesen. Mein Bruder hat nur geschlafen.

Gestern war die Sonne endlich da! Wir haben gebadet, und ich habe viele Fotos gemacht. Dann sind wir in den Wald gegangen.

Am Abend hatten wir Hunger. Aber wo war unser Brot? Wir haben eine Ente gesehen. Sie hatte unser Brot! Das Brot war weg, aber wir haben viel gelacht.

Dann sind wir in die Stadt gefahren. Dort haben wir Pizza gegessen.

Es ist toll hier! Bis bald!

Deine Leni`,
  questions: [
    { q: "Wo ist Lenis Familie?", options: ["*Am See", "Am Meer", "In den Bergen"] },
    { q: "Wie war das Wetter letzte Woche?", options: ["*Schlecht", "Schön und warm", "Sehr heiß"] },
    { q: "Was hat Leni mit Papa gemacht?", options: ["*Karten gespielt", "Bücher gelesen", "Fotos gemacht"] },
    { q: "Was hat der Bruder gemacht?", options: ["*Er hat geschlafen.", "Er hat gelesen.", "Er hat gebadet."] },
    { q: "Wann war die Sonne da?", options: ["*Gestern", "Letzte Woche", "Jeden Tag"] },
    { q: "Wer hatte das Brot?", options: ["*Eine Ente", "Der Bruder", "Ein Hund"] },
    { q: "Was hat die Familie am Abend gegessen?", options: ["*Pizza", "Brot", "Fisch"] },
    { q: "Wie sind Lenis Ferien?", options: ["*Toll", "Langweilig", "Schlecht"] }
  ],
  words: ["der See", "das Zelt", "der Wald", "das Foto", "baden", "gestern", "letzte Woche", "toll"],
  gaps: [
    "Letzte Woche [war](sein) das Wetter schlecht.",
    "Am Abend [hatten](haben) wir Hunger.",
    "Ich habe Karten [gespielt](spielen).",
    "Ich habe viele Fotos [gemacht](machen).",
    "Mama hat drei Bücher [gelesen](lesen).",
    "Wir haben eine Ente [gesehen](sehen).",
    "Wir sind in die Stadt [gefahren](fahren).",
    "Meine Socken [waren](sein) nass."
  ],
  writing: "Schreib eine Postkarte aus den Ferien. Du kannst auch etwas erfinden. Schreib 5 bis 7 Sätze.",
  starters: ["Liebe Oma, … / Lieber Opa, …", "Gestern war …", "Ich habe … gespielt."]
},
{
  id: "kleidung",
  level: "A1",
  speaker: "m",
  title: "Kleidung und Wetter",
  headline: "Im T-Shirt in den Schnee",
  pic: "🧦",
  grammar: ["Akkusativ", "tragen", "Plural"],
  intro: "Noah trägt ein T-Shirt. Aber es ist Winter!",
  text: `Es ist Januar. Die Klasse fährt heute in die Berge. Dort liegt viel Schnee.

Hanna trägt einen Pullover, eine Jacke und Stiefel. Sie hat auch einen Schal und eine Mütze.

Noah trägt ein T-Shirt, eine Jeans und eine Sonnenbrille. „Hast du keine Jacke?“, fragt Hanna. „Nein“, sagt Noah. „Es ist doch warm im Bus!“

Dann sind sie da. Der Wind ist kalt, und es schneit. Noah sagt nichts. Seine Nase ist rot.

Die Lehrerin öffnet ihren Rucksack. „Ich habe noch einen Pullover. Er ist rosa. Und ich habe Handschuhe.“

Noah zieht den Pullover an. Vorne sieht man eine große Katze.

„Sehr bunt!“, sagt Hanna. „Und sehr warm“, sagt Noah. „Machen wir ein Foto?“`,
  questions: [
    { q: "Wohin fährt die Klasse?", options: ["*In die Berge", "Ans Meer", "In den Wald"] },
    { q: "Was trägt Hanna?", options: ["*Einen Pullover und eine Jacke", "Ein T-Shirt und eine Jeans", "Ein Kleid und einen Mantel"] },
    { q: "Was hat Noah nicht?", options: ["*Eine Jacke", "Eine Jeans", "Eine Sonnenbrille"] },
    { q: "Wie ist es im Bus?", options: ["*Warm", "Kalt", "Laut"] },
    { q: "Wie ist das Wetter in den Bergen?", options: ["*Es schneit.", "Es regnet.", "Die Sonne scheint."] },
    { q: "Was hat die Lehrerin im Rucksack?", options: ["*Einen Pullover und Handschuhe", "Eine Mütze und einen Schal", "Eine Jacke und Stiefel"] },
    { q: "Was sieht man auf dem Pullover?", options: ["*Eine Katze", "Einen Hund", "Einen Berg"] },
    { q: "Wie findet Noah den Pullover?", options: ["*Warm", "Teuer", "Zu klein"] }
  ],
  words: ["der Schnee", "die Jacke", "die Mütze", "der Schal", "der Handschuh", "die Sonnenbrille", "kalt", "bunt"],
  gaps: [
    "Hanna [trägt](tragen) einen Pullover.",
    "Hanna hat auch [einen](ein) Schal.",
    "Noah trägt [eine](ein) Sonnenbrille.",
    "Noah hat [keine](kein) Jacke.",
    "Die Lehrerin hat zwei [Handschuhe](Handschuh).",
    "Im Winter tragen wir warme [Socken](Socke).",
    "Noah zieht [den](der) Pullover an.",
    "Die Klasse [fährt](fahren) in die Berge."
  ],
  writing: "Es ist Winter, und du fährst in die Berge. Was trägst du? Wie ist das Wetter? Schreib 5 bis 7 Sätze.",
  starters: ["Ich trage einen …", "Es ist …", "Ich habe auch …"]
},
{
  id: "tag",
  level: "A1",
  title: "Mein Tag",
  headline: "Lotte ist zu früh",
  pic: "⏰",
  grammar: ["trennbare Verben", "um", "Verb auf Position 2"],
  intro: "Lotte steht auf, duscht und läuft. Aber etwas ist falsch.",
  text: `Um halb sieben klingelt der Wecker. Lotte wacht auf. Sie ist müde, aber sie steht auf. Sie duscht und putzt die Zähne.

In der Küche ist es dunkel. „Schlafen alle noch?“, denkt sie. Lotte frühstückt allein. Sie isst ein Brot und trinkt Kakao.

Um halb acht geht sie zur Haltestelle. Kein Bus kommt. Also geht sie zu Fuß. Sie läuft sehr schnell.

Um acht Uhr ist sie da. Aber die Tür ist zu! Wo sind die Schüler? Wo sind die Lehrer?

Lotte ruft Ben an. „Ben, wo seid ihr?“ „Zu Hause“, sagt Ben. „Es ist Samstag! Gute Nacht!“

Lotte geht zurück nach Hause. Dort schläft sie bis zum Mittag.`,
  questions: [
    { q: "Wann klingelt der Wecker?", options: ["*Um 6:30 Uhr", "Um 7:30 Uhr", "Um 8:00 Uhr"] },
    { q: "Was macht Lotte nach dem Duschen?", options: ["*Sie putzt die Zähne.", "Sie schläft.", "Sie räumt auf."] },
    { q: "Wie ist es in der Küche?", options: ["*Dunkel", "Laut", "Warm"] },
    { q: "Was trinkt Lotte?", options: ["*Kakao", "Tee", "Saft"] },
    { q: "Wie kommt Lotte zur Schule?", options: ["*Zu Fuß", "Mit dem Bus", "Mit dem Fahrrad"] },
    { q: "Was ist um acht Uhr das Problem?", options: ["*Die Tür ist zu.", "Der Bus ist voll.", "Der Test ist schwer."] },
    { q: "Wo ist Ben?", options: ["*Zu Hause", "In der Schule", "An der Haltestelle"] },
    { q: "Warum ist keine Schule?", options: ["*Es ist Samstag.", "Der Lehrer ist krank.", "Es sind Ferien."] }
  ],
  words: ["der Wecker", "aufwachen", "aufstehen", "duschen", "frühstücken", "müde", "halb", "zu Hause"],
  gaps: [
    "Lotte [wacht](aufwachen) um halb sieben auf.",
    "Lotte ist müde, aber sie [steht](aufstehen) auf.",
    "Dann [putzt](putzen) sie die Zähne.",
    "Lotte [frühstückt](frühstücken) allein.",
    "Lotte [isst](essen) ein Brot.",
    "Um acht Uhr [ist](sein) sie da.",
    "Lotte [ruft](anrufen) Ben an.",
    "Zu Hause [schläft](schlafen) sie bis zum Mittag."
  ],
  writing: "Wie ist dein Traumtag? Wann stehst du auf? Was machst du dann? Schreib 5 bis 7 Sätze.",
  starters: ["Um … Uhr stehe ich auf.", "Dann …", "Am Nachmittag …", "Am Abend …"]
},
{
  id: "zimmer",
  level: "A1",
  speaker: "m",
  title: "Mein Zimmer",
  headline: "Wo ist mein Handy?",
  pic: "🛏️",
  grammar: ["Ort mit Dativ", "müssen", "Verb auf Position 2"],
  intro: "Theo räumt auf und sucht sein Handy.",
  text: `Ich heiße Theo und ich bin 14 Jahre alt. Mein Zimmer ist klein, aber gemütlich. Das Bett steht neben dem Fenster. Der Schreibtisch steht zwischen dem Schrank und dem Regal. Auf dem Schreibtisch steht eine Lampe.

Heute muss ich mein Zimmer aufräumen. Mama kommt um vier Uhr nach Hause! Meine Bücher liegen auf dem Teppich. Mein T-Shirt liegt auf der Lampe. Und wo ist mein Handy?

Ich suche und suche. Hinter dem Regal finde ich eine alte Pizza. Igitt!

Dann höre ich Musik. Das ist mein Handy! Aber wo? Die Musik kommt aus dem Papierkorb. Dort liegt mein Handy, unter einem Heft.

Um vier Uhr kommt Mama. „Super, Theo! Dein Zimmer ist sehr schön.“ Aber sie schaut nicht unter das Bett. Dort liegen jetzt alle meine Sachen!`,
  questions: [
    { q: "Wie ist Theos Zimmer?", options: ["*Klein und gemütlich", "Groß und hell", "Klein und dunkel"] },
    { q: "Wo steht das Bett?", options: ["*Neben dem Fenster", "Neben der Tür", "Neben dem Schrank"] },
    { q: "Was steht auf dem Schreibtisch?", options: ["*Eine Lampe", "Ein Fernseher", "Ein Computer"] },
    { q: "Was muss Theo heute machen?", options: ["*Er muss sein Zimmer aufräumen.", "Er muss Hausaufgaben machen.", "Er muss Pizza kaufen."] },
    { q: "Wo liegen die Bücher?", options: ["*Auf dem Teppich", "Auf dem Bett", "Im Regal"] },
    { q: "Was findet Theo hinter dem Regal?", options: ["*Eine alte Pizza", "Sein Handy", "Sein T-Shirt"] },
    { q: "Wo ist das Handy?", options: ["*Im Papierkorb", "Im Schrank", "Auf dem Schreibtisch"] },
    { q: "Wo liegen am Ende Theos Sachen?", options: ["*Unter dem Bett", "Im Schrank", "Hinter dem Regal"] }
  ],
  words: ["gemütlich", "der Schrank", "das Regal", "der Teppich", "der Papierkorb", "aufräumen", "zwischen", "hinter"],
  gaps: [
    "Das Bett steht neben [dem](das) Fenster.",
    "Die Lampe steht auf [dem](der) Schreibtisch.",
    "Heute [muss](müssen) Theo sein Zimmer aufräumen.",
    "Die Bücher liegen auf [dem](der) Teppich.",
    "Das T-Shirt liegt auf [der](die) Lampe.",
    "Hinter dem Regal [findet](finden) Theo eine alte Pizza.",
    "Die Musik kommt aus [dem](der) Papierkorb.",
    "Um vier Uhr [kommt](kommen) Mama."
  ],
  writing: "Wie ist dein Traumzimmer? Schreib 5 bis 7 Sätze. Was steht neben dem Bett? Was ist an der Wand?",
  starters: ["Mein Traumzimmer ist …", "Neben dem Bett steht …", "An der Wand ist …"]
},
{
  id: "schule",
  level: "A1",
  title: "Meine Schule",
  headline: "Ein Hund in der Klasse",
  pic: "🏫",
  grammar: ["müssen, können", "kein"],
  intro: "In Friedas Klasse gibt es einen besonderen Schüler.",
  text: `Ich heiße Frieda und gehe in die Klasse 7b. Der Unterricht beginnt um acht Uhr.

Mein Lieblingsfach ist Kunst. Mathematik finde ich schwer. Aber am Dienstag ist Mathe toll. Am Dienstag kommt Otto!

Otto ist kein Lehrer und kein Schüler. Otto ist ein Hund. Er ist der Hund von unserer Lehrerin.

Otto hat Regeln. Er muss leise sein. Er kann neben der Tafel schlafen. Und Hausaufgaben sind kein Essen!

Wir haben auch Regeln. Wir müssen leise sprechen. Wir müssen den Boden sauber machen. In der Pause können wir mit Otto spielen.

Heute schreiben wir einen Test. Alle sind still. Man hört nur Otto. Er schläft und macht „Chrrr“.

Die ganze Klasse lacht. Und der Test? Er ist einfach!`,
  questions: [
    { q: "Wann beginnt der Unterricht?", options: ["*Um acht Uhr", "Um sieben Uhr", "Um neun Uhr"] },
    { q: "Was ist Friedas Lieblingsfach?", options: ["*Kunst", "Mathematik", "Geschichte"] },
    { q: "Wann kommt Otto?", options: ["*Am Dienstag", "Am Montag", "Jeden Tag"] },
    { q: "Wer ist Otto?", options: ["*Ein Hund", "Ein Lehrer", "Ein Schüler"] },
    { q: "Wo kann Otto schlafen?", options: ["*Neben der Tafel", "Unter dem Tisch", "Hinter der Tür"] },
    { q: "Wann kann die Klasse mit Otto spielen?", options: ["*In der Pause", "Im Unterricht", "Am Abend"] },
    { q: "Was macht Otto heute?", options: ["*Er schläft.", "Er spielt.", "Er isst."] },
    { q: "Wie ist der Test?", options: ["*Einfach", "Schwer", "Langweilig"] }
  ],
  words: ["der Unterricht", "das Lieblingsfach", "die Kunst", "die Tafel", "die Pause", "die Hausaufgabe", "der Test", "einfach"],
  gaps: [
    "Der Unterricht [beginnt](beginnen) um acht Uhr.",
    "Otto [muss](müssen) leise sein.",
    "Wir [müssen](müssen) leise sprechen.",
    "In der Pause [können](können) wir mit Otto spielen.",
    "Otto ist [kein](kein) Lehrer.",
    "Heute schreiben wir [einen](ein) Test.",
    "Mathematik [finde](finden) ich schwer.",
    "Otto [schläft](schlafen) neben der Tafel."
  ],
  writing: "Wie ist deine Traumschule? Was kann man dort machen? Was muss man machen? Schreib 5 bis 7 Sätze.",
  starters: ["Der Unterricht beginnt um …", "Man kann …", "Man muss …"]
},
{
  id: "weg",
  level: "A1",
  title: "Wie komme ich …?",
  headline: "Wo ist das Museum?",
  pic: "🗺️",
  grammar: ["Imperativ", "mit + Dativ"],
  intro: "Ein Tourist sucht das Museum. Jule kennt den Weg.",
  text: `Jule steht an der Haltestelle. Ein Mann kommt. Er hat einen großen Rucksack.

„Entschuldigung! Wie komme ich zum Museum? Kann ich mit dem Bus fahren?“

„Nein“, sagt Jule, „gehen Sie zu Fuß. Das ist nicht weit. Gehen Sie hier geradeaus bis zur Kreuzung. Dann gehen Sie links. Dort sehen Sie die Post. Das Museum ist neben der Post.“

„Danke!“, sagt der Mann. Er geht rechts!

„Halt!“, ruft Jule. „Links, nicht rechts!“ Der Mann lacht. „Entschuldigung!“

Zehn Minuten später kommt der Mann zurück. „Ich finde das Museum nicht. Hier ist nur eine Kirche.“

„Kommen Sie“, sagt Jule. „Wir gehen zusammen.“

Fünf Minuten später sind sie da. An der Tür steht: „Montag geschlossen“. Oje! Heute ist Montag.`,
  questions: [
    { q: "Wo steht Jule?", options: ["*An der Haltestelle", "Am Bahnhof", "Am Museum"] },
    { q: "Was sucht der Mann?", options: ["*Das Museum", "Die Post", "Die Kirche"] },
    { q: "Wie kommt man zum Museum?", options: ["*Zu Fuß", "Mit dem Bus", "Mit dem Taxi"] },
    { q: "Was muss der Mann an der Kreuzung machen?", options: ["*Links gehen", "Rechts gehen", "Geradeaus gehen"] },
    { q: "Wo ist das Museum?", options: ["*Neben der Post", "Neben der Kirche", "Hinter der Haltestelle"] },
    { q: "Was findet der Mann?", options: ["*Eine Kirche", "Das Museum", "Die Post"] },
    { q: "Was macht Jule dann?", options: ["*Sie geht mit.", "Sie ruft ein Taxi.", "Sie fährt nach Hause."] },
    { q: "Was ist am Ende das Problem?", options: ["*Das Museum ist zu.", "Das Museum ist zu teuer.", "Das Museum ist zu voll."] }
  ],
  words: ["die Haltestelle", "die Kreuzung", "die Kirche", "das Museum", "geradeaus", "links", "weit", "zu Fuß"],
  gaps: [
    "[Gehen](gehen) Sie geradeaus!",
    "Kann ich mit [dem](der) Bus fahren?",
    "Ich fahre mit [der](die) Straßenbahn.",
    "Wir fahren mit [dem](das) Auto.",
    "Das Museum ist neben [der](die) Post.",
    "Ein Mann [sucht](suchen) das Museum.",
    "[Kommen](kommen) Sie, wir gehen zusammen!",
    "Heute [ist](sein) das Museum zu."
  ],
  writing: "Ein Tourist ist in deiner Stadt. Er sucht den Bahnhof. Was sagst du? Schreib 5 bis 7 Sätze.",
  starters: ["Gehen Sie …", "Dort sehen Sie …", "Der Bahnhof ist neben …"]
},
{
  id: "freunde",
  level: "A2",
  title: "Beste Freunde",
  headline: "Das Geheimnis",
  pic: "🤝",
  grammar: ["weil", "Dativpronomen", "Perfekt"],
  intro: "Hanna hat ein Geheimnis verraten. Was macht Nele?",
  text: `Hanna und Nele sind seit der ersten Klasse beste Freundinnen. Sie erzählen sich alles. Aber letzte Woche hatten sie Streit.

Nele hat Hanna ein Geheimnis erzählt: Sie schreibt Gedichte. Hanna hat die Gedichte super gefunden. Deshalb hat sie ihrer Freundin Marie davon erzählt. Am nächsten Tag hat die ganze Klasse gefragt: „Liest du uns etwas vor?“

Nele war böse, weil Hanna ihr Geheimnis verraten hat. Zwei Tage haben sie nicht gesprochen. Hanna war sehr traurig. „Was soll ich machen?“, hat sie ihre Mutter gefragt. „Sei ehrlich und sprich mit ihr“, hat die Mutter gesagt.

Am Freitag hat Hanna an Neles Tür geklingelt. „Es tut mir leid“, hat sie gesagt. „Ich habe einen Fehler gemacht. Deine Gedichte gefallen mir so gut, aber das war dein Geheimnis.“

Nele hat kurz nachgedacht. Dann hat sie Hanna umarmt. „Ich verzeihe dir. Aber jetzt musst du mir helfen. Die Klasse möchte ein Gedicht hören, und ich bin schüchtern.“

Am Montag haben sie das Gedicht zusammen gelesen. Alle haben geklatscht! „Schreibst du noch ein Gedicht?“, hat Ben gefragt.`,
  questions: [
    { q: "Seit wann sind Hanna und Nele Freundinnen?", options: ["*Seit der ersten Klasse", "Seit letzter Woche", "Seit einem Jahr"] },
    { q: "Was ist Neles Geheimnis?", options: ["*Sie schreibt Gedichte.", "Sie singt in einer Band.", "Sie hat einen Freund."] },
    { q: "Wie hat Hanna die Gedichte gefunden?", options: ["*Super", "Langweilig", "Zu lang"] },
    { q: "Warum war Nele böse?", options: ["*Weil Hanna ihr Geheimnis verraten hat.", "Weil Hanna ihre Gedichte nicht mag.", "Weil Hanna sie nicht besucht hat."] },
    { q: "Wie lange haben sie nicht gesprochen?", options: ["*Zwei Tage", "Eine Woche", "Einen Monat"] },
    { q: "Wer hat Hanna einen Rat gegeben?", options: ["*Ihre Mutter", "Ihre Lehrerin", "Marie"] },
    { q: "Was hat Hanna am Freitag gemacht?", options: ["*Sie ist zu Nele gegangen.", "Sie hat Nele geschrieben.", "Sie hat Nele angerufen."] },
    { q: "Was hat Hanna gesagt?", options: ["*„Es tut mir leid.“", "„Das ist nicht mein Problem.“", "„Du bist egoistisch.“"] },
    { q: "Warum braucht Nele Hilfe?", options: ["*Weil sie schüchtern ist.", "Weil sie krank ist.", "Weil sie das Gedicht nicht findet."] },
    { q: "Was haben die zwei am Montag gemacht?", options: ["*Sie haben ein Gedicht gelesen.", "Sie haben ein Lied gesungen.", "Sie haben wieder gestritten."] }
  ],
  words: [
    ["das Geheimnis", "Das darf niemand wissen."],
    ["der Streit", "Zwei Freunde sind böse und sprechen laut."],
    ["verraten", "ein Geheimnis weitersagen"],
    ["das Gedicht", "ein kurzer Text, oft mit Reimen"],
    ["ehrlich", "Man sagt immer, was wahr ist."],
    ["umarmen", "die Arme um einen Menschen legen"],
    ["schüchtern", "Man spricht nicht gern vor anderen."],
    ["verzeihen", "nicht mehr böse sein"]
  ],
  gaps: [
    "Nele war böse, weil Hanna ihr Geheimnis verraten [hat](haben).",
    "Deine Gedichte gefallen [mir](ich) sehr gut.",
    "Nele sagt: „Hanna, ich verzeihe [dir](du).“",
    "Kannst du [mir](ich) bitte helfen?",
    "Hanna hat einen Fehler [gemacht](machen).",
    "Zwei Tage haben sie nicht [gesprochen](sprechen).",
    "Nele braucht Hilfe, weil sie schüchtern [ist](sein).",
    "Am Montag haben sie ein Gedicht [gelesen](lesen)."
  ],
  writing: "Wie ist ein guter Freund oder eine gute Freundin? Warum ist das wichtig? Schreib 50 bis 70 Wörter.",
  starters: ["Ein guter Freund ist …", "Das ist wichtig, weil …", "Wenn wir Streit haben, …"]
},
{
  id: "maerchen",
  level: "A2",
  title: "Ein Märchen der Brüder Grimm",
  headline: "Die Bremer Stadtmusikanten",
  pic: "🐓",
  grammar: ["Präteritum", "wollen, können"],
  intro: "Ein Esel, ein Hund, eine Katze und ein Hahn gehen nach Bremen.",
  text: `Es war einmal ein alter Esel. Er konnte nicht mehr schwer arbeiten. „Ich gehe nach Bremen“, sagte er. „Dort werde ich Musiker!“

Auf dem Weg fand er einen müden Hund. Dann sah er eine traurige Katze und einen lauten Hahn. Sie waren alle alt, und niemand wollte sie haben. „Kommt mit mir“, sagte der Esel. „Zusammen sind wir eine Band!“

Am Abend kamen sie in einen Wald. Dort sahen sie ein Haus mit Licht. Der Esel ging zum Fenster. Im Haus saßen Räuber am Tisch und hatten viel gutes Essen.

Die Tiere hatten einen Plan. Der Hund stieg auf den Esel. Auf den Hund stieg die Katze. Ganz oben stand der Hahn. Dann machten sie Musik: Alle riefen so laut, wie sie konnten!

Die Räuber hatten große Angst. „Ein Monster!“, riefen sie und liefen schnell weg. Sie kamen nie wieder.

Die vier Freunde gingen ins Haus und aßen sich satt. Die Betten waren warm, und die Küche war groß. Das Haus gefiel ihnen sehr. Nach Bremen gingen sie nicht mehr. Aber Musik machten sie jeden Abend.`,
  questions: [
    { q: "Warum ging der Esel weg?", options: ["*Weil er nicht mehr schwer arbeiten konnte.", "Weil er Hunger hatte.", "Weil er Angst hatte."] },
    { q: "Was wollte der Esel in Bremen werden?", options: ["*Musiker", "Koch", "Räuber"] },
    { q: "Wen fand der Esel zuerst?", options: ["*Den Hund", "Die Katze", "Den Hahn"] },
    { q: "Wie war die Katze?", options: ["*Traurig", "Laut", "Böse"] },
    { q: "Was sahen die Tiere im Wald?", options: ["*Ein Haus mit Licht", "Eine Burg", "Einen Brunnen"] },
    { q: "Wer war im Haus?", options: ["*Räuber", "Musiker", "Eine Hexe"] },
    { q: "Wer stand ganz oben?", options: ["*Der Hahn", "Die Katze", "Der Esel"] },
    { q: "Was machten die Räuber?", options: ["*Sie liefen weg.", "Sie machten auch Musik.", "Sie luden die Tiere ein."] },
    { q: "Was machten die Tiere dann?", options: ["*Sie blieben im Haus.", "Sie gingen nach Bremen.", "Sie gingen nach Hause."] },
    { q: "Was machten sie jeden Abend?", options: ["*Musik", "Pizza", "Sport"] }
  ],
  words: [
    ["der Esel", "ein graues Tier mit langen Ohren"],
    ["der Hahn", "Er ruft am Morgen „Kikeriki!“."],
    ["der Räuber", "Er nimmt anderen Menschen Geld weg."],
    ["der Musiker", "Er macht Musik. Das ist sein Beruf."],
    ["weglaufen", "schnell von einem Ort gehen"],
    ["satt", "Man hat keinen Hunger mehr."],
    ["nie wieder", "nicht noch einmal"],
    ["müde", "Man möchte schlafen."]
  ],
  gaps: [
    "Es [war](sein) einmal ein alter Esel.",
    "Der Esel [ging](gehen) zum Fenster.",
    "Die Tiere [hatten](haben) einen Plan.",
    "Der Esel [sagte](sagen): „Kommt mit mir!“",
    "Dann [sah](sehen) er eine traurige Katze.",
    "Auf dem Weg [fand](finden) der Esel einen Hund.",
    "Die Tiere [machten](machen) laute Musik.",
    "Der Esel [konnte](können) nicht mehr schwer arbeiten."
  ],
  writing: "Schreib ein kurzes Märchen. Wer ist die Hauptperson? Was passiert? Wie ist das Ende? Schreib 50 bis 70 Wörter.",
  starters: ["Es war einmal …", "Eines Tages …", "Am Ende …"]
},
{
  id: "taschengeld",
  level: "A2",
  speaker: "m",
  title: "Einkaufen und Taschengeld",
  headline: "Finn spart",
  pic: "🐷",
  grammar: ["Komparativ", "Adjektive", "Perfekt"],
  intro: "Finn möchte Kopfhörer kaufen. Aber die sind teuer!",
  text: `Finn bekommt jeden Monat 20 Euro Taschengeld. Er möchte neue Kopfhörer, weil seine alten kaputt sind. Seit Januar spart er. Er kauft keine Schokolade und geht nicht ins Kino. Jetzt hat er 60 Euro im Sparschwein.

Am Samstag ist er mit Jule ins Einkaufszentrum gefahren. Im ersten Geschäft hat Finn Kopfhörer von einer bekannten Marke gefunden. Sie waren schick, aber der Preis war hoch: 90 Euro! „Die sind teurer als mein Fahrrad!“, hat Jule gesagt.

Im zweiten Geschäft waren die Kopfhörer billiger. Der Preis war nur 15 Euro. Finn hat sie ausprobiert. Leider war die Musik zu leise.

Dann sind sie in einen kleinen Laden gegangen. Dort verkauft man gebrauchte Sachen. Und da waren sie: die gleichen Kopfhörer wie im ersten Geschäft! Sie waren ein Jahr alt, aber so gut wie neu. Der Preis: 45 Euro.

Finn hat sie sofort gekauft. „Das war ein Schnäppchen!“, hat Jule gesagt. Finn hatte noch 15 Euro. Dafür haben sie zwei Stück Kuchen und Kakao gekauft. Jetzt ist das Sparschwein leer, aber Finn ist glücklich.`,
  questions: [
    { q: "Wie viel Taschengeld bekommt Finn im Monat?", options: ["*20 Euro", "15 Euro", "60 Euro"] },
    { q: "Warum braucht Finn neue Kopfhörer?", options: ["*Weil seine alten kaputt sind.", "Weil Jule neue Kopfhörer hat.", "Weil seine alten zu groß sind."] },
    { q: "Wie viel Geld hat Finn gespart?", options: ["*60 Euro", "90 Euro", "45 Euro"] },
    { q: "Wie waren die Kopfhörer im ersten Geschäft?", options: ["*Schick, aber zu teuer", "Billig, aber zu leise", "Alt und kaputt"] },
    { q: "Was hat Jule über diese Kopfhörer gesagt?", options: ["*Sie sind teurer als ihr Fahrrad.", "Sie sind zu leise.", "Sie sind zu klein."] },
    { q: "Was war im zweiten Geschäft das Problem?", options: ["*Die Musik war zu leise.", "Der Preis war zu hoch.", "Das Geschäft war zu."] },
    { q: "Was verkauft man im kleinen Laden?", options: ["*Gebrauchte Sachen", "Nur neue Sachen", "Kuchen und Kakao"] },
    { q: "Wie alt waren die Kopfhörer im Laden?", options: ["*Ein Jahr", "Zwei Jahre", "Einen Monat"] },
    { q: "Was hat Finn bezahlt?", options: ["*45 Euro", "60 Euro", "15 Euro"] },
    { q: "Was haben Finn und Jule dann gemacht?", options: ["*Sie haben Kuchen gekauft.", "Sie haben ein Fahrrad gekauft.", "Sie haben das Geld gespart."] }
  ],
  words: [
    ["das Taschengeld", "Geld für Kinder von den Eltern"],
    ["sparen", "Geld nicht ausgeben"],
    ["die Kopfhörer", "Damit hört man allein Musik."],
    ["gebraucht", "nicht neu"],
    ["leise", "nicht laut"],
    ["das Schnäppchen", "eine gute Sache für wenig Geld"],
    ["ausprobieren", "testen"],
    ["leer", "Es ist nichts mehr da."]
  ],
  gaps: [
    "Die Kopfhörer im zweiten Geschäft sind [billiger](billig) als im ersten.",
    "Die Kopfhörer sind [teurer](teuer) als Jules Fahrrad.",
    "Im kleinen Laden ist es [schöner](schön) als im Einkaufszentrum.",
    "Der Preis im kleinen Laden ist [besser](gut) als im ersten Geschäft.",
    "Finn hat 60 Euro [gespart](sparen).",
    "Finn hat die Kopfhörer sofort [gekauft](kaufen).",
    "Er braucht neue Kopfhörer, weil seine alten kaputt [sind](sein).",
    "Finn [ist](sein) mit Jule ins Einkaufszentrum gefahren."
  ],
  writing: "Du hast 100 Euro. Was machst du: sparen oder kaufen? Was ist besser, und warum? Schreib 50 bis 70 Wörter.",
  starters: ["Ich möchte … kaufen, weil …", "… ist billiger als …", "Sparen ist besser, weil …"]
},
{
  id: "feste",
  level: "A2",
  title: "Feste in D-A-CH",
  headline: "Mein schönstes Fest",
  pic: "🎄",
  grammar: ["Perfekt", "Zeitangaben"],
  intro: "Drei Jugendliche aus drei Ländern erzählen.",
  text: `Lotte aus Deutschland: Im Dezember bin ich mit meiner Tante nach Nürnberg gefahren. Dort gibt es einen berühmten Weihnachtsmarkt. Er heißt Christkindlesmarkt. Es war kalt, und überall waren Lichter. Wir haben Lebkuchen gegessen und Kinderpunsch getrunken. Ich habe für meine Oma eine Kerze gekauft. Im Zug haben wir dann Weihnachtslieder gesungen.

Reto aus der Schweiz: Mein Lieblingsfest ist die Fasnacht in Basel. Sie beginnt am Montag um vier Uhr morgens! Ich war todmüde. Aber dann sind in der Stadt alle Lichter ausgegangen. Man hat nur die bunten Laternen gesehen und laute Musik gehört. Das war wie ein Traum. Danach haben wir eine heiße Suppe gegessen. Das Fest dauert drei Tage.

Luis aus Österreich: Ich mag Ostern. Am Samstag haben wir Eier bunt gemalt. Am Sonntag haben wir im Garten Eier und Schokolade gesucht. Danach haben wir ein Spiel gespielt. Es heißt Eierpecken. Zwei Personen schlagen ihre Eier zusammen. Wenn dein Ei ganz bleibt, gewinnst du. Mein Opa hat immer gewonnen. Später habe ich sein Ei gesehen. Es war aus Holz!`,
  questions: [
    { q: "Wann war Lotte in Nürnberg?", options: ["*Im Dezember", "Im Januar", "An Ostern"] },
    { q: "Was hat Lotte gegessen?", options: ["*Lebkuchen", "Schokolade", "Eier"] },
    { q: "Für wen hat Lotte eine Kerze gekauft?", options: ["*Für ihre Oma", "Für ihre Tante", "Für ihre Mutter"] },
    { q: "Wann beginnt die Fasnacht in Basel?", options: ["*Am Montag um vier Uhr morgens", "Am Montag um vier Uhr nachmittags", "Am Sonntag um Mitternacht"] },
    { q: "Was hat Reto im Dunkeln gesehen?", options: ["*Bunte Laternen", "Ein Feuerwerk", "Einen Weihnachtsbaum"] },
    { q: "Wie lange dauert die Fasnacht in Basel?", options: ["*Drei Tage", "Einen Tag", "Eine Woche"] },
    { q: "Was hat Luis am Samstag gemacht?", options: ["*Eier gemalt", "Eier gesucht", "Eier verkauft"] },
    { q: "Wo hat Luis die Eier gesucht?", options: ["*Im Garten", "Im Wald", "Im Haus"] },
    { q: "Wann gewinnt man beim Eierpecken?", options: ["*Wenn das Ei ganz bleibt.", "Wenn das Ei kaputt ist.", "Wenn man viele Eier hat."] },
    { q: "Warum hat der Opa immer gewonnen?", options: ["*Sein Ei war aus Holz.", "Sein Ei war sehr groß.", "Er hatte viele Eier."] }
  ],
  words: [
    ["der Weihnachtsmarkt", "Hier kauft man im Dezember Geschenke."],
    ["der Lebkuchen", "ein süßes Essen für Weihnachten"],
    ["die Kerze", "Sie macht Licht und ist oft aus Wachs."],
    ["die Fasnacht", "der Karneval in der Schweiz"],
    ["die Laterne", "eine Lampe für die Straße oder für ein Fest"],
    ["Ostern", "Ein Fest im Frühling mit bunten Eiern."],
    ["gewinnen", "der Beste im Spiel sein"],
    ["das Holz", "Das kommt vom Baum."]
  ],
  gaps: [
    "Lotte [ist](sein) nach Nürnberg gefahren.",
    "Wir haben Lebkuchen [gegessen](essen).",
    "Lotte hat eine Kerze [gekauft](kaufen).",
    "Man hat laute Musik [gehört](hören).",
    "Am Sonntag haben wir Eier [gesucht](suchen).",
    "Der Opa hat immer [gewonnen](gewinnen).",
    "Lotte war [im](am / im / um) Dezember in Nürnberg.",
    "Die Fasnacht beginnt [um](am / im / um) vier Uhr morgens."
  ],
  writing: "Was ist dein Lieblingsfest? Was habt ihr letztes Mal gemacht? Schreib 50 bis 70 Wörter.",
  starters: ["Mein Lieblingsfest ist …", "Am Morgen haben wir …", "Wir haben … gegessen."]
},
{
  id: "filme",
  level: "A2",
  speaker: "m",
  title: "Filme, Serien und Musik",
  headline: "Der Filmabend",
  pic: "🍿",
  grammar: ["dass", "Adjektive", "Perfekt"],
  intro: "Vier Freunde möchten einen Film sehen. Aber welchen?",
  text: `Am Freitag hat Yusuf seine Freunde zum Filmabend eingeladen. Es gab Popcorn und Limonade. Nur eine Frage war offen: Welchen Film sehen wir?

„Ich möchte einen spannenden Krimi sehen“, hat Marie gesagt. „Bitte nicht!“, hat Ben gerufen. „Krimis sind mir zu gruselig. Ich empfehle eine Komödie.“ Leni hat den Kopf geschüttelt. „Ich finde, dass Komödien oft dumm sind. Dokumentarfilme sind interessanter. Es gibt einen neuen Film über Pinguine.“

„Pinguine?“, haben alle gefragt. Sie haben eine halbe Stunde diskutiert. Das Popcorn war schon fast weg.

Dann hatte Yusuf eine Idee. „Wir schreiben alle Filme auf Zettel, und meine kleine Schwester zieht einen.“ Alle waren einverstanden. Seine Schwester hat einen Zettel gezogen und laut gelesen: „Pinguine!“ Leni hat gelacht.

Der Film war eine Überraschung. Er war spannend, weil die Pinguine einen gefährlichen Weg hatten. Und er war lustig: Ein kleiner Pinguin ist immer auf den Bauch gefallen. Yusufs Schwester hat auch zugeschaut. „Ich glaube, dass das mein neuer Lieblingsfilm ist“, hat Ben gesagt.

„Nächsten Freitag sehen wir Teil zwei!“, hat Marie gerufen.`,
  questions: [
    { q: "Wer hat die Freunde eingeladen?", options: ["*Yusuf", "Marie", "Ben"] },
    { q: "Was möchte Marie sehen?", options: ["*Einen Krimi", "Eine Komödie", "Einen Zeichentrickfilm"] },
    { q: "Warum mag Ben keine Krimis?", options: ["*Weil sie zu gruselig sind.", "Weil sie zu lang sind.", "Weil sie zu alt sind."] },
    { q: "Was denkt Leni über Komödien?", options: ["*Sie sind oft dumm.", "Sie sind spannend.", "Sie sind romantisch."] },
    { q: "Wie lange haben die Freunde diskutiert?", options: ["*Eine halbe Stunde", "Eine Stunde", "Zehn Minuten"] },
    { q: "Welche Idee hatte Yusuf?", options: ["*Sie schreiben die Filme auf Zettel.", "Sie gehen ins Kino.", "Sie sehen zwei Filme."] },
    { q: "Wer hat den Zettel gezogen?", options: ["*Yusufs Schwester", "Leni", "Yusuf"] },
    { q: "Welchen Film haben sie gesehen?", options: ["*Den Film über Pinguine", "Den Krimi", "Die Komödie"] },
    { q: "Warum war der Film lustig?", options: ["*Weil ein Pinguin immer gefallen ist.", "Weil die Pinguine gesungen haben.", "Weil Ben geschlafen hat."] },
    { q: "Was machen die Freunde nächsten Freitag?", options: ["*Sie sehen Teil zwei.", "Sie sehen einen Krimi.", "Sie gehen in den Zoo."] }
  ],
  words: [
    ["der Krimi", "ein Film mit Polizei"],
    ["die Komödie", "ein lustiger Film"],
    ["der Dokumentarfilm", "ein Film über echte Tiere, Menschen oder Orte"],
    ["empfehlen", "sagen, dass etwas gut ist"],
    ["spannend", "Man möchte wissen, was kommt."],
    ["gruselig", "Man hat Angst."],
    ["einverstanden sein", "ja sagen"],
    ["der Zettel", "ein kleines Stück Papier"]
  ],
  gaps: [
    "Leni findet, dass Komödien oft dumm [sind](sein).",
    "Ich glaube, dass dieser Film super [ist](sein).",
    "Yusuf hat seine Freunde [eingeladen](einladen).",
    "Sie haben eine halbe Stunde [diskutiert](diskutieren).",
    "Die Schwester hat einen Zettel [gezogen](ziehen).",
    "Marie möchte einen [spannenden](spannend) Krimi sehen.",
    "Ein [kleiner](klein) Pinguin ist auf den Bauch gefallen.",
    "Yusufs Schwester [hat](haben) auch zugeschaut."
  ],
  writing: "Welchen Film oder welche Serie empfiehlst du? Warum? Schreib 50 bis 70 Wörter.",
  starters: ["Ich empfehle …", "Ich finde, dass …", "Der Film ist …, weil …"]
},
{
  id: "handy",
  level: "A2",
  title: "Handy und Internet",
  headline: "Ein Tag ohne Handy",
  pic: "📵",
  grammar: ["Perfekt", "wenn, weil", "sollen, dürfen"],
  intro: "Milas Klasse probiert etwas Neues. Schafft Mila das?",
  text: `Mila ist 14 Jahre alt und hat ihr Handy immer in der Hand. Sie schickt jeden Tag viele Nachrichten und schaut gern Videos. Letzte Woche hat ihre Klasse etwas Neues probiert: einen Tag ohne Handy. Das ist kein Kinderspiel!

Die Regeln sind einfach. Niemand darf das Handy einschalten. Wenn man ein Problem hat, soll man ins Sekretariat gehen.

Am Morgen war Mila nervös. In der Pause hat sie ihre Freundin Frieda gesucht. Ohne Handy war das schwer. Dann hat sie Frieda auf dem Schulhof gefunden. Die zwei haben Karten gespielt und viel gelacht.

Nach der Schule hat Mila den Bus verpasst, weil sie keine Uhr hatte. Also ist sie zu Fuß nach Hause gegangen. Unterwegs hat sie eine kleine Katze gesehen. Ein Foto? Leider nein!

Am Abend hat Mila ihr Handy wieder eingeschaltet: 87 Nachrichten! Sie hat alles gelesen: „Hallo?“, „Wo bist du?“, „Schläfst du?“ Keine Nachricht war wichtig.

Jetzt hat Mila eine neue Regel. Wenn sie Hausaufgaben macht, liegt das Handy in der Küche. „Mein Handy ist toll“, sagt sie. „Aber Karten spielen mit Frieda ist besser.“`,
  questions: [
    { q: "Was macht Mila jeden Tag?", options: ["*Sie schickt viele Nachrichten.", "Sie schreibt viele Briefe.", "Sie geht zu Fuß nach Hause."] },
    { q: "Was hat die Klasse letzte Woche probiert?", options: ["*Einen Tag ohne Handy", "Einen Tag ohne Hausaufgaben", "Eine neue App"] },
    { q: "Was soll man machen, wenn man ein Problem hat?", options: ["*Ins Sekretariat gehen", "Das Handy einschalten", "Nach Hause gehen"] },
    { q: "Wie war Mila am Morgen?", options: ["*Nervös", "Müde", "Krank"] },
    { q: "Wo hat Mila ihre Freundin gefunden?", options: ["*Auf dem Schulhof", "Im Sekretariat", "Im Bus"] },
    { q: "Was haben die zwei in der Pause gemacht?", options: ["*Sie haben Karten gespielt.", "Sie haben Videos geschaut.", "Sie haben Fotos gemacht."] },
    { q: "Warum hat Mila den Bus verpasst?", options: ["*Weil sie keine Uhr hatte.", "Weil sie Karten gespielt hat.", "Weil sie eine Katze gesehen hat."] },
    { q: "Warum hat Mila kein Foto gemacht?", options: ["*Weil sie kein Handy hatte.", "Weil die Katze weg war.", "Weil sie keine Zeit hatte."] },
    { q: "Wie waren die 87 Nachrichten?", options: ["*Nicht wichtig", "Sehr wichtig", "Sehr lang"] },
    { q: "Wo liegt das Handy, wenn Mila Hausaufgaben macht?", options: ["*In der Küche", "Auf dem Schreibtisch", "In der Schultasche"] }
  ],
  words: [
    ["kein Kinderspiel", "nicht leicht"],
    ["niemand", "kein Mensch"],
    ["das Sekretariat", "das Büro in der Schule"],
    ["nervös", "nicht ruhig"],
    ["der Schulhof", "Hier sind die Schüler in der Pause."],
    ["verpassen", "zu spät kommen, und der Bus ist weg"],
    ["unterwegs", "auf dem Weg"],
    ["einschalten", "anmachen"]
  ],
  gaps: [
    "Mila [schickt](schicken) jeden Tag viele Nachrichten.",
    "Niemand [darf](dürfen) das Handy einschalten.",
    "Man [soll](sollen) ins Sekretariat gehen.",
    "In der Pause hat Mila ihre Freundin [gesucht](suchen).",
    "Die zwei haben Karten [gespielt](spielen).",
    "Mila [ist](sein) zu Fuß nach Hause gegangen.",
    "Am Abend hat Mila ihr Handy wieder [eingeschaltet](einschalten).",
    "Wenn Mila Hausaufgaben [macht](machen), liegt das Handy in der Küche."
  ],
  writing: "Ein Tag ohne Handy: Was machst du? Was ist leicht, und was ist schwer? Schreib 50 bis 70 Wörter.",
  starters: ["Am Morgen …", "Wenn ich kein Handy habe, …", "Das ist schwer, weil …"]
},
{
  id: "traumberuf",
  level: "A2",
  title: "Mein Traumberuf",
  headline: "Drei Tage beim Tierarzt",
  pic: "🐾",
  grammar: ["möchte … werden", "weil", "Perfekt"],
  intro: "Klara mag Tiere. Ist Tierärztin der richtige Beruf für sie?",
  text: `Klara ist 15 und möchte Tierärztin werden, weil sie Tiere liebt. Im Oktober hat sie ein Praktikum bei einem Tierarzt gemacht. Es hat drei Tage gedauert.

Am ersten Tag musste Klara vor allem putzen. „Das gehört auch zum Beruf“, hat Doktor Wolf gesagt. Klara war ein bisschen enttäuscht.

Am zweiten Tag ist ein Mann mit einem Papagei gekommen. Der Papagei war krank und hat nicht mehr gesprochen. Klara hat ruhig mit ihm geredet. Plötzlich hat der Papagei „Dummkopf!“ gerufen. Alle haben gelacht, und der Mann war sehr froh.

Am dritten Tag war es stressig. Ein Hund hatte Schmerzen am Bein. Klara musste ihn halten. Sie hatte Angst, aber sie hat es geschafft. „Du hast starke Nerven“, hat Doktor Wolf gesagt. „Das ist wichtig.“ Am Abend war Klara sehr stolz.

Jetzt weiß Klara: Der Beruf ist anstrengend. Man muss lange studieren und manchmal auch am Wochenende arbeiten. Trotzdem ist es ihr Traumberuf. „Ich lerne jetzt mehr Biologie“, sagt sie. „Und ich übe zu Hause. Unsere Katze findet das leider nicht so gut.“`,
  questions: [
    { q: "Was möchte Klara werden?", options: ["*Tierärztin", "Lehrerin", "Köchin"] },
    { q: "Warum möchte sie das?", options: ["*Weil sie Tiere liebt.", "Weil ihre Mutter das macht.", "Weil sie viel Geld verdienen möchte."] },
    { q: "Wie lange hat das Praktikum gedauert?", options: ["*Drei Tage", "Drei Wochen", "Drei Monate"] },
    { q: "Was hat Klara am ersten Tag gemacht?", options: ["*Sie hat geputzt.", "Sie hat einen Hund gehalten.", "Sie hat mit dem Papagei geredet."] },
    { q: "Was war mit dem Papagei los?", options: ["*Er hat nicht mehr gesprochen.", "Er hat zu laut gesungen.", "Er ist weggeflogen."] },
    { q: "Warum haben alle gelacht?", options: ["*Weil der Papagei „Dummkopf!“ gerufen hat.", "Weil der Mann „Dummkopf!“ gerufen hat.", "Weil Klara Angst hatte."] },
    { q: "Was hatte der Hund?", options: ["*Schmerzen am Bein", "Schmerzen am Bauch", "Hunger"] },
    { q: "Was hat Doktor Wolf über Klara gesagt?", options: ["*Sie hat starke Nerven.", "Sie ist zu langsam.", "Sie muss mehr putzen."] },
    { q: "Wie findet Klara den Beruf jetzt?", options: ["*Anstrengend, aber toll", "Langweilig", "Einfach"] },
    { q: "Mit wem übt Klara zu Hause?", options: ["*Mit der Katze", "Mit dem Hund", "Mit dem Papagei"] }
  ],
  words: [
    ["die Tierärztin", "Sie hilft kranken Tieren."],
    ["das Praktikum", "Man probiert ein paar Tage einen Beruf."],
    ["enttäuscht", "traurig, weil etwas nicht so gut ist"],
    ["plötzlich", "sehr schnell, und niemand hat gewartet"],
    ["starke Nerven haben", "ruhig bleiben, wenn es schwer ist"],
    ["anstrengend", "Es macht müde."],
    ["studieren", "an der Universität lernen"],
    ["üben", "etwas oft machen und besser werden"]
  ],
  gaps: [
    "Klara möchte Tierärztin [werden](werden).",
    "Sie macht das Praktikum, weil sie Tiere [liebt](lieben).",
    "Im Oktober hat sie ein Praktikum [gemacht](machen).",
    "Ein Mann [ist](sein) mit einem Papagei gekommen.",
    "Der Papagei hat nicht mehr [gesprochen](sprechen).",
    "Klara hat Angst, weil der Hund Schmerzen [hat](haben).",
    "Man [muss](müssen) lange studieren.",
    "Alle haben [gelacht](lachen)."
  ],
  writing: "Was möchtest du werden? Warum? Was kannst du gut? Schreib 50 bis 70 Wörter.",
  starters: ["Ich möchte … werden, weil …", "Ich kann gut …", "Der Beruf ist …"]
},
{
  id: "umwelt",
  level: "A2",
  speaker: "m",
  title: "Müll und Umwelt",
  headline: "Welche Tonne ist richtig?",
  pic: "♻️",
  grammar: ["man", "müssen, dürfen", "wenn"],
  intro: "Timo möchte den Müll wegwerfen. Aber vor dem Haus sind vier Tonnen!",
  text: `Timo ist acht und besucht eine Woche seine Cousine Leni in Berlin. Am ersten Abend haben sie zusammen gekocht. Danach wollte Timo den Müll wegwerfen. Aber vor dem Haus waren vier Tonnen!

„In die blaue Tonne kommt das Papier“, hat Leni erklärt. „Verpackungen aus Plastik kommen in die gelbe Tonne. Und Obst und Gemüse kommen in die Biotonne. Die vierte Tonne ist für den Rest.“

„Und die Flasche hier?“, hat Timo gefragt. „Die darf man nicht wegwerfen! Für diese Flasche bekommt man im Supermarkt Geld zurück. Das heißt Pfand.“

„Und das Marmeladenglas?“ „Das muss man zum Glascontainer bringen. Er steht an der Ecke. Weißes, braunes und grünes Glas muss man trennen.“

Timo war beeindruckt. „Bei euch braucht man für den Müll ja eine Schule!“ Leni hat gelacht. „Wenn man es ein paar Tage macht, ist es kinderleicht. Und es ist gut für die Umwelt.“

Am letzten Tag hat Timo zehn Flaschen in den Supermarkt gebracht. Für das Geld hat er für Leni und sich zwei Eis gekauft. „Umweltschutz schmeckt gut!“, hat er gesagt.`,
  questions: [
    { q: "Wie lange ist Timo bei Leni?", options: ["*Eine Woche", "Einen Monat", "Ein Wochenende"] },
    { q: "Wie viele Tonnen waren vor dem Haus?", options: ["*Vier", "Zwei", "Zehn"] },
    { q: "Was kommt in die blaue Tonne?", options: ["*Papier", "Plastik", "Glas"] },
    { q: "Wohin kommen Verpackungen aus Plastik?", options: ["*In die gelbe Tonne", "In die blaue Tonne", "In die Biotonne"] },
    { q: "Was kommt in die Biotonne?", options: ["*Obst und Gemüse", "Flaschen", "Papier"] },
    { q: "Was macht man mit der Flasche?", options: ["*Man bringt sie in den Supermarkt.", "Man wirft sie in die gelbe Tonne.", "Man wirft sie in die Biotonne."] },
    { q: "Was bekommt man für die Flasche?", options: ["*Geld", "Ein Eis", "Eine neue Flasche"] },
    { q: "Wo steht der Glascontainer?", options: ["*An der Ecke", "Vor dem Haus", "Im Supermarkt"] },
    { q: "Was muss man mit dem Glas machen?", options: ["*Man muss die Farben trennen.", "Man muss es kaputt machen.", "Man muss es verkaufen."] },
    { q: "Was hat Timo für das Geld gekauft?", options: ["*Zwei Eis", "Zehn Flaschen", "Marmelade"] }
  ],
  words: [
    ["die Tonne", "Hier kommt der Müll hinein."],
    ["die Verpackung", "Darin sind Sachen, wenn man sie kauft."],
    ["wegwerfen", "in den Müll tun"],
    ["trennen", "nicht zusammen lassen"],
    ["das Pfand", "Dieses Geld bekommt man für eine leere Flasche."],
    ["die Umwelt", "Luft, Wasser, Pflanzen und Tiere"],
    ["kinderleicht", "sehr einfach"],
    ["die Ecke", "Hier treffen sich zwei Straßen."]
  ],
  gaps: [
    "Man [muss](müssen) weißes und grünes Glas trennen.",
    "Diese Flasche [darf](dürfen) man nicht wegwerfen.",
    "Für die Flasche [bekommt](bekommen) man Geld.",
    "Wenn man den Müll trennt, [ist](sein) das gut für die Umwelt.",
    "Verpackungen aus Plastik [kommen](kommen) in die gelbe Tonne.",
    "Am ersten Abend haben sie zusammen [gekocht](kochen).",
    "Timo hat zehn Flaschen in den Supermarkt [gebracht](bringen).",
    "Wenn man das Licht [ausmacht](ausmachen), spart man Strom."
  ],
  writing: "Was kann man für die Umwelt machen: zu Hause und in der Schule? Schreib 50 bis 70 Wörter.",
  starters: ["Man muss …", "Man darf nicht …", "Wenn man …, spart man …"]
},
{
  id: "stadtland",
  level: "A2",
  speaker: "m",
  title: "Stadt oder Land?",
  headline: "Der große Tausch",
  pic: "🏙️",
  grammar: ["Komparativ", "dass", "Perfekt"],
  intro: "Zwei Cousins tauschen für eine Woche ihr Zimmer.",
  text: `Jonas wohnt in Hamburg, im fünften Stock. Sein Cousin Paul wohnt auf einem Bauernhof. In den Ferien hatten sie eine Idee. Sie haben für eine Woche ihre Zimmer getauscht!

Paul hat sich auf die Stadt gefreut. Am ersten Tag war er im Kino, im Schwimmbad und in drei Geschäften. „Hier ist alles näher als bei uns“, hat er gesagt. Aber in der Nacht konnte er nicht schlafen. Die Autos waren lauter als seine Kühe.

Jonas hat auf dem Land zuerst nur eins gedacht: Hier ist nichts los! Der nächste Supermarkt ist acht Kilometer entfernt. Um sechs Uhr hat ihn der Hahn geweckt. Aber dann hat er im See gebadet und ist Traktor gefahren. In der Nacht hat er tausend Sterne gesehen. Er findet auch, dass die Luft dort besser ist.

Nach einer Woche haben die zwei telefoniert. „Ich glaube, dass das Leben in der Stadt interessanter ist“, hat Paul gesagt. „Und ich glaube, dass es bei euch schöner ist“, hat Jonas geantwortet.

„Tauschen wir für immer?“ „Nein! Mein Bett ist bequemer!“, haben beide gerufen.`,
  questions: [
    { q: "Wo wohnt Jonas?", options: ["*In Hamburg", "Auf einem Bauernhof", "In einem Dorf"] },
    { q: "Was haben die Cousins getauscht?", options: ["*Ihre Zimmer", "Ihre Fahrräder", "Ihre Handys"] },
    { q: "Wo war Paul am ersten Tag?", options: ["*Im Kino und im Schwimmbad", "Im Museum und im Theater", "Am See und im Wald"] },
    { q: "Warum konnte Paul nicht schlafen?", options: ["*Weil die Autos so laut waren.", "Weil das Bett zu klein war.", "Weil der Hahn so laut war."] },
    { q: "Was hat Jonas zuerst über das Land gedacht?", options: ["*Hier ist es langweilig.", "Hier ist es fantastisch.", "Hier ist es zu laut."] },
    { q: "Wie weit ist der Supermarkt entfernt?", options: ["*Acht Kilometer", "Sechs Kilometer", "Fünf Kilometer"] },
    { q: "Wer hat Jonas geweckt?", options: ["*Der Hahn", "Die Kühe", "Seine Tante"] },
    { q: "Was hat Jonas auf dem Land gemacht?", options: ["*Er hat im See gebadet.", "Er war im Kino.", "Er hat Kühe gekauft."] },
    { q: "Was findet Paul in der Stadt gut?", options: ["*Das Leben ist interessanter.", "Die Luft ist besser.", "Es ist ruhiger."] },
    { q: "Möchten sie für immer tauschen?", options: ["*Nein", "Ja, beide", "Nur Jonas"] }
  ],
  words: [
    ["der Bauernhof", "Hier wohnen Menschen mit Kühen und Schweinen."],
    ["tauschen", "Ich nehme dein Zimmer, du nimmst mein Zimmer."],
    ["der Stock", "ein Teil vom Haus: der erste, der zweite, …"],
    ["Hier ist nichts los!", "Hier ist es langweilig."],
    ["entfernt", "So weit ist es bis dort."],
    ["wecken", "Jemand schläft, und man macht ihn wach."],
    ["die Luft", "Wir brauchen sie jede Minute."],
    ["bequem", "Man sitzt oder liegt gut."]
  ],
  gaps: [
    "Die Autos sind [lauter](laut) als die Kühe.",
    "Die Luft auf dem Land ist [besser](gut) als in der Stadt.",
    "In der Stadt ist alles [näher](nah) als auf dem Land.",
    "Ich glaube, dass das Leben in der Stadt interessanter [ist](sein).",
    "Paul sagt, dass sein Bett [bequemer](bequem) ist.",
    "Die Cousins haben ihre Zimmer [getauscht](tauschen).",
    "Jonas [ist](sein) Traktor gefahren.",
    "Jonas hat im See [gebadet](baden)."
  ],
  writing: "Wo ist das Leben besser: in der Stadt oder auf dem Land? Warum? Schreib 50 bis 70 Wörter.",
  starters: ["Ich glaube, dass …", "In der Stadt ist es … als auf dem Land.", "Ein Vorteil ist, dass …"]
},
{
  id: "wien",
  level: "A2",
  title: "Unterwegs in Wien",
  headline: "In der falschen U-Bahn",
  pic: "🎡",
  grammar: ["Perfekt mit sein", "Präpositionen"],
  intro: "Theos Klasse ist in Wien. Und wo ist Theo?",
  text: `Im Mai ist Theos Klasse nach Wien gefahren. Der Zug ist pünktlich am Hauptbahnhof angekommen. Die Sonne war da, und alle hatten gute Laune.

Zuerst sind alle zum Stephansdom gegangen. Dort kann man auf einen hohen Turm steigen. Es sind 343 Stufen! Theo ist langsam gegangen, und seine Beine haben wehgetan. Aber die Aussicht war toll.

Am Nachmittag wollten alle zum Riesenrad. An der U-Bahn waren viele Menschen. Theo ist schnell eingestiegen. Die Tür ist zugegangen, und dann hat er seine Klasse gesehen. Sie war noch auf dem Bahnsteig! Neben ihm waren nur fremde Leute.

Theo hat seine Lehrerin angerufen. „Bleib ruhig“, hat sie gesagt. „Steig aus und warte auf uns.“ Also ist Theo an der nächsten Station ausgestiegen. Fünf Minuten später ist die Klasse gekommen. „Theo, unser Tourist!“, haben alle gerufen.

Dann sind sie zusammen mit dem Riesenrad gefahren. Es ist fast 65 Meter hoch. Von oben hat Theo die ganze Stadt gesehen. „Von hier finde ich euch immer“, hat er gesagt.

Am Abend sind alle todmüde in die Jugendherberge gekommen.`,
  questions: [
    { q: "Wann war die Klasse in Wien?", options: ["*Im Mai", "Im März", "Im Juni"] },
    { q: "Wie ist die Klasse nach Wien gekommen?", options: ["*Mit dem Zug", "Mit dem Bus", "Mit dem Flugzeug"] },
    { q: "Wie viele Stufen hat der Weg nach oben?", options: ["*343", "433", "65"] },
    { q: "Was hat Theo auf dem Turm gefallen?", options: ["*Die Aussicht", "Die Musik", "Das Essen"] },
    { q: "Was ist an der U-Bahn passiert?", options: ["*Theo ist allein weggefahren.", "Theo hat sein Handy verloren.", "Die U-Bahn war kaputt."] },
    { q: "Was hat Theo dann gemacht?", options: ["*Er hat seine Lehrerin angerufen.", "Er ist zu Fuß gegangen.", "Er hat die Polizei gerufen."] },
    { q: "Wo hat Theo gewartet?", options: ["*An der nächsten Station", "Am Hauptbahnhof", "Am Stephansdom"] },
    { q: "Wie hoch ist das Riesenrad?", options: ["*Fast 65 Meter", "Fast 343 Meter", "Fast 25 Meter"] },
    { q: "Was hat Theo vom Riesenrad gesehen?", options: ["*Die ganze Stadt", "Nur Wolken", "Seine Eltern"] },
    { q: "Wo hat die Klasse geschlafen?", options: ["*In der Jugendherberge", "Im Hotel", "Im Zug"] }
  ],
  words: [
    ["pünktlich", "nicht zu früh und nicht zu spät"],
    ["die Stufe", "ein Teil von einer Treppe"],
    ["die Aussicht", "Das sieht man von oben."],
    ["einsteigen", "in den Zug oder in den Bus gehen"],
    ["aussteigen", "aus dem Zug oder aus dem Bus gehen"],
    ["der Bahnsteig", "Hier wartet man auf den Zug."],
    ["todmüde", "sehr, sehr müde"],
    ["die Jugendherberge", "ein einfaches Hotel für junge Leute"]
  ],
  gaps: [
    "Die Klasse [ist](sein) nach Wien gefahren.",
    "Der Zug ist pünktlich [angekommen](ankommen).",
    "Zuerst sind alle zum Stephansdom [gegangen](gehen).",
    "Theo ist schnell [eingestiegen](einsteigen).",
    "Theo hat seine Lehrerin [angerufen](anrufen).",
    "Fünf Minuten später ist die Klasse [gekommen](kommen).",
    "Dann [sind](sein) sie mit dem Riesenrad gefahren.",
    "Von oben hat Theo die ganze Stadt [gesehen](sehen)."
  ],
  writing: "Du warst mit deiner Klasse in einer Stadt. Was ist passiert? Du kannst auch etwas erfinden. Schreib 50 bis 70 Wörter.",
  starters: ["Wir sind nach … gefahren.", "Zuerst sind wir …", "Dann ist etwas passiert: …"]
}
];

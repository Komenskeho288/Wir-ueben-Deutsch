/* =====================================================================
   The texts for the Listening (Hören) tab. This is the only file you edit.
   ---------------------------------------------------------------------
   Each lesson is one block between { and }, separated by commas.

   id         a short name with no spaces, different for every lesson
   title      the topic (the same names as in Wortschatz)
   level      "A0", "A1" or "A2"
   grammar    grammar points. Students see them only after "Grammatik zeigen".
   intro      one short sentence on the topic card
   speaker    who is talking: "w" (woman, girl) or "m" (man, boy).
              This voice is chosen first. Students can switch.
   text       what students hear. An empty line starts a new paragraph.
              Write numbers as words (dreizehn, not 13).
   questions  the quiz. Put a * in front of the right answer.
              A picture answer: "🐈 = eine Katze". Students see the picture,
              and the words appear when the answer is right.
   finish     a sentence from the text. Students see the part before |
              and type the rest.
   words      optional: single words for the start of the dictation
   dictation  optional: which sentences are dictated, e.g. "1-4, 7".
              Sentences are counted from 1. Leave it out for all sentences.

   IF YOU CHANGE A TEXT: the recording no longer fits, so the page uses the
   device's own German voice until a new recording is made.
   ===================================================================== */
const LESSONS = [

/* ================================ A0 ================================ */
{
  id: "essen-a0",
  title: "Essen und Trinken",
  level: "A0",
  grammar: ["ich mag", "nicht", "gern"],
  intro: "Anton mag Pizza. Und seine Schwester?",
  speaker: "m",
  text: `Hallo! Ich heiße Anton. Ich mag Pizza. Ich mag auch Spaghetti und Eis.

Meine Schwester mag Obst. Sie mag Äpfel und Bananen. Und ich? Ich mag Obst nicht!

Ich trinke gern Kakao. Mama trinkt gern Tee. Und Papa? Papa mag alles!`,
  questions: [
    { q: "Was mag Anton?", options: ["*🍕 = Pizza", "🍎 = Äpfel", "🥦 = Gemüse"] },
    { q: "Was mag Anton auch?", options: ["🥚 = Eier", "*🍝 = Spaghetti", "🧀 = Käse"] },
    { q: "Was mag die Schwester?", options: ["🍫 = Schokolade", "🍝 = Spaghetti", "*🍌 = Bananen"] },
    { q: "Was trinkt Anton gern?", options: ["*Kakao", "Tee", "Wasser"] },
    { q: "Was trinkt Mama gern?", options: ["Milch", "*Tee", "Saft"] },
    { q: "Wer mag alles?", options: ["Mama", "Anton", "*Papa"] }
  ],
  finish: [
    "Ich mag auch | Spaghetti und Eis.",
    "Sie mag | Äpfel und Bananen.",
    "Ich trinke | gern Kakao.",
    "Ich mag | Obst nicht!"
  ],
  words: ["der Kakao", "das Obst", "das Eis", "die Banane", "trinken", "die Schwester"],
  dictation: "3-4, 6, 9-10"
},

{
  id: "farben-a0",
  title: "Farben",
  level: "A0",
  grammar: ["ist + Adjektiv"],
  intro: "Carla malt ein Bild.",
  speaker: "w",
  text: `Hallo, ich bin Carla. Ich male gern. Das ist mein Bild.

Das Haus ist rot. Die Tür ist blau. Die Sonne ist gelb.

Das ist mein Hund. Der Hund ist grün! Grün ist meine Lieblingsfarbe.

Das ist meine Oma. Sie ist klein und lila.`,
  questions: [
    { q: "Wie ist das Haus?", options: ["*🟥 = rot", "🟦 = blau", "🟩 = grün"] },
    { q: "Wie ist die Tür?", options: ["🟥 = rot", "🟨 = gelb", "*🟦 = blau"] },
    { q: "Wie ist die Sonne?", options: ["🟧 = orange", "*🟨 = gelb", "🟥 = rot"] },
    { q: "Was ist grün?", options: ["*🐕 = der Hund", "🏠 = das Haus", "🌞 = die Sonne"] },
    { q: "Was ist Carlas Lieblingsfarbe?", options: ["Lila", "Blau", "*Grün"] },
    { q: "Wer ist lila?", options: ["der Hund", "*die Oma", "Carla"] }
  ],
  finish: [
    "Das ist | mein Bild.",
    "Die Sonne | ist gelb.",
    "Grün ist | meine Lieblingsfarbe.",
    "Sie ist | klein und lila."
  ],
  words: ["rot", "blau", "gelb", "grün", "das Bild", "die Farbe"],
  dictation: "2, 4-5, 9, 11"
},

{
  id: "hallo-a0",
  title: "Hallo! Ich bin …",
  level: "A0",
  grammar: ["sein", "heißen"],
  intro: "Kian zeigt seine Klasse.",
  speaker: "m",
  text: `Guten Morgen! Ich bin Kian. Und wie heißt du?

Das ist meine Klasse. Das ist Romy. Romy ist nett. Das ist Oskar. Oskar ist mein Freund.

Und das ist Frau Berger. Sie ist die Lehrerin. Frau Berger sagt: „Guten Tag!“ Oskar sagt: „Gute Nacht!“ Oskar ist müde.`,
  questions: [
    { q: "Wie heißt der Junge?", options: ["*Kian", "Romy", "Berger"] },
    { q: "Wer ist nett?", options: ["Kian", "*Romy", "Oskar"] },
    { q: "Wer ist Kians Freund?", options: ["*Oskar", "Romy", "Herr Berger"] },
    { q: "Wer ist Frau Berger?", options: ["👵 = die Oma", "👩‍⚕️ = die Ärztin", "*👩‍🏫 = die Lehrerin"] },
    { q: "Was sagt Oskar?", options: ["Guten Morgen!", "*Gute Nacht!", "Guten Tag!"] },
    { q: "Wie ist Oskar?", options: ["😡 = böse", "😀 = froh", "*😴 = müde"] }
  ],
  finish: [
    "Und wie | heißt du?",
    "Das ist | meine Klasse.",
    "Oskar ist | mein Freund.",
    "Sie ist | die Lehrerin."
  ],
  words: ["der Freund", "die Klasse", "die Lehrerin", "der Name", "nett", "müde"],
  dictation: "2-3, 6, 8, 13"
},

{
  id: "hobbys-a0",
  title: "Hobbys",
  level: "A0",
  grammar: ["Verben", "gern"],
  intro: "Selma und ihre Familie haben tolle Hobbys.",
  speaker: "w",
  text: `Hallo! Ich bin Selma. Ich spiele Gitarre. Ich singe auch gern.

Mein Bruder heißt Linus. Er spielt gern Fußball. Meine Schwester tanzt gern. Und Mama kocht gern.

Und mein Opa? Er spielt gern Computerspiele! Mein Opa ist cool.

Was machst du gern?`,
  questions: [
    { q: "Was spielt Selma?", options: ["🎹 = Klavier", "*🎸 = Gitarre", "🥁 = Trommel"] },
    { q: "Was macht Selma auch gern?", options: ["*🎤 = singen", "💃 = tanzen", "🏊 = schwimmen"] },
    { q: "Was spielt Linus?", options: ["🎾 = Tennis", "🏀 = Basketball", "*⚽ = Fußball"] },
    { q: "Was macht die Schwester gern?", options: ["*💃 = tanzen", "🚴 = Rad fahren", "📖 = lesen"] },
    { q: "Wer kocht gern?", options: ["Papa", "*Mama", "Opa"] },
    { q: "Was spielt Opa gern?", options: ["Karten", "Fußball", "*Computerspiele"] }
  ],
  finish: [
    "Ich singe | auch gern.",
    "Er spielt | gern Fußball.",
    "Meine Schwester | tanzt gern.",
    "Mein Opa | ist cool."
  ],
  words: ["die Gitarre", "der Fußball", "das Hobby", "singen", "tanzen", "kochen"],
  dictation: "3-4, 8, 10-11"
},

{
  id: "familie-a0",
  title: "Meine Familie",
  level: "A0",
  grammar: ["mein, meine", "haben"],
  intro: "Moritz hat zwei Schwestern.",
  speaker: "m",
  text: `Hallo, ich bin Moritz. Das ist meine Familie. Meine Mutter heißt Anja. Mein Vater heißt Jan.

Ich habe zwei Schwestern. Sie heißen Pia und Ella. Pia ist zehn Jahre alt. Ella ist ein Baby. Sie ist klein, aber sehr laut!

Meine Oma heißt Rosa. Sie ist nett. Ich liebe meine Familie.`,
  questions: [
    { q: "Wie heißt der Vater?", options: ["Moritz", "*Jan", "Anja"] },
    { q: "Was hat Moritz?", options: ["*zwei Schwestern", "zwei Brüder", "eine Schwester"] },
    { q: "Wie alt ist Pia?", options: ["2", "12", "*10"] },
    { q: "Wer ist Ella?", options: ["*👶 = ein Baby", "👵 = die Oma", "👩 = die Mutter"] },
    { q: "Wie ist Ella?", options: ["groß und laut", "*klein und laut", "klein und leise"] },
    { q: "Wie heißt die Oma?", options: ["Pia", "Anja", "*Rosa"] }
  ],
  finish: [
    "Das ist | meine Familie.",
    "Ich habe | zwei Schwestern.",
    "Ella ist | ein Baby.",
    "Ich liebe | meine Familie."
  ],
  words: ["die Mutter", "der Vater", "die Schwester", "die Oma", "das Baby", "klein"],
  dictation: "2, 5, 7-8, 12"
},

{
  id: "schultasche-a0",
  title: "Meine Schultasche",
  level: "A0",
  grammar: ["der, die, das", "ein, eine"],
  intro: "Was ist in Gretas Schultasche?",
  speaker: "w",
  text: `Hallo, ich bin Greta. Das ist meine Schultasche. Sie ist neu und blau.

Das ist mein Heft. Das Heft ist grün. Mein Bleistift ist klein. Mein Mäppchen ist rot. Die Schere ist alt.

Und was ist das? Das ist ein Brötchen! Das Brötchen ist auch alt. Sehr alt!`,
  questions: [
    { q: "Wie ist die Schultasche?", options: ["alt und blau", "neu und rot", "*neu und blau"] },
    { q: "Wie ist das Heft?", options: ["*🟩 = grün", "🟦 = blau", "🟨 = gelb"] },
    { q: "Was ist klein?", options: ["✂️ = die Schere", "*✏️ = der Bleistift", "📘 = das Buch"] },
    { q: "Wie ist das Mäppchen?", options: ["⬛ = schwarz", "🟩 = grün", "*🟥 = rot"] },
    { q: "Was ist auch da?", options: ["*ein Brötchen", "ein Apfel", "ein Ei"] },
    { q: "Wie ist das Brötchen?", options: ["gut", "*alt", "neu"] }
  ],
  finish: [
    "Sie ist | neu und blau.",
    "Das Heft | ist grün.",
    "Mein Mäppchen | ist rot.",
    "Das ist | ein Brötchen!"
  ],
  words: ["das Heft", "der Bleistift", "die Schere", "das Mäppchen", "neu", "alt"],
  dictation: "3, 5-6, 8, 10"
},

{
  id: "tage-a0",
  title: "Tage und Monate",
  level: "A0",
  grammar: ["am, im"],
  intro: "Was macht Jakob am Montag?",
  speaker: "m",
  text: `Hallo, ich bin Jakob. Heute ist Montag. Am Montag spiele ich Fußball. Am Dienstag spiele ich Gitarre. Am Mittwoch koche ich mit Oma.

Am Samstag ist mein Geburtstag! Mein Geburtstag ist im Mai. Meine Freunde kommen auch.

Und am Sonntag? Am Sonntag bin ich müde.`,
  questions: [
    { q: "Was macht Jakob am Montag?", options: ["🎸 = Gitarre spielen", "*⚽ = Fußball spielen", "🏊 = schwimmen"] },
    { q: "Wann spielt Jakob Gitarre?", options: ["*am Dienstag", "am Donnerstag", "am Freitag"] },
    { q: "Was macht Jakob am Mittwoch?", options: ["💃 = tanzen", "📖 = lesen", "*🍳 = kochen"] },
    { q: "Wann ist der Geburtstag?", options: ["am Montag", "*am Samstag", "am Sonntag"] },
    { q: "In welchem Monat ist das?", options: ["im März", "im Juni", "*im Mai"] },
    { q: "Wie ist Jakob am Sonntag?", options: ["*😴 = müde", "😡 = böse", "😢 = traurig"] }
  ],
  finish: [
    "Heute | ist Montag.",
    "Am Dienstag | spiele ich Gitarre.",
    "Mein Geburtstag | ist im Mai.",
    "Am Sonntag | bin ich müde."
  ],
  words: ["der Montag", "der Dienstag", "der Mittwoch", "der Samstag", "der Mai", "der Geburtstag"],
  dictation: "2, 4-5, 7, 10"
},

{
  id: "woher-a0",
  title: "Woher kommst du?",
  level: "A0",
  grammar: ["kommen aus", "wohnen in"],
  intro: "Elif hat Freunde aus vielen Ländern.",
  speaker: "w",
  text: `Hallo! Ich bin Elif. Ich komme aus Deutschland. Ich wohne in Berlin. Berlin ist sehr groß.

Mein Freund heißt Pavel. Er kommt aus Tschechien. Er wohnt in Prag.

Meine Freundin heißt Nora. Sie kommt aus Österreich. Sie wohnt in Wien.

Mein Cousin kommt aus Polen. Und woher kommst du?`,
  questions: [
    { q: "Woher kommt Elif?", options: ["*aus Deutschland", "aus Polen", "aus der Schweiz"] },
    { q: "Wo wohnt Elif?", options: ["in Wien", "in Prag", "*in Berlin"] },
    { q: "Wie ist Berlin?", options: ["klein", "*groß", "alt"] },
    { q: "Woher kommt Pavel?", options: ["aus Österreich", "*aus Tschechien", "aus Italien"] },
    { q: "Wo wohnt Nora?", options: ["*in Wien", "in Berlin", "in Prag"] },
    { q: "Wer kommt aus Polen?", options: ["die Freundin", "der Bruder", "*der Cousin"] }
  ],
  finish: [
    "Ich komme | aus Deutschland.",
    "Er wohnt | in Prag.",
    "Sie kommt | aus Österreich.",
    "Und woher | kommst du?"
  ],
  words: ["Deutschland", "Österreich", "Tschechien", "Polen", "wohnen", "kommen"],
  dictation: "3-4, 7, 11, 13"
},

{
  id: "zahlen-a0",
  title: "Zahlen und Alter",
  level: "A0",
  grammar: ["Wie alt bist du?", "haben"],
  intro: "Wie alt ist Hugo?",
  speaker: "m",
  text: `Hallo, ich bin Hugo. Ich bin dreizehn Jahre alt. Und wie alt bist du?

Meine Schwester ist sechzehn. Mein Bruder ist vier. Mein Hund ist zwei Jahre alt.

Ich habe zwölf Bleistifte. Das sind viele!

Meine Telefonnummer ist einfach. Null, sieben, eins, fünf, acht, drei. Bis bald!`,
  questions: [
    { q: "Wie alt ist Hugo?", options: ["12", "*13", "3"] },
    { q: "Wie alt ist die Schwester?", options: ["*16", "6", "17"] },
    { q: "Wie alt ist der Bruder?", options: ["5", "14", "*4"] },
    { q: "Wie alt ist der Hund?", options: ["3", "*2", "12"] },
    { q: "Was hat Hugo?", options: ["*12 Bleistifte", "20 Bleistifte", "2 Bleistifte"] },
    { q: "Wie ist die Telefonnummer?", options: ["0 7 5 1 8 3", "0 6 1 5 8 2", "*0 7 1 5 8 3"] }
  ],
  finish: [
    "Ich bin | dreizehn Jahre alt.",
    "Mein Bruder | ist vier.",
    "Und wie | alt bist du?",
    "Ich habe | zwölf Bleistifte."
  ],
  words: ["eins", "sieben", "zwölf", "dreizehn", "sechzehn", "das Jahr"],
  dictation: "2, 4-5, 7, 11"
},

{
  id: "tiere-a0",
  title: "Tiere",
  level: "A0",
  grammar: ["haben", "ich mag", "ein, eine"],
  intro: "Lotte mag Tiere.",
  speaker: "w",
  text: `Hallo! Ich bin Lotte. Ich habe eine Katze. Sie heißt Mimi. Mimi ist drei Jahre alt. Sie ist schwarz.

Mein Bruder hat ein Kaninchen. Es heißt Bodo. Es ist klein und weiß.

Ich mag Tiere. Mein Lieblingstier ist der Hund. Aber Papa mag Hunde nicht!`,
  questions: [
    { q: "Was hat Lotte?", options: ["*🐈 = eine Katze", "🐕 = einen Hund", "🐎 = ein Pferd"] },
    { q: "Wie alt ist Mimi?", options: ["2", "*3", "8"] },
    { q: "Welche Farbe hat Mimi?", options: ["*⬛ = schwarz", "⬜ = weiß", "🟫 = braun"] },
    { q: "Was hat der Bruder?", options: ["🐹 = einen Hamster", "🐟 = einen Fisch", "*🐇 = ein Kaninchen"] },
    { q: "Wie ist Bodo?", options: ["groß und weiß", "*klein und weiß", "klein und schwarz"] },
    { q: "Was ist Lottes Lieblingstier?", options: ["🐈 = die Katze", "*🐕 = der Hund", "🐇 = das Kaninchen"] }
  ],
  finish: [
    "Ich habe | eine Katze.",
    "Mimi ist drei | Jahre alt.",
    "Es ist klein | und weiß.",
    "Mein Lieblingstier | ist der Hund."
  ],
  words: ["die Katze", "der Hund", "das Kaninchen", "der Bruder", "schwarz", "klein"],
  dictation: "2-4, 9, 10"
},

/* ================================ A1 ================================ */
{
  id: "am-kiosk-a1",
  title: "Am Kiosk",
  level: "A1",
  grammar: ["Akkusativ", "möchten"],
  intro: "Thea hat fünf Euro. Was kauft sie?",
  speaker: "w",
  text: `Ich bin Thea. Nach der Schule gehe ich oft zum Kiosk. Herr Krüger arbeitet dort. Er ist sehr nett.

Heute habe ich fünf Euro. Ich möchte eine Limonade und Chips. Die Limonade kostet zwei Euro. Die Chips kosten einen Euro fünfzig. Das ist nicht teuer. Ich brauche auch eine Postkarte für meine Oma. Sie kostet einen Euro.

Jetzt habe ich noch fünfzig Cent. Da kommt mein Bruder. Er ist sieben. Er möchte ein Eis. Aber das Eis kostet zwei Euro. So viel Geld habe ich nicht. Mein Bruder ist traurig.

Herr Krüger lacht. Er nimmt meine fünfzig Cent. Dann bekommt mein Bruder eine Tüte Bonbons! Jetzt ist er sehr glücklich. Und ich? Ich bekomme ein Bonbon.`,
  questions: [
    { q: "Wann geht Thea oft zum Kiosk?", options: ["vor der Schule", "*nach der Schule", "am Wochenende"] },
    { q: "Wie ist Herr Krüger?", options: ["*nett", "streng", "müde"] },
    { q: "Wie viel Geld hat Thea?", options: ["zwei Euro", "*fünf Euro", "zehn Euro"] },
    { q: "Was kostet die Limonade?", options: ["einen Euro", "einen Euro fünfzig", "*zwei Euro"] },
    { q: "Für wen ist die Postkarte?", options: ["*für die Oma", "für den Bruder", "für Herrn Krüger"] },
    { q: "Was möchte der Bruder?", options: ["eine Limonade", "*ein Eis", "Chips"] },
    { q: "Warum kauft Thea das Eis nicht?", options: ["Das Eis schmeckt nicht.", "Es gibt kein Eis.", "*Sie hat nicht genug Geld."] },
    { q: "Was bekommt der Bruder?", options: ["*eine Tüte Bonbons", "ein Eis", "eine Zeitschrift"] },
    { q: "Was bekommt Thea?", options: ["eine Postkarte", "*ein Bonbon", "fünfzig Cent"] }
  ],
  finish: [
    "Heute habe ich | fünf Euro.",
    "Ich möchte eine | Limonade und Chips.",
    "Das ist | nicht teuer.",
    "Er möchte | ein Eis.",
    "Jetzt ist er | sehr glücklich."
  ],
  dictation: "2, 4-5, 7, 9-10, 15, 18, 22"
},

{
  id: "familie-und-berufe-a1",
  title: "Familie und Berufe",
  level: "A1",
  grammar: ["arbeiten als", "mein, sein, ihr"],
  intro: "Matteo fotografiert seine Familie.",
  speaker: "m",
  text: `Ich heiße Matteo. Meine Familie hat interessante Berufe.

Mein Vater ist Friseur. Er hat lange Haare und einen Bart. Seine Haare schneidet meine Mutter!

Meine Mutter arbeitet in einem Büro. Sie ist Informatikerin. Sie trägt eine Brille und ist sehr fleißig.

Tante Ines arbeitet als Polizistin. Sie ist streng, aber auch lustig. Mein Onkel arbeitet in der Nacht. Er ist Krankenpfleger. Am Tag schläft er.

Ich habe zwei Brüder. Sie sind Zwillinge und erst vier Jahre alt. Sie arbeiten natürlich noch nicht.

Und ich? Ich möchte als Fotograf arbeiten. Ich fotografiere meine Familie jeden Tag. Auch beim Essen! Das findet meine Familie nicht so toll.`,
  questions: [
    { q: "Was ist Matteos Vater?", options: ["Koch", "*Friseur", "Fotograf"] },
    { q: "Wie sieht der Vater aus?", options: ["*Er hat einen Bart.", "Er trägt eine Brille.", "Er hat kurze Haare."] },
    { q: "Wo arbeitet die Mutter?", options: ["in einem Krankenhaus", "in einer Schule", "*in einem Büro"] },
    { q: "Wie ist die Mutter?", options: ["streng", "*fleißig", "sportlich"] },
    { q: "Was ist Tante Ines?", options: ["*Polizistin", "Verkäuferin", "Lehrerin"] },
    { q: "Wann arbeitet der Onkel?", options: ["am Vormittag", "am Nachmittag", "*in der Nacht"] },
    { q: "Wie alt sind die Brüder?", options: ["14", "*4", "7"] },
    { q: "Was möchte Matteo machen?", options: ["*als Fotograf arbeiten", "als Koch arbeiten", "im Büro arbeiten"] },
    { q: "Was macht Matteo jeden Tag?", options: ["Er kocht.", "Er hilft seinem Onkel.", "*Er macht Fotos."] }
  ],
  finish: [
    "Er hat lange | Haare und einen Bart.",
    "Meine Mutter arbeitet | in einem Büro.",
    "Sie ist streng, | aber auch lustig.",
    "Am Tag | schläft er.",
    "Ich möchte als | Fotograf arbeiten."
  ],
  dictation: "1-2, 4, 6, 8, 10-11, 13, 18"
},

{
  id: "freizeit-a1",
  title: "Freizeit und Freunde",
  level: "A1",
  grammar: ["möchten", "können", "trennbare Verben"],
  intro: "Maja spricht eine Nachricht für Linus.",
  speaker: "w",
  text: `Hallo Linus, hier ist Maja. Wie geht's? Am Samstag habe ich Geburtstag. Ich mache eine Party und möchte dich einladen!

Die Party beginnt um drei Uhr. Wir feiern bei uns im Garten. Zuerst essen wir Kuchen. Dann spielen wir Karten und hören Musik. Am Abend sehen wir zusammen einen Film.

Romy und Oskar kommen auch. Mein Bruder kann leider nicht kommen. Er hat am Samstag ein Konzert.

Kannst du deine Gitarre mitbringen? Du spielst so gut! Mein Papa möchte auch singen. Er singt schrecklich, aber sehr gern.

Und noch etwas: Ich brauche kein Geschenk. Aber ich mag Schokolade! Ruf mich bitte heute Abend an. Tschüs!`,
  questions: [
    { q: "Was macht Maja am Samstag?", options: ["Sie geht ins Kino.", "*Sie feiert Geburtstag.", "Sie besucht Oskar."] },
    { q: "Wann beginnt die Party?", options: ["*um drei Uhr", "um zwei Uhr", "um sieben Uhr"] },
    { q: "Wo ist die Party?", options: ["im Jugendclub", "im Wohnzimmer", "*im Garten"] },
    { q: "Was machen sie zuerst?", options: ["Sie hören Musik.", "*Sie essen Kuchen.", "Sie sehen einen Film."] },
    { q: "Wann sehen sie einen Film?", options: ["am Morgen", "am Nachmittag", "*am Abend"] },
    { q: "Wer kann nicht kommen?", options: ["*Majas Bruder", "Romy", "Oskar"] },
    { q: "Was soll Linus mitbringen?", options: ["einen Film", "*seine Gitarre", "einen Kuchen"] },
    { q: "Wer singt gern, aber schrecklich?", options: ["Maja", "Linus", "*Majas Papa"] },
    { q: "Was mag Maja?", options: ["*Schokolade", "Bonbons", "Bücher"] }
  ],
  finish: [
    "Am Samstag habe | ich Geburtstag.",
    "Die Party beginnt | um drei Uhr.",
    "Zuerst essen | wir Kuchen.",
    "Kannst du deine | Gitarre mitbringen?",
    "Am Abend sehen wir | zusammen einen Film."
  ],
  dictation: "1, 3-5, 7-8, 11, 13, 19"
},

{
  id: "gesund-a1",
  title: "Gesund und fit",
  level: "A1",
  grammar: ["Mir tut … weh", "man", "müssen"],
  intro: "Samuel trainiert viel. Aber heute nicht!",
  speaker: "m",
  text: `Hallo! Hier ist Samuel. Mein Hobby ist Sport. Ich trainiere dreimal pro Woche. Am Montag jogge ich im Park. Am Mittwoch und am Freitag gehe ich ins Schwimmbad.

Aber heute kann ich nicht trainieren. Mir tut das Knie weh. Und ich habe Kopfschmerzen. Was kann man da machen?

Meine Mutter ist Ärztin. Sie sagt: „Heute musst du zu Hause bleiben.“ Ich muss viel Wasser trinken. Obst ist auch gut. Und man muss genug schlafen.

Jetzt liege ich im Bett und höre Musik. Meine Katze liegt auf meinem Bauch. Sie schläft den ganzen Tag. Sie trainiert nicht, und sie schwimmt nicht. Aber sie ist immer gesund! Das ist nicht fair.`,
  questions: [
    { q: "Was ist Samuels Hobby?", options: ["*Sport", "Musik", "Kochen"] },
    { q: "Wo joggt Samuel?", options: ["im Wald", "*im Park", "im Stadion"] },
    { q: "Wann geht Samuel ins Schwimmbad?", options: ["am Montag", "am Wochenende", "*am Mittwoch und am Freitag"] },
    { q: "Was tut Samuel weh?", options: ["*das Knie", "der Rücken", "der Bauch"] },
    { q: "Was hat Samuel auch?", options: ["Fieber", "*Kopfschmerzen", "Husten"] },
    { q: "Was ist Samuels Mutter?", options: ["Lehrerin", "Köchin", "*Ärztin"] },
    { q: "Was muss Samuel trinken?", options: ["Tee", "*Wasser", "Milch"] },
    { q: "Was macht Samuel jetzt?", options: ["Er sieht fern.", "Er joggt.", "*Er hört Musik."] },
    { q: "Wo liegt die Katze?", options: ["*auf Samuels Bauch", "unter dem Bett", "auf dem Teppich"] }
  ],
  finish: [
    "Ich trainiere | dreimal pro Woche.",
    "Mir tut | das Knie weh.",
    "Ich muss viel | Wasser trinken.",
    "Jetzt liege ich im Bett | und höre Musik.",
    "Aber sie ist | immer gesund!"
  ],
  dictation: "3-5, 8, 10-11, 13, 17, 20"
},

{
  id: "ferien-a1",
  title: "In den Ferien",
  level: "A1",
  grammar: ["war, hatte", "Perfekt"],
  intro: "Amelie war am Meer. Und wer schläft in der Burg?",
  speaker: "w",
  text: `Hallo, ich bin Amelie. Im Juli war ich mit meiner Familie am Meer. Wir sind mit dem Wohnmobil gefahren. Das Wetter war toll. Wir hatten jeden Tag Sonne.

Am Morgen habe ich im Meer gebadet. Mein Bruder hat am Strand gespielt. Er hat eine Burg aus Sand gebaut. Sie war sehr groß und schön.

Dann ist ein Hund gekommen. Er war müde. Er hat in der Burg geschlafen! Die Burg war kaputt. Mein Bruder war traurig. Aber der Hund war so süß! Ich habe viele Fotos gemacht.

Am Abend haben wir Fisch gegessen. Der Hund hat auch Fisch bekommen. Jetzt sind wir wieder zu Hause. Wir möchten auch einen Hund haben!`,
  questions: [
    { q: "Wann war Amelie am Meer?", options: ["im Juni", "*im Juli", "im August"] },
    { q: "Wie ist die Familie gefahren?", options: ["*mit dem Wohnmobil", "mit dem Zug", "mit dem Schiff"] },
    { q: "Wie war das Wetter?", options: ["Es war kalt.", "Es hat geregnet.", "*Es war toll."] },
    { q: "Was hat Amelie am Morgen gemacht?", options: ["*Sie hat gebadet.", "Sie hat geschlafen.", "Sie ist gewandert."] },
    { q: "Was hat der Bruder gebaut?", options: ["ein Zelt", "*eine Burg", "ein Schiff"] },
    { q: "Wer hat in der Burg geschlafen?", options: ["Amelie", "der Bruder", "*ein Hund"] },
    { q: "Wie war der Bruder dann?", options: ["*traurig", "glücklich", "müde"] },
    { q: "Was hat die Familie am Abend gegessen?", options: ["Pizza", "*Fisch", "Würstchen"] },
    { q: "Was möchten Amelie und ihr Bruder jetzt haben?", options: ["ein Wohnmobil", "eine Katze", "*einen Hund"] }
  ],
  finish: [
    "Das Wetter | war toll.",
    "Wir hatten | jeden Tag Sonne.",
    "Am Morgen habe ich | im Meer gebadet.",
    "Er hat in der | Burg geschlafen!",
    "Ich habe viele | Fotos gemacht."
  ],
  dictation: "2-4, 6, 8, 12, 14, 16-17"
},

{
  id: "kleidung-a1",
  title: "Kleidung und Wetter",
  level: "A1",
  grammar: ["Akkusativ", "Imperativ"],
  intro: "Johann spricht im Schulradio über das Wetter.",
  speaker: "m",
  text: `Guten Morgen! Hier ist das Schulradio. Mein Name ist Johann. Wie ist das Wetter heute?

Es ist kalt, und es regnet. Am Nachmittag kommt auch Wind. Zieht eine warme Jacke an! Nehmt auch einen Regenschirm mit.

Morgen scheint die Sonne. Aber es ist Herbst. Am Morgen ist es noch kalt. Ihr braucht eine Mütze und einen Schal.

Und was trage ich heute? Ich trage eine schwarze Hose und einen roten Pullover. Meine Schuhe sind neu und bequem. Und meine Socken sind sehr bunt. Eine Socke ist grün, und eine Socke ist gelb. Ist das modern? Natürlich nicht! Ich stehe immer zu spät auf. Dann finde ich meine Socken nicht.

Tschüs und bis morgen!`,
  questions: [
    { q: "Wo spricht Johann?", options: ["im Fernsehen", "*im Schulradio", "im Unterricht"] },
    { q: "Wie ist das Wetter heute?", options: ["*🌧️ = Es regnet.", "☀️ = Die Sonne scheint.", "❄️ = Es schneit."] },
    { q: "Was kommt am Nachmittag?", options: ["Schnee", "Sonne", "*Wind"] },
    { q: "Was soll man heute mitnehmen?", options: ["eine Sonnenbrille", "*einen Regenschirm", "eine Badehose"] },
    { q: "Wann scheint die Sonne?", options: ["*morgen", "heute Abend", "am Wochenende"] },
    { q: "Welche Jahreszeit ist es?", options: ["Winter", "Frühling", "*Herbst"] },
    { q: "Wie ist Johanns Pullover?", options: ["grün", "*rot", "schwarz"] },
    { q: "Wie sind Johanns Schuhe?", options: ["alt", "bunt", "*neu"] },
    { q: "Warum trägt Johann zwei Farben?", options: ["*Er findet seine Socken nicht.", "Er findet das modern.", "Er hat kein Geld."] }
  ],
  finish: [
    "Es ist kalt, | und es regnet.",
    "Nehmt auch einen | Regenschirm mit.",
    "Morgen scheint | die Sonne.",
    "Ihr braucht eine Mütze | und einen Schal.",
    "Meine Schuhe sind | neu und bequem."
  ],
  dictation: "2, 4-6, 8-9, 12, 14, 17"
},

{
  id: "zimmer-a1",
  title: "Mein Zimmer",
  level: "A1",
  grammar: ["Wo? + Dativ"],
  intro: "Pia hat ein neues Zimmer.",
  speaker: "w",
  text: `Hallo, ich bin Pia. Wir haben eine neue Wohnung. Sie hat vier Zimmer, eine Küche und ein Bad. Mein Zimmer ist neben der Küche. Das ist super, denn ich habe immer Hunger!

Mein Bett steht unter dem Fenster. Neben dem Bett steht ein Tisch. Auf dem Tisch steht eine Lampe. Der Schrank ist groß und weiß. Der Schreibtisch steht zwischen dem Schrank und der Tür. Über dem Schreibtisch sind drei Poster. Auf dem Boden liegt ein Teppich. Er ist blau und sehr gemütlich.

Es gibt nur ein Problem. Hinter der Wand wohnt mein Bruder. Er spielt Trompete. Er spielt jeden Tag eine Stunde. Leider spielt er immer das Lied „Alle meine Entchen“!`,
  questions: [
    { q: "Wie viele Zimmer hat die Wohnung?", options: ["3", "*4", "5"] },
    { q: "Wo ist Pias Zimmer?", options: ["*neben der Küche", "neben dem Bad", "im Keller"] },
    { q: "Wo steht das Bett?", options: ["neben der Tür", "hinter dem Schrank", "*unter dem Fenster"] },
    { q: "Was steht auf dem Tisch?", options: ["ein Fernseher", "*eine Lampe", "ein Computer"] },
    { q: "Wie ist der Schrank?", options: ["*groß und weiß", "klein und weiß", "groß und braun"] },
    { q: "Was ist über dem Schreibtisch?", options: ["ein Regal", "ein Fenster", "*drei Poster"] },
    { q: "Wie ist der Teppich?", options: ["grün", "*blau", "rot"] },
    { q: "Wer wohnt hinter der Wand?", options: ["die Oma", "der Nachbar", "*der Bruder"] },
    { q: "Was macht er jeden Tag?", options: ["*Er spielt Trompete.", "Er spielt Fußball.", "Er sieht fern."] }
  ],
  finish: [
    "Mein Zimmer ist | neben der Küche.",
    "Mein Bett steht | unter dem Fenster.",
    "Auf dem Tisch | steht eine Lampe.",
    "Der Schrank ist | groß und weiß.",
    "Er spielt jeden | Tag eine Stunde."
  ],
  dictation: "2, 4, 6, 8, 10-11, 13, 15, 17"
},

{
  id: "schule-a1",
  title: "Meine Schule",
  level: "A1",
  grammar: ["müssen", "können"],
  intro: "In Oskars Klasse gibt es heute einen Test.",
  speaker: "m",
  text: `Ich heiße Oskar und bin dreizehn. In meiner Klasse sind zwanzig Schüler. Mein Lieblingsfach ist Informatik. Geschichte finde ich auch interessant. Aber Chemie ist nicht einfach. Ich muss immer viel lernen.

Heute schreiben wir einen Test in Chemie. Herr Vogel ist unser Lehrer. Er ist ein bisschen streng. Wir müssen leise sein.

Ich lese die erste Frage. Ich verstehe sie nicht! Ich lese die zweite Frage. Sie ist auch sehr schwer. Meine Freundin Romy kann auch nichts schreiben.

Dann kommt Herr Vogel und sieht die Tests. Er sagt: „Entschuldigung, das ist der Test für die Klasse neun!“ Alle lachen. Wir müssen heute nichts schreiben. In der Pause kauft Herr Vogel Schokolade für die Klasse.`,
  questions: [
    { q: "Wie viele Schüler sind in Oskars Klasse?", options: ["12", "22", "*20"] },
    { q: "Was ist Oskars Lieblingsfach?", options: ["*Informatik", "Chemie", "Kunst"] },
    { q: "Wie findet Oskar Geschichte?", options: ["langweilig", "*interessant", "schwer"] },
    { q: "In welchem Fach ist der Test?", options: ["in Mathematik", "in Informatik", "*in Chemie"] },
    { q: "Wie ist Herr Vogel?", options: ["*ein bisschen streng", "sehr lustig", "sehr jung"] },
    { q: "Was versteht Oskar nicht?", options: ["den Lehrer", "*die erste Frage", "seine Freundin"] },
    { q: "Was ist das Problem?", options: ["Oskar ist krank.", "Der Test ist zu lang.", "*Der Test ist für die Klasse neun."] },
    { q: "Was macht die Klasse dann?", options: ["*Alle lachen.", "Alle schreiben den Test.", "Alle gehen nach Hause."] },
    { q: "Was kauft Herr Vogel?", options: ["Bonbons", "*Schokolade", "Kreide"] }
  ],
  finish: [
    "Mein Lieblingsfach | ist Informatik.",
    "Ich muss immer | viel lernen.",
    "Wir müssen | leise sein.",
    "Ich verstehe | sie nicht!",
    "Wir müssen heute | nichts schreiben."
  ],
  dictation: "2-4, 6-8, 10, 12, 19"
},

{
  id: "weg-a1",
  title: "Wie komme ich …?",
  level: "A1",
  grammar: ["Imperativ", "mit + Dativ"],
  intro: "Romy erklärt ihrer Oma den Weg.",
  speaker: "w",
  text: `Hallo Oma, hier ist Romy. Du kommst heute mit dem Zug. Ich bin leider noch in der Schule. Aber der Weg ist einfach.

Vor dem Bahnhof ist eine Haltestelle. Nimm dort die Straßenbahn Nummer fünf. Fahr drei Stationen bis zum Rathaus. Dort steigst du aus.

Geh geradeaus bis zur Kreuzung. Dann geh links und über die Brücke. Unser Haus ist neben der Apotheke. Die Tür ist grün. Das ist nicht weit. Man geht nur fünf Minuten zu Fuß.

Papa ist schon zu Hause. Er backt einen Kuchen für dich.

Und noch etwas, Oma. Neben dem Rathaus ist ein Supermarkt. Kauf dort bitte ein großes Eis! Papas Kuchen schmeckt leider nie. Bis später!`,
  questions: [
    { q: "Wie kommt die Oma?", options: ["*mit dem Zug", "mit dem Auto", "mit dem Bus"] },
    { q: "Wo ist Romy jetzt?", options: ["zu Hause", "*in der Schule", "am Bahnhof"] },
    { q: "Was muss die Oma nehmen?", options: ["ein Taxi", "die U-Bahn", "*die Straßenbahn"] },
    { q: "Wie viele Stationen fährt die Oma?", options: ["*3", "5", "4"] },
    { q: "Wo steigt die Oma aus?", options: ["am Museum", "*am Rathaus", "an der Kirche"] },
    { q: "Wohin geht die Oma an der Kreuzung?", options: ["nach rechts", "geradeaus", "*nach links"] },
    { q: "Wo ist Romys Haus?", options: ["*neben der Apotheke", "neben der Post", "hinter der Bank"] },
    { q: "Was macht Papa?", options: ["Er kauft ein.", "*Er backt einen Kuchen.", "Er wartet am Bahnhof."] },
    { q: "Was soll die Oma kaufen?", options: ["Brot", "einen Kuchen", "*ein Eis"] }
  ],
  finish: [
    "Du kommst heute | mit dem Zug.",
    "Geh geradeaus | bis zur Kreuzung.",
    "Dann geh links | und über die Brücke.",
    "Unser Haus ist | neben der Apotheke.",
    "Papa ist | schon zu Hause."
  ],
  dictation: "1-2, 4-7, 9-11, 15"
},

{
  id: "mein-tag-a1",
  title: "Mein Tag",
  level: "A1",
  grammar: ["Trennbare Verben", "Uhrzeit"],
  intro: "Fynn erzählt von seinem Tag.",
  speaker: "m",
  text: `Hallo, ich bin Fynn. Ich bin dreizehn Jahre alt. So ist mein Tag.

Ich stehe um halb sieben auf. Zuerst dusche ich. Dann esse ich Müsli und trinke Kakao. Um Viertel nach sieben fahre ich mit dem Bus zur Schule.

Die Schule beginnt um acht Uhr. Um ein Uhr ist sie zu Ende. Das Mittagessen koche ich oft selbst. Meistens gibt es Nudeln!

Am Nachmittag mache ich Hausaufgaben. Das finde ich langweilig. Um vier Uhr gehe ich mit Bruno in den Park. Bruno ist mein Hund. Er ist groß und sehr schnell. Ich bin immer müde, aber Bruno ist nie müde.

Am Abend essen wir zusammen. Danach sehe ich fern oder spiele Gitarre. Um neun Uhr gehe ich ins Bett. Und wo ist Bruno? Er schläft schon in meinem Bett!`,
  questions: [
    { q: "Wie alt ist Fynn?", options: ["zwölf", "*dreizehn", "vierzehn"] },
    { q: "Wann steht Fynn auf?", options: ["*um halb sieben", "um sieben Uhr", "um halb acht"] },
    { q: "Was trinkt Fynn am Morgen?", options: ["Tee", "Milch", "*Kakao"] },
    { q: "Wie kommt Fynn zur Schule?", options: ["mit dem Fahrrad", "*mit dem Bus", "zu Fuß"] },
    { q: "Wann beginnt die Schule?", options: ["*um acht Uhr", "um neun Uhr", "um Viertel nach sieben"] },
    { q: "Was isst Fynn oft am Mittag?", options: ["Pizza", "*Nudeln", "Müsli"] },
    { q: "Wie findet Fynn die Hausaufgaben?", options: ["schwer", "interessant", "*langweilig"] },
    { q: "Wer ist Bruno?", options: ["*Fynns Hund", "Fynns Bruder", "Fynns Freund"] },
    { q: "Was macht Fynn am Abend?", options: ["Er macht Hausaufgaben.", "Er geht in den Park.", "*Er sieht fern oder spielt Gitarre."] },
    { q: "Wo schläft Bruno?", options: ["in der Küche", "*in Fynns Bett", "im Garten"] }
  ],
  finish: [
    "Ich stehe um | halb sieben auf.",
    "Die Schule beginnt | um acht Uhr.",
    "Am Nachmittag mache | ich Hausaufgaben.",
    "Um neun Uhr gehe | ich ins Bett.",
    "Er schläft schon | in meinem Bett!"
  ],
  dictation: "4-6, 8, 12, 14, 15, 18, 20, 22"
},

/* ================================ A2 ================================ */
{
  id: "freunde-a2",
  title: "Beste Freunde",
  level: "A2",
  grammar: ["weil", "Dativ: mir, ihm"],
  intro: "Karl hatte Streit mit seinem besten Freund.",
  speaker: "m",
  text: `Hallo, ich bin Karl. Heute erzähle ich euch von meinem besten Freund. Er heißt Samir, und wir kennen uns seit der ersten Klasse. Samir ist lustig und sehr hilfsbereit. Aber er kommt oft zu spät, und das finde ich nervig.

Letzte Woche hatten wir einen Streit. Ich habe Samir mein Fahrrad geliehen, weil sein Rad kaputt war. Am nächsten Tag war mein Fahrrad auch kaputt! Aber Samir hat mir nichts gesagt. Ich habe mich sehr geärgert. Zwei Tage haben wir nicht miteinander gesprochen. In der Pause war ich allein, und das war langweilig.

Meine Schwester hat mir einen Ratschlag gegeben. Sie hat gesagt, dass ich Samir anrufen soll. Das war nicht leicht, aber ich habe es gemacht. Samir hat sich sofort entschuldigt. Er hat nichts gesagt, weil er Angst hatte.

Am Samstag haben wir die zwei Fahrräder zusammen repariert. Das hat den ganzen Tag gedauert, und unsere Hände waren schwarz. Aber wir haben viel gelacht. Jetzt weiß ich, dass Freunde ehrlich sein müssen. Und ein Streit ist nicht das Ende.`,
  questions: [
    { q: "Seit wann kennen sich Karl und Samir?", options: ["seit letzter Woche", "*seit der ersten Klasse", "seit den Ferien"] },
    { q: "Wie ist Samir?", options: ["*lustig und hilfsbereit", "still und schüchtern", "streng und pünktlich"] },
    { q: "Was findet Karl nervig?", options: ["Samir lügt oft.", "Samir redet zu viel.", "*Samir kommt oft zu spät."] },
    { q: "Warum hat Karl sein Fahrrad verliehen?", options: ["*Samirs Rad war kaputt.", "Samir hatte Geburtstag.", "Karl hat ein neues Rad."] },
    { q: "Was war am nächsten Tag das Problem?", options: ["Das Fahrrad war weg.", "*Das Fahrrad war kaputt.", "Samir war krank."] },
    { q: "Wie lange haben die Freunde nicht gesprochen?", options: ["eine Woche", "einen Tag", "*zwei Tage"] },
    { q: "Wer hat Karl geholfen?", options: ["sein Vater", "*seine Schwester", "seine Lehrerin"] },
    { q: "Warum hat Samir nichts gesagt?", options: ["*Er hatte Angst.", "Er war böse.", "Er hat es vergessen."] },
    { q: "Was haben sie am Samstag gemacht?", options: ["Sie haben Räder gekauft.", "Sie sind Rad gefahren.", "*Sie haben die Räder repariert."] },
    { q: "Was weiß Karl jetzt?", options: ["*Freunde müssen ehrlich sein.", "Freunde streiten nie.", "Freunde brauchen Fahrräder."] }
  ],
  finish: [
    "Letzte Woche hatten | wir einen Streit.",
    "Ich habe mich | sehr geärgert.",
    "Er hat nichts gesagt, | weil er Angst hatte.",
    "Samir hat sich | sofort entschuldigt.",
    "Aber wir haben | viel gelacht."
  ],
  dictation: "2, 4, 6-10, 14, 16-18, 20, 22"
},

{
  id: "maerchen-a2",
  title: "Ein Märchen der Brüder Grimm",
  level: "A2",
  grammar: ["Präteritum"],
  intro: "Ein kleiner Topf kocht süßen Brei. Und er hört nicht auf!",
  speaker: "w",
  text: `Es war einmal ein armes Mädchen. Es lebte mit seiner Mutter in einem kleinen Haus. Oft hatten sie nichts zu essen.

Eines Tages ging das Mädchen in den Wald. Dort traf es eine alte Frau. Die Frau gab dem Mädchen einen kleinen Topf. Sie sagte: „Topf, koche!“ Und der Topf kochte süßen Brei. Dann sagte sie: „Topf, steh!“ Und der Topf war wieder still.

Das Mädchen ging glücklich nach Hause. Jetzt hatten sie jeden Tag genug zu essen.

Einmal war das Mädchen nicht da. Die Mutter hatte Hunger. Sie sagte: „Topf, koche!“ Der Topf kochte, und bald hatte sie genug Brei. Dann war sie satt. Aber was musste sie jetzt sagen? Sie hatte die Wörter vergessen!

Der Topf kochte weiter und weiter. Bald war die Küche voll Brei, dann das Haus und dann die Straße. Am Ende war die ganze Stadt voll!

Endlich kam das Mädchen zurück und sagte: „Topf, steh!“ Da war der Topf still. Alle Leute wollten nach Hause gehen. Aber sie mussten sich zuerst durch den Brei essen!`,
  questions: [
    { q: "Wie war das Mädchen?", options: ["reich", "*arm", "krank"] },
    { q: "Mit wem lebte das Mädchen?", options: ["*mit seiner Mutter", "mit seiner Oma", "mit zwei Brüdern"] },
    { q: "Wo sah das Mädchen die alte Frau?", options: ["in der Stadt", "am Brunnen", "*im Wald"] },
    { q: "Was bekam das Mädchen?", options: ["Gold", "*einen Topf", "ein Brot"] },
    { q: "Was kochte der Topf?", options: ["*süßen Brei", "warme Suppe", "rote Kartoffeln"] },
    { q: "Wer war einmal nicht zu Hause?", options: ["die Mutter", "die alte Frau", "*das Mädchen"] },
    { q: "Was war das Problem?", options: ["*Die Mutter hatte die Wörter vergessen.", "Der Topf war kaputt.", "Der Brei schmeckte nicht."] },
    { q: "Wo war der Brei am Ende?", options: ["nur in der Küche", "nur im Haus", "*in der ganzen Stadt"] },
    { q: "Wer hat geholfen?", options: ["die alte Frau", "*das Mädchen", "der König"] },
    { q: "Was mussten die Leute machen?", options: ["*Brei essen", "einen Topf kaufen", "im Wald schlafen"] }
  ],
  finish: [
    "Es war einmal | ein armes Mädchen.",
    "Eines Tages ging | das Mädchen in den Wald.",
    "Dort traf es | eine alte Frau.",
    "Jetzt hatten sie jeden | Tag genug zu essen.",
    "Alle Leute wollten | nach Hause gehen."
  ],
  dictation: "1-6, 11-12, 14, 17-18, 24-25"
},

{
  id: "taschengeld-a2",
  title: "Einkaufen und Taschengeld",
  level: "A2",
  grammar: ["Komparativ", "weil"],
  intro: "Ella sucht eine neue Jacke.",
  speaker: "w",
  text: `Hallo, ich bin Ella. Ich bekomme jeden Monat fünfzehn Euro Taschengeld. Meine Freundin Nora bekommt mehr Geld als ich. Aber sie gibt immer alles aus. Ich spare lieber.

Am Samstag waren wir zusammen in der Stadt. Ich wollte eine Jacke kaufen, weil meine alte zu klein ist. Im ersten Geschäft waren die Jacken schön, aber zu teuer. Im zweiten Geschäft gab es ein Sonderangebot. Eine blaue Jacke hat nur zwanzig Euro gekostet! Ich habe sie anprobiert, aber sie war mir zu groß.

Dann sind wir auf den Flohmarkt gegangen. Dort ist alles billiger als im Einkaufszentrum. Nora hat ein altes Buch gefunden. Und ich habe eine rote Jacke gesehen. Sie hat mir sofort gefallen, und sie hat perfekt gepasst. Der Preis war acht Euro. Ich habe aber nur sechs Euro bezahlt, weil ich nett gefragt habe!

Zu Hause habe ich die Jacke noch einmal angezogen. In der Tasche habe ich etwas gefunden. Das waren zwei Euro! Also hat meine Jacke nur vier Euro gekostet. Nora findet, dass ich die beste Kundin auf der Welt bin.`,
  questions: [
    { q: "Wie viel Taschengeld bekommt Ella?", options: ["5 Euro", "50 Euro", "*15 Euro"] },
    { q: "Was macht Nora mit ihrem Geld?", options: ["*Sie gibt alles aus.", "Sie spart alles.", "Sie leiht es Ella."] },
    { q: "Warum braucht Ella eine Jacke?", options: ["Die alte ist kaputt.", "*Die alte ist zu klein.", "Die alte ist hässlich."] },
    { q: "Wie waren die Jacken im ersten Geschäft?", options: ["zu groß", "zu altmodisch", "*zu teuer"] },
    { q: "Warum hat Ella die blaue Jacke nicht gekauft?", options: ["*Sie war zu groß.", "Sie war zu teuer.", "Sie war zu klein."] },
    { q: "Wo ist alles billiger?", options: ["im Einkaufszentrum", "*auf dem Flohmarkt", "im Internet"] },
    { q: "Was hat Nora gefunden?", options: ["eine Jacke", "ein Spiel", "*ein Buch"] },
    { q: "Wie viel hat Ella auf dem Flohmarkt bezahlt?", options: ["8 Euro", "*6 Euro", "2 Euro"] },
    { q: "Was war in der Tasche?", options: ["*zwei Euro", "ein Kassenbon", "ein Schlüssel"] },
    { q: "Was sagt Nora über Ella?", options: ["Ella gibt zu viel aus.", "Ella ist nicht modisch.", "*Ella ist eine gute Kundin."] }
  ],
  finish: [
    "Meine Freundin Nora bekommt | mehr Geld als ich.",
    "Im zweiten Geschäft gab | es ein Sonderangebot.",
    "Dort ist alles billiger | als im Einkaufszentrum.",
    "Und ich habe eine | rote Jacke gesehen.",
    "In der Tasche habe | ich etwas gefunden."
  ],
  dictation: "2-3, 5, 7-10, 12-13, 15-16, 20-21"
},

{
  id: "feste-a2",
  title: "Feste in D-A-CH",
  level: "A2",
  grammar: ["Perfekt", "sich verkleiden"],
  intro: "Linus feiert Karneval in Köln. Aber wo ist Papa?",
  speaker: "m",
  text: `Ich heiße Linus und wohne in Köln. Mein Lieblingsfest ist der Karneval. Dann sind viele Leute auf der Straße und singen Lieder. Am Rosenmontag gibt es einen großen Umzug. Viele Menschen verkleiden sich. Von den Wagen fliegen Bonbons und Schokolade. Die Kinder rufen laut: „Kamelle!“ Das sind Bonbons. Es ist immer sehr laut und lustig.

Letztes Jahr war ich Pirat. Meine Schwester hat sich als Löwe verkleidet. Und Papa hat ein gelbes Kostüm getragen. Er war eine Banane! Das war mir ein bisschen peinlich.

Es waren sehr viele Leute da. Plötzlich habe ich Papa nicht mehr gesehen. Aber eine große Banane kann man leicht finden. Ich habe die Banane gesehen und ihre Hand genommen. Aber das war nicht mein Vater. Das war meine Mathelehrerin! Sie hat gelacht und mir Schokolade geschenkt. Dann haben wir Papa zusammen gesucht.

Am Abend hatten wir zwei Taschen voll Bonbons. Mama hat gesagt, dass wir sie teilen müssen. Also haben wir der ganzen Klasse Bonbons mitgebracht. Dieses Jahr möchte ich auch eine Banane sein.`,
  questions: [
    { q: "Wo wohnt Linus?", options: ["in Wien", "*in Köln", "in Berlin"] },
    { q: "Was gibt es am Rosenmontag?", options: ["*einen großen Umzug", "ein Feuerwerk", "einen Weihnachtsmarkt"] },
    { q: "Was rufen die Kinder?", options: ["„Alles Gute!“", "„Helau, Banane!“", "*„Kamelle!“"] },
    { q: "Was war Linus letztes Jahr?", options: ["ein Löwe", "*ein Pirat", "eine Banane"] },
    { q: "Wie war Papas Kostüm?", options: ["*gelb", "grün", "rot"] },
    { q: "Wie war Papas Kostüm für Linus?", options: ["sehr schön", "sehr gruselig", "*ein bisschen peinlich"] },
    { q: "Wer war die zweite Banane?", options: ["seine Schwester", "*seine Mathelehrerin", "seine Mutter"] },
    { q: "Was hat Linus bekommen?", options: ["Kuchen", "ein Kostüm", "*Schokolade"] },
    { q: "Was hat Linus der Klasse mitgebracht?", options: ["*Bonbons", "Bananen", "Masken"] },
    { q: "Was möchte Linus dieses Jahr sein?", options: ["ein Pirat", "*eine Banane", "ein Löwe"] }
  ],
  finish: [
    "Am Rosenmontag gibt es | einen großen Umzug.",
    "Letztes Jahr | war ich Pirat.",
    "Meine Schwester hat sich | als Löwe verkleidet.",
    "Plötzlich habe ich Papa | nicht mehr gesehen.",
    "Aber das war | nicht mein Vater."
  ],
  dictation: "1-5, 10-11, 13-14, 16, 18-19, 21, 26"
},

{
  id: "filme-a2",
  title: "Filme, Serien und Musik",
  level: "A2",
  grammar: ["dass", "Adjektive"],
  intro: "Greta empfiehlt in ihrem Podcast eine Serie.",
  speaker: "w",
  text: `Hallo! Ich bin Greta, und das ist mein Podcast. Heute sprechen wir über Serien und Musik.

Letzte Woche war ich krank. Deshalb habe ich eine ganze Serie gesehen. Sie heißt „Die Kamera im Keller“. Es ist ein Krimi mit acht Folgen. Zwei Geschwister finden im Keller eine alte Kamera. Sie machen damit Fotos. Aber die Fotos zeigen den nächsten Tag!

Ich finde die Handlung sehr spannend. Die Schauspieler sind jung und noch nicht bekannt. Mein Bruder sagt, dass die Serie zu gruselig ist. Nach der ersten Folge hat er mit Licht geschlafen!

Auch die Musik ist fantastisch. Das Lied am Anfang singt eine Band aus meiner Stadt. Am Freitag habe ich die Band im Jugendclub gesehen. Die Sängerin hat eine tolle Stimme. Das Publikum hat laut mitgesungen.

Nur das Ende gefällt mir nicht. Ich glaube, dass es zu kurz ist. Trotzdem kann ich die Serie empfehlen. Aber seht sie nicht allein in der Nacht! Welche Serie findet ihr gut? Schreibt mir einen Kommentar. Bis bald!`,
  questions: [
    { q: "Warum hat Greta eine ganze Serie gesehen?", options: ["Sie hatte Ferien.", "*Sie war krank.", "Es hat geregnet."] },
    { q: "Was für eine Serie ist das?", options: ["*ein Krimi", "eine Komödie", "ein Zeichentrickfilm"] },
    { q: "Wie viele Folgen hat die Serie?", options: ["18", "10", "*8"] },
    { q: "Was finden die Geschwister im Keller?", options: ["ein altes Buch", "*eine alte Kamera", "ein altes Bild"] },
    { q: "Was zeigen die Fotos?", options: ["*den nächsten Tag", "den letzten Sommer", "die Großeltern"] },
    { q: "Wie sind die Schauspieler?", options: ["alt und berühmt", "jung und berühmt", "*jung und noch nicht bekannt"] },
    { q: "Was sagt Gretas Bruder?", options: ["Die Serie ist langweilig.", "*Die Serie ist zu gruselig.", "Die Serie ist zu kurz."] },
    { q: "Woher kommt die Band?", options: ["aus einem Dorf", "aus Österreich", "*aus Gretas Stadt"] },
    { q: "Wo hat Greta die Band gesehen?", options: ["*im Jugendclub", "im Stadion", "im Internet"] },
    { q: "Was gefällt Greta nicht?", options: ["die Musik", "*das Ende", "die Handlung"] }
  ],
  finish: [
    "Letzte Woche | war ich krank.",
    "Es ist ein Krimi | mit acht Folgen.",
    "Ich finde die Handlung | sehr spannend.",
    "Auch die Musik | ist fantastisch.",
    "Nur das Ende | gefällt mir nicht."
  ],
  dictation: "2-5, 7-8, 11-13, 15-17, 23"
},

{
  id: "handy-a2",
  title: "Handy und Internet",
  level: "A2",
  grammar: ["wenn", "dürfen, müssen, wollen"],
  intro: "Kian schickt eine Nachricht an die falsche Gruppe.",
  speaker: "m",
  text: `Ich heiße Kian und bin vierzehn. Meine Familie hat eine neue Regel. Beim Essen darf niemand sein Handy benutzen. Auch Mama und Papa nicht!

Am Anfang war das schwer für mich. Ich wollte immer meine Nachrichten lesen. Aber nach einer Woche war es besser. Wir haben beim Essen viel mehr erzählt und gelacht.

Gestern ist mir etwas Peinliches passiert. Der Akku von meinem Handy war leer. Deshalb habe ich Mamas Handy genommen. Ich wollte meinem Freund Anton schreiben. Ich habe geschrieben, dass Mathe schrecklich langweilig ist. Dann habe ich die Nachricht geschickt. Aber ich habe die falsche Gruppe gewählt! Alle Eltern aus meiner Klasse haben die Nachricht bekommen. Und mein Mathelehrer auch!

Ich wollte sie schnell löschen, aber es war zu spät. Herr Lang hat sofort geantwortet. Er hat geschrieben: „Morgen wird es spannend, Kian, wir schreiben einen Test!“ Mama hat sehr gelacht. Ich nicht.

Jetzt habe ich auch eine Regel. Wenn ich eine Nachricht schicke, lese ich sie vorher zweimal. Und mein Ladekabel habe ich immer in der Tasche!`,
  questions: [
    { q: "Wann darf niemand das Handy benutzen?", options: ["in der Nacht", "*beim Essen", "am Wochenende"] },
    { q: "Für wen ist die Regel?", options: ["*für alle in der Familie", "nur für Kian", "nur für die Eltern"] },
    { q: "Wie war es nach einer Woche?", options: ["schwerer", "langweilig", "*besser"] },
    { q: "Warum hat Kian Mamas Handy genommen?", options: ["Sein Handy war weg.", "*Sein Akku war leer.", "Mamas Handy ist neu."] },
    { q: "Wem wollte Kian schreiben?", options: ["*seinem Freund Anton", "seinem Lehrer", "seiner Mutter"] },
    { q: "Was hat Kian über Mathe geschrieben?", options: ["Es ist einfach.", "Es ist spannend.", "*Es ist langweilig."] },
    { q: "Wer hat die Nachricht bekommen?", options: ["nur Anton", "*alle Eltern und der Lehrer", "niemand"] },
    { q: "Was macht die Klasse morgen?", options: ["*einen Test", "einen Ausflug", "ein Spiel"] },
    { q: "Wie hat Mama reagiert?", options: ["Sie war böse.", "Sie war traurig.", "*Sie hat gelacht."] },
    { q: "Was macht Kian jetzt immer?", options: ["*Er liest Nachrichten zweimal.", "Er schreibt keine Nachrichten.", "Er fragt zuerst Mama."] }
  ],
  finish: [
    "Beim Essen darf niemand | sein Handy benutzen.",
    "Ich wollte immer | meine Nachrichten lesen.",
    "Deshalb habe ich | Mamas Handy genommen.",
    "Aber ich habe die | falsche Gruppe gewählt!",
    "Herr Lang hat | sofort geantwortet."
  ],
  dictation: "2-3, 5-6, 8, 10-13, 15-16, 18-19, 24"
},

{
  id: "traumberuf-a2",
  title: "Mein Traumberuf",
  level: "A2",
  grammar: ["werden", "weil, dass"],
  intro: "Nora hat ein Praktikum in einer Bäckerei gemacht.",
  speaker: "w",
  text: `Hallo, ich bin Nora und ich bin fünfzehn. Ich interessiere mich für viele Dinge. Mein Traumberuf war immer ein Problem. Mit sechs Jahren wollte ich Pilotin werden. Dann wollte ich Sängerin werden. Aber leider bin ich nicht musikalisch.

Im Herbst habe ich ein Praktikum in einer Bäckerei gemacht. Ich musste jeden Tag um fünf Uhr aufstehen! So früh fährt bei uns kein Bus. Deshalb hat mich mein Vater mit dem Auto gebracht.

Die Arbeit war anstrengend, aber ich habe viel gelernt. Am ersten Tag habe ich Brötchen gebacken. Sie waren hart wie Steine. Am dritten Tag waren sie schon viel besser. Der Chef hat gesagt, dass ich sehr kreativ bin. Am letzten Tag durfte ich allein eine Torte machen. Meine Torte war ein Flugzeug aus Schokolade! Die Kunden haben sie fotografiert.

Jetzt weiß ich, was mir gefällt: Ich möchte Konditorin werden. Nach der Schule will ich mich dort bewerben. Meine Familie freut sich, weil ich jeden Sonntag Kuchen backe. Nur mein Vater möchte lieber länger schlafen.`,
  questions: [
    { q: "Wie alt ist Nora?", options: ["13", "*15", "16"] },
    { q: "Was wollte Nora mit sechs Jahren werden?", options: ["*Pilotin", "Sängerin", "Ärztin"] },
    { q: "Warum ist sie nicht Sängerin geworden?", options: ["Sie singt nicht gern.", "Sie hatte keine Zeit.", "*Sie ist nicht musikalisch."] },
    { q: "Wo hat Nora ein Praktikum gemacht?", options: ["in einer Küche", "*in einer Bäckerei", "auf einem Flughafen"] },
    { q: "Wann musste Nora aufstehen?", options: ["*um fünf Uhr", "um sechs Uhr", "um drei Uhr"] },
    { q: "Wie ist Nora zur Arbeit gekommen?", options: ["mit dem Bus", "zu Fuß", "*mit dem Auto"] },
    { q: "Wie waren die ersten Brötchen?", options: ["zu süß", "*zu hart", "sehr gut"] },
    { q: "Was hat der Chef gesagt?", options: ["*Nora ist kreativ.", "Nora ist zu langsam.", "Nora ist pünktlich."] },
    { q: "Was war Noras Torte?", options: ["ein Schiff", "ein Haus", "*ein Flugzeug"] },
    { q: "Was macht Nora jeden Sonntag?", options: ["*Sie backt Kuchen.", "Sie arbeitet im Geschäft.", "Sie schläft lange."] }
  ],
  finish: [
    "Ich interessiere mich | für viele Dinge.",
    "Aber leider bin | ich nicht musikalisch.",
    "Die Arbeit war anstrengend, | aber ich habe viel gelernt.",
    "Am dritten Tag waren | sie schon viel besser.",
    "Die Kunden haben | sie fotografiert."
  ],
  dictation: "2, 4, 6-8, 10-11, 14-15, 17-19, 22"
},

{
  id: "umwelt-a2",
  title: "Müll und Umwelt",
  level: "A2",
  grammar: ["man", "müssen, können"],
  intro: "Eine Gruppe an der Schule hilft der Umwelt.",
  speaker: "m",
  text: `Hallo, ich heiße Jannik. An unserer Schule gibt es eine Umweltgruppe. Wir treffen uns jeden Donnerstag.

Zuerst haben wir den Müll in der Schule gezählt. An einem Tag waren es hundert Flaschen aus Plastik! Das hat uns nicht gefallen. Man muss nicht jeden Tag eine neue Flasche kaufen. Man kann auch eine Flasche von zu Hause mitbringen. Jetzt haben fast alle Schüler eine eigene Flasche.

Wir möchten auch Strom sparen. In der Pause machen wir überall das Licht aus. Einmal habe ich auch das Licht im Keller ausgemacht. Leider war unser Hausmeister noch unten! Er hat laut gerufen, und ich musste mich entschuldigen.

Im Frühling haben wir zehn Bäume gepflanzt. Der Hausmeister hat uns geholfen, weil er Pflanzen liebt. Er gibt den Bäumen jeden Tag Wasser. Jetzt ist er der Chef von unserer Gruppe!

Im Herbst wollen wir alte Fahrräder reparieren. Mit dem Rad ist man schnell, und es ist besser für die Luft. Kommt am Donnerstag zu uns! Zusammen kann man viel für die Umwelt machen.`,
  questions: [
    { q: "Wann trifft sich die Gruppe?", options: ["am Dienstag", "*am Donnerstag", "am Freitag"] },
    { q: "Was hat die Gruppe zuerst gezählt?", options: ["*den Müll", "die Bäume", "die Schüler"] },
    { q: "Wie viele Flaschen waren es an einem Tag?", options: ["10", "1000", "*100"] },
    { q: "Was haben jetzt fast alle Schüler?", options: ["ein Fahrrad", "*eine eigene Flasche", "eine Pflanze"] },
    { q: "Wann macht die Gruppe das Licht aus?", options: ["*in der Pause", "am Morgen", "im Unterricht"] },
    { q: "Wo war der Hausmeister?", options: ["im Garten", "in der Klasse", "*im Keller"] },
    { q: "Was musste Jannik machen?", options: ["Müll sammeln", "*sich entschuldigen", "nach Hause gehen"] },
    { q: "Was hat die Gruppe im Frühling gemacht?", options: ["*Bäume gepflanzt", "Fahrräder repariert", "Flaschen verkauft"] },
    { q: "Warum hat der Hausmeister geholfen?", options: ["Er hatte viel Zeit.", "Jannik hat gefragt.", "*Er liebt Pflanzen."] },
    { q: "Was möchte die Gruppe im Herbst machen?", options: ["Bäume pflanzen", "*Fahrräder reparieren", "das Licht ausmachen"] }
  ],
  finish: [
    "Wir treffen uns | jeden Donnerstag.",
    "Wir möchten auch | Strom sparen.",
    "Leider war unser | Hausmeister noch unten!",
    "Im Frühling haben | wir zehn Bäume gepflanzt.",
    "Er gibt den Bäumen | jeden Tag Wasser."
  ],
  dictation: "2-4, 6-11, 13, 15-16, 18"
},

{
  id: "stadt-land-a2",
  title: "Stadt oder Land?",
  level: "A2",
  grammar: ["Komparativ", "dass, weil"],
  intro: "Lilly wohnt jetzt in einem Dorf. Und wer ist Berta?",
  speaker: "w",
  text: `Ich bin Lilly. Vor einem Jahr sind wir umgezogen. Früher haben wir in München gewohnt, jetzt leben wir in einem Dorf. Hier gibt es wenige Einwohner und sehr viele Kühe.

Am Anfang war ich traurig. In der Stadt waren das Kino und meine Freunde viel näher. Bei uns fährt der Bus nur dreimal am Tag. In der ersten Nacht konnte ich nicht schlafen, weil es so ruhig war!

Aber das Leben auf dem Land hat auch Vorteile. Die Luft ist frischer als in der Stadt. Unser Garten ist größer als unsere alte Wohnung. Ich kann überall Rad fahren, weil es wenig Verkehr gibt. Und die Nachbarn helfen gern.

Und dann gibt es noch Berta. Berta ist eine große Kuh und wohnt neben unserem Haus. Jeden Morgen bekommt sie einen Apfel. Einmal hat sie mein Matheheft gefressen! Meine Lehrerin hat mir zuerst nicht geglaubt. Dann hat sie ein Foto gesehen.

Ich finde, dass die Stadt und das Land schön sind. In den Ferien besuche ich meine Freunde in München. Aber nach drei Tagen möchte ich wieder zu Berta!`,
  questions: [
    { q: "Wo hat Lilly früher gewohnt?", options: ["*in München", "in Hamburg", "in einem Dorf"] },
    { q: "Was gibt es im Dorf sehr viel?", options: ["Einwohner", "Geschäfte", "*Kühe"] },
    { q: "Wie war Lilly am Anfang?", options: ["glücklich", "*traurig", "neugierig"] },
    { q: "Wie oft fährt der Bus?", options: ["*dreimal am Tag", "jede Stunde", "einmal pro Woche"] },
    { q: "Warum konnte Lilly nicht schlafen?", options: ["Es war zu laut.", "Es war zu warm.", "*Es war zu ruhig."] },
    { q: "Was ist auf dem Land besser?", options: ["der Verkehr", "*die Luft", "das Kino"] },
    { q: "Was ist größer als die alte Wohnung?", options: ["*der Garten", "das neue Haus", "die Schule"] },
    { q: "Wer ist Berta?", options: ["eine Nachbarin", "eine Lehrerin", "*eine Kuh"] },
    { q: "Was hat Berta gefressen?", options: ["einen Schuh", "*ein Matheheft", "ein Foto"] },
    { q: "Was macht Lilly in den Ferien?", options: ["*Sie besucht ihre Freunde.", "Sie bleibt im Dorf.", "Sie arbeitet im Garten."] }
  ],
  finish: [
    "Vor einem Jahr | sind wir umgezogen.",
    "Bei uns fährt der Bus | nur dreimal am Tag.",
    "Die Luft ist frischer | als in der Stadt.",
    "Jeden Morgen bekommt | sie einen Apfel.",
    "Einmal hat sie | mein Matheheft gefressen!"
  ],
  dictation: "2-11, 15-17"
},

{
  id: "unterwegs-in-wien-a2",
  title: "Unterwegs in Wien",
  level: "A2",
  grammar: ["Perfekt mit sein", "Modalverben", "weil, dass"],
  intro: "Jette erzählt von ihrer Klassenfahrt.",
  speaker: "w",
  text: `Hallo, ich bin Jette und ich komme aus Dresden. Im Mai bin ich mit meiner Klasse nach Wien gefahren. Die Reise mit dem Zug hat lange gedauert, aber sie war lustig. Wir haben Karten gespielt und viel gelacht.

Am ersten Tag sind wir zu Fuß durch die Stadt gegangen. Wir haben den Stephansdom gesehen. Das ist eine große Kirche mitten in Wien. Levi aus meiner Klasse ist auf den Turm gestiegen. Ich bin unten geblieben, weil ich müde war.

Dann wollten wir zum Riesenrad fahren. Wir sind in die U-Bahn eingestiegen. Levi und ich haben aber nur auf das Handy geschaut. Plötzlich waren die anderen weg! Sie sind ausgestiegen, und wir sind weitergefahren. Das war mir sehr peinlich.

Zum Glück hat Levi unsere Lehrerin angerufen. Sie hat gesagt, dass wir an der nächsten Station warten sollen. Zehn Minuten später ist sie gekommen. Sie war nicht böse. Aber wir mussten unsere Handys in die Tasche stecken.

Am Abend sind wir endlich mit dem Riesenrad gefahren. Die Aussicht war toll. Danach haben wir Kuchen gegessen. Wien hat mir super gefallen. Und in der U-Bahn passe ich jetzt immer gut auf!`,
  questions: [
    { q: "Woher kommt Jette?", options: ["aus Berlin", "*aus Dresden", "aus Wien"] },
    { q: "Mit wem ist Jette nach Wien gefahren?", options: ["*mit ihrer Klasse", "mit ihrer Familie", "allein"] },
    { q: "Wie war die Reise mit dem Zug?", options: ["kurz und langweilig", "lang und langweilig", "*lang, aber lustig"] },
    { q: "Was ist der Stephansdom?", options: ["ein Schloss", "*eine Kirche", "ein Bahnhof"] },
    { q: "Warum ist Jette unten geblieben?", options: ["*Sie war müde.", "Sie hatte Hunger.", "Der Turm war zu."] },
    { q: "Wohin wollte die Klasse dann fahren?", options: ["zum Hotel", "zum Stephansdom", "*zum Riesenrad"] },
    { q: "Was ist in der U-Bahn passiert?", options: ["Levi hat sein Handy verloren.", "*Jette und Levi sind nicht ausgestiegen.", "Die U-Bahn ist nicht gekommen."] },
    { q: "Wen hat Levi angerufen?", options: ["*die Lehrerin", "seine Mutter", "einen Freund"] },
    { q: "Was mussten Jette und Levi machen?", options: ["zu Fuß gehen", "neue Tickets kaufen", "*an der nächsten Station warten"] },
    { q: "Wie war die Lehrerin?", options: ["sehr böse", "*nicht böse", "traurig"] },
    { q: "Was hat die Klasse nach dem Riesenrad gemacht?", options: ["*Sie hat Kuchen gegessen.", "Sie hat Karten gespielt.", "Sie ist nach Hause gefahren."] }
  ],
  finish: [
    "Wir haben Karten gespielt | und viel gelacht.",
    "Ich bin unten geblieben, | weil ich müde war.",
    "Wir sind in | die U-Bahn eingestiegen.",
    "Zum Glück hat Levi | unsere Lehrerin angerufen.",
    "Zehn Minuten später | ist sie gekommen."
  ],
  dictation: "2, 4-6, 9-11, 13, 16, 18, 19, 21, 23, 24"
}

];

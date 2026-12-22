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
   writing     the writing task
   starters    beginnings of sentences that help with writing (you can leave them out) */
const LESSONS = [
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
  id: "zimmer",
  level: "A1",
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
}
];

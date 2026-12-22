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

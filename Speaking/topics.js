/* =====================================================================
   The topics for the Speaking (Sprechen) tab. This is the only file you edit.
   ---------------------------------------------------------------------
   Each topic is one block between { and }, separated by commas.

   id         a short name with no spaces, different for every topic
   title      the topic (the same names as in Wortschatz)
   level      "A0", "A1" or "A2"
   grammar    grammar points. Students see them only after "Grammatik zeigen".
   intro      one short sentence on the topic card

   react      Part 1. The page says something and the student answers. In each line:
     type       "answer"   (answer the question)
                "finish"   (finish the sentence)
                "question" (students hear an answer and say the question)
                "react"    (say something back)
                "choose"   (choose and say why)
                "role"     (role-play)
     ctx        optional: a line that students read first, e.g. "Dein Freund sagt:"
     say        what students hear
     voice      who says it: "w" (woman, girl) or "m" (man, boy).
                The other voice says the examples.
     models     one or two good answers. Students see them after they have spoken.

   picture    Part 2. file is a picture in the folder "pictures".
   talk       Part 3. A small topic to talk about. Nothing private: students can invent things.
     help       questions that help
     start      how a sentence can start
     words      optional: words that help, e.g. "🌳 der Baum"
     example    an example. Students see it after they have spoken.
     voice      who reads the example: "w" or "m"

   How long students think and talk is set just below.

   IF YOU CHANGE A TEXT that is spoken: its recording no longer fits, so the page uses
   the device's own German voice for that text until a new recording is made.
   ===================================================================== */

/* Seconds. think: before an answer in part 1. answer: the longest answer in part 1.
   prepare and talk: parts 2 and 3. pause: may students stop for a moment while they talk? */
const TIMES = {
  A0: { think: 10, answer: 20, prepare: 30, talk: 15, pause: true },
  A1: { think: 10, answer: 20, prepare: 30, talk: 20, pause: true },
  A2: { think: 10, answer: 30, prepare: 30, talk: 30, pause: false }
};

const TOPICS = [

/* ================================ A0 ================================ */
{
  id: "farben-a0",
  title: "Farben",
  level: "A0",
  grammar: ["ist + Adjektiv", "ich mag", "nicht"],
  intro: "Welche Farbe hat dein Monster?",
  react: [
    { type: "answer", say: "Was ist deine Lieblingsfarbe?", voice: "w", models: ["Meine Lieblingsfarbe ist Blau.", "Grün!"] },
    { type: "finish", say: "Meine Schultasche ist …", voice: "m", models: ["Meine Schultasche ist rot.", "Meine Schultasche ist schwarz und grau."] },
    { type: "answer", say: "Magst du Rosa?", voice: "w", models: ["Ja, ich mag Rosa.", "Nein, ich mag Rosa nicht."] },
    { type: "answer", say: "Welche Farbe hat eine Banane?", voice: "m", models: ["Eine Banane ist gelb.", "Gelb!"] },
    { type: "question", say: "Meine Lieblingsfarbe ist Lila.", voice: "w", models: ["Was ist deine Lieblingsfarbe?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Mein Hund ist blau!", voice: "m", models: ["Blau? Das ist lustig!", "Nein, dein Hund ist nicht blau."] }
  ],
  picture: {
    file: "park.svg", title: "Im Park",
    help: ["Was ist das?", "Welche Farbe hat das?"],
    start: ["Das ist …", "Die Sonne ist …", "Der Hund ist …"],
    words: ["☀️ die Sonne", "🌳 der Baum", "🐶 der Hund", "⚽ der Ball", "🍦 das Eis"],
    example: "Die Sonne ist gelb. Der Baum ist grün. Das ist ein Hund. Er ist braun. Der Ball ist schwarz und weiß.", voice: "w"
  },
  talk: {
    title: "Mein buntes Monster",
    help: ["Wie heißt dein Monster?", "Welche Farbe hat es?", "Was mag es?"],
    start: ["Mein Monster heißt …", "Es ist …", "Es mag …"],
    example: "Mein Monster heißt Bobo. Es ist lila und grün. Es mag Pizza und Eis. Es ist sehr lustig!", voice: "m"
  }
},

/* ================================ A1 ================================ */
{
  id: "wetter-a1",
  title: "Kleidung und Wetter",
  level: "A1",
  grammar: ["Akkusativ", "Plural", "tragen"],
  intro: "Es regnet! Was trägst du?",
  react: [
    { type: "answer", say: "Was trägst du heute?", voice: "w", models: ["Ich trage eine Jeans und ein T-Shirt.", "Ich trage einen Pullover und eine Hose."] },
    { type: "finish", say: "Im Winter trage ich …", voice: "m", models: ["Im Winter trage ich eine Mütze und einen Schal.", "Im Winter trage ich Stiefel und Handschuhe."] },
    { type: "question", say: "Es ist kalt und es schneit.", voice: "w", models: ["Wie ist das Wetter?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Oh nein, es regnet! Ich habe keinen Regenschirm.", voice: "w", models: ["Kein Problem! Ich habe einen Regenschirm.", "Nimm meine Jacke!"] },
    { type: "choose", say: "Was trägst du lieber: ein Hemd oder ein T-Shirt?", voice: "m", models: ["Ich trage lieber ein T-Shirt. Das ist bequem.", "Ich trage lieber ein Hemd. Das ist schön."] },
    { type: "role", ctx: "Du bist in einem Geschäft. Die Verkäuferin fragt:", say: "Hallo! Was möchtest du?", voice: "w", models: ["Hallo! Ich möchte eine Jacke, bitte.", "Ich möchte das T-Shirt anprobieren, bitte."] },
    { type: "question", say: "Die Jacke kostet dreißig Euro.", voice: "w", models: ["Was kostet die Jacke?", "Wie viel kostet die Jacke?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Es ist so warm! Gehen wir schwimmen?", voice: "m", models: ["Ja, super! Ich hole meine Sonnenbrille.", "Nein, ich habe heute keine Zeit."] }
  ],
  picture: {
    file: "regen.svg", title: "Ein Tag im Regen",
    help: ["Wie ist das Wetter?", "Was tragen die Leute?", "Was ist auf dem Bus?"],
    start: ["Es regnet und …", "Ein Mann hat …", "Ein Kind trägt …", "Auf dem Bus ist …"],
    words: ["der Regenschirm", "die Zeitung", "nass"],
    example: "Es regnet. Ein Mann hat einen Regenschirm. Ein Kind trägt ein T-Shirt und eine Hose. Es springt und lacht. Auf dem Bus ist ein Elefant. Er ist rosa!", voice: "m"
  },
  talk: {
    title: "Sommer oder Winter?",
    help: ["Was magst du lieber?", "Wie ist das Wetter?", "Was trägst du?", "Was machst du gern?"],
    start: ["Ich mag den … lieber.", "Im … ist es …", "Ich trage …", "Ich … gern."],
    example: "Ich mag den Winter lieber. Es ist kalt und es schneit oft. Ich trage eine Jacke, eine Mütze und Handschuhe. Ich fahre gern Ski.", voice: "w"
  }
},

/* ================================ A2 ================================ */
{
  id: "wien-a2",
  title: "Unterwegs in Wien",
  level: "A2",
  grammar: ["Perfekt mit sein", "weil", "dass"],
  intro: "Der Zug hat Verspätung. Und wer sitzt im Zug?",
  react: [
    { type: "finish", say: "In Wien möchte ich …", voice: "w", models: ["In Wien möchte ich mit dem Riesenrad fahren.", "In Wien möchte ich ein Schloss besichtigen."] },
    { type: "question", say: "Der Zug fährt um zehn Uhr ab.", voice: "m", models: ["Wann fährt der Zug ab?", "Um wie viel Uhr fährt der Zug ab?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Oh nein, wir haben den Zug verpasst!", voice: "m", models: ["Kein Problem. Wir nehmen den nächsten Zug.", "So ein Pech! Wann fährt der nächste Zug?"] },
    { type: "role", ctx: "Du bist am Schalter im Bahnhof. Die Frau sagt:", say: "Guten Tag! Wohin möchtest du fahren?", voice: "w", models: ["Guten Tag! Eine Fahrkarte nach Wien, bitte.", "Ich möchte nach Wien fahren. Was kostet das?"] },
    { type: "question", say: "Ja, ich bin mit dem Riesenrad gefahren. Das war toll!", voice: "w", models: ["Bist du mit dem Riesenrad gefahren?"] },
    { type: "choose", say: "Fährst du lieber mit dem Zug oder mit dem Bus? Warum?", voice: "m", models: ["Ich fahre lieber mit dem Zug, weil er schneller ist.", "Ich fahre lieber mit dem Bus, weil das billiger ist."] },
    { type: "role", ctx: "Du bist in deiner Stadt. Eine Touristin fragt:", say: "Entschuldigung, wo ist der Bahnhof?", voice: "w", models: ["Gehen Sie geradeaus und dann links.", "Das ist nicht weit. Nehmen Sie den Bus."] },
    { type: "finish", say: "In den Ferien bin ich …", voice: "m", models: ["In den Ferien bin ich nach Kroatien gefahren.", "In den Ferien bin ich zu Hause geblieben."] }
  ],
  picture: {
    file: "bahnhof.svg", title: "Am Bahnhof",
    help: ["Wo sind die Leute?", "Was machen sie?", "Was ist komisch?", "Warum hat der Zug Verspätung? Was denkst du?"],
    start: ["Das Bild zeigt …", "Links steht …", "Eine Frau rennt, weil …", "Im Zug sitzt …", "Ich glaube, dass …"],
    example: "Das Bild zeigt einen Bahnhof. Der Zug nach Graz hat zwanzig Minuten Verspätung. Links steht ein Mann mit einem Koffer. Eine Frau rennt, weil sie den Zug nicht verpassen will. Rechts sitzt ein Junge und isst ein Brot. Im Zug sind ein Gorilla und eine Giraffe! Ich glaube, dass die Giraffe zu groß für den Zug ist.", voice: "w"
  },
  talk: {
    title: "Ein verrückter Tag in Wien",
    help: ["Wie bist du nach Wien gefahren?", "Was hast du gesehen?", "Was hast du gegessen?", "Was ist dann passiert?"],
    start: ["Ich bin mit … nach Wien gefahren.", "Zuerst habe ich …", "Dann bin ich …", "Am Ende …"],
    example: "Ich bin mit dem Zug nach Wien gefahren. Zuerst habe ich den Dom besichtigt. Dann bin ich mit dem Riesenrad gefahren. Die Aussicht war toll! Danach habe ich ein großes Eis gegessen. Aber ein Vogel hat mein Eis geklaut! Am Ende habe ich gelacht und ein neues Eis gekauft.", voice: "m"
  }
}

];

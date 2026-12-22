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

{
  id: "essen-a0",
  title: "Essen und Trinken",
  level: "A0",
  grammar: ["ich mag", "nicht", "gern"],
  intro: "Magst du Käse?",
  react: [
    { type: "answer", say: "Was magst du?", voice: "w", models: ["Ich mag Pizza.", "Ich mag Äpfel und Bananen."] },
    { type: "answer", say: "Magst du Käse?", voice: "m", models: ["Ja, ich mag Käse.", "Nein, ich mag Käse nicht."] },
    { type: "finish", say: "Ich trinke gern …", voice: "w", models: ["Ich trinke gern Tee.", "Ich trinke gern Wasser und Saft."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe Hunger!", voice: "m", models: ["Hier, ein Apfel für dich!", "Ich auch! Magst du Pizza?"] },
    { type: "question", say: "Ja, ich mag Schokolade.", voice: "w", models: ["Magst du Schokolade?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Meine Katze mag Spaghetti!", voice: "w", models: ["Das ist lustig!", "Meine Katze mag Fisch."] }
  ],
  picture: {
    file: "markt.svg", title: "Auf dem Markt",
    help: ["Was ist das?", "Welche Farbe hat das?", "Was magst du?"],
    start: ["Das ist …", "Die Äpfel sind …", "Ich mag …"],
    words: ["🍎 der Apfel", "🧀 der Käse", "🐶 der Hund", "🎈 der Luftballon"],
    example: "Die Äpfel sind rot. Der Käse ist gelb. Ich mag Äpfel. Käse mag ich nicht. Der Hund ist braun. Er hat Hunger!", voice: "m"
  },
  talk: {
    title: "Mein Super-Brot",
    help: ["Was ist auf dem Brot?", "Ist es groß oder klein?", "Wer mag das Brot?"],
    start: ["Das ist mein …", "Auf dem Brot ist …", "Das ist …"],
    example: "Das ist mein Super-Brot. Auf dem Brot ist Käse. Da ist auch eine Banane. Und Schokolade! Das Brot ist sehr groß. Ich mag es!", voice: "w"
  }
},

{
  id: "hallo-a0",
  title: "Hallo! Ich bin …",
  level: "A0",
  grammar: ["sein", "heißen"],
  intro: "Guten Tag! Wie geht's?",
  react: [
    { type: "react", ctx: "Eine Lehrerin sagt:", say: "Guten Morgen!", voice: "w", models: ["Guten Morgen!", "Guten Morgen! Wie geht es Ihnen?"] },
    { type: "answer", say: "Wie heißt du?", voice: "m", models: ["Ich heiße Mila.", "Ich bin Jan. Und du?"] },
    { type: "answer", say: "Wie geht's?", voice: "w", models: ["Gut, danke!", "Sehr gut! Und dir?"] },
    { type: "question", say: "Ich heiße Paul.", voice: "m", models: ["Wie heißt du?"] },
    { type: "finish", say: "Mein Freund heißt …", voice: "w", models: ["Mein Freund heißt Tom.", "Mein Freund heißt Ali. Er ist nett."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Tschüs! Bis bald!", voice: "m", models: ["Tschüs!", "Auf Wiedersehen! Bis morgen!"] }
  ],
  picture: {
    file: "hallo.svg", title: "Vor der Schule",
    help: ["Wer ist das?", "Was sagen sie?", "Wie heißt der Hund?"],
    start: ["Das ist …", "Der Junge sagt: …", "Das Mädchen sagt: …", "Der Hund heißt …"],
    words: ["👦 der Junge", "👧 das Mädchen", "der Lehrer", "🐶 der Hund"],
    example: "Das ist die Schule. Der Junge sagt Hallo. Das Mädchen sagt Guten Tag. Der Lehrer sagt Guten Morgen. Und der Hund? Er heißt Bello.", voice: "w"
  },
  talk: {
    title: "Ich bin ein Star!",
    help: ["Wie heißt du als Star?", "Wie alt bist du?", "Bist du nett oder cool?"],
    start: ["Hallo! Ich heiße …", "Ich bin …", "Tschüs!"],
    example: "Hallo! Ich heiße Leo Super. Ich bin sechzehn Jahre alt. Ich bin sehr cool. Mein Freund heißt Bobo. Er ist ein Papagei. Tschüs, bis bald!", voice: "m"
  }
},

{
  id: "hobbys-a0",
  title: "Hobbys",
  level: "A0",
  grammar: ["Verben im Präsens", "gern"],
  intro: "Eine Katze fährt Skateboard!",
  react: [
    { type: "answer", say: "Was ist dein Hobby?", voice: "w", models: ["Mein Hobby ist Musik.", "Mein Hobby ist Fußball."] },
    { type: "answer", say: "Spielst du gern Tennis?", voice: "m", models: ["Ja, ich spiele gern Tennis.", "Nein, ich spiele gern Fußball."] },
    { type: "finish", say: "Ich höre gern …", voice: "w", models: ["Ich höre gern Musik.", "Ich höre gern Musik und ich tanze gern."] },
    { type: "question", say: "Ich spiele Gitarre.", voice: "m", models: ["Was spielst du?"] },
    { type: "question", say: "Ja, ich schwimme gern.", voice: "w", models: ["Schwimmst du gern?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Mein Hund singt gern!", voice: "m", models: ["Das ist lustig!", "Toll! Und tanzt er auch gern?"] }
  ],
  picture: {
    file: "hobbys.svg", title: "Hobbys im Park",
    help: ["Was machen die Kinder?", "Was macht die Katze?"],
    start: ["Der Junge spielt …", "Das Mädchen …", "Die Katze …"],
    words: ["🎸 die Gitarre", "📖 lesen", "⚽ der Fußball", "🎤 singen", "🛹 Skateboard fahren"],
    example: "Der Junge spielt Gitarre. Das Mädchen liest ein Buch. Ein Junge spielt Fußball. Ein Mädchen singt. Und die Katze fährt Skateboard! Das ist cool.", voice: "m"
  },
  talk: {
    title: "Mein Roboter hat Hobbys",
    help: ["Wie heißt dein Roboter?", "Was macht er gern?", "Was macht er nicht gern?"],
    start: ["Mein Roboter heißt …", "Er spielt gern …", "Er … nicht gern."],
    example: "Mein Roboter heißt Robi. Er spielt gern Klavier. Er tanzt auch gern. Und er kocht Spaghetti! Er schwimmt nicht gern.", voice: "w"
  }
},

{
  id: "familie-a0",
  title: "Meine Familie",
  level: "A0",
  grammar: ["mein, meine", "sein"],
  intro: "Oma tanzt gern!",
  react: [
    { type: "answer", say: "Wie heißt deine Mutter?", voice: "w", models: ["Meine Mutter heißt Anna.", "Meine Mama heißt Petra."] },
    { type: "answer", say: "Hast du Geschwister?", voice: "m", models: ["Ja, ich habe einen Bruder.", "Nein, ich habe keine Geschwister."] },
    { type: "finish", say: "Mein Opa ist …", voice: "w", models: ["Mein Opa ist sehr nett.", "Mein Opa ist groß."] },
    { type: "question", say: "Mein Bruder ist acht Jahre alt.", voice: "m", models: ["Wie alt ist dein Bruder?"] },
    { type: "question", say: "Meine Tante heißt Eva.", voice: "w", models: ["Wie heißt deine Tante?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Meine Oma spielt Fußball!", voice: "m", models: ["Toll! Deine Oma ist cool.", "Super! Meine Oma tanzt gern."] }
  ],
  picture: {
    file: "familie.svg", title: "Ein Fest im Garten",
    help: ["Wer ist das?", "Was machen sie?", "Wie heißen sie?"],
    start: ["Das ist …", "Die Oma …", "Der Opa …", "Das Kind heißt …"],
    words: ["👵 die Oma", "👴 der Opa", "👩 die Mutter", "👦 der Junge", "🎂 der Kuchen", "🐶 der Hund"],
    example: "Das ist eine Familie. Die Oma tanzt. Der Opa kocht. Die Mutter hat einen Kuchen. Der Junge heißt Ben. Der Hund heißt Bello. Er hat eine Wurst!", voice: "w"
  },
  talk: {
    title: "Meine Familie auf dem Mars",
    help: ["Wer ist in der Familie?", "Wie heißen sie?", "Wie sind sie?"],
    start: ["Das ist meine Familie.", "Mein Vater heißt …", "Meine Schwester ist …"],
    example: "Das ist meine Familie auf dem Mars. Mein Vater heißt Zip. Er ist grün. Meine Mutter heißt Zap. Meine Schwester ist sehr klein. Mein Hund ist lila!", voice: "m"
  }
},

{
  id: "schultasche-a0",
  title: "Meine Schultasche",
  level: "A0",
  grammar: ["der, die, das", "ein, eine", "haben"],
  intro: "Ist das ein Frosch?",
  react: [
    { type: "answer", say: "Wie ist deine Schultasche?", voice: "w", models: ["Meine Schultasche ist neu.", "Meine Schultasche ist blau und schwer."] },
    { type: "answer", say: "Hast du ein Lineal?", voice: "m", models: ["Ja, ich habe ein Lineal.", "Ja, hier bitte!"] },
    { type: "finish", say: "Ich brauche …", voice: "w", models: ["Ich brauche ein Heft.", "Ich brauche eine Schere."] },
    { type: "question", say: "Das ist ein Zirkel.", voice: "m", models: ["Was ist das?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Ich suche mein Handy!", voice: "w", models: ["Hier ist dein Handy!", "Ist das dein Handy?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Meine Schultasche ist so schwer!", voice: "m", models: ["Oh nein! Hast du viele Bücher?", "Meine Schultasche ist leicht."] }
  ],
  picture: {
    file: "schultasche.svg", title: "Eine Schultasche",
    help: ["Was ist das?", "Welche Farbe hat das?", "Was ist lustig?"],
    start: ["Das ist ein …", "Das ist eine …", "Hier ist …", "Der … ist …"],
    words: ["der Bleistift", "das Lineal", "die Schere", "das Handy", "der Schlüssel", "🐸 der Frosch", "🧦 die Socken"],
    example: "Das ist eine Schultasche. Sie ist rot. Hier ist ein Bleistift. Das ist ein Lineal. Hier ist auch eine Schere. Und da ist ein Frosch! Er ist grün.", voice: "m"
  },
  talk: {
    title: "Die Schultasche von einem Star",
    help: ["Wer ist der Star?", "Was hat er oder sie?", "Wie ist die Schultasche?"],
    start: ["Die Schultasche ist …", "Hier ist …", "Da ist auch …"],
    example: "Das ist die Schultasche von Super-Tina. Die Schultasche ist gelb und rosa. Hier ist ein Handy. Da ist auch eine Banane. Und hier ist ein Hamster! Er heißt Mini.", voice: "w"
  }
},

{
  id: "tage-a0",
  title: "Tage und Monate",
  level: "A0",
  grammar: ["am", "im"],
  intro: "Was machst du am Montag?",
  react: [
    { type: "answer", say: "Welcher Tag ist heute?", voice: "w", models: ["Heute ist Montag.", "Heute ist Freitag. Super!"] },
    { type: "finish", say: "Am Samstag …", voice: "m", models: ["Am Samstag spiele ich Fußball.", "Am Samstag koche ich."] },
    { type: "question", say: "Heute ist Mittwoch.", voice: "w", models: ["Welcher Tag ist heute?"] },
    { type: "finish", say: "Ich mag den Monat …", voice: "m", models: ["Ich mag den Monat Mai.", "Ich mag den Monat Juli."] },
    { type: "question", say: "Ich habe im Juni Geburtstag.", voice: "w", models: ["Wann hast du Geburtstag?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe heute Geburtstag!", voice: "m", models: ["Alles Gute!", "Toll! Wie alt bist du?"] }
  ],
  picture: {
    file: "woche.svg", title: "Meine Woche",
    help: ["Was machst du am Montag?", "Was machst du am Samstag?", "Welcher Tag ist toll?"],
    start: ["Am Montag spiele ich …", "Am Dienstag …", "Am Sonntag …"],
    words: ["⚽ Fußball spielen", "🎸 Gitarre spielen", "🏊 schwimmen", "📖 lesen", "🛏️ schlafen"],
    example: "Am Montag spiele ich Fußball. Am Dienstag spiele ich Gitarre. Am Mittwoch schwimme ich. Am Freitag ist Pizza-Tag. Und am Samstag schlafe ich!", voice: "w"
  },
  talk: {
    title: "Die Woche von einer Katze",
    help: ["Wie heißt die Katze?", "Was macht sie am Montag?", "Was macht sie am Wochenende?"],
    start: ["Die Katze heißt …", "Am Montag …", "Am Wochenende …"],
    example: "Die Katze heißt Mimi. Am Montag schläft sie. Am Dienstag schläft sie auch. Am Mittwoch spielt sie. Am Freitag trinkt sie Milch. Am Wochenende tanzt sie!", voice: "m"
  }
},

{
  id: "tiere-a0",
  title: "Tiere",
  level: "A0",
  grammar: ["haben", "ich mag"],
  intro: "Eine Schildkröte hat einen Hut.",
  react: [
    { type: "answer", say: "Was ist dein Lieblingstier?", voice: "w", models: ["Mein Lieblingstier ist der Hund.", "Mein Lieblingstier ist die Katze."] },
    { type: "answer", say: "Hast du ein Haustier?", voice: "m", models: ["Ja, ich habe einen Hamster.", "Nein, aber ich mag Hunde."] },
    { type: "finish", say: "Der Elefant ist …", voice: "w", models: ["Der Elefant ist groß.", "Der Elefant ist groß und grau."] },
    { type: "question", say: "Nein, ich mag Spinnen nicht.", voice: "m", models: ["Magst du Spinnen?"] },
    { type: "question", say: "Meine Katze heißt Luna.", voice: "w", models: ["Wie heißt deine Katze?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe eine Schlange!", voice: "m", models: ["Oh nein! Ich mag Schlangen nicht.", "Cool! Wie heißt sie?"] }
  ],
  picture: {
    file: "tiere.svg", title: "Viele Tiere",
    help: ["Was ist das?", "Welche Farbe hat das Tier?", "Ist es groß oder klein?"],
    start: ["Das ist …", "Der Elefant ist …", "Die Giraffe ist …", "Ich mag …"],
    words: ["🐘 der Elefant", "🦒 die Giraffe", "🐎 das Pferd", "🐍 die Schlange", "🐢 die Schildkröte", "🦜 der Papagei"],
    example: "Der Elefant ist groß und grau. Die Giraffe ist gelb und braun. Das Pferd ist braun. Der Papagei ist grün. Die Schildkröte hat einen Hut! Das ist lustig.", voice: "m"
  },
  talk: {
    title: "Mein verrücktes Haustier",
    help: ["Was ist das für ein Tier?", "Wie heißt es?", "Was mag es?"],
    start: ["Ich habe …", "Mein Tier heißt …", "Es ist …", "Es mag …"],
    example: "Ich habe ein Zebra. Mein Zebra heißt Zorro. Es ist nicht schwarz und weiß. Es ist rot und blau! Es mag Eis. Es tanzt gern.", voice: "w"
  }
},

{
  id: "laender-a0",
  title: "Woher kommst du?",
  level: "A0",
  grammar: ["kommen aus", "wohnen in"],
  intro: "Timo kommt aus Berlin.",
  react: [
    { type: "answer", say: "Woher kommst du?", voice: "w", models: ["Ich komme aus Tschechien.", "Ich komme aus der Ukraine."] },
    { type: "answer", say: "Sprichst du Deutsch?", voice: "m", models: ["Ja, ein bisschen.", "Ja, ich spreche Deutsch und Englisch."] },
    { type: "finish", say: "Berlin ist in …", voice: "w", models: ["Berlin ist in Deutschland."] },
    { type: "question", say: "Ich komme aus Österreich.", voice: "m", models: ["Woher kommst du?"] },
    { type: "question", say: "Ich wohne in Prag.", voice: "w", models: ["Wo wohnst du?"] },
    { type: "react", ctx: "Ein Junge sagt:", say: "Hallo! Ich komme aus Italien.", voice: "m", models: ["Hallo! Ich komme aus Tschechien.", "Toll! Wie heißt du?"] }
  ],
  picture: {
    file: "laender.svg", title: "Vier Freunde",
    help: ["Wer ist das?", "Woher kommt er oder sie?", "Wo wohnt er oder sie?"],
    start: ["Das ist …", "Er kommt aus …", "Sie kommt aus …", "Er wohnt in …"],
    words: ["🇩🇪 Deutschland", "🇦🇹 Österreich", "🇨🇭 die Schweiz", "🇨🇿 Tschechien"],
    example: "Das ist Timo. Er kommt aus Deutschland. Er wohnt in Berlin. Das ist Klara. Sie kommt aus Österreich. Sie wohnt in Wien.", voice: "w"
  },
  talk: {
    title: "Ich komme vom Mond",
    help: ["Wie heißt du?", "Woher kommst du?", "Was sprichst du?"],
    start: ["Hallo! Ich heiße …", "Ich komme aus …", "Ich wohne in …", "Ich spreche …"],
    example: "Hallo! Ich heiße Luno. Ich komme vom Mond. Ich wohne in Mondstadt. Ich spreche Mondisch und Deutsch. Mein Haus ist sehr klein. Und du?", voice: "m"
  }
},

{
  id: "zahlen-a0",
  title: "Zahlen und Alter",
  level: "A0",
  grammar: ["Wie alt bist du?", "Zahlen"],
  intro: "Der Hund ist fünf Jahre alt.",
  react: [
    { type: "answer", say: "Wie alt bist du?", voice: "w", models: ["Ich bin dreizehn Jahre alt.", "Ich bin zwölf."] },
    { type: "answer", say: "Was ist fünf und drei?", voice: "m", models: ["Acht.", "Fünf und drei ist acht."] },
    { type: "finish", say: "Meine Lieblingszahl ist …", voice: "w", models: ["Meine Lieblingszahl ist sieben.", "Meine Lieblingszahl ist zwanzig."] },
    { type: "question", say: "Ich bin vierzehn Jahre alt.", voice: "m", models: ["Wie alt bist du?"] },
    { type: "question", say: "Mein Bruder ist zehn.", voice: "w", models: ["Wie alt ist dein Bruder?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Mein Hund ist zwanzig Jahre alt!", voice: "m", models: ["Oh! Er ist sehr alt.", "Zwanzig? Das ist lustig!"] }
  ],
  picture: {
    file: "zahlen.svg", title: "Eine Geburtstagsparty",
    help: ["Wer ist das?", "Wie alt sind sie?", "Wer hat Geburtstag?"],
    start: ["Das Baby ist …", "Der Junge ist …", "Das Mädchen ist …", "Der Hund ist …"],
    words: ["👶 das Baby", "👦 der Junge", "👧 das Mädchen", "👨 der Mann", "🐶 der Hund"],
    example: "Das Baby ist ein Jahr alt. Der Junge ist sieben Jahre alt. Das Mädchen ist dreizehn. Der Mann ist achtzehn. Er hat Geburtstag! Der Hund ist fünf.", voice: "m"
  },
  talk: {
    title: "Meine Lieblingszahl",
    help: ["Was ist deine Lieblingszahl?", "Welche Farbe hat die Zahl?", "Ist sie nett?"],
    start: ["Meine Lieblingszahl ist …", "Sie ist …", "Sie mag …"],
    example: "Meine Lieblingszahl ist acht. Sie ist rosa. Sie ist rund und nett. Sie mag Kuchen. Die Zahl sieben mag sie nicht!", voice: "w"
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

{
  id: "kiosk-a1",
  title: "Am Kiosk",
  level: "A1",
  grammar: ["Akkusativ", "nehmen", "möchten"],
  intro: "Ein Vogel nimmt die Pommes!",
  react: [
    { type: "role", ctx: "Du bist am Kiosk. Der Verkäufer sagt:", say: "Hallo! Was möchtest du?", voice: "m", models: ["Hallo! Ich möchte ein Eis, bitte.", "Ich nehme eine Limonade und Pommes, bitte."] },
    { type: "role", ctx: "Du kaufst Chips. Der Verkäufer fragt:", say: "Noch etwas?", voice: "m", models: ["Ja, ich nehme auch einen Apfelsaft.", "Nein, danke. Das ist alles."] },
    { type: "question", say: "Das kostet drei Euro.", voice: "w", models: ["Was kostet das?", "Was kosten die Pommes?"] },
    { type: "choose", say: "Was kaufst du lieber: Bonbons oder Kaugummi?", voice: "m", models: ["Ich kaufe lieber Bonbons. Sie schmecken gut.", "Ich nehme Kaugummi. Der ist billig."] },
    { type: "finish", say: "Am Kiosk kaufe ich oft …", voice: "w", models: ["Am Kiosk kaufe ich oft eine Limonade.", "Am Kiosk kaufe ich oft einen Hamburger."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Oh nein! Ich habe kein Geld!", voice: "m", models: ["Kein Problem. Ich bezahle.", "Hier sind zwei Euro."] },
    { type: "question", say: "Ja, der Hamburger schmeckt super!", voice: "w", models: ["Schmeckt der Hamburger gut?", "Schmeckt der Hamburger?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Das Eis kostet zehn Euro!", voice: "w", models: ["Zehn Euro? Das ist sehr teuer!", "Das ist zu teuer. Ich kaufe es nicht."] }
  ],
  picture: {
    file: "kiosk.svg", title: "Am Kiosk",
    help: ["Was kann man kaufen?", "Was kostet das?", "Was macht das Mädchen?", "Was ist das Problem?"],
    start: ["Am Kiosk kann man … kaufen.", "Das Eis kostet …", "Das Mädchen möchte …", "Der Vogel …"],
    words: ["der Verkäufer", "die Pommes", "die Limonade", "der Vogel"],
    example: "Am Kiosk kann man Eis, Limonade und Pommes kaufen. Das Eis kostet zwei Euro. Das Mädchen hat Geld. Es möchte etwas bezahlen. Der Vogel nimmt die Pommes! Der Junge ist sauer.", voice: "w"
  },
  talk: {
    title: "Mein eigener Kiosk",
    help: ["Wie heißt dein Kiosk?", "Was kann man da kaufen?", "Was kostet das?"],
    start: ["Mein Kiosk heißt …", "Man kann … kaufen.", "… kostet …"],
    example: "Mein Kiosk heißt Lecker. Man kann da Hamburger und Limonade kaufen. Ein Hamburger kostet zwei Euro. Das ist billig! Am Freitag bekommen alle Kinder ein Eis. Es kostet nichts.", voice: "m"
  }
},

{
  id: "berufe-a1",
  title: "Familie und Berufe",
  level: "A1",
  grammar: ["arbeiten als", "mein, sein, ihr"],
  intro: "Wer arbeitet wo?",
  react: [
    { type: "answer", say: "Welcher Beruf ist interessant?", voice: "w", models: ["Koch ist interessant. Ich koche gern.", "Ärztin ist ein interessanter Beruf."] },
    { type: "finish", say: "Ein Polizist muss …", voice: "m", models: ["Ein Polizist muss sportlich sein.", "Ein Polizist muss viel arbeiten."] },
    { type: "question", say: "Mein Onkel ist Mechaniker.", voice: "w", models: ["Was ist dein Onkel von Beruf?", "Was macht dein Onkel?"] },
    { type: "question", say: "Sie arbeitet im Krankenhaus.", voice: "m", models: ["Wo arbeitet sie?", "Wo arbeitet deine Tante?"] },
    { type: "choose", say: "Was findest du besser: Koch oder Fotograf?", voice: "w", models: ["Koch ist besser. Ich esse gern!", "Ich finde Fotograf besser. Fotos sind toll."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Mein Vater hat einen langen Bart.", voice: "m", models: ["Mein Vater hat auch einen Bart.", "Wirklich? Ist er lustig?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Ich möchte Friseurin werden.", voice: "w", models: ["Super! Dann bist du meine Friseurin.", "Tolle Idee! Du bist kreativ."] },
    { type: "finish", say: "Meine Lehrerin ist …", voice: "m", models: ["Meine Lehrerin ist lustig und nett.", "Meine Lehrerin ist streng, aber sympathisch."] }
  ],
  picture: {
    file: "berufe.svg", title: "Fünf Berufe",
    help: ["Was sind die Leute von Beruf?", "Wo arbeiten sie?", "Wie sehen sie aus?"],
    start: ["Der Mann ist …", "Er arbeitet …", "Die Ärztin hat …", "Die Lehrerin …"],
    words: ["der Koch", "der Mechaniker", "die Ärztin", "der Fotograf", "die Lehrerin"],
    example: "Links ist ein Koch. Er arbeitet im Restaurant und macht eine Suppe. Der Mechaniker repariert ein Auto. Das Auto ist sehr klein! Die Ärztin ist blond. Der Fotograf hat eine Kamera.", voice: "m"
  },
  talk: {
    title: "Meine Superhelden-Familie",
    help: ["Wer ist in der Familie?", "Was sind sie von Beruf?", "Was können sie?"],
    start: ["Mein Vater arbeitet als …", "Er kann …", "Meine Mutter ist …", "Mein Bruder …"],
    example: "Mein Vater arbeitet als Koch. Er kann in fünf Minuten hundert Pizzas machen! Meine Mutter ist Ärztin. Sie kann fliegen. Meine Schwester ist Polizistin. Sie ist sehr schnell und stark.", voice: "w"
  }
},

{
  id: "freizeit-a1",
  title: "Freizeit und Freunde",
  level: "A1",
  grammar: ["am liebsten", "möchten", "mit"],
  intro: "Komm mit in den Park!",
  react: [
    { type: "answer", say: "Was machst du am liebsten in der Freizeit?", voice: "w", models: ["Am liebsten treffe ich Freunde.", "Am liebsten faulenze ich."] },
    { type: "react", ctx: "Dein Freund fragt:", say: "Kommst du mit ins Kino?", voice: "m", models: ["Ja, gern! Wann gehen wir?", "Tut mir leid. Ich habe keine Zeit."] },
    { type: "finish", say: "Am Wochenende möchte ich …", voice: "w", models: ["Am Wochenende möchte ich ins Schwimmbad gehen.", "Am Wochenende möchte ich lange schlafen."] },
    { type: "question", say: "Die Party beginnt um sechs Uhr.", voice: "m", models: ["Wann beginnt die Party?", "Um wie viel Uhr beginnt die Party?"] },
    { type: "question", say: "Ich gehe mit Anna ins Konzert.", voice: "w", models: ["Mit wem gehst du ins Konzert?", "Was machst du heute?"] },
    { type: "choose", say: "Was machst du lieber: chatten oder Freunde treffen?", voice: "m", models: ["Ich treffe lieber Freunde. Das macht Spaß.", "Ich chatte lieber. Ich bin gern zu Hause."] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Ich mache am Samstag eine Party. Kommst du?", voice: "w", models: ["Tolle Idee! Ich komme gern.", "Schade, am Samstag kann ich leider nicht."] },
    { type: "finish", say: "Meine Freunde und ich …", voice: "m", models: ["Meine Freunde und ich spielen oft Basketball.", "Meine Freunde und ich machen gern Ausflüge."] }
  ],
  picture: {
    file: "freizeit.svg", title: "Im Park",
    help: ["Was machen die Leute?", "Wer hat Geburtstag?", "Was möchtest du am liebsten machen?"],
    start: ["Ein Mädchen liest …", "Ein Junge spielt …", "Die Mama hat …", "Am liebsten möchte ich …"],
    words: ["der Hund", "das Eis", "der Ballon", "das Flugzeug"],
    example: "Die Sonne scheint. Ein Junge spielt Fußball. Ein Mädchen liest ein Buch. Ein Junge hat ein Eis. Das Flugzeug sagt: Alles Gute, Mama! Am liebsten möchte ich mit dem Ballon fliegen.", voice: "w"
  },
  talk: {
    title: "Die beste Party",
    help: ["Wo ist die Party?", "Wer kommt?", "Was macht ihr?", "Was esst ihr?"],
    start: ["Meine Party ist …", "… kommen.", "Wir …", "Es gibt …"],
    example: "Meine Party ist im Schwimmbad. Alle meine Freunde kommen. Wir schwimmen und hören Musik. Es gibt Pizza und Kuchen. Um acht Uhr tanzen wir. Das macht viel Spaß!", voice: "m"
  }
},

{
  id: "gesund-a1",
  title: "Gesund und fit",
  level: "A1",
  grammar: ["Mir tut … weh", "man", "müssen"],
  intro: "Der Elefant hat Schnupfen!",
  react: [
    { type: "role", ctx: "Du bist krank. Die Ärztin fragt:", say: "Guten Tag! Was tut dir weh?", voice: "w", models: ["Mein Bauch tut weh.", "Mein Kopf tut weh und ich habe Fieber."] },
    { type: "finish", say: "Ich bin fit, denn ich …", voice: "m", models: ["Ich bin fit, denn ich laufe jeden Tag.", "Ich bin fit, denn ich trainiere oft."] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Ich habe Halsschmerzen.", voice: "w", models: ["Oh, das tut mir leid. Gute Besserung!", "Trink Tee! Gute Besserung!"] },
    { type: "question", say: "Mein Bein tut weh.", voice: "m", models: ["Was tut dir weh?", "Was ist los?"] },
    { type: "finish", say: "Man muss viel …", voice: "w", models: ["Man muss viel Wasser trinken.", "Man muss viel schlafen."] },
    { type: "choose", say: "Was machst du lieber: laufen oder schwimmen?", voice: "m", models: ["Ich schwimme lieber. Das ist gesund.", "Ich laufe lieber. Ich bin gern im Park."] },
    { type: "question", say: "Ja, ich habe Fieber.", voice: "w", models: ["Hast du Fieber?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich esse jeden Tag nur Schokolade!", voice: "m", models: ["Das ist nicht gesund!", "Du musst auch Obst essen!"] }
  ],
  picture: {
    file: "gesund.svg", title: "Im Wartezimmer",
    help: ["Wer ist krank?", "Was tut den Leuten weh?", "Was hat der Elefant?", "Was macht die Ärztin?"],
    start: ["Der Junge hat …", "Sein Bein …", "Das Mädchen hat …", "Der Elefant …"],
    words: ["das Wartezimmer", "der Schal", "die Schmerzen"],
    example: "Das ist ein Wartezimmer. Dem Jungen tut das Bein weh. Das Mädchen hat Zahnschmerzen. Der Elefant hat Schnupfen und einen roten Schal. Er muss viel Tee trinken. Die Ärztin ist nett.", voice: "m"
  },
  talk: {
    title: "Tipps für einen müden Drachen",
    help: ["Was ist das Problem?", "Was muss der Drache machen?", "Was kann er essen?"],
    start: ["Der Drache ist …", "Er muss …", "Er kann …"],
    example: "Der Drache ist müde und nicht fit. Er muss jeden Tag eine Stunde fliegen. Er muss auch früh ins Bett gehen. Er kann Obst und Gemüse essen. Und er muss viel Wasser trinken!", voice: "w"
  }
},

{
  id: "ferien-a1",
  title: "In den Ferien",
  level: "A1",
  grammar: ["war, hatte", "Perfekt"],
  intro: "Am Strand war es toll!",
  react: [
    { type: "answer", say: "Wo warst du in den Ferien?", voice: "w", models: ["Ich war am Meer.", "Ich war zu Hause. Das war auch schön."] },
    { type: "question", say: "Das Wetter war super!", voice: "m", models: ["Wie war das Wetter?"] },
    { type: "finish", say: "In den Ferien habe ich …", voice: "w", models: ["In den Ferien habe ich viel gespielt.", "In den Ferien habe ich einen Film gesehen."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich war auf einer Insel!", voice: "m", models: ["Toll! Wie war das Wetter?", "Super! Hast du Fotos?"] },
    { type: "choose", say: "Was findest du besser: das Meer oder die Berge?", voice: "w", models: ["Ich finde das Meer besser. Ich bade gern.", "Ich finde die Berge besser. Ich wandere gern."] },
    { type: "question", say: "Ich bin mit dem Zug gefahren.", voice: "m", models: ["Wie bist du gefahren?", "Bist du mit dem Auto gefahren?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Das Hotel war schrecklich!", voice: "w", models: ["Oh nein! Was war das Problem?", "Das tut mir leid. War das Zimmer klein?"] },
    { type: "finish", say: "Im Sommerlager …", voice: "m", models: ["Im Sommerlager war es lustig.", "Im Sommerlager hatte ich viele Freunde."] }
  ],
  picture: {
    file: "strand.svg", title: "Am Strand",
    help: ["Wie ist das Wetter?", "Was machen die Leute?", "Was ist im Meer?"],
    start: ["Am Strand …", "Ein Mädchen …", "Im Meer ist …", "Der Mann schläft …"],
    words: ["der Hai", "der Sonnenschirm", "die Sandburg", "das Boot"],
    example: "Die Sonne scheint und es ist warm. Ein Mädchen baut eine Burg aus Sand. Eine Frau hat ein Eis. Ein Junge schläft. Im Meer ist ein Hai! Aber der Mann oben schläft auch.", voice: "w"
  },
  talk: {
    title: "Meine Ferien auf dem Mond",
    help: ["Wie bist du gefahren?", "Was hast du gesehen?", "Was hast du gemacht?", "Wie war es?"],
    start: ["Ich war …", "Ich habe … gesehen.", "Ich habe … gespielt.", "Es war …"],
    example: "Ich war auf dem Mond. Ich bin mit einem Bus gefahren. Der Bus kann fliegen! Ich habe die Erde gesehen. Ich habe Fußball gespielt. Der Ball war sehr weit weg. Es war toll!", voice: "m"
  }
},

{
  id: "schule-a1",
  title: "Meine Schule",
  level: "A1",
  grammar: ["müssen", "können"],
  intro: "Die Lehrerin fliegt!",
  react: [
    { type: "answer", say: "Was ist dein Lieblingsfach?", voice: "w", models: ["Mein Lieblingsfach ist Kunst.", "Mein Lieblingsfach ist Informatik. Das ist interessant."] },
    { type: "finish", say: "Heute muss ich …", voice: "m", models: ["Heute muss ich Mathe lernen.", "Heute muss ich Hausaufgaben machen."] },
    { type: "question", say: "Wir haben um neun Uhr Deutsch.", voice: "w", models: ["Wann haben wir Deutsch?", "Was haben wir um neun Uhr?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Morgen haben wir einen Test!", voice: "m", models: ["Oh nein! Ich muss lernen.", "Kein Problem. Wir können zusammen lernen."] },
    { type: "role", ctx: "Du bist im Unterricht. Die Lehrerin fragt:", say: "Verstehst du das?", voice: "w", models: ["Ja, das ist einfach.", "Nein, können Sie das noch einmal sagen, bitte?"] },
    { type: "choose", say: "Was ist besser: Mathe oder Kunst?", voice: "m", models: ["Kunst ist besser. Ich male gern.", "Mathe ist besser. Das ist interessant."] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Ich habe eine Eins in Chemie!", voice: "w", models: ["Super! Du bist gut in Chemie.", "Toll! Kannst du mir helfen?"] },
    { type: "finish", say: "In der Pause …", voice: "m", models: ["In der Pause spreche ich mit meinen Freunden.", "In der Pause esse ich ein Brot."] }
  ],
  picture: {
    file: "klasse.svg", title: "Im Klassenzimmer",
    help: ["Was steht an der Tafel?", "Was machen die Schüler?", "Was macht die Lehrerin?", "Was ist komisch?"],
    start: ["An der Tafel steht …", "Ein Schüler …", "Die Lehrerin kann …", "Morgen müssen …"],
    words: ["die Tafel", "der Bär", "die Spinne", "der Fisch"],
    example: "An der Tafel steht: Ich mag Deutsch. Ein Junge liest. Ein Mädchen möchte etwas sagen. Ein Schüler schläft! Die Lehrerin kann fliegen. Morgen schreiben sie einen Test.", voice: "m"
  },
  talk: {
    title: "Eine perfekte Schule",
    help: ["Wann beginnt die Schule?", "Welche Fächer gibt es?", "Was kann man in der Pause machen?", "Was muss man nicht machen?"],
    start: ["Die Schule beginnt um …", "Es gibt …", "In der Pause kann man …", "Man muss nicht …"],
    example: "Die Schule beginnt um zehn Uhr. Es gibt nur drei Fächer: Sport, Kunst und Kochen. In der Pause kann man schwimmen. Man muss keine Hausaufgaben machen. Die Lehrer sind alle lustig.", voice: "w"
  }
},

{
  id: "mein-tag-a1",
  title: "Mein Tag",
  level: "A1",
  grammar: ["trennbare Verben", "um"],
  intro: "Um sieben Uhr klingelt der Wecker.",
  react: [
    { type: "answer", say: "Wann stehst du auf?", voice: "w", models: ["Ich stehe um halb sieben auf.", "Ich stehe um sieben Uhr auf."] },
    { type: "finish", say: "Am Nachmittag …", voice: "m", models: ["Am Nachmittag räume ich mein Zimmer auf.", "Am Nachmittag mache ich Hausaufgaben."] },
    { type: "question", say: "Es ist Viertel nach acht.", voice: "w", models: ["Wie spät ist es?"] },
    { type: "question", say: "Ich frühstücke um sieben Uhr.", voice: "m", models: ["Wann frühstückst du?", "Um wie viel Uhr frühstückst du?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Ich bin so müde!", voice: "w", models: ["Dann geh ins Bett!", "Ich auch. Ich schlafe immer zu wenig."] },
    { type: "finish", say: "Am Abend sehe ich …", voice: "m", models: ["Am Abend sehe ich oft fern.", "Am Abend sehe ich einen Film."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Oh nein, es ist schon acht Uhr!", voice: "m", models: ["Schnell! Die Schule beginnt!", "Kein Problem. Heute ist Sonntag!"] },
    { type: "choose", say: "Was machst du lieber: kochen oder einkaufen?", voice: "w", models: ["Ich koche lieber. Das macht Spaß.", "Ich kaufe lieber ein."] }
  ],
  picture: {
    file: "tag.svg", title: "Ein Tag von Emil",
    help: ["Was macht Emil um sieben Uhr?", "Was macht er am Vormittag?", "Und am Nachmittag?", "Und am Abend?"],
    start: ["Um sieben Uhr …", "Am Vormittag …", "Um sechzehn Uhr …", "Am Abend …"],
    words: ["der Wecker", "die Lehrerin", "der Fernseher"],
    example: "Um sieben Uhr ist Emil noch müde. Er muss aufstehen. Am Vormittag ist er in der Schule und lernt Mathe. Um sechzehn Uhr spielt er Fußball mit dem Hund. Am Abend schläft er. Die Katze sieht fern!", voice: "w"
  },
  talk: {
    title: "Ein Tag als Katze",
    help: ["Wann stehst du auf?", "Was isst du?", "Was machst du am Nachmittag?", "Was machst du in der Nacht?"],
    start: ["Ich bin eine Katze.", "Ich stehe um … auf.", "Am Nachmittag …", "In der Nacht …"],
    example: "Ich bin eine Katze. Ich stehe um elf Uhr auf. Dann frühstücke ich Fisch. Am Nachmittag schlafe ich wieder. Am Abend spiele ich mit einem Ball. In der Nacht gehe ich in den Garten und singe!", voice: "m"
  }
},

{
  id: "zimmer-a1",
  title: "Mein Zimmer",
  level: "A1",
  grammar: ["auf, unter, neben + Dativ"],
  intro: "Wo sind die Socken?",
  react: [
    { type: "answer", say: "Was ist in deinem Zimmer?", voice: "w", models: ["In meinem Zimmer ist ein Bett.", "In meinem Zimmer sind ein Tisch und ein Schrank."] },
    { type: "finish", say: "Auf dem Tisch ist …", voice: "m", models: ["Auf dem Tisch ist eine Lampe.", "Auf dem Tisch ist mein Notebook."] },
    { type: "question", say: "Der Stuhl steht neben dem Bett.", voice: "w", models: ["Wo steht der Stuhl?", "Wo ist der Stuhl?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich finde mein Handy nicht!", voice: "m", models: ["Ist es unter dem Bett?", "Es liegt auf dem Sessel."] },
    { type: "choose", say: "Was ist besser: ein großes Bett oder ein großer Fernseher?", voice: "w", models: ["Ein großes Bett ist besser. Ich schlafe gern.", "Ein großer Fernseher ist besser. Ich sehe gern Filme."] },
    { type: "question", say: "Ja, mein Zimmer ist sehr gemütlich.", voice: "m", models: ["Ist dein Zimmer gemütlich?"] },
    { type: "finish", say: "An der Wand …", voice: "w", models: ["An der Wand ist ein Poster.", "An der Wand sind viele Fotos."] },
    { type: "react", ctx: "Deine Mutter fragt:", say: "Warum ist eine Pizza unter dem Schrank?", voice: "w", models: ["Oh! Ich räume jetzt auf.", "Das war die Katze!"] }
  ],
  picture: {
    file: "zimmer.svg", title: "Ein lustiges Zimmer",
    help: ["Was ist in dem Zimmer?", "Wo ist die Katze?", "Was ist auf dem Tisch?", "Wo sind die Socken?"],
    start: ["In dem Zimmer ist …", "Unter dem Bett …", "Auf dem Tisch …", "An der Wand …"],
    words: ["die Maus", "die Socken", "die Pflanze", "die Schultasche"],
    example: "In dem Zimmer ist ein Bett. Unter dem Bett ist eine Katze. Neben dem Bett ist eine Maus! Auf dem Tisch stehen ein Notebook und eine Pizza. Die Socken sind auf der Lampe. Das ist lustig!", voice: "m"
  },
  talk: {
    title: "Mein Traumzimmer",
    help: ["Was ist in deinem Traumzimmer?", "Was ist an der Wand?", "Was machst du da?"],
    start: ["In meinem Traumzimmer gibt es …", "Neben dem Bett …", "An der Wand …", "Ich …"],
    example: "In meinem Traumzimmer gibt es ein Schwimmbad. Neben dem Schwimmbad steht mein Bett. An der Wand ist ein großer Fernseher. Unter dem Tisch schläft ein kleiner Löwe. Es ist sehr gemütlich!", voice: "w"
  }
},

{
  id: "weg-a1",
  title: "Wie komme ich …?",
  level: "A1",
  grammar: ["Imperativ", "mit + Dativ"],
  intro: "Wo ist die Bank?",
  react: [
    { type: "role", ctx: "Eine Frau fragt dich:", say: "Entschuldigung, wo ist die Post?", voice: "w", models: ["Gehen Sie geradeaus und dann links.", "Die Post ist hier rechts."] },
    { type: "answer", say: "Wie kommst du zur Schule?", voice: "m", models: ["Ich fahre mit dem Bus.", "Ich gehe zu Fuß."] },
    { type: "question", say: "Ich fahre mit der Straßenbahn.", voice: "w", models: ["Wie fährst du zur Schule?", "Wie kommst du zum Bahnhof?"] },
    { type: "finish", say: "Geh geradeaus und …", voice: "m", models: ["Geh geradeaus und dann rechts.", "Geh geradeaus und dann über die Brücke."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Der Bus kommt nicht!", voice: "m", models: ["Dann gehen wir zu Fuß.", "Wir nehmen ein Taxi."] },
    { type: "choose", say: "Was ist besser: Zug oder Flugzeug?", voice: "w", models: ["Das Flugzeug ist besser. Es ist schnell.", "Der Zug ist besser. Man sieht viel."] },
    { type: "question", say: "Nein, das ist nicht weit.", voice: "m", models: ["Ist das weit?", "Ist das Museum weit?"] },
    { type: "role", ctx: "Du bist in der Stadt. Ein Mann fragt:", say: "Wie komme ich zum Museum?", voice: "m", models: ["Nehmen Sie die U-Bahn.", "Gehen Sie zu Fuß. Das ist nicht weit."] }
  ],
  picture: {
    file: "weg.svg", title: "Ein Stadtplan",
    help: ["Was gibt es in der Stadt?", "Wo ist die Bank?", "Wie kommt das Mädchen zur Schule?"],
    start: ["In der Stadt gibt es …", "Die Bank ist neben …", "Geh …", "Fahr mit …"],
    words: ["geradeaus", "links", "rechts", "die Ampel", "die Kreuzung"],
    example: "In der Stadt gibt es eine Kirche und eine Bank. Es gibt auch eine Apotheke. Der Supermarkt ist rechts. Das Mädchen möchte zur Schule. Geh geradeaus und dann rechts! Oder fahr mit dem Bus. Die Schildkröte ist langsam.", voice: "w"
  },
  talk: {
    title: "Der Weg zum Schatz",
    help: ["Wo beginnt der Weg?", "Wohin muss man gehen?", "Wo ist der Schatz?"],
    start: ["Geh aus dem Haus.", "Dann geh …", "Nimm …", "Der Schatz ist …"],
    example: "Geh aus dem Haus und dann links. Fahr mit dem Bus zum Bahnhof. Geh über die Brücke und dann geradeaus. Neben der Kirche steht ein großer Baum. Der Schatz ist unter dem Baum!", voice: "m"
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
},

{
  id: "freunde-a2",
  title: "Beste Freunde",
  level: "A2",
  grammar: ["weil", "Dativpronomen"],
  intro: "Ein guter Freund hilft beim Umzug.",
  react: [
    { type: "finish", say: "Ein guter Freund ist …", voice: "w", models: ["Ein guter Freund ist ehrlich und treu.", "Ein guter Freund ist immer für mich da."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich bin heute so traurig.", voice: "m", models: ["Was ist passiert? Kann ich dir helfen?", "Das tut mir leid. Möchtest du mit mir sprechen?"] },
    { type: "question", say: "Wir haben uns gestritten, weil er gelogen hat.", voice: "w", models: ["Warum habt ihr euch gestritten?"] },
    { type: "choose", say: "Was ist wichtiger: ehrlich sein oder lustig sein? Warum?", voice: "m", models: ["Ehrlich sein ist wichtiger, weil ich keine Lügen mag.", "Lustig sein ist wichtiger, weil ich gern lache."] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Es tut mir leid. Ich habe dein Geheimnis verraten.", voice: "w", models: ["Das finde ich nicht gut. Bitte mach das nie wieder!", "Ich bin traurig, aber danke, dass du ehrlich bist."] },
    { type: "finish", say: "Ich ärgere mich, wenn …", voice: "m", models: ["Ich ärgere mich, wenn jemand lügt.", "Ich ärgere mich, wenn mein Freund zu spät kommt."] },
    { type: "question", say: "Ja, wir haben uns wieder vertragen.", voice: "w", models: ["Habt ihr euch wieder vertragen?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe dir einen Kuchen gebacken!", voice: "m", models: ["Wow, das ist lieb von dir! Vielen Dank!", "Für mich? Ich freue mich sehr!"] }
  ],
  picture: {
    file: "umzug.svg", title: "Der Umzug",
    help: ["Was passiert hier?", "Wer hilft?", "Wie fühlen sich die Leute?", "Was macht die Oma?"],
    start: ["Eine Familie zieht um.", "Zwei Freunde …", "Der Junge freut sich, weil …", "Die Oma hat …"],
    words: ["das Sofa", "die Kisten", "umziehen"],
    example: "Eine Familie zieht um. Zwei Freunde tragen ein Sofa. Das Sofa ist sehr schwer. Die Bücher sind auf den Boden gefallen. Ein kleiner Junge freut sich, weil er ein neues Zimmer bekommt. Die Katze schläft auf einer Kiste. Die Oma hat einen Kuchen gebacken, weil alle Hunger haben.", voice: "w"
  },
  talk: {
    title: "Der perfekte Freund oder die perfekte Freundin",
    help: ["Wie ist er oder sie?", "Was macht ihr zusammen?", "Warum ist das wichtig?"],
    start: ["Mein perfekter Freund ist …", "Er hilft mir, wenn …", "Das ist wichtig, weil …"],
    example: "Mein perfekter Freund ist ehrlich und lustig. Er hilft mir, wenn ich Probleme habe. Er verrät keine Geheimnisse. Das ist wichtig, weil ich ihm alles erzähle. Wir spielen zusammen Basketball und lachen viel. Manchmal streiten wir, aber wir vertragen uns schnell.", voice: "m"
  }
},

{
  id: "einkaufen-a2",
  title: "Einkaufen und Taschengeld",
  level: "A2",
  grammar: ["Komparativ", "dass"],
  intro: "Was kaufst du mit deinem Taschengeld?",
  react: [
    { type: "answer", say: "Was kaufst du mit deinem Taschengeld?", voice: "w", models: ["Ich kaufe oft Bücher und Süßigkeiten.", "Ich kaufe nichts. Ich spare für ein Fahrrad."] },
    { type: "role", ctx: "Du bist im Geschäft. Der Verkäufer fragt:", say: "Kann ich dir helfen?", voice: "m", models: ["Ja, bitte. Haben Sie dieses T-Shirt in Größe M?", "Nein, danke. Ich schaue nur."] },
    { type: "question", say: "Die Umkleidekabine ist dort links.", voice: "w", models: ["Entschuldigung, wo ist die Umkleidekabine?"] },
    { type: "finish", say: "Die Hose gefällt mir nicht, weil …", voice: "m", models: ["Die Hose gefällt mir nicht, weil sie zu groß ist.", "Die Hose gefällt mir nicht, weil sie altmodisch ist."] },
    { type: "choose", say: "Wo kaufst du lieber ein: im Internet oder im Geschäft? Warum?", voice: "w", models: ["Ich kaufe lieber im Geschäft ein, weil ich alles anprobieren kann.", "Ich kaufe lieber im Internet ein, weil es günstiger ist."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe mein ganzes Geld ausgegeben!", voice: "m", models: ["Oh nein! Was hast du gekauft?", "Du musst besser sparen!"] },
    { type: "question", say: "Das Sweatshirt kostet jetzt nur zehn Euro.", voice: "w", models: ["Wie viel kostet das Sweatshirt?", "Was kostet das Sweatshirt jetzt?"] },
    { type: "role", ctx: "Du möchtest eine Jacke umtauschen. Der Verkäufer fragt:", say: "Was ist das Problem?", voice: "m", models: ["Die Jacke ist mir zu klein. Hier ist der Kassenbon.", "Die Jacke ist kaputt. Kann ich sie umtauschen?"] }
  ],
  picture: {
    file: "einkaufen.svg", title: "Auf dem Markt",
    help: ["Was kann man hier kaufen?", "Was machen die Leute?", "Was ist komisch?", "Ist es hier besser als im Supermarkt?"],
    start: ["Auf dem Markt kann man …", "Eine Frau kauft …", "Im Fenster sieht man …", "Ich glaube, dass …"],
    words: ["der Musiker", "das Krokodil", "das Fahrrad"],
    example: "Auf dem Markt kann man Äpfel und Käse kaufen. Eine Frau bezahlt ihre Äpfel. Ein Mann spielt Gitarre. Viele Äpfel sind auf den Boden gefallen. Im Fenster sieht man ein Krokodil! Ich glaube, dass der Markt schöner ist als ein Supermarkt, weil man draußen ist.", voice: "m"
  },
  talk: {
    title: "Hundert Euro für mich!",
    help: ["Woher hast du das Geld?", "Was kaufst du?", "Wie viel sparst du?", "Warum?"],
    start: ["Ich habe hundert Euro …", "Zuerst kaufe ich …", "Dann …", "Ich spare …, weil …"],
    example: "Ich habe hundert Euro von meiner Oma bekommen. Zuerst kaufe ich neue Schuhe, weil meine alten Schuhe zu klein sind. Ich vergleiche die Preise und suche ein Sonderangebot. Dann gehe ich mit einem Freund Eis essen. Dreißig Euro spare ich, weil ich im Sommer ein Fahrrad kaufen möchte.", voice: "w"
  }
},

{
  id: "maerchen-a2",
  title: "Ein Märchen der Brüder Grimm",
  level: "A2",
  grammar: ["Präteritum", "Perfekt"],
  intro: "Der Frosch hat eine Krone.",
  react: [
    { type: "answer", say: "Welches Märchen magst du?", voice: "w", models: ["Ich mag den Froschkönig.", "Ich mag Hänsel und Gretel, weil es spannend ist."] },
    { type: "finish", say: "Es war einmal ein König. Er war …", voice: "m", models: ["Es war einmal ein König. Er war sehr reich.", "Es war einmal ein König. Er war arm, aber klug."] },
    { type: "role", ctx: "Du bist im Märchen. Die gute Hexe fragt:", say: "Du hast einen Wunsch. Was wünschst du dir?", voice: "w", models: ["Ich möchte fliegen.", "Ich möchte sehr klug sein."] },
    { type: "question", say: "Der Schatz ist im Brunnen.", voice: "m", models: ["Wo ist der Schatz?"] },
    { type: "react", ctx: "Ein Frosch sagt zu dir:", say: "Küss mich! Ich bin ein Prinz!", voice: "m", models: ["Nein, danke! Du bist mir zu nass.", "Wirklich? Das glaube ich dir nicht."] },
    { type: "choose", say: "Wer ist besser: der König oder die Hexe? Warum?", voice: "w", models: ["Die Hexe ist besser, weil sie zaubern kann.", "Der König ist besser, weil er viel Gold hat."] },
    { type: "finish", say: "Die Prinzessin war mutig, weil …", voice: "m", models: ["Die Prinzessin war mutig, weil sie allein in den Wald ging.", "Die Prinzessin war mutig, weil sie den Wolf fand."] },
    { type: "react", ctx: "Eine Freundin sagt:", say: "Ich finde Märchen langweilig.", voice: "w", models: ["Warum? Ich finde sie sehr spannend.", "Dann lies den Froschkönig! Der ist lustig."] }
  ],
  picture: {
    file: "maerchen.svg", title: "Im Märchenland",
    help: ["Wer ist auf dem Bild?", "Was machen sie?", "Was möchte der Frosch?", "Wie geht das Märchen weiter?"],
    start: ["Auf dem Bild sieht man …", "Die Prinzessin zeigt auf …", "Der Frosch möchte …", "Ich glaube, dass …"],
    words: ["der Brunnen", "der Wolf", "die Hexe", "das Schloss", "die goldene Kugel"],
    example: "Auf dem Bild sieht man ein Schloss. Die Prinzessin steht am Brunnen. Der Frosch hat eine Krone. Ich glaube, dass er ein Prinz ist. Der König ist böse, weil er keine Frösche mag. Die Hexe fliegt über den Wald. Der Wolf sieht aus wie eine Oma. Das ist komisch!", voice: "w"
  },
  talk: {
    title: "Mein eigenes Märchen",
    help: ["Wer ist die Hauptperson?", "Was war das Problem?", "Wer hat geholfen?", "Wie war das Ende?"],
    start: ["Es war einmal …", "Eines Tages …", "Dann …", "Am Ende …"],
    example: "Es war einmal ein kleiner Esel. Er war arm, aber sehr klug. Eines Tages ging er in den Wald. Dort fand er einen Schatz. Ein Räuber sagte: Das ist mein Gold! Der Esel sang so laut, dass der Räuber Angst hatte. Am Ende war der Esel reich und kaufte ein Schloss.", voice: "m"
  }
},

{
  id: "feste-a2",
  title: "Feste in D-A-CH",
  level: "A2",
  grammar: ["Perfekt", "am, im, zu"],
  intro: "Auf dem Weihnachtsmarkt ist viel los.",
  react: [
    { type: "answer", say: "Was ist dein Lieblingsfest?", voice: "w", models: ["Mein Lieblingsfest ist Weihnachten.", "Mein Lieblingsfest ist Silvester, weil ich das Feuerwerk mag."] },
    { type: "finish", say: "Zu Weihnachten habe ich …", voice: "m", models: ["Zu Weihnachten habe ich ein Buch bekommen.", "Zu Weihnachten habe ich mit meiner Oma gebacken."] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Frohe Weihnachten!", voice: "w", models: ["Danke! Dir auch frohe Weihnachten!", "Frohe Weihnachten! Hier ist ein Geschenk für dich."] },
    { type: "question", say: "Ich habe mich als Pirat verkleidet.", voice: "m", models: ["Als was hast du dich verkleidet?", "Was für ein Kostüm hast du getragen?"] },
    { type: "question", say: "Der Osterhase hat die Eier im Garten versteckt.", voice: "w", models: ["Wo hat der Osterhase die Eier versteckt?"] },
    { type: "choose", say: "Welches Fest findest du schöner: Weihnachten oder Karneval? Warum?", voice: "m", models: ["Ich finde Weihnachten schöner, weil die Familie zusammen ist.", "Ich finde Karneval schöner, weil alle lustige Kostüme tragen."] },
    { type: "role", ctx: "Du bist auf dem Weihnachtsmarkt. Die Verkäuferin fragt:", say: "Was darf es sein?", voice: "w", models: ["Ich nehme einen Lebkuchen, bitte.", "Ich möchte zwei Kerzen. Was kosten sie?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe kein Kostüm für die Party!", voice: "m", models: ["Du kannst mein Kostüm leihen.", "Kein Problem. Wir machen eine Maske."] }
  ],
  picture: {
    file: "weihnachtsmarkt.svg", title: "Auf dem Weihnachtsmarkt",
    help: ["Wo sind die Leute?", "Was kann man kaufen?", "Was machen die Leute?", "Was macht der Weihnachtsmann?"],
    start: ["Das ist ein …", "Man kann … kaufen.", "Ein Kind hat …", "Der Weihnachtsmann …"],
    words: ["der Weihnachtsmann", "der Kakao", "das Geschenk"],
    example: "Das ist ein Weihnachtsmarkt am Abend. Es schneit. In der Mitte steht ein großer Weihnachtsbaum. Links kann man Lebkuchen kaufen und rechts Kerzen. Ein Junge trinkt Kakao. Ein anderes Kind hat ein Geschenk bekommen. Der Weihnachtsmann macht ein Foto mit seinem Handy!", voice: "m"
  },
  talk: {
    title: "Ein neues Fest",
    help: ["Wie heißt dein Fest?", "Wann feiert man es?", "Was macht man?", "Was isst man?"],
    start: ["Mein Fest heißt …", "Man feiert es im …", "Alle Leute …", "Man isst …"],
    example: "Mein Fest heißt Pyjama-Tag. Man feiert es im Februar, weil es dann kalt ist. Alle Leute tragen den ganzen Tag einen Pyjama, auch in der Schule. Man isst Pfannkuchen im Bett. Am Abend sehen alle zusammen einen Film. Letztes Jahr habe ich zwölf Stunden geschlafen!", voice: "w"
  }
},

{
  id: "filme-a2",
  title: "Filme, Serien und Musik",
  level: "A2",
  grammar: ["dass", "Adjektive"],
  intro: "Wer steht auf der Bühne?",
  react: [
    { type: "answer", say: "Welche Musik hörst du gern?", voice: "w", models: ["Ich höre am liebsten Popmusik.", "Ich höre gern Rap, weil ich den Rhythmus mag."] },
    { type: "finish", say: "Ich finde, dass Komödien …", voice: "m", models: ["Ich finde, dass Komödien witzig sind.", "Ich finde, dass Komödien oft langweilig sind."] },
    { type: "question", say: "Der Film war sehr spannend.", voice: "w", models: ["Wie war der Film?", "Wie hat dir der Film gefallen?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe zwei Karten für das Konzert! Möchtest du mitkommen?", voice: "m", models: ["Ja, unbedingt! Wann beginnt es?", "Vielen Dank! Welche Band spielt?"] },
    { type: "choose", say: "Was siehst du lieber: Filme oder Serien? Warum?", voice: "w", models: ["Ich sehe lieber Serien, weil sie länger sind.", "Ich sehe lieber Filme, weil ich dann das Ende kenne."] },
    { type: "question", say: "Die Hauptrolle spielt eine junge Schauspielerin.", voice: "m", models: ["Wer spielt die Hauptrolle?"] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Der Film war so gruselig!", voice: "w", models: ["Hattest du Angst?", "Ich mag gruselige Filme. Wie heißt er?"] },
    { type: "finish", say: "Ich kann die Serie empfehlen, weil …", voice: "m", models: ["Ich kann die Serie empfehlen, weil die Schauspieler toll sind.", "Ich kann die Serie empfehlen, weil sie sehr lustig ist."] }
  ],
  picture: {
    file: "konzert.svg", title: "Ein Konzert im Sommer",
    help: ["Wer steht auf der Bühne?", "Was macht das Publikum?", "Ist jemand nicht glücklich?", "Möchtest du da sein?"],
    start: ["Das Bild zeigt …", "Auf der Bühne …", "Das Publikum …", "Ich glaube, dass …"],
    words: ["die Bühne", "das Publikum", "das Zelt", "der Schuh"],
    example: "Das Bild zeigt ein Konzert am Abend. Auf der Bühne steht eine Band. Der Mann spielt Gitarre und die Frau singt. Das Publikum tanzt. Ein Hund hat einen Schuh genommen! Ein alter Mann ist böse. Ich glaube, dass die Musik für ihn zu laut ist. Ich möchte da sein.", voice: "w"
  },
  talk: {
    title: "Mein Film",
    help: ["Wie heißt der Film?", "Wer spielt die Hauptrolle?", "Was passiert?", "Warum soll man ihn sehen?"],
    start: ["Mein Film heißt …", "Die Hauptrolle spielt …", "In dem Film …", "Man soll ihn sehen, weil …"],
    example: "Mein Film heißt Der Hamster aus dem All. Es ist eine Komödie. Die Hauptrolle spielt mein Hamster. In dem Film kommt er auf die Erde und sucht Käse. Er lernt einen Jungen kennen und sie werden Freunde. Man soll den Film sehen, weil er witzig und spannend ist.", voice: "m"
  }
},

{
  id: "handy-a2",
  title: "Handy und Internet",
  level: "A2",
  grammar: ["wenn", "sollen, dürfen"],
  intro: "Fotos im Museum: Darf man das?",
  react: [
    { type: "answer", say: "Was machst du oft mit dem Handy?", voice: "w", models: ["Ich schicke Nachrichten und höre Musik.", "Ich sehe oft Videos."] },
    { type: "finish", say: "Ich schalte mein Handy aus, wenn …", voice: "m", models: ["Ich schalte mein Handy aus, wenn ich schlafe.", "Ich schalte mein Handy aus, wenn ich lernen muss."] },
    { type: "react", ctx: "Deine Freundin sagt:", say: "Oh nein, mein Akku ist leer!", voice: "w", models: ["Hier, du kannst mein Ladekabel nehmen.", "Möchtest du mein Handy benutzen?"] },
    { type: "question", say: "Nein, im Unterricht dürfen wir das Handy nicht benutzen.", voice: "m", models: ["Dürft ihr im Unterricht das Handy benutzen?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Jemand im Internet möchte mein Passwort haben!", voice: "m", models: ["Du darfst es nicht sagen! Das ist gefährlich.", "Du sollst die Person blockieren."] },
    { type: "choose", say: "Was ist besser: eine Nachricht schreiben oder telefonieren? Warum?", voice: "w", models: ["Eine Nachricht ist besser, weil es schneller geht.", "Telefonieren ist besser, weil man die Person hört."] },
    { type: "question", say: "Ich habe das Video gestern hochgeladen.", voice: "m", models: ["Wann hast du das Video hochgeladen?"] },
    { type: "finish", say: "Man soll im Internet nie …", voice: "w", models: ["Man soll im Internet nie die Adresse schreiben.", "Man soll im Internet nie böse Kommentare schreiben."] }
  ],
  picture: {
    file: "museum.svg", title: "Im Museum",
    help: ["Wo sind die Leute?", "Wer hat ein Handy?", "Was darf man hier nicht machen?", "Was machen die zwei Männer?"],
    start: ["Die Leute sind …", "Zwei Kinder …", "Man darf nicht …", "Ein Mann …"],
    words: ["der Dinosaurier", "berühren", "fotografieren"],
    example: "Die Leute sind in einem Museum. Dort steht ein großer Dinosaurier. Ein Junge sieht nur auf sein Handy. Ein Mädchen macht ein Foto. Ein anderer Junge möchte den Dinosaurier berühren, aber das darf man nicht. Ein Mann ruft laut. Der andere Mann schläft, weil er müde ist.", voice: "m"
  },
  talk: {
    title: "Eine Woche ohne Handy",
    help: ["Was ist passiert?", "Was war schwer?", "Was hast du gemacht?", "Wie war die Woche am Ende?"],
    start: ["Eine Woche lang habe ich …", "Am Anfang war es …, weil …", "Dann habe ich …", "Am Ende …"],
    example: "Eine Woche lang habe ich mein Handy nicht benutzt. Am Anfang war es schwer, weil ich keine Nachrichten schreiben konnte. Dann habe ich ein Buch gelesen und viel mit meinen Freunden gespielt. Ich habe auch besser geschlafen. Am Ende hatte ich dreihundert neue Nachrichten!", voice: "w"
  }
},

{
  id: "beruf-a2",
  title: "Mein Traumberuf",
  level: "A2",
  grammar: ["möchte … werden", "weil"],
  intro: "Wer arbeitet am Flughafen?",
  react: [
    { type: "answer", say: "Was möchtest du werden?", voice: "w", models: ["Ich möchte Tierärztin werden.", "Ich möchte Pilot werden, weil ich gern reise."] },
    { type: "finish", say: "Ich interessiere mich für …", voice: "m", models: ["Ich interessiere mich für Computer.", "Ich interessiere mich für Musik und Kunst."] },
    { type: "question", say: "Weil ich Tiere liebe.", voice: "w", models: ["Warum möchtest du Tierärztin werden?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich möchte Feuerwehrmann werden.", voice: "m", models: ["Toll! Das ist ein wichtiger Beruf.", "Wirklich? Ist das nicht gefährlich?"] },
    { type: "choose", say: "Wo möchtest du lieber arbeiten: im Büro oder draußen? Warum?", voice: "w", models: ["Ich möchte lieber draußen arbeiten, weil ich die Natur mag.", "Ich möchte lieber im Büro arbeiten, weil es dort warm ist."] },
    { type: "role", ctx: "Du möchtest ein Praktikum machen. Der Chef fragt:", say: "Was sind deine Stärken?", voice: "m", models: ["Ich bin kreativ und zuverlässig.", "Ich kann gut organisieren und ich helfe gern."] },
    { type: "question", say: "Ja, ich habe ein Praktikum gemacht.", voice: "w", models: ["Hast du ein Praktikum gemacht?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Ich habe die Prüfung geschafft!", voice: "m", models: ["Super! Ich freue mich für dich.", "Toll! Hast du viel gelernt?"] }
  ],
  picture: {
    file: "flughafen.svg", title: "Am Flughafen",
    help: ["Wer arbeitet am Flughafen?", "Was machen die anderen Leute?", "Wer hat ein Problem?", "Möchtest du hier arbeiten?"],
    start: ["Am Flughafen arbeiten …", "Der Pilot …", "Eine Frau rennt, weil …", "Ich möchte hier …, weil …"],
    words: ["der Pilot", "das Flugzeug", "der Koffer"],
    example: "Das Bild zeigt einen Flughafen. Der Pilot geht mit seinem Koffer zum Flugzeug. Eine Frau rennt, weil sie zu spät ist. Ein Kind weint, weil sein Eis auf den Boden gefallen ist. Ein Mann schläft. Ich möchte hier arbeiten, weil man viele Leute sieht. Aber der Beruf ist sicher stressig.", voice: "w"
  },
  talk: {
    title: "Der verrückteste Beruf der Welt",
    help: ["Wie heißt der Beruf?", "Was muss man machen?", "Was muss man können?", "Warum ist er toll?"],
    start: ["Mein Traumberuf ist …", "Man muss …", "Man soll … sein.", "Der Beruf ist toll, weil …"],
    example: "Mein Traumberuf ist Eis-Tester. Man muss jeden Tag zehn neue Sorten Eis probieren. Dann schreibt man, welches Eis am besten schmeckt. Man soll selbstständig und kreativ sein. Eine Prüfung gibt es auch, aber sie ist nicht schwer. Der Beruf ist toll, weil man nie Hunger hat.", voice: "m"
  }
},

{
  id: "umwelt-a2",
  title: "Müll und Umwelt",
  level: "A2",
  grammar: ["man", "müssen", "weil"],
  intro: "Eine Socke im Park?",
  react: [
    { type: "answer", say: "Was machst du für die Umwelt?", voice: "w", models: ["Ich trenne den Müll.", "Ich fahre oft mit dem Fahrrad."] },
    { type: "finish", say: "Man muss Wasser sparen, weil …", voice: "m", models: ["Man muss Wasser sparen, weil es wichtig ist.", "Man muss Wasser sparen, weil Trinkwasser nicht überall genug da ist."] },
    { type: "question", say: "Das Papier kommt in die blaue Tonne.", voice: "w", models: ["Wohin kommt das Papier?"] },
    { type: "react", ctx: "Dein Freund wirft eine Dose auf den Boden und sagt:", say: "Das ist doch egal!", voice: "m", models: ["Nein, das ist nicht egal! Dort ist ein Mülleimer.", "Bitte wirf die Dose in den Müll!"] },
    { type: "role", ctx: "Du bist im Supermarkt. Die Verkäuferin fragt:", say: "Brauchst du eine Plastiktüte?", voice: "w", models: ["Nein, danke. Ich habe eine Tasche dabei.", "Nein, Plastik ist nicht gut für die Umwelt."] },
    { type: "choose", say: "Was ist besser für die Umwelt: der Bus oder das Auto? Warum?", voice: "m", models: ["Der Bus ist besser, weil viele Leute mitfahren können.", "Der Bus ist umweltfreundlicher, weil er weniger Energie verbraucht."] },
    { type: "question", say: "Ja, wir haben gestern zehn Bäume gepflanzt.", voice: "w", models: ["Habt ihr gestern Bäume gepflanzt?", "Was habt ihr gestern gemacht?"] },
    { type: "finish", say: "Ich mache das Licht aus, wenn …", voice: "m", models: ["Ich mache das Licht aus, wenn ich aus dem Zimmer gehe.", "Ich mache das Licht aus, wenn ich schlafe."] }
  ],
  picture: {
    file: "muell.svg", title: "Müll im Park",
    help: ["Was machen die Kinder?", "Wo liegt Müll?", "Was kommt in welche Tonne?", "Was ist im Wasser?"],
    start: ["Die Kinder sammeln …", "Die Banane kommt …", "Im Wasser …", "Man muss …"],
    words: ["die Tonne", "die Dose", "der Becher", "die Fabrik"],
    example: "Zwei Kinder sammeln Müll im Park. Das Mädchen hat eine Banane. Sie kommt in den Biomüll. Der Junge wirft eine Zeitung in die blaue Tonne. Im Wasser liegen ein Becher und eine Dose. Das ist schlecht für die Tiere. Hinten steht eine Fabrik. Die Luft ist dort schmutzig.", voice: "m"
  },
  talk: {
    title: "Eine Maschine gegen Müll",
    help: ["Wie heißt deine Maschine?", "Wie sieht sie aus?", "Was kann sie?", "Warum brauchen wir sie?"],
    start: ["Meine Maschine heißt …", "Sie sieht aus wie …", "Sie kann …", "Wir brauchen sie, weil …"],
    example: "Meine Maschine heißt Müllfresser. Sie sieht aus wie ein grünes Krokodil. Sie fährt durch die Stadt und sammelt Plastik. Dann macht sie aus dem Plastik neue Bänke für den Park. Sie braucht nur Sonne und keinen Strom. Wir brauchen sie, weil zu viel Müll auf der Straße liegt.", voice: "w"
  }
},

{
  id: "stadt-a2",
  title: "Stadt oder Land?",
  level: "A2",
  grammar: ["Komparativ", "dass"],
  intro: "Ein Schaf wartet auf die Straßenbahn.",
  react: [
    { type: "choose", say: "Wo möchtest du lieber leben: in der Stadt oder auf dem Land? Warum?", voice: "w", models: ["Ich möchte lieber in der Stadt leben, weil es dort mehr Kinos gibt.", "Ich möchte lieber auf dem Land leben, weil es ruhiger ist."] },
    { type: "finish", say: "Ein Vorteil von der Stadt ist, dass …", voice: "m", models: ["Ein Vorteil von der Stadt ist, dass viele Busse fahren.", "Ein Vorteil von der Stadt ist, dass man überall einkaufen kann."] },
    { type: "question", say: "Auf dem Land ist die Luft besser.", voice: "w", models: ["Wo ist die Luft besser?"] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Wir ziehen auf einen Bauernhof um!", voice: "m", models: ["Toll! Habt ihr dann auch Tiere?", "Wirklich? Ist das nicht weit weg?"] },
    { type: "question", say: "Nein, unser Dorf hat kein Kino.", voice: "w", models: ["Gibt es in eurem Dorf ein Kino?", "Hat euer Dorf ein Kino?"] },
    { type: "finish", say: "In der Großstadt ist es lauter als …", voice: "m", models: ["In der Großstadt ist es lauter als auf dem Land.", "In der Großstadt ist es lauter als in einem Dorf."] },
    { type: "role", ctx: "Du bist neu im Haus. Die Nachbarin fragt:", say: "Hallo! Wie gefällt dir die neue Wohnung?", voice: "w", models: ["Danke, sehr gut! Der Balkon ist toll.", "Sie ist schön, aber die Straße ist laut."] },
    { type: "react", ctx: "Dein Freund sagt:", say: "Wir stehen schon eine Stunde im Stau!", voice: "m", models: ["Nächstes Mal fahren wir mit der U-Bahn.", "Dann komme ich allein ins Kino. Schade!"] }
  ],
  picture: {
    file: "stadtland.svg", title: "Links die Stadt, rechts das Land",
    help: ["Was sieht man links?", "Was sieht man rechts?", "Wo ist es ruhiger?", "Was macht das Schaf in der Stadt?"],
    start: ["Links sieht man …", "Rechts gibt es …", "Auf dem Land ist es … als …", "Ich glaube, dass das Schaf …"],
    words: ["das Hochhaus", "der Stau", "der Bauernhof", "der Traktor", "das Schaf"],
    example: "Links sieht man eine Großstadt. Die Häuser sind hoch und es gibt viel Verkehr. Rechts sieht man einen Bauernhof mit Tieren. Auf dem Land ist es ruhiger als in der Stadt. Die Luft ist auch besser. Aber in der Stadt wartet ein Schaf! Ich glaube, dass es ins Kino fahren möchte.", voice: "w"
  },
  talk: {
    title: "Meine Traumstadt",
    help: ["Wie heißt die Stadt?", "Was gibt es dort?", "Was gibt es nicht?", "Warum leben die Leute gern dort?"],
    start: ["Meine Traumstadt heißt …", "Dort gibt es …, aber keine …", "Man kann …", "Die Leute leben gern dort, weil …"],
    example: "Meine Traumstadt heißt Sonnenstadt. Dort gibt es viele Bäume, aber keine Autos. Die Leute fahren mit dem Fahrrad oder mit dem Boot. Auf jedem Haus ist ein Garten. In der Mitte ist ein großer Spielplatz, auch für Erwachsene. Die Leute leben gern dort, weil es ruhig und grün ist.", voice: "m"
  }
}

];

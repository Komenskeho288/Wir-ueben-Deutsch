/* Question cards for "Dreh die Karte um!" in the Playtime (Spiele) tab.
   One card: [question, example answer, picture on the front, picture on the back]
   *stars* make words bold. A picture is one or more emoji: "emoji x y size [turn] [f]", separated by ";"
   x, y = middle of the emoji in % of the picture, size = % of the picture's width, turn = degrees, f = mirror. */
const CARDS = {
a0: [
["Trinkt der Hund Kakao?", "Nein, er *trinkt* Wasser.", "🐶 40 54 62; ☕ 80 70 34", "🐶 40 54 62; 💧 80 60 32"],
["Woher kommt die Pizza?", "Sie *kommt* aus Italien.", "🍕 48 54 66; ❓ 84 26 24", "🍕 38 56 58; 🇮🇹 78 34 36"],
["Mag die Maus Käse?", "Ja, sie *mag* Käse sehr!", "🐭 34 54 52; 🧀 76 62 38", "🧀 50 68 66; 🐭 50 38 44; ❤️ 84 22 20"],
["Bist du ein Zebra?", "Nein, ich *bin* nicht schwarz und weiß!", "🦓 48 56 72; ❓ 86 20 22", "🙅 50 54 72"],
["Wohnt der Fisch im Rucksack?", "Nein, er *wohnt* im Wasser.", "🐟 48 24 38 -20; 🎒 50 64 56", "🌊 50 74 90; 🐟 50 38 50"],
["Spielt deine Oma Fußball?", "Ja, sie *spielt* gern Fußball. / Nein, sie *spielt* nicht Fußball.", "👵 40 50 62; ⚽ 78 74 32", "🥅 52 50 84; 👵 40 58 46; ⚽ 76 66 22"],
["Singt der Papagei gern?", "Ja, er *singt* gern. Aber nicht schön!", "🦜 40 54 62; 🎤 80 60 32", "🙉 28 58 44; 🦜 72 54 44; 🎵 54 18 20"],
["Wie heißt der Hamster?", "Er *heißt* Herr Krümel.", "🐹 48 56 62; ❓ 84 24 26", "🐹 48 62 60; 🎩 48 22 44"],
["Was hast du in der Schultasche?", "Ich *habe* ein Heft, ein Buch und eine Banane.", "🎒 48 54 66; ❓ 84 24 24", "📓 22 50 38; 📕 52 50 38; 🍌 82 54 34"],
["Wann hast du Geburtstag?", "Ich *habe* im Mai Geburtstag.", "🎂 50 56 70; ❓ 86 20 22", "🥳 50 54 66; 🎈 84 34 28"],
["Tanzt dein Opa gern?", "Ja, er *tanzt* gern. / Nein, er *tanzt* nicht gern.", "👴 44 54 58; 🎵 82 28 26", "🕺 34 54 58; 👴 74 58 42; 🎵 60 16 18"],
["Wie alt ist die Schildkröte?", "Sie *ist* zwanzig Jahre alt.", "🐢 48 60 70; ❓ 86 22 22", "🐢 36 64 60; 🎂 78 46 38"]
],
a1: [
["Kann das Pferd Auto fahren?", "Nein, es *kann* nicht Auto *fahren*.", "🚗 50 68 76; 🐴 46 28 38", "🐎 50 54 72; 💨 14 66 22 0 f"],
["Wann stehst du am Sonntag auf?", "Ich *stehe* um zehn Uhr *auf*.", "🛌 46 60 72; ⏰ 80 24 28", "🥱 42 56 60; 🕙 82 26 28"],
["Muss die Katze Hausaufgaben machen?", "Nein, sie *muss* nichts machen. Sie schläft.", "🐱 36 46 54; 📚 74 70 40", "🐈 46 62 70; 💤 80 24 28"],
["Nimmst du Eis mit Senf?", "Nein, ich *nehme* Eis mit Schokolade.", "🍦 50 54 66; 🌭 82 74 30", "🍦 38 54 62; 🍫 76 58 40"],
["Trägt der Fisch eine Badehose?", "Nein, er *trägt* keine Badehose.", "🐟 44 38 56; 🩳 72 72 38", "🐠 50 54 66; ❌ 84 24 24"],
["Was tut dem Elefanten weh?", "Die Nase *tut* ihm *weh*. Er hat Schnupfen.", "🐘 46 56 72; ❓ 86 20 22", "🐘 58 54 66; 🧻 18 74 32; 💧 22 34 16"],
["Fährt deine Lehrerin mit dem Skateboard zur Schule?", "Ja, sie *fährt* mit dem Skateboard. / Nein, sie *fährt* mit dem Bus.", "👩‍🏫 46 40 54; 🛹 50 82 46", "🚌 46 62 66; 👩‍🏫 76 34 34"],
["Wo liegt der Hund?", "Er *liegt* in meinem Bett!", "🐶 46 56 60; ❓ 84 24 24", "🛏️ 50 64 80; 🐶 40 42 34"],
["Was möchtest du jetzt machen?", "Ich *möchte* jetzt *schlafen*.", "🤔 50 54 70", "😴 50 54 70"],
["Warst du in den Ferien am Meer?", "Ja, ich *war* am Meer. / Nein, ich *war* zu Hause.", "🏖️ 50 54 80", "🏝️ 28 54 48; 🏠 76 56 42"],
["Räumst du gern dein Zimmer auf?", "Nein, ich *räume* nicht gern *auf*.", "🧦 22 70 30; 👕 52 64 38 -12; 🍕 82 72 26; 📚 74 28 28", "🙈 40 54 60; 🧹 82 54 40"],
["Gibt es in deinem Bad einen Pinguin?", "Nein, es *gibt* keinen Pinguin. Nur eine Ente!", "🛁 50 68 74; 🐧 48 34 40", "🛁 50 68 74; 🦆 50 34 36"]
],
a2: [
["Warum weint das Krokodil?", "Es weint, *weil* der Zahnarzt keine Zeit *hat*.", "🐊 48 58 76; 💧 26 26 18", "🐊 42 60 68; 🦷 80 32 30"],
["Ist die Schildkröte schneller als dein Internet?", "Nein, sie ist *langsamer*. / Ja, leider!", "🐢 32 64 48; 📶 76 44 38", "🐢 58 60 66; 🏁 18 32 32"],
["Hast du schon einmal einen Frosch geküsst?", "Nein, ich *habe* noch nie einen Frosch *geküsst*.", "🐸 34 58 52; 😘 76 50 42", "🐸 50 64 60; 👑 50 24 34"],
["Was machst du, wenn dein Akku leer ist?", "*Wenn* mein Akku leer *ist*, suche ich das Ladekabel.", "📱 38 54 56; 🪫 78 54 38", "🔌 40 54 58; 🔎 78 50 38"],
["Darf ein Hund ins Kino gehen?", "Nein, er *darf* nicht ins Kino *gehen*. Er lacht zu laut.", "🐶 38 54 58; 🍿 78 62 38", "🐶 38 58 58; 📢 78 44 38 0 f"],
["Was ist besser: ein Schloss oder ein Zelt?", "Ich finde, *dass* ein Zelt besser *ist*.", "🏰 28 52 50; ⛺ 76 58 44", "⛺ 50 60 70; 🌙 82 22 22"],
["Worauf freust du dich?", "Ich *freue mich* auf die Ferien.", "🤔 42 56 60; 💭 80 28 32", "😎 40 56 56; 🏖️ 78 56 42"],
["Was möchte der Pinguin werden?", "Er *möchte* Pilot *werden*, weil er gern fliegen will.", "🐧 46 56 64; ❓ 82 24 24", "✈️ 54 60 78; 🐧 40 34 36"],
["Hat der Osterhase den Weihnachtsmann getroffen?", "Nein, denn er *hat* im Winter *geschlafen*.", "🐰 28 58 48; 🎅 74 54 48", "🛌 46 64 72; 🐰 34 36 32; ❄️ 82 26 24"],
["Warum hast du keine Hausaufgaben?", "Ich *habe* sie *gemacht*, aber mein Hund *hat* sie *gefressen*.", "🧑‍🏫 36 50 60; 📓 78 62 36", "🐶 44 52 66; 📄 74 78 32 14"],
["Wem hilfst du oft?", "Ich helfe oft *meinem* Bruder. / Ich helfe oft *meiner* Oma.", "🤝 50 56 74", "👦 28 56 44; 👵 72 56 44"],
["Bist du schon einmal mit dem Riesenrad gefahren?", "Ja, ich *bin* in Wien mit dem Riesenrad *gefahren*.", "🎡 50 54 80", "🎡 40 52 68; 😱 82 66 32"]
]
};

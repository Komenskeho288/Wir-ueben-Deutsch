/* Riddles for "Wer oder was bin ich?" in the Playtime (Spiele) tab.
   One riddle: [answer, picture, riddle text]. The game asks the question after the text.
   Keep them short: A0 only with words and grammar of A0, no "kann", no "kein". */
const RIDDLES = {
a0: [
["der Elefant", "🐘", "Ich bin sehr groß. Ich bin grau. Ich trinke viel Wasser. Meine Familie ist auch groß!"],
["die Maus", "🐭", "Ich bin klein und grau. Ich mag Käse. Die Katze mag ich nicht."],
["die Katze", "🐱", "Ich bin ein Haustier. Ich mag Fisch. Ich schwimme nicht gern. Der Hund ist nicht mein Freund."],
["der Hund", "🐶", "Ich bin ein Haustier. Ich spiele gern Ball. Ich mag Wurst. Ich liebe meine Familie."],
["das Zebra", "🦓", "Ich bin schwarz und weiß. Ich wohne in Afrika. Das Pferd ist mein Cousin."],
["der Fisch", "🐟", "Ich wohne im Wasser. Ich schwimme gern. Ich singe nicht und ich telefoniere nicht."],
["der Papagei", "🦜", "Ich bin rot, blau, grün und gelb. Ich sage „Hallo!“ und „Tschüs!“. Aber ich telefoniere nicht."],
["der Affe", "🐵", "Ich bin braun. Ich mag Bananen. Ich spiele und tanze gern."],
["die Kuh", "🐮", "Ich bin groß. Ich wohne im Dorf. Die Milch kommt von mir."],
["das Huhn", "🐔", "Ich bin klein. Ich wohne im Dorf. Das Ei kommt von mir."],
["das Schwein", "🐷", "Ich bin rosa. Ich wohne im Dorf. Ich mag Kartoffeln. Ich esse und esse und esse."],
["das Pferd", "🐴", "Ich bin groß. Ich bin braun, schwarz oder weiß. Du reitest gern? Ich bin dein Freund!"],
["der Löwe", "🦁", "Ich bin groß und gelb. Ich wohne in Afrika. Ich bin eine Katze, aber nicht klein und nett."],
["die Schildkröte", "🐢", "Ich bin grün. Ich bin alt, sehr alt. Mein Haus ist auch mein Rucksack."],
["die Giraffe", "🦒", "Ich bin gelb und braun. Ich wohne in Afrika. Ich bin sehr, sehr, sehr groß!"],
["der Vogel", "🐦", "Ich bin klein. Ich singe gern. Ich singe heute, morgen und am Sonntag."]
],
a1: [
["der Wecker", "⏰", "Ich stehe neben deinem Bett. Am Morgen bin ich laut. Du magst mich nicht, aber du brauchst mich."],
["das Bett", "🛏️", "Ich stehe im Schlafzimmer. Am Abend bist du müde und kommst zu mir. Am Morgen möchtest du nicht weg."],
["der Regenschirm", "☂️", "Die Sonne mag ich nicht. Es regnet? Dann nimmst du mich mit. Oft bleibe ich allein im Bus."],
["die Brille", "👓", "Ich habe zwei Gläser, aber ich trinke nichts. Ich sitze auf der Nase. Oft suchst du mich."],
["der Zahn", "🦷", "Ich bin klein und weiß und wohne im Mund. Zu viel Schokolade ist nicht gut für mich. Du musst mich jeden Tag putzen."],
["die Socken", "🧦", "Wir sind immer zwei. Wir wohnen an deinen Füßen. Aber oft ist eine von uns weg!"],
["das Flugzeug", "✈️", "Ich bin sehr groß, aber ich kann fliegen. Ich bin kein Vogel. Ich bringe dich in den Urlaub."],
["der Fernseher", "📺", "Ich stehe im Wohnzimmer. Ich kann sprechen, aber ich kann nicht hören. Am Abend sitzt die Familie vor mir."],
["der Bus", "🚌", "Ich fahre durch die Stadt. Am Morgen fahren viele Schüler mit mir. Du wartest an der Haltestelle auf mich."],
["die Sonne", "☀️", "Ich bin gelb und sehr warm. Im Sommer siehst du mich oft, in der Nacht nie. Alle am Strand lieben mich."],
["der Koch", "👨‍🍳", "Ich arbeite in der Küche. Mein Hut ist weiß. Im Restaurant koche ich für alle. Zu Hause esse ich Pizza."],
["die Ärztin", "👩‍⚕️", "Ich arbeite im Krankenhaus. Du bist krank? Dann komm zu mir! Ich sage: „Mund auf!“ und „Gute Besserung!“"],
["die Lehrerin", "👩‍🏫", "Ich arbeite in der Schule. Ich schreibe Noten, aber ich bekomme keine. Ich mag die Ferien auch!"],
["der Mechaniker", "👨‍🔧", "Dein Auto fährt nicht? Kein Problem! Komm zu mir. Meine Hände sind oft schwarz."],
["der Polizist", "👮‍♂️", "Du fährst zu schnell? Dann musst du mit mir sprechen. Mein Auto ist auch schnell und sehr laut."]
],
a2: [
["der Frosch", "🐸", "Ich bin grün und wohne im Brunnen. Eine Prinzessin hat ihren Ball verloren und ich habe ihr geholfen. Sie wollte mich nicht küssen, weil ich nass war."],
["die Kerze", "🕯️", "Am Anfang bin ich groß, aber dann werde ich immer kleiner. Im Advent bin ich besonders beliebt. Wenn der Wind kommt, gehe ich aus."],
["der Weihnachtsbaum", "🎄", "Ich komme aus dem Wald, aber im Dezember darf ich ins Wohnzimmer. Die Kinder schmücken mich. Den Januar mag ich nicht, weil ich dann gehen muss."],
["der Koffer", "🧳", "Ich reise viel, aber ich brauche keine Fahrkarte. Zu Hause bin ich leer. Vor den Ferien bin ich so voll, dass du auf mir sitzen musst."],
["der Akku", "🔋", "Am Morgen bin ich voll, am Abend bin ich leer. Wenn du viele Videos schaust, werde ich schnell müde. Dann brauche ich ein Kabel."],
["die Ampel", "🚦", "Ich habe drei Farben. Wenn ich rot bin, müssen alle warten. Ich stehe immer an der Straße, aber ich gehe nie nach Hause."],
["der Baum", "🌳", "Ich bin oft älter als deine Großeltern. Im Frühling bekomme ich neue Kleider und im Herbst verliere ich sie. Viele Vögel wohnen bei mir."],
["der Osterhase", "🐰", "Im Frühling bringe ich bunte Eier, aber ich bin kein Huhn. Ich verstecke sie im Garten. Hast du mich schon einmal gesehen? Nein? Ich bin zu schnell!"],
["der Feuerwehrmann", "👨‍🚒", "Mein Auto ist rot und sehr laut. Ich helfe, wenn es brennt. Gestern habe ich eine Katze vom Baum geholt."],
["der Pilot", "👨‍✈️", "Vor meinem Fenster sieht man oft nur Wolken. Ich habe schon viele Länder von oben gesehen. Wenn ich arbeite, beginnt für andere Leute der Urlaub."],
["der Mülleimer", "🗑️", "Du gibst mir immer nur alte Sachen. Das finde ich nicht nett, aber es ist wichtig. Wenn ich voll bin, musst du mich leeren."],
["das Riesenrad", "🎡", "Ich bin rund und sehr groß. Ich fahre den ganzen Tag, aber ich komme nie an. In Wien bin ich besonders berühmt."],
["die Krone", "👑", "Ich bin aus Gold und sitze auf einem Kopf. Ein König findet mich schöner als eine Mütze. Aber im Winter bin ich nicht so warm!"],
["der Wolf", "🐺", "Ich lebe im Wald. Im Märchen habe ich große Augen, große Ohren und einen großen Mund. Einmal habe ich im Bett einer Großmutter gelegen!"]
]
};

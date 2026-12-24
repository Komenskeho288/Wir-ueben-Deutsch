# Wir üben Deutsch – guide for teachers

A German practice site for levels A0, A1 and A2. It is made of plain files, so it works on GitHub Pages without any other service. Students' work stays on their device, unless they send it to their teacher themselves (see `SEND-TO-TEACHER.md`).

- `index.html` – the start page: a puzzle with five parts that changes places on every visit. To open a part that says "kommt bald", add its `href` in this file. Spiele is only in the bar at the top
- Colours: every page is black, red (`#dd0000`) and gold (`#ffce00`). Buttons are black and what is chosen is pale gold. Green, red and yellow inside the exercises still mean right, wrong and almost right
- `tabs.js` – the bar at the top and the Erasmus+ note at the bottom of every page
- `eu-logo-cs.jpg` – the EU logo in that note
- `send.js`, `teachers.js`, `send-to-teacher` – the step "Senden", where students send their work to their teacher. It is switched on. It would be off if the list in `teachers.js` were empty. See `SEND-TO-TEACHER.md`
- `Vocabulary` – the Wortschatz part
- `Grammar` – the Grammatik part
- `Reading` – the Lesen part (the texts are in `Reading/lessons.js`)
- `Listening` – the Hören part
- `Speaking` – the Sprechen part (the topics are in `Speaking/topics.js`)
- `Playtime` – the Spiele part

## Wortschatz: the exercises
Students choose one or more levels, topics if they like, an exercise and how many words. Each exercise has "Probier mal": three examples without points.

- **Richtig schreiben** – a translation and four spellings; one is right.
- **Was heißt das?** – a German word; choose the translation.
- **Wort schreiben** – a translation; type the German word.
- **der, die oder das?** – choose the article.
- **Plural schreiben** – type the plural.
- **Hören und schreiben**, **Hören und wählen** – the device's own German voice says the word. If the device has no German voice, students see a message.
- **Finde den Fehler** – four words, one is spelled wrong.

How typed answers are checked:
- The article is not needed. If a student types a wrong one, the page says so.
- A missing capital letter (rucksack, deutschland, guten morgen) is "Fast richtig!". The student corrects it and keeps the point. The first letter of a whole sentence or greeting does not matter.
- If two words have the same translation, both are accepted. A hint in brackets keeps them apart: `right (not wrong)`, `right (not left)`.
- `ä`, `ö`, `ü` and `ß` count. There are buttons for them. `ae`, `oe`, `ue` and `ss` are accepted, with a note.

## Changing the words
All words are in `Vocabulary/words.js`, one per line:

    der Hund, die Hunde = pes
    das Wetter = počasí
    die Eltern (Pl.) = rodiče
    regnen = pršet

Lines starting with `##` are topics. Topics are put in order from A to Z and numbered automatically. Text in brackets in a translation is a hint for students. If a word appears twice, only the first one is used.

To edit on GitHub: open the file, click the pencil, change the lines, click **Commit changes**. The site updates in a minute or two.

## Translation languages
Czech is in `words.js`. The others are in `Vocabulary/lang`, one file each: English, Slovak, Polish, Croatian, Lithuanian and Ukrainian. Write the German without the plural:

    der Hund = dog

A word with no line is left out when that language is chosen, so add new words to these files too. While a file says `draft: true`, the site says the translations are still being checked. Change it to `draft: false` when a speaker of the language has checked it.

## Wrong spellings that are real words
The page makes the wrong spellings itself. If you ever see a real German word used as a "wrong" one, add it to `REAL_WORDS` in `Vocabulary/realwords.js`.

The same file has `ALSO_RIGHT`: other correct forms that students may type, such as `Konten = Kontos`.

## Hören: the texts
Each text has five steps: listen, quiz, finish the sentence, dictation, and the text itself. The text stays closed until the dictation has been checked once. Best scores are saved on the student's device only.

All texts, questions and dictations are in `Listening/lessons.js`. The top of that file explains every line. The recordings are in `Listening/audio`: `w` is the female voice, `m` the male one. If you change a text, its recording no longer fits, so the page reads it with the device's own German voice until a new recording is made. Please don't edit `recordings.js`.

How typed answers are checked: `ä`, `ö`, `ü` and `ß` count, and `ae`, `oe`, `ue` and `ss` are accepted. A missing capital letter is "Fast richtig!" in single answers and yellow in the dictation, and the student keeps the point. Points and commas do not count.

## Sprechen: the topics
Each topic has three parts: hear something and answer, describe a picture, and talk about a small topic. Students get time to think, then the recording starts by itself. They listen to themselves, try again if they like, and then see example answers. Nobody marks the answers, and no computer listens to them.

Recordings stay on the student's device and are gone when the student leaves the topic. Only the step "Senden" sends them to the teacher. **Speichern** saves one as a file, for example to hand it in through Google Classroom. If the microphone is blocked, students can practise without recording.

All topics are in `Speaking/topics.js`. The top of that file explains every line and sets how long students think and talk. The pictures are in `Speaking/pictures` (drawn for the school's sites; small objects in some of them are Twemoji, CC BY 4.0), the voices in `Speaking/audio`. If you change a spoken text, the page reads it with the device's own German voice until a new recording is made. Please don't edit `recordings.js`.

## Grammatik: the two pages
- **Baue den Satz** – a Czech sentence and empty boxes. Each box has four options. A wrong choice shows the right word, and there is no second try. Students choose the level, the grammar, the number of sentences and the time (or no time) at the start.
- **Was ändert sich?** – students change one thing (the person, the time, the verb or the kind of sentence) and see what happens to the verb. This page makes its own sentences from the lists at the top of `Grammar/change.js`.

## Changing the sentences
The sentences are in `Grammar/sets`, one file per level: `a0.js`, `a1.js`, `a2.js`. One line per sentence:

    Já jsem Emil. = Ich{Du|Er|Wir} bin{bist|ist|sind} Emil .

- First the Czech, then ` = `, then the German.
- The wrong options go in `{ }` straight after the right word, with `|` between them. Write three.
- A word without `{ }` is already filled in.
- Put a space before `. , ? !`
- `_` joins words into one box: `Guten_Morgen{Gute Morgen|Guter Morgen|Gutes Morgen}`. Inside `{ }` use a normal space.
- A new set starts with a line like `## Perfekt: haben oder sein?`

Check that every wrong option is really wrong. German word order is free at the start: *Heute spiele ich* and *Ich spiele heute* are both right. So never offer *Heute* as a wrong first word when it is in the sentence.

## Other languages for the Czech sentences
Add a file such as `Grammar/lang/en.js`, with the German sentence first:

    GRAMMAR_LANG.en = `
    Ich bin Emil. = I am Emil.
    `;

Then add `{ code: "en", own: "English" }` to `LANGS` in `Grammar/app.js`. The language menu appears by itself. A sentence that is not in the file stays in Czech.

## Spiele: the games
Students choose one or more levels, then a game. Some of the games can also use just one topic.

- **Paare finden** – turn over cards and find the word and its picture (or a short German clue).
- **Wer oder was bin ich?** – riddles. Students answer aloud, choose from four pictures, or show the answer.
- **Pusteblume** – guess a word letter by letter. Each wrong letter blows a seed away.
- **Wortsuche** – find the words in a square of letters. At A0 the words go only across and down.
- **Was passt nicht?** – four words; one belongs to another topic.
- **Fang den Biber!** – tap only the beavers whose word fits the topic, for 45 seconds.
- **Buchstabieren** – the device's German voice says letters, numbers or a spelled word; students type.
- **der, die, das** – choose articles for 60 seconds. The record stays on that device only.
- **Dreh die Karte um!** – funny questions to answer aloud, with an example answer on the back.

The words come from `Vocabulary/words.js`. To change the rest, edit these files in `Playtime`:

- `clues.js` – the picture or German clue for a word: `Hund = 🐶`, `Lohn = Das Geld für deine Arbeit.` A word without a line is left out of Paare finden, Pusteblume and Wortsuche.
- `riddles.js` – the riddles for each level.
- `cards.js` – the question cards for each level.
- `groups.js` – the word groups for Was passt nicht? and Fang den Biber!

Pictures are drawn from `Playtime/img`, so they look the same on every device. An emoji that is not used yet needs its drawing there, from [Twemoji](https://github.com/jdecked/twemoji) (CC BY 4.0).

## Publishing (once)
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save. The site appears at https://komenskeho288.github.io/Wir-ueben-Deutsch/

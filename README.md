# Wir üben Deutsch – guide for teachers

A German practice site for levels A0, A1 and A2. It is made of plain files, so it works on GitHub Pages without any other service. Nothing students do is sent anywhere.

- `index.html` – the start page
- `tabs.js` – the bar at the top and the Erasmus+ note at the bottom of every page
- `eu-logo-cs.jpg` – the EU logo in that note
- `Vocabulary` – the Wortschatz part
- `Listening` – the Hören part
- `Reading` – the Lesen part (the texts are in `Reading/lessons.js`)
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

## Spiele: the games
Students choose one or more levels, then a game. Three of the games can also use just one topic.

- **Paare finden** – turn over cards and find the word and its picture (or a short German clue).
- **Wer oder was bin ich?** – riddles. Students answer aloud, choose from four pictures, or show the answer.
- **Pusteblume** – guess a word letter by letter. Each wrong letter blows a seed away.
- **Buchstabieren** – the device's German voice says letters, numbers or a spelled word; students type.
- **der, die, das** – choose articles for 60 seconds. The record stays on that device only.
- **Dreh die Karte um!** – funny questions to answer aloud, with an example answer on the back.

The words come from `Vocabulary/words.js`. To change the rest, edit these files in `Playtime`:

- `clues.js` – the picture or German clue for a word: `Hund = 🐶`, `Lohn = Das Geld für deine Arbeit.` A word without a line is left out of Paare finden and Pusteblume.
- `riddles.js` – the riddles for each level.
- `cards.js` – the question cards for each level.

Pictures are drawn from `Playtime/img`, so they look the same on every device. An emoji that is not used yet needs its drawing there, from [Twemoji](https://github.com/jdecked/twemoji) (CC BY 4.0).

## Publishing (once)
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save. The site appears at https://komenskeho288.github.io/Wir-ueben-Deutsch/

# "Senden": students send their work to their teacher

Lesen, Hören and Sprechen can have one more step at the end, **Senden**. Students type their name, class and a short teacher code, and their work goes to that teacher.

- **Lesen:** the results, or the student's own text with the results.
- **Hören:** the results, or the dictation with the results.
- **Sprechen:** the recordings of the topic.

Only the first try counts. The work goes through a Google script in the school account of one teacher (the owner of the script), and to no other company. It has nothing to do with the script of the English sites.

| | The owner of the script | Colleagues |
|---|---|---|
| Lesen, Hören | an email with the work, also as a PDF and a file for Word, and a row in the Sheet | the same email |
| Sprechen | an email with the recordings, and a row in the Sheet | the same email |

Colleagues don't have to set anything up. Emails to them come from the owner's account. The tab "Kollegium" in the owner's Sheet lists what they received, with the students' texts. Change `KEEP_COPY` to `false` if you don't want that.

## Set it up (once, about 10 minutes)

1. Sign in to Google with your **school** account. Make a **new** Google Sheet and name it, for example **Wir üben Deutsch**. Don't use the Sheet of the English sites.
2. In the Sheet: **Extensions** → **Apps Script**. Delete what is there and paste all of `send-to-teacher/Code.gs`.
3. At the top, check your own code (`MY_CODE`) and add one line for each colleague inside `COLLEAGUES = { }`:
   `"NOV": "novakova@example.cz",`
   Click 💾.
4. Next to **Run**, choose **test** and click **Run**. Google asks for permission: **Allow**. The script asks for three things: the Sheet it belongs to, sending email as you, and seeing your email address. It has no access to your Drive or to your inbox. (If you see "Google hasn't verified this app": **Advanced** → **Go to …**. That is normal for your own script.) Two sample emails arrive.
5. **Deploy** → **New deployment** → ⚙️ → **Web app**. Execute as: **Me**. Who has access: **Anyone within** your school. Click **Deploy** and copy the **Web app URL**. It ends with `/exec`.
6. Add the codes and that address to `teachers.js`. One line for each teacher, the same address in every line. The step "Senden" appears about a minute later.

**Email addresses go only into the script, never into a file on GitHub.** Everyone can read the files here.

After every change in the script: **Deploy** → **Manage deployments** → ✏️ → Version: **New version** → **Deploy**. The address stays the same.

To switch sending off, put `//` in front of every line in `teachers.js`.

## Links for your classes

`https://komenskeho288.github.io/Wir-ueben-Deutsch/?teacher=NOV` fills in the code on that device and locks it. Only another teacher's link changes it.

## Good to know

- Students must be signed in to their school Google account. If Google asks them to sign in, they do it, go back to the page and click again. Their work is still there.
- A Google error page usually means that the student is signed in to several Google accounts in the same browser.
- School devices are shared, so the name is never remembered. The class and the code are. Results and texts stay only in the open browser tab, and "Neu anfangen" empties them for the next student.
- Recordings are only in the emails, so they are not deleted automatically. At the end of the school year, every teacher searches their mailbox for **Wir üben Deutsch – Sprechen** and deletes them.
- The Sheet and the emails hold students' names and work. Delete old ones at the end of the school year.

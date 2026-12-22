/* =====================================================================
   TEACHERS WHO COLLECT STUDENTS' WORK (Lesen, Hören, Sprechen)
   ---------------------------------------------------------------------
   While this list is empty, sending is switched off and students see
   nothing about it. SEND-TO-TEACHER.md explains how to set it up.

   code     the short code a teacher gives to their classes, e.g. "NOV"
            (letters and numbers only, different for every teacher)
   sendTo   the web app address of the German Google script (starts with
            https://script.google.com/ and ends with /exec). It is the
            same address for every teacher.
   name     optional: how students see the teacher, e.g. "Frau Nováková".
            Without a name they only see that the code is right.

   Never write email addresses here: everyone can read this file.
   Email addresses belong in the Google script only.
   ===================================================================== */

var TEACHERS = [
  { code: "VAN", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbwsbWqqODQvZJNq-1Frb-5Y2IwvOkeM04uM9Wc6tP6P2197CoKdWt8sOVPMKiZuCmbLcQ/exec" },
  { code: "RICH", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbwsbWqqODQvZJNq-1Frb-5Y2IwvOkeM04uM9Wc6tP6P2197CoKdWt8sOVPMKiZuCmbLcQ/exec" },
  { code: "HOR", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbwsbWqqODQvZJNq-1Frb-5Y2IwvOkeM04uM9Wc6tP6P2197CoKdWt8sOVPMKiZuCmbLcQ/exec" },
  { code: "KOS", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbwsbWqqODQvZJNq-1Frb-5Y2IwvOkeM04uM9Wc6tP6P2197CoKdWt8sOVPMKiZuCmbLcQ/exec" },
  { code: "HER", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbwsbWqqODQvZJNq-1Frb-5Y2IwvOkeM04uM9Wc6tP6P2197CoKdWt8sOVPMKiZuCmbLcQ/exec" },
  // { code: "NOV", sendTo: "https://script.google.com/macros/s/PASTE-YOUR-ID-HERE/exec" },
];

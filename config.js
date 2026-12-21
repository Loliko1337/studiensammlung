/* ============================================================
   KONFIGURATION — hier einmalig dein GitHub-Repository eintragen.
   Solange owner/repo leer sind, läuft alles im Lokal-Modus
   (Entwürfe werden nur in deinem Browser gespeichert).
   ============================================================ */
window.SAMMLUNG_CONFIG = {
  owner:  "Loliko1337",            // z. B. "maxmustermann"
  repo:   "studiensammlung",            // z. B. "studiensammlung"
  branch: "main",

  // Anzeige
  titel:     "Studiensammlung",
  untertitel:"Übersichten, Probeklausuren und Trainer für das E-Technik-Studium an der HTWK",

  // Module = Kanäle im Portal: Reihenfolge und Kanalfarbe.
  // Ein Modul, das hier fehlt, erscheint trotzdem (am Ende, in Grau).
  module: [
    { name: "Automatisierungstechnik", farbe: "#ff5c6c" },
    { name: "Regelungstechnik", farbe: "#f4c430" },
    { name: "Elektronik",       farbe: "#3fc1d6" },
    { name: "GET",              farbe: "#c3e05a" },
    { name: "Systemtheorie",    farbe: "#6e8bff" },
    { name: "GIT",              farbe: "#7bd389" },
    { name: "Mathematik",       farbe: "#ff8a4c" },
    { name: "Machine Learning", farbe: "#b59cff" },
    { name: "Werkstoffe",       farbe: "#f09ac4" },
  ],
};

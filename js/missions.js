/* ============================================================
   Beast Hunters Strasbourg — Missionsdaten
   Jede Mission: id, emoji, title, teaser (Startseite),
   description / photo / talk (Detailansicht), accent (Farbe).
   ============================================================ */

const MISSIONS = [
  {
    id: "arena-champion",
    emoji: "⚔️",
    title: "Arena-Champion",
    teaser: "Wer ist der König der Arena?",
    description:
      "Stellt euch vor: Alle Tiere des Museums treten in einer riesigen Arena " +
      "gegeneinander an — jedes gegen jedes. Streift durch die Säle und findet " +
      "das Tier, das am Ende ganz oben steht. Größe zählt, aber auch Schnelligkeit, " +
      "Panzer, Gift oder fiese Tricks!",
    photo:
      "Macht ein Foto eures Champions — am besten aus einem dramatischen Winkel, " +
      "wie auf einem Kampfplakat.",
    talk:
      "Begründet eure Wahl: Warum gewinnt euer Tier gegen ALLE anderen? " +
      "Und welcher Gegner wäre am gefährlichsten geworden?",
    accent: "#ef4444"
  },
  {
    id: "knochenkoenig",
    emoji: "🦴",
    title: "Knochenkönig",
    teaser: "Die Herrscher der Knochenwelt.",
    description:
      "Knochen erzählen Geschichten: von Kämpfen, von Jagd, von Millionen Jahren " +
      "Evolution. Findet das beeindruckendste Skelett im ganzen Museum — riesig, " +
      "winzig, uralt oder einfach völlig bizarr gebaut.",
    photo:
      "Macht ein Foto eures Knochenkönigs. Profi-Trick: Fotografiert es so, " +
      "dass man die spektakulärste Stelle des Skeletts genau erkennt.",
    talk:
      "Diskutiert im Team: Was macht dieses Skelett so besonders? " +
      "Erkennt ihr am Knochenbau, wie das Tier gelebt hat?",
    accent: "#e7e5e4"
  },
  {
    id: "tarnmeister",
    emoji: "🕵️",
    title: "Tarnmeister",
    teaser: "Der Meister des Unsichtbarwerdens.",
    description:
      "Manche Tiere kämpfen nicht — sie verschwinden einfach. Findet ein Tier, " +
      "das sich in seiner Umgebung besonders gut verstecken könnte: durch Farbe, " +
      "Muster, Form oder einen genialen Verkleidungstrick.",
    photo:
      "Macht ein Beweisfoto eures Tarnmeisters — ganz nah, damit man " +
      "sein Tarn-Outfit gut erkennen kann.",
    talk:
      "Erklärt im Team: Warum funktioniert diese Tarnung so gut? " +
      "Und wo würde euer Tier sofort auffliegen?",
    accent: "#b5a642"
  },
  {
    id: "tiergenie",
    emoji: "🧠",
    title: "Tiergenie",
    teaser: "Großes Gehirn gesucht.",
    description:
      "Im Tierreich gibt es echte Superhirne: Werkzeugbenutzer, Trickser, " +
      "Problemlöser. Findet das Tier im Museum, das auf euch am intelligentesten " +
      "wirkt. Achtung: Klug aussehen und klug sein ist nicht dasselbe!",
    photo:
      "Macht ein Foto eures Tiergenies — gerne mit seinem 'klügsten' " +
      "Gesichtsausdruck.",
    talk:
      "Diskutiert im Team: Woran erkennt man, dass ein Tier intelligent ist? " +
      "Findet mindestens zwei Hinweise an eurem Tier.",
    accent: "#f472b6"
  },
  {
    id: "albtraumtier",
    emoji: "😱",
    title: "Albtraumtier",
    teaser: "Nicht allein im Wald …",
    description:
      "Mitternacht. Dunkler Wald. Ein Knacken hinter dir … Findet das Tier, " +
      "dem ihr nachts auf KEINEN Fall begegnen wollt. Es muss nicht das größte " +
      "sein — manchmal sind die kleinen die gruseligsten.",
    photo:
      "Macht ein Foto eures Albtraumtiers — je gruseliger der Blickwinkel, " +
      "desto besser.",
    talk:
      "Begründet eure Wahl: Was genau macht dieses Tier so unheimlich? " +
      "Wäre es in echt überhaupt gefährlich für euch?",
    accent: "#a855f7"
  },
  {
    id: "jurassic-lab",
    emoji: "🦖",
    title: "Jurassic Lab",
    teaser: "Zeit für verrückte Genexperimente.",
    description:
      "Willkommen im geheimen Genlabor! Wählt zwei oder drei Tiere aus dem Museum " +
      "aus und erschafft daraus ein neues Superwesen. Gebt ihm einen Namen und " +
      "überlegt euch seine Fähigkeiten und besonderen Kräfte.",
    photo:
      "Macht Fotos von allen 'Zutaten-Tieren' eures Experiments — " +
      "das sind eure Labor-Unterlagen.",
    talk:
      "Erfindet gemeinsam: Wie heißt euer Superwesen? Welche Kräfte hat es " +
      "von welchem Tier geerbt? Und was ist seine Geheimwaffe?",
    accent: "#a3e635"
  },
  {
    id: "tier-der-zukunft",
    emoji: "🚀",
    title: "Tier der Zukunft",
    teaser: "Der Überlebenskünstler.",
    description:
      "Die Welt verändert sich — und nur die anpassungsfähigsten Tiere bleiben. " +
      "Findet das Tier, das es vermutlich auch in 1000 Jahren noch geben wird. " +
      "Was macht es so unzerstörbar?",
    photo:
      "Macht ein Foto eures Zukunftskandidaten — der Star der nächsten " +
      "1000 Jahre verdient ein gutes Porträt.",
    talk:
      "Diskutiert im Team: Warum überlebt genau dieses Tier? " +
      "Welche Tiere haben eurer Meinung nach die schlechtesten Karten?",
    accent: "#38bdf8"
  },
  {
    id: "museumsstar",
    emoji: "🏆",
    title: "Museumsstar",
    teaser: "Das Highlight des Museums.",
    description:
      "Das große Finale! Schaut auf eure ganze Expedition zurück und kürt euren " +
      "persönlichen Favoriten — das Tier oder Objekt, das euch am meisten " +
      "beeindruckt hat. Euer Team, eure Wahl!",
    photo:
      "Macht ein Sieger-Foto eures Museumsstars. Gerne als Team-Selfie " +
      "mit eurem Champion!",
    talk:
      "Begründet kurz im Team: Warum ist genau DAS euer Highlight? " +
      "Einigt euch auf die drei besten Gründe.",
    accent: "#fbbf24"
  }
];

/* Zufällige Erfolgsmeldungen beim Abschließen einer Mission */
const SUCCESS_MESSAGES = [
  "Neue Spezies dokumentiert! 🔬",
  "Tierakte aktualisiert! 🐾",
  "Forschungsdaten gesichert! 📁",
  "Expedition erfolgreich! 🧭",
  "Mission bestätigt! ✅",
  "Neue Entdeckung registriert! 🌍",
  "Wissenschaftsteam beeindruckt! 🏆"
];

/* Zufälliger Forschungstipp beim Start der App */
const RESEARCH_TIPS = [
  "Manche Tiere verändern ihr Aussehen im Laufe ihres Lebens.",
  "Nicht die größten Tiere sind die gefährlichsten.",
  "Viele Tierarten nutzen Tarnung statt Stärke.",
  "Die Zähne verraten, was ein Tier frisst.",
  "Augen nach vorne = Jäger. Augen zur Seite = Gejagter.",
  "Die gefährlichsten Tiere der Welt sind oft winzig klein.",
  "Knochen verraten, wie sich ein Tier bewegt hat.",
  "Manche Tiere im Museum sind heute schon ausgestorben — findet ihr eins?"
];

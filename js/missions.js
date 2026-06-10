/* ============================================================
   Plant Hunters Strasbourg — Missionsdaten
   Jede Mission: id, emoji, title, teaser (Startseite),
   description / photo / talk (Detailansicht), accent (Farbe).
   ============================================================ */

const MISSIONS = [
  {
    id: "baumgigant",
    emoji: "🌳",
    title: "Baumgigant",
    teaser: "Finde den beeindruckendsten Baum des ganzen Gartens.",
    description:
      "Irgendwo in diesem Garten steht ein echter Gigant: riesig, uralt oder einfach " +
      "völlig verrückt gewachsen. Streift durch den Garten und findet DEN Baum, " +
      "der euch am meisten umhaut. Größe zählt — aber auch Form, Rinde und Ausstrahlung!",
    photo:
      "Macht ein Foto eures Giganten. Profi-Trick: Stellt eine Person daneben, " +
      "damit man sieht, wie riesig er wirklich ist.",
    talk:
      "Diskutiert in der Gruppe: Wie alt könnte dieser Baum sein? " +
      "Was hat er wohl alles schon erlebt?",
    accent: "#4ade80"
  },
  {
    id: "alienpflanze",
    emoji: "👽",
    title: "Alienpflanze",
    teaser: "Finde etwas, das nicht von dieser Welt zu stammen scheint.",
    description:
      "Achtung, Forschungsteam: Im Garten wurden Lebensformen gesichtet, die aussehen, " +
      "als kämen sie von einem fremden Planeten. Findet die Pflanze, die am WENIGSTEN " +
      "wie eine Pflanze aussieht. Je seltsamer, desto besser!",
    photo:
      "Macht ein Beweisfoto eurer Alienpflanze — am besten ganz nah, " +
      "damit man die außerirdischen Details erkennt.",
    talk:
      "Diskutiert in der Gruppe: Was genau macht diese Pflanze so fremdartig? " +
      "Warum könnte sie so aussehen?",
    accent: "#a78bfa"
  },
  {
    id: "giftmeister",
    emoji: "☠️",
    title: "Giftmeister",
    teaser: "Spüre eine Pflanze auf, die gefährlich werden könnte.",
    description:
      "Manche Pflanzen sehen harmlos aus — und sind in Wahrheit kleine Chemiefabriken. " +
      "Findet eine Pflanze, die giftig oder gefährlich sein könnte. Hinweise gibt es oft " +
      "auf den Schildern! ⚠️ WICHTIG: Nur gucken, NICHT anfassen und nichts probieren!",
    photo:
      "Fotografiert eure Verdächtige mitsamt Schild (falls vorhanden) — " +
      "aber haltet Abstand wie echte Profis.",
    talk:
      "Diskutiert in der Gruppe: Warum produzieren Pflanzen überhaupt Gift? " +
      "Wen wollen sie damit abwehren?",
    accent: "#f87171"
  },
  {
    id: "pflanzenarzt",
    emoji: "💊",
    title: "Pflanzenarzt",
    teaser: "Entdecke eine Pflanze, die als Medizin genutzt wird.",
    description:
      "Lange bevor es Apotheken gab, war die Natur die einzige Medizin. Findet eine " +
      "Pflanze, die Menschen heilt oder als Heilpflanze genutzt wird. Tipp: Lest die " +
      "Schilder — oft steht dort, wofür eine Pflanze verwendet wird.",
    photo:
      "Macht ein Foto eurer Heilpflanze. Bonus: Fotografiert auch das Schild " +
      "mit den Infos dazu.",
    talk:
      "Diskutiert in der Gruppe: Gegen was hilft eure Pflanze? " +
      "Kennt ihr Medikamente oder Hausmittel, die aus Pflanzen gemacht werden?",
    accent: "#38bdf8"
  },
  {
    id: "weltreisende",
    emoji: "🌍",
    title: "Weltreisende",
    teaser: "Finde eine Pflanze von einem anderen Kontinent.",
    description:
      "Dieser Garten ist ein Flughafen für Pflanzen aus aller Welt. Findet eine Pflanze, " +
      "die ursprünglich von einem ANDEREN Kontinent stammt — Asien, Amerika, Afrika oder " +
      "Australien. Die Herkunft steht meistens auf dem Schild.",
    photo:
      "Fotografiert eure Weltreisende zusammen mit dem Schild, " +
      "auf dem ihre Herkunft steht.",
    talk:
      "Diskutiert in der Gruppe: Wie ist diese Pflanze wohl nach Straßburg gekommen? " +
      "Und überlebt sie hier draußen den Winter?",
    accent: "#fbbf24"
  },
  {
    id: "blattmonster",
    emoji: "🍃",
    title: "Blattmonster",
    teaser: "Jage das größte oder verrückteste Blatt im Garten.",
    description:
      "Riesig, gezackt, behaart, löchrig oder geformt wie eine Hand? Findet das größte " +
      "ODER ungewöhnlichste Blatt im ganzen Garten. 🍃 Wichtig: Blätter bleiben dran — " +
      "wir jagen nur mit der Kamera!",
    photo:
      "Macht ein Foto eures Blattmonsters. Haltet eure Hand daneben " +
      "(ohne es abzureißen!), damit man die Größe vergleichen kann.",
    talk:
      "Diskutiert in der Gruppe: Warum könnte dieses Blatt so groß oder so " +
      "seltsam geformt sein? Was bringt das der Pflanze?",
    accent: "#34d399"
  },
  {
    id: "wuestenheld",
    emoji: "🏜️",
    title: "Wüstenheld",
    teaser: "Finde einen Überlebenskünstler der Trockenheit.",
    description:
      "Wochenlang kein Regen, brennende Sonne — und trotzdem am Leben. Findet eine " +
      "Pflanze, die extreme Trockenheit überleben kann. Achtet auf dicke Blätter, " +
      "Stacheln oder wachsartige Oberflächen: Das sind ihre Survival-Tricks.",
    photo:
      "Macht ein Foto eures Wüstenhelden — so nah, dass man seine " +
      "Survival-Ausrüstung (Stacheln, dicke Blätter …) gut erkennt.",
    talk:
      "Diskutiert in der Gruppe: Mit welchen Tricks spart eure Pflanze Wasser? " +
      "Findet mindestens zwei!",
    accent: "#fb923c"
  },
  {
    id: "lieblingsfund",
    emoji: "🏆",
    title: "Lieblingsfund",
    teaser: "Kürt euren persönlichen Champion der Expedition.",
    description:
      "Das große Finale! Schaut auf alles zurück, was ihr heute entdeckt habt, und " +
      "wählt euren absoluten Lieblingsfund — die Pflanze, der Baum oder das Detail, " +
      "das euch am meisten begeistert hat. Euer Team, eure Wahl!",
    photo:
      "Macht ein Sieger-Foto eures Lieblingsfunds. Gerne als Team-Selfie " +
      "mit eurem Champion!",
    talk:
      "Diskutiert in der Gruppe: Warum ist genau DAS euer Favorit? " +
      "Einigt euch auf die drei besten Gründe.",
    accent: "#f472b6"
  }
];

/* Zufällige Erfolgsmeldungen beim Abschließen einer Mission */
const SUCCESS_MESSAGES = [
  "Mission erfüllt! 🌟",
  "Das Forschungsteam ist beeindruckt! 🔬",
  "Neue Erkenntnisse gesammelt! 🧠",
  "Stark! Ihr seid echte Plant Hunters! 🌿",
  "Eintrag ins Expeditionslogbuch! 📒",
  "Die Wissenschaft dankt euch! 🧪",
  "Boom! Wieder eine Mission im Sack! 💪",
  "Legendärer Fund gesichert! ✨"
];

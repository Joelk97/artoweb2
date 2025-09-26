import consulting from "../public/consulting.svg";
import optimisation from "../public/optimisation.svg";
import digitalisation from "../public/digitalisation.svg";
import simulation from "../public/simulation.svg";
import customization from "../public/customization.svg";
import qgis from "../public/qgis.svg";

export const translations = {
  en: [
    {
      id: 1,
      text: "Specialized consulting in district heating, simulations, and QGIS solutions: technical support, implementation strategies and training.",
      title: "consulting",
    },
    {
      id: 2,
      text: "We fine-tune the operational parameters (e.g. pump settings, temperature) of existing networks and determine the optimal diameters for new networks or extensions.",
      title: "optimisation",
    },
    {
      id: 3,
      text: "We digitize your district heating network into open-source GIS formats, providing you with a digital model of your infrastructure to use as you wish.",
      title: "digitalisation",
    },
    {
      id: 4,
      text: "As engineers, we enjoy exploring scenarios and data, empowering stakeholders to make fully informed decisions.",
      title: "simulation",
    },
    {
      id: 5,
      text: "Is your network unique? Three-pipe, prosumers, ... no problem. We have the tools to program and simulate new components.",
      title: "customization",
    },
    {
      id: 6,
      text: "We design and style complete QGIS projects and plugins (cartography, district heating, agriculture, etc.).",
      title: "qgis projects",
    },
  ],
  it: [
    {
      id: 1,
      text: "Consulenza specializzata nel teleriscaldamento, simulazioni e soluzioni QGIS: supporto tecnico, strategie di implementazione e formazione.",
      title: "consulenza",
    },
    {
      id: 2,
      text: "Ottimizziamo i parametri operativi (ad es. impostazioni delle pompe, temperatura) delle reti esistenti e determiniamo i diametri ottimali per nuove reti o estensioni.",
      title: "ottimizzazione",
    },
    {
      id: 3,
      text: "Digitalizziamo la tua rete di teleriscaldamento in formati GIS open-source, fornendoti un modello digitale della tua infrastruttura da utilizzare come desideri.",
      title: "digitalizzazione",
    },
    {
      id: 4,
      text: "Come ingegneri, ci piace esplorare scenari e dati, consentendo alle parti interessate di prendere decisioni completamente informate.",
      title: "simulazione",
    },
    {
      id: 5,
      text: "La tua rete è unica? Tre tubi, prosumer, ... nessun problema. Abbiamo gli strumenti per programmare e simulare nuovi componenti.",
      title: "personalizzazione",
    },
    {
      id: 6,
      text: "Progettiamo e stiliamo progetti e plugin QGIS completi (cartografia, teleriscaldamento, agricoltura, ecc.).",
      title: "progetti qgis",
    },
  ],
  de: [
    {
      id: 1,
      text: "Spezialisierte Beratung im Bereich Fernwärme, Simulationen und QGIS-Lösungen: technische Unterstützung, Implementierungsstrategien und Schulungen.",
      title: "Beratung",
    },
    {
      id: 2,
      text: "Wir optimieren die Betriebsparameter (z.B. Pumpeneinstellungen, Temperatur) bestehender Netze und bestimmen die optimalen Durchmesser für neue Netze oder Erweiterungen.",
      title: "Optimierung",
    },
    {
      id: 3,
      text: "Wir digitalisieren Ihr Fernwärmenetz in Open-Source-GIS-Formate und bieten Ihnen ein digitales Modell Ihrer Infrastruktur zur freien Verwendung.",
      title: "Digitalisierung",
    },
    {
      id: 4,
      text: "Als Ingenieure erkunden wir gerne Szenarien und Daten, um Entscheidungsträgern fundierte Entscheidungen zu ermöglichen.",
      title: "Simulation",
    },
    {
      id: 5,
      text: "Ist Ihr Netzwerk einzigartig? Drei-Rohr-System, Prosumer, ... kein Problem. Wir haben die Werkzeuge, um neue Komponenten zu programmieren und zu simulieren.",
      title: "Anpassung",
    },
    {
      id: 6,
      text: "Wir entwerfen und gestalten komplette QGIS-Projekte und Plugins (Kartografie, Fernwärme, Landwirtschaft usw.).",
      title: "QGIS-Projekte",
    },
  ],
  fr: [
    {
      id: 1,
      text: "Consultation spécialisée en chauffage urbain, simulations et solutions QGIS : support technique, stratégies de mise en œuvre et formation.",
      title: "consultation",
    },
    {
      id: 2,
      text: "Nous ajustons les paramètres opérationnels (par exemple, les réglages de la pompe, la température) des réseaux existants et déterminons les diamètres optimaux pour les nouveaux réseaux ou extensions.",
      title: "optimisation",
    },
    {
      id: 3,
      text: "Nous numérisons votre réseau de chauffage urbain en formats SIG open-source, vous fournissant un modèle numérique de votre infrastructure à utiliser à votre guise.",
      title: "numérisation",
    },
    {
      id: 4,
      text: "En tant qu'ingénieurs, nous aimons explorer des scénarios et des données, permettant aux parties prenantes de prendre des décisions pleinement informées.",
      title: "simulation",
    },
    {
      id: 5,
      text: "Votre réseau est-il unique ? Trois tuyaux, prosommateurs, ... pas de problème. Nous avons les outils pour programmer et simuler de nouveaux composants.",
      title: "personnalisation",
    },
    {
      id: 6,
      text: "Nous concevons et stylons des projets et plugins QGIS complets (cartographie, chauffage urbain, agriculture, etc.).",
      title: "projets qgis",
    },
  ],
};

export function getSquares(lang: keyof typeof translations = "en") {
  const selectedLang = translations[lang] || translations.en;
  return selectedLang.map(
    (square: { id: number; text: string; title: string }, index: number) => ({
      ...square,
      icon: [
        consulting,
        optimisation,
        digitalisation,
        simulation,
        customization,
        qgis,
      ][index],
    })
  );
}

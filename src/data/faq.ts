export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "QUEL EST TON WORKFLOW ?",
    answer:
      "Je travaille principalement sur DaVinci Resolve et Premiere Pro. Le montage offline se fait sur proxys, la confo et l'étalonnage sur les originaux. Sound design sur Pro Tools ou directement dans Resolve selon le projet.",
  },
  {
    question: "QUELS SONT TES DÉLAIS ?",
    answer:
      "Ça dépend du format. Un clip de 3 min c'est 1-2 semaines. Un docu de 26 min c'est 4-6 semaines. Une pub 30 sec c'est 3-5 jours. Je donne toujours un planning détaillé avant de commencer.",
  },
  {
    question: "TU BOSSES EN REMOTE ?",
    answer:
      "Oui, full remote avec possibilité de sessions de review en visio. J'utilise Frame.io pour les retours annotés directement sur la timeline. Je peux aussi me déplacer en région parisienne si le projet le demande.",
  },
  {
    question: "C'EST QUOI TES TARIFS ?",
    answer:
      "Je fonctionne au forfait projet ou au jour. Le tarif dépend de la complexité, du volume de rushes et des délais. Contacte-moi avec un brief et je te fais un devis sous 48h.",
  },
];

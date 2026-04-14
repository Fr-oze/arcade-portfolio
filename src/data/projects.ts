export interface Project {
  number: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  difficulty: number;
  level: string;
  year: string;
  client: string;
  role: string;
  videoSrc?: string;
  tools: string[];
  brief: string;
  approach: string;
  challenges: string;
  accentColor: string;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "SHOWREEL 2024",
    category: "SHOWREEL",
    level: "LEVEL 01 — SHOWREEL 2024",
    tags: ["SHOWREEL", "PREMIERE PRO", "AFTER EFFECTS", "DAVINCI"],
    description:
      "Compilation des meilleurs projets de l'année. 12 projets sélectionnés sur 40, synchronisés au millième de seconde sur la musique.",
    difficulty: 5,
    year: "2024",
    client: "Projet personnel",
    role: "Montage · Motion Design · Étalonnage · Sound Design",
    videoSrc: "/videos/showreel.mp4",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Audition"],
    brief:
      "Condenser une année complète de production en un format court, percutant, qui capture autant le spectre créatif que la rigueur technique. Le showreel doit fonctionner comme une carte de visite visuelle : en moins de deux minutes, le spectateur doit comprendre qui je suis, comment je travaille, et ce que je peux apporter à un projet. Chaque seconde doit justifier sa présence.",
    approach:
      "J'ai commencé par trier plus de 40 projets pour n'en garder que 12 — ceux qui représentent le mieux la direction que je veux prendre. La structure repose entièrement sur le rythme musical : j'ai choisi le morceau en premier, puis j'ai mappé chaque beat, chaque transition audio à un changement visuel. Pas de fondu, pas de cross-dissolve. Que des cuts secs, sync au millième de seconde. L'étalonnage a été uniformisé pour créer une cohérence entre des projets qui n'ont rien à voir entre eux — un spot luxe à côté d'un motion design abstrait, ça doit quand même raconter la même histoire.",
    challenges:
      "Le vrai défi c'était l'editing. Pas le montage technique — la sélection. Couper des projets auxquels tu tiens parce qu'ils ne servent pas le rythme global, c'est dur. J'ai aussi dû gérer des formats source très différents (4K, 1080p, vertical, cinémascope) et tout harmoniser sans que ça se voie. Le dernier 10% du travail — les micro-ajustements de timing, le sound design de liaison entre les séquences — a pris autant de temps que les 90% précédents.",
    accentColor: "#FF5C00",
  },
  {
    number: "02",
    title: "MOTION DESIGN",
    category: "MOTION DESIGN",
    level: "LEVEL 02 — MOTION DESIGN",
    tags: ["MOTION", "AFTER EFFECTS", "CINEMA 4D"],
    description:
      "Exercice de style repoussant les limites techniques. Frontière entre typographie cinétique et animation abstraite, 60fps.",
    difficulty: 5,
    year: "2023",
    client: "Exercice créatif",
    role: "Direction artistique · Animation 2D/3D · Compositing · Sound Design",
    videoSrc: "/videos/motion-design.mp4",
    tools: ["After Effects", "Cinema 4D", "Illustrator", "Audition"],
    brief:
      "Créer un exercice de style qui repousse mes propres limites techniques. L'objectif était double : explorer la frontière entre typographie cinétique et animation abstraite, et construire une pièce qui fonctionne aussi bien comme démo technique que comme objet artistique à part entière. Aucune contrainte client, aucun brief imposé — juste la liberté de tester des choses que je n'aurais jamais l'occasion de faire en commande.",
    approach:
      "Le point de départ c'est la typographie. Chaque caractère a été décomposé en formes géométriques de base, puis reconstruit avec son propre système physique — certaines lettres rebondissent, d'autres coulent, d'autres se fracturent. J'ai bossé en layers : d'abord les animations brutes en After Effects, puis un passage en Cinema 4D pour les éléments volumétriques et les jeux de lumière, et enfin un retour en AE pour le compositing final et les effets de grain/texture. Le sound design a été fait en parallèle, pas après — chaque son a influencé le timing de l'animation et vice versa.",
    challenges:
      "Synchroniser un pipeline sur trois logiciels sans perdre en qualité ni en cohérence, c'est un cauchemar logistique. Chaque modification en amont cascade sur tout le reste. J'ai aussi voulu éviter le piège classique du motion design \"technique mais froid\" — il fallait que ça reste organique, que ça respire. Le passage le plus difficile : une séquence de 4 secondes où 7 layers d'animation se superposent avec des masques dynamiques. 3 jours de travail pour 4 secondes.",
    accentColor: "#39FF14",
  },
  {
    number: "03",
    title: "PAYPAL",
    category: "ANIMATION LOGO",
    level: "LEVEL 03 — PAYPAL",
    tags: ["LOGO ANIMATION", "AFTER EFFECTS", "5 SEC"],
    description:
      "Animation du logo PayPal en 5 secondes. Chorégraphie magnétique des chevrons, sound design sur mesure, multi-format.",
    difficulty: 4,
    year: "2023",
    client: "PayPal (exercice)",
    role: "Motion Design · Sound Design · Direction artistique",
    videoSrc: "/videos/paypal-logo.mp4",
    tools: ["After Effects", "Illustrator", "Audition"],
    brief:
      "Proposer une nouvelle animation du logo PayPal en 5 secondes maximum. Le logo doit apparaître de manière mémorable et immédiatement reconnaissable, tout en respectant l'ADN visuel de la marque — confiance, modernité, fluidité. L'exercice impose une contrainte de format strict : utilisable en pré-roll vidéo, en ouverture d'app, et en signature de spot publicitaire.",
    approach:
      "J'ai déconstruit le logo en ses deux éléments fondamentaux : les chevrons superposés qui forment le \"P\". Au lieu d'un simple fade-in, j'ai construit une narration en 3 temps. Premier temps : les deux chevrons existent séparément. Deuxième temps : ils se détectent, s'attirent — une chorégraphie magnétique subtile. Troisième temps : l'assemblage, le lock, le logo final. Le sound design accompagne chaque phase avec des textures différentes. Les courbes d'easing ont été ajustées à la main — chaque mouvement a sa propre physique.",
    challenges:
      "5 secondes c'est 150 frames. Chaque frame qui ne sert pas le propos est une frame de trop. Le plus difficile c'était de trouver le bon équilibre entre originalité et respect de la marque — aller trop loin et ça ne ressemble plus à PayPal, pas assez et c'est générique. J'ai fait 7 versions avant d'arriver à celle-ci. Le logo doit fonctionner sur fond blanc ET sur fond sombre, ce qui a influencé le choix de ne pas utiliser d'ombres portées.",
    accentColor: "#00B4D8",
  },
  {
    number: "04",
    title: "ROGER DUBUIS",
    category: "SOUND DESIGN",
    level: "LEVEL 04 — ROGER DUBUIS",
    tags: ["SOUND DESIGN", "MONTAGE", "DAVINCI", "30 SEC"],
    description:
      "Spot publicitaire horlogerie haute performance. Zéro musique, 100% sound design mécanique. Rythme tendu, étalonnage métallique.",
    difficulty: 4,
    year: "2023",
    client: "Roger Dubuis (exercice)",
    role: "Montage · Sound Design · Étalonnage · Direction artistique",
    videoSrc: "/videos/roger-dubuis.mp4",
    tools: ["Premiere Pro", "Audition", "DaVinci Resolve"],
    brief:
      "Réaliser un spot de 30 secondes pour la maison horlogère Roger Dubuis. La marque se positionne sur un luxe assumé, brut, presque industriel. Les montres Roger Dubuis sont des machines visibles — squelettées, mécaniques, sans concession. Le film doit traduire cette philosophie : montrer la puissance mécanique, la précision obsessionnelle, le côté presque brutal de l'horlogerie haute performance.",
    approach:
      "Le parti pris radical : zéro musique. Que du sound design pur — les rouages qui s'engrènent, le métal qui résonne, le verre saphir qui vibre. Chaque coupe de montage est dictée par un événement sonore. J'ai inversé le workflow classique : j'ai d'abord construit la bande son comme une partition, puis calé les images dessus. L'étalonnage est froid, métallique, avec des noirs très denses et des hautes lumières tranchantes sur le métal poli. Aucun plan ne dure plus de 2 secondes.",
    challenges:
      "Faire du contenu luxe sans tomber dans les clichés du secteur — slow motion, musique classique, voix off suave — c'était le pari. Le 100% sound design est risqué parce que si un seul son sonne faux, tout le film s'effondre. J'ai passé 2 jours uniquement sur le design sonore du mécanisme central. Le montage a nécessité 4 passes : rythme global, micro-timings frame par frame, étalonnage, et équilibre son/image.",
    accentColor: "#FF2D7B",
  },
];

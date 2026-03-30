export const planets = [
  {
    id: 'pluton',
    name: 'Pluton',
    title: "C'est quoi l'argent ?",
    type: 'quiz',
    badge: "Étoile de l'Épargnant",
    badgeDesc: "Tu sais pourquoi économiser est un super-pouvoir",
    badgeEmoji: '⭐',
    color: '#a78bfa',
    position: { x: 15, y: 70 },
    questions: [
      {
        question: "Quand tu reçois 10€ pour ton anniversaire, que veut dire 'épargner' ?",
        options: [
          "Dépenser tout de suite en bonbons",
          "Mettre de côté pour plus tard",
          "Donner tout à un ami",
          "Jeter l'argent"
        ],
        correct: 1,
        explanation: "Épargner, c'est garder ton argent pour pouvoir l'utiliser plus tard pour quelque chose d'important !"
      },
      {
        question: "Pourquoi c'est bien d'économiser ?",
        options: [
          "Pour ne jamais rien acheter",
          "Pour s'acheter quelque chose de plus grand plus tard",
          "Parce que les adultes le disent",
          "Pour compter ses pièces"
        ],
        correct: 1,
        explanation: "En économisant, tu peux acheter des choses plus grandes et plus cool plus tard !"
      },
      {
        question: "Tu as 20€. Un jouet coûte 15€ et un livre 8€. Que fais-tu ?",
        options: [
          "J'achète les deux même si je n'ai pas assez",
          "Je choisis celui que je veux le plus et j'économise le reste",
          "Je n'achète rien du tout",
          "Je demande plus d'argent"
        ],
        correct: 1,
        explanation: "Faire des choix, c'est la base de l'investissement ! Tu ne peux pas tout avoir en même temps."
      },
      {
        question: "C'est quoi un investissement ?",
        options: [
          "Acheter des bonbons",
          "Mettre son argent quelque part pour qu'il grandisse",
          "Cacher son argent sous le lit",
          "Dépenser le plus vite possible"
        ],
        correct: 1,
        explanation: "Investir, c'est placer son argent pour qu'il travaille et rapporte encore plus d'argent !"
      },
      {
        question: "Si tu mets 5€ de côté chaque semaine pendant 4 semaines, combien tu auras ?",
        options: ["5€", "10€", "15€", "20€"],
        correct: 3,
        explanation: "5 + 5 + 5 + 5 = 20€ ! L'épargne régulière, ça s'accumule vite !"
      }
    ]
  },
  {
    id: 'mars',
    name: 'Mars',
    title: "Les super-pouvoirs de l'investissement",
    type: 'quiz',
    badge: "Maître du Temps",
    badgeDesc: "Tu connais la magie des intérêts composés",
    badgeEmoji: '⏳',
    color: '#f87171',
    position: { x: 30, y: 40 },
    questions: [
      {
        question: "Tu prêtes 100€ à la banque et elle te rend 110€ après un an. Les 10€ en plus, c'est quoi ?",
        options: [
          "Un cadeau de la banque",
          "Des intérêts — la récompense pour avoir prêté ton argent",
          "Une erreur de la banque",
          "De l'argent volé"
        ],
        correct: 1,
        explanation: "Les intérêts, c'est la récompense que tu reçois quand tu laisses ton argent travailler !"
      },
      {
        question: "Les intérêts composés, c'est comme...",
        options: [
          "Une boule de neige qui grossit en roulant",
          "Un glaçon qui fond",
          "Une balle qui rebondit",
          "Un ballon qui se dégonfle"
        ],
        correct: 0,
        explanation: "Exactement ! Tes intérêts gagnent aussi des intérêts, et ça grossit de plus en plus vite !"
      },
      {
        question: "Emma investit 100€ et gagne 10% par an. Après 1 an elle a 110€. Après 2 ans elle a...",
        options: ["120€", "121€", "115€", "200€"],
        correct: 1,
        explanation: "121€ ! Parce que la 2ème année, les 10% s'appliquent sur 110€ (pas 100€). C'est ça la magie des intérêts composés !"
      },
      {
        question: "Quel est le plus grand risque quand on investit ?",
        options: [
          "Gagner trop d'argent",
          "Perdre une partie de son argent",
          "Devoir attendre",
          "Apprendre des maths"
        ],
        correct: 1,
        explanation: "Quand on investit, on peut aussi perdre de l'argent. C'est pour ça qu'il faut bien réfléchir !"
      },
      {
        question: "Plus un investissement peut rapporter gros, plus...",
        options: [
          "C'est facile",
          "C'est sûr",
          "Le risque de perdre est grand",
          "On s'amuse"
        ],
        correct: 2,
        explanation: "C'est la règle d'or : plus de récompense possible = plus de risque. Il faut trouver le bon équilibre !"
      }
    ]
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    title: "Le Stand de Limonade Galactique",
    type: 'simulation',
    badge: "Entrepreneur Spatial",
    badgeDesc: "Tu as lancé ton premier investissement",
    badgeEmoji: '🚀',
    color: '#fb923c',
    position: { x: 50, y: 25 },
    scenario: {
      name: "Stand de Limonade Galactique",
      description: "Tu ouvres un stand de limonade sur Jupiter ! Choisis combien investir et à quel prix vendre.",
      initialBudget: 100,
      rounds: 3,
      choices: [
        {
          round: 1,
          title: "Jour 1 — L'ouverture",
          description: "C'est ton premier jour ! Tu as 100 pièces spatiales. Combien veux-tu investir dans ton stand ?",
          options: [
            { label: "30 pièces — Stand simple", invest: 30, riskLow: 1.3, riskHigh: 1.8, lossChance: 0.1 },
            { label: "60 pièces — Stand moyen avec décoration", invest: 60, riskLow: 1.2, riskHigh: 2.2, lossChance: 0.25 },
            { label: "90 pièces — Stand de luxe avec néons", invest: 90, riskLow: 1.0, riskHigh: 2.8, lossChance: 0.35 }
          ]
        },
        {
          round: 2,
          title: "Jour 2 — La météo spatiale",
          description: "Une tempête d'astéroïdes est annoncée demain (50% de chance). Que fais-tu ?",
          options: [
            { label: "Je garde mon stand ouvert normalement", invest: 0, riskLow: 0.5, riskHigh: 2.0, lossChance: 0.5 },
            { label: "Je ferme et j'économise", invest: 0, riskLow: 1.0, riskHigh: 1.0, lossChance: 0 },
            { label: "J'achète un toit anti-astéroïdes (20 pièces)", invest: 20, riskLow: 1.2, riskHigh: 1.8, lossChance: 0.15 }
          ]
        },
        {
          round: 3,
          title: "Jour 3 — Le festival",
          description: "Il y a un grand festival sur Jupiter ! Beaucoup de clients potentiels. Que fais-tu ?",
          options: [
            { label: "Prix normal — clients réguliers", invest: 10, riskLow: 1.3, riskHigh: 1.6, lossChance: 0.05 },
            { label: "Prix bas — attirer un max de monde", invest: 25, riskLow: 1.1, riskHigh: 2.5, lossChance: 0.15 },
            { label: "Prix élevé — marge maximale", invest: 10, riskLow: 0.7, riskHigh: 3.0, lossChance: 0.4 }
          ]
        }
      ]
    }
  },
  {
    id: 'saturne',
    name: 'Saturne',
    title: "Le Magasin de Jouets Cosmique",
    type: 'simulation',
    badge: "Capitaine du Risque",
    badgeDesc: "Tu sais gérer les pertes et les gains",
    badgeEmoji: '🛡️',
    color: '#facc15',
    position: { x: 70, y: 45 },
    scenario: {
      name: "Magasin de Jouets Cosmique",
      description: "Tu investis dans un magasin de jouets sur les anneaux de Saturne ! Les enjeux sont plus grands.",
      initialBudget: 200,
      rounds: 3,
      choices: [
        {
          round: 1,
          title: "Semaine 1 — Le stock",
          description: "Tu as 200 pièces spatiales. Quel type de jouets acheter pour ton magasin ?",
          options: [
            { label: "Jouets classiques — valeur sûre", invest: 80, riskLow: 1.2, riskHigh: 1.5, lossChance: 0.1 },
            { label: "Jouets à la mode — tout le monde les veut !", invest: 120, riskLow: 0.6, riskHigh: 3.0, lossChance: 0.4 },
            { label: "Un mix des deux — diversifier", invest: 100, riskLow: 1.1, riskHigh: 2.0, lossChance: 0.2 }
          ]
        },
        {
          round: 2,
          title: "Semaine 2 — La concurrence",
          description: "Un nouveau magasin ouvre juste à côté du tien ! Comment réagis-tu ?",
          options: [
            { label: "Baisser les prix pour garder mes clients", invest: 40, riskLow: 1.0, riskHigh: 1.8, lossChance: 0.3 },
            { label: "Investir dans la publicité spatiale", invest: 60, riskLow: 1.2, riskHigh: 2.2, lossChance: 0.2 },
            { label: "Ne rien changer et attendre", invest: 0, riskLow: 0.8, riskHigh: 1.3, lossChance: 0.35 }
          ]
        },
        {
          round: 3,
          title: "Semaine 3 — L'opportunité",
          description: "Un fournisseur te propose un lot de jouets rares à prix réduit. C'est risqué mais potentiellement très rentable !",
          options: [
            { label: "Acheter le lot entier — all in !", invest: 100, riskLow: 0.3, riskHigh: 4.0, lossChance: 0.45 },
            { label: "Acheter la moitié du lot — prudent", invest: 50, riskLow: 0.8, riskHigh: 2.5, lossChance: 0.25 },
            { label: "Refuser — trop risqué", invest: 0, riskLow: 1.0, riskHigh: 1.0, lossChance: 0 }
          ]
        }
      ]
    }
  },
  {
    id: 'neptune',
    name: 'Neptune',
    title: "Mon Premier Portefeuille",
    type: 'simulation',
    badge: "Astronaute Investisseur",
    badgeDesc: "Tu as construit ton premier portefeuille diversifié",
    badgeEmoji: '🧑‍🚀',
    color: '#38bdf8',
    position: { x: 85, y: 65 },
    scenario: {
      name: "Mon Premier Portefeuille",
      description: "Tu as 300 pièces spatiales à répartir entre différents investissements. Diversifie pour réduire les risques !",
      initialBudget: 300,
      rounds: 3,
      choices: [
        {
          round: 1,
          title: "Choix 1 — Où placer ton argent ?",
          description: "Répartis tes 300 pièces entre ces investissements :",
          options: [
            { label: "Tout dans la Banque Spatiale (sûr, peu de gains)", invest: 300, riskLow: 1.1, riskHigh: 1.3, lossChance: 0.02 },
            { label: "Tout dans la Mine d'Astéroïdes (risqué, gros gains possibles)", invest: 300, riskLow: 0.3, riskHigh: 3.5, lossChance: 0.45 },
            { label: "Moitié banque, moitié mine — diversifier !", invest: 300, riskLow: 0.9, riskHigh: 2.0, lossChance: 0.15 }
          ]
        },
        {
          round: 2,
          title: "Choix 2 — Le marché bouge",
          description: "La Mine d'Astéroïdes a trouvé un gros filon ! Tout le monde veut investir. Que fais-tu ?",
          options: [
            { label: "Mettre encore plus dans la mine — ça monte !", invest: 50, riskLow: 0.5, riskHigh: 2.5, lossChance: 0.4 },
            { label: "Garder mon plan — ne pas suivre la foule", invest: 0, riskLow: 1.1, riskHigh: 1.5, lossChance: 0.1 },
            { label: "Vendre mes parts de la mine — prendre mes gains", invest: 0, riskLow: 1.0, riskHigh: 1.2, lossChance: 0.05 }
          ]
        },
        {
          round: 3,
          title: "Choix 3 — Penser au long terme",
          description: "Dernière décision ! Pense à l'avenir de ton portefeuille.",
          options: [
            { label: "Investir dans l'Éducation Spatiale — ça rapporte sur le long terme", invest: 80, riskLow: 1.3, riskHigh: 1.8, lossChance: 0.05 },
            { label: "Investir dans les Fusées Express — tendance du moment", invest: 80, riskLow: 0.6, riskHigh: 3.0, lossChance: 0.35 },
            { label: "Garder en épargne — sécuriser mes gains", invest: 0, riskLow: 1.0, riskHigh: 1.05, lossChance: 0 }
          ]
        }
      ]
    }
  },
  {
    id: 'techcode',
    name: 'Techno',
    title: "Le Code et l'IA",
    type: 'quiz',
    badge: "Explorateur Digital",
    badgeDesc: "Tu comprends les bases du code et de l'intelligence artificielle",
    badgeEmoji: '💻',
    color: '#06b6d4',
    position: { x: 35, y: 80 },
    questions: [
      {
        question: "C'est quoi un algorithme ?",
        options: [
          "Un robot qui parle",
          "Une suite d'instructions pour résoudre un problème",
          "Un jeu vidéo",
          "Un type d'ordinateur"
        ],
        correct: 1,
        explanation: "Un algorithme, c'est comme une recette de cuisine : des étapes à suivre dans l'ordre pour arriver au résultat !"
      },
      {
        question: "Que fait une intelligence artificielle quand elle 'apprend' ?",
        options: [
          "Elle va à l'école",
          "Elle regarde des milliers d'exemples pour trouver des patterns",
          "Elle copie les humains",
          "Elle lit des livres"
        ],
        correct: 1,
        explanation: "L'IA apprend en analysant énormément d'exemples, un peu comme toi quand tu vois plein de chats et que tu apprends à reconnaître un chat !"
      },
      {
        question: "C'est quoi une ligne de code ?",
        options: [
          "Un dessin sur l'écran",
          "Une instruction que l'ordinateur comprend et exécute",
          "Un fil électrique",
          "Un message secret"
        ],
        correct: 1,
        explanation: "Le code, c'est le langage qu'on utilise pour parler aux ordinateurs et leur dire quoi faire !"
      },
      {
        question: "Le 'vibecoding', c'est quoi ?",
        options: [
          "Coder en dansant",
          "Demander à une IA de créer une app en lui expliquant ce qu'on veut",
          "Un jeu vidéo de programmation",
          "Écrire du code très vite"
        ],
        correct: 1,
        explanation: "Le vibecoding, c'est expliquer à une IA ce que tu veux créer, et elle écrit le code pour toi. C'est comme avoir un super-assistant programmeur !"
      },
      {
        question: "Avec le code, on peut créer...",
        options: [
          "Seulement des jeux vidéo",
          "Des apps, des sites web, des robots, des jeux, et plein d'autres choses !",
          "Seulement des sites internet",
          "Rien d'utile"
        ],
        correct: 1,
        explanation: "Le code est partout ! Dans ton téléphone, dans les voitures, dans les fusées... Apprendre à coder, c'est apprendre à créer le futur !"
      }
    ]
  },
  {
    id: 'vibecoding',
    name: 'VibeCoding',
    title: "Crée ta première app !",
    type: 'simulation',
    badge: "Créateur du Futur",
    badgeDesc: "Tu as créé ta première application avec le vibecoding",
    badgeEmoji: '✨',
    color: '#8b5cf6',
    position: { x: 55, y: 75 },
    scenario: {
      name: "Mon Aventure Vibecoding",
      description: "Tu vas créer ta propre application en faisant des choix créatifs ! Chaque décision compte.",
      initialBudget: 100,
      rounds: 3,
      choices: [
        {
          round: 1,
          title: "Étape 1 — Choisis ton projet",
          description: "Tu as 100 points de créativité. Quel type d'app veux-tu créer ?",
          options: [
            { label: "🎮 Un jeu éducatif — amusant et utile", invest: 30, riskLow: 1.3, riskHigh: 1.8, lossChance: 0.1 },
            { label: "🌍 Une app pour aider la planète — ambitieux !", invest: 50, riskLow: 1.1, riskHigh: 2.5, lossChance: 0.25 },
            { label: "🤖 Un assistant IA — futuriste !", invest: 70, riskLow: 0.8, riskHigh: 3.0, lossChance: 0.35 }
          ]
        },
        {
          round: 2,
          title: "Étape 2 — Choisis tes features",
          description: "Ton app prend forme ! Quelles fonctionnalités ajouter ?",
          options: [
            { label: "📱 Design simple et beau — facile à utiliser", invest: 20, riskLow: 1.3, riskHigh: 1.6, lossChance: 0.05 },
            { label: "🎨 Animations et effets — pour impressionner", invest: 40, riskLow: 1.0, riskHigh: 2.2, lossChance: 0.2 },
            { label: "🧠 Intelligence artificielle — la totale !", invest: 60, riskLow: 0.7, riskHigh: 3.0, lossChance: 0.4 }
          ]
        },
        {
          round: 3,
          title: "Étape 3 — Lance ton app !",
          description: "C'est le moment de montrer ton app au monde ! Comment tu la lances ?",
          options: [
            { label: "👨‍👩‍👧‍👦 Je la montre à ma famille d'abord — prudent", invest: 10, riskLow: 1.2, riskHigh: 1.5, lossChance: 0.05 },
            { label: "📲 Je la partage avec ma classe — ambitieux", invest: 30, riskLow: 1.1, riskHigh: 2.5, lossChance: 0.15 },
            { label: "🌐 Je la publie en ligne pour tout le monde — audacieux !", invest: 50, riskLow: 0.5, riskHigh: 3.5, lossChance: 0.4 }
          ]
        }
      ]
    }
  },
];

export const ultimateBadge = {
  name: "Légende de CosmoInvest",
  description: "Tu as maîtrisé tout le système solaire de l'investissement !",
  emoji: '👑'
};

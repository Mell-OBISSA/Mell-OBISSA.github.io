// Tout le contenu du site est dans ce fichier. Je le modifie ici pour mettre le portfolio à jour.

export const profil = {
  prenom: 'Mell Florda',
  nom: 'OBISSA',
  titre: 'Data, BI et DevOps',
  sousTitre: "Étudiant en 3e année de BUT Sciences des Données, alternant chez FormaSup Auvergne",
  accroche:
    "J'administre au quotidien une plateforme décisionnelle en production, de la base de gestion jusqu'aux tableaux de bord des partenaires. Je prépare maintenant un cycle ingénieur en apprentissage pour la rentrée 2027.",
  etiquettes: ['BUT SD | parcours VCOD', 'Coloration cybersécurité', 'Alternant à FormaSup Auvergne', 'Clermont-Ferrand'],
  photo: '/img/photo.jpg',
  cv: '/cv/CV_Mell_OBISSA.pdf',
  telephone: '06 27 77 91 06',
  telephoneLien: '+33627779106',
  courriel: 'mellobissa7@gmail.com',
  github: 'https://github.com/Mell-OBISSA',
  linkedin: 'https://www.linkedin.com/in/mell-florda-obissa-123981202/',
  lieu: 'Clermont-Ferrand',
  recherche:
    "Je prépare mon entrée en cycle ingénieur en apprentissage pour septembre 2027. Je cherche donc à la fois une école et une entreprise qui m'accueille pour 3 ans, en data, en informatique ou en systèmes d'information. Je suis mobile partout en France.",
}

export const publics = [
  {
    id: 'entreprises',
    pour: 'Vous êtes une entreprise',
    titre: "Un alternant déjà opérationnel, pour 3 ans",
    texte:
      "Je cherche un contrat d'apprentissage de septembre 2027 à 2030, en parallèle de mon cycle ingénieur. J'ai déjà un an d'expérience sur une plateforme décisionnelle en production.",
    points: [
      ['Contrat', "Apprentissage de 3 ans | dès septembre 2027"],
      ['Domaines', "Data | informatique | systèmes d'information"],
      ['Missions', 'BI et tableaux de bord | ETL et bases de données | automatisation | sécurité'],
      ['Mobilité', 'Toute la France | permis B'],
    ],
    action: 'Me proposer une alternance',
    sujet: 'Alternance septembre 2027',
  },
  {
    id: 'ecoles',
    pour: 'Vous êtes une école',
    titre: 'Un profil data qui veut devenir ingénieur',
    texte:
      "Je candidate en cycle ingénieur par apprentissage pour la rentrée 2027. Je sors d'un BUT Sciences des Données avec une spécialisation en cybersécurité, et je travaille déjà en entreprise.",
    points: [
      ['Formation', 'BUT SD | parcours VCOD | DUT obtenu (120 ECTS)'],
      ['En entreprise', 'Stage puis alternance chez FormaSup Auvergne depuis avril 2026'],
      ['Projet', "Élargir vers le logiciel, les systèmes d'information et la cybersécurité"],
      ['Sur demande', 'Relevés de notes | lettres de recommandation | rapport de stage'],
    ],
    action: 'Échanger sur ma candidature',
    sujet: 'Candidature cycle ingénieur 2027',
  },
]

export const chiffres = [
  { valeur: 3084, suffixe: '', texte: 'apprentis suivis dans la plateforme que j\'administre' },
  { valeur: 120, suffixe: '', texte: 'crédits ECTS validés, DUT Sciences des Données obtenu' },
  { valeur: 10, suffixe: '', texte: 'épreuves de pentest résolues pendant la SAE PHR' },
]

export const aPropos = [
  "Je viens de Brazzaville, au Congo. Après un bac scientifique en 2020, j'ai fait une licence Banque, Finances et Assurances Digitales à l'École de Haute Technologie. C'est là que j'ai découvert ce qui me plaît vraiment : prendre des chiffres en vrac et en tirer quelque chose qui aide à décider. Les cours de bases de données, de Big Data et de reporting financier m'ont plus marqué que la comptabilité.",
  "Entre 2023 et 2024, j'ai travaillé comme informaticien de bureau dans une startup à Brazzaville. Je gérais le parc informatique, j'aidais les collègues au quotidien et j'automatisais les tâches répétitives sur Excel. Ce poste m'a donné envie d'aller plus loin dans la technique.",
  "En 2024, je suis arrivé en France pour le BUT Sciences des Données à l'IUT Clermont Auvergne, sur le site d'Aurillac, dans le parcours VCOD avec une coloration cybersécurité. J'y ai appris la statistique, le SQL, R, Python, Java, la conception d'entrepôts de données et la sécurité. Les deux premières années sont validées et m'ont donné le DUT.",
  "Depuis avril 2026, je suis chez FormaSup Auvergne, d'abord en stage puis en alternance. J'y ai repris une plateforme décisionnelle complète : ETL en Python, entrepôt PostgreSQL, tableaux de bord Superset, serveur Docker. C'est un vrai système en production, avec de vrais utilisateurs, et c'est ce qui m'a le plus fait progresser.",
  "La suite, c'est un cycle ingénieur en apprentissage. Je veux élargir mes compétences vers le développement logiciel, les systèmes d'information et la cybersécurité, sans lâcher la donnée.",
]

export const qualites = [
  { titre: 'Rigoureux', texte: "Je vérifie un chiffre avant de le montrer. En stage, j'ai trouvé et corrigé trois indicateurs faux dans les tableaux de bord." },
  { titre: 'Autonome', texte: "J'ai repris seul une plateforme que je n'avais pas conçue, en lisant le code et la documentation, puis en la complétant." },
  { titre: 'Engagé', texte: "Délégué des apprentis, élu au conseil de département, étudiant repère pour les étudiants internationaux." },
]

export const interets = ['Musique', 'Biohacking', 'Géopolitique', 'Investissement long terme']

export const langues = [
  { langue: 'Français', niveau: 'langue maternelle' },
  { langue: 'Anglais', niveau: 'bases, formation en cours' },
]

export const experiences = [
  {
    periode: 'Août 2026 à aujourd\'hui',
    poste: 'Alternant Data, BI et DevOps',
    structure: 'FormaSup Auvergne | Aubière',
    type: "Contrat d'apprentissage",
    points: [
      'Administration et évolution de la plateforme BI : PostgreSQL, Apache Superset, Docker Compose.',
      "Développement Python pour l'ETL de nuit (MariaDB vers PostgreSQL), le traitement de fichiers Excel et les appels aux API INSEE et SIRET.",
      'Sécurisation du serveur de production : durcissement, pare-feu, droits d\'accès par rôle.',
      "Premier interlocuteur technique en interne : je diagnostique les incidents avant de faire appel au prestataire.",
    ],
    outils: ['Python', 'PostgreSQL', 'Superset', 'Docker', 'GitLab CI/CD', 'Linux'],
  },
  {
    periode: 'Avril à juillet 2026',
    poste: 'Stagiaire en data visualisation',
    structure: 'FormaSup Auvergne | Aubière',
    type: 'Stage de BUT2',
    points: [
      "Analyse des besoins des partenaires (Université Clermont Auvergne, Clermont School of Business, ISRP) puis construction des quatre onglets du tableau de bord : Vue globale, Apprentis, Entreprises, Ruptures de contrats.",
      "Correction des indicateurs clés : 972 ruptures affichées toutes années confondues au lieu de 122 pour 2025-2026, et un taux de rupture calculé en moyenne de taux (11,89 % au lieu de 12,93 %).",
      "Retrait d'un indicateur de coût moyen : seuls 156 contrats sur 9 026 avaient un coût renseigné. J'ai préféré livrer moins mais livrer juste.",
      "Création d'un jeu de données pivot pour l'onglet Ruptures, dont les filtres ne fonctionnaient pas, et réécriture d'une requête en CTE qui comptait 4 043 ruptures au lieu de 13.",
    ],
    outils: ['PostgreSQL', 'SQL', 'Superset', 'DataGrip', 'Docker'],
  },
  {
    periode: 'Mars 2023 à août 2024',
    poste: 'Informaticien de bureau',
    structure: 'Startup Mission Étude Constructive | Brazzaville',
    type: 'Emploi',
    points: [
      'Gestion du parc informatique et support aux utilisateurs.',
      'Maintenance, reporting et automatisation de tâches bureautiques répétitives.',
    ],
    outils: ['Excel', 'Windows', 'Support'],
  },
]

export const rapportStage = {
  titre: "Construction et mise en œuvre d'une plateforme de Business Intelligence pour le pilotage de l'apprentissage",
  infos: ['Rapport de stage de BUT2', '37 pages', 'Juin 2026'],
  couverture: '/img/rapport-stage-couverture.jpg',
  question:
    "Comment construire et fiabiliser une plateforme de visualisation de données pour qu'elle réponde vraiment aux besoins de pilotage des partenaires de FormaSup Auvergne ?",
  plan: [
    "L'environnement : FormaSup Auvergne, l'architecture de la plateforme et le schéma de l'entrepôt",
    'Les missions, onglet par onglet : Vue globale, Apprentis, Entreprises, Ruptures de contrats',
    'Le bilan professionnel et personnel',
  ],
  retenu: [
    "La qualité d'un graphique dépend d'abord de la structure des données qui sont derrière.",
    "Un filtre mal réglé peut fausser un résultat sans afficher la moindre erreur : je teste la cohérence à chaque étape.",
    "Nommer une même dimension de la même façon dans toutes les vues, c'est une condition pour que les outils fonctionnent.",
  ],
}

export const chaine = [
  { titre: 'Base de gestion', detail: 'MariaDB' },
  { titre: 'ETL de nuit', detail: 'Python | par lots' },
  { titre: 'Préparation', detail: 'PostgreSQL | nettoyage | dédoublonnage SIRET' },
  { titre: 'Entrepôt', detail: 'PostgreSQL | indicateurs métier' },
  { titre: 'Tableaux de bord', detail: 'Superset | accès par partenaire' },
]

export const categories = ['Tous', 'Data et BI', 'IoT et industrie', 'Machine learning', 'Cybersécurité', 'Web et logiciel']

export const projets = [
  {
    id: 'supervision',
    titre: 'Supervision de capteurs industriels sécurisée',
    resume: "Une chaîne complète, des capteurs jusqu'au tableau de bord : mesures en MQTT, automate Modbus, contrôle des données, alertes et sécurité à chaque étape.",
    categorie: 'IoT et industrie',
    cadre: 'Projet personnel',
    image: '/img/supervision-capteurs.png',
    contexte:
      "Je voulais partir de la source des données : des mesures qui arrivent en continu depuis des machines, avec les problèmes que ça pose (fausses valeurs, coupures, équipements sans protection). Ma spécialité cybersécurité m'a poussé à sécuriser toute la chaîne, pas seulement à la faire marcher.",
    fait: [
      "Simulation de deux pompes (température, vibrations, pression) avec des pannes : surchauffe, dérive lente, balourd, fuite.",
      "Un automate de circuit de refroidissement en Modbus TCP, et une passerelle qui traduit ses registres en MQTT.",
      "Un collecteur qui contrôle chaque mesure, l'enregistre dans PostgreSQL et lève les alertes : seuil critique, moyenne glissante, pente pour repérer une dérive avant la panne.",
      "Sécurité : MQTT chiffré en TLS avec ma propre autorité de certification, un compte et des droits par programme, trois réseaux séparés (automate isolé), base sans port ouvert, journaux.",
      "Tableau de bord Grafana et analyse de risques menace par menace.",
    ],
    resultats: ['8 capteurs supervisés en direct, toute la chaîne lancée en une commande avec Docker', 'Connexions anonymes, fausses mesures et messages rejoués refusés'],
    outils: ['Python', 'MQTT', 'Modbus TCP', 'PostgreSQL', 'Grafana', 'Docker', 'TLS'],
    lien: 'https://github.com/Mell-OBISSA/supervision-capteurs-industriels',
  },
  {
    id: 'powerbi',
    titre: 'Deux tableaux de bord Power BI',
    resume: "Un suivi des ventes et un suivi de 5 000 contrats d'apprentissage, construits de bout en bout sur mes propres données.",
    categorie: 'Data et BI',
    cadre: 'Projet personnel',
    image: '/img/powerbi-ventes.png',
    images: ['/img/powerbi-ventes.png', '/img/powerbi-apprentissage.png'],
    contexte:
      "Superset est l'outil que j'utilise en alternance, mais je maîtrise aussi Power BI. J'ai voulu mener un rapport complet sur mes propres données, de l'import jusqu'au rendu final, pour avoir un vrai fichier à montrer.",
    fait: [
      "Génération de deux jeux de données en Python : 4 200 commandes sur trois ans et 5 000 contrats d'apprentissage.",
      "Préparation dans Power Query, avec la correction du type des montants qui étaient lus comme du texte.",
      'Colonnes calculées et mesures DAX : chiffre d\'affaires, marge, taux de marge, taux de rupture calculé sur les totaux.',
      'Mise en page avec un bandeau de titre, des filtres en haut, des tuiles, trois graphiques et un tableau de détail.',
    ],
    resultats: ["1 904 430 € de chiffre d'affaires et 518 211 € de marge, retrouvés à l'identique dans les tuiles", '873 ruptures sur 5 000 contrats, soit 17,5 %', 'Un rapport PDF de 14 pages qui explique toute la démarche'],
    outils: ['Power BI', 'DAX', 'Power Query', 'Python'],
    lien: 'https://github.com/Mell-OBISSA/dashboard-powerbi',
  },
  {
    id: 'gamescope',
    titre: 'GameScope, des tableaux de bord web',
    resume: "Trois dashboards en JavaScript sur le marché du jeu vidéo, alimentés par les API SteamSpy et CheapShark.",
    categorie: 'Web et logiciel',
    cadre: 'BUT3 | programmation web',
    image: '/img/gamescope.png',
    contexte:
      "Un dirigeant veut suivre le marché du jeu vidéo sur Steam à partir de données publiques. Il fallait partir de ses questions, vérifier que les API permettent d'y répondre, puis seulement développer.",
    fait: [
      "Analyse des API avant de dessiner quoi que ce soit : format réel des champs, données manquantes, limite de requêtes, blocage CORS.",
      'Choix d\'un graphique par question, avec les pièges : un jeu a plusieurs genres, donc pas de camembert.',
      'Comparaison de Chart.js, ECharts et Plotly, puis choix de Chart.js.',
      "Un backend FastAPI qui sert d'intermédiaire avec les API (cache, contournement du CORS) et trois pages qui gèrent le chargement, les erreurs et les résultats vides.",
    ],
    resultats: ['Un dashboard SteamSpy, un dashboard prix et promotions, et un dashboard global en trois onglets', 'Si une API ne répond pas, la page le dit et affiche la date des données en cache'],
    outils: ['JavaScript', 'Chart.js', 'FastAPI', 'Python', 'API REST'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT3/programmation-web',
  },
  {
    id: 'phr',
    titre: 'SAE pentest : La Guerre des Bots',
    resume: "Conception d'un challenge de détection de bots sur un réseau social, puis résolution des dix épreuves des autres groupes.",
    categorie: 'Cybersécurité',
    cadre: 'BUT3 | SAE 5-07 | équipe de six',
    image: '/img/guerre-bots.png',
    contexte:
      "Pendant la SAE Pentest, Hacking éthique et Renforcement, chaque groupe crée un challenge pour les autres, puis attaque ceux des autres groupes.",
    fait: [
      "Création du jeu de données de réseau social et des signaux qui trahissent les comptes automatisés : régularité, volume, heures d'activité.",
      "Rédaction de l'énoncé, de la solution détaillée et du guide de déploiement.",
      'Résolution des challenges des cinq autres groupes : RSA, Vigenère, XOR, AES, JWT, injection SQL, Neo4j, stéganographie, forensic, failles web.',
    ],
    resultats: ['10 épreuves résolues et documentées, chacune avec une explication en PDF', 'Un challenge complet, prêt à être déployé'],
    outils: ['Python', 'pandas', 'Cryptographie', 'SQL', 'Neo4j'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT3/PHR-SAE507',
  },
  {
    id: 'rootme',
    titre: 'Root-Me, catégorie Web-Client',
    resume: 'Six challenges de sécurité côté navigateur, documentés sans dévoiler les mots de passe.',
    categorie: 'Cybersécurité',
    cadre: 'Entraînement personnel',
    image: null,
    vignette: 'Root-Me',
    contexte:
      "Root-Me est une plateforme légale d'entraînement à la sécurité. Je documente ma démarche, mais jamais les flags, comme la plateforme le demande.",
    fait: [
      "Lecture du code JavaScript qui vérifie un mot de passe côté client, depuis la console du navigateur.",
      "Contournement d'un bouton désactivé en HTML.",
      "Décodage d'un mot de passe caché sous plusieurs couches d'encodage.",
    ],
    resultats: ['6 challenges résolus', 'Pour chacun, la leçon à retenir : rien de sensible ne doit être décidé côté navigateur'],
    outils: ['JavaScript', 'HTML', 'Outils de développement'],
    lien: 'https://github.com/Mell-OBISSA/root-me',
  },
  {
    id: 'scoring',
    titre: 'Scoring de crédit',
    resume: "Prévoir le risque qu'un emprunteur ne rembourse pas, sur 1 000 demandes de crédit.",
    categorie: 'Machine learning',
    cadre: 'Projet personnel',
    image: '/img/scoring-roc.png',
    contexte:
      "Ce projet fait le lien avec ma licence en banque et finance. Une banque veut estimer, avant de prêter, la probabilité de défaut d'un client.",
    fait: [
      'Préparation des 20 variables du jeu German Credit : mise à l\'échelle et encodage des variables qualitatives.',
      'Régression logistique et forêt aléatoire, avec rééquilibrage des classes.',
      'Évaluation par AUC, courbe ROC, matrice de confusion et importance des variables.',
    ],
    resultats: ['AUC de 0,81 pour la régression logistique, 0,80 pour la forêt aléatoire', '80 % des mauvais payeurs repérés par la régression logistique', "Un mauvais payeur accepté coûte plus cher qu'un bon payeur refusé, donc je privilégie le rappel"],
    outils: ['Python', 'scikit-learn', 'pandas', 'seaborn'],
    lien: 'https://github.com/Mell-OBISSA/scoring-credit',
  },
  {
    id: 'trafic',
    titre: 'Retards du trafic aérien',
    resume: "336 776 vols au départ de New York : d'où viennent les retards, et peut-on les prévoir ?",
    categorie: 'Machine learning',
    cadre: 'Projet personnel | été 2025',
    image: '/img/trafic-heure.png',
    contexte:
      "Je voulais travailler sur un gros jeu de données réel et voir jusqu'où un modèle simple permet de prévoir le retard d'un vol à l'arrivée.",
    fait: [
      'Nettoyage : retrait des vols annulés (2,8 %) et jointure avec le nom des compagnies.',
      'Analyse des retards par compagnie, par heure, par mois et selon la distance.',
      "Régression linéaire pour prévoir le retard à l'arrivée.",
    ],
    resultats: ['R² de 0,878 sur le jeu de test, erreur moyenne de 11,2 minutes', 'Les retards s\'accumulent au fil de la journée et culminent en juin et juillet', 'Un vol parti en retard ne rattrape presque rien pendant le trajet'],
    outils: ['Python', 'pandas', 'seaborn', 'scikit-learn'],
    lien: 'https://github.com/Mell-OBISSA/analyse-trafic-aerien',
  },
  {
    id: 'geo',
    titre: 'Les puissances économiques mondiales',
    resume: 'Comment le poids économique du monde a basculé vers l\'Asie depuis 1960.',
    categorie: 'Data et BI',
    cadre: 'Projet personnel',
    image: '/img/geo-part-pib.png',
    contexte:
      "La géopolitique fait partie de mes centres d'intérêt. J'ai voulu montrer avec des données publiques ce qui a changé en soixante ans, sans prendre parti.",
    fait: [
      'Chargement des séries de la Banque mondiale : PIB et population par pays depuis 1960.',
      'Calcul des parts dans le PIB mondial et du PIB par habitant.',
      'Cinq graphiques qui racontent la bascule entre l\'Occident et l\'Asie.',
    ],
    resultats: ['En 2025, les États-Unis pèsent environ 26 % du PIB mondial et la Chine 16 %', 'Le PIB chinois a été multiplié par 54 entre 1990 et 2025', 'Chine et Inde passent d\'environ 7 % à près de 20 % du PIB mondial'],
    outils: ['Python', 'pandas', 'matplotlib', 'seaborn'],
    lien: 'https://github.com/Mell-OBISSA/geopolitique-data',
  },
  {
    id: 'etf',
    titre: 'Investir en ETF sur le long terme',
    resume: "Ce que donnent vraiment des versements mensuels réguliers, testé sur l'histoire du S&P 500.",
    categorie: 'Data et BI',
    cadre: 'Projet personnel',
    image: '/img/etf-versements.png',
    contexte:
      "J'investis une partie de mon épargne en ETF, avec un montant fixe chaque mois. J'ai voulu vérifier sur des données réelles si cette méthode tient ses promesses.",
    fait: [
      'Série mensuelle du S&P 500 depuis 1871, dividendes réinvestis.',
      'Simulation d\'un plan de 100 € par mois, puis de toutes les fenêtres de 20 ans depuis 1950.',
      'Mesure des pires baisses depuis un sommet.',
    ],
    resultats: ['30 100 € versés sur 25 ans donnent environ 170 000 €', 'Sur 20 ans, le plan finit toujours au-dessus de la mise, avec un multiple de 1,5 à 8', "Il faut tenir : l'indice a connu des baisses de près de 50 %"],
    outils: ['Python', 'pandas', 'NumPy', 'matplotlib'],
    lien: 'https://github.com/Mell-OBISSA/finance-etf',
  },
  {
    id: 'talend',
    titre: 'Entrepôt de données et ETL Talend',
    resume: "Conception d'un entrepôt de données et de ses flux d'intégration avec Talend.",
    categorie: 'Data et BI',
    cadre: 'BUT2 | SAE 3.02',
    image: null,
    vignette: 'Talend',
    contexte: "Une SAE de BUT2 sur la chaîne décisionnelle complète, de la modélisation jusqu'au chargement des données.",
    fait: [
      'Analyse du besoin, modèle conceptuel puis schéma de l\'entrepôt.',
      'Scripts SQL de création des tables et d\'insertion des données.',
      'Flux ETL dans Talend Open Studio pour extraire, transformer et charger les données.',
      'Rapport de projet sur les choix de modélisation et les résultats.',
    ],
    resultats: ["C'est la même logique que la plateforme que j'administre aujourd'hui en alternance"],
    outils: ['Talend', 'SQL', 'Modélisation'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT2/entrepot-donnees-talend',
  },
  {
    id: 'series',
    titre: 'Séries chronologiques sous R',
    resume: 'Décomposer une série dans le temps et en prévoir la suite.',
    categorie: 'Machine learning',
    cadre: 'BUT2',
    image: null,
    vignette: 'R',
    contexte: 'Une ressource et une SAE de BUT2 sur la description et la prévision de données temporelles.',
    fait: [
      'Étude de la tendance, de la saisonnalité et décomposition des séries.',
      'Modèles de prévision et évaluation de leur qualité.',
      'Rendus en R Markdown, qui mêlent code, résultats et commentaires.',
    ],
    resultats: ['Des analyses reproductibles, qui se relancent à l\'identique'],
    outils: ['R', 'R Markdown', 'Statistique'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT2/series-chronologiques-r',
  },
  {
    id: 'java',
    titre: 'Application orientée objet en Java',
    resume: "Extension d'un jeu en Java : nouveaux comportements et nouveaux types d'objets.",
    categorie: 'Web et logiciel',
    cadre: 'BUT2 | SAE conception d\'application',
    image: null,
    vignette: 'Java',
    contexte: "La SAE partait d'un squelette de jeu fourni par la formation, à faire évoluer proprement.",
    fait: [
      'TP de programmation objet : classes, constructeurs, héritage, encapsulation.',
      "Ajout de comportements et de types d'objets dans le jeu, puis personnalisation.",
    ],
    resultats: ['Une base solide en conception objet, que je réutilise en UML en BUT3'],
    outils: ['Java', 'POO'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT2/programmation-objet-java',
  },
  {
    id: 'collecte',
    titre: 'Collecte automatisée de données web',
    resume: 'Récupérer des données sur le web, les nettoyer et les rendre exploitables.',
    categorie: 'Data et BI',
    cadre: 'BUT2',
    image: null,
    vignette: 'Python',
    contexte: 'Une SAE de BUT2 sur la collecte de données depuis des pages et des sources web.',
    fait: [
      'Collecte automatique des données.',
      'Nettoyage et mise en forme pour l\'analyse.',
      'Un traitement en étapes, qu\'on peut relancer : collecter, nettoyer, enregistrer.',
    ],
    resultats: ['Une méthode que j\'utilise aujourd\'hui avec les API INSEE et SIRET'],
    outils: ['Python', 'Web scraping'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT2/collecte-donnees-web',
  },
  {
    id: 'genie',
    titre: 'UML et gestion de projet',
    resume: "Diagrammes UML d'un système bancaire et planification d'un projet avec la méthode PERT.",
    categorie: 'Web et logiciel',
    cadre: 'BUT3 | développement logiciel',
    image: null,
    vignette: 'UML et PERT',
    contexte: 'Deux exercices de la ressource Développement logiciel : modéliser avant de coder, et planifier avant de lancer un projet.',
    fait: [
      'Diagrammes de cas d\'utilisation, de déploiement et de classes pour une banque.',
      'Réseau PERT de neuf tâches : dates au plus tôt et au plus tard, marges, chemin critique.',
      'Diagramme de Gantt et courbe de charge.',
    ],
    resultats: ['Durée minimale de 16 jours, chemin critique C, D, E, I', 'Une surcharge du technicien repérée, jusqu\'à 250 %'],
    outils: ['UML', 'draw.io', 'PERT', 'Gantt'],
    lien: 'https://github.com/Mell-OBISSA/parcours-academique/tree/main/BUT-Sciences-des-Donnees/BUT3',
  },
]

export const competences = [
  { domaine: 'Données et BI', liste: ['Python', 'pandas', 'NumPy', 'R', 'SQL', 'PostgreSQL', 'MariaDB', 'MongoDB', 'Power BI', 'DAX', 'Apache Superset', 'Talend', 'QGIS'] },
  { domaine: 'Statistique et machine learning', liste: ['Régression', 'Classification', 'k plus proches voisins', 'Arbres de décision', 'LDA et QDA', 'Validation croisée', 'Séries chronologiques', 'scikit-learn'] },
  { domaine: 'Infrastructure et DevOps', liste: ['Docker Compose', 'Nginx', 'GitLab CI/CD', 'Linux', 'Administration de serveur', 'Git'] },
  { domaine: 'Développement', liste: ['Java', 'FastAPI', 'Flask', 'JavaScript', 'Chart.js', 'HTML et CSS', 'UML'] },
  { domaine: 'Cybersécurité', liste: ['Cryptographie', 'Sécurité web', 'Droits d\'accès par rôle', 'Durcissement', 'RGPD'] },
  { domaine: 'Bureautique', liste: ['Excel avancé', 'Power Query', 'Macros VBA', 'LaTeX'] },
]

export const formations = [
  {
    periode: '2024 à 2027',
    titre: 'BUT Sciences des Données',
    lieu: "IUT Clermont Auvergne | site d'Aurillac",
    detail: "Parcours Visualisation et Conception d'Outils Décisionnels, coloration cybersécurité. En 3e année, en alternance. DUT obtenu (120 crédits).",
  },
  {
    periode: '2020 à 2023',
    titre: 'Licence Banque, Finances et Assurances Digitales',
    lieu: 'École de Haute Technologie | Brazzaville',
    detail: 'Big Data et analyse de données financières, BI et reporting financier, stage et mémoire de fin d\'études. Semestres validés avec mention.',
  },
  {
    periode: '2020',
    titre: 'Baccalauréat scientifique',
    lieu: 'Lycée de la Réconciliation | Brazzaville',
    detail: '',
  },
]

export const engagements = [
  { titre: 'Délégué des apprentis', lieu: 'Parcours VCOD | IUT Clermont Auvergne', periode: 'Depuis décembre 2026', texte: "Je porte la voix des apprentis du parcours auprès de l'équipe pédagogique et de l'administration." },
  { titre: 'Étudiant élu au conseil de département', lieu: 'BUT Sciences des Données', periode: 'Depuis octobre 2025', texte: 'Je participe aux décisions pédagogiques et je fais remonter les besoins des étudiants. Réélu en BUT3.' },
  { titre: 'Étudiant repère', lieu: 'IUT Clermont Auvergne', periode: 'Depuis mai 2025', texte: "J'accompagne les étudiants internationaux du département dans leur arrivée et leurs démarches." },
  { titre: 'Chargé de communication du BDE', lieu: 'Bivouac des Données', periode: 'Depuis avril 2025', texte: 'Je gère les réseaux sociaux et la communication autour des événements du BDE.' },
  { titre: 'Membre de l\'AECF', lieu: 'Association des Étudiants Congolais de France', periode: 'Depuis février 2025', texte: 'Entraide et mise en réseau entre étudiants et jeunes diplômés congolais.' },
  { titre: 'Membre de France Alumni Congo', lieu: 'Réseau Campus France', periode: 'Depuis janvier 2026', texte: 'Accompagnement des étudiants qui préparent une mobilité vers la France.' },
]

export const badge = {
  titre: 'Open Badge « Ouverture Internationale », niveau 1',
  emetteur: 'Université Clermont Auvergne | décembre 2026',
  lien: 'https://moodle2026.uca.fr/badges/badge.php?hash=167ea8bef8e7dbf6c13307c6ba5ef8e97661ad45',
  image: '/img/badge-uca.png',
}

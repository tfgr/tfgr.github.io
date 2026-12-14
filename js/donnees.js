// Le contenu de la campagne. Ajouter une étape = ajouter une entrée à QUETES (et sa place sur la carte).

// Âge du jour, pour l’écriture cachée de la première quête.
const age = () => { const d = new Date(); return d.getFullYear() - 1989 - (d.getMonth() < 1 ? 1 : 0) }

export const NOM = 'Thomas Fougerousse'
export const INTRO = 'En explorant les terres du monde ludique, je veux acquérir les connaissances nécessaires pour y travailler !'
export const PIECES = 7 // pièces du bouton Recruter : une par quête accomplissable
export const ECRITURE_CACHEE = () => `✧ J’ai donc aujourd’hui ${age()} ans… et 34 victoires à Big Book of Madness ! ✧`

export const ATTRIBUTS = {
  dev: { nom: 'Développement', icone: '💻', depart: 2 },
  uiux: { nom: 'UI/UX', icone: '🎨', depart: 1 },
  vente: { nom: 'Vente et conseil', icone: '🤝', depart: 3 },
  anim: { nom: 'Animation', icone: '🎭', depart: 2 },
}
// depuis : nombre de quêtes accomplies à partir duquel l'élément est acquis.
export const COMPETENCES = [
  { icone: '🔥', nom: 'Motivation', depuis: 0 },
  { icone: '🔨', nom: 'Habile de ses mains', depuis: 0 },
  { icone: '📣', nom: 'Pédagogue', depuis: 0 },
  { icone: '🎲', nom: 'Lecteur de règles', depuis: 5 },
  { icone: '📍', nom: 'Rassembleur', depuis: 6 },
]
export const OBJETS = [
  { icone: '💻', nom: 'VS Code', depuis: 0, origine: 'Numérique et entreprendre' },
  { icone: '🎨', nom: 'Figma', depuis: 0, origine: 'Numérique et entreprendre' },
  { icone: '📊', nom: 'Google Suite', depuis: 0, origine: 'Numérique et entreprendre' },
  { icone: '🗂', nom: 'Notion', depuis: 0, origine: 'Numérique et entreprendre' },
  { icone: '🤖', nom: 'IA', depuis: 4, origine: 'L’ingé ludique' },
  { icone: '🐙', nom: 'GitHub', depuis: 5, origine: 'Haati' },
  { icone: '✏️', nom: 'Excalidraw', depuis: 6, origine: 'Ludolink' },
]
export const MONTURES = [
  { icone: '🚗', nom: 'Voiture', message: '« Vroum ! La voiture l’emmène aux salons et aux soirées jeux des alentours. »' },
  { icone: '🚲', nom: 'Vélo', message: '« Dring ! Le vélo, pour les petits trajets et les parties du soir. »' },
  { icone: '🦵', nom: 'Mes fidèles jambes', message: '« Ses fidèles jambes : elles l’ont mené partout, même là où rien ne roule. »' },
]

export const FAMILLES = [
  { id: 'batir', nom: 'Bâtir', x: 16.7,
    details: [['CAP Menuisier fabricant', 'CFA de Saint-Brévin-les-Pins · 2008'], ['Poseur d’aménagements', 'Entreprise familiale · 2008 – 2009'], ['CAP et Bac Pro aéronautique', 'AFPI Saint-Nazaire, en alternance · 2011, 2013'], ['Technicien aéronautique', 'Airbus, Saint-Nazaire · 2009 – 2017']],
    competences: ['Métiers du bâtiment', 'Dessin technique', 'CAO', 'Mécanique'],
    recompenses: '🔨 Habile de ses mains',
    narrateur: '« Fils d’artisan, il commença par explorer les rudiments du travail manuel. »' },
  { id: 'contact', nom: 'Contact et conseil', x: 50,
    details: [['BPJEPS Activités de la forme', 'Coach sportif · 2017 – 2018'], ['Concepteur-vendeur de cuisines', 'Schmidt · 2018 – 2019']],
    competences: ['Identifier les besoins', 'Gérer un projet, de la vente au SAV', 'Animer un groupe', 'Accompagner', 'Activité physique'],
    recompenses: '📣 Pédagogue · Animation +2 · Vente et conseil +2',
    narrateur: '« Égaré, notre aventurier a appris à écouter ! Animer, conseiller, comprendre les besoins des gens qui l’entourent. De nombreux projets se sont alors présentés à lui. »' },
  { id: 'numerique', nom: 'Numérique et entreprendre', x: 83.3,
    details: [['Formation développeur web', 'Kercode · 2020 – 2021'], ['Artisan, peinture et aménagement', '2022 – 2026']],
    competences: ['UI/UX', 'Bases du développement web', 'No-code', 'Création d’entreprise', 'Gestion de projet', 'Comptabilité'],
    recompenses: 'Développement +2 · UI/UX +1 · Vente et conseil +1 · 💻 VS Code · 🎨 Figma · 📊 Google Suite · 🗂 Notion',
    narrateur: '« Tom dompta ensuite le numérique, et vola de ses propres ailes, seul maître de son ouvrage. »' },
]

// Le rang de départ, puis celui que donne chaque quête (absent : le rang ne change pas).
export const RANG_DEPART = 'Joueur du dimanche'

// Le chemin, dans l'ordre. nuages : ceux que le jeton écarte en apparaissant. courbe : points où passe le tracé avant le jeton.
// gains : points d'attributs (le niveau et la pièce de puzzle sont donnés par toutes les quêtes).
export const QUETES = [
  { id: 'initiation', etiquette: 'Initiation', nom: 'Initiation : Big Book of Madness, 2022', x: 22.5, y: 9.4, decor: 'boite-magie',
    nuages: [1, 2, 5, 6, 8, 9, 12], gains: { vente: 1 }, rang: 'Joueur passionné',
    surtitre: 'INITIATION · 2022', titre: 'Une histoire de magie…', forme: 'recit',
    image: ['/images/quetes/big-book.webp', 'Cartes de Big Book of Madness sur la table'],
    texte: ['Janvier 2022 — L’air est froid, mais j’y suis habitué : enfant d’hiver, je suis né en 1989. Cet hiver-là, on m’offre Big Book of Madness, un jeu sur le thème de la sorcellerie, un peu par hasard…',
      'Je décortique les règles comme un mécanisme et je ressens un véritable plaisir à les expliquer à ma famille. Pas sans difficulté : nous jouions peu, jusqu’ici c’était Monopoly et Mille Bornes…',
      'Un nouveau monde s’ouvre à moi : je veux découvrir d’autres jeux, explorer le monde ludique !'],
    histoire: ['2022 · Initiation', 'Un jeu méconnu lui révéla un monde.'] },
  { id: 'pause', etiquette: 'Une pause ludique', nom: 'La Pause Ludique, association', x: 68.4, y: 9.9, decor: 'village', lieu: true,
    nuages: [2, 3, 4, 6, 7, 9, 10, 11], gains: { anim: 2 }, rang: 'Compagnon de table',
    surtitre: 'ASSOCIATION · MAUVES-SUR-LOIRE', titre: 'La Pause Ludique',
    personnages: [['marinelle', 'Marinelle aux Dragons', '« Tout le monde est le bienvenu pour une pause ludique ! »'], ['jeremy', 'Maître Jérémy des Écus', '« Ici, chaque partie est un trésor. »']],
    texte: ['J’ai rejoint une association où la camaraderie est de rigueur. C’est formidable, car nous passons de vrais bons moments autour du jeu. Ma motivation ludique en est renforcée !'],
    competences: ['Animation et explication de règles', 'Esprit d’équipe et camaraderie'],
    histoire: ['La Pause Ludique', 'Il trouva des compagnons de route…'] },
  { id: 'decapsuleur', etiquette: 'Ça décap !', nom: 'Le Décapsuleur, bar à jeux', x: 79.9, y: 26.3, decor: 'taverne', lieu: true,
    nuages: [10, 11, 13, 14, 17, 18, 20, 21], gains: { vente: 1, anim: 1 }, rang: 'Habitué des bars à jeux',
    surtitre: 'BAR À JEUX · THOUARÉ-SUR-LOIRE', titre: 'Le Décapsuleur',
    personnages: [['barbe-mousse', 'Alexandre Barbe-Mousse', '« Bienvenue à bord ! Des centaines de jeux dans nos cales, choisis ton cap. »'], ['perine', 'Dame Périne des Sept Capsules', '« Et si tu ne connais pas les règles, on te les explique avant que ta chope soit vide ! »']],
    texte: ['Habitués, familles, curieux : au bar à jeux, chaque table est différente. J’y apprends à écouter les envies, pour proposer le bon jeu au bon moment.'],
    competences: ['Conseiller un jeu', 'Accueillir tous les publics'],
    histoire: ['Le Décapsuleur', '… puis arpenta les bars à jeux.'] },
  { id: 'editeur', etiquette: 'L’ingé ludique', nom: 'Rencontre : l’éditeur de Game Park', x: 26.8, y: 28.2, decor: 'boutique', lieu: true, courbe: [[70.5, 33.5]],
    nuages: [12, 13, 15, 16, 19, 20], gains: { dev: 1 },
    surtitre: 'RENCONTRE · GAME PARK', titre: 'L’ingé ludique',
    personnages: [['maitre-engrenages', 'Maître des Engrenages', '« J’ai une mission pour toi : faire tourner ce jeu sur écran. Prends cet outil, il s’appelle l’IA. »']],
    texte: ['Game Park adapte les jeux de société en ligne. C’est là qu’on me confie ma première mission, et qu’on me montre comment travailler avec l’IA. J’en repars avec un défi à relever, et une envie : créer, moi aussi, quelque chose pour les joueurs.'],
    competences: ['Travailler avec l’IA'] },
  { id: 'haati', etiquette: 'Des maharajahs', nom: 'Haati, 2026', x: 18, y: 43.1, decor: 'engrenage-livre',
    nuages: [19, 20, 22, 23, 26, 27, 29, 30], gains: { uiux: 3, dev: 1 }, rang: 'Apprenti concepteur',
    surtitre: 'GAME PARK · 09/2026', titre: 'Haati', projet: '/projets/haati/',
    image: ['/images/etudes/haati-entete.webp', 'Haati, le duel des maharajas'],
    texte: ['Repenser l’interface et scripter un tutoriel afin d’accompagner les nouveaux joueurs dans l’apprentissage des règles.'],
    histoire: ['2026 · Haati', 'Un éditeur lui confia sa première mission.'] },
  { id: 'ludolink', etiquette: 'Un défi ambitieux', nom: 'Ludolink, 2026', x: 46.4, y: 54.6, decor: 'atelier',
    nuages: [26, 27, 30, 31, 33, 34, 35, 37, 38], gains: { dev: 2, uiux: 2, anim: 1 }, rang: 'Tisseur de lien ludique',
    surtitre: 'PROJET PERSONNEL · 09/2026', titre: 'Ludolink', projet: '/projets/ludolink/',
    image: ['/images/etudes/ludolink-entete.webp', 'Ludolink, la carte des lieux ludiques'],
    texte: ['Arrivé dans une nouvelle ville, j’ai eu du mal à trouver où jouer. Alors j’ai imaginé Ludolink : une appli web qui relie les joueurs aux lieux ludiques près de chez eux.'],
    histoire: ['2026 · Ludolink', 'Il se mit à tisser des liens entre joueurs.'] },
  { id: 'passionne', etiquette: 'Hors des sentiers', nom: 'Rencontre : le passionné d’Archi chouette', x: 82.9, y: 64, decor: 'foret-1', lieu: true, courbe: [[79, 52.4]],
    nuages: [31, 34, 35, 38, 39, 41, 42], gains: { vente: 1 },
    surtitre: 'RENCONTRE · NANTES', titre: 'Hors des sentiers',
    personnages: [['plume-de-nuit', 'Maître Plume-de-Nuit', '« Chaque boîte de mon échoppe a son histoire. Apprends à la raconter, et les joueurs repartiront heureux. »']],
    texte: ['Je pousse la porte d’Archi chouette, une boutique de jeux de société. Derrière le comptoir, un passionné qui connaît chaque boîte et prend le temps d’en parler. C’est ce métier-là que je veux voir de près.'],
    competences: ['Conseiller un jeu', 'Raconter un jeu'] },
]

// Après les quêtes : l'étape en cours (elle ne compte pas) et la fin du chemin.
export const EN_COURS = { id: 'archi', etiquette: 'Des jeux trop<br>chouette !', nom: 'Archi chouette, stage, décembre 2026, en cours', x: 53, y: 74.3, decor: 'boutique', enCours: true,
  surtitre: 'STAGE · DÉCEMBRE 2026 · EN COURS', titre: 'Archi chouette',
  texte: ['Du 1er au 19 décembre 2026, je suis en stage chez Archi chouette, une boutique de jeux de société à Nantes : accueil, conseil, vente et animation.'],
  histoire: ['2026 · Archi chouette · en cours', 'Aujourd’hui, il travaille dans une échoppe, sous l’aile d’un mentor fin connaisseur et passionné !'] }
export const FIN = { id: 'fin', nom: 'La suite de l’aventure', x: 21.6, y: 80.4 }

// Écritures que la lanterne révèle. depuis : nombre de quêtes accomplies à partir duquel la brume a quitté leur coin de carte.
export const INSCRIPTIONS = [
  { texte: '✧ Jeux préférés : plis, tuiles, ambiance', x: 30.4, y: 17.4, l: 27, depuis: 1 },
  { texte: '✧ Hobbies : les jeux ! Muscu, bricolage.', x: 50.3, y: 41.6, l: 40, depuis: 4 },
  { texte: '✧ J’ai fait un bref passage en coiffure… Pourquoi vous rigolez ?', x: 37.6, y: 62.2, l: 64, depuis: 6 },
]
export const DESSINS = [{ nom: 'tour-magie', x: 82.3, y: 42.2 }, { nom: 'panneau', x: 50.9, y: 20.9, taille: .7 }]

// Le carnet de voyage. depuis : nombre de quêtes accomplies qui révèle la carte.
export const PROJETS = [
  { nom: 'Haati', sous: 'Interface et tutoriel', type: 'UI/UX', image: '/images/etudes/haati-entete.webp', depuis: 5, page: '/projets/haati/' },
  { nom: 'Atelier d’interface', sous: 'Outil de maquette', type: 'Outil', image: '/images/portraits/robot.webp', depuis: 5, page: '/projets/atelier-interface/' },
  { nom: 'Ludolink', sous: 'Appli web · alpha', type: 'Web', image: '/images/etudes/ludolink-entete.webp', depuis: 6, page: '/projets/ludolink/' },
  { nom: 'Site CV', sous: 'CV-portfolio ludique', type: 'UI/UX', image: '/images/etudes/site-cv-carte.webp', depuis: 6, page: '/projets/site-cv/' },
]

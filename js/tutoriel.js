// Le tutoriel de départ, pas à pas. Tout est assombri sauf l'élément visé ; le narrateur l'explique.
// Il se joue en deux temps : le départ (T1 à T6), puis le lecteur est libre ; la récompense de la première quête ramène le
// narrateur (T7c à T8d : le noir, la lanterne, le niveau, le carnet, le puzzle).
//   noir         l'écran passe au noir, le narrateur est seul ; clair : l'écran reste normal, sans ombre ni élément en lumière
//   base         l'écran : 'vide' (la table seule), 'carte' (par défaut) ou 'fiche' ; quete : la fenêtre de la première quête
//   cible        l'élément en lumière (cibleGrand, texteGrand : sur grand écran)
//   suite        le pas suivant (null : le lecteur a la main), par la boussole ; toucher : en touchant l'élément en lumière
//   famille      le jeton de famille à toucher ; familles : celles déjà vues
//   ouvert       nombre de sections de la fiche déverrouillées
//   bascule      les boutons Fiche / Carte sont là ; cacher : un élément qui n'est pas encore apparu
//   notes        mots manuscrits : [élément, mot, classes, flèche après le mot]
export const PAS = {
  // Départ
  T1: { base: 'vide', sansHaut: true, pose: 'salut', suite: 'T1b', noteBouton: ['Pour continuer', 'dessus'],
    texte: '« Bienvenue, voyageur ! Pour avancer dans cette histoire, touchez la boussole. »' },
  T1b: { base: 'vide', cible: '.haut', boutonsSeuls: true, suite: 'T3',
    notes: [['.haut [data-action="accueil"]', 'Accueil', 'g'], ['.haut [data-action="recommencer"]', 'Recommencer', 'd'], ['.haut [data-action="reveler"]', 'Tout révéler', 'd bas']],
    texte: '« Vous pouvez retourner à l’accueil, réinitialiser le mode Campagne ou utiliser la clé pour tout révéler si vous êtes pressé ! »' },
  T3: { base: 'vide', pose: 'vous', suite: 'T2',
    texte: '« Laissez-moi vous conter l’histoire de Tom, un explorateur du monde ludique. »' },
  T2: { famille: 'batir', familles: [], suite: 'T2b',
    texte: '« Avant d’entreprendre cette aventure, Tom a exploré bien d’autres contrées ! Découvrez ses origines en touchant ces trois jetons. »' },
  T2b: { famille: 'contact', familles: ['batir'], pose: 'vous', suite: 'T2c',
    texte: '« Continuons avec le jeton suivant. »' },
  T2c: { famille: 'numerique', familles: ['batir', 'contact'], pose: 'vous', suite: 'T2d',
    texte: '« Et voici la dernière étape ! »' },
  T2d: { familles: ['batir', 'contact', 'numerique'], cible: '.zone-depart', pose: 'salut', suite: 'T4',
    texte: '« Maintenant que vous connaissez ses origines, vous allez pouvoir découvrir son aventure dans le monde ludique. »' },

  // Fiche
  T4: { base: 'fiche', ouvert: 0, suite: 'T4b',
    texte: '« Voilà le profil de notre aventurier ! Touchez le cadenas pour le découvrir. »' },
  T4b: { base: 'fiche', ouvert: 1, suite: 'T4c',
    texte: '« Son rang et son niveau : chaque quête le fera progresser. »' },
  T4c: { base: 'fiche', ouvert: 2, suite: 'T4d',
    texte: '« Voici ses attributs et les compétences acquises au fil de ses aventures. »' },
  T4d: { base: 'fiche', ouvert: 3, pose: 'pouces', suite: 'T6',
    notes: [['.groupe-fiche.cible', 'Ouvrez l’inventaire !', 'sur-sacoche']],
    texte: '« Enfin, voici ses outils et ses montures ! »' },

  // Carte
  // Carte : après ce mot, le lecteur est libre. Sa première quête s'ouvre sans narrateur.
  T6: { bascule: true, cible: '.bascule', pose: 'rire', suite: null,
    texte: '« Vous voilà fin prêt ! Bonne exploration ! »' },

  // Première quête : sa récompense fait revenir le narrateur, avec la lanterne.
  T7c: { quete: true, noir: true, suite: 'T7d',
    texte: '« Il fait bien noir ici ! »' },
  T7d: { quete: true, obscur: true, cible: '.lanterne-trouvee', toucher: true, suite: 'T7e',
    texte: '« Certains détails se cachent dans l’obscurité : il faut parfois oser s’y aventurer ! Prenez cette lanterne. »' },
  T7e: { quete: true, obscur: true, cible: '.haut .jeton', toucher: true, suite: 'T7f',
    notes: [['.haut .jeton', 'Touchez ici', 'd jeton-note']],
    texte: '« La lanterne vous suivra partout. Touchez-la pour passer de l’obscurité à la lumière. »' },
  T7f: { quete: true, cible: '.gains', toucher: true, suite: 'T8',
    texte: '« On y voit plus clair ! Il est temps de réclamer la récompense. »' },

  // Retour à la fiche
  T8: { base: 'fiche', bascule: true, gain: true, clair: true, cacher: '.recrue', suite: 'T5',
    texte: '« Tom a progressé ! »' },
  T5: { base: 'fiche', bascule: true, cible: '.recrue .livre', cacher: '.recruter', pose: 'vous', suite: 'T8b',
    texte: '« Son carnet de voyage garde le récit de ses projets : ouvrez-le quand vous voulez. »' },
  T8b: { base: 'fiche', bascule: true, cible: '.recruter', suite: 'T8c',
    texte: '« Vous avez débloqué le puzzle ! »' },
  T8c: { base: 'fiche', bascule: true, cible: '.recruter', suite: 'T8d',
    texte: '« Chaque quête vous fera gagner une pièce… »' },
  T8d: { base: 'fiche', bascule: true, cible: '.recruter', suite: null,
    texte: '« … et le puzzle, une fois reconstitué, révélera son secret ! »' },
}

// Recensement de 1851 de Grand-Fougeray (type 'recensement') ; les personnes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/ (vue NN = image-NN). Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
// Le numero « n » est celui du registre, deduit de la continuite des pages (les chiffres manuscrits sont souvent mal lisibles).
// Les noms de hameaux suivis de [?] sont lus dans la marge verticale du registre ; « Hameau non lu » regroupe ceux qui n'ont pas pu etre lus.
export default {
  slug: 'grand-fougeray-recensement-1851',
  type: 'recensement',
  ordre: 1.22,
  commune: 'Grand-Fougeray',
  annee: '1851',
  nbImages: 117,
  cote: '11 NUM 35124/4 (6 M 12404)',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_543203&idfic=702565&ref=543203&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray en 1851 : 3 420 habitants', en: 'Grand-Fougeray in 1851: 3,420 inhabitants' },
  resume: {
    fr: '3 420 habitants du recensement de 1851, rue par rue au bourg et hameau par hameau, avec les images du registre.',
    en: '3,420 inhabitants of the 1851 census, street by street in the village centre and hamlet by hamlet, with register images.',
  },
  seo: {
    titre: { fr: 'Recensement 1851 de Grand-Fougeray : 3 420 habitants | Nomina Memoria', en: 'Grand-Fougeray 1851 census: 3,420 people | Nomina Memoria' },
    description: {
      fr: 'Recensement de 1851 de Grand-Fougeray (Ille-et-Vilaine) : 3 420 habitants par rue et par hameau, avec les images du registre. Gratuit.',
      en: '1851 census of Grand-Fougeray, Brittany: 3,420 inhabitants by street and hamlet, with register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Ce dénombrement, « devant servir pour les années 1852-1856 », donne pour chaque personne le nom, le prénom, la profession ou le lien avec le chef de ménage, l’état civil (garçon, marié, veuf…) et l’âge.',
      en: 'This census, “to be used for the years 1852-1856”, gives for each person surname, first name, trade or relationship to the head of household, marital status (single, married, widowed…) and age.',
    },
    {
      fr: 'Les rues du bourg ouvrent la liste, puis viennent les hameaux de la campagne, dont le nom est écrit à la verticale dans la marge.',
      en: 'The streets of the village centre open the list, followed by the hamlets of the countryside, whose names are written vertically in the margin.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '3 420 personnes lues, numérotées de 1 à 3 510 dans le registre : 90 lignes manquent (voir les limites). 829 habitent le bourg, réparti en sept rues, et 2 591 la campagne.', en: '3,420 people read, numbered 1 to 3,510 in the register: 90 lines are missing (see the limits). 829 live in the village centre, split into seven streets, and 2,591 in the countryside.' },
        { fr: 'Les rues du bourg les plus peuplées : rue du Pont Saint-Pierre (199), rue de Saint-Roch (164), rue du Château (162).', en: 'The most populated streets of the village centre: rue du Pont Saint-Pierre (199), rue de Saint-Roch (164), rue du Château (162).' },
        { fr: 'Parmi les 2 620 âges lisibles : 906 enfants de moins de 15 ans, 258 personnes de 60 ans et plus, 7 de 80 ans et plus ; la doyenne ou le doyen a 86 ans.', en: 'Among the 2,620 readable ages: 906 children under 15, 258 people aged 60 or over, 7 aged 80 or over; the oldest is 86.' },
        { fr: 'Les noms les plus fréquents (lectures non relues) : Hamon (54), Ferré (48), Lépier (48), Marchand (46), Morel (45).', en: 'Most frequent surnames (readings not proofread): Hamon (54), Ferré (48), Lépier (48), Marchand (46), Morel (45).' },
        { fr: 'La terre domine : environ 544 laboureurs et 527 cultivatrices, 166 domestiques et 66 journaliers ou journalières ; au bourg, menuisiers, maréchaux, cordonniers, sabotiers, tailleurs et aubergistes.', en: 'Farming dominates: about 544 ploughmen and 527 women farmers, 166 servants and 66 day labourers; in the village centre, carpenters, farriers, shoemakers, clog-makers, tailors and innkeepers.' },
        { fr: 'État civil : 1 054 filles, 1 000 garçons, 561 hommes mariés et autant de femmes mariées, 143 veuves et 80 veufs.', en: 'Marital status: 1,054 girls, 1,000 boys, 561 married men and as many married women, 143 widows and 80 widowers.' },
      ],
    },
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Trois pages du registre manquent dans les images téléchargées : les lignes 661 à 690, 2041 à 2070 et 2941 à 2970, soit 90 personnes. Elles sont à retrouver aux Archives ; la vue 71 est un doublon de la vue 70.', en: 'Three register pages are missing from the downloaded images: lines 661-690, 2041-2070 and 2941-2970, i.e. 90 people. They remain to be found at the Archives; view 71 duplicates view 70.' },
        { fr: 'Le registre est lu page par page, jamais relu : 1 290 lignes portent au moins un doute (nom, prénom, profession ou âge, marqués par [?] ou « ? »). Un chiffre d’âge illisible est remplacé par « ? ».', en: 'The register is read page by page and has not been proofread: 1,290 lines carry at least one doubt (surname, first name, trade or age, marked [?] or “?”). An unreadable age digit is replaced by “?”.' },
        { fr: 'Les noms de hameaux sont écrits en marge, à la verticale, et tous suivis de [?] : ils restent à confirmer. 228 lignes sont classées sous « Hameau non lu », faute de lecture sûre.', en: 'Hamlet names are written vertically in the margin and all followed by [?]: they remain to be confirmed. 228 lines are filed under “Hameau non lu” (hamlet not read) for lack of a reliable reading.' },
        { fr: 'Le numéro de ménage est celui du registre (jusqu’à 822) et les professions sont recopiées telles qu’écrites, avec « id. » pour les répétitions. La dernière image téléchargée s’arrête à la ligne 3 510 : la récapitulation éventuelle n’a pas pu être contrôlée.', en: 'The household number is the register’s own (up to 822) and trades are copied as written, with “id.” for repetitions. The last downloaded image stops at line 3,510: any summary page could not be checked.' },
      ],
    },
  ],
};

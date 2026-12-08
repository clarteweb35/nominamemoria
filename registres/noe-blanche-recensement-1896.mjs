// Recensement de 1896 de Noe-Blanche (type 'recensement') ; les personnes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Menages reconstitues a partir de « chef de menage ».
export default {
  slug: 'noe-blanche-recensement-1896',
  type: 'recensement',
  ordre: 3.2,
  commune: 'La Noë-Blanche',
  annee: '1896',
  nbImages: 46,
  cote: '11 NUM 35202/13 (6 M 20213)',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_544472&idfic=705103&ref=544472&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'La Noë-Blanche en 1896 : tous les habitants', en: 'La Noë-Blanche in 1896: every inhabitant' },
  resume: {
    fr: 'Les 1 283 habitants du recensement de 1896, village par village et foyer par foyer.',
    en: 'The 1,283 inhabitants of the 1896 census, hamlet by hamlet and household by household.',
  },
  seo: {
    titre: { fr: 'Recensement 1896 de La Noë-Blanche : 1 283 habitants | Nomina Memoria', en: 'La Noë-Blanche 1896 census: 1,283 people | Nomina Memoria' },
    description: {
      fr: 'Recensement de 1896 de La Noë-Blanche (Ille-et-Vilaine) : 1 283 habitants par village et foyer, avec les images. Gratuit.',
      en: '1896 census of La Noë-Blanche, Brittany: 1,283 inhabitants by hamlet and household, with register images. Free.',
    },
  },
  intro: [
    {
      fr: 'La liste de 1896 donne, pour chaque foyer, le nom, le prénom, l’âge, le métier et le lien avec le chef de ménage.',
      en: 'The 1896 list gives, for each household, surname, first name, age, trade and relationship to the head of household.',
    },
    {
      fr: 'Les épouses y figurent le plus souvent sous leur nom de naissance.',
      en: 'Wives mostly appear under their maiden names.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 283 habitants, tous relevés, soit le total de la récapitulation. En 1856, la commune en comptait 806.', en: '1,283 inhabitants, all listed, matching the summary table. In 1856 there were 806.' },
        { fr: 'Sévignac (205 habitants) dépasse le bourg (196) ; viennent ensuite Créel (71), le Plessis (70) et la Canetais (68).', en: 'Sévignac (205 people) is larger than the village centre (196), followed by Créel (71), le Plessis (70) and la Canetais (68).' },
        { fr: '431 enfants de moins de 15 ans, 151 personnes de 60 ans et plus, 8 de 80 ans et plus. Le plus âgé a 87 ans.', en: '431 children under 15, 151 people aged 60 or over, 8 aged 80 or over. The oldest is 87.' },
        { fr: 'Les noms les plus fréquents : Boulier, Dubois et Migot (40 chacun), Briand (36), Langlais (35), Guiheux (30).', en: 'Most frequent surnames: Boulier, Dubois and Migot (40 each), Briand (36), Langlais (35), Guiheux (30).' },
        { fr: 'La terre domine : environ 345 cultivatrices et 329 laboureurs, auxquels s’ajoutent 83 domestiques.', en: 'Farming dominates: about 345 women farmers and 329 ploughmen, plus 83 servants.' },
      ],
    },
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Le total est vérifié, mais pas l’orthographe de chaque nom : la lecture n’est pas relue. Les crochets signalent un doute ou une mention déduite de la ligne précédente.', en: 'The total is checked, but not every spelling: the reading has not been proofread. Square brackets flag a doubt or an entry inferred from the line above.' },
        { fr: 'Les ménages sont reconstitués à partir de la mention « chef de ménage » : 311, pour 312 déclarés.', en: 'Households are rebuilt from the “head of household” entry: 311, against 312 declared.' },
      ],
    },
  ],
};

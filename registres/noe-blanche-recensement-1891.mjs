// Recensement de 1891 de Noe-Blanche (type 'recensement') ; les personnes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
// Les noms de hameaux suivis de [?] sont lus dans la marge verticale du registre et rapproches de la page de recapitulation.
export default {
  slug: 'noe-blanche-recensement-1891',
  type: 'recensement',
  ordre: 3.15,
  commune: 'La Noë-Blanche',
  annee: '1891',
  nbImages: 45,
  cote: '11 NUM 35202/12 (6 M 20212)',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_544471&idfic=705101&ref=544471&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'La Noë-Blanche en 1891 : tous les habitants', en: 'La Noë-Blanche in 1891: every inhabitant' },
  resume: {
    fr: 'Les 1 261 habitants du recensement de 1891, hameau par hameau et foyer par foyer.',
    en: 'The 1,261 inhabitants of the 1891 census, hamlet by hamlet and household by household.',
  },
  seo: {
    titre: { fr: 'Recensement 1891 de La Noë-Blanche : 1 261 habitants | Nomina Memoria', en: 'La Noë-Blanche 1891 census: 1,261 people | Nomina Memoria' },
    description: {
      fr: 'Recensement de 1891 de La Noë-Blanche (Ille-et-Vilaine) : 1 261 habitants par hameau et foyer, avec les images. Gratuit.',
      en: '1891 census of La Noë-Blanche, Brittany: 1,261 inhabitants by hamlet and household, with register images. Free.',
    },
  },
  intro: [
    {
      fr: 'La liste de 1891 donne, pour chaque foyer, le nom, le prénom, l’âge, le métier et le lien avec le chef de ménage.',
      en: 'The 1891 list gives, for each household, surname, first name, age, trade and relationship to the head of household.',
    },
    {
      fr: 'Les épouses y figurent le plus souvent sous leur nom de naissance. Le recteur et son vicaire ouvrent la liste au bourg.',
      en: 'Wives mostly appear under their maiden names. The parish priest and his curate open the list in the village centre.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 261 habitants, tous relevés, soit le total de la récapitulation de la dernière page : 225 au bourg et 1 036 dans les hameaux. En 1896, la commune en comptait 1 283.', en: '1,261 inhabitants, all listed, matching the summary on the last page: 225 in the village centre and 1,036 in the hamlets. In 1896 there were 1,283.' },
        { fr: 'Sévrignac (180 habitants) est le plus gros hameau, suivi de Tréhel (70), du Plessis (67) et de la Cannetais (61).', en: 'Sévrignac (180 people) is the largest hamlet, followed by Tréhel (70), le Plessis (67) and la Cannetais (61).' },
        { fr: '431 enfants de moins de 15 ans, 141 personnes de 60 ans et plus, 6 de 80 ans et plus. Les plus âgées ont 84 ans.', en: '431 children under 15, 141 people aged 60 or over, 6 aged 80 or over. The oldest are 84.' },
        { fr: 'Les noms les plus fréquents : Briand (44), Dubois (41), Boulier (38), Migot (34), Roux (28).', en: 'Most frequent surnames: Briand (44), Dubois (41), Boulier (38), Migot (34), Roux (28).' },
        { fr: 'La terre domine : 282 cultivatrices et 269 laboureurs, auxquels s’ajoutent 68 domestiques et 20 journaliers.', en: 'Farming dominates: 282 women farmers and 269 ploughmen, plus 68 servants and 20 day labourers.' },
      ],
    },
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Le total, le nombre d’habitants du bourg et celui de Sévrignac sont vérifiés sur la récapitulation, mais pas l’orthographe de chaque nom : la lecture n’est pas relue. Les crochets signalent un doute (53 lignes).', en: 'The total, the village-centre count and the Sévrignac count are checked against the summary, but not every spelling: the reading has not been proofread. Square brackets flag a doubt (53 lines).' },
        { fr: 'Les noms de hameaux suivis de [?] sont écrits en marge, à la verticale : ils sont rapprochés de la liste de la récapitulation, mais certains restent à confirmer.', en: 'Hamlet names followed by [?] are written vertically in the margin: they are matched with the summary list, but some remain to be confirmed.' },
        { fr: 'Les ménages sont reconstitués à partir de la mention « chef de ménage » : 299, comme dans la récapitulation.', en: 'Households are rebuilt from the “head of household” entry: 299, as in the summary.' },
      ],
    },
  ],
};

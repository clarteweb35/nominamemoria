// Recensement de 1856 de Noe-Blanche (type 'recensement') ; les personnes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Deux pages manquent (images 11 et 24 = doublons).
export default {
  slug: 'noe-blanche-recensement-1856',
  type: 'recensement',
  ordre: 3.1,
  commune: 'La Noë-Blanche',
  annee: '1856',
  nbImages: 30,
  cote: '11 NUM 35202/5 (6 M 20205)',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_544465&idfic=705089&ref=544465&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'La Noë-Blanche en 1856 : les habitants', en: 'La Noë-Blanche in 1856: the inhabitants' },
  resume: {
    fr: '746 habitants du recensement de 1856, village par village et foyer par foyer.',
    en: '746 inhabitants from the 1856 census, hamlet by hamlet and household by household.',
  },
  seo: {
    titre: { fr: 'Recensement 1856 de La Noë-Blanche : 746 habitants | Nomina Memoria', en: 'La Noë-Blanche 1856 census: 746 people | Nomina Memoria' },
    description: {
      fr: 'Recensement de 1856 de La Noë-Blanche (Ille-et-Vilaine) : 746 habitants par village et foyer, avec les images. Gratuit.',
      en: '1856 census of La Noë-Blanche, Brittany: 746 inhabitants by hamlet and household, with register images. Free.',
    },
  },
  intro: [
    {
      fr: 'La liste de 1856 donne, pour chaque foyer, le nom, le prénom, l’âge, le métier et le lien avec le chef de ménage.',
      en: 'The 1856 list gives, for each household, surname, first name, age, trade and relationship to the head of household.',
    },
    {
      fr: 'Les épouses y sont inscrites sous leur nom de naissance.',
      en: 'Wives are listed under their maiden names.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: 'La récapitulation du registre annonce 806 habitants ; 746 sont relevés ici, répartis en 188 foyers.', en: 'The register’s summary gives 806 inhabitants; 746 are listed here, in 188 households.' },
        { fr: 'Sévignac est le village le plus peuplé (124 personnes relevées), devant le bourg (54), le Peul (53) et Créel (50).', en: 'Sévignac is the largest hamlet (124 people listed), ahead of the village centre (54), le Peul (53) and Créel (50).' },
        { fr: 'Parmi les âges lus, 257 personnes ont moins de 15 ans et 61 ont 60 ans ou plus. Le plus âgé a 76 ans.', en: 'Among the ages read, 257 people are under 15 and 61 are 60 or over. The oldest is 76.' },
        { fr: 'Les noms les plus fréquents : Migot (28), Herrouin (25), Langlais et Guiheux (22), Lemaux et Gicquel (20).', en: 'Most frequent surnames: Migot (28), Herrouin (25), Langlais and Guiheux (22), Lemaux and Gicquel (20).' },
      ],
    },
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Il manque deux pages, soit 60 personnes : les images 11 et 24 répètent la page précédente. Une absence dans cette liste ne prouve donc rien.', en: 'Two pages, 60 people, are missing: images 11 and 24 repeat the previous page. A name absent from this list therefore proves nothing.' },
        { fr: 'La lecture n’est pas relue. Plusieurs noms de villages et de familles restent incertains ; un point d’interrogation entre crochets signale un doute.', en: 'The reading has not been proofread. Several hamlet and family names remain uncertain; a question mark in square brackets flags a doubt.' },
      ],
    },
  ],
};

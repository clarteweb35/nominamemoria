// Releve de la table decennale 1873-1882 de Grand-Fougeray (type 'deces') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-deces-1873-1882',
  type: 'deces',
  ordre: 1.2,
  commune: 'Grand-Fougeray',
  annee: '1873-1882',
  nbImages: 27,
  premiereVue: 55,
  cote: '10 NUM 35124/658',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366500&idfic=458331&ref=366500&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les décès de 1873 à 1882', en: 'Grand-Fougeray: deaths from 1873 to 1882' },
  resume: { fr: '1 321 décès relevés dans la table décennale, avec les noms, les dates et les images.', en: '1,321 deaths listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Décès 1873-1882 à Grand-Fougeray : 1 321 noms | Nomina Memoria', en: 'Grand-Fougeray deaths 1873-1882: 1,321 names | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1873-1882 : 1 321 noms, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1873-1882: 1,321 names, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Les décès de 1873 à 1882 dans la table décennale de Fougeray, lettre par lettre : 1 321 personnes, du nouveau-né sans prénom au vieillard.', en: 'The deaths of 1873 to 1882 in the ten-year index of Fougeray, letter by letter: 1,321 people, from the unnamed newborn to the very old.' },
    { fr: 'La table ne donne ni l’âge, ni les parents, ni la cause. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.', en: 'The index gives neither age, parents nor cause. It gives the exact date: with it you can open that year’s register and find the full record.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 321 décès en dix ans, soit environ 132 par an. Par année : 204 en 1873, 108 en 1874, 165 en 1875, 119 en 1876, 114 en 1877, 149 en 1878, 140 en 1879, 144 en 1880, 80 en 1881, 98 en 1882.', en: '1,321 deaths in ten years, about 132 a year. By year: 204 in 1873, 108 in 1874, 165 in 1875, 119 in 1876, 114 in 1877, 149 in 1878, 140 in 1879, 144 in 1880, 80 in 1881, 98 in 1882.' },
        { fr: 'L’année la plus calme est 1881 (80), la plus chargée 1873 (204).', en: 'The quietest year was 1881 (80), the busiest 1873 (204).' },
        { fr: 'Les mois les plus chargés : septembre (138), janvier (126), décembre (121) ; les plus calmes : juillet (89), novembre (90). La répartition par mois reste indicative : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement.', en: 'Busiest months: September (138), January (126), December (121); quietest: July (89), November (90). The monthly split is only indicative: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Naissances et décès', en: 'Births and deaths' },
      points: [
        { fr: 'La même table compte <a href="../grand-fougeray-naissances-1873-1882/">1 742 naissances</a> pour 1 321 décès : un excédent de 421 en dix ans.', en: 'The same index has <a href="../grand-fougeray-naissances-1873-1882/">1,742 births</a> for 1,321 deaths: a surplus of 421 over ten years.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '483 noms de famille (les orthographes différentes sont comptées à part), dont 249 ne paraissent qu’une fois.', en: '483 surnames (different spellings are counted separately), 249 of them appearing only once.' },
        { fr: 'Les plus fréquents : Hamon (30), Guérin (21), Letort (19), Ferré (18), Guibert (17), Gicquel (15).', en: 'Most frequent: Hamon (30), Guérin (21), Letort (19), Ferré (18), Guibert (17), Gicquel (15).' },
        { fr: 'Premiers prénoms les plus portés : Marie (118), Jean (112), Pierre (103), François (101), An. (96).', en: 'Most common first names: Marie (118), Jean (112), Pierre (103), François (101), An. (96).' },
        { fr: '96 décès sont inscrits « Anonyme » (ou « An. ») : le plus souvent des enfants morts avant d’avoir reçu un prénom.', en: '96 deaths are entered as “Anonyme” (or “An.”): most likely children who died before being given a first name.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Les mois « 7bre » (septembre) et « Xbre » (décembre) se ressemblent à la main : ils n’ont pas été contrôlés une seconde fois sur les images pour cette table, pas plus que « 8bre » et « 9bre ». Seul un sondage a été fait sur les images (12 lignes en septembre et décembre) : il n’a trouvé aucune confusion entre « 7bre » et « Xbre » (écrit « Hbre » dans cette table), mais il n’est pas exhaustif. Méfiance sur septembre, octobre, novembre et décembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. The months “7bre” (September) and “Xbre” (December) look alike in handwriting: for this index they were not checked a second time against the images, nor were “8bre” and “9bre”. Only a spot check was made against the images (12 lines in September and December): it found no confusion between “7bre” and “Xbre” (written “Hbre” in this index), but it is not exhaustive. Be wary of September, October, November and December.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Pour 1873-1882, le greffier a classé les lignes par année puis à peu près par ordre alphabétique : l’ordre des mois n’aide donc pas à contrôler une lecture.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. For 1873-1882 the clerk grouped the lines by year and then roughly alphabetically: the order of the months therefore does not help to check a reading.' },
        { fr: '6 ligne(s) portent une note (lecture douteuse, date hors ordre, ligne annulée ou surchargée) ; elles sont signalées dans la colonne des notes.', en: '6 line(s) carry a note (doubtful reading, date out of order, cancelled or overwritten line); they are flagged in the notes column.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque défunt, la date permet de retrouver l’acte de décès : âge, profession, conjoint, parents. Un même nom ne prouve pas une parenté.', en: 'For each person, the date leads to the death record: age, trade, spouse, parents. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1873-1882/">les naissances</a> et <a href="../grand-fougeray-mariages-table-1873-1882/">les mariages</a> de la même table, puis <a href="../grand-fougeray-deces/">les décès de 1863-1872</a>.', en: 'See also <a href="../grand-fougeray-naissances-1873-1882/">the births</a> and <a href="../grand-fougeray-mariages-table-1873-1882/">the marriages</a> of the same index, then <a href="../grand-fougeray-deces/">the deaths of 1863-1872</a>.' },
      ],
    },
  ],
};

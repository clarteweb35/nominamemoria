// Releve de la table decennale 1853-1863 de Grand-Fougeray (type 'deces') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 07/12/2026.
export default {
  slug: 'grand-fougeray-deces-1853-1863',
  type: 'deces',
  ordre: 1.4,
  commune: 'Grand-Fougeray',
  annee: '1853-1863',
  nbImages: 28,
  premiereVue: 52,
  cote: '10 NUM 35124/656',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366498&idfic=458329&ref=366498&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les décès de 1853 à 1863', en: 'Grand-Fougeray: deaths from 1853 to 1863' },
  resume: {
    fr: '1 287 décès relevés dans la table décennale, avec les noms, les dates et les images.',
    en: '1,287 deaths listed in the ten-year index, with names, dates and images.',
  },
  seo: {
    titre: { fr: 'Décès 1853-1863 à Grand-Fougeray : 1 287 noms | Nomina Memoria', en: 'Grand-Fougeray deaths 1853-1863: 1,287 names | Nomina Memoria' },
    description: {
      fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1853-1863 : 1 287 noms, dates et images. Gratuit.',
      en: 'Ten-year index of Grand-Fougeray, Brittany, 1853-1863: 1,287 names, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Les décès de 1853 à 1863 dans la table décennale de Fougeray, lettre par lettre : 1 287 personnes, du nouveau-né sans prénom au vieillard.',
      en: 'The deaths of 1853 to 1863 in the ten-year index of Fougeray, letter by letter: 1,287 people, from the unnamed newborn to the very old.',
    },
    {
      fr: 'La table ne donne ni l’âge, ni les parents, ni la cause. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.',
      en: 'The index gives neither age, parents nor cause. It gives the exact date: with it you can open that year’s register and find the full record.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 287 décès en dix ans, soit environ 129 par an. Par année : 163 en 1853, 127 en 1854, 134 en 1855, 126 en 1856, 160 en 1857, 109 en 1858, 137 en 1859, 86 en 1860, 124 en 1861, 121 en 1862.', en: '1,287 deaths in ten years, about 129 a year. By year: 163 in 1853, 127 in 1854, 134 in 1855, 126 in 1856, 160 in 1857, 109 in 1858, 137 in 1859, 86 in 1860, 124 in 1861, 121 in 1862.' },
        { fr: 'L’année la plus calme est 1860 (86), la plus chargée 1853 (163).', en: 'The quietest year was 1860 (86), the busiest 1853 (163).' },
        { fr: 'Les mois les plus chargés : janvier (147), décembre (137), novembre (137) ; les plus calmes : juin (61), juillet (77). Attention : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement, la répartition par mois est donc indicative.', en: 'Busiest months: January (147), December (137), November (137); quietest: June (61), July (77). Caution: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read, so the monthly split is only indicative.' },
        { fr: 'Le jour le plus chargé : 22 avril 1853 (6 décès).', en: 'The busiest day: 22 April 1853 (6 deaths).' },
      ],
    },
    {
      titre: { fr: 'Naissances et décès', en: 'Births and deaths' },
      points: [
        { fr: 'Fougeray compte <a href="../grand-fougeray-naissances-1853-1863/">1 636 naissances</a> pour 1 287 décès : un excédent de 349 en dix ans.', en: 'Fougeray had <a href="../grand-fougeray-naissances-1853-1863/">1,636 births</a> for 1,287 deaths: a surplus of 349 over ten years.' },
        { fr: 'Année par année (naissances / décès) : 1853 176/163, 1854 162/127, 1855 162/134, 1856 171/126, 1857 145/160, 1858 148/109, 1859 169/137, 1860 179/86, 1861 157/124, 1862 167/121.', en: 'Year by year (births / deaths): 1853 176/163, 1854 162/127, 1855 162/134, 1856 171/126, 1857 145/160, 1858 148/109, 1859 169/137, 1860 179/86, 1861 157/124, 1862 167/121.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '446 noms de famille. Les plus fréquents : Hamon (30), Lefeuvre (19), Hoquet (18), Ribot (18), Cornu (17), Guérin (17).', en: '446 surnames. Most frequent: Hamon (30), Lefeuvre (19), Hoquet (18), Ribot (18), Cornu (17), Guérin (17).' },
        { fr: 'Prénoms les plus portés (hors enfants sans prénom) : Jean (128), Marie (106), Pierre (104), François (95), Julien (86).', en: 'Most common first names (leaving out children without one): Jean (128), Marie (106), Pierre (104), François (95), Julien (86).' },
        { fr: '28 décès sont inscrits « Anonyme » : des enfants morts avant d’avoir reçu un prénom, le plus souvent.', en: '28 deaths are entered as “Anonyme”: most likely children who died before being given a first name.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes, toutes relevées. Les mois « 7bre », « 8bre », « 9bre » et « Xbre » n’ont pas été contrôlés une seconde fois : méfiance sur septembre, octobre et novembre. Seul un contrôle ciblé a été fait sur les images (lignes dont la date semblait déplacée) : il n’a trouvé aucune confusion entre « 7bre » et « Xbre », mais il n’est pas exhaustif.', en: 'No second person has proofread this reading. Each page generally holds 48 lines, all listed. The months “7bre”, “8bre”, “9bre” and “Xbre” were not checked a second time: be wary of September, October and November. Only a targeted check was made against the images (lines whose date looked out of place): it found no confusion between “7bre” and “Xbre”, but it is not exhaustive.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Beaucoup de « 5 » et de « 7 » se ressemblent à la main : une année qui paraît lue « 1873 » est placée en 1853 d’après l’ordre de la table, et la note de la ligne le dit.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Many handwritten “5”s and “7”s look alike: a year that seems to read “1873” is placed in 1853 from the order of the index, and the line’s note says so.' },
        { fr: 'Un point d’interrogation entre crochets signale un nom ou une date douteuse. Les dates impossibles (29 février 1859, 31 avril) sont ramenées au dernier jour du mois et signalées.', en: 'A question mark in square brackets flags a doubtful name or date. Impossible dates (29 February 1859, 31 April) are moved to the last day of the month and flagged.' },
        { fr: 'Quelques lignes sont répétées dans la table (un bloc de trois noms est copié deux fois en vue 76) ou portent une année douteuse ; elles sont signalées dans la colonne des notes. Les décès de 1863 qui apparaissent en fin de lettre sont à vérifier.', en: 'A few lines are repeated in the index (a block of three names is copied twice on page 76) or carry a doubtful year; they are flagged in the notes column. Deaths of 1863 that appear at the end of a letter need checking.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque défunt, la date permet de retrouver l’acte de décès : âge, profession, conjoint, parents. Un même nom ne prouve pas une parenté.', en: 'For each person, the date leads to the death record: age, trade, spouse, parents. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1853-1863/">les naissances</a> et <a href="../grand-fougeray-mariages-table-1853-1863/">les mariages</a> de la même table, puis <a href="../grand-fougeray-deces/">les décès de 1863-1872</a>.', en: 'See also <a href="../grand-fougeray-naissances-1853-1863/">the births</a> and <a href="../grand-fougeray-mariages-table-1853-1863/">the marriages</a> of the same index, then <a href="../grand-fougeray-deces/">the deaths of 1863-1872</a>.' },
      ],
    },
  ],
};

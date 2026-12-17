// Releve de la table decennale 1853-1863 de Grand-Fougeray (type 'naissances') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 07/12/2026.
export default {
  slug: 'grand-fougeray-naissances-1853-1863',
  type: 'naissances',
  ordre: 1.2,
  commune: 'Grand-Fougeray',
  annee: '1853-1863',
  nbImages: 35,
  cote: '10 NUM 35124/656',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366498&idfic=458329&ref=366498&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les naissances de 1853 à 1863', en: 'Grand-Fougeray: births from 1853 to 1863' },
  resume: {
    fr: '1 636 naissances relevés dans la table décennale, avec les noms, les dates et les images.',
    en: '1,636 births listed in the ten-year index, with names, dates and images.',
  },
  seo: {
    titre: { fr: 'Naissances 1853-1863 à Grand-Fougeray : 1 636 noms | Nomina Memoria', en: 'Grand-Fougeray births 1853-1863: 1,636 names | Nomina Memoria' },
    description: {
      fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1853-1863 : 1 636 noms, dates et images. Gratuit.',
      en: 'Ten-year index of Grand-Fougeray, Brittany, 1853-1863: 1,636 names, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Tous les dix ans, la mairie dressait la table de ses actes. Celle de Fougeray pour 1853-1863 donne, lettre par lettre, chaque enfant déclaré : 1 636 naissances en dix ans.',
      en: 'Every ten years the town hall drew up an index of its records. The one for Fougeray, 1853-1863, lists every registered child, letter by letter: 1,636 births in ten years.',
    },
    {
      fr: 'La table ne nomme pas les parents. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.',
      en: 'The index does not name the parents. It gives the exact date: with it you can open that year’s register and find the full record.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 636 naissances en dix ans, soit environ 164 par an. Par année : 176 en 1853, 162 en 1854, 162 en 1855, 171 en 1856, 145 en 1857, 148 en 1858, 169 en 1859, 179 en 1860, 157 en 1861, 167 en 1862.', en: '1,636 births in ten years, about 164 a year. By year: 176 in 1853, 162 in 1854, 162 in 1855, 171 in 1856, 145 in 1857, 148 in 1858, 169 in 1859, 179 in 1860, 157 in 1861, 167 in 1862.' },
        { fr: 'L’année la plus calme est 1857 (145), la plus chargée 1860 (179).', en: 'The quietest year was 1857 (145), the busiest 1860 (179).' },
        { fr: 'Les mois les plus chargés : mars (172), avril (152), novembre (149) ; les plus calmes : juillet (120), juin (121). Attention : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement, la répartition par mois est donc indicative.', en: 'Busiest months: March (172), April (152), November (149); quietest: July (120), June (121). Caution: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read, so the monthly split is only indicative.' },
        { fr: 'Le jour le plus chargé : 2 septembre 1853 (5 naissances).', en: 'The busiest day: 2 September 1853 (5 births).' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '383 noms de famille (les orthographes différentes sont comptées à part), dont 132 ne paraissent qu’une fois.', en: '383 surnames (different spellings are counted separately), 132 of them appearing only once.' },
        { fr: 'Les plus fréquents : Hamon (35), Daniel (27), Guibert (27), Lefeuvre (26), Moinaud (25), Ferré (21).', en: 'Most frequent: Hamon (35), Daniel (27), Guibert (27), Lefeuvre (26), Moinaud (25), Ferré (21).' },
        { fr: '« Marie » est très courant : 394 enfants sur 1 636 (24 %) la portent parmi leurs prénoms, garçons compris (Pierre Marie, Jean Marie). Cette table donne souvent un seul prénom.', en: '“Marie” is very common: 394 children out of 1,636 (24%) carry it among their first names, boys included (Pierre Marie, Jean Marie). This index often gives a single first name.' },
        { fr: 'Premiers prénoms les plus portés : Marie (174), Pierre (166), Jean (158), Anne (158), François (135).', en: 'Most common first names: Marie (174), Pierre (166), Jean (158), Anne (158), François (135).' },
        { fr: 'Aucun enfant n’est inscrit sans prénom.', en: 'No child is entered without a first name.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes, toutes relevées. Les mois « 7bre », « 8bre », « 9bre » et « Xbre » n’ont pas été contrôlés une seconde fois : méfiance sur septembre, octobre et novembre. Seul un contrôle ciblé a été fait sur les images (lignes dont la date semblait déplacée) : il n’a trouvé aucune confusion entre « 7bre » et « Xbre », mais il n’est pas exhaustif.', en: 'No second person has proofread this reading. Each page generally holds 48 lines, all listed. The months “7bre”, “8bre”, “9bre” and “Xbre” were not checked a second time: be wary of September, October and November. Only a targeted check was made against the images (lines whose date looked out of place): it found no confusion between “7bre” and “Xbre”, but it is not exhaustive.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Beaucoup de « 5 » et de « 7 » se ressemblent à la main : une année qui paraît lue « 1873 » est placée en 1853 d’après l’ordre de la table, et la note de la ligne le dit.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Many handwritten “5”s and “7”s look alike: a year that seems to read “1873” is placed in 1853 from the order of the index, and the line’s note says so.' },
        { fr: 'Un point d’interrogation entre crochets signale un nom ou une date douteuse. Les dates impossibles (29 février 1859, 31 avril) sont ramenées au dernier jour du mois et signalées.', en: 'A question mark in square brackets flags a doubtful name or date. Impossible dates (29 February 1859, 31 April) are moved to the last day of the month and flagged.' },
        { fr: 'Deux lignes de la vue 2 sont écartées : un second « Amossé Louis » à date illisible et une date (29 mars 1853) sans nom lisible. Plusieurs lignes semblent répétées dans la table : elles sont gardées et signalées dans la colonne des notes.', en: 'Two lines of page 2 are left out: a second “Amossé Louis” with an illegible date and a date (29 March 1853) with no legible name. Several lines seem repeated in the index: they are kept and flagged in the notes column.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque enfant, la date permet de retrouver l’acte de naissance, avec les parents, leur âge, leur métier et le village. Un même nom ne prouve pas une parenté.', en: 'For each child, the date leads to the birth record, with the parents, their age, trade and village. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-mariages-table-1853-1863/">les mariages</a> et <a href="../grand-fougeray-deces-1853-1863/">les décès</a> de la même table, puis <a href="../grand-fougeray-naissances/">les naissances de 1863-1872</a>.', en: 'See also <a href="../grand-fougeray-mariages-table-1853-1863/">the marriages</a> and <a href="../grand-fougeray-deces-1853-1863/">the deaths</a> of the same index, then <a href="../grand-fougeray-naissances/">the births of 1863-1872</a>.' },
      ],
    },
  ],
};

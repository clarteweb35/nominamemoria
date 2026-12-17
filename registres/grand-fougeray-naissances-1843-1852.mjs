// Releve de la table decennale 1843-1852 de Grand-Fougeray (type 'naissances') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-naissances-1843-1852',
  type: 'naissances',
  ordre: 1.15,
  commune: 'Grand-Fougeray',
  annee: '1843-1852',
  nbImages: 37,
  cote: '10 NUM 35124/655',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366497&idfic=458328&ref=366497&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les naissances de 1843 à 1852', en: 'Grand-Fougeray: births from 1843 to 1852' },
  resume: { fr: '1 703 naissances relevés dans la table décennale, avec les noms, les dates et les images.', en: '1,703 births listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Naissances 1843-1852 à Grand-Fougeray : 1 703 noms | Nomina Memoria', en: 'Grand-Fougeray births 1843-1852: 1,703 names | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1843-1852 : 1 703 noms, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1843-1852: 1,703 names, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Tous les dix ans, la mairie dressait la table de ses actes. Celle de Fougeray pour 1843-1852 donne, lettre par lettre, chaque enfant déclaré : 1 703 naissances relevées.', en: 'Every ten years the town hall drew up an index of its records. The one for Fougeray, 1843-1852, lists every registered child, letter by letter: 1,703 births listed here.' },
    { fr: 'La table ne nomme pas les parents. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.', en: 'The index does not name the parents. It gives the exact date: with it you can open that year’s register and find the full record.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 703 naissances en dix ans, soit environ 170 par an. Par année : 175 en 1843, 145 en 1844, 197 en 1845, 176 en 1846, 164 en 1847, 164 en 1848, 153 en 1849, 198 en 1850, 169 en 1851, 162 en 1852.', en: '1,703 births in ten years, about 170 a year. By year: 175 in 1843, 145 in 1844, 197 in 1845, 176 in 1846, 164 in 1847, 164 in 1848, 153 in 1849, 198 in 1850, 169 in 1851, 162 in 1852.' },
        { fr: 'L’année la plus calme est 1844 (145), la plus chargée 1850 (198).', en: 'The quietest year was 1844 (145), the busiest 1850 (198).' },
        { fr: 'Les mois les plus chargés : avril (170), février (169), mars (158) ; les plus calmes : septembre (105), juin (109). La répartition par mois reste indicative : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement.', en: 'Busiest months: April (170), February (169), March (158); quietest: September (105), June (109). The monthly split is only indicative: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '405 noms de famille (les orthographes différentes sont comptées à part), dont 147 ne paraissent qu’une fois.', en: '405 surnames (different spellings are counted separately), 147 of them appearing only once.' },
        { fr: 'Les plus fréquents : Hamon (57), Aubry (27), Lefeuvre (26), Guérin (24), Guiheux (22), Guibert (21).', en: 'Most frequent: Hamon (57), Aubry (27), Lefeuvre (26), Guérin (24), Guiheux (22), Guibert (21).' },
        { fr: '541 enfants sur 1 703 (32 %) portent « Marie » parmi leurs prénoms, garçons compris.', en: '541 children out of 1,703 (32%) carry “Marie” among their first names, boys included.' },
        { fr: 'Premiers prénoms les plus portés : Jean (175), Marie (154), Pierre (153), Anne (147), François (142).', en: 'Most common first names: Jean (175), Marie (154), Pierre (153), Anne (147), François (142).' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Les mois « 7bre » (septembre) et « Xbre » (décembre) se ressemblent à la main : ils n’ont pas été contrôlés une seconde fois sur les images pour cette table, pas plus que « 8bre » et « 9bre ». Seul un contrôle ciblé a été fait sur les images (lignes dont la date semblait déplacée) : il n’a trouvé aucune confusion entre « 7bre » et « Xbre », mais il n’est pas exhaustif. Méfiance sur septembre, octobre, novembre et décembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. The months “7bre” (September) and “Xbre” (December) look alike in handwriting: for this index they were not checked a second time against the images, nor were “8bre” and “9bre”. Only a targeted check was made against the images (lines whose date looked out of place): it found no confusion between “7bre” and “Xbre”, but it is not exhaustive. Be wary of September, October, November and December.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Dans chaque lettre, les lignes suivent l’ordre des dates ; quand une ligne sort de cet ordre, la colonne des notes le dit : le mois ou l’année lus sont alors à vérifier sur l’image.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Within each letter the lines follow date order; where a line breaks that order, the notes column says so, and the month or year read should be checked against the image.' },
        { fr: '65 ligne(s) portent une note (lecture douteuse, date hors ordre, ligne annulée ou surchargée) ; elles sont signalées dans la colonne des notes.', en: '65 line(s) carry a note (doubtful reading, date out of order, cancelled or overwritten line); they are flagged in the notes column.' },
        { fr: 'Une ligne n’est pas reprise dans la liste : Simon Jean (vue 34), dont la date est écrite « 7bre-8bre » sans jour sûr ; elle reste visible sur l’image.', en: 'One line is left out of the list: Simon Jean (page 34), whose date is written “7bre-8bre” with no certain day; it remains visible on the image.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque enfant, la date permet de retrouver l’acte de naissance, avec les parents, leur âge, leur métier et le village. Un même nom ne prouve pas une parenté.', en: 'For each child, the date leads to the birth record, with the parents, their age, trade and village. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-mariages-table-1843-1852/">les mariages</a> et <a href="../grand-fougeray-deces-1843-1852/">les décès</a> de la même table, puis <a href="../grand-fougeray-naissances-1853-1863/">les naissances de 1853-1863</a>.', en: 'See also <a href="../grand-fougeray-mariages-table-1843-1852/">the marriages</a> and <a href="../grand-fougeray-deces-1843-1852/">the deaths</a> of the same index, then <a href="../grand-fougeray-naissances-1853-1863/">the births of 1853-1863</a>.' },
      ],
    },
  ],
};

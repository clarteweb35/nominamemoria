// Releve de la table decennale 1843-1852 de Grand-Fougeray (type 'couples') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-mariages-table-1843-1852',
  type: 'couples',
  ordre: 1.16,
  commune: 'Grand-Fougeray',
  annee: '1843-1852',
  nbImages: 9,
  premiereVue: 37,
  cote: '10 NUM 35124/655',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366497&idfic=458328&ref=366497&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les mariages de 1843 à 1852', en: 'Grand-Fougeray: marriages from 1843 to 1852' },
  resume: { fr: '393 mariages relevés dans la table décennale, avec les noms, les dates et les images.', en: '393 marriages listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Mariages 1843-1852 à Grand-Fougeray : 393 couples | Nomina Memoria', en: 'Grand-Fougeray marriages 1843-1852: 393 couples | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1843-1852 : 393 couples, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1843-1852: 393 couples, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Qui a épousé qui, et quand ? La table décennale de Fougeray répond pour 393 couples mariés entre 1843 et 1852.', en: 'Who married whom, and when? The ten-year index of Fougeray answers for 393 couples married between 1843 and 1852.' },
    { fr: 'La table donne le nom du marié, puis celui de la mariée, avec la date. L’acte, lui, nomme les parents et les témoins.', en: 'The index gives the groom’s name, then the bride’s, with the date. The record itself names the parents and witnesses.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '393 mariages en dix ans, soit environ 39 par an. Par année : 52 en 1843, 34 en 1844, 34 en 1845, 31 en 1846, 38 en 1847, 47 en 1848, 37 en 1849, 44 en 1850, 27 en 1851, 49 en 1852.', en: '393 marriages in ten years, about 39 a year. By year: 52 in 1843, 34 in 1844, 34 in 1845, 31 in 1846, 38 in 1847, 47 in 1848, 37 in 1849, 44 in 1850, 27 in 1851, 49 in 1852.' },
        { fr: 'L’année la plus calme est 1851 (27), la plus chargée 1843 (52).', en: 'The quietest year was 1851 (27), the busiest 1843 (52).' },
        { fr: 'Les mois les plus chargés : juin (70), novembre (68), juillet (51) ; les plus calmes : décembre (1), mars (3). La répartition par mois reste indicative : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement.', en: 'Busiest months: June (70), November (68), July (51); quietest: December (1), March (3). The monthly split is only indicative: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Les familles', en: 'The families' },
      points: [
        { fr: '353 noms de famille différents côté maris et épouses. Les plus fréquents : Hamon (18), Daniel (13), Lefeuvre (13), Gauvin (12), Gicquel (11), Guérin (11).', en: '353 different surnames among husbands and wives. Most frequent: Hamon (18), Daniel (13), Lefeuvre (13), Gauvin (12), Gicquel (11), Guérin (11).' },
        { fr: '3 couple(s) portent le même nom : Erard (1844), Lebreton (1844), Morel (1848). La table ne dit pas s’ils sont parents.', en: '3 couple(s) share a surname: Erard (1844), Lebreton (1844), Morel (1848). The index does not say whether they are related.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Les mois « 7bre » (septembre) et « Xbre » (décembre) se ressemblent à la main : ils n’ont pas été contrôlés une seconde fois sur les images pour cette table, pas plus que « 8bre » et « 9bre ». Méfiance sur septembre, octobre, novembre et décembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. The months “7bre” (September) and “Xbre” (December) look alike in handwriting: for this index they were not checked a second time against the images, nor were “8bre” and “9bre”. Be wary of September, October, November and December.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Dans chaque lettre, les lignes suivent l’ordre des dates ; quand une ligne sort de cet ordre, la colonne des notes le dit : le mois ou l’année lus sont alors à vérifier sur l’image.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Within each letter the lines follow date order; where a line breaks that order, the notes column says so, and the month or year read should be checked against the image.' },
        { fr: '5 ligne(s) portent une note (lecture douteuse, date hors ordre, ligne annulée ou surchargée) ; elles sont signalées dans la colonne des notes.', en: '5 line(s) carry a note (doubtful reading, date out of order, cancelled or overwritten line); they are flagged in the notes column.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque couple, la date permet de retrouver l’acte de mariage : âge, profession, parents, témoins. Un même nom ne prouve pas une parenté.', en: 'For each couple, the date leads to the marriage record: age, trade, parents, witnesses. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1843-1852/">les naissances</a> et <a href="../grand-fougeray-deces-1843-1852/">les décès</a> de la même table, puis <a href="../grand-fougeray-mariages-table-1853-1863/">les mariages de 1853-1863</a>.', en: 'See also <a href="../grand-fougeray-naissances-1843-1852/">the births</a> and <a href="../grand-fougeray-deces-1843-1852/">the deaths</a> of the same index, then <a href="../grand-fougeray-mariages-table-1853-1863/">the marriages of 1853-1863</a>.' },
      ],
    },
  ],
};

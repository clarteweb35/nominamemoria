// Releve de la table decennale 1873-1882 de Grand-Fougeray (type 'couples') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-mariages-table-1873-1882',
  type: 'couples',
  ordre: 1.19,
  commune: 'Grand-Fougeray',
  annee: '1873-1882',
  nbImages: 19,
  premiereVue: 36,
  cote: '10 NUM 35124/658',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366500&idfic=458331&ref=366500&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les mariages de 1873 à 1882', en: 'Grand-Fougeray: marriages from 1873 to 1882' },
  resume: { fr: '449 mariages relevés dans la table décennale, avec les noms, les dates et les images.', en: '449 marriages listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Mariages 1873-1882 à Grand-Fougeray : 449 couples | Nomina Memoria', en: 'Grand-Fougeray marriages 1873-1882: 449 couples | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1873-1882 : 449 couples, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1873-1882: 449 couples, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Qui a épousé qui, et quand ? La table décennale de Fougeray répond pour 449 couples mariés entre 1873 et 1882.', en: 'Who married whom, and when? The ten-year index of Fougeray answers for 449 couples married between 1873 and 1882.' },
    { fr: 'La table donne le nom du marié, puis celui de la mariée, avec la date. L’acte, lui, nomme les parents et les témoins.', en: 'The index gives the groom’s name, then the bride’s, with the date. The record itself names the parents and witnesses.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '449 mariages en dix ans, soit environ 45 par an. Par année : 54 en 1873, 49 en 1874, 37 en 1875, 51 en 1876, 67 en 1877, 53 en 1878, 39 en 1879, 44 en 1880, 32 en 1881, 23 en 1882.', en: '449 marriages in ten years, about 45 a year. By year: 54 in 1873, 49 in 1874, 37 in 1875, 51 in 1876, 67 in 1877, 53 in 1878, 39 in 1879, 44 in 1880, 32 in 1881, 23 in 1882.' },
        { fr: 'L’année la plus calme est 1882 (23), la plus chargée 1877 (67).', en: 'The quietest year was 1882 (23), the busiest 1877 (67).' },
        { fr: 'Les mois les plus chargés : juin (87), octobre (75), juillet (58) ; les plus calmes : mars (1), décembre (2). La répartition par mois reste indicative : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement.', en: 'Busiest months: June (87), October (75), July (58); quietest: March (1), December (2). The monthly split is only indicative: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Les familles', en: 'The families' },
      points: [
        { fr: '395 noms de famille différents côté maris et épouses. Les plus fréquents : Guérin (19), Hamon (19), Lemaux (13), Simon (13), Aubry (12), Guiheux (12).', en: '395 different surnames among husbands and wives. Most frequent: Guérin (19), Hamon (19), Lemaux (13), Simon (13), Aubry (12), Guiheux (12).' },
        { fr: '4 couple(s) portent le même nom : Catreux (1873), Hamon (1873), Leblays (1882), Segaud (1873). La table ne dit pas s’ils sont parents.', en: '4 couple(s) share a surname: Catreux (1873), Hamon (1873), Leblays (1882), Segaud (1873). The index does not say whether they are related.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Les mois « 7bre » (septembre) et « Xbre » (décembre) se ressemblent à la main : ils n’ont pas été contrôlés une seconde fois sur les images pour cette table, pas plus que « 8bre » et « 9bre ». Méfiance sur septembre, octobre, novembre et décembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. The months “7bre” (September) and “Xbre” (December) look alike in handwriting: for this index they were not checked a second time against the images, nor were “8bre” and “9bre”. Be wary of September, October, November and December.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Pour 1873-1882, le greffier a classé les lignes par année puis à peu près par ordre alphabétique : l’ordre des mois n’aide donc pas à contrôler une lecture.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. For 1873-1882 the clerk grouped the lines by year and then roughly alphabetically: the order of the months therefore does not help to check a reading.' },
        { fr: '1 ligne(s) portent une note (lecture douteuse, date hors ordre, ligne annulée ou surchargée) ; elles sont signalées dans la colonne des notes.', en: '1 line(s) carry a note (doubtful reading, date out of order, cancelled or overwritten line); they are flagged in the notes column.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque couple, la date permet de retrouver l’acte de mariage : âge, profession, parents, témoins. Un même nom ne prouve pas une parenté.', en: 'For each couple, the date leads to the marriage record: age, trade, parents, witnesses. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1873-1882/">les naissances</a> et <a href="../grand-fougeray-deces-1873-1882/">les décès</a> de la même table, puis <a href="../grand-fougeray-mariages-table/">les mariages de 1863-1872</a>.', en: 'See also <a href="../grand-fougeray-naissances-1873-1882/">the births</a> and <a href="../grand-fougeray-deces-1873-1882/">the deaths</a> of the same index, then <a href="../grand-fougeray-mariages-table/">the marriages of 1863-1872</a>.' },
      ],
    },
  ],
};

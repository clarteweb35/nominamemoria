// Releve de la table decennale 1853-1863 de Grand-Fougeray (type 'couples') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 07/12/2026.
export default {
  slug: 'grand-fougeray-mariages-table-1853-1863',
  type: 'couples',
  ordre: 1.3,
  commune: 'Grand-Fougeray',
  annee: '1853-1863',
  nbImages: 18,
  premiereVue: 35,
  cote: '10 NUM 35124/656',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366498&idfic=458329&ref=366498&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les mariages de 1853 à 1863', en: 'Grand-Fougeray: marriages from 1853 to 1863' },
  resume: {
    fr: '395 mariages relevés dans la table décennale, avec les noms, les dates et les images.',
    en: '395 marriages listed in the ten-year index, with names, dates and images.',
  },
  seo: {
    titre: { fr: 'Mariages 1853-1863 à Grand-Fougeray : 395 couples | Nomina Memoria', en: 'Grand-Fougeray marriages 1853-1863: 395 couples | Nomina Memoria' },
    description: {
      fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1853-1863 : 395 couples, dates et images. Gratuit.',
      en: 'Ten-year index of Grand-Fougeray, Brittany, 1853-1863: 395 couples, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Qui a épousé qui, et quand ? La table décennale de Fougeray répond pour 395 couples mariés entre 1853 et 1863.',
      en: 'Who married whom, and when? The ten-year index of Fougeray answers for 395 couples married between 1853 and 1863.',
    },
    {
      fr: 'La table donne le nom du marié, puis celui de la mariée, avec la date. L’acte, lui, nomme les parents et les témoins.',
      en: 'The index gives the groom’s name, then the bride’s, with the date. The record itself names the parents and witnesses.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '395 mariages en dix ans, soit environ 40 par an. Par année : 43 en 1853, 39 en 1854, 31 en 1855, 30 en 1856, 29 en 1857, 37 en 1858, 53 en 1859, 44 en 1860, 41 en 1861, 48 en 1862.', en: '395 marriages in ten years, about 40 a year. By year: 43 in 1853, 39 in 1854, 31 in 1855, 30 in 1856, 29 in 1857, 37 in 1858, 53 in 1859, 44 in 1860, 41 in 1861, 48 in 1862.' },
        { fr: 'L’année la plus calme est 1857 (29), la plus chargée 1859 (53).', en: 'The quietest year was 1857 (29), the busiest 1859 (53).' },
        { fr: 'Les mois les plus chargés : juin (80), octobre (57), juillet (47) ; les plus calmes : mars (2), décembre (3). Attention : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement, la répartition par mois est donc indicative.', en: 'Busiest months: June (80), October (57), July (47); quietest: March (2), December (3). Caution: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read, so the monthly split is only indicative.' },
        { fr: 'Le jour le plus chargé : 20 juin 1862 et 28 juin 1862 (4 mariages).', en: 'The busiest day: 20 June 1862 and 28 June 1862 (4 marriages).' },
      ],
    },
    {
      titre: { fr: 'Les familles', en: 'The families' },
      points: [
        { fr: '369 noms de famille différents côté maris et épouses. Les plus fréquents : Marchand (14), Lefeuvre (13), Gauvin (11), Gandebœuf (11), Hamon (11), Cornu (9).', en: '369 different surnames among husbands and wives. Most frequent: Marchand (14), Lefeuvre (13), Gauvin (11), Gandebœuf (11), Hamon (11), Cornu (9).' },
        { fr: '1 couples portent le même nom : Breger (1858). La table ne dit pas s’ils sont parents.', en: '1 couples share a surname: Breger (1858). The index does not say whether they are related.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes, toutes relevées. Les mois « 7bre », « 8bre », « 9bre » et « Xbre » n’ont pas été contrôlés une seconde fois : méfiance sur septembre, octobre et novembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines, all listed. The months “7bre”, “8bre”, “9bre” and “Xbre” were not checked a second time: be wary of September, October and November.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Beaucoup de « 5 » et de « 7 » se ressemblent à la main : une année qui paraît lue « 1873 » est placée en 1853 d’après l’ordre de la table, et la note de la ligne le dit.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Many handwritten “5”s and “7”s look alike: a year that seems to read “1873” is placed in 1853 from the order of the index, and the line’s note says so.' },
        { fr: 'Un point d’interrogation entre crochets signale un nom ou une date douteuse. Les dates impossibles (29 février 1859, 31 avril) sont ramenées au dernier jour du mois et signalées.', en: 'A question mark in square brackets flags a doubtful name or date. Impossible dates (29 February 1859, 31 April) are moved to the last day of the month and flagged.' },
        { fr: 'Les mariés sont classés par la lettre du marié ; une épouse sans prénom lisible est notée « sans prénom ». Quelques couples semblent répétés dans la table (Bouhours × Amossé 1858 et 1860 ; Houizot et Hupel × Brard) : ils sont signalés dans les notes.', en: 'Couples are listed by the groom’s initial; a bride without a legible first name is noted “sans prénom”. A few couples seem to be repeated in the index (Bouhours × Amossé 1858 and 1860; Houizot and Hupel × Brard): they are flagged in the notes.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque couple, la date permet de retrouver l’acte de mariage : âge, profession, parents, témoins. Un même nom ne prouve pas une parenté.', en: 'For each couple, the date leads to the marriage record: age, trade, parents, witnesses. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1853-1863/">les naissances</a> et <a href="../grand-fougeray-deces-1853-1863/">les décès</a> de la même table, puis <a href="../grand-fougeray-mariages-table/">les mariages de 1863-1872</a>.', en: 'See also <a href="../grand-fougeray-naissances-1853-1863/">the births</a> and <a href="../grand-fougeray-deces-1853-1863/">the deaths</a> of the same index, then <a href="../grand-fougeray-mariages-table/">the marriages of 1863-1872</a>.' },
      ],
    },
  ],
};

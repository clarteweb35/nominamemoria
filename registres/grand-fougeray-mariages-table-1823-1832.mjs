// Releve de la table decennale 1823-1832 de Grand-Fougeray (type 'couples') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 16/12/2026.
export default {
  slug: 'grand-fougeray-mariages-table-1823-1832',
  type: 'couples',
  ordre: 1.13,
  commune: 'Grand-Fougeray',
  annee: '1823-1832',
  nbImages: 9,
  premiereVue: 37,
  cote: '10 NUM 35124/653',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366495&idfic=458326&ref=366495&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les mariages de 1823 à 1832', en: 'Grand-Fougeray: marriages from 1823 to 1832' },
  resume: { fr: '375 mariages relevés dans la table décennale, avec les noms, les dates et les images.', en: '375 marriages listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Mariages 1823-1832 à Grand-Fougeray : 375 couples | Nomina Memoria', en: 'Grand-Fougeray marriages 1823-1832: 375 couples | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1823-1832 : 375 couples, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1823-1832: 375 couples, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Qui a épousé qui, et quand ? La table décennale de Fougeray répond pour 375 couples mariés entre 1823 et 1832.', en: 'Who married whom, and when? The ten-year index of Fougeray answers for 375 couples married between 1823 and 1832.' },
    { fr: 'La table donne le nom du marié, puis celui de la mariée, avec la date. L’acte, lui, nomme les parents et les témoins.', en: 'The index gives the groom’s name, then the bride’s, with the date. The record itself names the parents and witnesses.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '375 mariages en dix ans, soit environ 38 par an. Par année : 32 en 1823, 26 en 1824, 36 en 1825, 29 en 1826, 50 en 1827, 43 en 1828, 45 en 1829, 44 en 1830, 33 en 1831, 37 en 1832.', en: '375 marriages in ten years, about 38 a year. By year: 32 in 1823, 26 in 1824, 36 in 1825, 29 in 1826, 50 in 1827, 43 in 1828, 45 in 1829, 44 in 1830, 33 in 1831, 37 in 1832.' },
        { fr: 'L’année la plus calme est 1824 (26), la plus chargée 1827 (50).', en: 'The quietest year was 1824 (26), the busiest 1827 (50).' },
        { fr: 'Les mois les plus chargés : novembre (78), février (54), juillet (41) ; les plus calmes : décembre (2), mars (5).', en: 'Busiest months: November (78), February (54), July (41); quietest: December (2), March (5).' },
        { fr: 'Le jour le plus chargé : 11 février 1828 (4 mariages).', en: 'The busiest day: 11 February 1828 (4 marriages).' },
      ],
    },
    {
      titre: { fr: 'Les familles', en: 'The families' },
      points: [
        { fr: '360 noms de famille différents côté maris et épouses. Les plus fréquents : Richomme (19), Aubry (13), Hamon (12), Cornu (12), Marchand (10), Guérin (10).', en: '360 different surnames among husbands and wives. Most frequent: Richomme (19), Aubry (13), Hamon (12), Cornu (12), Marchand (10), Guérin (10).' },
        { fr: '3 couples portent le même nom : Guérin (1824), Guibert (1830), Héraud (1831). La table ne dit pas s’ils sont parents.', en: '3 couples share a surname: Guérin (1824), Guibert (1830), Héraud (1831). The index does not say whether they are related.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Toutes les dates en « 7bre » (septembre) ont été revérifiées sur les images, car « 7bre » et « Xbre » (décembre) se confondent facilement ; « 8bre » et « 9bre » n’ont pas été contrôlés une seconde fois.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. Every date read as “7bre” (September) was checked again on the images, because “7bre” and “Xbre” (December) are easily confused; “8bre” and “9bre” were not checked a second time.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Quand l’ordre des lignes rend une année douteuse, la colonne des notes le dit.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Where the order of the lines makes a year doubtful, the notes column says so.' },
        { fr: 'Les couples sont classés par la lettre du marié. Deux dates n’ont pas de jour lisible : seuls le mois et l’année sont donnés.', en: 'Couples are listed by the groom’s initial. Two dates have no legible day: only the month and year are given.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque couple, la date permet de retrouver l’acte de mariage : âge, profession, parents, témoins. Un même nom ne prouve pas une parenté.', en: 'For each couple, the date leads to the marriage record: age, trade, parents, witnesses. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1823-1832/">les naissances</a> et <a href="../grand-fougeray-deces-1823-1832/">les décès</a> de la même table, puis <a href="../grand-fougeray-mariages-table-1853-1863/">les mariages de 1853-1863</a>.', en: 'See also <a href="../grand-fougeray-naissances-1823-1832/">the births</a> and <a href="../grand-fougeray-deces-1823-1832/">the deaths</a> of the same index, then <a href="../grand-fougeray-mariages-table-1853-1863/">the marriages of 1853-1863</a>.' },
      ],
    },
  ],
};

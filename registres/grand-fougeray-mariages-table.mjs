// Releve de la table decennale des mariages (type 'couples') ; les lignes sont dans le .tsv de meme nom
// (source unique). image-01.webp = vue `premiereVue` aux Archives. Chiffres calcules sur le .tsv le 05/12/2026.
export default {
  slug: 'grand-fougeray-mariages-table',
  type: 'couples',
  ordre: 1.6,
  commune: 'Grand-Fougeray',
  annee: '1863-1872',
  nbImages: 18,
  premiereVue: 37,
  cote: '10 NUM 35124/657',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366499&idfic=458330&ref=366499&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les mariages de 1863 à 1872', en: 'Grand-Fougeray: marriages from 1863 to 1872' },
  resume: {
    fr: '431 couples relevés dans la table décennale, avec la date et l’image du registre.',
    en: '431 couples listed in the ten-year index, with date and register image.',
  },
  seo: {
    titre: { fr: 'Mariages 1863-1872 à Grand-Fougeray : 431 couples | Nomina Memoria', en: 'Grand-Fougeray marriages 1863-1872: 431 couples | Nomina Memoria' },
    description: {
      fr: 'Table décennale des mariages de Grand-Fougeray (Ille-et-Vilaine), 1863-1872 : 431 couples, dates et images. Gratuit.',
      en: 'Ten-year marriage index of Grand-Fougeray, Brittany, 1863-1872: 431 couples, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Qui a épousé qui, et quand ? La table décennale de Fougeray répond pour 431 couples mariés entre 1863 et 1872.',
      en: 'Who married whom, and when? The ten-year index of Fougeray answers for 431 couples married between 1863 and 1872.',
    },
    {
      fr: 'Les couples sont classés ici, comme dans la table, au nom du mari ; la recherche trouve aussi le nom de l’épouse. Avec la date, on ouvre le registre de l’année pour lire l’acte et les parents.',
      en: 'As in the index, couples are ordered by the husband’s surname; the search box also finds the wife’s. With the date, you can open that year’s register to read the record and the parents’ names.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '431 mariages en dix ans. L’année la plus calme est 1870 (29), la plus chargée 1871 (60), suivie de 1872 (57).', en: '431 marriages in ten years. The quietest year was 1870 (29), the busiest 1871 (60), followed by 1872 (57).' },
        { fr: 'Par année : 37 en 1863, 48 en 1864, 38 en 1865, 37 en 1866, 46 en 1867, 41 en 1868, 38 en 1869, 29 en 1870, 60 en 1871, 57 en 1872.', en: 'By year: 37 in 1863, 48 in 1864, 38 in 1865, 37 in 1866, 46 in 1867, 41 in 1868, 38 in 1869, 29 in 1870, 60 in 1871, 57 in 1872.' },
        { fr: 'On se marie surtout en juin (75), octobre (71) et novembre (51). Un seul mariage en mars et quatre en décembre : les mois du Carême et de l’Avent.', en: 'June (75), October (71) and November (51) were the wedding months. Only one marriage in March and four in December: the months of Lent and Advent.' },
        { fr: 'Le 24 juin 1865, cinq couples se marient le même jour.', en: 'On 24 June 1865, five couples married on the same day.' },
      ],
    },
    {
      titre: { fr: 'Les familles', en: 'The families' },
      points: [
        { fr: '412 noms de famille différents côté maris et épouses. Les plus fréquents : Hamon (19 fois), Guérin (16), Hoguet (15), David (13), Guibert et Saudrais (11).', en: '412 different surnames among husbands and wives. Most frequent: Hamon (19 times), Guérin (16), Hoguet (15), David (13), Guibert and Saudrais (11).' },
        { fr: 'Quatre couples portent le même nom : Ferré (1863), Nourry (1865), Marchand (1867) et Courcoul (1869). La table ne dit pas s’ils sont parents.', en: 'Four couples share a surname: Ferré (1863), Nourry (1865), Marchand (1867) and Courcoul (1869). The index does not say whether they were related.' },
      ],
    },
    {
      titre: { fr: 'Contrôle avec les actes de 1868', en: 'Checked against the 1868 records' },
      points: [
        { fr: 'Les <a href="../grand-fougeray/">41 actes de 1868</a>, lus séparément, se retrouvent tous dans la table. Quarante ont la même date ; pour François Tessier et Jeanne Partenay, l’acte porte le 30 octobre et la table le 29.', en: 'All <a href="../grand-fougeray/">41 records of 1868</a>, read separately, appear in the index. Forty carry the same date; for Tessier and Partenay the record says 30 October and the index 29.' },
        { fr: 'Cinq noms sont lus autrement dans les deux documents : Landron et Laudron, Harel et Hurel, Rongé et Rougé, Guérard et Quérard, Ruand et Ruaud. Cherchez les deux formes et vérifiez sur l’image.', en: 'Five surnames are read differently in the two documents: Landron and Laudron, Harel and Hurel, Rongé and Rougé, Guérard and Quérard, Ruand and Ruaud. Search for both and check the image.' },
      ],
    },
    {
      titre: { fr: 'Le début des décès', en: 'The first deaths' },
      points: [
        { fr: 'La dernière image porte aussi la première page des décès, lettre A : Aubry Pierre (10 août 1864), Allaire Jeanne (5 février 1865), Allaire Renée (20 février 1865), Allain Julienne (5 novembre 1865), Amossé Anne Marie (8 septembre 1865), Aulnette, enfant sans prénom (15 décembre 1865), Albin Angélique (30 mai 1866), Aubin Renée (15 février 1866), Aubry Françoise (28 novembre 1866), Amisse Jean (19 décembre 1867), Amossé Julienne (31 mai 1867), Aubois Charles (16 juin 1867), Allaire Jean (16 août 1868), Amelin Jeanne Marie (30 juin 1868), Amossé Joseph (29 mai 1868), Amossé Marie (23 octobre 1868), Arondel Julienne (11 juin 1868). Les mois écrits « d° » sont repris de la ligne précédente.', en: 'The last image also holds the first page of deaths, letter A: Aubry Pierre (10 August 1864), Allaire Jeanne (5 February 1865), Allaire Renée (20 February 1865), Allain Julienne (5 November 1865), Amossé Anne Marie (8 September 1865), Aulnette, an unnamed child (15 December 1865), Albin Angélique (30 May 1866), Aubin Renée (15 February 1866), Aubry Françoise (28 November 1866), Amisse Jean (19 December 1867), Amossé Julienne (31 May 1867), Aubois Charles (16 June 1867), Allaire Jean (16 August 1868), Amelin Jeanne Marie (30 June 1868), Amossé Joseph (29 May 1868), Amossé Marie (23 October 1868), Arondel Julienne (11 June 1868). Months written “ditto” are taken from the line above.' },
      ],
    },
    {
      titre: { fr: 'Limites', en: 'Limits' },
      points: [
        { fr: 'Lecture non relue par une seconde personne. Un point d’interrogation entre crochets signale un nom douteux.', en: 'No second person has proofread this reading. A question mark in square brackets flags a doubtful surname.' },
        { fr: 'Quand la table écrit « d° » pour le mois en tête d’une lettre ou d’une année, le mois de la ligne précédente est repris et la ligne est signalée ; trois mariages de 1868 confirment cette règle.', en: 'Where the index writes “ditto” for the month at the start of a letter or year, the month of the line above is used and the line is flagged; three 1868 marriages confirm this rule.' },
      ],
    },
  ],
};

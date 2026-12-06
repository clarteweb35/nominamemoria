// Releve de la table decennale des deces (type 'deces') ; les lignes sont dans le .tsv de meme nom (source unique).
// image-01.webp = vue 54 aux Archives (`premiereVue`). Chiffres calcules sur le .tsv le 06/12/2026.
export default {
  slug: 'grand-fougeray-deces',
  type: 'deces',
  ordre: 1.7,
  commune: 'Grand-Fougeray',
  annee: '1863-1872',
  nbImages: 33,
  premiereVue: 54,
  cote: '10 NUM 35124/657',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366499&idfic=458330&ref=366499&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les décès de 1863 à 1872', en: 'Grand-Fougeray: deaths from 1863 to 1872' },
  resume: {
    fr: '1 607 décès relevés dans la table décennale, avec les noms, les prénoms, les dates et les images.',
    en: '1,607 deaths listed in the ten-year index, with surnames, first names, dates and images.',
  },
  seo: {
    titre: { fr: 'Décès 1863-1872 à Grand-Fougeray : 1 607 noms | Nomina Memoria', en: 'Grand-Fougeray deaths 1863-1872: 1,607 names | Nomina Memoria' },
    description: {
      fr: 'Table décennale des décès de Grand-Fougeray (Ille-et-Vilaine), 1863-1872 : 1 607 noms, prénoms, dates et images. Gratuit.',
      en: 'Ten-year death index of Grand-Fougeray, Brittany, 1863-1872: 1,607 names, first names, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Dernière partie de la table décennale de Fougeray : les décès de 1863 à 1872, lettre par lettre. 1 607 personnes, du nouveau-né sans prénom au vieillard.',
      en: 'Last part of the ten-year index of Fougeray: the deaths of 1863 to 1872, letter by letter. 1,607 people, from the unnamed newborn to the very old.',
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
        { fr: '1 607 décès en dix ans, soit environ 161 par an. Par année : 129 en 1863, 131 en 1864, 139 en 1865, 136 en 1866, 120 en 1867, 214 en 1868, 171 en 1869, 169 en 1870, 235 en 1871, 163 en 1872.', en: '1,607 deaths in ten years, about 161 a year. By year: 129 in 1863, 131 in 1864, 139 in 1865, 136 in 1866, 120 in 1867, 214 in 1868, 171 in 1869, 169 in 1870, 235 in 1871, 163 in 1872.' },
        { fr: 'Deux années sortent du lot : 1868 (214 décès, avec un pic en juillet et août : 24 et 28) et surtout 1871 (235 décès, dont 27 en février et 25 en avril). La table ne donne pas la cause : à chercher dans les actes.', en: 'Two years stand out: 1868 (214 deaths, peaking in July and August: 24 and 28) and above all 1871 (235 deaths, 27 in February and 25 in April). The index gives no cause: look in the records.' },
        { fr: 'Sur l’ensemble, on meurt surtout en mars (164) et en février (162), le moins en juin (97).', en: 'Overall, March (164) and February (162) were the deadliest months, June (97) the least.' },
        { fr: 'Le jour le plus lourd est le 22 décembre 1871 : six décès.', en: 'The heaviest day was 22 December 1871: six deaths.' },
      ],
    },
    {
      titre: { fr: 'Naissances et décès', en: 'Births and deaths' },
      points: [
        { fr: 'Fougeray compte <a href="../grand-fougeray-naissances/">1 766 naissances</a> pour 1 607 décès : un excédent de 159 en dix ans.', en: 'Fougeray had <a href="../grand-fougeray-naissances/">1,766 births</a> for 1,607 deaths: a surplus of 159 over ten years.' },
        { fr: 'Mais deux années font l’inverse : en 1868, 194 naissances et 214 décès ; en 1871, 146 naissances et 235 décès, soit 89 de plus de morts que de nés.', en: 'Two years went the other way: in 1868, 194 births and 214 deaths; in 1871, 146 births and 235 deaths, 89 more deaths than births.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '545 noms de famille. Les plus fréquents : Hamon (30 décès), Ferré (24), Gauvin (23), Harel (20), Guérin (18), Lefeuvre et Roul (17 chacun). 269 de ces noms figurent aussi dans la table des naissances.', en: '545 surnames. Most frequent: Hamon (30 deaths), Ferré (24), Gauvin (23), Harel (20), Guérin (18), Lefeuvre and Roul (17 each). 269 of them also appear in the birth index.' },
        { fr: 'Prénoms les plus portés (hors enfants sans prénom) : Jean (142), Marie (132), Pierre (130), François (117), Anne (107).', en: 'Most common first names (leaving out children without one): Jean (142), Marie (132), Pierre (130), François (117), Anne (107).' },
        { fr: '72 décès sont inscrits « Anonyme » : des enfants morts avant d’avoir reçu un prénom, le plus souvent. Deux autres sont notés « enfant sans vie ». Ils sont plus nombreux en 1866 (15) et en 1872 (12).', en: '72 deaths are entered as “Anonyme”: most likely children who died before being given a first name. Two more are marked “stillborn”. They are most numerous in 1866 (15) and 1872 (12).' },
        { fr: 'Six fois, deux personnes du même nom meurent le même jour : Bruneau (18 avril 1864), Provost (3 avril 1866), Bizeul (12 septembre 1866), Gaudebœuf (23 février 1868), Denias (13 décembre 1870), Herrouin (17 mars 1872).', en: 'Six times, two people of the same surname died on the same day: Bruneau (18 April 1864), Provost (3 April 1866), Bizeul (12 September 1866), Gaudebœuf (23 February 1868), Denias (13 December 1870), Herrouin (17 March 1872).' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'Lecture non relue par une seconde personne. Chaque vue compte 50 lignes, toutes relevées (la dernière est à moitié vide). Deux lignes en bas de page ont été relues sur l’image après un premier doute. Contrairement aux naissances, les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » n’ont pas été contrôlés une seconde fois : méfiance sur septembre et novembre.', en: 'No second person has proofread this reading. Each page holds 50 lines, all listed (the last page is half empty). Two lines at the bottom of pages were re-read on the image after a first doubt. Unlike the births, the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” were not checked a second time: be wary of September and November.' },
        { fr: 'Un point d’interrogation entre crochets signale un nom douteux. Trois lignes portent une note : une année corrigée d’après l’ordre de la table (Chevalier Jean, 22 juin 1868, écrit 1867), un mois douteux (Gadesaud Marguerite) et une année hors ordre (Giquel Anne, 11 janvier 1863).', en: 'A question mark in square brackets flags a doubtful surname. Three lines carry a note: a year corrected from the index’s order (Chevalier Jean, 22 June 1868, written 1867), a doubtful month (Gadesaud Marguerite) and an out-of-order year (Giquel Anne, 11 January 1863).' },
        { fr: 'Les « Anonyme » sont recopiés tels quels. Quand le prénom est répété d’une ligne à l’autre par un signe, on a écrit « prénom répété comme au-dessus ».', en: '“Anonyme” entries are copied as they stand. Where the table repeats a first name with a ditto sign, the line reads “prénom répété comme au-dessus”.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque défunt, la date permet de retrouver l’acte de décès : âge, profession, conjoint, parents. Un même nom ne prouve pas une parenté.', en: 'For each person, the date leads to the death record: age, trade, spouse, parents. A shared surname does not prove kinship.' },
        { fr: 'Avec les <a href="../grand-fougeray-naissances/">naissances</a> et les <a href="../grand-fougeray-mariages-table/">mariages</a> de la même table, on suit une famille sur dix ans.', en: 'With the <a href="../grand-fougeray-naissances/">births</a> and <a href="../grand-fougeray-mariages-table/">marriages</a> of the same index, a family can be followed over ten years.' },
      ],
    },
  ],
};

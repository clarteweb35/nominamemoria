// Releve de la table decennale des naissances (type 'naissances') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 05/12/2026.
export default {
  slug: 'grand-fougeray-naissances',
  type: 'naissances',
  ordre: 1.5,
  commune: 'Grand-Fougeray',
  annee: '1863-1872',
  nbImages: 36,
  cote: '10 NUM 35124/657',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366499&idfic=458330&ref=366499&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les naissances de 1863 à 1872', en: 'Grand-Fougeray: births from 1863 to 1872' },
  resume: {
    fr: '1 766 naissances relevées dans la table décennale, avec les noms, les prénoms, les dates et les images.',
    en: '1,766 births listed in the ten-year index, with surnames, first names, dates and images.',
  },
  seo: {
    titre: { fr: 'Naissances 1863-1872 à Grand-Fougeray : 1 766 noms | Nomina Memoria', en: 'Grand-Fougeray births 1863-1872: 1,766 names | Nomina Memoria' },
    description: {
      fr: 'Table décennale des naissances de Grand-Fougeray (Ille-et-Vilaine), 1863-1872 : 1 766 noms, prénoms, dates et images. Gratuit.',
      en: 'Ten-year birth index of Grand-Fougeray, Brittany, 1863-1872: 1,766 names, first names, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Tous les dix ans, la mairie dressait la table de ses actes. Celle de Fougeray pour 1863-1872 donne, lettre par lettre, chaque enfant déclaré : 1 766 naissances en dix ans.',
      en: 'Every ten years the town hall drew up an index of its records. The one for Fougeray, 1863-1872, lists every registered child, letter by letter: 1,766 births in ten years.',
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
        { fr: '1 766 naissances, soit environ 177 par an. L’année la plus forte est 1868 (194), la plus faible 1871 (146), avant 192 en 1872.', en: '1,766 births, about 177 a year. The highest year was 1868 (194), the lowest 1871 (146), followed by 192 in 1872.' },
        { fr: 'Par année : 182 en 1863, 175 en 1864, 191 en 1865, 170 en 1866, 165 en 1867, 194 en 1868, 179 en 1869, 172 en 1870, 146 en 1871, 192 en 1872.', en: 'By year: 182 in 1863, 175 in 1864, 191 in 1865, 170 in 1866, 165 in 1867, 194 in 1868, 179 in 1869, 172 in 1870, 146 in 1871, 192 in 1872.' },
        { fr: 'On naît surtout en mars et en avril (179 chacun), puis en janvier (163). Juin (128) et octobre (123) sont les mois les plus calmes.', en: 'March and April saw the most births (179 each), then January (163). June (128) and October (123) were the quietest.' },
        { fr: 'La table signale cinq paires de jumeaux : Guiheux, Lelièvre et Poulain en 1863, Laurent en 1864, Gobin le jour de Noël 1868.', en: 'The index marks five pairs of twins: Guiheux, Lelièvre and Poulain in 1863, Laurent in 1864, and Gobin on Christmas Day 1868.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '415 noms de famille (les orthographes différentes sont comptées à part), dont 131 ne paraissent qu’une fois.', en: '415 surnames (different spellings counted separately), 131 of which appear only once.' },
        { fr: 'Les plus fréquents : Lefeuvre (31 naissances), Daniel (29), Ferré (28), Gaudebœuf (24), Gauvin (23), puis Aubry, Hamon et Houizot (22 chacun).', en: 'Most frequent: Lefeuvre (31 births), Daniel (29), Ferré (28), Gaudebœuf (24), Gauvin (23), then Aubry, Hamon and Houizot (22 each).' },
        { fr: '« Marie » est presque partout : 1 503 enfants sur 1 766 la portent parmi leurs prénoms, garçons compris (Pierre Marie, Jean Marie).', en: '“Marie” is almost everywhere: 1,503 of the 1,766 children carry it among their names, boys included (Pierre Marie, Jean Marie).' },
        { fr: 'Après Marie (212 fois en premier prénom) viennent Anne (171), Jean (166), Pierre (149) et François (148).', en: 'After Marie (212 times as first name) come Anne (171), Jean (166), Pierre (149) and François (148).' },
      ],
    },
    {
      titre: { fr: 'Avec les mariages de 1868', en: 'Alongside the marriages of 1868' },
      points: [
        { fr: 'Sur les 74 noms de famille des mariés et mariées de <a href="../grand-fougeray/">1868</a>, 52 se retrouvent à l’identique dans cette table.', en: 'Of the 74 surnames of brides and grooms in <a href="../grand-fougeray/">1868</a>, 52 appear with the same spelling in this index.' },
        { fr: 'D’autres s’écrivent autrement d’un document à l’autre, ou ont été mal lus dans l’un des deux : Jannot et Janot, Thual et Tual, Noury et Nourry, Texier et Tessier, Guérard et Quérard, Ruand et Ruaud, Rongé et Rougé. Cherchez les deux formes.', en: 'Others are spelled differently from one document to the other, or were misread in one of them: Jannot and Janot, Thual and Tual, Noury and Nourry, Texier and Tessier, Guérard and Quérard, Ruand and Ruaud, Rongé and Rougé. Search for both.' },
        { fr: 'Un même nom ne prouve pas que l’enfant soit né de ce couple : seul l’acte de naissance nomme les parents.', en: 'A shared surname does not prove a child belongs to that couple: only the birth record names the parents.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte 50 lignes (16 pour la première), toutes relevées ; les mois de septembre et de novembre, abrégés « 7bre » et « 9bre », ont été contrôlés une seconde fois.', en: 'No second person has proofread this reading. Each page holds 50 lines (16 on the first), all listed; September and November, abbreviated “7bre” and “9bre”, were checked a second time.' },
        { fr: 'Un point d’interrogation entre crochets signale un nom douteux. Les abréviations de la table (« Mrie », « Fçois ») sont écrites en entier.', en: 'A question mark in square brackets flags a doubtful surname. The abbreviations of the index (“Mrie”, “Fçois”) are written out.' },
        { fr: 'Quatre lignes portent une année qui ne suit pas l’ordre de la table ; elles sont recopiées telles quelles et signalées.', en: 'Four lines carry a year out of the index’s order; they are copied as written and flagged.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'La même table contient ensuite les <a href="../grand-fougeray-mariages-table/">mariages de 1863-1872</a>, relevés eux aussi, puis les <a href="../grand-fougeray-deces/">décès</a>, relevés aussi.', en: 'The same volume goes on to index the <a href="../grand-fougeray-mariages-table/">marriages of 1863-1872</a>, also listed, then the <a href="../grand-fougeray-deces/">deaths</a>, also listed.' },
        { fr: 'Pour chaque enfant, la date permet de retrouver l’acte de naissance, avec les parents, leur âge, leur métier et le village.', en: 'For each child, the date leads to the birth record, which names the parents, their ages, trades and hamlet.' },
      ],
    },
  ],
};
